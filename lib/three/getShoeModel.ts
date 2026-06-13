import * as THREE from "three";

/**
 * Single source of truth for the STRIDE shoe model.
 *
 * No /public/models/shoe.glb exists yet, so this builds the "engineering
 * ghost" — an intentional technical hologram of the product. When a real
 * scan lands, set USE_GLB = true and implement the loader branch; every
 * page already consumes the same ShoeModel interface.
 */
export const USE_GLB = false;

export type ShoeModel = {
  group: THREE.Group;
  parts: {
    sole: THREE.Group;
    wheels: THREE.Group;
    exo: THREE.Group;
    upper: THREE.Group;
    battery: THREE.Group;
  };
  /** empty Object3Ds parented to the model — project these for HTML labels */
  anchors: Record<string, THREE.Object3D>;
  /** 0 = walk (wheels flush), 1 = roll (wheels rotated 90° + deployed) */
  setDeploy(t: number): void;
  /** gait cycle phase 0..1 — flexes the ankle exoskeleton */
  setGait(t: number): void;
  /** spin deployed wheels; call per frame with delta seconds */
  spin(speed: number, dt: number): void;
  /** cyan emissive glow per named part, amount 0..1 */
  setPartGlow(part: keyof ShoeModel["parts"], amount: number): void;
  /** current deploy value (read-only convenience) */
  getDeploy(): number;
  dispose(): void;
};

const ACCENT = new THREE.Color("#4fd8e0");

function makeEdges(
  geometry: THREE.BufferGeometry,
  opacity: number,
  threshold = 12
) {
  const edges = new THREE.EdgesGeometry(geometry, threshold);
  const mat = new THREE.LineBasicMaterial({
    color: "#e8e5df",
    transparent: true,
    opacity,
  });
  return new THREE.LineSegments(edges, mat);
}

function soleOutline(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-1.2, 0);
  s.quadraticCurveTo(-1.24, 0.32, -0.9, 0.35);
  s.lineTo(-0.15, 0.37);
  s.quadraticCurveTo(0.55, 0.46, 1.0, 0.34);
  s.quadraticCurveTo(1.28, 0.2, 1.28, 0);
  s.quadraticCurveTo(1.28, -0.2, 1.0, -0.34);
  s.quadraticCurveTo(0.55, -0.46, -0.15, -0.37);
  s.lineTo(-0.9, -0.35);
  s.quadraticCurveTo(-1.24, -0.32, -1.2, 0);
  return s;
}

