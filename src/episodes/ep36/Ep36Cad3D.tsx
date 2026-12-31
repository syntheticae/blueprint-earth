import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BlueprintPaper,
  CadBlueprintEdges,
  CadCalloutOverlay,
  CadModel3D,
  SvgLabelPill,
  V10_COLORS,
  V10_FONTS,
  easeInOutCubic,
  type CadCallout,
  type CadCameraRigConfig,
  type CadGroupTransform,
} from "../../components/v10";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * 1. Sculpted 3D FR-4 Bluetooth RF Board & 31.25 mm Quarter-Wave Inverted-F Meander Antenna CAD
 *    - Genuine architectural/geometric board assembly: FR-4 green substrate, solid gold-plated
 *      31.25 mm quarter-wave meander antenna trace, silver 24 MHz quartz crystal oscillator can,
 *      black QFN RF transceiver SoC with gull-wing pads, copper EMI shield frame, and SMD matching network.
 *    - Focus modes:
 *      - "meander_trace": Highlights the folded 31.25 mm quarter-wave copper strip glowing gold as RF pulses race along it.
 *      - "quartz_kernel": Highlights the 24 MHz quartz crystal + QFN Bluetooth hopping engine IC driving 1,600 hops/s.
 *
 * v12.5 Zero-Defect Invariants:
 *  - Passes `vertical={vertical}` explicitly to CadModel3D (Check #19)
 *  - Portrait 9:16 strictly 2 crisp non-crossing callouts (lx=64, ly=235 & ly=1275, x_max<=534 << 860)
 *  - Subtle blueprint emissive fill (`#1E3A5F` / `#38BDF8`) so metallic & FR-4 meshes pop cleanly
 */
const PCB_RIG_16X9_ANTENNA: CadCameraRigConfig = {
  cameraFrom: [-2.4, 3.3, 6.8],
  cameraTo: [1.8, 2.9, 6.5],
  target: [0, 0.0, 0],
  fov: 34,
};

const PCB_RIG_16X9_QUARTZ: CadCameraRigConfig = {
  cameraFrom: [2.2, 3.0, 6.6],
  cameraTo: [-1.9, 2.7, 6.4],
  target: [0, 0.0, 0],
  fov: 34,
};

const PCB_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [-0.3, 3.9, 9.6],
  cameraTo: [0.4, 3.5, 9.2],
  target: [0.12, 0.0, 0],
  fov: 35,
};

const pcbGroupTransform =
  (vertical: boolean, focus: "meander_trace" | "quartz_kernel") =>
  (frame: number, durationInFrames: number): CadGroupTransform => {
    const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
    const yaw = focus === "meander_trace" ? -0.26 + t * 0.44 : 0.28 - t * 0.44;
    return {
      rotation: [0.24, yaw, 0],
      position: [vertical ? -0.08 : 0, vertical ? 0.1 : -0.08, 0],
      scale: vertical ? 0.78 : 1.04,
    };
  };

