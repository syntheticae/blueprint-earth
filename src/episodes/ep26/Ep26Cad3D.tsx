import React from "react";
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
 * 1. Sculpted 3D Cutaway of Shuji Nakamura's 1991 Two-Flow MOCVD Reactor (Ch03):
 * Shows the blown quartz chamber tube, heated 1,050°C graphite susceptor pedestal,
 * rotating 2-inch sapphire wafer disk, horizontal metal-organic reactant nozzle (main flow),
 * and orthogonal vertical inert N2/H2 subflow curtain pinning vapors flat onto the wafer.
 * Live 3D-tracked `anchor3D` projection (`CadCalloutOverlay` + `cameraRig` + `groupTransform`),
 * Pass-1 safe vertical `lx <= 445` and `revealFrame <= 28`, `--gl=swangle` safe `dpr={1}`.
 */
const MOCVD_RIG_16X9: CadCameraRigConfig = {
  cameraFrom: [-1.15, 1.55, 10.6],
  cameraTo: [1.05, 1.32, 10.0],
  target: [0, 0.0, 0],
  fov: 35,
};

const MOCVD_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [-0.55, 1.55, 15.8],
  cameraTo: [0.55, 1.40, 15.2],
  target: [0, 0.14, 0],
  fov: 38,
};

const mocvdGroupTransform = (vertical: boolean) => (frame: number, durationInFrames: number): CadGroupTransform => {
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  return {
    rotation: [0.16, -0.44 + t * 0.56, 0],
    position: [vertical ? -0.34 : 0, vertical ? 0.18 : -0.14, 0],
    scale: vertical ? 0.62 : 0.92,
  };
};

const TwoFlowMocvdMesh: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = mocvdGroupTransform(vertical)(frame, durationInFrames);

  const waferSpin = frame * 0.08;
  const flowShift = (frame * 0.06) % 1;
  const heatGlow = 0.55 + 0.25 * Math.sin(frame * 0.18);

  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Quartz Reactor Chamber Floor & Rear Cutaway Cradle */}
      <mesh position={[0, -1.16, 0]}>
        <boxGeometry args={[5.4, 0.22, 2.7]} />
        <meshStandardMaterial color="#334155" emissive="#0F3E7E" emissiveIntensity={0.28} roughness={0.48} metalness={0.55} />
        <CadBlueprintEdges color="#7DD3FC" />
      </mesh>
      <mesh position={[0, 0.12, -1.26]}>
        <boxGeometry args={[5.32, 2.38, 0.14]} />
        <meshStandardMaterial color="#93C5FD" emissive="#1D4ED8" emissiveIntensity={0.18} transparent opacity={0.28} depthWrite={false} />
        <CadBlueprintEdges color="#BAE6FD" />
      </mesh>
      {/* Cylindrical Quartz Containment End Flanges */}
      {[-2.62, 2.62].map((fx, idx) => (
        <mesh key={idx} position={[fx, 0.12, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[1.22, 1.22, 0.24, 24]} />
          <meshStandardMaterial color="#CBD5E1" emissive="#1E3A5F" emissiveIntensity={0.22} roughness={0.34} metalness={0.65} />
          <CadBlueprintEdges color="#FFFFFF" />
        </mesh>
      ))}

      {/* Glowing 1,050°C Carbon/Graphite Susceptor Heater Pedestal */}
      <mesh position={[0.1, -0.58, 0]}>
        <cylinderGeometry args={[1.05, 1.18, 0.72, 28]} />
        <meshStandardMaterial color="#7C2D12" emissive="#EA580C" emissiveIntensity={heatGlow} roughness={0.44} metalness={0.32} />
        <CadBlueprintEdges color="#FDBA74" />
      </mesh>
      {/* Radiant Tungsten Heater Ring Underneath Susceptor */}
      <mesh position={[0.1, -0.96, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.92, 0.08, 10, 28]} />
        <meshStandardMaterial color="#F59E0B" emissive="#F97316" emissiveIntensity={0.85} roughness={0.28} metalness={0.2} />
      </mesh>

      {/* Spinning 2-Inch Sapphire Substrate Wafer + Mirror GaN Film */}
      <group position={[0.1, -0.15, 0]} rotation={[0, waferSpin, 0]}>
        <mesh>
          <cylinderGeometry args={[0.88, 0.88, 0.12, 32]} />
          <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.42} roughness={0.18} metalness={0.48} />
          <CadBlueprintEdges color="#E0F2FE" />
        </mesh>
        {/* Wafer index flat marker strip */}
        <mesh position={[0.45, 0.07, 0]}>
          <boxGeometry args={[0.52, 0.03, 0.10]} />
          <meshStandardMaterial color="#F5C84B" emissive="#D97706" emissiveIntensity={0.45} />
        </mesh>
      </group>

      {/* MAIN FLOW: Horizontal Metal-Organic Reactant Nozzle (TMG + NH3) */}
      <group position={[-1.78, 0.18, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.20, 0.24, 1.45, 18]} />
          <meshStandardMaterial color="#E2E8F0" emissive="#1A67B8" emissiveIntensity={0.22} roughness={0.32} metalness={0.62} />
          <CadBlueprintEdges color="#FFFFFF" />
        </mesh>
        {/* Animated horizontal vapor pulses */}
        {[0, 1, 2].map((i) => {
          const px = 0.88 + ((flowShift + i / 3) % 1) * 1.45;
          return (
            <mesh key={i} position={[px, -0.06, 0]} rotation={[0, 0, -Math.PI / 2]}>
              <coneGeometry args={[0.12, 0.34, 10]} />
              <meshStandardMaterial color="#F5C84B" emissive="#D97706" emissiveIntensity={0.62} roughness={0.25} />
            </mesh>
          );
        })}
      </group>

      {/* SUBFLOW: Orthogonal Vertical Inert N2/H2 Curtain Nozzle Pushing Vapors Downward */}
      <group position={[0.1, 1.38, 0]}>
        <mesh>
          <cylinderGeometry args={[0.26, 0.32, 0.96, 20]} />
          <meshStandardMaterial color="#38BDF8" emissive="#0369A1" emissiveIntensity={0.35} roughness={0.3} metalness={0.55} />
          <CadBlueprintEdges color="#FFFFFF" />
        </mesh>
        {/* Animated vertical subflow push cones */}
        {[-0.36, 0, 0.36].map((dx, i) => {
          const py = -0.62 - ((flowShift + i * 0.28) % 1) * 0.72;
          return (
            <mesh key={i} position={[dx, py, 0]} rotation={[Math.PI, 0, 0]}>
              <coneGeometry args={[0.11, 0.30, 10]} />
              <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.70} roughness={0.22} />
            </mesh>
          );
        })}
      </group>

      {/* Right Exhaust Gas Manifold Flue */}
      <mesh position={[1.95, 0.14, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.28, 0.22, 1.15, 18]} />
        <meshStandardMaterial color="#94A3B8" emissive="#1E3A5F" emissiveIntensity={0.2} roughness={0.42} metalness={0.55} />
        <CadBlueprintEdges color="#E2E8F0" />
      </mesh>
    </group>
  );
};

