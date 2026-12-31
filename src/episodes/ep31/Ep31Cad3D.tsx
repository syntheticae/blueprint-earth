import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import {
  CadBlueprintEdges,
  CadCalloutOverlay,
  CadModel3D,
  easeInOutCubic,
  type CadCallout,
  type CadCameraRigConfig,
  type CadGroupTransform,
} from "../../components/v10";

/**
 * 1. Sculpted 3D Tension-Leg Platform (TLP) Hull, Flared Tendon Porches & 16 Hollow Steel Tendons
 *    (Ch03 focus="hull", Ch04 focus="tendons", Short1 vertical):
 *    Four safety-orange & marine-grey cylindrical buoyant columns linked by submerged ring pontoons,
 *    flared tendon porch brackets clamping 4x4=16 taut vertical hollow steel tendons descending to
 *    seabed suction caissons, topped by a structural truss production deck and lattice drilling derrick.
 *    v12.4/v12.5 invariants: fast revealFrame 2/4/6, 9:16 lx >= 96 ([96..310]), cameraZ >= 16.5, scale <= 0.52.
 */
const TLP_RIG_16X9_HULL: CadCameraRigConfig = {
  cameraFrom: [-3.4, 2.5, 9.6],
  cameraTo: [2.2, 2.0, 9.0],
  target: [0, 0.1, 0],
  fov: 35,
};

const TLP_RIG_16X9_TENDONS: CadCameraRigConfig = {
  cameraFrom: [3.2, -0.4, 9.2],
  cameraTo: [-2.0, -0.1, 8.8],
  target: [0, -0.55, 0],
  fov: 35,
};

const TLP_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [-1.4, 2.2, 14.8],
  cameraTo: [1.4, 1.8, 14.2],
  target: [-0.25, -0.25, 0],
  fov: 38,
};

const tlpGroupTransform =
  (vertical: boolean, focus: "hull" | "tendons") =>
  (frame: number, durationInFrames: number): CadGroupTransform => {
    const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
    const yaw = focus === "tendons" ? 0.42 - t * 0.58 : -0.4 + t * 0.58;
    const surgeX = Math.sin(t * Math.PI * 2) * (vertical ? 0.06 : 0.16);
    return {
      rotation: [0.14, yaw, 0],
      position: [vertical ? -0.32 + surgeX : surgeX, vertical ? -0.05 : -0.05, 0],
      scale: vertical ? 0.56 : 0.82,
    };
  };

const COL_CORNERS: Array<[number, number]> = [
  [-1.25, -1.25],
  [1.25, -1.25],
  [1.25, 1.25],
  [-1.25, 1.25],
];

