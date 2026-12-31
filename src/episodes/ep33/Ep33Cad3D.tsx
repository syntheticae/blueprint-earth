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
 * Deterministic 3D angular crushed-granite aggregate chunks (zero Math.random())
 * scattered across the substation surface cap around the concrete transformer plinth.
 */
const GRANITE_ROCKS: Array<{
  x: number;
  z: number;
  sx: number;
  sy: number;
  sz: number;
  rx: number;
  ry: number;
  rz: number;
  color: string;
}> = Array.from({ length: 44 }, (_, i) => {
  const col = i % 8;
  const row = Math.floor(i / 8);
  const jitterX = Math.sin(i * 1.97 + 0.5) * 0.22;
  const jitterZ = Math.cos(i * 2.31 + 0.3) * 0.22;
  const x = -1.85 + col * 0.53 + jitterX;
  const z = -1.45 + row * 0.58 + jitterZ;
  const palette = ["#CBD5E1", "#94A3B8", "#E2E8F0", "#64748B", "#B8C4D4"];
  return {
    x,
    z,
    sx: 0.14 + (i % 4) * 0.032,
    sy: 0.075 + (i % 3) * 0.022,
    sz: 0.13 + ((i + 2) % 4) * 0.03,
    rx: (i * 0.67) % Math.PI,
    ry: (i * 1.13) % Math.PI,
    rz: (i * 0.41) % Math.PI,
    color: palette[i % palette.length],
  };
}).filter((r) => Math.abs(r.x) > 0.72 || Math.abs(r.z) > 0.66);

/**
 * 1. Sculpted 3D 500 kV Substation Ground-Grid Cutaway CAD
 *    - focus="single_rod": Naive 3 m rod (30 Ω) with steep concentric red voltage crater under steel tower foot
 *    - focus="copper_mesh": IEEE Std 80 4/0 exothermic-welded bare copper grid + deep corner rods + 15 cm tactile crushed granite cap (0.5 Ω)
 *    v12.5 Gate C R2 polish:
 *    - Portrait 9:16 camera calibrated (z=13.2->12.8, target.x=+0.30, pos.x=-0.15, scale=0.54) so 3D mesh stays x <= 790px (zero right-rail intrusion)
 *    - Portrait 9:16 callouts stacked cleanly on left (lx=64, ly=220 / 420 / 1220) with >=100px vertical separation and zero overlaps
 *    - Procedural 3D faceted granite stone chunks replace flat featureless slab
 */
const GRID_RIG_16X9_SINGLE: CadCameraRigConfig = {
  cameraFrom: [-3.4, 3.1, 8.8],
  cameraTo: [2.2, 2.7, 8.4],
  target: [0, -0.05, 0],
  fov: 35,
};

const GRID_RIG_16X9_MESH: CadCameraRigConfig = {
  cameraFrom: [3.2, 3.2, 8.8],
  cameraTo: [-2.4, 2.6, 8.5],
  target: [0, -0.08, 0],
  fov: 35,
};

const GRID_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [-0.6, 3.3, 13.2],
  cameraTo: [0.8, 2.9, 12.8],
  target: [0.3, -0.08, 0],
  fov: 38,
};

const gridGroupTransform =
  (vertical: boolean, focus: "single_rod" | "copper_mesh") =>
  (frame: number, durationInFrames: number): CadGroupTransform => {
    const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
    const yaw = focus === "copper_mesh" ? 0.38 - t * 0.56 : -0.36 + t * 0.54;
    return {
      rotation: [0.16, yaw, 0],
      position: [vertical ? -0.15 : 0, vertical ? -0.16 : -0.24, 0],
      scale: vertical ? 0.54 : 0.84,
    };
  };

