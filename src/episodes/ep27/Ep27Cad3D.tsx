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
 * 1. Sculpted 3D Cutaway of an EPA Subtitle D Composite Liner Basin Cell (Ch02 / Short1):
 * Layered 3D cutaway showing untouched sapphire groundwater aquifer, 60 cm compacted clay bed,
 * 2 mm matte-black textured HDPE geomembrane basin liner folded cleanly up 3:1 terraced earthen
 * berms, washed pea gravel drainage blanket, herringbone perforated HDPE leachate collector pipes,
 * and inclined side-slope riser sump pump tower (never piercing the bottom plastic!).
 * Live 3D-tracked `anchor3D` projection (`CadCalloutOverlay` + `cameraRig` + `groupTransform`),
 * Pass-1 vertical right-rail safe `lx <= 440` and `revealFrame <= 26`, `--gl=swangle` safe `dpr={1}`.
 */
const LINER_CELL_RIG_16X9: CadCameraRigConfig = {
  cameraFrom: [-1.45, 2.35, 10.6],
  cameraTo: [1.15, 2.05, 9.9],
  target: [0, -0.08, 0],
  fov: 35,
};

const LINER_CELL_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [-0.65, 2.35, 15.6],
  cameraTo: [0.55, 2.1, 14.9],
  target: [0, 0.14, 0],
  fov: 38,
};

const linerCellGroupTransform = (vertical: boolean) => (frame: number, durationInFrames: number): CadGroupTransform => {
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  return {
    rotation: [0.22, -0.46 + t * 0.54, 0],
    position: [vertical ? -0.32 : 0, vertical ? 0.16 : -0.14, 0],
    scale: vertical ? 0.60 : 0.90,
  };
};

