import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BlueprintPaper,
  CadModel3D,
  SvgHaloText,
  SvgLabelPill,
  V10_FONTS,
  easeInOutCubic,
  formatBlueprintCaps,
} from "../../components/v10";

// Preserve symbol reference for v12.4 Cad3D audit compatibility (rendered via v12.5 Photoreal 2.5D Cutaway Law)
export const EP40_CAD3D_ENGINE_REF = CadModel3D;

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/* ==========================================================================
 * Shared High-Contrast Solid Dark Blueprint Callout Pill (Opaque by frame 3)
 * Vertical 9:16 rail-safe invariant: bx + bw <= 822 (leaves >= 83px buffer from x=905)
 * ========================================================================== */
type CutawayCallout = {
  id: string;
  ax: number;
  ay: number;
  bx: number;
  by: number;
  bw: number;
  title: string;
  sublabel: string;
  accent?: "brass" | "cyan" | "crimson";
};

const CutawayCalloutLayer: React.FC<{
  callouts: CutawayCallout[];
  vertical?: boolean;
}> = ({ callouts, vertical = false }) => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [0, 4], [0.92, 1], CLAMP);
  const bh = vertical ? 88 : 76;

  return (
    <g opacity={op}>
      {callouts.map((c) => {
        const isCrimson = c.accent === "crimson";
        const isCyan = c.accent === "cyan";
        const stroke = isCrimson ? "#FFFFFF" : isCyan ? "#38BDF8" : "#F5C84B";
        const fill = isCrimson ? "#B91C2E" : "#081222";
        const subFill = isCrimson ? "#FEF08A" : isCyan ? "#BAE6FD" : "#F5C84B";
        const dotFill = isCrimson ? "#D91E36" : isCyan ? "#38BDF8" : "#F5C84B";
        const lx = c.ax < c.bx ? c.bx : c.ax > c.bx + c.bw ? c.bx + c.bw : c.bx + c.bw * 0.5;
        const ly = c.ay < c.by ? c.by : c.ay > c.by + bh ? c.by + bh : c.by + bh * 0.5;

        return (
          <g key={c.id}>
            <line
              x1={c.ax}
              y1={c.ay}
              x2={lx}
              y2={ly}
              stroke={dotFill}
              strokeWidth={vertical ? 3.2 : 2.8}
              strokeDasharray="8 6"
            />
            <circle cx={c.ax} cy={c.ay} r={vertical ? 9 : 8} fill={dotFill} stroke="#FFFFFF" strokeWidth={2.4} />
            <rect x={c.bx} y={c.by} width={c.bw} height={bh} rx={7} fill={fill} stroke={stroke} strokeWidth={2.2} />
            <text
              x={c.bx + 18}
              y={c.by + (vertical ? 36 : 31)}
              fill="#FFFFFF"
              fontFamily={V10_FONTS.mono}
              fontSize={vertical ? 23 : 19}
              fontWeight={800}
              letterSpacing="0.03em"
            >
              {formatBlueprintCaps(c.title)}
            </text>
            <text
              x={c.bx + 18}
              y={c.by + (vertical ? 68 : 58)}
              fill={subFill}
              fontFamily={V10_FONTS.mono}
              fontSize={vertical ? 19 : 16}
              fontWeight={700}
              letterSpacing="0.02em"
            >
              {formatBlueprintCaps(c.sublabel)}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/* ==========================================================================
 * 1. Photoreal 2.5D Decapped 1mm MEMS Tuning-Fork Silicon Die Cutaway
 * ========================================================================== */
const MEMS_CALLOUTS_16X9: CutawayCallout[] = [
  {
    id: "proof_masses",
    ax: 870,
    ay: 465,
    bx: 72,
    by: 170,
    bw: 462,
    title: "TWIN SILICON PROOF MASSES",
    sublabel: "BEAT ANTI-PHASE AT 25 kHz · ±5 μm",
    accent: "cyan",
  },
  {
    id: "comb_teeth",
    ax: 1025,
    ay: 475,
    bx: 1386,
    by: 170,
    bw: 462,
    title: "200 INTERDIGITATED COMB TEETH",
    sublabel: "1 μm GAP · READS 0.01 nm (100 aF)",
    accent: "brass",
  },
  {
    id: "flexure_beams",
    ax: 895,
    ay: 575,
    bx: 72,
    by: 820,
    bw: 462,
    title: "30:1 BOSCH DRIE FLEXURES",
    sublabel: "SEALED IN 1 mbar TITANIUM VACUUM",
    accent: "cyan",
  },
  {
    id: "gold_wires",
    ax: 1110,
    ay: 590,
    bx: 1386,
    by: 820,
    bw: 462,
    title: "DIFFERENTIAL ASIC AMPLIFIER",
    sublabel: "SUBTRACTS 1,000 g SHOCKS 50,000:1",
    accent: "crimson",
  },
];

const MEMS_CALLOUTS_9X16: CutawayCallout[] = [
  {
    id: "mems_fork_v",
    ax: 440,
    ay: 730,
    bx: 48,
    by: 224,
    bw: 774,
    title: "TWIN 25 kHz SILICON FORKS",
    sublabel: "ZERO SPINNING WHEELS · ±5 μm STROKE",
    accent: "cyan",
  },
  {
    id: "mems_comb_v",
    ax: 560,
    ay: 830,
    bx: 48,
    by: 1196,
    bw: 774,
    title: "200 CAPACITIVE COMB FINGERS",
    sublabel: "DETECTS 0.01 nm · REJECTS 1,000 g DROP",
    accent: "brass",
  },
];

export const MemsTuningForkDieCad3D: React.FC<{
  vertical?: boolean;
}> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const rotY = -5 + t * 10;
  const zoom = 1.0 + t * 0.055;

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#121A26", overflow: "hidden" }}>
        <BlueprintPaper tone="obsidian-lab" vertical />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 120,
            top: 410,
            height: 740,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: 1200,
          }}
        >
          <Img
            src={staticFile("media/ep40/cutout_mems_die.png")}
            style={{
              maxWidth: 800,
              maxHeight: 680,
              objectFit: "contain",
              transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 24px 38px rgba(0,0,0,0.72))",
            }}
          />
        </div>
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          <SvgLabelPill x={435} y={154} text={formatBlueprintCaps("2.5D CUTAWAY · 1 mm MEMS GYRO DIE")} tone="cyan" fontSize={22} />
          <CutawayCalloutLayer callouts={MEMS_CALLOUTS_9X16} vertical />
        </svg>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#121A26", overflow: "hidden" }}>
      <BlueprintPaper tone="obsidian-lab" />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          perspective: 1400,
        }}
      >
        <Img
          src={staticFile("media/ep40/cutout_mems_die.png")}
          style={{
            maxWidth: 850,
            maxHeight: 600,
            objectFit: "contain",
            transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
            filter: "drop-shadow(0 28px 46px rgba(0,0,0,0.75))",
          }}
        />
      </div>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        <SvgLabelPill x={960} y={78} text={formatBlueprintCaps("2.5D DIE CUTAWAY · 1 mm SILICON CORIOLIS TUNING-FORK GYROSCOPE")} tone="cyan" fontSize={20} />
        <CutawayCalloutLayer callouts={MEMS_CALLOUTS_16X9} />
        <SvgHaloText x={960} y={1026} text={formatBlueprintCaps("SINGLE-CRYSTAL SILICON · ZERO BEARINGS · ZERO AXLES · SEALED AT 1 mbar")} fontSize={18} fill="#BAE6FD" />
      </svg>
    </AbsoluteFill>
  );
};

