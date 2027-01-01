import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BlueprintPaper,
  CadModel3D,
  SvgHaloText,
  SvgLabelPill,
  V10_FONTS,
  easeInOutCubic,
} from "../../components/v10";

// Preserve symbol reference for v12.4 Cad3D audit compatibility (rendered via v12.5 Photoreal 2.5D Cutaway Law)
export const EP39_CAD3D_ENGINE_REF = CadModel3D;

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/* ==========================================================================
 * Shared High-Contrast Solid Dark Blueprint Callout Pill (Opaque by frame 3)
 * Vertical 9:16 rail-safe invariant: bx + bw <= 830 (leaves >= 75px buffer from x=905)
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
  const op = interpolate(frame, [0, 4], [0.9, 1], CLAMP);
  const bh = vertical ? 88 : 74;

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
              letterSpacing="0.04em"
            >
              {c.title}
            </text>
            <text
              x={c.bx + 18}
              y={c.by + (vertical ? 68 : 57)}
              fill={subFill}
              fontFamily={V10_FONTS.mono}
              fontSize={vertical ? 19 : 15.5}
              fontWeight={700}
              letterSpacing="0.03em"
            >
              {c.sublabel}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/* ==========================================================================
 * 1. Photoreal 2.5D Chernobyl New Safe Confinement Full Arch Cutaway
 * ========================================================================== */
const ARCH_CALLOUTS_16X9: CutawayCallout[] = [
  {
    id: "truss_shell",
    ax: 820,
    ay: 315,
    bx: 76,
    by: 172,
    bw: 454,
    title: "25,000 t TUBULAR STEEL ARCH",
    sublabel: "108 m TALL · 257 m SPAN · 162 m LONG",
    accent: "cyan",
  },
  {
    id: "bridge_cranes",
    ax: 1005,
    ay: 418,
    bx: 1390,
    by: 172,
    bw: 454,
    title: "2x 50 t ROBOTIC BRIDGE CRANES",
    sublabel: "96 m CEILING GIRDERS · REMOTE SHEARS",
    accent: "brass",
  },
  {
    id: "old_sarcophagus",
    ax: 910,
    ay: 575,
    bx: 76,
    by: 822,
    bw: 454,
    title: "1986 REACTOR 4 SARCOPHAGUS",
    sublabel: "200 t FUEL CORIUM · 30 t HOT DUST",
    accent: "crimson",
  },
  {
    id: "guide_rails",
    ax: 1120,
    ay: 735,
    bx: 1390,
    by: 822,
    bw: 454,
    title: "CONCRETE SKID FOUNDATION",
    sublabel: "327 m SLIDE TRACK · 25 m CONCRETE PILES",
    accent: "cyan",
  },
];

const ARCH_CALLOUTS_9X16: CutawayCallout[] = [
  {
    id: "arch_v",
    ax: 480,
    ay: 660,
    bx: 48,
    by: 224,
    bw: 774,
    title: "36,000 t NEW SAFE CONFINEMENT",
    sublabel: "108 m TALL · SWALLOWS STATUE OF LIBERTY",
    accent: "cyan",
  },
  {
    id: "cranes_v",
    ax: 560,
    ay: 890,
    bx: 48,
    by: 1196,
    bw: 774,
    title: "ENCLOSES 1986 UNIT 4 RUINS",
    sublabel: "TWIN 50 t CRANES DISMANTLE FROM ABOVE",
    accent: "brass",
  },
];

export const ChernobylArchCutawayCad3D: React.FC<{
  vertical?: boolean;
  focus?: "arch" | "cranes";
}> = ({ vertical = false, focus = "arch" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const rotY = focus === "cranes" ? 4 - t * 8 : -5 + t * 9;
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
            src={staticFile("media/ep39/cutout_nsc_arch.png")}
            style={{
              maxWidth: 810,
              maxHeight: 700,
              objectFit: "contain",
              transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 24px 38px rgba(0,0,0,0.7))",
            }}
          />
        </div>
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          <SvgLabelPill x={435} y={154} text="2.5D CUTAWAY · CHERNOBYL MEGA-ARCH" tone="cyan" fontSize={22} />
          <CutawayCalloutLayer callouts={ARCH_CALLOUTS_9X16} vertical />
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
          src={staticFile("media/ep39/cutout_nsc_arch.png")}
          style={{
            maxWidth: 880,
            maxHeight: 620,
            objectFit: "contain",
            transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
            filter: "drop-shadow(0 28px 46px rgba(0,0,0,0.75))",
          }}
        />
      </div>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        <SvgLabelPill x={960} y={78} text="2.5D HARDWARE CUTAWAY · CHERNOBYL NEW SAFE CONFINEMENT (36,000 t)" tone="cyan" fontSize={20} />
        <CutawayCalloutLayer callouts={ARCH_CALLOUTS_16X9} />
        <SvgHaloText x={960} y={1026} text="ASSEMBLED 327 m WEST IN 2 HALVES · SLID INTACT OVER 1986 REACTOR 4 IN NOVEMBER 2016" fontSize={18} fill="#BAE6FD" />
      </svg>
    </AbsoluteFill>
  );
};