const SubstationGroundGridMesh: React.FC<{
  vertical?: boolean;
  focus?: "single_rod" | "copper_mesh";
}> = ({ vertical = false, focus = "copper_mesh" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = gridGroupTransform(vertical, focus)(frame, durationInFrames);
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.24);
  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Semi-Transparent Cutaway Soil Block (100 Ω·m Wet Clay Strata) */}
      <mesh position={[0, -0.78, 0]}>
        <boxGeometry args={[4.4, 1.55, 3.6]} />
        <meshStandardMaterial
          color="#1E3A5F"
          emissive="#0F294E"
          emissiveIntensity={0.28}
          transparent
          opacity={0.44}
          roughness={0.55}
          metalness={0.18}
        />
        <CadBlueprintEdges color="#7DD3FC" />
      </mesh>

      {/* Surface Cap Base: Darker Gravel Sub-Bed (focus="copper_mesh") or Damp Grass/Mud */}
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[4.44, 0.14, 3.64]} />
        <meshStandardMaterial
          color={focus === "copper_mesh" ? "#475569" : "#334155"}
          emissive={focus === "copper_mesh" ? "#1E293B" : "#1E293B"}
          emissiveIntensity={0.22}
          roughness={0.86}
          metalness={0.1}
        />
        <CadBlueprintEdges color={focus === "copper_mesh" ? "#CBD5E1" : "#94A3B8"} />
      </mesh>

      {/* Tactile 3D Angular Crushed-Granite Aggregate Chunks (IEEE Std 80 15 cm Blanket) */}
      {focus === "copper_mesh" && (
        <group position={[0, 0.16, 0]}>
          {GRANITE_ROCKS.map((rock, idx) => (
            <mesh
              key={`grk_${idx}`}
              position={[rock.x, 0, rock.z]}
              rotation={[rock.rx, rock.ry, rock.rz]}
              scale={[rock.sx, rock.sy, rock.sz]}
            >
              <dodecahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color={rock.color}
                roughness={0.82}
                metalness={0.14}
                flatShading
              />
            </mesh>
          ))}
        </group>
      )}

      {/* Concrete Transformer Plinth + 500 kV Steel Frame + Ribbed Brown Porcelain Bushing */}
      <group position={[0, 0.18, 0]}>
        <mesh position={[0, 0.14, 0]}>
          <boxGeometry args={[1.22, 0.28, 1.08]} />
          <meshStandardMaterial color="#64748B" roughness={0.55} metalness={0.35} />
          <CadBlueprintEdges color="#E2E8F0" />
        </mesh>
        {/* Transformer Tank Body */}
        <mesh position={[0, 0.72, 0]}>
          <boxGeometry args={[0.96, 0.88, 0.82]} />
          <meshStandardMaterial color="#94A3B8" roughness={0.36} metalness={0.78} />
          <CadBlueprintEdges color="#FFFFFF" />
        </mesh>
        {/* 3 Ribbed Brown Porcelain 500 kV Bushings */}
        {[-0.3, 0, 0.3].map((bx, idx) => (
          <group key={`bush_${idx}`} position={[bx, 1.16, 0]}>
            <mesh position={[0, 0.42, 0]}>
              <cylinderGeometry args={[0.06, 0.09, 0.84, 14]} />
              <meshStandardMaterial color="#9A3412" emissive="#431407" emissiveIntensity={0.22} roughness={0.26} metalness={0.24} />
            </mesh>
            {[0.14, 0.3, 0.46, 0.62, 0.76].map((sy, si) => (
              <mesh key={`shed_${si}`} position={[0, sy, 0]}>
                <cylinderGeometry args={[0.125, 0.13, 0.045, 16]} />
                <meshStandardMaterial color="#B45309" roughness={0.22} metalness={0.28} />
              </mesh>
            ))}
            <mesh position={[0, 0.88, 0]}>
              <cylinderGeometry args={[0.045, 0.045, 0.12, 12]} />
              <meshStandardMaterial color="#E2E8F0" roughness={0.24} metalness={0.86} />
            </mesh>
          </group>
        ))}
      </group>

      {focus === "single_rod" ? (
        /* Single Naive 3 m Copper Rod + Steep Red Surface Voltage Funnel Rings */
        <group>
          <mesh position={[0, -0.74, 0]}>
            <cylinderGeometry args={[0.065, 0.065, 1.65, 16]} />
            <meshStandardMaterial color="#EA580C" emissive="#9A3412" emissiveIntensity={0.38} roughness={0.26} metalness={0.88} />
          </mesh>
          {[0.65, 1.25, 1.82].map((r, ri) => (
            <mesh key={`sring_${ri}`} position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[r, ri === 0 ? 0.055 : 0.036, 10, 36]} />
              <meshStandardMaterial
                color={ri === 0 ? "#D91E36" : ri === 1 ? "#F5C84B" : "#38BDF8"}
                emissive={ri === 0 ? "#FF2E4C" : ri === 1 ? "#B45309" : "#0284C7"}
                emissiveIntensity={ri === 0 ? 0.65 + 0.25 * pulse : 0.42}
                roughness={0.24}
              />
            </mesh>
          ))}
        </group>
      ) : (
        /* IEEE Std 80 Buried 4/0 Bare Copper Grid Waffle + Bronze Exothermic Welds + Deep Corner Rods */
        <group>
          {/* Longitudinal Bare Copper Cables (along X) at y = -0.34 */}
          {[-1.35, -0.45, 0.45, 1.35].map((zPos, zi) => (
            <mesh key={`cx_${zi}`} position={[0, -0.34, zPos]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.048, 0.048, 3.9, 12]} />
              <meshStandardMaterial color="#EA580C" emissive="#9A3412" emissiveIntensity={0.32 + 0.14 * pulse} roughness={0.24} metalness={0.88} />
            </mesh>
          ))}
          {/* Transverse Bare Copper Cables (along Z) at y = -0.34 */}
          {[-1.75, -0.58, 0.58, 1.75].map((xPos, xi) => (
            <mesh key={`cz_${xi}`} position={[xPos, -0.34, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.048, 0.048, 3.0, 12]} />
              <meshStandardMaterial color="#EA580C" emissive="#9A3412" emissiveIntensity={0.32 + 0.14 * pulse} roughness={0.24} metalness={0.88} />
            </mesh>
          ))}
          {/* Exothermic Cast-Bronze Cross-Weld Nodes + Deep 3 m Vertical Corner/Perimeter Rods */}
          {[-1.75, -0.58, 0.58, 1.75].map((xPos, xi) =>
            [-1.35, -0.45, 0.45, 1.35].map((zPos, zi) => {
              const isRod = xi === 0 || xi === 3 || (xi === 1 && zi === 1) || (xi === 2 && zi === 2);
              return (
                <group key={`node_${xi}_${zi}`} position={[xPos, -0.34, zPos]}>
                  <mesh>
                    <sphereGeometry args={[0.088, 12, 12]} />
                    <meshStandardMaterial color="#F5C84B" emissive="#B45309" emissiveIntensity={0.38 + 0.18 * pulse} roughness={0.22} metalness={0.9} />
                  </mesh>
                  {isRod && (
                    <mesh position={[0, -0.56, 0]}>
                      <cylinderGeometry args={[0.05, 0.05, 1.15, 12]} />
                      <meshStandardMaterial color="#C2410C" roughness={0.28} metalness={0.86} />
                    </mesh>
                  )}
                </group>
              );
            }),
          )}
          {/* Grounding Riser Bonding Transformer Tank Down to Copper Waffle */}
          <mesh position={[0.42, -0.05, 0.36]}>
            <cylinderGeometry args={[0.042, 0.042, 0.62, 12]} />
            <meshStandardMaterial color="#F5C84B" emissive="#B45309" emissiveIntensity={0.45} roughness={0.22} metalness={0.88} />
          </mesh>
        </group>
      )}
    </group>
  );
};

