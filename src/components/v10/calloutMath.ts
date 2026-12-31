import * as THREE from "three";

export type Vec3 = [number, number, number];

export type CalloutElbow = {
  anchorRight: boolean;
  anchorX: number;
  elbowX: number;
};

export type CadCameraRigConfig = {
  cameraFrom: Vec3;
  cameraTo?: Vec3;
  target?: Vec3;
  fov?: number;
};

export type CadGroupTransform = {
  position?: Vec3;
  rotation?: Vec3;
  scale?: number | Vec3;
};

export type ProjectedPoint2D = {
  tx: number;
  ty: number;
  visible: boolean;
};

export type ClampedBox2D = {
  lx: number;
  ly: number;
};

/**
 * Compute clean CAD leader-line anchor & elbow coordinates from the label box center
 * so right-side cards never fold backward off the right edge of the frame.
 */
export function computeCalloutElbow(
  lx: number,
  boxW: number,
  tx: number,
  elbowOffset = 18,
): CalloutElbow {
  const cardCenterX = lx + boxW / 2;
  const anchorRight = cardCenterX < tx;
  const anchorX = anchorRight ? lx + boxW : lx;
  const elbowX = anchorRight ? anchorX + elbowOffset : anchorX - elbowOffset;
  return { anchorRight, anchorX, elbowX };
}

/** Deterministic cubic in-out easing matching Remotion's `Easing.inOut(Easing.cubic)`. */
export function easeInOutCubic(rawT: number): number {
  const t = Math.max(0, Math.min(1, rawT));
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Single source of truth for CadModel3D deterministic camera position at any frame.
 * Shared by `DeterministicCameraRig` (`CadModel3D.tsx`) and `projectCadPoint3D`.
 */
export function computeCameraAtFrame(
  cameraFrom: Vec3,
  cameraTo: Vec3 | undefined,
  frame: number,
  durationInFrames: number,
): Vec3 {
  if (!cameraTo) return [cameraFrom[0], cameraFrom[1], cameraFrom[2]];
  const denom = Math.max(1, durationInFrames - 1);
  const t = easeInOutCubic(frame / denom);
  return [
    cameraFrom[0] + (cameraTo[0] - cameraFrom[0]) * t,
    cameraFrom[1] + (cameraTo[1] - cameraFrom[1]) * t,
    cameraFrom[2] + (cameraTo[2] - cameraFrom[2]) * t,
  ];
}

/**
 * Compute deterministic viewport azimuth/elevation telemetry from active camera position & target.
 */
export function computeCameraTelemetry(
  cameraPos: Vec3,
  target: Vec3 = [0, 0, 0],
): { azimuthDeg: number; elevationDeg: number; distance: number; label: string } {
  const dx = cameraPos[0] - target[0];
  const dy = cameraPos[1] - target[1];
  const dz = cameraPos[2] - target[2];
  const horiz = Math.hypot(dx, dz);
  const distance = Math.hypot(horiz, dy);
  const azimuthDeg = (Math.atan2(dx, dz) * 180) / Math.PI;
  const elevationDeg = (Math.atan2(dy, Math.max(1e-6, horiz)) * 180) / Math.PI;
  const fmtSigned = (deg: number) => `${deg >= 0 ? "+" : "−"}${Math.abs(deg).toFixed(1)}°`;
  return {
    azimuthDeg,
    elevationDeg,
    distance,
    label: `AZ ${fmtSigned(azimuthDeg)} · EL ${fmtSigned(elevationDeg)}`,
  };
}

/**
 * Deterministic 3D-to-2D pinhole projection matching `CadModel3D`'s `<ThreeCanvas>` camera.
 * Eliminates manual 2D pixel guesswork (`tx`/`ty`) and lets `CadCalloutOverlay` reticles track
 * rotating 3D CAD meshes frame-by-frame with zero WebGL readback (`--gl=swangle` safe).
 */
export function projectCadPoint3D(params: {
  point3D: Vec3;
  cameraFrom: Vec3;
  cameraTo?: Vec3;
  target?: Vec3;
  fov?: number;
  frame?: number;
  durationInFrames?: number;
  width?: number;
  height?: number;
  groupTransform?: CadGroupTransform;
}): ProjectedPoint2D {
  const {
    point3D,
    cameraFrom,
    cameraTo,
    target = [0, 0, 0],
    fov = 34,
    frame = 0,
    durationInFrames = 120,
    width = 1920,
    height = 1080,
    groupTransform,
  } = params;

  const world = new THREE.Vector3(point3D[0], point3D[1], point3D[2]);
  if (groupTransform) {
    const pos = groupTransform.position ?? [0, 0, 0];
    const rot = groupTransform.rotation ?? [0, 0, 0];
    const sc = groupTransform.scale ?? 1;
    const scaleVec =
      typeof sc === "number"
        ? new THREE.Vector3(sc, sc, sc)
        : new THREE.Vector3(sc[0], sc[1], sc[2]);
    const mat = new THREE.Matrix4().compose(
      new THREE.Vector3(pos[0], pos[1], pos[2]),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rot[0], rot[1], rot[2], "XYZ")),
      scaleVec,
    );
    world.applyMatrix4(mat);
  }

  const camPos = computeCameraAtFrame(cameraFrom, cameraTo, frame, durationInFrames);
  const camera = new THREE.PerspectiveCamera(fov, width / Math.max(1, height), 0.1, 100);
  camera.position.set(camPos[0], camPos[1], camPos[2]);
  camera.lookAt(target[0], target[1], target[2]);
  camera.updateMatrixWorld(true);
  camera.updateProjectionMatrix();

  const ndc = world.clone().project(camera);
  const tx = Number(((ndc.x * 0.5 + 0.5) * width).toFixed(1));
  const ty = Number(((-ndc.y * 0.5 + 0.5) * height).toFixed(1));
  const visible = Number.isFinite(tx) && Number.isFinite(ty) && ndc.z >= -1 && ndc.z <= 1;
  return { tx, ty, visible };
}

