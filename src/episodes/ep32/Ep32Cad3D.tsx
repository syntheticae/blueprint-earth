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
 * 1. Sculpted 3D Pressurized Aluminum Fuselage Barrel & Window Frame CAD
 *    - focus="square": 1954 De Havilland Comet 0.71 mm barrel, 90° square roof ADF cutout + punched corner rivet hotspot (Ch04, Short1)
 *    - focus="oval": Modern damage-tolerant barrel with forged oval window frames + 50 cm circumferential titanium tear-stopper straps (Ch06)
 *    v12.5 invariants: ALWAYS forwards vertical={vertical} to CadModel3D, revealFrame 2/4/6, 9:16 lx in [96..310].
 */
const BARREL_RIG_16X9_SQUARE: CadCameraRigConfig = {
  cameraFrom: [-3.0, 2.2, 8.8],
  cameraTo: [2.0, 1.8, 8.4],
  target: [0, 0.15, 0],
  fov: 35,
};

const BARREL_RIG_16X9_OVAL: CadCameraRigConfig = {
  cameraFrom: [3.0, 1.9, 8.6],
  cameraTo: [-2.1, 1.7, 8.4],
  target: [0, 0.1, 0],
  fov: 35,
};

const BARREL_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [-1.1, 1.85, 12.4],
  cameraTo: [1.1, 1.55, 11.8],
  target: [-0.26, -0.04, 0],
  fov: 38,
};

const barrelGroupTransform =
  (vertical: boolean, focus: "square" | "oval") =>
  (frame: number, durationInFrames: number): CadGroupTransform => {
    const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
    const yaw = focus === "oval" ? 0.36 - t * 0.56 : -0.34 + t * 0.54;
    const roll = Math.sin(t * Math.PI * 2) * 0.05;
    return {
      rotation: [0.22, yaw, roll],
      position: [vertical ? -0.28 : 0, vertical ? 0.02 : -0.06, 0],
      scale: vertical ? 0.62 : 0.84,
    };
  };

