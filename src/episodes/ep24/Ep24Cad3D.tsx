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
 * 1. Sculpted 3D Vertical 3D NAND Charge-Trap Pillar Cutaway (Ch02 / Ch04 / Short1):
 * Vertical polysilicon channel rod surrounded by concentric 5 nm SiO2 tunnel-glass sleeve and
 * silicon nitride charge-trap cylinder, piercing 9 alternating tungsten word-line gate tiers,
 * topped by a copper bit-line bus on a crystalline silicon substrate. Animated gold electron
 * clusters physically cross the barrier during the 20 V program pulse.
 * Uses v12.4 live 3D-tracked `anchor3D` projection (`CadCalloutOverlay` + `cameraRig` + `groupTransform`)
 * and `--gl=swangle` safe single-pass materials (`dpr={1}`).
 */
const PILLAR_RIG_16X9: CadCameraRigConfig = {
  cameraFrom: [-0.95, 1.35, 10.6],
  cameraTo: [0.9, 1.15, 10.1],
  target: [0, -0.05, 0],
  fov: 35,
};

const PILLAR_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [-0.55, 1.45, 16.2],
  cameraTo: [0.55, 1.25, 15.6],
  target: [0, 0.15, 0],
  fov: 38,
};

const pillarGroupTransform = (vertical: boolean) => (frame: number, durationInFrames: number): CadGroupTransform => {
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  return {
    rotation: [0.16, -0.58 + t * 0.72, 0],
    position: [0, vertical ? 0.25 : -0.15, 0],
    scale: vertical ? 0.72 : 0.92,
  };
};

const NandCellStackMesh: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = pillarGroupTransform(vertical)(frame, durationInFrames);

  const tunnelP = interpolate(frame, [8, Math.min(72, Math.max(24, durationInFrames - 14))], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const { gateY, electronSeeds } = useMemo(() => {
    const ys = Array.from({ length: 8 }, (_, idx) => -1.32 + idx * 0.42);
    const seeds: Array<{ y: number; angle: number }> = [];
    for (let i = 0; i < 8; i++) {
      for (let k = 0; k < 3; k++) {
        seeds.push({ y: ys[i], angle: -0.9 + k * 0.9 + (i % 2) * 0.25 });
      }
    }
    return { gateY: ys, electronSeeds: seeds };
  }, []);

  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Top Copper Bit-Line Bus Bar */}
      <mesh position={[0, 2.08, 0]}>
        <boxGeometry args={[3.2, 0.24, 0.56]} />
        <meshStandardMaterial color="#D99B26" emissive="#7C4E08" emissiveIntensity={0.34} roughness={0.35} metalness={0.55} />
        <CadBlueprintEdges color="#FFF3C4" />
      </mesh>
      {/* Bit-Line Contact Via Plug */}
      <mesh position={[0, 1.82, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.34, 14]} />
        <meshStandardMaterial color="#E5A93B" emissive="#6D4408" emissiveIntensity={0.3} roughness={0.4} metalness={0.5} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>

      {/* 8 Alternating Tungsten Word-Line Control-Gate Plates (Cutaway C-Shaped Back Half) */}
      {gateY.map((y, idx) => {
        const isHot = idx === 4 || idx === 5;
        return (
          <group key={idx} position={[0, y, 0]}>
            {/* Back-left and back-right cutaway metal word-line wings */}
            <mesh position={[-1.18, 0, -0.18]}>
              <boxGeometry args={[1.38, 0.22, 1.92]} />
              <meshStandardMaterial
                color={isHot ? "#F5C84B" : "#C5D2E4"}
                emissive={isHot ? "#9A6700" : "#1A67B8"}
                emissiveIntensity={isHot ? 0.42 : 0.2}
                roughness={0.38}
                metalness={0.48}
              />
              <CadBlueprintEdges color={isHot ? "#FFF8DB" : "#FFFFFF"} />
            </mesh>
            <mesh position={[1.18, 0, -0.18]}>
              <boxGeometry args={[1.38, 0.22, 1.92]} />
              <meshStandardMaterial
                color={isHot ? "#F5C84B" : "#C5D2E4"}
                emissive={isHot ? "#9A6700" : "#1A67B8"}
                emissiveIntensity={isHot ? 0.42 : 0.2}
                roughness={0.38}
                metalness={0.48}
              />
              <CadBlueprintEdges color={isHot ? "#FFF8DB" : "#FFFFFF"} />
            </mesh>
            {/* Connecting rear bridge behind cylinder so front cutaway stays exposed */}
            <mesh position={[0, 0, -0.88]}>
              <boxGeometry args={[1.02, 0.22, 0.52]} />
              <meshStandardMaterial
                color={isHot ? "#E5A93B" : "#A8BCD6"}
                emissive={isHot ? "#7C4E08" : "#1456A6"}
                emissiveIntensity={0.28}
                roughness={0.42}
                metalness={0.44}
              />
            </mesh>
          </group>
        );
      })}

      {/* Outer Translucent Silicon Nitride Charge-Trap Cylinder Sleeve */}
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.74, 0.74, 3.36, 20]} />
        <meshStandardMaterial
          color="#38BDF8"
          emissive="#1A67B8"
          emissiveIntensity={0.3}
          transparent
          opacity={0.34}
          depthWrite={false}
        />
        <CadBlueprintEdges color="#7DD3FC" />
      </mesh>

      {/* Inner 5 nm SiO2 Tunnel Glass Barrier Cylinder */}
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.52, 0.52, 3.38, 18]} />
        <meshStandardMaterial
          color="#F5C84B"
          emissive="#9A6700"
          emissiveIntensity={0.28}
          transparent
          opacity={0.44}
          depthWrite={false}
        />
        <CadBlueprintEdges color="#FFF3C4" />
      </mesh>

      {/* Central Vertical Polysilicon Channel Core */}
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.32, 0.32, 3.44, 16]} />
        <meshStandardMaterial color="#1456A6" emissive="#0F3E7E" emissiveIntensity={0.36} roughness={0.42} metalness={0.35} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>

      {/* Animated Gold Tungsten Electron Spheres Tunneling Radially Across 5 nm Glass into Nitride Trap */}
      {electronSeeds.map((e, idx) => {
        const radius = 0.36 + tunnelP * 0.28;
        const ex = Math.sin(e.angle) * radius;
        const ez = Math.cos(e.angle) * radius;
        return (
          <mesh key={idx} position={[ex, e.y, ez]}>
            <sphereGeometry args={[0.075, 10, 10]} />
            <meshStandardMaterial color="#F5C84B" emissive="#D99B26" emissiveIntensity={0.62} roughness={0.22} metalness={0.6} />
          </mesh>
        );
      })}

      {/* Crystalline Silicon Substrate Common Erase Well Base */}
      <mesh position={[0, -1.78, 0]}>
        <boxGeometry args={[4.1, 0.44, 2.8]} />
        <meshStandardMaterial color="#1D4E89" emissive="#0F3E7E" emissiveIntensity={0.32} roughness={0.48} metalness={0.32} />
        <CadBlueprintEdges color="#7DD3FC" />
      </mesh>
    </group>
  );
};

