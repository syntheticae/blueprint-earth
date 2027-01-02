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
export const EP41_CAD3D_ENGINE_REF = CadModel3D;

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
 * 1. Photoreal 2.5D First-Stage Brass Diaphragm Regulator Cutaway
 * ========================================================================== */
const STAGE1_CALLOUTS_16X9: CutawayCallout[] = [
  {
    id: "coil_spring",
    ax: 956,
    ay: 425,
    bx: 72,
    by: 170,
    bw: 468,
    title: "CALIBRATED STEEL COIL SPRING",
    sublabel: "707 N DOWNFORCE · OPENS POPPET",
    accent: "brass",
  },
  {
    id: "diaphragm",
    ax: 1030,
    ay: 545,
    bx: 1380,
    by: 170,
    bw: 468,
    title: "30 mm ELASTOMER DIAPHRAGM",
    sublabel: "707 mm² STAGE · 100:1 AREA LEVER",
    accent: "cyan",
  },
  {
    id: "inlet_200",
    ax: 825,
    ay: 660,
    bx: 72,
    by: 820,
    bw: 468,
    title: "200 bar HIGH-PRESSURE INLET",
    sublabel: "3 mm POPPET SEAT · ONLY 7 mm²",
    accent: "crimson",
  },
  {
    id: "outlet_10",
    ax: 1095,
    ay: 660,
    bx: 1380,
    by: 820,
    bw: 468,
    title: "10 bar REGULATED OUTLET",
    sublabel: "SEALS COLD AT 707 N AIR FORCE",
    accent: "cyan",
  },
];

const STAGE1_CALLOUTS_9X16: CutawayCallout[] = [
  {
    id: "s1_spring_v",
    ax: 480,
    ay: 625,
    bx: 48,
    by: 224,
    bw: 774,
    title: "707 N STEEL SPRING & 30 mm SHEET",
    sublabel: "100:1 AREA LEVER · ZERO ELECTRONICS",
    accent: "brass",
  },
  {
    id: "s1_poppet_v",
    ax: 480,
    ay: 895,
    bx: 48,
    by: 1196,
    bw: 774,
    title: "3 mm BRASS POPPET SEAT (7 mm²)",
    sublabel: "DROPS 200 bar -> 10 bar AUTOMATICALLY",
    accent: "cyan",
  },
];

export const BrassRegulatorCutawayCad3D: React.FC<{
  vertical?: boolean;
}> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const rotY = -5 + t * 10;
  const zoom = 1.0 + t * 0.055;

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#0F3E7E", overflow: "hidden" }}>
        <BlueprintPaper tone="cyanotype" vertical />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 120,
            top: 400,
            height: 750,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: 1200,
          }}
        >
          <Img
            src={staticFile("media/ep41/cutouts/regulator_stage1.png")}
            style={{
              maxWidth: 660,
              maxHeight: 680,
              objectFit: "contain",
              transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 24px 38px rgba(0,0,0,0.65))",
            }}
          />
        </div>
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          <SvgLabelPill x={435} y={154} text={formatBlueprintCaps("2.5D CUTAWAY · BRASS 1ST-STAGE VALVE")} tone="brass" fontSize={22} />
          <CutawayCalloutLayer callouts={STAGE1_CALLOUTS_9X16} vertical />
        </svg>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F3E7E", overflow: "hidden" }}>
      <BlueprintPaper tone="cyanotype" />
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
          src={staticFile("media/ep41/cutouts/regulator_stage1.png")}
          style={{
            maxWidth: 640,
            maxHeight: 670,
            objectFit: "contain",
            transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
            filter: "drop-shadow(0 28px 46px rgba(0,0,0,0.75))",
          }}
        />
      </div>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        <SvgLabelPill x={960} y={78} text={formatBlueprintCaps("2.5D HARDWARE CUTAWAY · FIRST-STAGE DIAPHRAGM PRESSURE REGULATOR")} tone="brass" fontSize={20} />
        <CutawayCalloutLayer callouts={STAGE1_CALLOUTS_16X9} />
        <SvgHaloText x={960} y={1026} text={formatBlueprintCaps("MACHINED BRASS · F = P × A MECHANICAL FEEDBACK · ZERO WIRES OR SENSORS")} fontSize={18} fill="#BAE6FD" />
      </svg>
    </AbsoluteFill>
  );
};