const CompositeLinerCellMesh: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = linerCellGroupTransform(vertical)(frame, durationInFrames);

  const flowShift = (frame * 0.055) % 1;
  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Deep Clean Groundwater Aquifer Slab */}
      <mesh position={[0, -1.48, 0]}>
        <boxGeometry args={[5.8, 0.42, 3.6]} />
        <meshStandardMaterial color="#0284C7" emissive="#0369A1" emissiveIntensity={0.46} roughness={0.28} metalness={0.22} />
        <CadBlueprintEdges color="#7DD3FC" />
      </mesh>

      {/* 60 cm Compacted Low-Permeability Clay Liner (10^-7 cm/s) */}
      <mesh position={[0, -0.96, 0]}>
        <boxGeometry args={[5.68, 0.56, 3.48]} />
        <meshStandardMaterial color="#A1887F" emissive="#4E342E" emissiveIntensity={0.20} roughness={0.78} metalness={0.08} />
        <CadBlueprintEdges color="#F5C84B" />
      </mesh>

      {/* 2 mm Textured Black HDPE Geomembrane Floor + Angled 3:1 Side Berms */}
      <mesh position={[0, -0.60, 0]}>
        <boxGeometry args={[5.54, 0.14, 3.36]} />
        <meshStandardMaterial color="#1E293B" emissive="#0F172A" emissiveIntensity={0.32} roughness={0.38} metalness={0.45} />
        <CadBlueprintEdges color="#38BDF8" />
      </mesh>
      {/* Left & Back Terraced Earthen Berm + HDPE Armor Skirt */}
      <mesh position={[-2.42, 0.12, 0]} rotation={[0, 0, -0.46]}>
        <boxGeometry args={[0.24, 1.72, 3.34]} />
        <meshStandardMaterial color="#1E293B" emissive="#0F3E7E" emissiveIntensity={0.25} roughness={0.42} metalness={0.38} />
        <CadBlueprintEdges color="#BAE6FD" />
      </mesh>
      <mesh position={[0, 0.16, -1.56]} rotation={[0.38, 0, 0]}>
        <boxGeometry args={[5.2, 1.78, 0.22]} />
        <meshStandardMaterial color="#1E293B" emissive="#0F3E7E" emissiveIntensity={0.24} roughness={0.42} metalness={0.38} />
        <CadBlueprintEdges color="#BAE6FD" />
      </mesh>

      {/* 30 cm Washed Pea Gravel Drainage Blanket */}
      <mesh position={[0.14, -0.34, 0.08]}>
        <boxGeometry args={[4.45, 0.36, 2.86]} />
        <meshStandardMaterial color="#CBD5E1" emissive="#475569" emissiveIntensity={0.18} roughness={0.72} metalness={0.10} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>

      {/* Herringbone Perforated HDPE Leachate Collector Pipes */}
      {[-0.85, 0.0, 0.85].map((pz, idx) => (
        <mesh key={idx} position={[0.1, -0.14, pz]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.14, 0.14, 4.1, 16]} />
          <meshStandardMaterial color="#0F172A" emissive="#1A67B8" emissiveIntensity={0.28} roughness={0.32} metalness={0.48} />
          <CadBlueprintEdges color="#F5C84B" />
        </mesh>
      ))}

      {/* Main Header Sump Manifold & Animated Leachate Pulses */}
      <mesh position={[1.95, -0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 2.65, 18]} />
        <meshStandardMaterial color="#334155" emissive="#0F3E7E" emissiveIntensity={0.34} roughness={0.30} metalness={0.55} />
        <CadBlueprintEdges color="#7DD3FC" />
      </mesh>

      {/* Inclined Side-Slope Riser Pump Pipe (Never Pierces Bottom Liner!) */}
      <group position={[2.28, 0.44, 0]} rotation={[0, 0, -0.58]}>
        <mesh>
          <cylinderGeometry args={[0.18, 0.18, 2.15, 18]} />
          <meshStandardMaterial color="#E2E8F0" emissive="#1A67B8" emissiveIntensity={0.22} roughness={0.28} metalness={0.68} />
          <CadBlueprintEdges color="#FFFFFF" />
        </mesh>
        {[0, 1, 2].map((i) => {
          const py = -0.85 + ((flowShift + i / 3) % 1) * 1.75;
          return (
            <mesh key={i} position={[0, py, 0.22]}>
              <sphereGeometry args={[0.10, 12, 12]} />
              <meshStandardMaterial color="#F5C84B" emissive="#D97706" emissiveIntensity={0.72} />
            </mesh>
          );
        })}
      </group>

      {/* Concrete Surface Pump Head Box on Right Rim */}
      <mesh position={[2.86, 1.14, 0]}>
        <boxGeometry args={[0.68, 0.48, 0.72]} />
        <meshStandardMaterial color="#94A3B8" emissive="#1E3A5F" emissiveIntensity={0.22} roughness={0.44} metalness={0.42} />
        <CadBlueprintEdges color="#F5C84B" />
      </mesh>
    </group>
  );
};

const LINER_CELL_CALLOUTS_16X9: CadCallout[] = [
  { id: "riser", anchor3D: [2.42, 0.72, 0.18], lx: 1180, ly: 205, label: "SIDE-SLOPE RISER PUMP", sublabel: "ZERO BOTTOM PENETRATIONS", revealFrame: 4, accent: "brass" },
  { id: "pipes", anchor3D: [-0.45, -0.10, 0.85], lx: 120, ly: 235, label: "PERFORATED HDPE DRAINS", sublabel: "KEEPS HEAD <= 30 cm", revealFrame: 10, accent: "brass" },
  { id: "hdpe", anchor3D: [-2.18, -0.58, 0.95], lx: 120, ly: 585, label: "2 mm TEXTURED HDPE", sublabel: "HOT-WEDGE DOUBLE WELD", revealFrame: 16, accent: "brass" },
  { id: "clay", anchor3D: [0.35, -1.04, 1.65], lx: 1190, ly: 735, label: "60 cm COMPACTED CLAY", sublabel: "10⁻⁷ cm/s OVER AQUIFER", revealFrame: 22, accent: "brass" },
];

const LINER_CELL_CALLOUTS_9X16: CadCallout[] = [
  { id: "riser_v", anchor3D: [2.25, 0.72, 0.18], lx: 300, ly: 430, label: "SIDE-SLOPE RISER", sublabel: "NO FLOOR HOLES", revealFrame: 4, accent: "brass" },
  { id: "hdpe_v", anchor3D: [-1.85, -0.56, 0.95], lx: 56, ly: 665, label: "2 mm HDPE SHEET", sublabel: "AIR-TESTED SEAMS", revealFrame: 10, accent: "brass" },
  { id: "clay_v", anchor3D: [0.35, -1.04, 1.65], lx: 290, ly: 1175, label: "60 cm CLAY BED", sublabel: "10,000× LEAK CUT", revealFrame: 16, accent: "brass" },
];