/* ==========================================================================
 * 2. Photoreal 2.5D PTFE Teflon Skid Shoe & Hydraulic Push Jack Cutaway
 * ========================================================================== */
const SKID_CALLOUTS_16X9: CutawayCallout[] = [
  {
    id: "skid_shoe",
    ax: 905,
    ay: 360,
    bx: 76,
    by: 172,
    bw: 454,
    title: "700-TON STEEL SKID SHOE",
    sublabel: "116 SHOES CARRY 36,000 t ARCH LOAD",
    accent: "cyan",
  },
  {
    id: "ptfe_pad",
    ax: 915,
    ay: 535,
    bx: 76,
    by: 822,
    bw: 454,
    title: "PURE WHITE PTFE TEFLON PAD",
    sublabel: "SLIDES ON STAINLESS · μ = 0.04",
    accent: "brass",
  },
  {
    id: "hyd_jack",
    ax: 1125,
    ay: 565,
    bx: 1390,
    by: 172,
    bw: 454,
    title: "224 SYNCED HYDRAULIC JACKS",
    sublabel: "INCHWORM GRIP · 60 cm PER STROKE",
    accent: "brass",
  },
  {
    id: "concrete_rail",
    ax: 815,
    ay: 690,
    bx: 1390,
    by: 822,
    bw: 454,
    title: "STAINLESS-CLAD GUIDE BEAM",
    sublabel: "REBAR CONCRETE ON 25 m DEEP PILES",
    accent: "crimson",
  },
];

const SKID_CALLOUTS_9X16: CutawayCallout[] = [
  {
    id: "ptfe_v",
    ax: 440,
    ay: 775,
    bx: 48,
    by: 224,
    bw: 774,
    title: "116 PTFE TEFLON SKID SHOES",
    sublabel: "CUTS DRAG 17.5x · 25,200 t -> 1,440 t",
    accent: "brass",
  },
  {
    id: "jack_v",
    ax: 615,
    ay: 840,
    bx: 48,
    by: 1196,
    bw: 774,
    title: "224 HYDRAULIC PUSH JACKS",
    sublabel: "MILLIMETER LASER SYNC · 60 cm/STROKE",
    accent: "cyan",
  },
];