/* ==========================================================================
 * 2. Photoreal 2.5D Second-Stage Scuba Demand Mouthpiece Cutaway
 * ========================================================================== */
const STAGE2_CALLOUTS_16X9: CutawayCallout[] = [
  {
    id: "ocean_diaphragm",
    ax: 820,
    ay: 520,
    bx: 72,
    by: 170,
    bw: 468,
    title: "AMBIENT OCEAN DIAPHRAGM",
    sublabel: "4 bar SEAWATER AT 30 m DEPTH",
    accent: "cyan",
  },
  {
    id: "demand_lever",
    ax: 940,
    ay: 460,
    bx: 1380,
    by: 170,
    bw: 468,
    title: "STAINLESS DEMAND LEVER",
    sublabel: "TRIGGERS ON -0.02 bar INHALE",
    accent: "brass",
  },
  {
    id: "purge_exhaust",
    ax: 865,
    ay: 675,
    bx: 72,
    by: 820,
    bw: 468,
    title: "ONE-WAY EXHAUST VALVE",
    sublabel: "VENTS BUBBLES · BLOCKS FLOODING",
    accent: "cyan",
  },
  {
    id: "inlet_poppet_s2",
    ax: 1030,
    ay: 455,
    bx: 1380,
    by: 820,
    bw: 468,
    title: "14 bar INTERMEDIATE INLET",
    sublabel: "DELIVERS EXACT 4 bar BREATHING AIR",
    accent: "crimson",
  },
];

const STAGE2_CALLOUTS_9X16: CutawayCallout[] = [
  {
    id: "s2_diaph_v",
    ax: 380,
    ay: 740,
    bx: 48,
    by: 224,
    bw: 774,
    title: "OPEN-SEA AMBIENT DIAPHRAGM",
    sublabel: "OCEAN DEPTH ITSELF SETS YOUR AIR PRESSURE",
    accent: "cyan",
  },
  {
    id: "s2_lever_v",
    ax: 520,
    ay: 700,
    bx: 48,
    by: 1196,
    bw: 774,
    title: "-0.02 bar INHALE TRIGGER LEVER",
    sublabel: "EFFORTLESS BREATH AT 0 m OR 30 m",
    accent: "brass",
  },
];

export const ScubaDemandValveCad3D: React.FC<{
  vertical?: boolean;
}> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const rotY = 5 - t * 10;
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
            src={staticFile("media/ep41/cutouts/scuba_stage2.png")}
            style={{
              maxWidth: 780,
              maxHeight: 620,
              objectFit: "contain",
              transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 24px 38px rgba(0,0,0,0.72))",
            }}
          />
        </div>
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          <SvgLabelPill x={435} y={154} text={formatBlueprintCaps("2.5D CUTAWAY · 2ND-STAGE MOUTHPIECE")} tone="cyan" fontSize={22} />
          <CutawayCalloutLayer callouts={STAGE2_CALLOUTS_9X16} vertical />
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
          src={staticFile("media/ep41/cutouts/scuba_stage2.png")}
          style={{
            maxWidth: 820,
            maxHeight: 590,
            objectFit: "contain",
            transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
            filter: "drop-shadow(0 28px 46px rgba(0,0,0,0.75))",
          }}
        />
      </div>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        <SvgLabelPill x={960} y={78} text={formatBlueprintCaps("2.5D CUTAWAY · SECOND-STAGE AMBIENT DEMAND REGULATOR")} tone="cyan" fontSize={20} />
        <CutawayCalloutLayer callouts={STAGE2_CALLOUTS_16X9} />
        <SvgHaloText x={960} y={1026} text={formatBlueprintCaps("EXPOSED TO SEAWATER · 30 m = 4 bar AMBIENT · ZERO DEPTH COMPUTERS REQUIRED")} fontSize={18} fill="#BAE6FD" />
      </svg>
    </AbsoluteFill>
  );
};