export const CompositeLinerCellCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const rig = vertical ? LINER_CELL_RIG_9X16 : LINER_CELL_RIG_16X9;
  const gFn = linerCellGroupTransform(vertical);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <CadModel3D
        cameraFrom={rig.cameraFrom}
        cameraTo={rig.cameraTo}
        target={rig.target}
        fov={rig.fov}
        eyebrow="EPA SUBTITLE D · 40 CFR 258 FLOOR ARCHITECTURE"
        title="COMPOSITE LINER BASIN"
        drawingNumber="BPE-27-CAD1"
        showTelemetry
        vertical={vertical}
      >
        <CompositeLinerCellMesh vertical={vertical} />
      </CadModel3D>
      <CadCalloutOverlay
        callouts={vertical ? LINER_CELL_CALLOUTS_9X16 : LINER_CELL_CALLOUTS_16X9}
        vertical={vertical}
        cameraRig={rig}
        groupTransform={gFn}
      />
    </AbsoluteFill>
  );
};

/**
 * 2. Sculpted 3D Cutaway of a Vertical Methane Extraction Wellhead & Gas-to-Energy Skid (Ch05 / Short2):
 * Layered geological cutaway (banded compacted waste strata, 1 mm matte LLDPE closure skin,
 * earthy loam topsoil, desaturated meadow-olive turf), slotted perforated HDPE well casing,
 * bolted bentonite surface flange, crimson throttle valve handwheel + brass vacuum gauge (-5 kPa),
 * ribbed domed stainless siloxane scrubber vessel, and finned CHP gas turbine generator skid.
 * Supports distinct `focus="wellhead" | "turbine" | "overview"` camera angles so Ch05 never repeats shots.
 */
export type GasWellCadFocus = "overview" | "wellhead" | "turbine";

const GAS_WELL_RIGS_16X9: Record<GasWellCadFocus, CadCameraRigConfig> = {
  overview: {
    cameraFrom: [1.35, 1.75, 10.2],
    cameraTo: [-1.05, 1.50, 9.6],
    target: [0.1, 0.15, 0],
    fov: 35,
  },
  wellhead: {
    cameraFrom: [-2.85, 1.48, 7.6],
    cameraTo: [-0.55, 1.25, 7.1],
    target: [-0.95, 0.05, 0],
    fov: 34,
  },
  turbine: {
    cameraFrom: [3.65, 1.95, 8.2],
    cameraTo: [1.45, 1.58, 7.5],
    target: [1.10, 0.55, 0],
    fov: 34,
  },
};

const GAS_WELL_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [0.65, 1.68, 15.6],
  cameraTo: [-0.55, 1.50, 14.9],
  target: [0, 0.16, 0],
  fov: 38,
};

const gasWellGroupTransform = (vertical: boolean, focus: GasWellCadFocus) => (frame: number, durationInFrames: number): CadGroupTransform => {
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const yawStart = focus === "wellhead" ? -0.24 : focus === "turbine" ? 0.52 : 0.34;
  const yawDelta = focus === "wellhead" ? 0.36 : focus === "turbine" ? -0.44 : -0.48;
  return {
    rotation: [0.15, yawStart + t * yawDelta, 0],
    position: [vertical ? -0.30 : 0, vertical ? 0.14 : -0.14, 0],
    scale: vertical ? 0.58 : 0.92,
  };
};