const CometFuselageMesh: React.FC<{ vertical?: boolean; focus?: "square" | "oval" }> = ({
  vertical = false,
  focus = "square",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = barrelGroupTransform(vertical, focus)(frame, durationInFrames);
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.28);
  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Main Pressurized Cylindrical Aluminum Fuselage Barrel (Horizontal along X) */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[1.48, 1.48, 4.8, 32, 1, true]} />
        <meshStandardMaterial
          color="#CBD5E1"
          emissive="#1E3A5F"
          emissiveIntensity={0.2}
          roughness={0.3}
          metalness={0.78}
          side={2}
        />
        <CadBlueprintEdges color="#F8FAFC" />
      </mesh>

      {/* Inner Structural Floor Deck & Keel Beam */}
      <mesh position={[0, -0.42, 0]}>
        <boxGeometry args={[4.6, 0.14, 2.75]} />
        <meshStandardMaterial color="#334155" roughness={0.42} metalness={0.62} />
        <CadBlueprintEdges color="#94A3B8" />
      </mesh>

      {/* Circumferential Fuselage Frame Ribs — Thickened Titanium Tear-Stopper Straps in "oval" Mode */}
      {[-1.95, -0.98, 0, 0.98, 1.95].map((xPos, i) => (
        <mesh key={`ring_${i}`} position={[xPos, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[1.5, focus === "oval" ? 0.085 : 0.045, 10, 32]} />
          <meshStandardMaterial
            color={focus === "oval" ? "#F5C84B" : "#64748B"}
            emissive={focus === "oval" ? "#B45309" : "#0F172A"}
            emissiveIntensity={focus === "oval" ? 0.34 + 0.14 * pulse : 0.14}
            roughness={0.26}
            metalness={0.86}
          />
        </mesh>
      ))}

      {/* Side Passenger Window Frames (Sharp Square in "square" vs Forged Oval in "oval") */}
      {[-1.46, -0.48, 0.48, 1.46].map((wx, idx) => (
        <group key={`side_win_${idx}`} position={[wx, 0.16, 1.47]}>
          {focus === "square" ? (
            <>
              <mesh>
                <boxGeometry args={[0.56, 0.64, 0.1]} />
                <meshStandardMaterial color="#94A3B8" roughness={0.32} metalness={0.82} />
                <CadBlueprintEdges color="#FFFFFF" />
              </mesh>
              <mesh position={[0, 0, 0.04]}>
                <boxGeometry args={[0.42, 0.5, 0.06]} />
                <meshStandardMaterial color="#0F3E7E" emissive="#1D4ED8" emissiveIntensity={0.38} roughness={0.18} metalness={0.22} />
              </mesh>
            </>
          ) : (
            <>
              <mesh rotation={[Math.PI / 2, 0, 0]} scale={[0.84, 1, 1.12]}>
                <cylinderGeometry args={[0.33, 0.33, 0.12, 22]} />
                <meshStandardMaterial color="#F5C84B" emissive="#92400E" emissiveIntensity={0.24} roughness={0.24} metalness={0.88} />
                <CadBlueprintEdges color="#FEF3C7" />
              </mesh>
              <mesh position={[0, 0, 0.04]} rotation={[Math.PI / 2, 0, 0]} scale={[0.7, 1, 0.96]}>
                <cylinderGeometry args={[0.26, 0.26, 0.08, 22]} />
                <meshStandardMaterial color="#0EA5E9" emissive="#0369A1" emissiveIntensity={0.44} roughness={0.14} metalness={0.2} />
              </mesh>
            </>
          )}
        </group>
      ))}

      {/* Crown ADF Roof Window Cutout + Punched Corner Rivet Stress Hotspot (focus="square") */}
      {focus === "square" ? (
        <group position={[0.48, 1.48, 0.22]} rotation={[0.14, 0, 0]}>
          <mesh>
            <boxGeometry args={[0.82, 0.12, 0.66]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.3} metalness={0.84} />
            <CadBlueprintEdges color="#FFFFFF" />
          </mesh>
          <mesh position={[0, 0.03, 0]}>
            <boxGeometry args={[0.64, 0.1, 0.48]} />
            <meshStandardMaterial color="#1E293B" emissive="#0F172A" emissiveIntensity={0.28} roughness={0.2} metalness={0.3} />
          </mesh>
          {/* Glowing Signal-Crimson Stress Concentration Hotspot + Fatigue Crack Plane at Corner Rivet */}
          <mesh position={[0.42, 0.08, 0.34]}>
            <sphereGeometry args={[0.12 + 0.03 * pulse, 16, 16]} />
            <meshStandardMaterial color="#D91E36" emissive="#FF2E4C" emissiveIntensity={0.68 + 0.24 * pulse} roughness={0.2} />
          </mesh>
          <mesh position={[0.72, 0.07, 0.46]} rotation={[0, -0.38, 0]}>
            <boxGeometry args={[0.62, 0.05, 0.05]} />
            <meshStandardMaterial color="#FF4D6D" emissive="#D91E36" emissiveIntensity={0.75} roughness={0.2} />
          </mesh>
        </group>
      ) : (
        /* Modern Rounded Crown Doubler + Controlled Crack-Arrest Flap Visual */
        <group position={[0.48, 1.48, 0.22]} rotation={[0.14, 0, 0]}>
          <mesh scale={[1.15, 1, 0.85]}>
            <cylinderGeometry args={[0.38, 0.38, 0.12, 24]} />
            <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.32} roughness={0.22} metalness={0.72} />
            <CadBlueprintEdges color="#E0F2FE" />
          </mesh>
        </group>
      )}
    </group>
  );
};

const BARREL_CALLOUTS_16X9_SQUARE: CadCallout[] = [
  {
    id: "adf_corner",
    anchor3D: [0.9, 1.56, 0.56],
    lx: 1320,
    ly: 210,
    label: "90° ADF CORNER RIVET",
    sublabel: "315 MPa PEAK · 70% ALLOY UTS",
    accent: "crimson",
    revealFrame: 2,
  },
  {
    id: "skin_gauge",
    anchor3D: [-1.2, 1.48, 0.4],
    lx: 78,
    ly: 230,
    label: "0.71 mm DTD 546 SKIN",
    sublabel: "THINNER THAN A CREDIT CARD",
    accent: "brass",
    revealFrame: 4,
  },
  {
    id: "square_win",
    anchor3D: [-0.48, 0.16, 1.54],
    lx: 78,
    ly: 710,
    label: "SQUARE WINDOW CUTOUT",
    sublabel: "SHARP CORNERS MULTIPLY HOOP LOAD",
    accent: "crimson",
    revealFrame: 6,
  },
];

const BARREL_CALLOUTS_16X9_OVAL: CadCallout[] = [
  {
    id: "tear_strap",
    anchor3D: [0.98, 1.5, 0.25],
    lx: 1320,
    ly: 220,
    label: "50 cm TEAR-STOPPER STRAPS",
    sublabel: "DEFLECTS CRACK 90° INTO SAFE VENT",
    accent: "brass",
    revealFrame: 2,
  },
  {
    id: "oval_frame",
    anchor3D: [0.48, 0.16, 1.56],
    lx: 1320,
    ly: 710,
    label: "FORGED OVAL WINDOW FRAME",
    sublabel: "R >= 75 mm · CUTS PEAK STRESS > 50%",
    accent: "brass",
    revealFrame: 4,
  },
  {
    id: "failsafe_skin",
    anchor3D: [-1.45, 1.38, 0.55],
    lx: 78,
    ly: 250,
    label: "DAMAGE-TOLERANT BARREL",
    sublabel: "3-PANE GLASS + 1 mm BREATHER HOLE",
    accent: "brass",
    revealFrame: 6,
  },
];