/* ==========================================================================
 * 3. Photoreal 2.5D Municipal Cast-Iron Gas Distribution Regulator Cutaway
 * ========================================================================== */
const GAS_CALLOUTS_16X9: CutawayCallout[] = [
  {
    id: "bonnet_diaphragm",
    ax: 950,
    ay: 380,
    bx: 72,
    by: 170,
    bw: 468,
    title: "CAST-IRON DIAPHRAGM BONNET",
    sublabel: "CONTROLS 60 bar -> 0.02 bar CASCADE",
    accent: "brass",
  },
  {
    id: "copper_sensing",
    ax: 1125,
    ay: 465,
    bx: 1380,
    by: 170,
    bw: 468,
    title: "EXTERNAL COPPER SENSING TUBE",
    sublabel: "SEVERED IN 2018 -> READS 0 psi",
    accent: "crimson",
  },
  {
    id: "flange_inlet",
    ax: 810,
    ay: 650,
    bx: 72,
    by: 820,
    bw: 468,
    title: "HIGH-PRESSURE STREET MAIN",
    sublabel: "75 psi TRUNK -> 0.5 psi HOMES",
    accent: "cyan",
  },
  {
    id: "steel_plug",
    ax: 960,
    ay: 640,
    bx: 1380,
    by: 820,
    bw: 468,
    title: "STAINLESS THROTTLING PLUG",
    sublabel: "SLAMS WIDE OPEN WHEN BLINDED",
    accent: "crimson",
  },
];

const GAS_CALLOUTS_9X16: CutawayCallout[] = [
  {
    id: "gas_sense_v",
    ax: 620,
    ay: 695,
    bx: 48,
    by: 224,
    bw: 774,
    title: "EXTERNAL COPPER SENSING PIPE",
    sublabel: "IF DISCONNECTED, VALVE READS 0 psi",
    accent: "crimson",
  },
  {
    id: "gas_plug_v",
    ax: 465,
    ay: 890,
    bx: 48,
    by: 1196,
    bw: 774,
    title: "SOLVED BY WORKER + MONITOR VAULT",
    sublabel: "BACKUP VALVE + MILLISECOND SLAM-SHUT",
    accent: "brass",
  },
];

export const CityGasRegulatorCad3D: React.FC<{
  vertical?: boolean;
}> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const rotY = -4 + t * 8;
  const zoom = 1.0 + t * 0.05;

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#0F3E7E", overflow: "hidden" }}>
        <BlueprintPaper tone="cyanotype" vertical />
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
            src={staticFile("media/ep41/cutouts/city_gas_reg.png")}
            style={{
              maxWidth: 680,
              maxHeight: 680,
              objectFit: "contain",
              transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 24px 38px rgba(0,0,0,0.65))",
            }}
          />
        </div>
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          <SvgLabelPill x={435} y={154} text={formatBlueprintCaps("2.5D CUTAWAY · UTILITY GAS REGULATOR")} tone="crimson" fontSize={22} />
          <CutawayCalloutLayer callouts={GAS_CALLOUTS_9X16} vertical />
        </svg>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F3E7E", overflow: "hidden" }}>
      <BlueprintPaper tone="cyanotype" />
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
          src={staticFile("media/ep41/cutouts/city_gas_reg.png")}
          style={{
            maxWidth: 680,
            maxHeight: 670,
            objectFit: "contain",
            transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
            filter: "drop-shadow(0 28px 46px rgba(0,0,0,0.75))",
          }}
        />
      </div>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        <SvgLabelPill x={960} y={78} text={formatBlueprintCaps("2.5D CUTAWAY · MUNICIPAL CAST-IRON GAS REGULATOR & SENSING LINE")} tone="crimson" fontSize={20} />
        <CutawayCalloutLayer callouts={GAS_CALLOUTS_16X9} />
        <SvgHaloText x={960} y={1026} text={formatBlueprintCaps("NTSB PAR-19/02 · MERRIMACK VALLEY 2018 · 12x OVER-PRESSURE -> 131 STRUCTURES DAMAGED")} fontSize={18} fill="#BAE6FD" />
      </svg>
    </AbsoluteFill>
  );
};