const TensionLegPlatformMesh: React.FC<{ vertical?: boolean; focus?: "hull" | "tendons" }> = ({
  vertical = false,
  focus = "hull",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = tlpGroupTransform(vertical, focus)(frame, durationInFrames);
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.24);
  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Topside Structural Production Deck Slab */}
      <mesh position={[0, 1.48, 0]}>
        <boxGeometry args={[3.3, 0.42, 3.3]} />
        <meshStandardMaterial color="#334155" emissive="#0F172A" emissiveIntensity={0.22} roughness={0.38} metalness={0.68} />
        <CadBlueprintEdges color="#E2E8F0" />
      </mesh>

      {/* Helideck Cantilever Pad */}
      <mesh position={[-2.15, 1.66, 0.72]}>
        <cylinderGeometry args={[0.56, 0.56, 0.08, 8]} />
        <meshStandardMaterial color="#F5C84B" emissive="#92400E" emissiveIntensity={0.22} roughness={0.34} metalness={0.55} />
        <CadBlueprintEdges color="#FEF3C7" />
      </mesh>

      {/* Central Drilling Derrick Tower */}
      <mesh position={[0, 2.48, 0]}>
        <cylinderGeometry args={[0.2, 0.54, 1.65, 4]} />
        <meshStandardMaterial color="#CBD5E1" emissive="#1E3A5F" emissiveIntensity={0.22} roughness={0.32} metalness={0.72} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>

      {/* Four Giant Buoyant Hull Columns (Safety-Orange Lower + Grey Upper) + Flared Tendon Porches */}
      {COL_CORNERS.map(([cx, cz], i) => {
        const sx = cx < 0 ? -1 : 1;
        const sz = cz < 0 ? -1 : 1;
        return (
          <group key={`tlp_col_${i}`}>
            {/* Upper weathered marine-grey column */}
            <mesh position={[cx, 0.78, cz]}>
              <cylinderGeometry args={[0.42, 0.42, 1.05, 18]} />
              <meshStandardMaterial color="#94A3B8" roughness={0.36} metalness={0.62} />
              <CadBlueprintEdges color="#E2E8F0" />
            </mesh>
            {/* Lower submerged safety-orange buoyant column */}
            <mesh position={[cx, -0.22, cz]}>
              <cylinderGeometry args={[0.44, 0.44, 1.05, 18]} />
              <meshStandardMaterial
                color="#EA580C"
                emissive={focus === "hull" ? "#9A3412" : "#431407"}
                emissiveIntensity={focus === "hull" ? 0.34 + 0.14 * pulse : 0.18}
                roughness={0.32}
                metalness={0.52}
              />
              <CadBlueprintEdges color="#FED7AA" />
            </mesh>
            {/* Flared Steel Tendon Porch Bracket */}
            <mesh position={[cx + sx * 0.42, -0.58, cz + sz * 0.42]}>
              <boxGeometry args={[0.52, 0.28, 0.52]} />
              <meshStandardMaterial
                color="#F5C84B"
                emissive="#B45309"
                emissiveIntensity={0.28 + 0.12 * pulse}
                roughness={0.26}
                metalness={0.82}
              />
              <CadBlueprintEdges color="#FEF3C7" />
            </mesh>
            {/* 4 Hollow Steel Tendon Pipes Per Corner (16 Total!) */}
            {[
              [-0.1, -0.1],
              [0.1, -0.1],
              [-0.1, 0.1],
              [0.1, 0.1],
            ].map(([tx, tz], j) => (
              <mesh key={`tendon_${i}_${j}`} position={[cx + sx * 0.44 + tx, -1.92, cz + sz * 0.44 + tz]}>
                <cylinderGeometry args={[0.048, 0.048, 2.45, 10]} />
                <meshStandardMaterial
                  color={focus === "tendons" ? "#FDE047" : "#7DD3FC"}
                  emissive={focus === "tendons" ? "#CA8A04" : "#0369A1"}
                  emissiveIntensity={focus === "tendons" ? 0.36 + 0.14 * pulse : 0.26}
                  roughness={0.24}
                  metalness={0.85}
                />
              </mesh>
            ))}
            {/* Seabed Suction Caisson Foundation Cluster */}
            <mesh position={[cx + sx * 0.44, -3.22, cz + sz * 0.44]}>
              <cylinderGeometry args={[0.38, 0.38, 0.62, 16]} />
              <meshStandardMaterial color="#D97706" emissive="#78350F" emissiveIntensity={0.24} roughness={0.38} metalness={0.62} />
              <CadBlueprintEdges color="#FDE68A" />
            </mesh>
          </group>
        );
      })}

      {/* Submerged Horizontal Ring Pontoons Linking All 4 Columns */}
      {[
        { pos: [0, -0.58, -1.25] as [number, number, number], size: [2.1, 0.36, 0.42] as [number, number, number] },
        { pos: [0, -0.58, 1.25] as [number, number, number], size: [2.1, 0.36, 0.42] as [number, number, number] },
        { pos: [-1.25, -0.58, 0] as [number, number, number], size: [0.42, 0.36, 2.1] as [number, number, number] },
        { pos: [1.25, -0.58, 0] as [number, number, number], size: [0.42, 0.36, 2.1] as [number, number, number] },
      ].map((p, idx) => (
        <mesh key={`pontoon_${idx}`} position={p.pos}>
          <boxGeometry args={p.size} />
          <meshStandardMaterial color="#C2410C" emissive="#7C2D12" emissiveIntensity={0.22} roughness={0.36} metalness={0.58} />
          <CadBlueprintEdges color="#FDBA74" />
        </mesh>
      ))}

      {/* Central Steel Production Well Riser Pipe */}
      <mesh position={[0, -0.95, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 4.4, 12]} />
        <meshStandardMaterial color="#E2E8F0" roughness={0.28} metalness={0.86} />
      </mesh>
    </group>
  );
};

