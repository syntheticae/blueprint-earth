import React, { useMemo } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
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
 * 1. Sculpted 3D Cutaway of the G-Cans "Underground Temple" Surge Vault (Ch04 / Short1):
 * Architectural cutaway showing the 177m x 78m x 18m concrete pressure-adjusting tank buried 22m
 * below the green suburban soccer pitch, supported/anchored by rows of chamfered 500-ton pillars,
 * with rising translucent surge water inside and crimson upward groundwater buoyancy arrows underneath.
 * Uses v12.4 live 3D-tracked `anchor3D` projection (`CadCalloutOverlay` + `cameraRig` + `groupTransform`),
 * Pass-1 safe vertical `lx <= 450` and `revealFrame <= 30`, and `--gl=swangle` safe `dpr={1}`.
 */
const VAULT_RIG_16X9: CadCameraRigConfig = {
  cameraFrom: [-1.15, 1.55, 10.8],
  cameraTo: [1.05, 1.35, 10.2],
  target: [0, -0.05, 0],
  fov: 35,
};

const VAULT_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [-0.55, 1.65, 16.4],
  cameraTo: [0.55, 1.45, 15.8],
  target: [0, 0.12, 0],
  fov: 38,
};

const vaultGroupTransform = (vertical: boolean) => (frame: number, durationInFrames: number): CadGroupTransform => {
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  return {
    rotation: [0.16, -0.48 + t * 0.62, 0],
    position: [vertical ? -0.32 : 0, vertical ? 0.16 : -0.18, 0],
    scale: vertical ? 0.62 : 0.9,
  };
};

