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
 * 1. Sculpted 3D Venetian Palazzo Timber Pile & Zatterone Raft Cutaway (Ch02 / Short1):
 * Istrian limestone ashlar plinth, double cross-layered larch zatterone planks, 25 tapered alder
 * piles packed into semi-translucent anoxic Holocene silt above the overconsolidated Caranto clay slab.
 * Uses v12.4 live 3D-tracked `anchor3D` projection (`CadCalloutOverlay` + `cameraRig` + `groupTransform`)
 * and `--gl=swangle` safe single-pass materials (`dpr={1}`).
 */
const PILE_RIG_16X9: CadCameraRigConfig = {
  cameraFrom: [-0.9, 1.35, 10.6],
  cameraTo: [0.85, 1.15, 10.2],
  target: [0, -0.15, 0],
  fov: 35,
};

const PILE_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [-0.6, 1.45, 16.4],
  cameraTo: [0.55, 1.25, 15.8],
  target: [0, 0.1, 0],
  fov: 38,
};

const pileGroupTransform = (vertical: boolean) => (frame: number, durationInFrames: number): CadGroupTransform => {
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  return {
    rotation: [0.16, -0.56 + t * 0.68, 0],
    position: [0, vertical ? 0.25 : -0.18, 0],
    scale: vertical ? 0.72 : 0.92,
  };
};

const VenicePileRaftMesh: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = pileGroupTransform(vertical)(frame, durationInFrames);

  const { pileCoords, plankX, plankZ, istrianBlocks } = useMemo(() => {
    const piles: Array<{ x: number; z: number; len: number }> = [];
    for (let ix = -2; ix <= 2; ix++) {
      for (let iz = -2; iz <= 2; iz++) {
        const isEdge = Math.abs(ix) === 2 || Math.abs(iz) === 2;
        piles.push({
          x: ix * 0.54,
          z: iz * 0.54,
          len: isEdge ? 2.15 : 2.38,
        });
      }
    }
    const px = [-1.14, -0.57, 0, 0.57, 1.14];
    const pz = [-1.14, -0.57, 0, 0.57, 1.14];
    const blocks: Array<[number, number, number]> = [];
    for (let bx = -1; bx <= 1; bx++) {
      for (let bz = -1; bz <= 1; bz++) {
        blocks.push([bx * 0.96, 1.32, bz * 0.96]);
      }
    }
    return { pileCoords: piles, plankX: px, plankZ: pz, istrianBlocks: blocks };
  }, []);

  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Upper Brick Wall Stub above Istrian Damp-Proof Course */}
      <mesh position={[0, 1.94, 0]}>
        <boxGeometry args={[2.52, 0.62, 2.52]} />
        <meshStandardMaterial color="#9E4A36" emissive="#4A1E14" emissiveIntensity={0.28} roughness={0.62} metalness={0.12} />
        <CadBlueprintEdges color="#F8FAFD" />
      </mesh>

      {/* Non-Porous White Istrian Limestone Waterline Ashlar Course */}
      {istrianBlocks.map((b, idx) => (
        <mesh key={idx} position={b}>
          <boxGeometry args={[0.92, 0.56, 0.92]} />
          <meshStandardMaterial color="#E5E9F0" emissive="#1A67B8" emissiveIntensity={0.16} roughness={0.38} metalness={0.15} />
          <CadBlueprintEdges color="#FFFFFF" />
        </mesh>
      ))}

      {/* Double Cross-Layered Larch Zatterone Plank Raft (2 orthogonal tiers) */}
      {plankZ.map((z, idx) => (
        <mesh key={`top-${idx}`} position={[0, 0.93, z]}>
          <boxGeometry args={[2.92, 0.16, 0.5]} />
          <meshStandardMaterial color="#D99B26" emissive="#7C4E08" emissiveIntensity={0.32} roughness={0.44} metalness={0.22} />
          <CadBlueprintEdges color="#FFF3C4" />
        </mesh>
      ))}
      {plankX.map((x, idx) => (
        <mesh key={`bot-${idx}`} position={[x, 0.75, 0]}>
          <boxGeometry args={[0.5, 0.16, 2.92]} />
          <meshStandardMaterial color="#B87A1E" emissive="#5E3A08" emissiveIntensity={0.3} roughness={0.48} metalness={0.22} />
          <CadBlueprintEdges color="#F5C84B" />
        </mesh>
      ))}

      {/* 25 Tightly Packed Tapered Alder/Oak Timber Piles */}
      {pileCoords.map((p, idx) => (
        <group key={idx} position={[p.x, 0.64 - p.len / 2, p.z]}>
          <mesh>
            <cylinderGeometry args={[0.145, 0.11, p.len, 10]} />
            <meshStandardMaterial color="#8B643E" emissive="#3B2412" emissiveIntensity={0.32} roughness={0.58} metalness={0.14} />
            <CadBlueprintEdges color="#D9B78C" />
          </mesh>
          {/* Tapered driven tip */}
          <mesh position={[0, -p.len / 2 - 0.14, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.11, 0.28, 10]} />
            <meshStandardMaterial color="#6D4D2E" emissive="#2A190C" emissiveIntensity={0.28} roughness={0.62} metalness={0.2} />
          </mesh>
        </group>
      ))}

      {/* Semi-Translucent Anoxic Lagoon Silt Cutaway Jacket */}
      <mesh position={[0, -0.52, 0]}>
        <boxGeometry args={[3.55, 2.1, 3.55]} />
        <meshStandardMaterial
          color="#10366E"
          emissive="#1456A6"
          emissiveIntensity={0.24}
          transparent
          opacity={0.32}
          depthWrite={false}
        />
        <CadBlueprintEdges color="#7DD3FC" />
      </mesh>

      {/* Overconsolidated Ice-Age Caranto Clay Base Slab */}
      <mesh position={[0, -1.82, 0]}>
        <boxGeometry args={[3.9, 0.44, 3.9]} />
        <meshStandardMaterial color="#C9A86A" emissive="#5C4418" emissiveIntensity={0.28} roughness={0.55} metalness={0.18} />
        <CadBlueprintEdges color="#F5C84B" />
      </mesh>
    </group>
  );
};