/**
 * Clamp CAD callout card top-left `(lx, ly)` strictly inside SAFE_16X9 or SAFE_9X16 bounds
 * (enforcing `lx + boxW <= 905` on 9:16 so cards never clip into the YouTube Shorts right rail).
 */
export function clampCalloutBox(
  lx: number,
  ly: number,
  boxW: number,
  boxH: number,
  vertical = false,
): ClampedBox2D {
  const minX = vertical ? 58 : 56;
  const maxX = vertical ? 905 : 1864;
  const minY = vertical ? 340 : 172;
  const maxY = vertical ? 1480 : 1016;
  return {
    lx: Math.max(minX, Math.min(Math.max(minX, maxX - boxW), lx)),
    ly: Math.max(minY, Math.min(Math.max(minY, maxY - boxH), ly)),
  };
}

/**
 * Compute deterministic `startFromSec` offset for 2x+ B-roll reuse so repeated clips start at
 * a fresh visual beat while guaranteeing `startFromSec + shotDurationSec <= clipDurationSec - 0.15`
 * (zero frozen end-frames under `loopVideo={false}`).
 */
export function computeReuseStartSec(
  occurrenceIndex: number,
  shotDurationSec: number,
  clipDurationSec: number,
  minStaggerSec = 1.5,
  maxStaggerSec = 2.6,
): number {
  if (occurrenceIndex <= 0) return 0;
  const headroom = Math.max(0, clipDurationSec - shotDurationSec - 0.15);
  if (headroom <= 0.2) return 0;
  if (occurrenceIndex === 1) {
    const preferred = Math.min(maxStaggerSec, Math.max(minStaggerSec, headroom * 0.72));
    return Number(Math.min(headroom, preferred).toFixed(2));
  }
  const frac = occurrenceIndex % 2 === 0 ? 0.45 : 0.88;
  return Number(Math.min(headroom, Math.max(0.25, headroom * frac)).toFixed(2));
}

