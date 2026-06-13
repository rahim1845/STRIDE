import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { getShoeModel, type ShoeModel } from "./getShoeModel";

type Pose = {
  pos: [number, number, number];
  look: [number, number, number];
  yaw: number;
};

// camera keyframes per home section: hero, problem, walk, roll, ai, handoff
const POSES: Pose[] = [
  { pos: [3.2, 1.5, 4.2], look: [-1.05, 0.05, 0], yaw: 0 },
  { pos: [-2.3, 0.65, 2.0], look: [-0.95, 0.25, 0], yaw: 0.35 },
  { pos: [0.3, 0.55, 4.6], look: [-0.35, 0.2, 0], yaw: 0 },
  { pos: [2.5, 0.05, 2.7], look: [0.1, -0.18, 0], yaw: -0.4 },
  { pos: [0.5, 4.4, 0.6], look: [0, -0.2, 0], yaw: 0 },
  { pos: [2.9, 0.75, 3.5], look: [0, 0, 0], yaw: -0.35 },
];

const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = THREE.MathUtils.lerp;

const STREAK_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uIntensity;
  float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }
  void main() {
    vec2 uv = vUv;
    float laneId = floor(uv.y * 18.0);
    float lane = fract(uv.y * 18.0);
    float laneMask = smoothstep(0.38, 0.5, lane) * smoothstep(0.62, 0.5, lane);
    float h = hash(laneId);
    float seg = fract(uv.x * (4.0 + h * 5.0) - uTime * (1.6 + h * 2.4) + h * 7.0);
    float streak = smoothstep(0.0, 0.35, seg) * smoothstep(1.0, 0.5, seg);
    float edge = smoothstep(0.0, 0.3, uv.x) * smoothstep(1.0, 0.7, uv.x)
               * smoothstep(0.0, 0.25, uv.y) * smoothstep(1.0, 0.75, uv.y);
    float a = laneMask * streak * edge * uIntensity;
    gl_FragColor = vec4(vec3(0.310, 0.847, 0.878), a * 0.5);
  }
