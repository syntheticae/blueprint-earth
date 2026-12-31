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
 * 1. Sculpted 3D Open-Architecture Base Pivot & Glazed Alumina Porcelain Insulator
 *    (Ch02 focus="pivot", Ch03 focus="insulator", Short1/Short2 vertical):
 *    Shows three crimson-and-white tubular mast legs converging through triangular bracing
 *    into a forged dark-steel tapered cone perched on a spherical ball-and-socket rocker pin,
 *    supported by a multi-shed ribbed glazed white Al₂O₃ porcelain insulator stack with a
 *    circular brass corona grading ring above a weathered concrete plinth.
 *    Live 3D-tracked anchor3D projection; 9:16 adheres strictly to Ep28/Ep29 Check #17/#18:
 *    cameraZ >= 16.5, scale <= 0.54, lx <= 330, diagonal upper stagger, lower ly >= 1250.
 */
const PIVOT_RIG_16X9_PIVOT: CadCameraRigConfig = {
  cameraFrom: [-2.6, 2.2, 8.8],
  cameraTo: [1.8, 1.8, 8.3],
  target: [0, 0.05, 0],
  fov: 35,
};

const PIVOT_RIG_16X9_INSULATOR: CadCameraRigConfig = {
  cameraFrom: [2.9, -0.5, 8.4],
  cameraTo: [-1.5, -0.1, 8.0],
  target: [0, -0.55, 0],
  fov: 35,
};

const PIVOT_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [-1.1, 2.4, 17.2],
  cameraTo: [1.1, 2.0, 16.8],
  target: [0, 0.0, 0],
  fov: 38,
};

const pivotGroupTransform =
  (vertical: boolean, focus: "pivot" | "insulator") =>
  (frame: number, durationInFrames: number): CadGroupTransform => {
    const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
    const yaw = focus === "insulator" ? 0.38 - t * 0.52 : -0.36 + t * 0.52;
    const tiltZ = focus === "pivot" ? Math.sin(t * Math.PI * 2) * 0.045 : 0;
    return {
      rotation: [0.14, yaw, tiltZ],
      position: [vertical ? -0.18 : 0, vertical ? 0.14 : -0.1, 0],
      scale: vertical ? 0.52 : 0.88,
    };
  };

const LEG_ANGLES = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];

