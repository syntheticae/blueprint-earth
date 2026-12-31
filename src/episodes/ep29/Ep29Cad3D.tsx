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
 * 1. Sculpted 3D Exploded Cutaway of the 3 cm Phased-Array PCB Sandwich
 *    (Ch03 focus="array"|"chips", Short1 vertical):
 *    Shows translucent weatherproof polycarbonate radome lifted cleanly above a real
 *    hexagonal copper patch antenna matrix (6-sided cylinders), high-frequency green PCB
 *    substrate with vertical brass coaxial vias, underside grid of matte-black silicon
 *    CMOS beamforming ASICs, and brushed aluminum outer perimeter frame.
 *    Live 3D-tracked anchor3D projection; 9:16 adheres strictly to Ep28/Ep29 Check #17/#18:
 *    cameraZ >= 16.5, scale <= 0.56, lx <= 340, diagonal upper stagger, lower callout ly >= 1245.
 */
const ARRAY_RIG_16X9_TOP: CadCameraRigConfig = {
  cameraFrom: [-2.8, 3.3, 8.6],
  cameraTo: [1.6, 2.9, 8.1],
  target: [0, 0.05, 0],
  fov: 35,
};

const ARRAY_RIG_16X9_CHIPS: CadCameraRigConfig = {
  cameraFrom: [3.2, -1.65, 8.2],
  cameraTo: [-1.4, -1.15, 7.8],
  target: [0, -0.35, 0],
  fov: 35,
};

const ARRAY_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [-1.2, 4.2, 16.8],
  cameraTo: [1.1, 3.7, 16.4],
  target: [0, 0.0, 0],
  fov: 38,
};

const arrayGroupTransform =
  (vertical: boolean, focus: "array" | "chips") =>
  (frame: number, durationInFrames: number): CadGroupTransform => {
    const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
    const yaw = focus === "chips" ? 0.34 - t * 0.48 : -0.38 + t * 0.48;
    const pitch = focus === "chips" ? -0.18 : 0.22;
    return {
      rotation: [pitch, yaw, 0],
      position: [vertical ? -0.22 : 0, vertical ? 0.12 : -0.05, 0],
      scale: vertical ? 0.54 : 0.92,
    };
  };

const HEX_COORDS: [number, number][] = [];
for (let r = -2; r <= 2; r++) {
  for (let c = -2; c <= 2; c++) {
    const offset = r % 2 === 0 ? 0 : 0.36;
    HEX_COORDS.push([c * 0.72 + offset - 0.18, r * 0.64]);
  }
}

const ASIC_COORDS: [number, number][] = [];
for (let r = -1; r <= 1; r++) {
  for (let c = -2; c <= 2; c++) {
    ASIC_COORDS.push([c * 0.84, r * 0.96]);
  }
}