const GRID_CALLOUTS_16X9_SINGLE: CadCallout[] = [
  {
    id: "g_ring",
    anchor3D: [0.65, 0.2, 0.2],
    lx: 1310,
    ly: 210,
    label: "12 kV -> 6 kV STEP CLIFF",
    sublabel: "1/r DECAY ACROSS WET CLAY",
    accent: "crimson",
    revealFrame: 2,
  },
  {
    id: "g_rod",
    anchor3D: [0, -0.82, 0],
    lx: 78,
    ly: 690,
    label: "SINGLE 3 m COPPER ROD",
    sublabel: "30 Ω · 30 kV AT 1,000 A",
    accent: "crimson",
    revealFrame: 4,
  },
  {
    id: "g_bush",
    anchor3D: [0, 1.78, 0],
    lx: 78,
    ly: 210,
    label: "500 kV FAULT INJECTION",
    sublabel: "UNCONTROLLED EARTH RETURN",
    accent: "brass",
    revealFrame: 6,
  },
];

const GRID_CALLOUTS_16X9_MESH: CadCallout[] = [
  {
    id: "m_granite",
    anchor3D: [1.45, 0.16, 0.95],
    lx: 1310,
    ly: 210,
    label: "15 cm WASHED GRANITE",
    sublabel: "3,000 Ω·m · +13 kΩ AT BOOTS",
    accent: "brass",
    revealFrame: 2,
  },
  {
    id: "m_weld",
    anchor3D: [-0.58, -0.34, 1.35],
    lx: 78,
    ly: 690,
    label: "2,500°C EXOTHERMIC WELD",
    sublabel: "4/0 BARE COPPER · 0.5 Ω GRID",
    accent: "brass",
    revealFrame: 4,
  },
  {
    id: "m_rod",
    anchor3D: [1.75, -0.9, -1.35],
    lx: 1310,
    ly: 700,
    label: "DEEP VERTICAL RODS",
    sublabel: "FLOATS ENTIRE YARD AT 10 kV GPR",
    accent: "brass",
    revealFrame: 6,
  },
];