const PILLAR_CALLOUTS_16X9: CadCallout[] = [
  { id: "bitline", anchor3D: [-1.1, 2.08, 0.2], lx: 78, ly: 195, label: "COPPER BIT LINE", sublabel: "READS CHANNEL CURRENT", revealFrame: 6 },
  { id: "wordlines", anchor3D: [1.55, 0.72, 0.55], lx: 1470, ly: 225, label: "232 WORD-LINE TIERS", sublabel: "20 V TUNGSTEN CONTROL GATES", accent: "brass", revealFrame: 30 },
  { id: "tunnel", anchor3D: [-0.52, -0.05, 0.52], lx: 78, ly: 645, label: "5 nm TUNNEL GLASS", sublabel: "3.1 eV SiO2 QUANTUM BARRIER", accent: "crimson", revealFrame: 54 },
  { id: "substrate", anchor3D: [1.6, -1.78, 0.9], lx: 1470, ly: 685, label: "SILICON ERASE WELL", sublabel: "SHARED 8 MB BLOCK SUBSTRATE", revealFrame: 78 },
];

const PILLAR_CALLOUTS_9X16: CadCallout[] = [
  { id: "bitline", anchor3D: [-0.8, 2.08, 0.2], lx: 56, ly: 425, label: "COPPER BIT LINE", sublabel: "CHANNEL READ BUS", revealFrame: 6 },
  { id: "wordlines", anchor3D: [1.35, 0.72, 0.45], lx: 455, ly: 455, label: "TUNGSTEN GATES", sublabel: "20 V WRITE PULSE", accent: "brass", revealFrame: 18 },
  { id: "tunnel", anchor3D: [-0.52, -0.25, 0.52], lx: 56, ly: 1190, label: "5 nm GLASS WALL", sublabel: "ELECTRON WAVE TUNNEL", accent: "crimson", revealFrame: 30 },
];