const PILE_CALLOUTS_16X9: CadCallout[] = [
  { id: "istrian", anchor3D: [-1.25, 1.38, 0.95], lx: 78, ly: 205, label: "ISTRIAN LIMESTONE", sublabel: "NON-POROUS SALT BARRIER", revealFrame: 6 },
  { id: "zatterone", anchor3D: [1.46, 0.84, 0.8], lx: 1470, ly: 225, label: "LARCH ZATTERONE RAFT", sublabel: "20–60 cm CROSS-PLANK DECK", accent: "brass", revealFrame: 32 },
  { id: "piles", anchor3D: [-1.18, -0.42, 1.15], lx: 78, ly: 660, label: "9 ALDER PILES / m²", sublabel: "1.5–3.5 m · O2 < 0.2 mg/L", accent: "crimson", revealFrame: 58 },
  { id: "caranto", anchor3D: [1.6, -1.82, 0.85], lx: 1470, ly: 690, label: "PLEISTOCENE CARANTO", sublabel: "1–2 m BAKED ICE-AGE CLAY", revealFrame: 84 },
];

const PILE_CALLOUTS_9X16: CadCallout[] = [
  { id: "istrian", anchor3D: [-1.1, 1.38, 0.95], lx: 56, ly: 430, label: "ISTRIAN STONE", sublabel: "BLOCKS SALT WICKING", revealFrame: 6 },
  { id: "zatterone", anchor3D: [1.35, 0.84, 0.7], lx: 540, ly: 465, label: "ZATTERONE RAFT", sublabel: "CROSS-LAYERED LARCH", accent: "brass", revealFrame: 28 },
  { id: "piles", anchor3D: [-1.1, -0.5, 1.1], lx: 56, ly: 1120, label: "ANOXIC PILES", sublabel: "WATER-FILLED CELLS", accent: "crimson", revealFrame: 50 },
];

export const VenicePileRaftCad3D: React.FC<{
  vertical?: boolean;
  eyebrow?: string;
  title?: string;
  drawingNumber?: string;
}> = ({
  vertical = false,
  eyebrow = "3D GEOTECHNICAL CUTAWAY",
  title = "VENETIAN PALAZZO TIMBER FOUNDATION",
  drawingNumber = "CAD 23-01 // LAGOON STRATA",
}) => {
  const rig = vertical ? PILE_RIG_9X16 : PILE_RIG_16X9;
  const gt = useMemo(() => pileGroupTransform(vertical), [vertical]);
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
        <VenicePileRaftMesh vertical={vertical} />
      </CadModel3D>
      <CadCalloutOverlay
        callouts={vertical ? PILE_CALLOUTS_9X16 : PILE_CALLOUTS_16X9}
        vertical={vertical}
        cameraRig={rig}
        groupTransform={gt}
      />
    </AbsoluteFill>
  );
};