const BARREL_CALLOUTS_9X16_SQUARE: CadCallout[] = [
  {
    id: "v_adf",
    anchor3D: [0.9, 1.56, 0.56],
    lx: 76,
    ly: 280,
    label: "90° CORNER RIVET",
    sublabel: "315 MPa PEAK STRESS",
    accent: "crimson",
    revealFrame: 2,
  },
  {
    id: "v_skin",
    anchor3D: [-1.2, 1.48, 0.4],
    lx: 290,
    ly: 430,
    label: "0.71 mm ALLOY SKIN",
    sublabel: "5.8 t/m² OUTWARD LOAD",
    accent: "brass",
    revealFrame: 4,
  },
  {
    id: "v_sq_win",
    anchor3D: [-0.48, 0.16, 1.54],
    lx: 76,
    ly: 1210,
    label: "SQUARE CUTOUT RIM",
    sublabel: "HOOP STRESS > 7× PEAK",
    accent: "crimson",
    revealFrame: 6,
  },
];

export const CometFuselageCad3D: React.FC<{
  vertical?: boolean;
  focus?: "square" | "oval";
}> = ({ vertical = false, focus = "square" }) => {
  const cameraRig = vertical ? BARREL_RIG_9X16 : focus === "oval" ? BARREL_RIG_16X9_OVAL : BARREL_RIG_16X9_SQUARE;
  const callouts = vertical
    ? BARREL_CALLOUTS_9X16_SQUARE
    : focus === "oval"
    ? BARREL_CALLOUTS_16X9_OVAL
    : BARREL_CALLOUTS_16X9_SQUARE;

  return (
    <AbsoluteFill>
      <CadModel3D
        cameraFrom={cameraRig.cameraFrom}
        cameraTo={cameraRig.cameraTo}
        target={cameraRig.target}
        fov={cameraRig.fov}
        vertical={vertical}
      >
        <CometFuselageMesh vertical={vertical} focus={focus} />
      </CadModel3D>
      <CadCalloutOverlay
        callouts={callouts}
        vertical={vertical}
        cameraRig={cameraRig}
        groupTransform={barrelGroupTransform(vertical, focus)}
      />
    </AbsoluteFill>
  );
};

/**
 * 2. Sculpted 3D 1954 RAE Farnborough Submerged Water-Tank Fatigue Rig (Ch03 & Short2 vertical):
 *    Rectangular riveted steel tank filled with translucent blue water surrounding Comet G-ALYU,
 *    protruding swept wings passing through rubber watertight seals to twin outer hydraulic jacks.
 */
const TANK_RIG_16X9: CadCameraRigConfig = {
  cameraFrom: [-3.4, 2.6, 9.6],
  cameraTo: [2.4, 2.1, 9.1],
  target: [0, 0.0, 0],
  fov: 35,
};

const TANK_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [-1.1, 1.9, 11.4],
  cameraTo: [1.1, 1.65, 11.0],
  target: [-0.24, -0.02, 0],
  fov: 38,
};

const tankGroupTransform =
  (vertical: boolean) =>
  (frame: number, durationInFrames: number): CadGroupTransform => {
    const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
    return {
      rotation: [0.16, -0.38 + t * 0.54, 0],
      position: [vertical ? -0.26 : 0, vertical ? -0.02 : -0.08, 0],
      scale: vertical ? 0.66 : 0.78,
    };
  };