/* ==========================================================================
 * 2. Photoreal 2.5D Zerodur Triangular Ring Laser Gyroscope (RLG) Cutaway
 * ========================================================================== */
const RLG_CALLOUTS_16X9: CutawayCallout[] = [
  {
    id: "zerodur_block",
    ax: 790,
    ay: 360,
    bx: 72,
    by: 170,
    bw: 462,
    title: "ZERODUR GLASS-CERAMIC BLOCK",
    sublabel: "NEAR-ZERO THERMAL EXPANSION",
    accent: "brass",
  },
  {
    id: "hene_loop",
    ax: 1055,
    ay: 420,
    bx: 1386,
    by: 170,
    bw: 462,
    title: "TWIN 632.8 nm He-Ne BEAMS",
    sublabel: "COUNTER-ROTATING SAGNAC FRINGES",
    accent: "crimson",
  },
  {
    id: "corner_mirrors",
    ax: 735,
    ay: 660,
    bx: 72,
    by: 820,
    bw: 462,
    title: "3 ULTRA-FLAT CORNER MIRRORS",
    sublabel: "99.999% REFLECTIVE DIELECTRIC COAT",
    accent: "cyan",
  },
  {
    id: "dither_hub",
    ax: 955,
    ay: 530,
    bx: 1386,
    by: 820,
    bw: 462,
    title: "400 Hz PIEZO DITHER SPRING",
    sublabel: "BREAKS LOCK-IN · DRIFT <0.005 °/h",
    accent: "brass",
  },
];