/**
 * 2. Sculpted 3D MOSE Hollow Buoyant Steel Floodgate Module (Ch06 / Short2):
 * Articulated bright yellow hollow steel box gate pivoting upward from 8° to 43° via compressed-air
 * buoyancy on twin 42-ton cylindrical steel hinges seated in a concrete seabed trench atop 19 m piles.
 */
const MOSE_RIG_16X9: CadCameraRigConfig = {
  cameraFrom: [-0.85, 1.55, 10.8],
  cameraTo: [0.95, 1.25, 10.3],
  target: [0, -0.1, 0],
  fov: 35,
};

const MOSE_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [-0.45, 1.55, 16.6],
  cameraTo: [0.55, 1.35, 16.0],
  target: [0, 0.1, 0],
  fov: 38,
};

const moseGroupTransform = (vertical: boolean) => (frame: number, durationInFrames: number): CadGroupTransform => {
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  return {
    rotation: [0.14, -0.48 + t * 0.55, 0],
    position: [0, vertical ? 0.15 : -0.35, 0],
    scale: vertical ? 0.68 : 0.88,
  };
};

const MoseBarrierGateMesh: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = moseGroupTransform(vertical)(frame, durationInFrames);

  // Smooth compressed-air buoyancy gate pivot (10 deg -> 44 deg)
  const liftP = interpolate(frame, [6, Math.min(84, Math.max(24, durationInFrames - 16))], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const gateTiltRad = (10 + liftP * 34) * (Math.PI / 180);
  const bubblePhase = (frame % 36) / 36;

  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Concrete Seabed Caisson Trench */}
      <mesh position={[0, -0.95, 0]}>
        <boxGeometry args={[4.4, 0.72, 3.0]} />
        <meshStandardMaterial color="#58779E" emissive="#0F3E7E" emissiveIntensity={0.3} roughness={0.52} metalness={0.28} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>
      {/* 4 Deep 19-Meter Concrete Seabed Foundation Piles */}
      {[
        [-1.65, -1.95, -0.95],
        [1.65, -1.95, -0.95],
        [-1.65, -1.95, 0.95],
        [1.65, -1.95, 0.95],
      ].map((p, idx) => (
        <mesh key={idx} position={p as [number, number, number]}>
          <cylinderGeometry args={[0.24, 0.24, 1.4, 14]} />
          <meshStandardMaterial color="#8BA6C6" emissive="#1456A6" emissiveIntensity={0.24} roughness={0.5} metalness={0.22} />
          <CadBlueprintEdges color="#E2ECF7" />
        </mesh>
      ))}

      {/* Twin 42-Ton Steel Hinge Assemblies at Front Trench Lip */}
      {[-0.85, 0.85].map((hz, idx) => (
        <mesh key={idx} position={[-1.05, -0.52, hz]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.42, 18]} />
          <meshStandardMaterial color="#D91E36" emissive="#8A1222" emissiveIntensity={0.48} roughness={0.3} metalness={0.72} />
          <CadBlueprintEdges color="#FFFFFF" />
        </mesh>
      ))}

      {/* Pivoting Hollow Yellow Steel MOSE Flap Gate (hinged at x=-1.05, y=-0.52) */}
      <group position={[-1.05, -0.52, 0]} rotation={[0, 0, gateTiltRad]}>
        {/* Main Hollow Box Leaf */}
        <mesh position={[1.55, 0.26, 0]}>
          <boxGeometry args={[3.2, 0.56, 2.35]} />
          <meshStandardMaterial color="#F5C84B" emissive="#B88214" emissiveIntensity={0.45} roughness={0.32} metalness={0.52} />
          <CadBlueprintEdges color="#FFF8DB" />
        </mesh>
        {/* Structural Internal Bulkhead Ribs along front face */}
        {[0.55, 1.25, 1.95, 2.65].map((rx, idx) => (
          <mesh key={idx} position={[rx, 0.26, 1.2]}>
            <boxGeometry args={[0.09, 0.48, 0.08]} />
            <meshStandardMaterial color="#D99B26" emissive="#6E470A" emissiveIntensity={0.35} roughness={0.35} metalness={0.68} />
          </mesh>
        ))}
        {/* Compressed-Air Injection Bubble Spheres rising inside hollow gate chamber */}
        {[0, 0.25, 0.5, 0.75].map((off, idx) => {
          const ph = (bubblePhase + off) % 1;
          const bx = 0.4 + ph * 2.4;
          const by = 0.26 + Math.sin(ph * Math.PI * 2) * 0.12;
          return (
            <mesh key={idx} position={[bx, by, 1.28]}>
              <sphereGeometry args={[0.095, 10, 10]} />
              <meshStandardMaterial color="#7DD3FC" emissive="#38BDF8" emissiveIntensity={0.9} />
            </mesh>
          );
        })}
      </group>

      {/* High Adriatic Storm Surge Slab on Left vs Calm Lagoon Slab on Right */}
      <mesh position={[-2.15, 0.58, 0]}>
        <boxGeometry args={[1.35, 1.95, 2.7]} />
        <meshStandardMaterial color="#38BDF8" emissive="#0EA5E9" emissiveIntensity={0.35} transparent opacity={0.34} depthWrite={false} />
        <CadBlueprintEdges color="#BAE6FD" />
      </mesh>
      <mesh position={[2.25, -0.02, 0]}>
        <boxGeometry args={[1.35, 0.85, 2.7]} />
        <meshStandardMaterial color="#0284C7" emissive="#0369A1" emissiveIntensity={0.28} transparent opacity={0.28} depthWrite={false} />
        <CadBlueprintEdges color="#7DD3FC" />
      </mesh>
    </group>
  );
};