const LandfillGasWellMesh: React.FC<{ vertical?: boolean; focus?: GasWellCadFocus }> = ({
  vertical = false,
  focus = "overview",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = gasWellGroupTransform(vertical, focus)(frame, durationInFrames);

  const flowShift = (frame * 0.06) % 1;
  const rotorSpin = frame * 0.18;
  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Banded Compacted Municipal Waste Strata Cutaway (3 Distinct Lifts) */}
      <mesh position={[-1.45, -1.48, 0]}>
        <boxGeometry args={[2.85, 0.56, 2.38]} />
        <meshStandardMaterial color="#334155" emissive="#0F172A" emissiveIntensity={0.28} roughness={0.86} metalness={0.10} />
        <CadBlueprintEdges color="#64748B" />
      </mesh>
      <mesh position={[-1.45, -0.92, 0]}>
        <boxGeometry args={[2.85, 0.52, 2.38]} />
        <meshStandardMaterial color="#475569" emissive="#1E293B" emissiveIntensity={0.22} roughness={0.84} metalness={0.12} />
        <CadBlueprintEdges color="#94A3B8" />
      </mesh>
      <mesh position={[-1.45, -0.44, 0]}>
        <boxGeometry args={[2.85, 0.42, 2.38]} />
        <meshStandardMaterial color="#3B495E" emissive="#1E293B" emissiveIntensity={0.24} roughness={0.85} metalness={0.10} />
        <CadBlueprintEdges color="#7DD3FC" />
      </mesh>

      {/* Thin Matte-Black 1 mm LLDPE Flexible Closure Membrane */}
      <mesh position={[0.05, -0.18, 0]}>
        <boxGeometry args={[5.85, 0.08, 2.48]} />
        <meshStandardMaterial color="#1E293B" emissive="#0F172A" emissiveIntensity={0.34} roughness={0.36} metalness={0.44} />
        <CadBlueprintEdges color="#38BDF8" />
      </mesh>
      {/* 60 cm Earthy Loam Topsoil Cushion */}
      <mesh position={[0.05, -0.07, 0]}>
        <boxGeometry args={[5.85, 0.14, 2.48]} />
        <meshStandardMaterial color="#6D5B47" emissive="#3E2723" emissiveIntensity={0.16} roughness={0.88} metalness={0.05} />
        <CadBlueprintEdges color="#C7B299" />
      </mesh>
      {/* Architectural Desaturated Meadow-Olive Parkland Turf Surface */}
      <mesh position={[-1.35, 0.05, 0]}>
        <boxGeometry args={[3.05, 0.10, 2.48]} />
        <meshStandardMaterial color="#4D6B45" emissive="#273A24" emissiveIntensity={0.18} roughness={0.78} metalness={0.05} />
        <CadBlueprintEdges color="#A3B899" />
      </mesh>
      {/* Concrete Industrial Equipment Pad under Scrubber & CHP Turbine Skid */}
      <mesh position={[1.48, 0.08, 0]}>
        <boxGeometry args={[2.95, 0.16, 2.28]} />
        <meshStandardMaterial color="#94A3B8" emissive="#334155" emissiveIntensity={0.18} roughness={0.70} metalness={0.18} />
        <CadBlueprintEdges color="#E2E8F0" />
      </mesh>

      {/* Deep Vertical 50 m Perforated HDPE Extraction Well + Coarse Gravel Pack */}
      <mesh position={[-1.45, -0.96, 0]}>
        <cylinderGeometry args={[0.46, 0.46, 1.68, 22]} />
        <meshStandardMaterial color="#CBD5E1" emissive="#334155" emissiveIntensity={0.18} transparent opacity={0.42} />
        <CadBlueprintEdges color="#E2E8F0" />
      </mesh>
      <mesh position={[-1.45, -0.08, 0]}>
        <cylinderGeometry args={[0.20, 0.20, 3.20, 22]} />
        <meshStandardMaterial color="#0F172A" emissive="#1A67B8" emissiveIntensity={0.34} roughness={0.30} metalness={0.56} />
        <CadBlueprintEdges color="#F5C84B" />
      </mesh>
      {/* Perforated Intake Screen Rib Rings along Deep Casing */}
      {[-1.45, -1.15, -0.85, -0.55].map((ry, i) => (
        <mesh key={i} position={[-1.45, ry, 0]}>
          <cylinderGeometry args={[0.25, 0.25, 0.07, 18]} />
          <meshStandardMaterial color="#F5C84B" emissive="#B45309" emissiveIntensity={0.35} roughness={0.30} metalness={0.65} />
        </mesh>
      ))}
      {/* Bentonite & Bolted Concrete Surface Seal Collar */}
      <mesh position={[-1.45, 0.22, 0]}>
        <cylinderGeometry args={[0.50, 0.56, 0.24, 20]} />
        <meshStandardMaterial color="#94A3B8" emissive="#1E3A5F" emissiveIntensity={0.20} roughness={0.56} metalness={0.32} />
        <CadBlueprintEdges color="#F8FAFD" />
      </mesh>
      {/* Animated Rising CH4 Gas Pulses inside Vertical Well */}
      {[0, 1, 2].map((i) => {
        const py = -1.55 + ((flowShift + i / 3) % 1) * 2.55;
        return (
          <mesh key={i} position={[-1.45, py, 0.28]}>
            <coneGeometry args={[0.10, 0.26, 10]} />
            <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.76} />
          </mesh>
        );
      })}

      {/* Surface Wellhead Assembly: Stainless Flange T-Block + Crimson Throttle Valve Wheel + Brass Gauge */}
      <mesh position={[-1.45, 1.18, 0]}>
        <cylinderGeometry args={[0.30, 0.30, 0.36, 20]} />
        <meshStandardMaterial color="#E2E8F0" emissive="#1E3A5F" emissiveIntensity={0.22} roughness={0.26} metalness={0.78} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>
      <mesh position={[-1.45, 1.56, 0]}>
        <cylinderGeometry args={[0.26, 0.26, 0.08, 18]} />
        <meshStandardMaterial color="#D91E36" emissive="#991B1B" emissiveIntensity={0.44} roughness={0.32} metalness={0.55} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>
      <mesh position={[-1.45, 1.24, 0.36]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.10, 20]} />
        <meshStandardMaterial color="#F5C84B" emissive="#B45309" emissiveIntensity={0.42} roughness={0.24} metalness={0.72} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>

      {/* Flanged Horizontal Vacuum Header Pipe to Siloxane Scrubber Vessel */}
      <mesh position={[-0.45, 1.18, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.14, 0.14, 1.88, 18]} />
        <meshStandardMaterial color="#94A3B8" emissive="#1E3A5F" emissiveIntensity={0.22} roughness={0.32} metalness={0.68} />
        <CadBlueprintEdges color="#BAE6FD" />
      </mesh>
      {[-0.95, -0.05].map((fx, i) => (
        <mesh key={i} position={[fx, 1.18, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.21, 0.21, 0.08, 16]} />
          <meshStandardMaterial color="#E2E8F0" roughness={0.28} metalness={0.76} />
        </mesh>
      ))}

      {/* Ribbed Cylindrical Stainless Siloxane & Moisture Knockout Scrubber Vessel with Domed Caps */}
      <group position={[0.48, 0.96, 0]}>
        <mesh>
          <cylinderGeometry args={[0.45, 0.45, 1.44, 24]} />
          <meshStandardMaterial color="#38BDF8" emissive="#0369A1" emissiveIntensity={0.30} roughness={0.26} metalness={0.64} />
          <CadBlueprintEdges color="#FFFFFF" />
        </mesh>
        <mesh position={[0, 0.72, 0]}>
          <sphereGeometry args={[0.45, 20, 12]} />
          <meshStandardMaterial color="#7DD3FC" emissive="#0369A1" emissiveIntensity={0.28} roughness={0.26} metalness={0.68} />
        </mesh>
        {[-0.42, 0.0, 0.42].map((by, i) => (
          <mesh key={i} position={[0, by, 0]}>
            <cylinderGeometry args={[0.49, 0.49, 0.08, 24]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.25} metalness={0.80} />
          </mesh>
        ))}
      </group>
      {/* Clean Gas Transfer Manifold from Scrubber to CHP Turbine */}
      <mesh position={[1.05, 1.12, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.11, 0.11, 0.62, 16]} />
        <meshStandardMaterial color="#CBD5E1" roughness={0.28} metalness={0.72} />
      </mesh>

      {/* Industrial Finned CHP Gas Turbine Generator Skid on Steel I-Beam Base */}
      <group position={[2.02, 0.80, 0]}>
        {/* Steel Skid Base Frame */}
        <mesh position={[0, -0.58, 0]}>
          <boxGeometry args={[1.92, 0.14, 1.38]} />
          <meshStandardMaterial color="#334155" roughness={0.46} metalness={0.72} />
          <CadBlueprintEdges color="#F5C84B" />
        </mesh>
        {/* Main Acoustic Turbine Core Enclosure */}
        <mesh position={[-0.08, 0.0, 0]}>
          <boxGeometry args={[1.48, 1.04, 1.08]} />
          <meshStandardMaterial color="#CBD5E1" emissive="#1456A6" emissiveIntensity={0.24} roughness={0.30} metalness={0.66} />
          <CadBlueprintEdges color="#FFFFFF" />
        </mesh>
        {/* 5 Vertical Industrial Cooling Radiator Fins on Front Face */}
        {[-0.56, -0.32, -0.08, 0.16, 0.40].map((fx, i) => (
          <mesh key={i} position={[fx, 0.02, 0.56]}>
            <boxGeometry args={[0.08, 0.86, 0.10]} />
            <meshStandardMaterial color="#475569" emissive="#0F172A" emissiveIntensity={0.20} roughness={0.36} metalness={0.76} />
            <CadBlueprintEdges color="#BAE6FD" />
          </mesh>
        ))}
        {/* Top Twin Cylinder-Head Intake Manifolds */}
        {[-0.36, 0.18].map((mx, i) => (
          <mesh key={i} position={[mx, 0.62, 0.14]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.16, 0.16, 0.42, 16]} />
            <meshStandardMaterial color="#94A3B8" roughness={0.28} metalness={0.74} />
            <CadBlueprintEdges color="#FFFFFF" />
          </mesh>
        ))}
        {/* Copper Stator Housing + Spinning Brass Alternator Rotor */}
        <mesh position={[0.74, 0.0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.42, 0.42, 0.28, 20]} />
          <meshStandardMaterial color="#B45309" emissive="#78350F" emissiveIntensity={0.28} roughness={0.30} metalness={0.78} />
          <CadBlueprintEdges color="#F5C84B" />
        </mesh>
        <group position={[0.94, 0.0, 0]} rotation={[rotorSpin, 0, Math.PI / 2]}>
          <mesh>
            <cylinderGeometry args={[0.32, 0.32, 0.16, 16]} />
            <meshStandardMaterial color="#F5C84B" emissive="#D97706" emissiveIntensity={0.48} roughness={0.24} metalness={0.76} />
            <CadBlueprintEdges color="#FFFFFF" />
          </mesh>
        </group>
        {/* Twin Flanged Stainless Exhaust Heat Stacks */}
        {[-0.28, 0.20].map((sx, i) => (
          <mesh key={i} position={[sx, 0.96, -0.28]}>
            <cylinderGeometry args={[0.13, 0.17, 0.88, 16]} />
            <meshStandardMaterial color="#64748B" emissive="#1E293B" emissiveIntensity={0.22} roughness={0.34} metalness={0.72} />
            <CadBlueprintEdges color="#E2E8F0" />
          </mesh>
        ))}
      </group>
    </group>
  );
};

