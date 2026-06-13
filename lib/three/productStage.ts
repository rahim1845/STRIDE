import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { getShoeModel, type ShoeModel } from "./getShoeModel";

export type ProductPart = "sole" | "wheels" | "exo" | "battery";

type Angle = { pos: [number, number, number]; look: [number, number, number] };

// one camera angle per feature block: sole, wheels, ankle drive, battery
const ANGLES: Angle[] = [
  { pos: [3.0, 0.7, 3.6], look: [0, -0.1, 0] },
  { pos: [2.6, 0.0, 2.6], look: [0.2, -0.25, 0] },
  { pos: [-2.4, 1.0, 2.2], look: [-0.8, 0.25, 0] },
  { pos: [0.6, 2.6, 2.2], look: [-0.3, 0.1, 0] },
];

const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = THREE.MathUtils.lerp;

export class ProductStage {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private model: ShoeModel;
  private clock = new THREE.Clock();
  private disposed = false;

  private blend = 0; // 0..3 continuous across the four angles
  private deployTarget = 0;
  private deployCurrent = 0;
  private glowPart: ProductPart | null = null;
  private glowAmount = 0;
  reduced: boolean;

  constructor(canvas: HTMLCanvasElement, reduced: boolean) {
    this.reduced = reduced;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    this.renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, coarse ? 1.5 : 2)
    );
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.0;

    this.scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(
      new RoomEnvironment(),
      0.04
    ).texture;
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);

    const key = new THREE.DirectionalLight("#ffffff", 1.7);
    key.position.set(3, 5, 4);
    this.scene.add(key);
    const fill = new THREE.DirectionalLight("#cfd8e0", 0.6);
    fill.position.set(-4, 2, -3);
    this.scene.add(fill);

    this.model = getShoeModel();
    // edge lines were tuned for the dark home page — re-ink for bone bg
    this.model.group.traverse((o) => {
      if (o instanceof THREE.LineSegments) {
        const m = o.material as THREE.LineBasicMaterial;
        m.color.set("#16181d");
        m.opacity = Math.min(0.5, m.opacity * 2.2);
      }
    });
    this.scene.add(this.model.group);

    // soft contact shadow
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(1.9, 48),
      new THREE.MeshBasicMaterial({
        color: "#16181d",
        transparent: true,
        opacity: 0.18,
      })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -0.46;
    shadow.scale.set(1.2, 0.55, 1);
    this.scene.add(shadow);

    if (reduced) {
      this.resize();
      this.renderOnce();
    } else {
      this.renderer.setAnimationLoop(this.tick);
    }
  }

  resize() {
    const canvas = this.renderer.domElement;
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    if (this.reduced) this.renderOnce();
  }

  /** continuous 0..3 across the four preset angles */
  setBlend(v: number) {
    this.blend = THREE.MathUtils.clamp(v, 0, ANGLES.length - 1);
  }

  setDeploy(v: number) {
    this.deployTarget = THREE.MathUtils.clamp(v, 0, 1);
  }

  setGlow(part: ProductPart | null) {
    if (this.glowPart && this.glowPart !== part)
      this.model.setPartGlow(this.glowPart, 0);
    this.glowPart = part;
  }

  private resolveCamera() {
    const i = Math.min(Math.floor(this.blend), ANGLES.length - 2);
    const p = smooth(this.blend - i);
    const a = ANGLES[i];
    const b = ANGLES[i + 1];
    this.camera.position.set(
      lerp(a.pos[0], b.pos[0], p),
      lerp(a.pos[1], b.pos[1], p),
      lerp(a.pos[2], b.pos[2], p)
    );
    this.camera.lookAt(
      lerp(a.look[0], b.look[0], p),
      lerp(a.look[1], b.look[1], p),
      lerp(a.look[2], b.look[2], p)
    );
  }

  private tick = () => {
    if (this.disposed) return;
    const dt = Math.min(this.clock.getDelta(), 0.05);

    this.deployCurrent +=
      (this.deployTarget - this.deployCurrent) * Math.min(1, dt * 6);
    this.model.setDeploy(this.deployCurrent);
    this.model.spin(this.deployCurrent * 5, dt);
    this.model.group.position.y = -0.45 + this.deployCurrent * 0.275;

    // emissive pulse on the highlighted part — large surfaces get less
    if (this.glowPart) {
      this.glowAmount = Math.min(1, this.glowAmount + dt * 3);
      const scale = { sole: 0.16, wheels: 0.8, exo: 0.55, battery: 0.9 }[
        this.glowPart
      ];
      const pulse =
        this.glowAmount *
        scale *
        (0.65 + 0.35 * Math.sin(this.clock.elapsedTime * 2.4));
      this.model.setPartGlow(this.glowPart, pulse);
    } else if (this.glowAmount > 0) {
      this.glowAmount = Math.max(0, this.glowAmount - dt * 3);
    }

    this.resolveCamera();
    this.renderer.render(this.scene, this.camera);
  };

  renderOnce() {
    this.resolveCamera();
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.disposed = true;
    this.renderer.setAnimationLoop(null);
    this.model.dispose();
    this.renderer.dispose();
  }
}