const TLP_CALLOUTS_16X9_HULL: CadCallout[] = [
  {
    id: "topside_mass",
    anchor3D: [0.45, 1.55, 0.45],
    lx: 78,
    ly: 210,
    label: "60,000 t DECK & HULL",
    sublabel: "4 HOLLOW COLUMNS + RING PONTOONS",
    accent: "brass",
    revealFrame: 2,
  },
  {
    id: "excess_buoy",
    anchor3D: [1.3, -0.2, 1.2],
    lx: 1320,
    ly: 280,
    label: "78,000 t UPWARD BUOYANCY",
    sublabel: "+18,000 t PERMANENT NET PULL",
    accent: "crimson",
    revealFrame: 4,
  },
  {
    id: "tendon_porch",
    anchor3D: [-1.69, -1.85, 1.69],
    lx: 78,
    ly: 710,
    label: "16× HOLLOW STEEL TENDONS",
    sublabel: "80 cm OD · 1,125 t PRETENSION EACH",
    accent: "brass",
    revealFrame: 6,
  },
];

const TLP_CALLOUTS_16X9_TENDONS: CadCallout[] = [
  {
    id: "flex_porch",
    anchor3D: [1.55, -0.58, 1.4],
    lx: 1320,
    ly: 240,
    label: "ELASTOMERIC FLEX-JOINT",
    sublabel: "RUBBER + STEEL SHIMS · ±10° TILT",
    accent: "brass",
    revealFrame: 2,
  },
  {
    id: "pipe_tension",
    anchor3D: [-1.69, -1.85, 1.69],
    lx: 78,
    ly: 460,
    label: "PURE AXIAL TENSION",
    sublabel: "HEAVE < 3 cm · SURGE ±25 m",
    accent: "crimson",
    revealFrame: 4,
  },
  {
    id: "suction_pile",
    anchor3D: [1.69, -3.15, 1.69],
    lx: 1320,
    ly: 720,
    label: "SUCTION CAISSON ANCHORS",
    sublabel: "6 m × 30 m · 3,000 t UPLIFT LOCK",
    accent: "brass",
    revealFrame: 6,
  },
];

const TLP_CALLOUTS_9X16: CadCallout[] = [
  {
    id: "v_buoyancy",
    anchor3D: [-1.25, 0.35, 1.25],
    lx: 96,
    ly: 265,
    label: "78,000 t BUOYANT HULL",
    sublabel: "18,000 t EXCESS LIFT",
    accent: "brass",
    revealFrame: 2,
  },
  {
    id: "v_porch",
    anchor3D: [1.69, -1.85, 1.69],
    lx: 310,
    ly: 405,
    label: "16× STEEL TENDONS",
    sublabel: "1,125 t PULL PER PIPE",
    accent: "crimson",
    revealFrame: 4,
  },
  {
    id: "v_seabed",
    anchor3D: [-1.69, -3.15, 1.69],
    lx: 96,
    ly: 1260,
    label: "SEABED SUCTION SOCKETS",
    sublabel: "HEAVE LOCKED < 3 cm",
    accent: "brass",
    revealFrame: 6,
  },
];

export const TensionLegPlatformCad3D: React.FC<{
  vertical?: boolean;
  focus?: "hull" | "tendons";
}> = ({ vertical = false, focus = "hull" }) => {
  const cameraRig = vertical ? TLP_RIG_9X16 : focus === "tendons" ? TLP_RIG_16X9_TENDONS : TLP_RIG_16X9_HULL;
  const callouts = vertical
    ? TLP_CALLOUTS_9X16
    : focus === "tendons"
    ? TLP_CALLOUTS_16X9_TENDONS
    : TLP_CALLOUTS_16X9_HULL;

  return (
    <AbsoluteFill>
      <CadModel3D
        cameraFrom={cameraRig.cameraFrom}
        cameraTo={cameraRig.cameraTo}
        target={cameraRig.target}
        fov={cameraRig.fov}
        vertical={vertical}
      >
        <TensionLegPlatformMesh vertical={vertical} focus={focus} />
      </CadModel3D>
      <CadCalloutOverlay
        callouts={callouts}
        vertical={vertical}
        cameraRig={cameraRig}
        groupTransform={tlpGroupTransform(vertical, focus)}
      />
    </AbsoluteFill>
  );
};