const PorcelainBasePivotMesh: React.FC<{ vertical?: boolean; focus?: "pivot" | "insulator" }> = ({
  vertical = false,
  focus = "pivot",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = pivotGroupTransform(vertical, focus)(frame, durationInFrames);
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.24);
  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Upper Triangular Lattice Mast Legs Converging Inward Into Tapered Cone */}
      {LEG_ANGLES.map((ang, idx) => {
        const topX = Math.cos(ang) * 1.35;
        const topZ = Math.sin(ang) * 1.35;
        const midX = Math.cos(ang) * 0.72;
        const midZ = Math.sin(ang) * 0.72;
        const dx = topX - midX;
        const dz = topZ - midZ;
        const leanZ = Math.atan2(-dx, 1.35);
        const leanX = Math.atan2(dz, 1.35);
        return (
          <group key={`leg_${idx}`}>
            {/* Upper vertical-ish red steel tube */}
            <mesh position={[topX, 1.95, topZ]}>
              <cylinderGeometry args={[0.14, 0.14, 1.25, 14]} />
              <meshStandardMaterial color="#DC2626" emissive="#7F1D1D" emissiveIntensity={0.28} roughness={0.34} metalness={0.55} />
              <CadBlueprintEdges color="#FCA5A5" />
            </mesh>
            {/* Converging diagonal white/red tapered leg strut */}
            <mesh position={[(topX + midX) / 2, 0.92, (topZ + midZ) / 2]} rotation={[leanX, 0, leanZ]}>
              <cylinderGeometry args={[0.13, 0.15, 1.55, 14]} />
              <meshStandardMaterial color="#F1F5F9" emissive="#1E3A5F" emissiveIntensity={0.22} roughness={0.32} metalness={0.48} />
              <CadBlueprintEdges color="#E2E8F0" />
            </mesh>
          </group>
        );
      })}

      {/* Horizontal Triangular Collar Ring Connecting the 3 Legs */}
      <mesh position={[0, 1.48, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.34, 0.08, 10, 3]} />
        <meshStandardMaterial color="#DC2626" roughness={0.36} metalness={0.58} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>

      {/* Forged Dark-Steel Tapered Base Cone (Zero Bolts!) */}
      <mesh position={[0, 0.36, 0]}>
        <cylinderGeometry args={[0.92, 0.34, 0.96, 20]} />
        <meshStandardMaterial
          color="#334155"
          emissive={focus === "pivot" ? "#D99B26" : "#0F172A"}
          emissiveIntensity={focus === "pivot" ? 0.24 + 0.12 * pulse : 0.16}
          roughness={0.28}
          metalness={0.82}
        />
        <CadBlueprintEdges color="#F5C84B" />
      </mesh>

      {/* Spherical Ball-and-Socket Rocker Pivot Pin (M = 0 Hinge) */}
      <mesh position={[0, -0.22, 0]}>
        <sphereGeometry args={[0.36, 20, 16]} />
        <meshStandardMaterial
          color="#F5C84B"
          emissive="#B45309"
          emissiveIntensity={0.32 + 0.14 * pulse}
          roughness={0.22}
          metalness={0.88}
        />
        <CadBlueprintEdges color="#FEF3C7" />
      </mesh>

      {/* Brass Corona Voltage Grading Ring */}
      <mesh position={[0, -0.52, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.28, 0.075, 12, 32]} />
        <meshStandardMaterial color="#F5C84B" emissive="#92400E" emissiveIntensity={0.34} roughness={0.22} metalness={0.88} />
      </mesh>

      {/* Multi-Shed Ribbed Glazed White Alumina Porcelain Base Insulator Stack */}
      <mesh position={[0, -1.24, 0]}>
        <cylinderGeometry args={[0.62, 0.68, 1.38, 22]} />
        <meshStandardMaterial
          color="#F8FAFC"
          emissive={focus === "insulator" ? "#38BDF8" : "#1E3A5F"}
          emissiveIntensity={focus === "insulator" ? 0.26 + 0.12 * pulse : 0.18}
          roughness={0.18}
          metalness={0.12}
        />
      </mesh>
      {[-0.74, -0.98, -1.22, -1.46, -1.70].map((sy, idx) => (
        <mesh key={`shed_${idx}`} position={[0, sy, 0]}>
          <cylinderGeometry args={[0.84, 0.92, 0.13, 24]} />
          <meshStandardMaterial
            color="#FFFFFF"
            emissive={focus === "insulator" ? "#0284C7" : "#1E3A5F"}
            emissiveIntensity={focus === "insulator" ? 0.22 : 0.14}
            roughness={0.16}
            metalness={0.08}
          />
          <CadBlueprintEdges color="#7DD3FC" />
        </mesh>
      ))}

      {/* Reinforced Concrete Foundation Pedestal Block */}
      <mesh position={[0, -2.18, 0]}>
        <boxGeometry args={[2.75, 0.56, 2.75]} />
        <meshStandardMaterial color="#64748B" emissive="#0F172A" emissiveIntensity={0.2} roughness={0.78} metalness={0.08} />
        <CadBlueprintEdges color="#CBD5E1" />
      </mesh>
    </group>
  );
};

const PIVOT_CALLOUTS_16X9_PIVOT: CadCallout[] = [
  {
    id: "converged_legs",
    anchor3D: [-1.15, 1.48, 0.2],
    lx: 78,
    ly: 215,
    label: "3.0 m TRIANGULAR LATTICE",
    sublabel: "ALL 3 LEGS CONVERGE TO 1 POINT",
    accent: "brass",
    revealFrame: 2,
  },
  {
    id: "rocker_pin",
    anchor3D: [0.32, -0.22, 0.15],
    lx: 1320,
    ly: 280,
    label: "BALL-AND-SOCKET ROCKER PIN",
    sublabel: "M = 0 MN·m · ZERO ANCHOR BOLTS",
    accent: "crimson",
    revealFrame: 4,
  },
  {
    id: "concrete_pier",
    anchor3D: [0.95, -2.05, 0.6],
    lx: 1320,
    ly: 720,
    label: "PURE COMPRESSION PIER",
    sublabel: "ZERO BENDING OR UPLIFT TORQUE",
    accent: "brass",
    revealFrame: 6,
  },
];