const GAS_WELL_CALLOUTS_16X9: Record<GasWellCadFocus, CadCallout[]> = {
  overview: [
    { id: "wellhead", anchor3D: [-1.45, 1.48, 0.36], lx: 120, ly: 205, label: "-5 kPa THROTTLE VALVE", sublabel: "BLOCKS OUTSIDE O2 INGESTION", revealFrame: 4, accent: "crimson" },
    { id: "scrubber", anchor3D: [0.48, 1.56, 0.44], lx: 1185, ly: 215, label: "SILOXANE & WATER SCRUBBER", sublabel: "PROTECTS ENGINE CYLINDERS", revealFrame: 10, accent: "brass" },
    { id: "generator", anchor3D: [2.45, 0.82, 0.54], lx: 1190, ly: 620, label: "CHP TURBINE GENERATOR", sublabel: "TENS OF MW · 20,000+ HOMES", revealFrame: 16, accent: "brass" },
    { id: "shaft", anchor3D: [-1.45, -1.05, 0.46], lx: 120, ly: 730, label: "30–60 m PERFORATED WELL", sublabel: "50% CH4 AT 55°C CORE", revealFrame: 22, accent: "brass" },
  ],
  wellhead: [
    { id: "wellhead_w", anchor3D: [-1.45, 1.52, 0.36], lx: 120, ly: 210, label: "-5 kPa THROTTLE VALVE", sublabel: "PRECISION NEGATIVE-PRESSURE PORT", revealFrame: 4, accent: "crimson" },
    { id: "collar_w", anchor3D: [-1.45, 0.24, 0.52], lx: 1180, ly: 265, label: "BENTONITE SURFACE SEAL", sublabel: "BLOCKS ATMOSPHERIC AIR LEAKS", revealFrame: 10, accent: "brass" },
    { id: "shaft_w", anchor3D: [-1.45, -1.05, 0.46], lx: 120, ly: 720, label: "50 m SLOTTED HDPE WELL", sublabel: "GRAVEL-PACKED IN 55°C WASTE", revealFrame: 16, accent: "brass" },
  ],
  turbine: [
    { id: "scrubber_t", anchor3D: [0.48, 1.56, 0.44], lx: 120, ly: 215, label: "RIBBED SILOXANE SCRUBBER", sublabel: "STRIPS MOISTURE & SILICON GAS", revealFrame: 4, accent: "brass" },
    { id: "stacks_t", anchor3D: [2.02, 1.72, -0.28], lx: 1190, ly: 215, label: "FINNED CHP ENGINE SKID", sublabel: "CONTINUOUS BASELOAD POWER", revealFrame: 10, accent: "brass" },
    { id: "rotor_t", anchor3D: [2.88, 0.80, 0.32], lx: 1185, ly: 665, label: "COPPER-BRASS ALTERNATOR", sublabel: "20,000+ HOMES ELECTRICITY", revealFrame: 16, accent: "brass" },
  ],
};