const GRID_CALLOUTS_9X16_MESH: CadCallout[] = [
  {
    id: "vm_granite",
    anchor3D: [1.2, 0.18, 0.9],
    lx: 64,
    ly: 220,
    label: "15 cm CRUSHED GRANITE",
    sublabel: "3,000 Ω·m · +13 kΩ BOOTS",
    accent: "brass",
    revealFrame: 2,
  },
  {
    id: "vm_weld",
    anchor3D: [-0.58, -0.34, 1.35],
    lx: 64,
    ly: 430,
    label: "4/0 COPPER WAFFLE",
    sublabel: "0.5 Ω · 2,500°C WELDS",
    accent: "brass",
    revealFrame: 4,
  },
  {
    id: "vm_rod",
    anchor3D: [1.75, -0.9, -1.35],
    lx: 64,
    ly: 1230,
    label: "3 m CORNER RODS",
    sublabel: "FLAT 10 kV EQUIPOTENTIAL",
    accent: "brass",
    revealFrame: 6,
  },
];

export const SubstationGroundGridCad3D: React.FC<{
  vertical?: boolean;
  focus?: "single_rod" | "copper_mesh";
}> = ({ vertical = false, focus = "copper_mesh" }) => {
  const rig = vertical
    ? GRID_RIG_9X16
    : focus === "single_rod"
    ? GRID_RIG_16X9_SINGLE
    : GRID_RIG_16X9_MESH;
  const callouts = vertical
    ? GRID_CALLOUTS_9X16_MESH
    : focus === "single_rod"
    ? GRID_CALLOUTS_16X9_SINGLE
    : GRID_CALLOUTS_16X9_MESH;

  return (
    <AbsoluteFill>
      <CadModel3D
        vertical={vertical}
        cameraFrom={rig.cameraFrom}
        cameraTo={rig.cameraTo}
        target={rig.target}
        fov={rig.fov}
      >
        <SubstationGroundGridMesh vertical={vertical} focus={focus} />
      </CadModel3D>
      <CadCalloutOverlay
        vertical={vertical}
        cameraRig={rig}
        groupTransform={gridGroupTransform(vertical, focus)}
        callouts={callouts}
      />
    </AbsoluteFill>
  );
};