export const NandCellStackCad3D: React.FC<{
  vertical?: boolean;
  eyebrow?: string;
  title?: string;
  drawingNumber?: string;
}> = ({
  vertical = false,
  eyebrow = "3D SEMICONDUCTOR CUTAWAY",
  title = "VERTICAL 3D NAND CHARGE-TRAP PILLAR",
  drawingNumber = "CAD 24-01 // 232-LAYER STACK",
}) => {
  const rig = vertical ? PILLAR_RIG_9X16 : PILLAR_RIG_16X9;
  const gt = useMemo(() => pillarGroupTransform(vertical), [vertical]);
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
        <NandCellStackMesh vertical={vertical} />
      </CadModel3D>
      <CadCalloutOverlay
        callouts={vertical ? PILLAR_CALLOUTS_9X16 : PILLAR_CALLOUTS_16X9}
        vertical={vertical}
        cameraRig={rig}
        groupTransform={gt}
      />
    </AbsoluteFill>
  );
};

/**
 * 2. Sculpted 3D Smartphone UFS Stacked Multi-Die Flash Package + Controller (Ch06 / Short2):
 * Peeled-open matte epoxy housing showing 8 staggered 30-micrometer NAND dies wire-bonded in gold
 * beside the dedicated flash controller IC sitting on a copper BGA substrate.
 */
const PACKAGE_RIG_16X9: CadCameraRigConfig = {
  cameraFrom: [-0.95, 1.75, 10.6],
  cameraTo: [0.95, 1.5, 10.1],
  target: [0, -0.1, 0],
  fov: 35,
};

const PACKAGE_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [-0.55, 1.75, 16.4],
  cameraTo: [0.55, 1.5, 15.8],
  target: [0, 0.12, 0],
  fov: 38,
};

const packageGroupTransform = (vertical: boolean) => (frame: number, durationInFrames: number): CadGroupTransform => {
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  return {
    rotation: [0.22, -0.52 + t * 0.64, 0],
    position: [0, vertical ? 0.18 : -0.25, 0],
    scale: vertical ? 0.68 : 0.9,
  };
};

const SiliconWaferDieMesh: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = packageGroupTransform(vertical)(frame, durationInFrames);

  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.18);
  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  const dieLayers = useMemo(() => Array.from({ length: 8 }, (_, idx) => idx), []);
  const bgaCols = [-1.95, -1.3, -0.65, 0, 0.65, 1.3, 1.95];

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* BGA Copper/Fiberglass Substrate Carrier Board */}
      <mesh position={[0, -0.82, 0]}>
        <boxGeometry args={[4.6, 0.24, 3.2]} />
        <meshStandardMaterial color="#0F3E7E" emissive="#0A2854" emissiveIntensity={0.35} roughness={0.45} metalness={0.3} />
        <CadBlueprintEdges color="#7DD3FC" />
      </mesh>

      {/* Gold BGA Solder Balls Underside Array */}
      {bgaCols.map((bx, i) =>
        [-1.1, 0, 1.1].map((bz, j) => (
          <mesh key={`${i}-${j}`} position={[bx, -1.04, bz]}>
            <sphereGeometry args={[0.12, 10, 10]} />
            <meshStandardMaterial color="#D99B26" emissive="#7C4E08" emissiveIntensity={0.35} roughness={0.28} metalness={0.68} />
          </mesh>
        )),
      )}

      {/* 8 Staggered 30-Micrometer 3D NAND Silicon Dies (Offset Terrace Stack for Wire Bonding) */}
      {dieLayers.map((idx) => {
        const dy = -0.58 + idx * 0.18;
        const dx = -0.78 + idx * 0.08;
        return (
          <group key={idx} position={[dx, dy, 0]}>
            <mesh>
              <boxGeometry args={[2.18, 0.13, 2.38]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? "#CBD8E8" : "#9BB6D4"}
                emissive="#1456A6"
                emissiveIntensity={0.22}
                roughness={0.34}
                metalness={0.55}
              />
              <CadBlueprintEdges color={idx === 7 ? "#FFF3C4" : "#FFFFFF"} />
            </mesh>
            {/* Gold Bond Wire Connector descending to substrate pad */}
            <mesh position={[-1.18, -0.14 - idx * 0.08, (idx - 3.5) * 0.24]} rotation={[0, 0, 0.42]}>
              <cylinderGeometry args={[0.025, 0.025, 0.42 + idx * 0.16, 8]} />
              <meshStandardMaterial color="#F5C84B" emissive="#B8860B" emissiveIntensity={0.5} roughness={0.22} metalness={0.75} />
            </mesh>
          </group>
        );
      })}

      {/* Dedicated Flash Controller Processor Die (Wear Leveling + LDPC ECC Referee) */}
      <mesh position={[1.45, -0.46, 0]}>
        <boxGeometry args={[1.18, 0.44, 1.56]} />
        <meshStandardMaterial
          color="#D99B26"
          emissive="#9A6700"
          emissiveIntensity={0.34 + pulse * 0.16}
          roughness={0.34}
          metalness={0.52}
        />
        <CadBlueprintEdges color="#FFF8DB" />
      </mesh>

      {/* High-Speed Copper Bus Bridges Linking Controller to 8-Die NAND Stack */}
      {[-0.45, 0, 0.45].map((bz, idx) => (
        <mesh key={idx} position={[0.68, -0.64, bz]}>
          <boxGeometry args={[0.52, 0.06, 0.12]} />
          <meshStandardMaterial color="#F5C84B" emissive="#B8860B" emissiveIntensity={0.48} roughness={0.25} metalness={0.7} />
        </mesh>
      ))}

      {/* Translucent Cutaway Epoxy Mold Cap Outline */}
      <mesh position={[0, 0.14, 0]}>
        <boxGeometry args={[4.52, 1.68, 3.12]} />
        <meshStandardMaterial
          color="#0A1F3A"
          emissive="#1456A6"
          emissiveIntensity={0.18}
          transparent
          opacity={0.18}
          depthWrite={false}
        />
        <CadBlueprintEdges color="rgba(248,250,253,0.72)" />
      </mesh>
    </group>
  );
};