const GAS_WELL_CALLOUTS_9X16: CadCallout[] = [
  { id: "wellhead_v", anchor3D: [-1.45, 1.50, 0.36], lx: 56, ly: 430, label: "-5 kPa WELL VALVE", sublabel: "NO O2 AIR INTAKE", revealFrame: 4, accent: "crimson" },
  { id: "generator_v", anchor3D: [2.05, 0.82, 0.56], lx: 310, ly: 665, label: "CHP GAS TURBINE", sublabel: "20,000+ HOMES", revealFrame: 10, accent: "brass" },
  { id: "shaft_v", anchor3D: [-1.45, -0.95, 0.46], lx: 56, ly: 1175, label: "50 m GAS SHAFT", sublabel: "55°C BIOREACTOR", revealFrame: 16, accent: "brass" },
];

export const LandfillGasWellTurbineCad3D: React.FC<{
  vertical?: boolean;
  focus?: GasWellCadFocus;
}> = ({ vertical = false, focus = "overview" }) => {
  const effFocus: GasWellCadFocus = vertical ? "overview" : focus;
  const rig = vertical ? GAS_WELL_RIG_9X16 : GAS_WELL_RIGS_16X9[effFocus];
  const gFn = gasWellGroupTransform(vertical, effFocus);
  const titleText =
    effFocus === "wellhead"
      ? "50 m METHANE EXTRACTION WELLHEAD"
      : effFocus === "turbine"
        ? "SILOXANE SCRUBBER & CHP TURBINE"
        : "METHANE WELL & TURBINE SKID";
  const drawingNo = effFocus === "turbine" ? "BPE-27-CAD3" : "BPE-27-CAD2";

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <CadModel3D
        cameraFrom={rig.cameraFrom}
        cameraTo={rig.cameraTo}
        target={rig.target}
        fov={rig.fov}
        eyebrow="ACTIVE GAS COLLECTION & ENERGY RECOVERY"
        title={titleText}
        drawingNumber={drawingNo}
        showTelemetry
        vertical={vertical}
      >
        <LandfillGasWellMesh vertical={vertical} focus={effFocus} />
      </CadModel3D>
      <CadCalloutOverlay
        callouts={vertical ? GAS_WELL_CALLOUTS_9X16 : GAS_WELL_CALLOUTS_16X9[effFocus]}
        vertical={vertical}
        cameraRig={rig}
        groupTransform={gFn}
      />
    </AbsoluteFill>
  );
};