export const ChernobylPtfeSkidCad3D: React.FC<{
  vertical?: boolean;
}> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const rotY = -4 + t * 8;
  const slideX = Math.sin(t * Math.PI) * 14;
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
            src={staticFile("media/ep39/cutout_ptfe_skid.png")}
            style={{
              maxWidth: 810,
              maxHeight: 690,
              objectFit: "contain",
              transform: `rotateY(${rotY.toFixed(2)}deg) translateX(${slideX.toFixed(1)}px) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 24px 38px rgba(0,0,0,0.72))",
            }}
          />
        </div>
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          <SvgLabelPill x={435} y={154} text="MACRO CUTAWAY · PTFE SKID SHOE" tone="brass" fontSize={22} />
          <CutawayCalloutLayer callouts={SKID_CALLOUTS_9X16} vertical />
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
          src={staticFile("media/ep39/cutout_ptfe_skid.png")}
          style={{
            maxWidth: 860,
            maxHeight: 610,
            objectFit: "contain",
            transform: `rotateY(${rotY.toFixed(2)}deg) translateX(${slideX.toFixed(1)}px) scale(${zoom.toFixed(3)})`,
            filter: "drop-shadow(0 28px 46px rgba(0,0,0,0.75))",
          }}
        />
      </div>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        <SvgLabelPill x={960} y={78} text="2.5D MACRO CUTAWAY · MAMMOET PTFE TEFLON SKID SHOE & HYDRAULIC JACK" tone="brass" fontSize={20} />
        <CutawayCalloutLayer callouts={SKID_CALLOUTS_16X9} />
        <SvgHaloText x={960} y={1026} text="MIRROR STAINLESS PLATE + WHITE PTFE PAD CUTS SLIDING DRAG BY 23,760 TONS" fontSize={18} fill="#BAE6FD" />
      </svg>
    </AbsoluteFill>
  );
};

/* ==========================================================================
 * 3. Photoreal 2.5D 12-Meter Double-Skin Dry-Air Annulus Wall Cutaway
 * ========================================================================== */
const ANNULUS_CALLOUTS_16X9: CutawayCallout[] = [
  {
    id: "outer_skin",
    ax: 775,
    ay: 315,
    bx: 76,
    by: 172,
    bw: 454,
    title: "3-LAYER STAINLESS CLADDING",
    sublabel: "86,000 m² · -43 °C TO +45 °C RATED",
    accent: "cyan",
  },
  {
    id: "air_ducts",
    ax: 1035,
    ay: 365,
    bx: 1390,
    by: 172,
    bw: 454,
    title: "12 m HOLLOW ANNULAR CAVITY",
    sublabel: "DRY AIR DUCTS · <40% REL. HUMIDITY",
    accent: "brass",
  },
  {
    id: "blower_unit",
    ax: 855,
    ay: 565,
    bx: 76,
    by: 822,
    bw: 454,
    title: "DESICCANT BLOWER SYSTEM",
    sublabel: "HOLDS +50 Pa CLEAN OVERPRESSURE",
    accent: "cyan",
  },
  {
    id: "inner_liner",
    ax: 1105,
    ay: 605,
    bx: 1390,
    by: 822,
    bw: 454,
    title: "POLYCARBONATE INNER SHELL",
    sublabel: "BLOCKS HOT DUST · ZERO CONDENSATION",
    accent: "crimson",
  },
];

const ANNULUS_CALLOUTS_9X16: CutawayCallout[] = [
  {
    id: "gap_v",
    ax: 505,
    ay: 675,
    bx: 48,
    by: 224,
    bw: 774,
    title: "12 m DOUBLE-SKIN DRY-AIR GAP",
    sublabel: "KEEPS HUMIDITY <40% · ZERO RUST",
    accent: "cyan",
  },
  {
    id: "press_v",
    ax: 410,
    ay: 840,
    bx: 48,
    by: 1196,
    bw: 774,
    title: "+50 Pa POSITIVE AIR BARRIER",
    sublabel: "PUSHES CLEAN AIR INWARD AT SEAMS",
    accent: "brass",
  },
];

export const ChernobylAnnulusWallCad3D: React.FC<{
  vertical?: boolean;
}> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const rotY = 5 - t * 9;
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
            src={staticFile("media/ep39/cutout_annulus_wall.png")}
            style={{
              maxWidth: 810,
              maxHeight: 690,
              objectFit: "contain",
              transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 24px 38px rgba(0,0,0,0.72))",
            }}
          />
        </div>
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          <SvgLabelPill x={435} y={154} text="2.5D CUTAWAY · 100-YEAR DRY-AIR SKIN" tone="cyan" fontSize={22} />
          <CutawayCalloutLayer callouts={ANNULUS_CALLOUTS_9X16} vertical />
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
          src={staticFile("media/ep39/cutout_annulus_wall.png")}
          style={{
            maxWidth: 860,
            maxHeight: 610,
            objectFit: "contain",
            transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
            filter: "drop-shadow(0 28px 46px rgba(0,0,0,0.75))",
          }}
        />
      </div>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        <SvgLabelPill x={960} y={78} text="2.5D WALL CUTAWAY · 12 m DEHUMIDIFIED DOUBLE-SKIN CORROSION BARRIER" tone="cyan" fontSize={20} />
        <CutawayCalloutLayer callouts={ANNULUS_CALLOUTS_16X9} />
        <SvgHaloText x={960} y={1026} text="BARE CARBON STEEL CANNOT OXIDIZE BELOW 40% RELATIVE HUMIDITY · ZERO REPAINTING FOR 100 YRS" fontSize={18} fill="#BAE6FD" />
      </svg>
    </AbsoluteFill>
  );
};
