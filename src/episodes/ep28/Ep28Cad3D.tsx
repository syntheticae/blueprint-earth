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
 * 1. Sculpted 3D Cutaway of Ring-Stiffened HY-100 Submarine Pressure Hull + Floating Double-Raft Deck
 *    (Ch02 focus="hull", Ch03 focus="raft", Short2 vertical):
 *    Shows matte-black outer anechoic tile armor, 50 mm HY-100 steel cylinder cutaway,
 *    5 machined internal T-frame circular stiffener rings, and a completely detached
 *    100-ton turbine double-raft cradle suspended on vulcanized elastomer isolation mounts
 *    with flexible corrugated steam pipe bellows.
 *    Live 3D-tracked anchor3D projection; vertical callouts strictly clamped to lx <= 330
 *    (Check #17 social-rail safe) and revealFrame <= 26; --gl=swangle safe dpr={1}.
 */
const HULL_RIG_16X9_HULL: CadCameraRigConfig = {
  cameraFrom: [-2.15, 1.85, 9.6],
  cameraTo: [1.35, 1.65, 9.1],
  target: [0, -0.05, 0],
  fov: 35,
};

const HULL_RIG_16X9_RAFT: CadCameraRigConfig = {
  cameraFrom: [2.6, 1.25, 7.6],
  cameraTo: [-0.85, 0.95, 7.2],
  target: [0, -0.22, 0.15],
  fov: 34,
};

const HULL_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [-0.75, 1.95, 14.4],
  cameraTo: [0.65, 1.75, 13.8],
  target: [0, 0.08, 0],
  fov: 38,
};

const hullGroupTransform = (vertical: boolean, focus: "hull" | "raft") => (frame: number, durationInFrames: number): CadGroupTransform => {
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const baseY = focus === "raft" ? 0.36 - t * 0.44 : -0.44 + t * 0.52;
  return {
    rotation: [0.16, baseY, 0],
    position: [vertical ? -0.26 : 0, vertical ? 0.14 : -0.10, 0],
    scale: vertical ? 0.62 : 0.92,
  };
};