`;

const STREAK_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export class HomeStage {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private model: ShoeModel;
  private streakMat: THREE.ShaderMaterial;
  private rimLight: THREE.PointLight;
  private clock = new THREE.Clock();
  private disposed = false;

  // choreography state
  private seg = 0; // which camera transition
  private segP = 0; // progress within it
  private gaitT = 0;
  private scrollDeploy = 0;
  private overrideDeploy: number | null = null;
  private currentDeploy = 0;
  private streakTarget = 0;
  private streakCurrent = 0;
  private orbitT = 0;
  private mouse = { x: 0, y: 0 };
  private wheelAngle = 0;

  /** called every frame after state resolution — used for HTML label projection */
  onFrame: ((stage: HomeStage) => void) | null = null;
  /** fires when effective mode flips; true = roll */
  onModeChange: ((roll: boolean) => void) | null = null;
  private lastModeRoll = false;

  reduced: boolean;

  constructor(canvas: HTMLCanvasElement, reduced: boolean) {
    this.reduced = reduced;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    const coarse =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;
    this.renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, coarse ? 1.5 : 2)
    );
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;

    this.scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(
      new RoomEnvironment(),
      0.04
    ).texture;
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
    this.camera.position.set(...POSES[0].pos);
    this.camera.lookAt(...POSES[0].look);

    const key = new THREE.DirectionalLight("#ffffff", 1.9);
    key.position.set(3, 5, 4);
    this.scene.add(key);
    const fill = new THREE.DirectionalLight("#aebbcc", 0.7);
    fill.position.set(-4, 2, -3);
    this.scene.add(fill);
    this.rimLight = new THREE.PointLight("#4fd8e0", 0, 12);
    this.rimLight.position.set(0, -0.2, 1.4);
    this.scene.add(this.rimLight);

    this.model = getShoeModel();
    this.scene.add(this.model.group);

    // ground streak plane — sells speed in roll mode
    this.streakMat = new THREE.ShaderMaterial({
      vertexShader: STREAK_VERT,
      fragmentShader: STREAK_FRAG,
      uniforms: { uTime: { value: 0 }, uIntensity: { value: 0 } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const streak = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 4.6),
      this.streakMat
    );
    streak.rotation.x = -Math.PI / 2;
    streak.position.set(-0.5, -0.47, 0);
    this.scene.add(streak);

    // soft ground shadow disc
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(1.9, 48),
      new THREE.MeshBasicMaterial({
        color: "#000000",
        transparent: true,
        opacity: 0.35,
      })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -0.46;
    shadow.scale.set(1.2, 0.55, 1);
    this.scene.add(shadow);

    window.addEventListener("pointermove", this.onPointerMove, {
      passive: true,
    });

    if (reduced) {
      this.resize();
      this.renderOnce();
    } else {
      this.renderer.setAnimationLoop(this.tick);
    }
  }

  private onPointerMove = (e: PointerEvent) => {
    this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
  };

  resize() {
    const canvas = this.renderer.domElement;
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // narrow viewports: widen the view so the shoe doesn't swallow the frame
    this.camera.fov = w / h < 0.75 ? 50 : 38;
    this.camera.updateProjectionMatrix();
    if (this.reduced) this.renderOnce();
  }

  /** camera transition between pose[i] and pose[i+1], p in 0..1 */
  setBlend(i: number, p: number) {
    this.seg = i;
    this.segP = p;
  }

  setGait(t: number) {
    this.gaitT = t;
    this.model.setGait(t);
  }

  setScrollDeploy(v: number) {
    this.scrollDeploy = THREE.MathUtils.clamp(v, 0, 1);
  }

  setOverrideDeploy(v: number | null) {
    this.overrideDeploy = v;
  }

  clearOverride() {
    this.overrideDeploy = null;
  }

  setStreak(v: number) {
    this.streakTarget = THREE.MathUtils.clamp(v, 0, 1);
  }

  setOrbit(t: number) {
    this.orbitT = t;
  }

  /** project a model anchor to screen px; returns null if behind camera */
  projectAnchor(name: string): { x: number; y: number; depth: number } | null {
    const a = this.model.anchors[name];
    if (!a) return null;
    const v = new THREE.Vector3();
    a.getWorldPosition(v);
    v.project(this.camera);
    if (v.z > 1) return null;
    const canvas = this.renderer.domElement;
    return {
      x: (v.x * 0.5 + 0.5) * canvas.clientWidth,
      y: (-v.y * 0.5 + 0.5) * canvas.clientHeight,
      depth: v.z,
    };
  }

  getDeploy() {
    return this.currentDeploy;
  }

  private resolveCamera(t: number) {
    const a = POSES[Math.min(this.seg, POSES.length - 1)];
    const b = POSES[Math.min(this.seg + 1, POSES.length - 1)];
    const p = smooth(this.segP);

    let px = lerp(a.pos[0], b.pos[0], p);
    let py = lerp(a.pos[1], b.pos[1], p);
    let pz = lerp(a.pos[2], b.pos[2], p);
    const lx = lerp(a.look[0], b.look[0], p);
    const ly = lerp(a.look[1], b.look[1], p);
    const lz = lerp(a.look[2], b.look[2], p);

    // ai section: slow top-down orbit
    const aiWeight =
      this.seg === 3 ? p : this.seg === 4 ? 1 - p : this.seg >= 5 ? 0 : 0;
    if (aiWeight > 0.01) {
      const ang = this.orbitT * Math.PI * 0.7;
      const r = Math.hypot(px - lx, pz - lz);
      const baseAng = Math.atan2(pz - lz, px - lx);
      px = lx + Math.cos(baseAng + ang * aiWeight) * r;
      pz = lz + Math.sin(baseAng + ang * aiWeight) * r;
    }

    // idle weight: full in hero, fades during first transition
    const idle =
      this.seg === 0 ? 1 - smooth(this.segP) : this.seg > 0 ? 0 : 1;

    // mouse parallax — stronger in hero, subtle elsewhere
    const par = 0.08 + idle * 0.22;
    px += this.mouse.x * par;
    py += -this.mouse.y * par * 0.5;

    this.camera.position.set(px, py, pz);
    this.camera.lookAt(lx, ly, lz);

    // model yaw: pose blend + hero idle sway
    const yaw =
      lerp(a.yaw, b.yaw, p) + idle * Math.sin(t * 0.4) * 0.16;
    this.model.group.rotation.y = yaw;
    const bob = idle * Math.sin(t * 0.8) * 0.02;
    // the shoe rises onto its wheels as they deploy
    const lift = this.currentDeploy * 0.275;
    this.model.group.position.y = -0.45 + bob + lift;
  }

  private tick = () => {
    if (this.disposed) return;
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.elapsedTime;

    // deploy state machine: override beats scroll; smooth toward target
    const target = this.overrideDeploy ?? this.scrollDeploy;
    this.currentDeploy += (target - this.currentDeploy) * Math.min(1, dt * 7);
    if (Math.abs(target - this.currentDeploy) < 0.002)
      this.currentDeploy = target;
    this.model.setDeploy(this.currentDeploy);

    const rollNow = this.currentDeploy > 0.5;
    if (rollNow !== this.lastModeRoll) {
      this.lastModeRoll = rollNow;
      this.onModeChange?.(rollNow);
    }

    // wheels spin once deployed; speed scales with streak emphasis
    const spinSpeed =
      this.currentDeploy * (4 + this.streakCurrent * 26);
    this.model.spin(spinSpeed, dt);

    // streak + rim glow
    this.streakCurrent += (this.streakTarget - this.streakCurrent) * Math.min(1, dt * 5);
    this.streakMat.uniforms.uTime.value = t;
    this.streakMat.uniforms.uIntensity.value =
      this.streakCurrent * this.currentDeploy;
    this.rimLight.intensity = this.currentDeploy * 2.2;

    this.resolveCamera(t);
    this.onFrame?.(this);
    this.renderer.render(this.scene, this.camera);
  };

  renderOnce() {
    this.model.setDeploy(this.overrideDeploy ?? 0);
    this.resolveCamera(0);
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.disposed = true;
    this.renderer.setAnimationLoop(null);
    window.removeEventListener("pointermove", this.onPointerMove);
    this.model.dispose();
    this.streakMat.dispose();
    this.renderer.dispose();
  }
}