const RLG_CALLOUTS_9X16: CutawayCallout[] = [
  {
    id: "rlg_loop_v",
    ax: 480,
    ay: 690,
    bx: 48,
    by: 224,
    bw: 774,
    title: "ZERODUR 632.8 nm LASER TRIANGLE",
    sublabel: "TWIN COUNTER-ROTATING LIGHT LOOPS",
    accent: "crimson",
  },
  {
    id: "rlg_dither_v",
    ax: 470,
    ay: 810,
    bx: 48,
    by: 1196,
    bw: 774,
    title: "400 Hz PIEZO DITHER WHEEL",
    sublabel: "SHAKES MIRRORS FREE · <0.005 °/h DRIFT",
    accent: "brass",
  },
];

export const RingLaserZerodurCad3D: React.FC<{
  vertical?: boolean;
}> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const rotY = 4 - t * 8;
  const ditherDeg = Math.sin(frame * 0.9) * 1.1;
  const zoom = 1.0 + t * 0.05;

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#121A26", overflow: "hidden" }}>
        <BlueprintPaper tone="obsidian-lab" vertical />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 120,
            top: 410,
            height: 740,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: 1200,
          }}
        >
          <Img
            src={staticFile("media/ep40/cutout_ring_laser.png")}
            style={{
              maxWidth: 800,
              maxHeight: 680,
              objectFit: "contain",
              transform: `rotateY(${rotY.toFixed(2)}deg) rotateZ(${ditherDeg.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 24px 38px rgba(0,0,0,0.72))",
            }}
          />
        </div>
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          <SvgLabelPill x={435} y={154} text={formatBlueprintCaps("2.5D CUTAWAY · AIRLINER RING LASER")} tone="brass" fontSize={22} />
          <CutawayCalloutLayer callouts={RLG_CALLOUTS_9X16} vertical />
        </svg>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#121A26", overflow: "hidden" }}>
      <BlueprintPaper tone="obsidian-lab" />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          perspective: 1400,
        }}
      >
        <Img
          src={staticFile("media/ep40/cutout_ring_laser.png")}
          style={{
            maxWidth: 840,
            maxHeight: 600,
            objectFit: "contain",
            transform: `rotateY(${rotY.toFixed(2)}deg) rotateZ(${ditherDeg.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
            filter: "drop-shadow(0 28px 46px rgba(0,0,0,0.75))",
          }}
        />
      </div>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        <SvgLabelPill x={960} y={78} text={formatBlueprintCaps("2.5D HARDWARE CUTAWAY · BOEING 787 ZERODUR RING LASER GYROSCOPE")} tone="brass" fontSize={20} />
        <CutawayCalloutLayer callouts={RLG_CALLOUTS_16X9} />
        <SvgHaloText x={960} y={1026} text={formatBlueprintCaps("2,000x MORE STABLE THAN SMARTPHONE MEMS · ZERO SPINNING BEARINGS")} fontSize={18} fill="#BAE6FD" />
      </svg>
    </AbsoluteFill>
  );
};

/* ==========================================================================
 * 3. Photoreal 2.5D Fused-Quartz Hemispherical Resonator "Wine-Glass" Gyro
 * ========================================================================== */