const GCansTempleVaultMesh: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = vaultGroupTransform(vertical)(frame, durationInFrames);

  const surgeRise = interpolate(frame, [6, Math.min(72, Math.max(24, durationInFrames - 14))], [0.12, 0.62], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const upliftPulse = 0.5 + 0.5 * Math.sin(frame * 0.16);

  const pillarCoords = useMemo(() => {
    const out: Array<[number, number]> = [];
    const xs = [-1.85, -0.92, 0, 0.92, 1.85];
    const zs = [-0.95, 0.0, 0.95];
    for (const x of xs) {
      for (const z of zs) {
        out.push([x, z]);
      }
    }
    return out;
  }, []);

  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Surface Suburban Soccer Field Turf Strip & Overburden Soil Ballast */}
      <mesh position={[0, 1.72, 0]}>
        <boxGeometry args={[4.9, 0.14, 3.1]} />
        <meshStandardMaterial color="#22C55E" emissive="#14532D" emissiveIntensity={0.28} roughness={0.62} metalness={0.08} />
        <CadBlueprintEdges color="#BBF7D0" />
      </mesh>
      <mesh position={[0, 1.44, 0]}>
        <boxGeometry args={[4.9, 0.42, 3.1]} />
        <meshStandardMaterial color="#9A7B56" emissive="#4A3722" emissiveIntensity={0.24} roughness={0.72} metalness={0.1} />
        <CadBlueprintEdges color="#FDE68A" />
      </mesh>

      {/* Reinforced Concrete Roof Girder Slab */}
      <mesh position={[0, 1.08, 0]}>
        <boxGeometry args={[4.86, 0.30, 3.06]} />
        <meshStandardMaterial color="#CBD5E1" emissive="#1E3A5F" emissiveIntensity={0.22} roughness={0.5} metalness={0.22} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>

      {/* Cutaway Rear & Left Concrete Retaining Walls */}
      <mesh position={[0, 0.0, -1.44]}>
        <boxGeometry args={[4.84, 1.92, 0.18]} />
        <meshStandardMaterial color="#94A3B8" emissive="#1456A6" emissiveIntensity={0.22} roughness={0.56} metalness={0.18} />
        <CadBlueprintEdges color="#E2E8F0" />
      </mesh>
      <mesh position={[-2.34, 0.0, 0]}>
        <boxGeometry args={[0.18, 1.92, 2.94]} />
        <meshStandardMaterial color="#94A3B8" emissive="#1456A6" emissiveIntensity={0.22} roughness={0.56} metalness={0.18} />
        <CadBlueprintEdges color="#E2E8F0" />
      </mesh>

      {/* 15 Sculpted Representative 500-Ton Rectangular Concrete Pillars (Representing Full 59-Pillar Grid) */}
      {pillarCoords.map(([px, pz], idx) => (
        <group key={idx} position={[px, 0.0, pz]}>
          {/* Main 7m x 2m x 18m Rectangular Column Shaft */}
          <mesh>
            <boxGeometry args={[0.26, 1.76, 0.56]} />
            <meshStandardMaterial
              color={idx % 3 === 1 ? "#F5C84B" : "#D6E2F0"}
              emissive={idx % 3 === 1 ? "#9A6700" : "#1A67B8"}
              emissiveIntensity={idx % 3 === 1 ? 0.34 : 0.2}
              roughness={0.44}
              metalness={0.26}
            />
            <CadBlueprintEdges color={idx % 3 === 1 ? "#FFF8DB" : "#FFFFFF"} />
          </mesh>
          {/* Chamfered Concrete Capital */}
          <mesh position={[0, 0.84, 0]}>
            <boxGeometry args={[0.38, 0.16, 0.68]} />
            <meshStandardMaterial color="#E2E8F0" emissive="#1456A6" emissiveIntensity={0.24} roughness={0.42} metalness={0.22} />
            <CadBlueprintEdges color="#FFFFFF" />
          </mesh>
        </group>
      ))}

      {/* Rising Translucent Typhoon Flood Surge Water Inside Vault */}
      <mesh position={[0.06, -0.92 + surgeRise * 0.5, 0.06]}>
        <boxGeometry args={[4.54, surgeRise, 2.74]} />
        <meshStandardMaterial
          color="#38BDF8"
          emissive="#0284C7"
          emissiveIntensity={0.34}
          transparent
          opacity={0.42}
          depthWrite={false}
        />
        <CadBlueprintEdges color="#7DD3FC" />
      </mesh>

      {/* Heavy Reinforced Concrete Floor Base Slab */}
      <mesh position={[0, -1.04, 0]}>
        <boxGeometry args={[4.9, 0.32, 3.1]} />
        <meshStandardMaterial color="#1D4E89" emissive="#0F3E7E" emissiveIntensity={0.34} roughness={0.48} metalness={0.28} />
        <CadBlueprintEdges color="#7DD3FC" />
      </mesh>

      {/* Crimson Upward Archimedes Groundwater Buoyancy Cones Beneath Floor Slab */}
      {[-1.55, -0.52, 0.52, 1.55].map((ux, idx) => (
        <group key={idx} position={[ux, -1.56 + upliftPulse * 0.12, 0.45]}>
          <mesh position={[0, -0.18, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.44, 10]} />
            <meshStandardMaterial color="#D91E36" emissive="#991B1B" emissiveIntensity={0.55} roughness={0.32} metalness={0.25} />
          </mesh>
          <mesh position={[0, 0.12, 0]}>
            <coneGeometry args={[0.17, 0.30, 12]} />
            <meshStandardMaterial color="#EF4444" emissive="#B91C1C" emissiveIntensity={0.62} roughness={0.28} metalness={0.25} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

const VAULT_CALLOUTS_16X9: CadCallout[] = [
  { id: "turf", anchor3D: [-1.4, 1.72, 0.6], lx: 78, ly: 192, label: "SOCCER FIELD BALLAST", sublabel: "SAND + ROOF SLAB WEIGHT", revealFrame: 6 },
  { id: "pillars", anchor3D: [1.85, 0.35, 0.95], lx: 1465, ly: 215, label: "59 × 500 t PILLARS", sublabel: "29,500 t CONCRETE ANCHORS", accent: "brass", revealFrame: 16 },
  { id: "surge", anchor3D: [-1.2, -0.58, 1.2], lx: 78, ly: 645, label: "SURGE BUFFER VOLUME", sublabel: "177 m × 78 m × 18 m TANK", revealFrame: 24 },
  { id: "uplift", anchor3D: [1.55, -1.52, 0.45], lx: 1465, ly: 675, label: "~250,000 t UPLIFT", sublabel: "GROUNDWATER BUOYANCY PUSH", accent: "crimson", revealFrame: 32 },
];

const VAULT_CALLOUTS_9X16: CadCallout[] = [
  { id: "turf", anchor3D: [-1.1, 1.72, 0.5], lx: 48, ly: 410, label: "SOCCER FIELD ROOF", sublabel: "OVERBURDEN WEIGHT", revealFrame: 6 },
  { id: "pillars", anchor3D: [1.55, 0.25, 0.85], lx: 365, ly: 455, label: "59 × 500 t PILLARS", sublabel: "29,500 t BALLAST", accent: "brass", revealFrame: 14 },
  { id: "uplift", anchor3D: [-0.6, -1.52, 0.45], lx: 48, ly: 1125, label: "~250,000 t UPLIFT", sublabel: "BUOYANT WATER TABLE", accent: "crimson", revealFrame: 22 },
];

export const GCansTempleVaultCad3D: React.FC<{
  vertical?: boolean;
  eyebrow?: string;
  title?: string;
  drawingNumber?: string;
}> = ({
  vertical = false,
  eyebrow = "3D STRUCTURAL CUTAWAY",
  title = "G-CANS 59-PILLAR SURGE & BALLAST VAULT",
  drawingNumber = "CAD 25-01 // 177 m × 78 m × 18 m",
}) => {
  const rig = vertical ? VAULT_RIG_9X16 : VAULT_RIG_16X9;
  const gt = useMemo(() => vaultGroupTransform(vertical), [vertical]);
  return (
    <AbsoluteFill>
      <CadModel3D
        eyebrow={eyebrow}
        title={title}
        drawingNumber={drawingNumber}
        cameraFrom={rig.cameraFrom}
        cameraTo={rig.cameraTo}
        target={rig.target}
        fov={rig.fov}
        vertical={vertical}
        showTelemetry={!vertical}
      >
        <GCansTempleVaultMesh vertical={vertical} />
      </CadModel3D>
      <CadCalloutOverlay
        callouts={vertical ? VAULT_CALLOUTS_9X16 : VAULT_CALLOUTS_16X9}
        vertical={vertical}
        cameraRig={rig}
        groupTransform={gt}
      />
    </AbsoluteFill>
  );
};

/**
 * 2. Sculpted 3D Showa Aero-Derivative Gas-Turbine & 3.8 m Mixed-Flow Pump Cutaway (Ch05 / Short2):
 * Horizontal 14,000 hp modified aircraft gas-turbine core driving a bevel reduction gearbox and
 * vertical steel shaft spinning a sculpted 3.8 m bronze-and-steel mixed-flow impeller inside a
 * concrete volute chamber, blasting 50 t/s up a 14 m curved discharge riser.
 */
const PUMP_RIG_16X9: CadCameraRigConfig = {
  cameraFrom: [-0.95, 1.45, 10.6],
  cameraTo: [0.95, 1.25, 10.0],
  target: [0, -0.05, 0],
  fov: 35,
};

const PUMP_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [-0.55, 1.55, 16.4],
  cameraTo: [0.55, 1.35, 15.8],
  target: [0, 0.12, 0],
  fov: 38,
};

const pumpGroupTransform = (vertical: boolean) => (frame: number, durationInFrames: number): CadGroupTransform => {
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  return {
    rotation: [0.16, -0.46 + t * 0.58, 0],
    position: [vertical ? -0.34 : 0, vertical ? 0.15 : -0.2, 0],
    scale: vertical ? 0.62 : 0.9,
  };
};

const GasTurbinePumpMesh: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = pumpGroupTransform(vertical)(frame, durationInFrames);

  const spinAngle = (frame * 0.18) % (Math.PI * 2);
  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  const vaneAngles = useMemo(() => Array.from({ length: 6 }, (_, i) => (i * Math.PI * 2) / 6), []);

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Upper Concrete Pump Hall Floor Deck */}
      <mesh position={[-0.35, 0.84, 0]}>
        <boxGeometry args={[4.4, 0.24, 2.5]} />
        <meshStandardMaterial color="#94A3B8" emissive="#1456A6" emissiveIntensity={0.22} roughness={0.55} metalness={0.2} />
        <CadBlueprintEdges color="#E2E8F0" />
      </mesh>

      {/* Horizontal 14,000 hp Aero-Derivative Gas-Turbine Core Housing */}
      <group position={[-1.25, 1.48, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.48, 0.58, 2.05, 20]} />
          <meshStandardMaterial color="#2563EB" emissive="#1456A6" emissiveIntensity={0.34} roughness={0.36} metalness={0.54} />
          <CadBlueprintEdges color="#FFFFFF" />
        </mesh>
        {/* Air Intake Cowling Bellmouth */}
        <mesh position={[-1.12, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.64, 0.48, 0.34, 20]} />
          <meshStandardMaterial color="#CBD5E1" emissive="#1E3A5F" emissiveIntensity={0.24} roughness={0.3} metalness={0.62} />
          <CadBlueprintEdges color="#FFFFFF" />
        </mesh>
        {/* Hot Combustor Section Accent Ring */}
        <mesh position={[0.25, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.53, 0.53, 0.46, 20]} />
          <meshStandardMaterial color="#D91E36" emissive="#991B1B" emissiveIntensity={0.44} roughness={0.35} metalness={0.48} />
          <CadBlueprintEdges color="#FECACA" />
        </mesh>
      </group>

      {/* Heavy Bevel Reduction Gearbox */}
      <mesh position={[0.32, 1.44, 0]}>
        <boxGeometry args={[0.92, 0.92, 0.98]} />
        <meshStandardMaterial color="#D99B26" emissive="#7C4E08" emissiveIntensity={0.34} roughness={0.36} metalness={0.55} />
        <CadBlueprintEdges color="#FFF8DB" />
      </mesh>

      {/* Vertical Forged Steel Pump Drive Shaft */}
      <mesh position={[0.32, -0.05, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 2.38, 16]} />
        <meshStandardMaterial color="#E2E8F0" emissive="#475569" emissiveIntensity={0.28} roughness={0.26} metalness={0.72} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>

      {/* Spinning 3.8 m Bronze-and-Steel Mixed-Flow Impeller Rotor */}
      <group position={[0.32, -1.12, 0]} rotation={[0, spinAngle, 0]}>
        <mesh>
          <cylinderGeometry args={[0.38, 0.62, 0.64, 18]} />
          <meshStandardMaterial color="#F5C84B" emissive="#9A6700" emissiveIntensity={0.42} roughness={0.28} metalness={0.68} />
          <CadBlueprintEdges color="#FFF8DB" />
        </mesh>
        {vaneAngles.map((ang, idx) => (
          <mesh key={idx} position={[Math.cos(ang) * 0.66, 0, Math.sin(ang) * 0.66]} rotation={[0.32, -ang, 0.28]}>
            <boxGeometry args={[0.56, 0.52, 0.1]} />
            <meshStandardMaterial color="#E5A93B" emissive="#7C4E08" emissiveIntensity={0.36} roughness={0.28} metalness={0.66} />
            <CadBlueprintEdges color="#FFF3C4" />
          </mesh>
        ))}
      </group>

      {/* Cutaway Translucent Concrete Suction Bell & Volute Casing */}
      <mesh position={[0.32, -1.12, 0]}>
        <cylinderGeometry args={[1.18, 1.38, 1.24, 22, 1, true]} />
        <meshStandardMaterial
          color="#38BDF8"
          emissive="#0284C7"
          emissiveIntensity={0.32}
          transparent
          opacity={0.36}
          depthWrite={false}
        />
        <CadBlueprintEdges color="#7DD3FC" />
      </mesh>

      {/* 14 m Pressurized Steel Discharge Riser Pipe Heading Up to Edo River Sluiceway */}
      <mesh position={[1.76, -0.18, 0]}>
        <cylinderGeometry args={[0.42, 0.48, 2.28, 18]} />
        <meshStandardMaterial color="#38BDF8" emissive="#1A67B8" emissiveIntensity={0.38} roughness={0.32} metalness={0.44} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>
      {/* Horizontal Discharge Bend into Edo River */}
      <mesh position={[2.22, 0.92, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.42, 0.42, 1.05, 18]} />
        <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.4} roughness={0.32} metalness={0.44} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>
    </group>
  );
};