const MOCVD_CALLOUTS_16X9: CadCallout[] = [
  { id: "subflow", anchor3D: [0.1, 1.48, 0.2], lx: 1180, ly: 205, label: "VERTICAL N2/H2 SUBFLOW", sublabel: "PINS VAPORS FLAT ONTO WAFER", revealFrame: 4, accent: "brass" },
  { id: "mainflow", anchor3D: [-1.75, 0.2, 0.2], lx: 120, ly: 240, label: "HORIZONTAL MAIN FLOW", sublabel: "TMG + NH3 REACTANT STREAM", revealFrame: 10, accent: "brass" },
  { id: "wafer", anchor3D: [0.1, -0.14, 0.8], lx: 1200, ly: 590, label: "2-INCH SAPPHIRE + 20 nm GaN", sublabel: "510°C BUFFER -> 1,050°C GROWTH", revealFrame: 16, accent: "brass" },
  { id: "heater", anchor3D: [0.1, -0.68, 0.85], lx: 120, ly: 760, label: "1,050°C SUSCEPTOR CORE", sublabel: "HAND-BLOWN QUARTZ CHAMBER", revealFrame: 22, accent: "crimson" },
];

const MOCVD_CALLOUTS_9X16: CadCallout[] = [
  { id: "subflow_v", anchor3D: [0.1, 1.48, 0.2], lx: 430, ly: 430, label: "VERTICAL N2 SUBFLOW", sublabel: "PINS GAS ONTO WAFER", revealFrame: 4, accent: "brass" },
  { id: "mainflow_v", anchor3D: [-1.65, 0.2, 0.2], lx: 56, ly: 660, label: "MAIN VAPOR JET", sublabel: "TMG + NH3 MIX", revealFrame: 10, accent: "brass" },
  { id: "heater_v", anchor3D: [0.1, -0.65, 0.85], lx: 420, ly: 1180, label: "1,050°C CORE", sublabel: "510°C GaN BUFFER", revealFrame: 16, accent: "crimson" },
];

export const TwoFlowMocvdReactorCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const rig = vertical ? MOCVD_RIG_9X16 : MOCVD_RIG_16X9;
  const gFn = mocvdGroupTransform(vertical);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <CadModel3D
        cameraFrom={rig.cameraFrom}
        cameraTo={rig.cameraTo}
        target={rig.target}
        fov={rig.fov}
        eyebrow="NAKAMURA 1991 · HOMEMADE QUARTZ REACTOR"
        title="TWO-FLOW MOCVD CHAMBER"
        drawingNumber="BPE-26-CAD1"
        showTelemetry
        vertical={vertical}
      >
        <TwoFlowMocvdMesh vertical={vertical} />
      </CadModel3D>
      <CadCalloutOverlay
        callouts={vertical ? MOCVD_CALLOUTS_9X16 : MOCVD_CALLOUTS_16X9}
        vertical={vertical}
        cameraRig={rig}
        groupTransform={gFn}
      />
    </AbsoluteFill>
  );
};

/**
 * 2. Sculpted 3D Cutaway of a Modern White-Phosphor Blue LED Die Package (Ch05 / Short2):
 * Layered cutaway showing aluminum heatsink slug, ceramic reflector cup, transparent sapphire
 * base, n-GaN, glowing 3 nm InGaN blue quantum well band, p-GaN mesa, gold wire bonds,
 * and translucent yellow YAG:Ce phosphor conversion dome.
 */
const LED_DIE_RIG_16X9: CadCameraRigConfig = {
  cameraFrom: [1.25, 1.85, 9.8],
  cameraTo: [-0.95, 1.65, 9.4],
  target: [0, 0.05, 0],
  fov: 35,
};

const LED_DIE_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [0.60, 1.80, 14.8],
  cameraTo: [-0.55, 1.62, 14.2],
  target: [0, 0.16, 0],
  fov: 38,
};

const ledDieGroupTransform = (vertical: boolean) => (frame: number, durationInFrames: number): CadGroupTransform => {
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  return {
    rotation: [0.14, 0.42 - t * 0.56, 0],
    position: [vertical ? -0.32 : 0, vertical ? 0.12 : -0.18, 0],
    scale: vertical ? 0.64 : 0.94,
  };
};

const BlueLedDieMesh: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = ledDieGroupTransform(vertical)(frame, durationInFrames);

  const glowPulse = 0.72 + 0.28 * Math.sin(frame * 0.2);
  const domeLift = interpolate(frame, [6, Math.min(48, Math.max(20, durationInFrames - 12))], [0.0, 0.34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Brushed Aluminum Heatsink Slug & Thermal Base */}
      <mesh position={[0, -1.18, 0]}>
        <cylinderGeometry args={[2.25, 2.38, 0.42, 32]} />
        <meshStandardMaterial color="#CBD5E1" emissive="#1E3A5F" emissiveIntensity={0.22} roughness={0.34} metalness={0.72} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>
      {/* Ceramic Reflector Housing Ring (Cutaway Back Arc) */}
      <mesh position={[0, -0.58, 0]}>
        <cylinderGeometry args={[2.02, 2.16, 0.78, 32, 1, false, Math.PI * 0.18, Math.PI * 1.48]} />
        <meshStandardMaterial color="#E2E8F0" emissive="#1456A6" emissiveIntensity={0.18} roughness={0.44} metalness={0.22} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>
      {/* Copper Thermal Submount Pad */}
      <mesh position={[0, -0.84, 0]}>
        <boxGeometry args={[2.4, 0.18, 2.4]} />
        <meshStandardMaterial color="#D97706" emissive="#92400E" emissiveIntensity={0.34} roughness={0.32} metalness={0.68} />
        <CadBlueprintEdges color="#FDE68A" />
      </mesh>

      {/* Epitaxial Chip Stack: Sapphire -> n-GaN -> 3 nm InGaN Quantum Well -> p-GaN */}
      <mesh position={[0, -0.58, 0]}>
        <boxGeometry args={[1.76, 0.28, 1.76]} />
        <meshStandardMaterial color="#93C5FD" emissive="#1D4ED8" emissiveIntensity={0.32} roughness={0.2} metalness={0.35} />
        <CadBlueprintEdges color="#E0F2FE" />
      </mesh>
      <mesh position={[0, -0.32, 0]}>
        <boxGeometry args={[1.64, 0.20, 1.64]} />
        <meshStandardMaterial color="#1D4ED8" emissive="#1E40AF" emissiveIntensity={0.35} roughness={0.35} metalness={0.3} />
        <CadBlueprintEdges color="#93C5FD" />
      </mesh>
      {/* Glowing 3 nm InGaN Active Quantum Well Band (450 nm Blue Core) */}
      <mesh position={[0, -0.14, 0]}>
        <boxGeometry args={[1.66, 0.14, 1.66]} />
        <meshStandardMaterial color="#38BDF8" emissive="#0EA5E9" emissiveIntensity={glowPulse} roughness={0.14} metalness={0.2} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>
      {/* p-Type Annealed GaN Top Mesa */}
      <mesh position={[0, 0.04, 0]}>
        <boxGeometry args={[1.52, 0.18, 1.52]} />
        <meshStandardMaterial color="#D91E36" emissive="#991B1B" emissiveIntensity={0.42} roughness={0.38} metalness={0.28} />
        <CadBlueprintEdges color="#FCA5A5" />
      </mesh>

      {/* Gold Wire Bond Leads */}
      {[-0.85, 0.85].map((gx, i) => (
        <mesh key={i} position={[gx, 0.16, 0.25]} rotation={[0, 0, i === 0 ? 0.55 : -0.55]}>
          <cylinderGeometry args={[0.045, 0.045, 1.05, 10]} />
          <meshStandardMaterial color="#F5C84B" emissive="#B45309" emissiveIntensity={0.48} roughness={0.2} metalness={0.85} />
        </mesh>
      ))}

      {/* Translucent Exploded YAG:Ce Yellow Phosphor Silicone Dome */}
      <mesh position={[0, 0.48 + domeLift, 0]}>
        <sphereGeometry args={[1.82, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.48]} />
        <meshStandardMaterial
          color="#F5C84B"
          emissive="#D97706"
          emissiveIntensity={0.42}
          transparent
          opacity={0.46}
          depthWrite={false}
        />
        <CadBlueprintEdges color="#FEF08A" />
      </mesh>
    </group>
  );
};