const PIVOT_CALLOUTS_16X9_INSULATOR: CadCallout[] = [
  {
    id: "corona_ring",
    anchor3D: [-1.25, -0.52, 0.2],
    lx: 78,
    ly: 245,
    label: "BRASS CORONA GRADING RING",
    sublabel: "STOPS 120 kV ARC-OVER IN RAIN",
    accent: "brass",
    revealFrame: 2,
  },
  {
    id: "alumina_stack",
    anchor3D: [0.85, -1.22, 0.25],
    lx: 1320,
    ly: 265,
    label: "GLAZED ALUMINA PORCELAIN",
    sublabel: "500 MPa COMPRESSION · 750 t LOAD",
    accent: "crimson",
    revealFrame: 4,
  },
  {
    id: "rf_float",
    anchor3D: [-0.75, -1.7, 0.4],
    lx: 78,
    ly: 720,
    label: "LIVE 225 kHz RF ISOLATION",
    sublabel: "BLOCKS 2 MW SHORT TO EARTH",
    accent: "brass",
    revealFrame: 6,
  },
];

const PIVOT_CALLOUTS_9X16: CadCallout[] = [
  {
    id: "v_cone",
    anchor3D: [-0.75, 0.48, 0.2],
    lx: 96,
    ly: 430,
    label: "FORGED STEEL CONE",
    sublabel: "ZERO BASE ANCHOR BOLTS",
    accent: "brass",
    revealFrame: 2,
  },
  {
    id: "v_pin",
    anchor3D: [0.36, -0.22, 0.15],
    lx: 310,
    ly: 290,
    label: "M = 0 ROCKER PIN",
    sublabel: "ROCKS FREELY IN GALES",
    accent: "crimson",
    revealFrame: 4,
  },
  {
    id: "v_ceramic",
    anchor3D: [0.65, -1.35, 0.25],
    lx: 96,
    ly: 1260,
    label: "500 MPa ALUMINA CERAMIC",
    sublabel: "750 t LOAD · 120 kV ISOLATION",
    accent: "brass",
    revealFrame: 6,
  },
];

export const PorcelainBasePivotCad3D: React.FC<{
  vertical?: boolean;
  focus?: "pivot" | "insulator";
}> = ({ vertical = false, focus = "pivot" }) => {
  const cameraRig = vertical
    ? PIVOT_RIG_9X16
    : focus === "insulator"
      ? PIVOT_RIG_16X9_INSULATOR
      : PIVOT_RIG_16X9_PIVOT;
  const callouts = vertical
    ? PIVOT_CALLOUTS_9X16
    : focus === "insulator"
      ? PIVOT_CALLOUTS_16X9_INSULATOR
      : PIVOT_CALLOUTS_16X9_PIVOT;

  return (
    <AbsoluteFill>
      <CadModel3D
        cameraFrom={cameraRig.cameraFrom}
        cameraTo={cameraRig.cameraTo}
        target={cameraRig.target}
        fov={cameraRig.fov}
        vertical={vertical}
        showTelemetry
      >
        <PorcelainBasePivotMesh vertical={vertical} focus={focus} />
      </CadModel3D>
      <CadCalloutOverlay
        callouts={callouts}
        vertical={vertical}
        cameraRig={cameraRig}
        groupTransform={pivotGroupTransform(vertical, focus)}
      />
    </AbsoluteFill>
  );
};

/**
 * 2. Sculpted 3D Upper Mast Crown with Anti-Torque Star Outrigger Arm,
 *    Dual Guy Strands, Interlocking Ceramic Johnny-Ball Insulators & Stockbridge Damper
 *    (Ch05 focus="star"|"damper"):
 *    Shows why 1991 Warsaw twisted on a single base pin and how modern star arms + dampers lock it.
 */
const STAR_RIG_16X9_STAR: CadCameraRigConfig = {
  cameraFrom: [-2.8, 2.8, 9.2],
  cameraTo: [2.0, 2.2, 8.6],
  target: [0, 0.0, 0],
  fov: 35,
};

const STAR_RIG_16X9_DAMPER: CadCameraRigConfig = {
  cameraFrom: [2.6, 1.4, 8.2],
  cameraTo: [-1.4, 1.0, 7.8],
  target: [0.6, -0.3, 0],
  fov: 35,
};