/**
 * 2. Sculpted 3D Marine 360° Azimuth Thruster Pod (Ch05 DP3 & Short2 vertical):
 *    Shrouded yellow-orange Kort nozzle, 4-bladed rotating bronze propeller, vertical azimuth steering
 *    column mounted under a dark steel drillship hull bottom plate, plus hydro-jet thrust cones.
 */
const THRUSTER_RIG_16X9_NOZZLE: CadCameraRigConfig = {
  cameraFrom: [-2.8, 1.4, 8.2],
  cameraTo: [2.2, 1.1, 7.8],
  target: [0, -0.1, 0],
  fov: 35,
};

const THRUSTER_RIG_16X9_SHAFT: CadCameraRigConfig = {
  cameraFrom: [4.2, 2.3, 6.8],
  cameraTo: [1.8, 1.6, 7.4],
  target: [0.1, 0.25, 0],
  fov: 34,
};

const THRUSTER_RIG_9X16_NOZZLE: CadCameraRigConfig = {
  cameraFrom: [-1.1, 1.3, 14.0],
  cameraTo: [1.1, 1.0, 13.6],
  target: [-0.25, -0.05, 0],
  fov: 38,
};

const THRUSTER_RIG_9X16_SHAFT: CadCameraRigConfig = {
  cameraFrom: [3.2, 2.0, 13.6],
  cameraTo: [0.8, 1.3, 13.4],
  target: [-0.2, 0.15, 0],
  fov: 38,
};

const thrusterGroupTransform =
  (vertical: boolean, focus: "nozzle" | "shaft" = "nozzle") =>
  (frame: number, durationInFrames: number): CadGroupTransform => {
    const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
    const yaw = focus === "shaft" ? 0.65 - t * 0.72 : -0.35 + Math.sin(t * Math.PI * 2) * 0.65;
    return {
      rotation: [focus === "shaft" ? 0.18 : 0.12, yaw, 0],
      position: [vertical ? -0.3 : 0, vertical ? 0.05 : -0.08, 0],
      scale: vertical ? 0.62 : 0.88,
    };
  };