const PUMP_CALLOUTS_16X9: CadCallout[] = [
  { id: "turbine", anchor3D: [-1.25, 1.65, 0.45], lx: 78, ly: 192, label: "14,000 hp JET CORE", sublabel: "OFF-GRID AIRCRAFT GAS TURBINE", accent: "crimson", revealFrame: 6 },
  { id: "gearbox", anchor3D: [0.32, 1.65, 0.5], lx: 1465, ly: 205, label: "REDUCTION GEARBOX", sublabel: "STEPS JET RPM TO PUMP TORQUE", accent: "brass", revealFrame: 16 },
  { id: "impeller", anchor3D: [0.05, -1.12, 0.85], lx: 78, ly: 660, label: "3.8 m MIXED-FLOW ROTOR", sublabel: "50 t/s PER UNIT · ZERO CAVITATION", accent: "brass", revealFrame: 24 },
  { id: "riser", anchor3D: [1.85, 0.55, 0.35], lx: 1465, ly: 665, label: "14 m DISCHARGE RISER", sublabel: "4 PUMPS = 200 t/s TO EDO RIVER", revealFrame: 32 },
];

const PUMP_CALLOUTS_9X16: CadCallout[] = [
  { id: "turbine", anchor3D: [-1.15, 1.62, 0.4], lx: 48, ly: 410, label: "14,000 hp JET CORE", sublabel: "OFF-GRID GAS TURBINE", accent: "crimson", revealFrame: 6 },
  { id: "riser", anchor3D: [1.75, 0.65, 0.3], lx: 365, ly: 455, label: "14 m LIFT RISER", sublabel: "200 t/s TOTAL FLOW", accent: "brass", revealFrame: 14 },
  { id: "impeller", anchor3D: [0.15, -1.12, 0.75], lx: 48, ly: 1125, label: "3.8 m IMPELLER", sublabel: "MIXED-FLOW BRONZE ROTOR", accent: "brass", revealFrame: 22 },
];