const MOSE_CALLOUTS_16X9: CadCallout[] = [
  { id: "surge", anchor3D: [-2.15, 1.15, 0.85], lx: 78, ly: 205, label: "ADRIATIC STORM SURGE", sublabel: "RATED UP TO 3.0 m TIDE", accent: "crimson", revealFrame: 6 },
  { id: "gate", anchor3D: [1.05, 1.12, 0.85], lx: 1455, ly: 220, label: "78 BUOYANT STEEL GATES", sublabel: "20 m WIDE · 30 MIN AIR LIFT", accent: "brass", revealFrame: 32 },
  { id: "hinge", anchor3D: [-1.05, -0.52, 1.05], lx: 78, ly: 680, label: "42-TON STEEL HINGES", sublabel: "TWO PINS PER FLAP MODULE", revealFrame: 58 },
  { id: "piles", anchor3D: [1.65, -1.95, 0.95], lx: 1455, ly: 690, label: "19 m CONCRETE PILES", sublabel: "ANCHORS SEABED TRENCH", revealFrame: 84 },
];

const MOSE_CALLOUTS_9X16: CadCallout[] = [
  { id: "surge", anchor3D: [-2.0, 1.0, 0.85], lx: 56, ly: 430, label: "3 m SURGE WALL", sublabel: "HOLDS BACK ADRIATIC", accent: "crimson", revealFrame: 6 },
  { id: "gate", anchor3D: [0.95, 1.0, 0.8], lx: 540, ly: 470, label: "AIR-LIFT GATE", sublabel: "RISES IN 30 MINUTES", accent: "brass", revealFrame: 28 },
  { id: "hinge", anchor3D: [-1.05, -0.52, 1.0], lx: 56, ly: 1120, label: "42-TON HINGE", sublabel: "SEABED CAISSON PIN", revealFrame: 50 },
];

export const MoseBarrierGateCad3D: React.FC<{
  vertical?: boolean;
  eyebrow?: string;
  title?: string;
  drawingNumber?: string;
}> = ({
  vertical = false,
  eyebrow = "3D HYDRAULIC BARRIER CUTAWAY",
  title = "MOSE BUOYANT STEEL FLAP GATE · 3 INLETS",
  drawingNumber = "CAD 23-02 // COMPRESSED AIR",
}) => {
  const rig = vertical ? MOSE_RIG_9X16 : MOSE_RIG_16X9;
  const gt = useMemo(() => moseGroupTransform(vertical), [vertical]);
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
        <MoseBarrierGateMesh vertical={vertical} />
      </CadModel3D>
      <CadCalloutOverlay
        callouts={vertical ? MOSE_CALLOUTS_9X16 : MOSE_CALLOUTS_16X9}
        vertical={vertical}
        cameraRig={rig}
        groupTransform={gt}
      />
    </AbsoluteFill>
  );
};