const AzimuthThrusterMesh: React.FC<{ vertical?: boolean; focus?: "nozzle" | "shaft" }> = ({
  vertical = false,
  focus = "nozzle",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = thrusterGroupTransform(vertical, focus)(frame, durationInFrames);
  const propSpin = frame * 0.42;
  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Hull Bottom Steel Mounting Flange */}
      <mesh position={[0, 1.82, 0]}>
        <cylinderGeometry args={[1.32, 1.32, 0.24, 24]} />
        <meshStandardMaterial color="#334155" roughness={0.34} metalness={0.78} />
        <CadBlueprintEdges color="#CBD5E1" />
      </mesh>

      {/* 360° Rotating Azimuth Steering Column */}
      <mesh position={[0, 0.92, 0]}>
        <cylinderGeometry args={[0.56, 0.62, 1.62, 20]} />
        <meshStandardMaterial color="#64748B" roughness={0.3} metalness={0.82} />
        <CadBlueprintEdges color="#E2E8F0" />
      </mesh>

      {/* Lower Torpedo Gearbox Pod */}
      <mesh position={[0, -0.36, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.48, 0.52, 2.25, 20]} />
        <meshStandardMaterial color="#475569" roughness={0.28} metalness={0.84} />
        <CadBlueprintEdges color="#94A3B8" />
      </mesh>

      {/* Safety-Orange Kort Nozzle Shroud */}
      <mesh position={[1.05, -0.36, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[1.18, 1.08, 0.92, 28, 1, true]} />
        <meshStandardMaterial color="#F59E0B" emissive="#B45309" emissiveIntensity={0.28} roughness={0.26} metalness={0.56} side={2} />
        <CadBlueprintEdges color="#FEF3C7" />
      </mesh>

      {/* Rotating 4-Bladed Bronze Propeller Hub + Blades */}
      <group position={[1.02, -0.36, 0]} rotation={[propSpin, 0, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.24, 0.34, 0.65, 16]} />
          <meshStandardMaterial color="#D97706" roughness={0.22} metalness={0.9} />
        </mesh>
        {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((ang, i) => (
          <mesh
            key={`blade_${i}`}
            position={[0, Math.cos(ang) * 0.58, Math.sin(ang) * 0.58]}
            rotation={[ang + 0.35, 0.45, 0]}
          >
            <boxGeometry args={[0.08, 0.86, 0.38]} />
            <meshStandardMaterial color="#F5C84B" emissive="#92400E" emissiveIntensity={0.24} roughness={0.22} metalness={0.88} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

const THRUSTER_CALLOUTS_16X9: CadCallout[] = [
  {
    id: "azimuth_col",
    anchor3D: [-0.55, 1.12, 0.25],
    lx: 78,
    ly: 220,
    label: "360° AZIMUTH STEERING SHAFT",
    sublabel: "8 THRUSTERS · 40 MW DIESEL-ELECTRIC",
    accent: "brass",
    revealFrame: 2,
  },
  {
    id: "kort_nozzle",
    anchor3D: [1.05, 0.72, 0.25],
    lx: 1320,
    ly: 260,
    label: "SHROUDED KORT NOZZLE",
    sublabel: "VECTORED THRUST VS 3-KNOT CURRENT",
    accent: "crimson",
    revealFrame: 4,
  },
  {
    id: "dp3_hold",
    anchor3D: [0.9, -1.05, 0.35],
    lx: 1320,
    ly: 720,
    label: "±1.5 m STATION-KEEPING LOCK",
    sublabel: "ZERO ANCHORS OVER 3,000 m WATER",
    accent: "brass",
    revealFrame: 6,
  },
];

const THRUSTER_CALLOUTS_9X16: CadCallout[] = [
  {
    id: "v_shaft",
    anchor3D: [-0.45, 1.15, 0.2],
    lx: 96,
    ly: 275,
    label: "360° AZIMUTH POD",
    sublabel: "8 UNITS · 40 MW TOTAL",
    accent: "brass",
    revealFrame: 2,
  },
  {
    id: "v_nozzle",
    anchor3D: [1.05, 0.65, 0.2],
    lx: 310,
    ly: 410,
    label: "KORT THRUST NOZZLE",
    sublabel: "ZERO ANCHOR CHAINS",
    accent: "crimson",
    revealFrame: 4,
  },
  {
    id: "v_lock",
    anchor3D: [0.85, -1.05, 0.25],
    lx: 96,
    ly: 1265,
    label: "±1.5 m DYNAMIC HOLD",
    sublabel: "3,000 m ULTRA-DEEPWATER",
    accent: "brass",
    revealFrame: 6,
  },
];

export const AzimuthThrusterCad3D: React.FC<{
  vertical?: boolean;
  focus?: "nozzle" | "shaft";
}> = ({ vertical = false, focus = "nozzle" }) => {
  const cameraRig = vertical
    ? focus === "shaft"
      ? THRUSTER_RIG_9X16_SHAFT
      : THRUSTER_RIG_9X16_NOZZLE
    : focus === "shaft"
    ? THRUSTER_RIG_16X9_SHAFT
    : THRUSTER_RIG_16X9_NOZZLE;
  const callouts = vertical ? THRUSTER_CALLOUTS_9X16 : THRUSTER_CALLOUTS_16X9;

  return (
    <AbsoluteFill>
      <CadModel3D
        cameraFrom={cameraRig.cameraFrom}
        cameraTo={cameraRig.cameraTo}
        target={cameraRig.target}
        fov={cameraRig.fov}
        vertical={vertical}
      >
        <AzimuthThrusterMesh vertical={vertical} focus={focus} />
      </CadModel3D>
      <CadCalloutOverlay
        callouts={callouts}
        vertical={vertical}
        cameraRig={cameraRig}
        groupTransform={thrusterGroupTransform(vertical, focus)}
      />
    </AbsoluteFill>
  );
};