const PACKAGE_CALLOUTS_16X9: CadCallout[] = [
  { id: "dies", anchor3D: [-0.3, 0.72, 0.75], lx: 78, ly: 195, label: "8 STACKED NAND DIES", sublabel: "30 μm ULTRA-THIN SILICON WAFERS", revealFrame: 6 },
  { id: "controller", anchor3D: [1.45, -0.25, 0.65], lx: 1470, ly: 220, label: "FLASH CONTROLLER IC", sublabel: "WEAR LEVELING + LDPC ECC MATH", accent: "brass", revealFrame: 30 },
  { id: "wires", anchor3D: [-1.85, -0.2, 0.45], lx: 78, ly: 660, label: "GOLD BOND WIRES", sublabel: "LINKS EVERY DIE TO SUBSTRATE", accent: "crimson", revealFrame: 54 },
  { id: "bga", anchor3D: [1.3, -1.04, 1.1], lx: 1470, ly: 685, label: "UFS BGA CONTACTS", sublabel: "PHONE LOGIC-BOARD INTERFACE", revealFrame: 78 },
];

const PACKAGE_CALLOUTS_9X16: CadCallout[] = [
  { id: "dies", anchor3D: [-0.3, 0.72, 0.75], lx: 56, ly: 420, label: "8 STACKED DIES", sublabel: "30 μm SILICON LAYERS", revealFrame: 6 },
  { id: "controller", anchor3D: [1.45, -0.25, 0.55], lx: 455, ly: 465, label: "FLASH CONTROLLER", sublabel: "WEAR LEVEL + LDPC", accent: "brass", revealFrame: 26 },
  { id: "bga", anchor3D: [-1.3, -1.04, 1.0], lx: 56, ly: 1090, label: "BGA SUBSTRATE", sublabel: "ZERO MOVING PARTS", accent: "crimson", revealFrame: 46 },
];

export const SiliconWaferDieCad3D: React.FC<{
  vertical?: boolean;
  eyebrow?: string;
  title?: string;
  drawingNumber?: string;
}> = ({
  vertical = false,
  eyebrow = "3D PACKAGE ARCHITECTURE",
  title = "UFS MULTI-DIE STACK & FLASH CONTROLLER",
  drawingNumber = "CAD 24-02 // SILICON PACKAGE",
}) => {
  const rig = vertical ? PACKAGE_RIG_9X16 : PACKAGE_RIG_16X9;
  const gt = useMemo(() => packageGroupTransform(vertical), [vertical]);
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
        <SiliconWaferDieMesh vertical={vertical} />
      </CadModel3D>
      <CadCalloutOverlay
        callouts={vertical ? PACKAGE_CALLOUTS_9X16 : PACKAGE_CALLOUTS_16X9}
        vertical={vertical}
        cameraRig={rig}
        groupTransform={gt}
      />
    </AbsoluteFill>
  );
};