const PhasedArrayPcbMesh: React.FC<{ vertical?: boolean; focus?: "array" | "chips" }> = ({
  vertical = false,
  focus = "array",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = arrayGroupTransform(vertical, focus)(frame, durationInFrames);
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.22);
  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Layer 1: Lifted Translucent Polycarbonate Radome Cutaway (left half open to expose patches) */}
      <mesh position={[-1.08, 1.38, 0]}>
        <boxGeometry args={[2.35, 0.12, 3.6]} />
        <meshStandardMaterial
          color="#F8FAFC"
          emissive="#1E3A5F"
          emissiveIntensity={0.22}
          roughness={0.34}
          metalness={0.08}
          transparent
          opacity={0.78}
        />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>
      {/* Brushed Aluminum Perimeter Bezel Ring */}
      <mesh position={[0, 0.42, 0]}>
        <boxGeometry args={[4.86, 0.22, 3.92]} />
        <meshStandardMaterial color="#94A3B8" emissive="#1E3A5F" emissiveIntensity={0.22} roughness={0.32} metalness={0.76} />
        <CadBlueprintEdges color="#E2E8F0" />
      </mesh>

      {/* Layer 2: Multilayer High-Frequency RF Fiberglass Dielectric PCB */}
      <mesh position={[0, 0.50, 0]}>
        <boxGeometry args={[4.52, 0.18, 3.58]} />
        <meshStandardMaterial color="#14532D" emissive="#064E3B" emissiveIntensity={0.36} roughness={0.46} metalness={0.24} />
        <CadBlueprintEdges color="#38BDF8" />
      </mesh>

      {/* 25 Sculpted Copper-Gold Hexagonal Patch Antenna Tiles (representing 1,280-tile matrix) */}
      {HEX_COORDS.map(([hx, hz], idx) => (
        <mesh key={idx} position={[hx, 0.64, hz]}>
          <cylinderGeometry args={[0.28, 0.28, 0.07, 6]} />
          <meshStandardMaterial
            color={focus === "array" ? "#F5C84B" : "#D99B26"}
            emissive={focus === "array" ? "#B45309" : "#78350F"}
            emissiveIntensity={focus === "array" ? 0.34 + 0.16 * ((idx % 5) === Math.floor(frame / 4) % 5 ? pulse : 0) : 0.22}
            roughness={0.26}
            metalness={0.84}
          />
          <CadBlueprintEdges color="#FEF3C7" />
        </mesh>
      ))}

      {/* Vertical Brass Plated RF Micro-Vias connecting Patches down to ASIC Layer */}
      {ASIC_COORDS.map(([vx, vz], idx) => (
        <mesh key={`v_${idx}`} position={[vx, -0.10, vz]}>
          <cylinderGeometry args={[0.045, 0.045, 1.05, 8]} />
          <meshStandardMaterial color="#F5C84B" emissive="#92400E" emissiveIntensity={0.32} roughness={0.28} metalness={0.82} />
        </mesh>
      ))}

      {/* Layer 3: Lower Beamforming Interconnect PCB + 15 Matte-Black Silicon CMOS ASICs (640-chip grid) */}
      <mesh position={[0, -0.66, 0]}>
        <boxGeometry args={[4.46, 0.14, 3.52]} />
        <meshStandardMaterial color="#0F3E7E" emissive="#0A1F3A" emissiveIntensity={0.36} roughness={0.42} metalness={0.34} />
        <CadBlueprintEdges color="#7DD3FC" />
      </mesh>
      {ASIC_COORDS.map(([ax, az], idx) => (
        <group key={`a_${idx}`} position={[ax, -0.84, az]}>
          <mesh>
            <boxGeometry args={[0.48, 0.18, 0.48]} />
            <meshStandardMaterial
              color={focus === "chips" ? "#1E293B" : "#334155"}
              emissive={focus === "chips" ? "#0EA5E9" : "#0F172A"}
              emissiveIntensity={focus === "chips" ? 0.36 : 0.24}
              roughness={0.36}
              metalness={0.48}
            />
            <CadBlueprintEdges color={focus === "chips" ? "#38BDF8" : "#CBD5E1"} />
          </mesh>
          {/* Gold RF Lead Frame Rim */}
          <mesh position={[0, 0.08, 0]}>
            <boxGeometry args={[0.56, 0.04, 0.56]} />
            <meshStandardMaterial color="#F5C84B" roughness={0.25} metalness={0.85} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

const ARRAY_CALLOUTS_16X9_TOP: CadCallout[] = [
  {
    id: "radome",
    anchor3D: [-1.1, 1.4, 0.4],
    lx: 78,
    ly: 210,
    label: "TUNED POLYCARBONATE RADOME",
    sublabel: "12 GHz RF-TRANSPARENT SEAL",
    accent: "brass",
    revealFrame: 6,
  },
  {
    id: "hex_patches",
    anchor3D: [1.1, 0.68, 0.2],
    lx: 1320,
    ly: 245,
    label: "1,280 COPPER PATCH TILES",
    sublabel: "λ/2 = 12.5 mm PITCH · ZERO GRATING",
    accent: "brass",
    revealFrame: 22,
  },
  {
    id: "cmos_asics",
    anchor3D: [0.6, -0.84, 0.9],
    lx: 1320,
    ly: 740,
    label: "640 SILICON BEAMFORMER ASICs",
    sublabel: "6-BIT = 64 STEPS (5.625° CLICK)",
    accent: "crimson",
    revealFrame: 36,
  },
];

const ARRAY_CALLOUTS_16X9_CHIPS: CadCallout[] = [
  {
    id: "vias",
    anchor3D: [-0.85, -0.1, 0.8],
    lx: 78,
    ly: 240,
    label: "PLATED RF MICRO-VIAS",
    sublabel: "2 PATCHES PER SILICON CHIP",
    accent: "brass",
    revealFrame: 6,
  },
  {
    id: "asic_grid",
    anchor3D: [0.84, -0.84, 0.0],
    lx: 1320,
    ly: 280,
    label: "MASS-PRINTED CMOS PHASE SHIFTERS",
    sublabel: "20.8 ps DELAY STEPS · ZERO COAX",
    accent: "brass",
    revealFrame: 22,
  },
  {
    id: "cost_drop",
    anchor3D: [-0.84, -0.84, -0.8],
    lx: 78,
    ly: 740,
    label: "SURFACE-MOUNT REFLOW BOARD",
    sublabel: "$1M RADAR -> $350 CONSUMER SLAB",
    accent: "crimson",
    revealFrame: 36,
  },
];

const ARRAY_CALLOUTS_9X16: CadCallout[] = [
  {
    id: "v_radome",
    anchor3D: [-1.1, 1.38, 0.3],
    lx: 48,
    ly: 430,
    label: "RF-TRANSPARENT RADOME",
    sublabel: "3 cm WEATHERPROOF SLAB",
    accent: "brass",
    revealFrame: 6,
  },
  {
    id: "v_patches",
    anchor3D: [1.1, 0.65, 0.2],
    lx: 280,
    ly: 300,
    label: "1,280 COPPER PATCHES",
    sublabel: "λ/2 = 12.5 mm PITCH",
    accent: "brass",
    revealFrame: 16,
  },
  {
    id: "v_asics",
    anchor3D: [0.0, -0.85, 0.9],
    lx: 48,
    ly: 1250,
    label: "640 SILICON PHASE ASICs",
    sublabel: "20.8 ps STEP · <1 ms SNAP",
    accent: "crimson",
    revealFrame: 26,
  },
];

export const PhasedArrayPcbCad3D: React.FC<{ vertical?: boolean; focus?: "array" | "chips" }> = ({
  vertical = false,
  focus = "array",
}) => {
  const rig = vertical ? ARRAY_RIG_9X16 : focus === "chips" ? ARRAY_RIG_16X9_CHIPS : ARRAY_RIG_16X9_TOP;
  const callouts = vertical ? ARRAY_CALLOUTS_9X16 : focus === "chips" ? ARRAY_CALLOUTS_16X9_CHIPS : ARRAY_CALLOUTS_16X9_TOP;

  return (
    <AbsoluteFill>
      <CadModel3D
        cameraFrom={rig.cameraFrom}
        cameraTo={rig.cameraTo}
        target={rig.target}
        fov={rig.fov}
        eyebrow="3 cm MULTILAYER PCB LAMINATE"
        title={focus === "chips" ? "640 SILICON BEAMFORMER BACKPLANE" : "1,280 HEXAGONAL COPPER PATCH ARRAY"}
        drawingNumber={focus === "chips" ? "CAD-29-01B" : "CAD-29-01A"}
        showTelemetry={!vertical}
        vertical={vertical}
      >
        <PhasedArrayPcbMesh vertical={vertical} focus={focus} />
      </CadModel3D>
      <CadCalloutOverlay
        callouts={callouts}
        vertical={vertical}
        cameraRig={rig}
        groupTransform={arrayGroupTransform(vertical, focus)}
      />
    </AbsoluteFill>
  );
};

/**
 * 2. Sculpted 3D Cutaway of the Fanless 75 W Aluminum Heatsink Chassis & Snow-Melt Stack
 *    (Ch05 focus="heatsink"|"snowmelt", Short2 vertical):
 *    Shows top snow/ice crust melting over the sealed radome, 75 W CMOS silicon junction
 *    heat sources, compliant blue-grey thermal gap pads, extruded cast-aluminum heatsink
 *    backplate with cooling fins, and fixed 20° mounting collar.
 */
const THERMAL_RIG_16X9_SINK: CadCameraRigConfig = {
  cameraFrom: [3.2, 2.5, 10.4],
  cameraTo: [-1.5, 2.2, 9.9],
  target: [0, -0.1, 0],
  fov: 35,
};

const THERMAL_RIG_16X9_MELT: CadCameraRigConfig = {
  cameraFrom: [-2.6, 3.3, 10.2],
  cameraTo: [1.6, 2.9, 9.8],
  target: [0, 0.2, 0],
  fov: 35,
};

const THERMAL_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [1.2, 3.8, 16.8],
  cameraTo: [-1.0, 3.4, 16.4],
  target: [0, 0.0, 0],
  fov: 38,
};

const thermalGroupTransform =
  (vertical: boolean, focus: "heatsink" | "snowmelt") =>
  (frame: number, durationInFrames: number): CadGroupTransform => {
    const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
    const yaw = focus === "snowmelt" ? -0.34 + t * 0.44 : 0.40 - t * 0.48;
    return {
      rotation: [0.22, yaw, 0],
      position: [vertical ? -0.22 : 0, vertical ? 0.14 : -0.04, 0],
      scale: vertical ? 0.54 : 0.78,
    };
  };

const ThermalChassisRadarMesh: React.FC<{ vertical?: boolean; focus?: "heatsink" | "snowmelt" }> = ({
  vertical = false,
  focus = "heatsink",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = thermalGroupTransform(vertical, focus)(frame, durationInFrames);
  const heatPulse = 0.5 + 0.5 * Math.sin(frame * 0.20);
  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Top Winter Snow / Melt-Water Rim Layer (highlighted in snowmelt mode) */}
      <mesh position={[0, 1.18, 0]}>
        <boxGeometry args={[4.42, 0.14, 3.48]} />
        <meshStandardMaterial
          color={focus === "snowmelt" ? "#E0F2FE" : "#F1F5F9"}
          emissive={focus === "snowmelt" ? "#38BDF8" : "#1E3A5F"}
          emissiveIntensity={focus === "snowmelt" ? 0.34 : 0.16}
          roughness={0.55}
          metalness={0.05}
        />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>

      {/* Active 75 W Silicon Radio Chip Heat Plane (< 105°C Junction Cap) */}
      <mesh position={[0, 0.62, 0]}>
        <boxGeometry args={[4.28, 0.16, 3.36]} />
        <meshStandardMaterial
          color="#D91E36"
          emissive="#991B1B"
          emissiveIntensity={0.46 + 0.18 * heatPulse}
          roughness={0.38}
          metalness={0.36}
        />
        <CadBlueprintEdges color="#F5C84B" />
      </mesh>

      {/* Compliant Silicone Thermal Gap Pads (5 Strips Bonding Chips to Backplate) */}
      {[-1.55, -0.78, 0, 0.78, 1.55].map((gx, idx) => (
        <mesh key={idx} position={[gx, 0.16, 0]}>
          <boxGeometry args={[0.56, 0.24, 3.12]} />
          <meshStandardMaterial color="#38BDF8" emissive="#0369A1" emissiveIntensity={0.34} roughness={0.62} metalness={0.14} />
          <CadBlueprintEdges color="#E0F2FE" />
        </mesh>
      ))}

      {/* Heavy Cast Aluminum Heatsink Chassis Backplate */}
      <mesh position={[0, -0.36, 0]}>
        <boxGeometry args={[4.68, 0.36, 3.74]} />
        <meshStandardMaterial color="#CBD5E1" emissive="#1E3A5F" emissiveIntensity={0.22} roughness={0.30} metalness={0.82} />
        <CadBlueprintEdges color="#F8FAFD" />
      </mesh>

      {/* 7 Extruded Aluminum Cooling Fins Under Backplate (Zero Fans!) */}
      {[-1.8, -1.2, -0.6, 0, 0.6, 1.2, 1.8].map((fx, idx) => (
        <mesh key={`fin_${idx}`} position={[fx, -0.76, 0]}>
          <boxGeometry args={[0.14, 0.46, 3.52]} />
          <meshStandardMaterial
            color={focus === "heatsink" ? "#F5C84B" : "#94A3B8"}
            emissive={focus === "heatsink" ? "#92400E" : "#1E3A5F"}
            emissiveIntensity={focus === "heatsink" ? 0.32 : 0.22}
            roughness={0.28}
            metalness={0.84}
          />
          <CadBlueprintEdges color="#FFFFFF" />
        </mesh>
      ))}

      {/* Fixed 20° Angled Aluminum Mast Collar */}
      <mesh position={[0, -1.32, 0]} rotation={[0.35, 0, 0]}>
        <cylinderGeometry args={[0.34, 0.42, 0.88, 16]} />
        <meshStandardMaterial color="#64748B" roughness={0.36} metalness={0.76} />
        <CadBlueprintEdges color="#CBD5E1" />
      </mesh>
    </group>
  );
};

const THERMAL_CALLOUTS_16X9_SINK: CadCallout[] = [
  {
    id: "silicon_heat",
    anchor3D: [-1.2, 0.64, 0.5],
    lx: 68,
    ly: 215,
    label: "640 CMOS CHIPS · 75 W HEAT",
    sublabel: "JUNCTION LIMIT: 105°C MAX",
    accent: "crimson",
    revealFrame: 6,
  },
  {
    id: "gap_pads",
    anchor3D: [1.1, 0.16, 0.8],
    lx: 1390,
    ly: 255,
    label: "COMPLIANT THERMAL GAP PADS",
    sublabel: "CONDUCTS HEAT WITH ZERO FANS",
    accent: "brass",
    revealFrame: 22,
  },
  {
    id: "al_fins",
    anchor3D: [0.6, -0.76, 1.0],
    lx: 1390,
    ly: 750,
    label: "CAST ALUMINUM BACKPLATE",
    sublabel: "SILENT PASSIVE AIR RADIATION",
    accent: "brass",
    revealFrame: 36,
  },
];

const THERMAL_CALLOUTS_16X9_MELT: CadCallout[] = [
  {
    id: "snow_face",
    anchor3D: [-1.0, 1.2, 0.5],
    lx: 68,
    ly: 210,
    label: "SELF-MELTING SNOW SHIELD",
    sublabel: "CLEARS 40 mm/h WINTER BLIZZARDS",
    accent: "brass",
    revealFrame: 6,
  },
  {
    id: "bias_boost",
    anchor3D: [1.0, 0.62, 0.4],
    lx: 1390,
    ly: 255,
    label: "SOFTWARE BIAS BOOST",
    sublabel: "TURNS 75 W WASTE INTO DE-ICER",
    accent: "crimson",
    revealFrame: 22,
  },
  {
    id: "fixed_tilt",
    anchor3D: [0.0, -1.25, 0.2],
    lx: 1390,
    ly: 750,
    label: "20° FIXED MECHANICAL TILT",
    sublabel: "SEALED ZERO-MOTOR MAST",
    accent: "brass",
    revealFrame: 36,
  },
];

const THERMAL_CALLOUTS_9X16: CadCallout[] = [
  {
    id: "v_snow",
    anchor3D: [-1.0, 1.2, 0.4],
    lx: 48,
    ly: 435,
    label: "40 mm/h SNOW MELT",
    sublabel: "STOPS WET-SLUSH MIRROR",
    accent: "brass",
    revealFrame: 6,
  },
  {
    id: "v_heat",
    anchor3D: [1.1, 0.62, 0.4],
    lx: 280,
    ly: 300,
    label: "75 W SILICON HEAT",
    sublabel: "STAYS BELOW 105°C",
    accent: "crimson",
    revealFrame: 16,
  },
  {
    id: "v_sink",
    anchor3D: [0.0, -0.76, 0.8],
    lx: 48,
    ly: 1255,
    label: "CAST ALUMINUM CHASSIS",
    sublabel: "ZERO SPINNING FANS",
    accent: "brass",
    revealFrame: 26,
  },
];

export const ThermalChassisRadarCad3D: React.FC<{ vertical?: boolean; focus?: "heatsink" | "snowmelt" }> = ({
  vertical = false,
  focus = "heatsink",
}) => {
  const rig = vertical ? THERMAL_RIG_9X16 : focus === "snowmelt" ? THERMAL_RIG_16X9_MELT : THERMAL_RIG_16X9_SINK;
  const callouts = vertical
    ? THERMAL_CALLOUTS_9X16
    : focus === "snowmelt"
      ? THERMAL_CALLOUTS_16X9_MELT
      : THERMAL_CALLOUTS_16X9_SINK;

  return (
    <AbsoluteFill>
      <CadModel3D
        cameraFrom={rig.cameraFrom}
        cameraTo={rig.cameraTo}
        target={rig.target}
        fov={rig.fov}
        eyebrow="SEALED 75 W FANLESS CHASSIS"
        title={focus === "snowmelt" ? "40 mm/h BLIZZARD SNOW-MELT MODE" : "PASSIVE CAST-ALUMINUM HEATSINK STACK"}
        drawingNumber={focus === "snowmelt" ? "CAD-29-02B" : "CAD-29-02A"}
        showTelemetry={!vertical}
        vertical={vertical}
      >
        <ThermalChassisRadarMesh vertical={vertical} focus={focus} />
      </CadModel3D>
      <CadCalloutOverlay
        callouts={callouts}
        vertical={vertical}
        cameraRig={rig}
        groupTransform={thermalGroupTransform(vertical, focus)}
      />
    </AbsoluteFill>
  );
};