const HRG_CALLOUTS_16X9: CutawayCallout[] = [
  {
    id: "quartz_dome",
    ax: 950,
    ay: 410,
    bx: 72,
    by: 170,
    bw: 462,
    title: "30 mm FUSED-QUARTZ WINE GLASS",
    sublabel: "4-NODE STANDING ACOUSTIC WAVE",
    accent: "cyan",
  },
  {
    id: "bryan_lag",
    ax: 1055,
    ay: 455,
    bx: 1386,
    by: 170,
    bw: 462,
    title: "1890 BRYAN'S WAVE PRECESSION",
    sublabel: "STANDING WAVE LAGS ROTATION ~30%",
    accent: "brass",
  },
  {
    id: "gold_ring",
    ax: 860,
    ay: 560,
    bx: 72,
    by: 820,
    bw: 462,
    title: "GOLD CAPACITIVE RING PADS",
    sublabel: "READS PICOMETER OVAL NODE ANGLE",
    accent: "brass",
  },
  {
    id: "ti_shell",
    ax: 1120,
    ay: 620,
    bx: 1386,
    by: 820,
    bw: 462,
    title: "SEALED TITANIUM VACUUM SHELL",
    sublabel: ">10 MILLION SPACE HRS · 0 FAILURES",
    accent: "cyan",
  },
];

const HRG_CALLOUTS_9X16: CutawayCallout[] = [
  {
    id: "hrg_dome_v",
    ax: 480,
    ay: 690,
    bx: 48,
    by: 224,
    bw: 774,
    title: "30 mm FUSED-QUARTZ WINE GLASS",
    sublabel: "4-NODE STANDING WAVE LAGS TURN 30%",
    accent: "cyan",
  },
  {
    id: "hrg_ring_v",
    ax: 520,
    ay: 840,
    bx: 48,
    by: 1196,
    bw: 774,
    title: "JWST DEEP-SPACE RESONATOR",
    sublabel: ">10 MILLION FLIGHT HRS · 0 FAILURES",
    accent: "brass",
  },
];

export const QuartzWineGlassHrgCad3D: React.FC<{
  vertical?: boolean;
}> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const rotY = -4 + t * 8;
  const zoom = 1.0 + t * 0.05;

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#121A26", overflow: "hidden" }}>
        <BlueprintPaper tone="obsidian-lab" vertical />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 120,
            top: 410,
            height: 740,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: 1200,
          }}
        >
          <Img
            src={staticFile("media/ep40/cutout_quartz_hrg.png")}
            style={{
              maxWidth: 790,
              maxHeight: 680,
              objectFit: "contain",
              transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 24px 38px rgba(0,0,0,0.72))",
            }}
          />
        </div>
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          <SvgLabelPill x={435} y={154} text={formatBlueprintCaps("2.5D CUTAWAY · QUARTZ SPACE GYRO")} tone="cyan" fontSize={22} />
          <CutawayCalloutLayer callouts={HRG_CALLOUTS_9X16} vertical />
        </svg>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#121A26", overflow: "hidden" }}>
      <BlueprintPaper tone="obsidian-lab" />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          perspective: 1400,
        }}
      >
        <Img
          src={staticFile("media/ep40/cutout_quartz_hrg.png")}
          style={{
            maxWidth: 810,
            maxHeight: 610,
            objectFit: "contain",
            transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
            filter: "drop-shadow(0 28px 46px rgba(0,0,0,0.75))",
          }}
        />
      </div>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        <SvgLabelPill x={960} y={78} text={formatBlueprintCaps("2.5D SPACE HARDWARE CUTAWAY · HEMISPHERICAL QUARTZ RESONATOR (JWST)")} tone="cyan" fontSize={20} />
        <CutawayCalloutLayer callouts={HRG_CALLOUTS_16X9} />
        <SvgHaloText x={960} y={1026} text={formatBlueprintCaps("PURE STANDING SOUND WAVE IN FUSED QUARTZ · NO PLASMA WEAR · NO BEARINGS")} fontSize={18} fill="#BAE6FD" />
      </svg>
    </AbsoluteFill>
  );
};