/**
 * 2. Sculpted 3D Downed 500 kV Conductor & Hemispherical Earth Funnel CAD (Ch01, Ch02, Short1)
 *    Shows steel pylon leg, snapped overhead aluminum conductor arcing into wet clay, molten orange fulgurite
 *    crater root underground, and concentric nested subsurface hemispherical voltage shells!
 */
const FUNNEL_RIG_16X9: CadCameraRigConfig = {
  cameraFrom: [-3.2, 2.7, 8.6],
  cameraTo: [2.4, 2.4, 8.2],
  target: [0, 0.05, 0],
  fov: 35,
};

const FUNNEL_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [-0.6, 2.9, 13.0],
  cameraTo: [0.8, 2.5, 12.6],
  target: [0.28, -0.02, 0],
  fov: 38,
};

const funnelGroupTransform =
  (vertical: boolean) =>
  (frame: number, durationInFrames: number): CadGroupTransform => {
    const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
    return {
      rotation: [0.14, -0.32 + t * 0.5, 0],
      position: [vertical ? -0.15 : 0, vertical ? -0.14 : -0.18, 0],
      scale: vertical ? 0.55 : 0.85,
    };
  };

const DownedConductorFunnelMesh: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = funnelGroupTransform(vertical)(frame, durationInFrames);
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.3);
  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Semi-Transparent Damp Clay Block (100 Ω·m) */}
      <mesh position={[0, -0.78, 0]}>
        <boxGeometry args={[4.5, 1.56, 3.6]} />
        <meshStandardMaterial
          color="#1E3A5F"
          emissive="#0F294E"
          emissiveIntensity={0.25}
          transparent
          opacity={0.4}
          roughness={0.58}
        />
        <CadBlueprintEdges color="#7DD3FC" />
      </mesh>

      {/* Galvanized Steel Pylon Corner Mast on Left */}
      <group position={[-1.48, 0.0, -0.65]}>
        <mesh position={[0, 1.12, 0]}>
          <boxGeometry args={[0.38, 2.24, 0.38]} />
          <meshStandardMaterial color="#94A3B8" roughness={0.34} metalness={0.82} />
          <CadBlueprintEdges color="#F8FAFC" />
        </mesh>
        <mesh position={[0.45, 2.02, 0]} rotation={[0, 0, -0.12]}>
          <boxGeometry args={[1.05, 0.16, 0.18]} />
          <meshStandardMaterial color="#CBD5E1" roughness={0.32} metalness={0.84} />
          <CadBlueprintEdges color="#FFFFFF" />
        </mesh>
      </group>

      {/* Snapped Braided 500 kV Conductor Plunging Down to Mud Contact Patch at Origin */}
      <mesh position={[-0.42, 0.96, -0.3]} rotation={[0.32, 0.14, 0.48]}>
        <cylinderGeometry args={[0.065, 0.065, 2.38, 14]} />
        <meshStandardMaterial color="#E2E8F0" roughness={0.28} metalness={0.86} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>

      {/* Molten Fulgurite Crater Core (1,800 °C) */}
      <mesh position={[0.1, 0.04, 0.08]}>
        <sphereGeometry args={[0.2 + 0.04 * pulse, 18, 18]} />
        <meshStandardMaterial color="#F59E0B" emissive="#FF4D00" emissiveIntensity={0.82 + 0.22 * pulse} roughness={0.2} />
      </mesh>
      <mesh position={[0.1, -0.45, 0.08]}>
        <coneGeometry args={[0.16, 0.85, 14]} />
        <meshStandardMaterial color="#F5C84B" emissive="#EA580C" emissiveIntensity={0.55} roughness={0.3} />
      </mesh>

      {/* Concentric Surface & Subsurface Voltage Potential Rings (12 kV @ 1 m, 6 kV @ 2 m, 4 kV @ 3 m) */}
      {[
        { r: 0.68, col: "#D91E36", em: "#FF2E4C", w: 0.055 },
        { r: 1.28, col: "#F5C84B", em: "#D97706", w: 0.042 },
        { r: 1.88, col: "#38BDF8", em: "#0284C7", w: 0.032 },
      ].map((ring, idx) => (
        <group key={`fr_${idx}`} position={[0.1, 0.04, 0.08]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[ring.r, ring.w, 10, 40]} />
            <meshStandardMaterial
              color={ring.col}
              emissive={ring.em}
              emissiveIntensity={idx === 0 ? 0.68 + 0.24 * pulse : 0.44}
              roughness={0.22}
            />
          </mesh>
          {/* Subsurface Hemispherical Shell Arc */}
          <mesh rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[ring.r, ring.w * 0.65, 8, 32, Math.PI]} />
            <meshStandardMaterial color={ring.col} emissive={ring.em} emissiveIntensity={0.35} roughness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

const FUNNEL_CALLOUTS_16X9: CadCallout[] = [
  {
    id: "f_crater",
    anchor3D: [0.1, 0.08, 0.08],
    lx: 1310,
    ly: 210,
    label: "1,800°C FULGURITE CRATER",
    sublabel: "SAND FUSES INTO HOLLOW GLASS",
    accent: "crimson",
    revealFrame: 2,
  },
  {
    id: "f_ring1",
    anchor3D: [0.78, 0.04, 0.08],
    lx: 1310,
    ly: 690,
    label: "1 m RING: 12,000 V",
    sublabel: "2 m RING DROPS TO 6,000 V",
    accent: "brass",
    revealFrame: 4,
  },
  {
    id: "f_hemi",
    anchor3D: [-1.15, -0.78, 0.12],
    lx: 78,
    ly: 690,
    label: "HEMISPHERICAL SHELLS",
    sublabel: "V(r) = ρ · I / (2π · r)",
    accent: "brass",
    revealFrame: 6,
  },
];

const FUNNEL_CALLOUTS_9X16: CadCallout[] = [
  {
    id: "vf_crater",
    anchor3D: [0.1, 0.08, 0.08],
    lx: 64,
    ly: 220,
    label: "12 kV CONTACT CRATER",
    sublabel: "1,800°C STEAM & GLASS",
    accent: "crimson",
    revealFrame: 2,
  },
  {
    id: "vf_ring",
    anchor3D: [1.34, 0.04, 0.08],
    lx: 64,
    ly: 430,
    label: "1 m -> 2 m STEP CLIFF",
    sublabel: "6,000 V ACROSS BOOTS",
    accent: "brass",
    revealFrame: 4,
  },
  {
    id: "vf_hemi",
    anchor3D: [-1.05, -0.78, 0.12],
    lx: 64,
    ly: 1230,
    label: "100 Ω·m WET CLAY",
    sublabel: "RADIAL 1/r VOLTAGE DROP",
    accent: "brass",
    revealFrame: 6,
  },
];

export const StepPotentialPylonCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const rig = vertical ? FUNNEL_RIG_9X16 : FUNNEL_RIG_16X9;
  const callouts = vertical ? FUNNEL_CALLOUTS_9X16 : FUNNEL_CALLOUTS_16X9;

  return (
    <AbsoluteFill>
      <CadModel3D
        vertical={vertical}
        cameraFrom={rig.cameraFrom}
        cameraTo={rig.cameraTo}
        target={rig.target}
        fov={rig.fov}
      >
        <DownedConductorFunnelMesh vertical={vertical} />
      </CadModel3D>
      <CadCalloutOverlay
        vertical={vertical}
        cameraRig={rig}
        groupTransform={funnelGroupTransform(vertical)}
        callouts={callouts}
      />
    </AbsoluteFill>
  );
};