const starGroupTransform =
  (vertical: boolean, focus: "star" | "damper") =>
  (frame: number, durationInFrames: number): CadGroupTransform => {
    const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
    const yaw = focus === "damper" ? 0.34 - t * 0.44 : -0.4 + t * 0.56;
    return {
      rotation: [0.18, yaw, 0],
      position: [vertical ? -0.15 : 0, vertical ? 0.1 : -0.05, 0],
      scale: vertical ? 0.5 : 0.86,
    };
  };

const TorqueStarMesh: React.FC<{ vertical?: boolean; focus?: "star" | "damper" }> = ({
  vertical = false,
  focus = "star",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = starGroupTransform(vertical, focus)(frame, durationInFrames);
  const vib = Math.sin(frame * 0.35) * 0.05;
  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Central 3-Leg Triangular Steel Lattice Mast Section */}
      {LEG_ANGLES.map((ang, idx) => {
        const lx = Math.cos(ang) * 0.82;
        const lz = Math.sin(ang) * 0.82;
        return (
          <mesh key={`sleg_${idx}`} position={[lx, 0, lz]}>
            <cylinderGeometry args={[0.11, 0.11, 4.2, 12]} />
            <meshStandardMaterial color={idx % 2 === 0 ? "#DC2626" : "#F8FAFC"} roughness={0.34} metalness={0.56} />
            <CadBlueprintEdges color="#E2E8F0" />
          </mesh>
        );
      })}
      {[-1.35, -0.45, 0.45, 1.35].map((ry, i) => (
        <mesh key={`ring_${i}`} position={[0, ry, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.82, 0.055, 8, 3]} />
          <meshStandardMaterial color="#E2E8F0" roughness={0.35} metalness={0.62} />
        </mesh>
      ))}

      {/* Wide 3-Point Anti-Torque Star Outrigger Arm Frame (Lever Arm Against Twist) */}
      {LEG_ANGLES.map((ang, idx) => {
        const ox = Math.cos(ang) * 2.15;
        const oz = Math.sin(ang) * 2.15;
        return (
          <group key={`arm_${idx}`}>
            <mesh position={[ox * 0.55, 0.42, oz * 0.55]} rotation={[0, -ang, Math.PI / 2]}>
              <boxGeometry args={[0.18, 2.3, 0.18]} />
              <meshStandardMaterial
                color={focus === "star" ? "#F5C84B" : "#94A3B8"}
                emissive={focus === "star" ? "#92400E" : "#1E293B"}
                emissiveIntensity={focus === "star" ? 0.34 : 0.16}
                roughness={0.28}
                metalness={0.78}
              />
              <CadBlueprintEdges color="#FEF3C7" />
            </mesh>
            {/* Split Dual Guy Wires Departing Left/Right from Star Tip */}
            {[-0.24, 0.24].map((offset, j) => {
              const tx = ox + Math.cos(ang + offset) * 1.1;
              const tz = oz + Math.sin(ang + offset) * 1.1;
              return (
                <group key={`strand_${idx}_${j}`}>
                  <mesh position={[(ox + tx) / 2, -0.35, (oz + tz) / 2]} rotation={[0.45 * Math.sin(ang), 0, -0.45 * Math.cos(ang)]}>
                    <cylinderGeometry args={[0.045, 0.045, 2.25, 8]} />
                    <meshStandardMaterial color="#CBD5E1" roughness={0.3} metalness={0.85} />
                  </mesh>
                  {/* Interlocking White Glazed Ceramic Johnny-Ball Strain Insulator */}
                  <mesh position={[(ox + tx) * 0.55, -0.42, (oz + tz) * 0.55]}>
                    <sphereGeometry args={[0.18, 14, 12]} />
                    <meshStandardMaterial color="#FFFFFF" emissive="#0284C7" emissiveIntensity={0.24} roughness={0.18} metalness={0.08} />
                  </mesh>
                </group>
              );
            })}
          </group>
        );
      })}

      {/* Sculpted Cast-Iron Stockbridge Barbell Damper Mounted on Foreground Cable */}
      <group position={[2.25, -0.58 + vib, 0.25]} rotation={[0, 0.2, -0.42]}>
        {/* Aluminum Central Clamp */}
        <mesh>
          <boxGeometry args={[0.24, 0.28, 0.22]} />
          <meshStandardMaterial color="#94A3B8" roughness={0.3} metalness={0.82} />
          <CadBlueprintEdges color="#FFFFFF" />
        </mesh>
        {/* Messenger Stem */}
        <mesh position={[0, -0.18, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.04, 0.04, 1.35, 10]} />
          <meshStandardMaterial color="#CBD5E1" roughness={0.3} metalness={0.84} />
        </mesh>
        {/* Twin Cast-Iron Flared Bell Weights */}
        {[-0.72, 0.72].map((bx, bi) => (
          <mesh key={`bell_${bi}`} position={[bx, -0.18 + (bi === 0 ? vib : -vib), 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.19, 0.14, 0.36, 16]} />
            <meshStandardMaterial
              color={focus === "damper" ? "#38BDF8" : "#64748B"}
              emissive={focus === "damper" ? "#0369A1" : "#0F172A"}
              emissiveIntensity={focus === "damper" ? 0.38 : 0.2}
              roughness={0.34}
              metalness={0.76}
            />
            <CadBlueprintEdges color="#E0F2FE" />
          </mesh>
        ))}
      </group>
    </group>
  );
};