const LED_DIE_CALLOUTS_16X9: CadCallout[] = [
  { id: "phosphor_dome", anchor3D: [0.0, 1.85, 0.4], lx: 1180, ly: 205, label: "YAG:Ce PHOSPHOR DOME", sublabel: "BLUE + YELLOW -> WHITE LIGHT", revealFrame: 4, accent: "brass" },
  { id: "p_gan", anchor3D: [-0.65, 0.08, 0.65], lx: 120, ly: 240, label: "p-GaN ANNEALED LAYER", sublabel: "N2 BAKE FREED Mg HOLES", revealFrame: 10, accent: "crimson" },
  { id: "ingan_well", anchor3D: [0.72, -0.14, 0.72], lx: 1180, ly: 570, label: "3 nm InGaN QUANTUM WELL", sublabel: "2.75 eV -> 450 nm ROYAL BLUE", revealFrame: 16, accent: "brass" },
  { id: "sapphire_sub", anchor3D: [-0.72, -0.58, 0.72], lx: 120, ly: 740, label: "SAPPHIRE + HEATSINK SLUG", sublabel: "10 W MATCHES 100 W BULB", revealFrame: 22, accent: "brass" },
];

const LED_DIE_CALLOUTS_9X16: CadCallout[] = [
  { id: "phosphor_v", anchor3D: [0.0, 1.80, 0.4], lx: 430, ly: 420, label: "YAG:Ce PHOSPHOR", sublabel: "DOWN-CONVERTS TO WHITE", revealFrame: 4, accent: "brass" },
  { id: "ingan_v", anchor3D: [0.68, -0.14, 0.68], lx: 56, ly: 740, label: "3 nm InGaN WELL", sublabel: "450 nm BLUE PHOTONS", revealFrame: 10, accent: "brass" },
  { id: "p_gan_v", anchor3D: [-0.60, 0.06, 0.60], lx: 425, ly: 1180, label: "p-GaN + GOLD BOND", sublabel: "160 lm/W EFFICIENCY", revealFrame: 16, accent: "crimson" },
];

export const BlueLedDiePackageCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const rig = vertical ? LED_DIE_RIG_9X16 : LED_DIE_RIG_16X9;
  const gFn = ledDieGroupTransform(vertical);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <CadModel3D
        cameraFrom={rig.cameraFrom}
        cameraTo={rig.cameraTo}
        target={rig.target}
        fov={rig.fov}
        eyebrow="COMPLETE SOLID-STATE WHITE LED ARCHITECTURE"
        title="450 nm BLUE DIE + PHOSPHOR DOME"
        drawingNumber="BPE-26-CAD2"
        showTelemetry
        vertical={vertical}
      >
        <BlueLedDieMesh vertical={vertical} />
      </CadModel3D>
      <CadCalloutOverlay
        callouts={vertical ? LED_DIE_CALLOUTS_9X16 : LED_DIE_CALLOUTS_16X9}
        vertical={vertical}
        cameraRig={rig}
        groupTransform={gFn}
      />
    </AbsoluteFill>
  );
};