const WaterTankRigMesh: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = tankGroupTransform(vertical)(frame, durationInFrames);
  const flexY = Math.sin(frame * 0.24) * 0.14;
  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Steel Water Tank Floor & Outer Structural Frame */}
      <mesh position={[0, -1.22, 0]}>
        <boxGeometry args={[4.4, 0.22, 2.6]} />
        <meshStandardMaterial color="#334155" roughness={0.4} metalness={0.78} />
        <CadBlueprintEdges color="#94A3B8" />
      </mesh>

      {/* Translucent Pressurized Water Volume (1.1M Liters) */}
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[4.2, 2.25, 2.38]} />
        <meshStandardMaterial
          color="#0EA5E9"
          emissive="#0369A1"
          emissiveIntensity={0.28}
          transparent
          opacity={0.34}
          roughness={0.18}
          metalness={0.12}
        />
        <CadBlueprintEdges color="#7DD3FC" />
      </mesh>

      {/* Submerged Comet G-ALYU Aluminum Fuselage Cylinder Inside Water Tank */}
      <mesh position={[0, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.72, 0.72, 3.7, 24]} />
        <meshStandardMaterial color="#E2E8F0" emissive="#1E3A5F" emissiveIntensity={0.18} roughness={0.28} metalness={0.82} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>

      {/* Rubber Watertight Wing Seals + Protruding Flexing Wings + Hydraulic Jacks */}
      {[-1, 1].map((side) => (
        <group key={`wing_side_${side}`}>
          {/* Rubber Gaskets on Tank Side Walls */}
          <mesh position={[0, -0.05, side * 1.24]}>
            <boxGeometry args={[1.35, 0.44, 0.16]} />
            <meshStandardMaterial color="#1E293B" roughness={0.72} metalness={0.2} />
            <CadBlueprintEdges color="#F5C84B" />
          </mesh>
          {/* Protruding Swept Aluminum Wing Flexed by Hydraulic Jacks */}
          <mesh position={[0, -0.05 + flexY, side * 2.32]} rotation={[side * flexY * 0.18, 0, 0]}>
            <boxGeometry args={[1.1, 0.14, 2.1]} />
            <meshStandardMaterial color="#CBD5E1" roughness={0.26} metalness={0.84} />
            <CadBlueprintEdges color="#F8FAFC" />
          </mesh>
          {/* Outer Steel Hydraulic Loading Tower & Animated Ram */}
          <mesh position={[0, -0.85 + flexY * 0.5, side * 2.85]}>
            <cylinderGeometry args={[0.14, 0.14, 1.55 + flexY, 14]} />
            <meshStandardMaterial color="#F5C84B" emissive="#B45309" emissiveIntensity={0.28} roughness={0.24} metalness={0.86} />
            <CadBlueprintEdges color="#FEF3C7" />
          </mesh>
          <mesh position={[0, -1.3, side * 2.85]}>
            <boxGeometry args={[0.85, 0.24, 0.85]} />
            <meshStandardMaterial color="#475569" roughness={0.38} metalness={0.76} />
            <CadBlueprintEdges color="#CBD5E1" />
          </mesh>
        </group>
      ))}
    </group>
  );
};

const TANK_CALLOUTS_16X9: CadCallout[] = [
  {
    id: "water_vol",
    anchor3D: [-1.45, 0.82, 1.05],
    lx: 78,
    ly: 215,
    label: "1.1M LITER STEEL WATER TANK",
    sublabel: "INCOMPRESSIBLE · ZERO BLAST SHRED",
    accent: "brass",
    revealFrame: 2,
  },
  {
    id: "wing_jacks",
    anchor3D: [0.0, -0.15, 2.85],
    lx: 1320,
    ly: 250,
    label: "HYDRAULIC WING LOADING RAMS",
    sublabel: "5-min FLIGHT CYCLES · 24/7 FLEX",
    accent: "crimson",
    revealFrame: 4,
  },
  {
    id: "submerged_hull",
    anchor3D: [0.75, 0.25, 0.6],
    lx: 1320,
    ly: 715,
    label: "SUBMERGED G-ALYU FUSELAGE",
    sublabel: "TORE 2.4 m AT 3,057 TOTAL FLIGHTS",
    accent: "brass",
    revealFrame: 6,
  },
];

const TANK_CALLOUTS_9X16: CadCallout[] = [
  {
    id: "vt_water",
    anchor3D: [-1.15, 0.72, 0.95],
    lx: 76,
    ly: 295,
    label: "1.1M L WATER TANK",
    sublabel: "ZERO EXPLOSIVE BLAST",
    accent: "brass",
    revealFrame: 2,
  },
  {
    id: "vt_jacks",
    anchor3D: [0.0, -0.15, 2.55],
    lx: 290,
    ly: 455,
    label: "HYDRAULIC WING RAMS",
    sublabel: "1 FLIGHT EVERY 5 min",
    accent: "crimson",
    revealFrame: 4,
  },
  {
    id: "vt_hull",
    anchor3D: [0.75, 0.25, 0.6],
    lx: 76,
    ly: 1210,
    label: "FROZEN 2.4 m TEAR",
    sublabel: "3,057 TOTAL FLIGHTS",
    accent: "brass",
    revealFrame: 6,
  },
];

export const WaterTankRigCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const cameraRig = vertical ? TANK_RIG_9X16 : TANK_RIG_16X9;
  const callouts = vertical ? TANK_CALLOUTS_9X16 : TANK_CALLOUTS_16X9;

  return (
    <AbsoluteFill>
      <CadModel3D
        cameraFrom={cameraRig.cameraFrom}
        cameraTo={cameraRig.cameraTo}
        target={cameraRig.target}
        fov={cameraRig.fov}
        vertical={vertical}
      >
        <WaterTankRigMesh vertical={vertical} />
      </CadModel3D>
      <CadCalloutOverlay
        callouts={callouts}
        vertical={vertical}
        cameraRig={cameraRig}
        groupTransform={tankGroupTransform(vertical)}
      />
    </AbsoluteFill>
  );
};