const MeanderAntennaMesh: React.FC<{
  vertical?: boolean;
  focus?: "meander_trace" | "quartz_kernel";
}> = ({ vertical = false, focus = "meander_trace" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = pcbGroupTransform(vertical, focus)(frame, durationInFrames);
  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  const rfPulse = 0.5 + 0.5 * Math.sin((frame / 18) * Math.PI * 2);
  const activeTooth = Math.floor(frame / 4) % 7;
  const meanderEmissive = focus === "meander_trace" ? 0.42 + 0.44 * rfPulse : 0.24;
  const icEmissive = focus === "quartz_kernel" ? 0.36 + 0.34 * rfPulse : 0.16;

  // 7 vertical meander arms + 6 horizontal bridges forming a realistic inverted-F PCB trace
  const armXs = [-1.45, -1.0, -0.55, -0.1, 0.35, 0.8, 1.25];
  // Stitched ground-plane copper via fence along antenna keep-out boundary
  const viaFenceXs = [-1.85, -1.52, -1.19, -0.86, -0.53, -0.2, 0.13, 0.46, 0.79, 1.12, 1.45, 1.78];

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Main Precision Dark-Emerald Matte FR-4 PCB Substrate + Gold Chamfer Edge */}
      <mesh position={[0, -0.13, 0]}>
        <boxGeometry args={[4.44, 0.2, 2.74]} />
        <meshStandardMaterial color="#0A3A2A" emissive="#07222B" emissiveIntensity={0.32} roughness={0.54} metalness={0.22} />
        <CadBlueprintEdges color="#7DD3FC" />
      </mesh>
      {/* Internal Copper Core Laminate Layer Visible on Edge */}
      <mesh position={[0, -0.13, 0]}>
        <boxGeometry args={[4.46, 0.045, 2.76]} />
        <meshStandardMaterial color="#D97706" emissive="#78350F" emissiveIntensity={0.35} roughness={0.3} metalness={0.85} />
      </mesh>

      {/* Shielded Ground-Plane Copper Pour (Lower Half z > -0.20) */}
      <mesh position={[0, -0.015, 0.54]}>
        <boxGeometry args={[4.12, 0.035, 1.46]} />
        <meshStandardMaterial color="#0F4F3B" emissive="#0C2D3E" emissiveIntensity={0.28} roughness={0.42} metalness={0.36} />
        <CadBlueprintEdges color="#38BDF8" />
      </mesh>

      {/* Exposed Fiberglass Antenna Keep-Out Zone (Upper Zone z < -0.24) */}
      <mesh position={[0, -0.015, -0.78]}>
        <boxGeometry args={[4.02, 0.025, 0.98]} />
        <meshStandardMaterial color="#C8A96A" emissive="#3D3118" emissiveIntensity={0.22} roughness={0.62} metalness={0.14} />
        <CadBlueprintEdges color="#FDE68A" />
      </mesh>

      {/* 12 Stitched ENIG Gold Ground-Plane Micro-Vias (Antenna Keep-Out Fence) */}
      {viaFenceXs.map((vx, vi) => (
        <mesh key={`vf_${vi}`} position={[vx, 0.01, -0.16]}>
          <cylinderGeometry args={[0.042, 0.042, 0.055, 14]} />
          <meshStandardMaterial color="#F5C84B" emissive="#B45309" emissiveIntensity={0.35} roughness={0.25} metalness={0.9} />
        </mesh>
      ))}
      {/* Bottom Edge Test Pads / Castellated Gold Contacts */}
      {[-1.5, -1.1, -0.7, 0.65, 1.05, 1.45].map((px, pi) => (
        <mesh key={`pad_${pi}`} position={[px, 0.015, 1.24]}>
          <boxGeometry args={[0.2, 0.03, 0.14]} />
          <meshStandardMaterial color="#F5C84B" emissive="#92400E" emissiveIntensity={0.3} roughness={0.24} metalness={0.92} />
        </mesh>
      ))}

      {/* 31.25 mm ENIG Gold-Plated Copper Inverted-F Meander Antenna Trace */}
      {armXs.map((ax, ai) => {
        const hot = focus === "meander_trace" && ai === activeTooth;
        return (
          <React.Fragment key={`m_arm_${ai}`}>
            <mesh position={[ax, 0.04, -0.78]}>
              <boxGeometry args={[0.14, 0.055, 0.78]} />
              <meshStandardMaterial
                color={hot ? "#FEF08A" : "#F5C84B"}
                emissive={hot ? "#F59E0B" : "#B45309"}
                emissiveIntensity={hot ? 0.95 : meanderEmissive}
                roughness={0.2}
                metalness={0.92}
              />
            </mesh>
            {ai < armXs.length - 1 && (
              <mesh position={[ax + 0.225, 0.04, ai % 2 === 0 ? -1.1 : -0.46]}>
                <boxGeometry args={[0.56, 0.055, 0.14]} />
                <meshStandardMaterial
                  color="#F5C84B"
                  emissive="#B45309"
                  emissiveIntensity={meanderEmissive}
                  roughness={0.2}
                  metalness={0.92}
                />
              </mesh>
            )}
          </React.Fragment>
        );
      })}

      {/* 50-Ohm Coplanar RF Feed Microstrip + Shorting Stub */}
      <mesh position={[-1.0, 0.038, -0.02]}>
        <boxGeometry args={[0.11, 0.04, 0.78]} />
        <meshStandardMaterial color="#F5C84B" emissive="#D97706" emissiveIntensity={0.45} roughness={0.22} metalness={0.92} />
      </mesh>
      <mesh position={[-1.45, 0.038, -0.28]}>
        <boxGeometry args={[0.11, 0.04, 0.26]} />
        <meshStandardMaterial color="#F5C84B" emissive="#B45309" emissiveIntensity={0.35} roughness={0.22} metalness={0.92} />
      </mesh>
      {/* Differential Clock Bus Microstrips from Quartz Can to RF SoC */}
      <mesh position={[0.64, 0.025, 0.46]}>
        <boxGeometry args={[0.52, 0.022, 0.05]} />
        <meshStandardMaterial color="#F5C84B" emissive="#B45309" emissiveIntensity={0.4} roughness={0.25} metalness={0.9} />
      </mesh>
      <mesh position={[0.64, 0.025, 0.62]}>
        <boxGeometry args={[0.52, 0.022, 0.05]} />
        <meshStandardMaterial color="#F5C84B" emissive="#B45309" emissiveIntensity={0.4} roughness={0.25} metalness={0.9} />
      </mesh>

      {/* Brushed Satin Nickel RF EMI Shield Perimeter Fence Around SoC + Crystal */}
      {[
        { pos: [0.36, 0.07, -0.04] as [number, number, number], size: [2.78, 0.12, 0.05] as [number, number, number] },
        { pos: [0.36, 0.07, 1.15] as [number, number, number], size: [2.78, 0.12, 0.05] as [number, number, number] },
        { pos: [-1.01, 0.07, 0.56] as [number, number, number], size: [0.05, 0.12, 1.22] as [number, number, number] },
        { pos: [1.73, 0.07, 0.56] as [number, number, number], size: [0.05, 0.12, 1.22] as [number, number, number] },
      ].map((rail, ri) => (
        <mesh key={`emi_${ri}`} position={rail.pos}>
          <boxGeometry args={rail.size} />
          <meshStandardMaterial color="#94A3B8" emissive="#1E293B" emissiveIntensity={0.22} roughness={0.28} metalness={0.88} />
        </mesh>
      ))}

      {/* Bluetooth RF SoC Transceiver QFN Package (Anodized Dark Epoxy + Laser Pin-1 Dot) */}
      <mesh position={[-0.22, 0.12, 0.56]}>
        <boxGeometry args={[1.08, 0.18, 1.08]} />
        <meshStandardMaterial
          color="#111827"
          emissive={focus === "quartz_kernel" ? "#0EA5E9" : "#1E293B"}
          emissiveIntensity={icEmissive}
          roughness={0.42}
          metalness={0.38}
        />
        <CadBlueprintEdges color="#94A3B8" />
      </mesh>
      {/* White Laser-Etched Pin-1 Orientation Marker + Die Cap Etch */}
      <mesh position={[-0.58, 0.215, 0.92]}>
        <cylinderGeometry args={[0.055, 0.055, 0.015, 16]} />
        <meshStandardMaterial color="#F8FAFC" emissive="#E2E8F0" emissiveIntensity={0.45} roughness={0.3} />
      </mesh>
      <mesh position={[-0.22, 0.212, 0.56]}>
        <boxGeometry args={[0.72, 0.012, 0.72]} />
        <meshStandardMaterial color="#1E293B" emissive="#0F172A" emissiveIntensity={0.25} roughness={0.5} metalness={0.3} />
        <CadBlueprintEdges color="#38BDF8" />
      </mesh>

      {/* 28 Fine Silver QFN Leads on ALL 4 Sides */}
      {[-0.42, -0.28, -0.14, 0, 0.14, 0.28, 0.42].map((po, pi) => (
        <React.Fragment key={`pins_${pi}`}>
          <mesh position={[-0.22 + po, 0.04, 1.13]}>
            <boxGeometry args={[0.075, 0.045, 0.12]} />
            <meshStandardMaterial color="#E2E8F0" emissive="#64748B" emissiveIntensity={0.2} roughness={0.2} metalness={0.92} />
          </mesh>
          <mesh position={[-0.22 + po, 0.04, -0.01]}>
            <boxGeometry args={[0.075, 0.045, 0.12]} />
            <meshStandardMaterial color="#E2E8F0" emissive="#64748B" emissiveIntensity={0.2} roughness={0.2} metalness={0.92} />
          </mesh>
          <mesh position={[-0.79, 0.04, 0.56 + po]}>
            <boxGeometry args={[0.12, 0.045, 0.075]} />
            <meshStandardMaterial color="#E2E8F0" emissive="#64748B" emissiveIntensity={0.2} roughness={0.2} metalness={0.92} />
          </mesh>
          <mesh position={[0.35, 0.04, 0.56 + po]}>
            <boxGeometry args={[0.12, 0.045, 0.075]} />
            <meshStandardMaterial color="#E2E8F0" emissive="#64748B" emissiveIntensity={0.2} roughness={0.2} metalness={0.92} />
          </mesh>
        </React.Fragment>
      ))}

      {/* Precision Stepped 24 MHz Quartz Crystal Oscillator (Ceramic Base + Brushed Nickel Lid) */}
      <mesh position={[1.18, 0.07, 0.56]}>
        <boxGeometry args={[0.74, 0.1, 0.54]} />
        <meshStandardMaterial color="#1E293B" emissive="#0F172A" emissiveIntensity={0.25} roughness={0.5} metalness={0.35} />
        <CadBlueprintEdges color="#94A3B8" />
      </mesh>
      <mesh position={[1.18, 0.16, 0.56]}>
        <boxGeometry args={[0.66, 0.1, 0.46]} />
        <meshStandardMaterial
          color="#E2E8F0"
          emissive={focus === "quartz_kernel" ? "#F5C84B" : "#38BDF8"}
          emissiveIntensity={focus === "quartz_kernel" ? 0.5 : 0.24}
          roughness={0.18}
          metalness={0.94}
        />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>

      {/* Realistic Pi-Matching Network: Ceramic SMD Capacitors & RF Inductors w/ Silver End-Caps */}
      {[
        [-1.58, 0.18],
        [-1.26, 0.18],
        [-1.58, 0.48],
        [-1.26, 0.48],
        [-1.58, 0.78],
        [-1.26, 0.78],
      ].map(([sx, sz], si) => (
        <group key={`smd_${si}`} position={[sx, 0.07, sz]}>
          <mesh>
            <boxGeometry args={[0.14, 0.09, 0.11]} />
            <meshStandardMaterial color={si % 2 === 0 ? "#B45309" : "#1E293B"} roughness={0.42} metalness={0.35} />
          </mesh>
          <mesh position={[-0.085, 0, 0]}>
            <boxGeometry args={[0.045, 0.094, 0.114]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.2} metalness={0.92} />
          </mesh>
          <mesh position={[0.085, 0, 0]}>
            <boxGeometry args={[0.045, 0.094, 0.114]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.2} metalness={0.92} />
          </mesh>
        </group>
      ))}

      {/* Brass Coaxial U.FL RF Test Port */}
      <group position={[-1.82, 0.08, 0.56]}>
        <mesh>
          <cylinderGeometry args={[0.14, 0.15, 0.12, 20]} />
          <meshStandardMaterial color="#F5C84B" emissive="#92400E" emissiveIntensity={0.28} roughness={0.22} metalness={0.94} />
        </mesh>
        <mesh position={[0, 0.065, 0]}>
          <cylinderGeometry args={[0.055, 0.055, 0.03, 14]} />
          <meshStandardMaterial color="#FEF08A" roughness={0.2} metalness={0.96} />
        </mesh>
      </group>

      {/* 4 Precision Plated Mounting Holes (Gold Annular Rings + Dark Drill Cores) */}
      {[
        [-1.96, -1.1],
        [1.96, -1.1],
        [-1.96, 1.1],
        [1.96, 1.1],
      ].map(([vx, vz], vi) => (
        <group key={`via_${vi}`} position={[vx, 0.015, vz]}>
          <mesh>
            <cylinderGeometry args={[0.14, 0.14, 0.04, 20]} />
            <meshStandardMaterial color="#F5C84B" emissive="#92400E" emissiveIntensity={0.28} roughness={0.24} metalness={0.92} />
          </mesh>
          <mesh position={[0, 0.012, 0]}>
            <cylinderGeometry args={[0.075, 0.075, 0.045, 16]} />
            <meshStandardMaterial color="#091526" roughness={0.85} metalness={0.1} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

const PCB_CALLOUTS_16X9: CadCallout[] = [
  {
    id: "pcb_meander",
    anchor3D: [0.35, 0.1, -0.78],
    lx: 1275,
    ly: 185,
    label: "31.25 mm MEANDER ANTENNA",
    sublabel: "FOLDED λ/4 COPPER TRACE (2.4 GHz)",
    accent: "brass",
    revealFrame: 2,
  },
  {
    id: "pcb_quartz",
    anchor3D: [1.18, 0.22, 0.56],
    lx: 1275,
    ly: 705,
    label: "24 MHz QUARTZ CRYSTAL",
    sublabel: "±20 ppm DRIFT · 312.5 μs CLOCK",
    accent: "crimson",
    revealFrame: 4,
  },
  {
    id: "pcb_soc",
    anchor3D: [-0.22, 0.22, 0.56],
    lx: 76,
    ly: 705,
    label: "BLUETOOTH RF TRANSCEIVER",
    sublabel: "1 mW GFSK · 1,600 hops/s KERNEL",
    accent: "brass",
    revealFrame: 6,
  },
];

const PCB_CALLOUTS_9X16: CadCallout[] = [
  {
    id: "vpcb_meander",
    anchor3D: [0.2, 0.1, -0.78],
    lx: 56,
    ly: 215,
    label: "31.25 mm FOLDED ANTENNA",
    sublabel: "QUARTER-WAVE 2.4 GHz TRACE",
    accent: "brass",
    revealFrame: 2,
  },
  {
    id: "vpcb_quartz",
    anchor3D: [1.1, 0.22, 0.56],
    lx: 56,
    ly: 1255,
    label: "28-BIT CLOCK + RF CHIP",
    sublabel: "±10 μs CATCH WINDOW · 1 mW",
    accent: "crimson",
    revealFrame: 4,
  },
];

export const MeanderAntennaCad3D: React.FC<{
  vertical?: boolean;
  focus?: "meander_trace" | "quartz_kernel";
}> = ({ vertical = false, focus = "meander_trace" }) => {
  const rig = vertical
    ? PCB_RIG_9X16
    : focus === "quartz_kernel"
      ? PCB_RIG_16X9_QUARTZ
      : PCB_RIG_16X9_ANTENNA;
  const callouts = vertical ? PCB_CALLOUTS_9X16 : PCB_CALLOUTS_16X9;

  return (
    <AbsoluteFill>
      <CadModel3D
        vertical={vertical}
        cameraFrom={rig.cameraFrom}
        cameraTo={rig.cameraTo}
        target={rig.target}
        fov={rig.fov}
      >
        <MeanderAntennaMesh vertical={vertical} focus={focus} />
      </CadModel3D>
      <CadCalloutOverlay
        vertical={vertical}
        cameraRig={rig}
        groupTransform={pcbGroupTransform(vertical, focus)}
        callouts={callouts}
      />
    </AbsoluteFill>
  );
};

/**
 * 2. v12.5 Photoreal 2.5D Animated Earbud RF Cutaway Stage
 *    Uses our museum-grade cross-sectioned wireless earbud RGBA plate (`cutout_earbud_pcb.png`)
 *    on `obsidian-lab` `#121A26` with live pulsing RF emission rings & crisp architectural leaders
 *    (strictly <= 2 bold boxes inside x <= 840 in 9:16; 3 crisp callouts in 16:9).
 */
export const EarbudCutaway25D: React.FC<{
  vertical?: boolean;
  focus?: "rf_front_end" | "quarter_wave";
}> = ({ vertical = false, focus = "rf_front_end" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const zoom = interpolate(frame, [0, Math.max(45, durationInFrames - 1)], [1.0, 1.045], CLAMP);
  const floatY = Math.sin((frame / 54) * Math.PI * 2) * (vertical ? 7 : 10);
  const wavePhase = (frame % 36) / 36;
  const ringR1 = 36 + wavePhase * 110;
  const ringOp1 = Math.max(0, 0.85 * (1 - wavePhase));
  const wavePhase2 = ((frame + 18) % 36) / 36;
  const ringR2 = 36 + wavePhase2 * 110;
  const ringOp2 = Math.max(0, 0.85 * (1 - wavePhase2));

  if (vertical) {
    return (
      <BlueprintPaper vertical tone="obsidian-lab">
        <div style={{ position: "absolute", top: 152, left: 64, right: 205, zIndex: 5 }}>
          <div
            style={{
              fontFamily: V10_FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: V10_COLORS.brass,
            }}
          >
            5 g WIRELESS EARBUD · RF CUTAWAY
          </div>
          <div
            style={{
              fontFamily: V10_FONTS.condensed,
              fontSize: 52,
              fontWeight: 700,
              lineHeight: 0.96,
              color: "#FFFFFF",
              marginTop: 6,
            }}
          >
            1 mW RADIO INSIDE A BEAN
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: 430,
            left: 56,
            width: 780,
            height: 620,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `translate3d(0px, ${floatY.toFixed(1)}px, 0) scale(${zoom.toFixed(4)})`,
          }}
        >
          <Img
            src={staticFile("media/ep36/cutout_earbud_pcb.png")}
            style={{
              width: 610,
              height: 590,
              objectFit: "contain",
              filter: "drop-shadow(0 24px 44px rgba(2,8,20,0.75))",
            }}
          />
        </div>

        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10 }}
        >
          {/* Live RF Pulse Rings emanating from gold PCB meander antenna */}
          <circle cx={365} cy={590 + floatY} r={ringR1} fill="none" stroke="#F5C84B" strokeWidth={3.5} opacity={ringOp1} />
          <circle cx={365} cy={590 + floatY} r={ringR2} fill="none" stroke="#38BDF8" strokeWidth={3} opacity={ringOp2} />

          {/* Callout 1 (Top-Left, x=64..594, y=346..434) */}
          <line x1={345} y1={434} x2={365} y2={585 + floatY} stroke="#F5C84B" strokeWidth={3} strokeDasharray="8 5" />
          <circle cx={365} cy={585 + floatY} r={8} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2.5} />
          <rect x={64} y={346} width={530} height={88} rx={6} fill="rgba(10,31,58,0.94)" stroke="#F5C84B" strokeWidth={2.5} />
          <text x={84} y={384} fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill="#F5C84B">
            31.25 mm MEANDER ANTENNA
          </text>
          <text x={84} y={416} fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={600} fill="#FFFFFF">
            QUARTER-WAVE 2.4 GHz STRIP
          </text>

          {/* Callout 2 (Bottom-Left, x=64..594, y=1136..1224 — clear of karaoke & x=905!) */}
          <line x1={340} y1={1136} x2={350} y2={745 + floatY} stroke="#FFFFFF" strokeWidth={3} strokeDasharray="8 5" />
          <circle cx={350} cy={745 + floatY} r={8} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2.5} />
          <rect x={64} y={1136} width={530} height={88} rx={6} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2.5} />
          <text x={84} y={1174} fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill="#FFFFFF">
            RF TRANSCEIVER + QUARTZ
          </text>
          <text x={84} y={1206} fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={600} fill="#FFFFFF">
            1,600 hops/s · ±160 kHz GFSK
          </text>
        </svg>
      </BlueprintPaper>
    );
  }

  // Landscape 1920x1080 Photoreal 2.5D Cutaway Stage
  return (
    <BlueprintPaper tone="obsidian-lab">
      <div
        style={{
          position: "absolute",
          top: 54,
          left: 76,
          right: 76,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          zIndex: 5,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: V10_FONTS.mono,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: V10_COLORS.brass,
            }}
          >
            5 g WIRELESS EARBUD · INTERNAL RF HARDWARE CUTAWAY
          </div>
          <div
            style={{
              fontFamily: V10_FONTS.condensed,
              fontSize: 58,
              fontWeight: 700,
              lineHeight: 0.96,
              color: "#FFFFFF",
              marginTop: 6,
            }}
          >
            {focus === "quarter_wave"
              ? "FOLDING A 31.25 mm ANTENNA INTO A BEAN"
              : "1 mW RADIO · 24 MHz CRYSTAL · COIN CELL"}
          </div>
        </div>
        <div
          style={{
            border: "1.5px solid rgba(255,255,255,0.4)",
            background: "rgba(10,31,58,0.85)",
            padding: "6px 14px",
            fontFamily: V10_FONTS.mono,
            fontSize: 14,
            fontWeight: 700,
            color: "#BAE6FD",
          }}
        >
          BPE-36-RF
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 196,
          left: 530,
          width: 860,
          height: 670,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `translate3d(0px, ${floatY.toFixed(1)}px, 0) scale(${zoom.toFixed(4)})`,
        }}
      >
        <Img
          src={staticFile("media/ep36/cutout_earbud_pcb.png")}
          style={{
            width: 660,
            height: 640,
            objectFit: "contain",
            filter: "drop-shadow(0 28px 54px rgba(2,8,20,0.8))",
          }}
        />
      </div>

      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10 }}
      >
        {/* Live Pulsing 2.4 GHz Emission Arcs from Gold Meander Trace */}
        <circle cx={862} cy={386 + floatY} r={ringR1} fill="none" stroke="#F5C84B" strokeWidth={3.5} opacity={ringOp1} />
        <circle cx={862} cy={386 + floatY} r={ringR2} fill="none" stroke="#38BDF8" strokeWidth={3} opacity={ringOp2} />

        {/* Callout 1: Top-Left — 31.25 mm Gold Meander Antenna */}
        <line x1={570} y1={280} x2={842} y2={386 + floatY} stroke="#F5C84B" strokeWidth={2.8} strokeDasharray="8 5" />
        <circle cx={842} cy={386 + floatY} r={7} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2.5} />
        <rect x={80} y={236} width={490} height={84} rx={5} fill="rgba(10,31,58,0.94)" stroke="#F5C84B" strokeWidth={2.2} />
        <text x={98} y={270} fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#F5C84B">
          31.25 mm MEANDER TRACE (λ/4)
        </text>
        <text x={98} y={300} fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={600} fill="#FFFFFF">
          12.5 cm FULL WAVE FOLDED ON FR-4 PCB
        </text>

        {/* Callout 2: Bottom-Left — Quartz + RF SoC */}
        <line x1={570} y1={720} x2={826} y2={530 + floatY} stroke="#FFFFFF" strokeWidth={2.8} strokeDasharray="8 5" />
        <circle cx={826} cy={530 + floatY} r={7} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2.5} />
        <rect x={80} y={678} width={490} height={84} rx={5} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2.2} />
        <text x={98} y={712} fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
          24 MHz CRYSTAL + HOPPING SoC
        </text>
        <text x={98} y={742} fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={600} fill="#FFFFFF">
          1 mW GFSK (±160 kHz) · ±20 ppm SYNC
        </text>

        {/* Callout 3: Top-Right — Coin Cell + Acoustic Driver */}
        <line x1={1340} y1={488} x2={1065} y2={550 + floatY} stroke="#38BDF8" strokeWidth={2.8} strokeDasharray="8 5" />
        <circle cx={1065} cy={550 + floatY} r={7} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2.5} />
        <rect x={1340} y={446} width={500} height={84} rx={5} fill="rgba(10,31,58,0.94)" stroke="#38BDF8" strokeWidth={2.2} />
        <text x={1358} y={480} fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#7DD3FC">
          COIN CELL + VOICE-COIL DRIVER
        </text>
        <text x={1358} y={510} fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={600} fill="#FFFFFF">
          AFH CUTS RETRIES TO SAVE BATTERY
        </text>

        <SvgLabelPill tone="navy" x={960} y={968} text="12.5 cm RADIO WAVE CAPTURED BY A 31.25 mm ZIGZAG COPPER STRIP" fontSize={17} />
      </svg>
    </BlueprintPaper>
  );
};