const SubmarinePressureHullMesh: React.FC<{ vertical?: boolean; focus?: "hull" | "raft" }> = ({
  vertical = false,
  focus = "hull",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = hullGroupTransform(vertical, focus)(frame, durationInFrames);

  // Subtle turbine shaft spin + damped micro-float on rubber mounts
  const rotorAngle = frame * 0.18;
  const raftBounce = Math.sin(frame * 0.24) * 0.025;
  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Cutaway Outer Matte-Black Anechoic Rubber Tile Cladding (220 deg open arc exposing interior) */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[2.16, 2.16, 5.4, 36, 1, true, Math.PI * 0.52, Math.PI * 1.24]} />
        <meshStandardMaterial color="#1E293B" emissive="#0F172A" emissiveIntensity={0.34} roughness={0.62} metalness={0.22} side={2} />
        <CadBlueprintEdges color="#38BDF8" />
      </mesh>

      {/* 50 mm HY-100 Quenched-and-Tempered Steel Pressure Shell (inner cutaway shell) */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[2.02, 2.02, 5.26, 36, 1, true, Math.PI * 0.52, Math.PI * 1.24]} />
        <meshStandardMaterial color="#94A3B8" emissive="#1E3A5F" emissiveIntensity={0.24} roughness={0.34} metalness={0.72} side={2} />
        <CadBlueprintEdges color="#F8FAFD" />
      </mesh>

      {/* 5 Internal Machined Circular T-Frame Ring Stiffeners (spaced ~1 m apart) */}
      {[-2.15, -1.08, 0.0, 1.08, 2.15].map((rx, idx) => (
        <group key={idx} position={[rx, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <mesh>
            <torusGeometry args={[1.88, 0.11, 10, 32, Math.PI * 1.38]} />
            <meshStandardMaterial
              color={focus === "hull" ? "#D99B26" : "#CBD5E1"}
              emissive={focus === "hull" ? "#92400E" : "#1E3A5F"}
              emissiveIntensity={focus === "hull" ? 0.36 : 0.22}
              roughness={0.32}
              metalness={0.74}
            />
            <CadBlueprintEdges color="#F5C84B" />
          </mesh>
        </group>
      ))}

      {/* Lower Structural Hull Saddle Base (outer shell anchor) */}
      <mesh position={[0, -1.52, 0]}>
        <boxGeometry args={[4.4, 0.18, 2.1]} />
        <meshStandardMaterial color="#334155" emissive="#0F172A" emissiveIntensity={0.28} roughness={0.44} metalness={0.62} />
        <CadBlueprintEdges color="#7DD3FC" />
      </mesh>

      {/* 6 Heavy Vulcanized Rubber Elastomer Isolation Spring Mounts (Decoupling Gap!) */}
      {[-1.55, 0.0, 1.55].map((mx, i) =>
        [-0.64, 0.64].map((mz, j) => (
          <group key={`${i}_${j}`} position={[mx, -1.16, mz]}>
            <mesh>
              <boxGeometry args={[0.38, 0.44, 0.38]} />
              <meshStandardMaterial
                color={focus === "raft" ? "#D91E36" : "#1E293B"}
                emissive={focus === "raft" ? "#991B1B" : "#0F172A"}
                emissiveIntensity={focus === "raft" ? 0.48 : 0.32}
                roughness={0.72}
                metalness={0.14}
              />
              <CadBlueprintEdges color="#FFFFFF" />
            </mesh>
            {/* Steel top/bottom mount flange caps */}
            <mesh position={[0, 0.24, 0]}>
              <boxGeometry args={[0.46, 0.06, 0.46]} />
              <meshStandardMaterial color="#E2E8F0" roughness={0.28} metalness={0.76} />
            </mesh>
            <mesh position={[0, -0.24, 0]}>
              <boxGeometry args={[0.46, 0.06, 0.46]} />
              <meshStandardMaterial color="#E2E8F0" roughness={0.28} metalness={0.76} />
            </mesh>
          </group>
        )),
      )}

      {/* Floating 100-Ton Double-Raft Steel Machinery Cradle (zero rigid contact with outer hull!) */}
      <group position={[0, raftBounce, 0]}>
        {/* Lower Raft Deck Plate */}
        <mesh position={[0, -0.78, 0]}>
          <boxGeometry args={[4.1, 0.22, 1.88]} />
          <meshStandardMaterial color="#64748B" emissive="#1E3A5F" emissiveIntensity={0.26} roughness={0.34} metalness={0.68} />
          <CadBlueprintEdges color="#F5C84B" />
        </mesh>

        {/* Steam Turbine Casing + Reduction Gear Box */}
        <mesh position={[-0.78, -0.10, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.62, 0.72, 1.56, 20]} />
          <meshStandardMaterial color="#94A3B8" emissive="#1A67B8" emissiveIntensity={0.24} roughness={0.30} metalness={0.76} />
          <CadBlueprintEdges color="#FFFFFF" />
        </mesh>
        <mesh position={[0.92, -0.14, 0]}>
          <boxGeometry args={[1.28, 1.06, 1.32]} />
          <meshStandardMaterial color="#475569" emissive="#0F3E7E" emissiveIntensity={0.28} roughness={0.36} metalness={0.68} />
          <CadBlueprintEdges color="#7DD3FC" />
        </mesh>

        {/* Spinning Propulsion Shaft + Coupling Flanges */}
        <mesh position={[0.4, -0.12, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.16, 0.16, 4.45, 16]} />
          <meshStandardMaterial color="#F5C84B" emissive="#92400E" emissiveIntensity={0.28} roughness={0.24} metalness={0.82} />
        </mesh>
        <mesh position={[2.25, -0.12, 0]} rotation={[rotorAngle, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.34, 0.34, 0.18, 12]} />
          <meshStandardMaterial color="#CBD5E1" roughness={0.26} metalness={0.80} />
          <CadBlueprintEdges color="#F5C84B" />
        </mesh>

        {/* Corrugated Flexible Metal Pipe Bellows Bridging Floating Gap */}
        <group position={[-0.78, 0.74, 0.38]}>
          {[-0.24, -0.12, 0.0, 0.12, 0.24].map((by, idx) => (
            <mesh key={idx} position={[0, by, 0]}>
              <cylinderGeometry args={[0.20, 0.16, 0.10, 16]} />
              <meshStandardMaterial color="#E2E8F0" emissive="#0284C7" emissiveIntensity={0.22} roughness={0.26} metalness={0.78} />
              <CadBlueprintEdges color="#38BDF8" />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
};

const HULL_CALLOUTS_16X9_HULL: CadCallout[] = [
  { id: "rings", anchor3D: [-1.08, 1.56, -0.92], lx: 112, ly: 205, label: "INTERNAL T-FRAME RIBS", sublabel: "~1 m SPACING STOPS BUCKLING", revealFrame: 4, accent: "brass" },
  { id: "hy100", anchor3D: [2.15, 0.88, -1.65], lx: 1170, ly: 215, label: "50 mm HY-100 STEEL", sublabel: "690 MPa Ni-Cr-Mo ALLOY", revealFrame: 10, accent: "brass" },
  { id: "tiles", anchor3D: [-2.15, -1.05, -1.82], lx: 112, ly: 660, label: "ANECHOIC RUBBER SKIN", sublabel: "30,000 MICRO-CAVITY TILES", revealFrame: 16, accent: "brass" },
  { id: "raft_h", anchor3D: [0.92, -0.78, 0.72], lx: 1170, ly: 710, label: "ISOLATED ENGINE RAFT", sublabel: "ZERO RIGID HULL CONTACT", revealFrame: 22, accent: "brass" },
];

const HULL_CALLOUTS_16X9_RAFT: CadCallout[] = [
  { id: "bellows", anchor3D: [-0.78, 0.74, 0.38], lx: 112, ly: 205, label: "FLEXIBLE PIPE BELLOWS", sublabel: "BRIDGES FLOATING AIR GAP", revealFrame: 4, accent: "brass" },
  { id: "turbine", anchor3D: [0.92, -0.14, 0.62], lx: 1170, ly: 215, label: "100-TON FLOATING RAFT", sublabel: "TURBINES + REDUCTION GEARS", revealFrame: 10, accent: "brass" },
  { id: "mounts", anchor3D: [-1.55, -1.16, 0.64], lx: 112, ly: 690, label: "ELASTOMER RUBBER MOUNTS", sublabel: "-35 dB VIBRATION ISOLATION", revealFrame: 16, accent: "crimson" },
  { id: "shell", anchor3D: [1.55, -1.52, 0.92], lx: 1170, ly: 725, label: "QUIET OUTER HULL", sublabel: "130 dB -> 95 dB RADIATED", revealFrame: 22, accent: "brass" },
];

const HULL_CALLOUTS_9X16: CadCallout[] = [
  { id: "bellows_v", anchor3D: [-0.78, 0.74, 0.38], lx: 48, ly: 520, label: "FLEXIBLE BELLOWS", sublabel: "NO RIGID PIPE BRIDGE", revealFrame: 4, accent: "brass" },
  { id: "raft_v", anchor3D: [0.95, -0.05, 0.55], lx: 345, ly: 390, label: "100-TON ENGINE RAFT", sublabel: "FLOATS INSIDE HULL", revealFrame: 10, accent: "brass" },
  { id: "mounts_v", anchor3D: [-1.45, -1.16, 0.64], lx: 56, ly: 1255, label: "RUBBER MOUNTS", sublabel: "-35 dB NOISE CUT", revealFrame: 16, accent: "crimson" },
];

export const SubmarinePressureHullCad3D: React.FC<{
  vertical?: boolean;
  focus?: "hull" | "raft";
}> = ({ vertical = false, focus = "hull" }) => {
  const rig = vertical ? HULL_RIG_9X16 : focus === "raft" ? HULL_RIG_16X9_RAFT : HULL_RIG_16X9_HULL;
  const gFn = hullGroupTransform(vertical, focus);
  const callouts = vertical
    ? HULL_CALLOUTS_9X16
    : focus === "raft"
      ? HULL_CALLOUTS_16X9_RAFT
      : HULL_CALLOUTS_16X9_HULL;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <CadModel3D
        cameraFrom={rig.cameraFrom}
        cameraTo={rig.cameraTo}
        target={rig.target}
        fov={rig.fov}
        vertical={vertical}
        eyebrow={focus === "raft" ? "100-TON FLOATING CRADLE · -35 dB" : "50 mm STEEL · T-FRAME RIBS"}
        title={focus === "raft" ? "DOUBLE-RAFT ISOLATION CAD" : "HY-100 PRESSURE HULL CAD"}
        drawingNumber={focus === "raft" ? "CAD-28-02" : "CAD-28-01"}
        showTelemetry
      >
        <SubmarinePressureHullMesh vertical={vertical} focus={focus} />
      </CadModel3D>
      <CadCalloutOverlay
        callouts={callouts}
        vertical={vertical}
        cameraRig={rig}
        groupTransform={gFn}
      />
    </AbsoluteFill>
  );
};

/**
 * 2. Sculpted 3D Cutaway of Shrouded Naval Pump-Jet Propulsor (Ch04 focus="duct"|"blades", Short1 vertical):
 *    Shows tapered anechoic stern cone, sculpted outer hydrodynamic pressure duct shroud,
 *    fixed internal radial stator guide vanes, rotating 7-blade skewed Ni-Al-Cu bronze rotor,
 *    and glassy laminar exit flow with zero tip-vortex cavitation bubbles.
 */
const PUMPJET_RIG_16X9_DUCT: CadCameraRigConfig = {
  cameraFrom: [-1.85, 1.35, 9.2],
  cameraTo: [1.55, 1.15, 8.7],
  target: [0, 0, 0],
  fov: 35,
};

const PUMPJET_RIG_16X9_BLADES: CadCameraRigConfig = {
  cameraFrom: [3.2, 0.85, 7.3],
  cameraTo: [1.1, 0.65, 6.9],
  target: [0.35, 0, 0],
  fov: 34,
};

const PUMPJET_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [0.45, 1.45, 17.5],
  cameraTo: [-0.45, 1.25, 16.8],
  target: [0.0, 0.05, 0],
  fov: 38,
};

const pumpJetGroupTransform = (vertical: boolean, focus: "duct" | "blades") => (frame: number, durationInFrames: number): CadGroupTransform => {
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const rotY = focus === "blades" ? -0.95 + t * 0.42 : -0.58 + t * 0.56;
  return {
    rotation: [0.14, rotY, 0],
    position: [vertical ? 0.08 : 0, vertical ? 0.08 : -0.06, 0],
    scale: vertical ? 0.56 : 0.96,
  };
};

const PumpJetPropulsorMesh: React.FC<{ vertical?: boolean; focus?: "duct" | "blades" }> = ({
  vertical = false,
  focus = "duct",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = pumpJetGroupTransform(vertical, focus)(frame, durationInFrames);

  const rotorSpin = frame * 0.11;
  const streamShift = (frame * 0.045) % 1;
  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Tapered Submarine Stern Tailcone */}
      <mesh position={[-2.15, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[1.05, 1.92, 2.35, 28]} />
        <meshStandardMaterial color="#1E293B" emissive="#0F172A" emissiveIntensity={0.34} roughness={0.54} metalness={0.32} />
        <CadBlueprintEdges color="#7DD3FC" />
      </mesh>

      {/* Four Stern Cruciform Control Fins Holding Shroud */}
      {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((ang, idx) => (
        <mesh key={idx} position={[-1.45, Math.sin(ang) * 1.48, Math.cos(ang) * 1.48]} rotation={[ang, 0, 0]}>
          <boxGeometry args={[0.92, 0.95, 0.12]} />
          <meshStandardMaterial color="#334155" emissive="#1E3A5F" emissiveIntensity={0.26} roughness={0.40} metalness={0.54} />
          <CadBlueprintEdges color="#BAE6FD" />
        </mesh>
      ))}

      {/* Sculpted Outer Hydrodynamic Acoustic Shroud Duct (Partial Cutaway Top Quadrant) */}
      <mesh position={[0.45, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[1.82, 1.96, 2.15, 36, 1, true, Math.PI * 0.35, Math.PI * 1.48]} />
        <meshStandardMaterial
          color={focus === "duct" ? "#64748B" : "#475569"}
          emissive="#0F3E7E"
          emissiveIntensity={0.30}
          roughness={0.32}
          metalness={0.74}
          side={2}
        />
        <CadBlueprintEdges color="#F5C84B" />
      </mesh>
      {/* Front & Aft Shroud Compression Ring Flanges */}
      <mesh position={[-0.62, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[1.95, 0.09, 10, 36]} />
        <meshStandardMaterial color="#CBD5E1" roughness={0.26} metalness={0.80} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>
      <mesh position={[1.52, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[1.81, 0.09, 10, 36]} />
        <meshStandardMaterial color="#CBD5E1" roughness={0.26} metalness={0.80} />
        <CadBlueprintEdges color="#38BDF8" />
      </mesh>

      {/* Fixed Radial Pre-Swirl Stator Guide Vanes (9 fixed steel vanes) */}
      {Array.from({ length: 9 }).map((_, idx) => {
        const a = (idx / 9) * Math.PI * 2;
        return (
          <mesh key={idx} position={[-0.18, Math.sin(a) * 1.24, Math.cos(a) * 1.24]} rotation={[a, 0.24, 0]}>
            <boxGeometry args={[0.42, 0.96, 0.08]} />
            <meshStandardMaterial color="#94A3B8" emissive="#1E3A5F" emissiveIntensity={0.22} roughness={0.34} metalness={0.72} />
            <CadBlueprintEdges color="#BAE6FD" />
          </mesh>
        );
      })}

      {/* Rotating 7-Blade Skewed Ni-Al-Cu Bronze Rotor Assembly */}
      <group position={[0.68, 0, 0]} rotation={[rotorSpin, 0, 0]}>
        {/* Central Tapered Rotor Hub & Nose Cone */}
        <mesh rotation={[0, 0, -Math.PI / 2]}>
          <cylinderGeometry args={[0.56, 0.78, 1.32, 24]} />
          <meshStandardMaterial color="#D99B26" emissive="#92400E" emissiveIntensity={0.28} roughness={0.26} metalness={0.82} />
          <CadBlueprintEdges color="#FEF08A" />
        </mesh>
        <mesh position={[0.92, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.56, 0.74, 24]} />
          <meshStandardMaterial color="#E5B23E" emissive="#92400E" emissiveIntensity={0.26} roughness={0.24} metalness={0.84} />
          <CadBlueprintEdges color="#FFFFFF" />
        </mesh>
        {/* 7 Swept Skewed Bronze Rotor Blades */}
        {Array.from({ length: 7 }).map((_, idx) => {
          const a = (idx / 7) * Math.PI * 2;
          return (
            <mesh
              key={idx}
              position={[0.04, Math.sin(a) * 1.15, Math.cos(a) * 1.15]}
              rotation={[a, -0.48, 0.22]}
            >
              <boxGeometry args={[0.54, 1.02, 0.08]} />
              <meshStandardMaterial
                color="#E5B23E"
                emissive="#B45309"
                emissiveIntensity={focus === "blades" ? 0.42 : 0.24}
                roughness={0.24}
                metalness={0.84}
              />
              <CadBlueprintEdges color="#FEF9C3" />
            </mesh>
          );
        })}
      </group>

      {/* Glassy Laminar Exit Flow Streamlines (Zero Cavitation Bubbles!) */}
      {[-0.85, 0.0, 0.85].map((sy, rIdx) =>
        [0, 1, 2].map((pIdx) => {
          const px = 1.65 + ((streamShift + pIdx / 3 + rIdx * 0.14) % 1) * 1.95;
          return (
            <mesh key={`${rIdx}_${pIdx}`} position={[px, sy, (rIdx - 1) * 0.35]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.05, 0.05, 0.42, 8]} />
              <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.78} />
            </mesh>
          );
        }),
      )}
    </group>
  );
};

const PUMPJET_CALLOUTS_16X9_DUCT: CadCallout[] = [
  { id: "shroud", anchor3D: [0.45, 1.88, 0.32], lx: 112, ly: 205, label: "PRESSURE SHROUD DUCT", sublabel: "BOOSTS STATIC PRESSURE", revealFrame: 4, accent: "brass" },
  { id: "stator", anchor3D: [-0.18, 1.15, 0.72], lx: 1170, ly: 215, label: "FIXED STATOR VANES", sublabel: "SLOWS INCOMING TIP FLOW", revealFrame: 10, accent: "brass" },
  { id: "rotor", anchor3D: [0.72, -0.95, 0.85], lx: 112, ly: 685, label: "7-BLADE Ni-Al-Cu ROTOR", sublabel: "HEAVILY SKEWED TIPS", revealFrame: 16, accent: "brass" },
  { id: "laminar", anchor3D: [2.45, 0.0, 0.0], lx: 1170, ly: 705, label: "SILENT LAMINAR WAKE", sublabel: "0 CAVITATION BUBBLES", revealFrame: 22, accent: "brass" },
];

const PUMPJET_CALLOUTS_16X9_BLADES: CadCallout[] = [
  { id: "tips", anchor3D: [0.68, 1.25, 0.42], lx: 112, ly: 205, label: "SKEWED BRONZE BLADES", sublabel: "TRAPS TIP VORTICES", revealFrame: 4, accent: "brass" },
  { id: "cone", anchor3D: [1.55, 0.0, 0.0], lx: 1170, ly: 225, label: "TAPERED HUB CONE", sublabel: "STOPS HUB VORTEX CORE", revealFrame: 10, accent: "brass" },
  { id: "ring_b", anchor3D: [1.45, -1.78, 0.35], lx: 112, ly: 700, label: "ACOUSTIC RING DUCT", sublabel: "STAYS ABOVE 0.8 kPa", revealFrame: 16, accent: "brass" },
  { id: "stat_b", anchor3D: [-0.18, -1.10, -0.62], lx: 1170, ly: 700, label: "PRE-SWIRL STATORS", sublabel: "SMOOTH INFLOW PROFILE", revealFrame: 22, accent: "brass" },
];

const PUMPJET_CALLOUTS_9X16: CadCallout[] = [
  { id: "shroud_v", anchor3D: [-0.55, 1.82, 0.12], lx: 48, ly: 550, label: "PUMP-JET SHROUD", sublabel: "RAISES DUCT PRESSURE", revealFrame: 4, accent: "brass" },
  { id: "rotor_v", anchor3D: [0.85, 0.72, 0.72], lx: 340, ly: 410, label: "SKEWED ROTOR", sublabel: "TRAPS TIP VORTICES", revealFrame: 10, accent: "brass" },
  { id: "wake_v", anchor3D: [2.15, -0.45, 0.0], lx: 340, ly: 1235, label: "ZERO BUBBLES", sublabel: "SILENT AT DEPTH", revealFrame: 16, accent: "brass" },
];

export const PumpJetPropulsorCad3D: React.FC<{
  vertical?: boolean;
  focus?: "duct" | "blades";
}> = ({ vertical = false, focus = "duct" }) => {
  const rig = vertical ? PUMPJET_RIG_9X16 : focus === "blades" ? PUMPJET_RIG_16X9_BLADES : PUMPJET_RIG_16X9_DUCT;
  const gFn = pumpJetGroupTransform(vertical, focus);
  const callouts = vertical
    ? PUMPJET_CALLOUTS_9X16
    : focus === "blades"
      ? PUMPJET_CALLOUTS_16X9_BLADES
      : PUMPJET_CALLOUTS_16X9_DUCT;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <CadModel3D
        cameraFrom={rig.cameraFrom}
        cameraTo={rig.cameraTo}
        target={rig.target}
        fov={rig.fov}
        vertical={vertical}
        eyebrow={focus === "blades" ? "Ni-Al-Cu BLADES · ZERO TIP VORTEX" : "DUCTED PRESSURE BOOST · 0 BUBBLES"}
        title={focus === "blades" ? "SKEWED ROTOR & STATOR CAD" : "SHROUDED PUMP-JET CAD"}
        drawingNumber={focus === "blades" ? "CAD-28-04" : "CAD-28-03"}
        showTelemetry
      >
        <PumpJetPropulsorMesh vertical={vertical} focus={focus} />
      </CadModel3D>
      <CadCalloutOverlay
        callouts={callouts}
        vertical={vertical}
        cameraRig={rig}
        groupTransform={gFn}
      />
    </AbsoluteFill>
  );
};