export function getShoeModel(): ShoeModel {
  const group = new THREE.Group();
  group.name = "strideShoe";

  const chassisMat = new THREE.MeshStandardMaterial({
    color: "#23262d",
    metalness: 0.85,
    roughness: 0.38,
    emissive: ACCENT,
    emissiveIntensity: 0,
  });
  const exoMat = new THREE.MeshStandardMaterial({
    color: "#2b2f37",
    metalness: 0.9,
    roughness: 0.3,
    emissive: ACCENT,
    emissiveIntensity: 0,
  });
  const tireMat = new THREE.MeshStandardMaterial({
    color: "#0c0d10",
    metalness: 0.4,
    roughness: 0.65,
    emissive: ACCENT,
    emissiveIntensity: 0,
  });
  const rimMat = new THREE.MeshStandardMaterial({
    color: "#101216",
    metalness: 0.7,
    roughness: 0.35,
    emissive: ACCENT,
    emissiveIntensity: 0,
    toneMapped: false,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: "#dfe6e8",
    transmission: 1,
    ior: 1.5,
    thickness: 0.5,
    roughness: 0.08,
    metalness: 0,
    transparent: true,
    opacity: 1,
    side: THREE.DoubleSide,
  });
  const batteryMat = new THREE.MeshStandardMaterial({
    color: "#181b20",
    metalness: 0.8,
    roughness: 0.4,
    emissive: ACCENT,
    emissiveIntensity: 0.05,
  });

  /* ---------- sole chassis ---------- */
  const sole = new THREE.Group();
  sole.name = "soleChassis";
  const soleGeo = new THREE.ExtrudeGeometry(soleOutline(), {
    depth: 0.26,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 3,
    curveSegments: 24,
  });
  soleGeo.rotateX(-Math.PI / 2);
  const soleMesh = new THREE.Mesh(soleGeo, chassisMat);
  soleMesh.position.y = 0.04;
  sole.add(soleMesh);
  sole.add(
    (() => {
      const e = makeEdges(soleGeo, 0.16, 18);
      e.position.y = 0.04;
      return e;
    })()
  );

  // wheel channel — dark recessed slot along the centerline
  const channelGeo = new THREE.BoxGeometry(2.1, 0.16, 0.22);
  const channel = new THREE.Mesh(
    channelGeo,
    new THREE.MeshStandardMaterial({
      color: "#08090b",
      metalness: 0.3,
      roughness: 0.8,
    })
  );
  channel.position.set(0, 0.06, 0);
  sole.add(channel);
  group.add(sole);

  /* ---------- wheel module: 4 recessed inline wheels ---------- */
  const wheels = new THREE.Group();
  wheels.name = "wheelModule";
  const wheelXs = [-0.82, -0.28, 0.28, 0.82];
  const wheelGeo = new THREE.CylinderGeometry(0.155, 0.155, 0.085, 28);
  const rimGeo = new THREE.TorusGeometry(0.115, 0.014, 10, 36);
  rimGeo.rotateX(Math.PI / 2); // torus into the cylinder's XZ plane
  const hubGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.095, 16);

  type WheelUnit = {
    pivot: THREE.Group;
    wheel: THREE.Mesh;
    rim: THREE.Mesh;
    rimMat: THREE.MeshStandardMaterial;
  };
  const units: WheelUnit[] = [];

  for (const wx of wheelXs) {
    const pivot = new THREE.Group();
    pivot.position.set(wx, 0.17, 0);
    const wheel = new THREE.Mesh(wheelGeo, tireMat);
    const unitRimMat = rimMat.clone();
    const rim = new THREE.Mesh(rimGeo, unitRimMat);
    const rim2 = new THREE.Mesh(rimGeo, unitRimMat);
    rim.position.y = 0.044;
    rim2.position.y = -0.044;
    const hub = new THREE.Mesh(hubGeo, exoMat);
    wheel.add(rim, rim2, hub);
    wheel.add(makeEdges(wheelGeo, 0.12, 30));
    pivot.add(wheel);
    wheels.add(pivot);
    units.push({ pivot, wheel, rim, rimMat: unitRimMat });
  }
  group.add(wheels);

  /* ---------- ankle exoskeleton: swept tubes + cuff ---------- */
  const exo = new THREE.Group();
  exo.name = "ankleDrive";

  const strutPath = (side: 1 | -1) =>
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.45, 0.28, 0.3 * side),
      new THREE.Vector3(-0.82, 0.34, 0.26 * side),
      new THREE.Vector3(-1.02, 0.48, 0.2 * side),
      new THREE.Vector3(-0.95, 0.68, 0.17 * side),
    ]);
  for (const side of [1, -1] as const) {
    const tubeGeo = new THREE.TubeGeometry(strutPath(side), 32, 0.035, 10);
    exo.add(new THREE.Mesh(tubeGeo, exoMat));
  }
  // heel arc joining the two struts
  const heelArc = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.02, 0.46, 0.2),
    new THREE.Vector3(-1.14, 0.44, 0),
    new THREE.Vector3(-1.02, 0.46, -0.2),
  ]);
  exo.add(new THREE.Mesh(new THREE.TubeGeometry(heelArc, 24, 0.03, 10), exoMat));

  // ankle joint actuators — the robotic drive units, one per side
  const actuatorGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.06, 20);
  actuatorGeo.rotateX(Math.PI / 2);
  const actuatorRingGeo = new THREE.TorusGeometry(0.085, 0.012, 10, 32);
  const actuatorMats: THREE.MeshStandardMaterial[] = [];
  for (const side of [1, -1] as const) {
    const act = new THREE.Mesh(actuatorGeo, exoMat);
    act.position.set(-0.95, 0.68, 0.19 * side);
    const ringMat = rimMat.clone();
    ringMat.emissiveIntensity = 0.5;
    actuatorMats.push(ringMat);
    const ring = new THREE.Mesh(actuatorRingGeo, ringMat);
    ring.position.copy(act.position);
    ring.position.z += 0.035 * side;
    exo.add(act, ring);
  }

  // ankle group — cuff + upper struts, rotates for gait
  const ankleGroup = new THREE.Group();
  ankleGroup.position.set(-0.95, 0.68, 0);
  for (const side of [1, -1] as const) {
    const upperStrut = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0.17 * side),
      new THREE.Vector3(0.03, 0.17, 0.16 * side),
      new THREE.Vector3(0.02, 0.3, 0.15 * side),
    ]);
    ankleGroup.add(
      new THREE.Mesh(new THREE.TubeGeometry(upperStrut, 20, 0.03, 10), exoMat)
    );
  }
  const cuffGeo = new THREE.TorusGeometry(0.19, 0.032, 12, 40);
  cuffGeo.rotateX(Math.PI / 2);
  const cuff = new THREE.Mesh(cuffGeo, exoMat);
  cuff.position.set(0.02, 0.34, 0);
  cuff.scale.set(1.12, 1, 0.82);
  ankleGroup.add(cuff);
  ankleGroup.add(
    (() => {
      const e = makeEdges(cuffGeo, 0.14, 40);
      e.position.copy(cuff.position);
      e.scale.copy(cuff.scale);
      return e;
    })()
  );
  exo.add(ankleGroup);
  group.add(exo);

  /* ---------- translucent glass upper ---------- */
  const upper = new THREE.Group();
  upper.name = "upper";

  const toeGeo = new THREE.SphereGeometry(
    0.5, 24, 18, 0, Math.PI * 2, 0, Math.PI / 2
  );
  toeGeo.scale(1.55, 0.72, 0.74);
  const toe = new THREE.Mesh(toeGeo, glassMat);
  toe.position.set(0.42, 0.3, 0);
  upper.add(toe);

  const midGeo = new THREE.SphereGeometry(
    0.46, 20, 16, 0, Math.PI * 2, 0, Math.PI / 2
  );
  midGeo.scale(1.3, 1.18, 0.7);
  const mid = new THREE.Mesh(midGeo, glassMat);
  mid.position.set(-0.5, 0.3, 0);
  upper.add(mid);

  // technical wireframe grid over the glass — the "hologram" read
  const toeWire = new THREE.SphereGeometry(
    0.505, 12, 7, 0, Math.PI * 2, 0, Math.PI / 2
  );
  toeWire.scale(1.55, 0.72, 0.74);
  const toeEdges = makeEdges(toeWire, 0.1, 1);
  toeEdges.position.copy(toe.position);
  upper.add(toeEdges);
  const midWire = new THREE.SphereGeometry(
    0.465, 12, 7, 0, Math.PI * 2, 0, Math.PI / 2
  );
  midWire.scale(1.3, 1.18, 0.7);
  const midEdges = makeEdges(midWire, 0.1, 1);
  midEdges.position.copy(mid.position);
  upper.add(midEdges);
  group.add(upper);

  /* ---------- battery module — slim slab visible through the glass ---------- */
  const battery = new THREE.Group();
  battery.name = "battery";
  const battGeo = new THREE.BoxGeometry(0.52, 0.07, 0.34);
  const batt = new THREE.Mesh(battGeo, batteryMat);
  batt.position.set(-0.45, 0.36, 0);
  battery.add(batt);
  const battEdge = makeEdges(battGeo, 0.18, 12);
  battEdge.position.copy(batt.position);
  battery.add(battEdge);
  group.add(battery);

  /* ---------- label anchors ---------- */
  const anchors: Record<string, THREE.Object3D> = {};
  const anchorDefs: Record<string, [number, number, number]> = {
    ankle: [-0.95, 0.8, 0.25],
    actuator: [-0.95, 0.6, 0.3],
    wheelFront: [0.82, 0.06, 0.25],
    wheelRear: [-0.82, 0.06, 0.25],
    battery: [-0.45, 0.42, 0.25],
    toe: [0.95, 0.35, 0.2],
    sole: [0.2, 0.02, 0.4],
  };
  for (const [name, pos] of Object.entries(anchorDefs)) {
    const a = new THREE.Object3D();
    a.position.set(...pos);
    a.name = `anchor:${name}`;
    group.add(a);
    anchors[name] = a;
  }

  // center the model vertically around its visual middle
  group.position.y = -0.45;

  /* ---------- state ---------- */
  let deploy = 0;
  const STOW_Y = 0.17;
  const DEPLOY_Y = -0.12;

  const setDeploy = (t: number) => {
    deploy = THREE.MathUtils.clamp(t, 0, 1);
    for (const u of units) {
      u.pivot.rotation.x = (deploy * Math.PI) / 2;
      u.pivot.position.y = THREE.MathUtils.lerp(STOW_Y, DEPLOY_Y, deploy);
      u.rimMat.emissiveIntensity = deploy * 2.4;
    }
  };

  const setGait = (t: number) => {
    const phase = t * Math.PI * 2;
    ankleGroup.rotation.z = Math.sin(phase) * 0.28;
    const pulse = 0.5 + Math.abs(Math.cos(phase)) * 1.6;
    for (const m of actuatorMats) m.emissiveIntensity = pulse;
  };

  const spin = (speed: number, dt: number) => {
    for (const u of units) u.wheel.rotation.y += speed * dt;
  };

  const partGlowTargets: Record<string, THREE.MeshStandardMaterial[]> = {
    sole: [chassisMat],
    wheels: [tireMat, ...units.map((u) => u.rimMat)],
    exo: [exoMat],
    upper: [],
    battery: [batteryMat],
  };
  const setPartGlow = (part: keyof ShoeModel["parts"], amount: number) => {
    if (part === "upper") {
      glassMat.emissive = ACCENT;
      glassMat.emissiveIntensity = amount * 0.35;
      return;
    }
    for (const m of partGlowTargets[part]) {
      const base = m === batteryMat ? 0.05 : 0;
      m.emissiveIntensity = base + amount * (m === tireMat ? 0.35 : 0.9);
    }
  };

  const dispose = () => {
    group.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material)
          ? obj.material
          : [obj.material];
        mats.forEach((m) => m.dispose());
      }
    });
  };

  return {
    group,
    parts: { sole, wheels, exo, upper, battery },
    anchors,
    setDeploy,
    setGait,
    spin,
    setPartGlow,
    getDeploy: () => deploy,
    dispose,
  };
}