const STAR_CALLOUTS_16X9_STAR: CadCallout[] = [
  {
    id: "star_arm",
    anchor3D: [-1.4, 0.42, 0.8],
    lx: 78,
    ly: 215,
    label: "ANTI-TORQUE STAR ARMS",
    sublabel: "WIDE LEVER LOCKS OUT MAST TWIST",
    accent: "brass",
    revealFrame: 2,
  },
  {
    id: "johnny_balls",
    anchor3D: [1.5, -0.42, 1.1],
    lx: 1320,
    ly: 260,
    label: "DUAL SPLIT GUY STRANDS",
    sublabel: "PREVENTS 1991 WARSAW TORSION",
    accent: "crimson",
    revealFrame: 4,
  },
  {
    id: "stockbridge",
    anchor3D: [2.25, -0.68, 0.25],
    lx: 1320,
    ly: 720,
    label: "STOCKBRIDGE BARBELL DAMPER",
    sublabel: "DISSIPATES 8 m ICE GALLOPING",
    accent: "brass",
    revealFrame: 6,
  },
];

const STAR_CALLOUTS_16X9_DAMPER: CadCallout[] = [
  {
    id: "d_clamp",
    anchor3D: [2.25, -0.58, 0.25],
    lx: 1320,
    ly: 245,
    label: "TUNED BARBELL MASSES",
    sublabel: "FLEX OUT OF PHASE TO KILL WAVES",
    accent: "crimson",
    revealFrame: 2,
  },
  {
    id: "d_insul",
    anchor3D: [-1.2, -0.42, 1.0],
    lx: 78,
    ly: 265,
    label: "CERAMIC EGG INSULATORS",
    sublabel: "FAIL-SAFE INTERLOCKING COMPRESSION",
    accent: "brass",
    revealFrame: 4,
  },
  {
    id: "d_shaft",
    anchor3D: [0.0, 1.1, 0.4],
    lx: 78,
    ly: 720,
    label: "3-LEG TUBULAR LATTICE",
    sublabel: "LIGHTWEIGHT LOW-DRAG PROFILE",
    accent: "brass",
    revealFrame: 6,
  },
];

export const TorqueStarAndGuyAnchorCad3D: React.FC<{
  vertical?: boolean;
  focus?: "star" | "damper";
}> = ({ vertical = false, focus = "star" }) => {
  const cameraRig = focus === "damper" ? STAR_RIG_16X9_DAMPER : STAR_RIG_16X9_STAR;
  const callouts = focus === "damper" ? STAR_CALLOUTS_16X9_DAMPER : STAR_CALLOUTS_16X9_STAR;

  return (
    <AbsoluteFill>
      <CadModel3D
        cameraFrom={cameraRig.cameraFrom}
        cameraTo={cameraRig.cameraTo}
        target={cameraRig.target}
        fov={cameraRig.fov}
        vertical={vertical}
        showTelemetry
      >
        <TorqueStarMesh vertical={vertical} focus={focus} />
      </CadModel3D>
      <CadCalloutOverlay
        callouts={callouts}
        vertical={vertical}
        cameraRig={cameraRig}
        groupTransform={starGroupTransform(vertical, focus)}
      />
    </AbsoluteFill>
  );
};