export const GasTurbinePumpCad3D: React.FC<{
  vertical?: boolean;
  eyebrow?: string;
  title?: string;
  drawingNumber?: string;
}> = ({
  vertical = false,
  eyebrow = "3D PROPULSION-PUMP CUTAWAY",
  title = "SHOWA 14,000 hp GAS-TURBINE DRAINAGE PUMP",
  drawingNumber = "CAD 25-02 // EBARA VLZGT 50 m³/s",
}) => {
  const rig = vertical ? PUMP_RIG_9X16 : PUMP_RIG_16X9;
  const gt = useMemo(() => pumpGroupTransform(vertical), [vertical]);
  return (
    <AbsoluteFill>
      <CadModel3D
        eyebrow={eyebrow}
        title={title}
        drawingNumber={drawingNumber}
        cameraFrom={rig.cameraFrom}
        cameraTo={rig.cameraTo}
        target={rig.target}
        fov={rig.fov}
        vertical={vertical}
        showTelemetry={!vertical}
      >
        <GasTurbinePumpMesh vertical={vertical} />
      </CadModel3D>
      <CadCalloutOverlay
        callouts={vertical ? PUMP_CALLOUTS_9X16 : PUMP_CALLOUTS_16X9}
        vertical={vertical}
        cameraRig={rig}
        groupTransform={gt}
      />
    </AbsoluteFill>
  );
};
