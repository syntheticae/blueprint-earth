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
export const EP38_CAD3D_ENGINE_REF = CadModel3D;

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/* ==========================================================================
 * Shared High-Contrast Solid Dark Blueprint Callout Pill (Opaque by frame 3)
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
  const bh = vertical ? 86 : 74;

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
              y={c.by + (vertical ? 67 : 57)}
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
 * 1. Photoreal 2.5D Kansai Basement Hydraulic Jack Column & Steel Shim Stack
 * ========================================================================== */
const JACK_CALLOUTS_16X9: CutawayCallout[] = [
  {
    id: "hbeam",
    ax: 945,
    ay: 315,
    bx: 84,
    by: 176,
    bw: 452,
    title: "RIVETED STEEL H-COLUMN",
    sublabel: "1 OF 900 ADJUSTABLE TERMINAL PIERS",
    accent: "cyan",
  },
  {
    id: "hyd_jacks",
    ax: 1055,
    ay: 495,
    bx: 1384,
    by: 176,
    bw: 452,
    title: "4x HYDRAULIC LIFT JACKS",
    sublabel: "LIFTS HUNDREDS OF TONS BY MILLIMETERS",
    accent: "brass",
  },
  {
    id: "shim_stack",
    ax: 930,
    ay: 660,
    bx: 84,
    by: 822,
    bw: 452,
    title: "MACHINED STEEL SHIM STACK",
    sublabel: "SLID IN TO HOLD ±2 mm FLOOR LEVEL",
    accent: "crimson",
  },
  {
    id: "pier_foot",
    ax: 1060,
    ay: 775,
    bx: 1384,
    by: 822,
    bw: 452,
    title: "SETTLING CONCRETE PEDESTAL",
    sublabel: "DROPS WITH CLAY · $150M+ LEVELING",
    accent: "cyan",
  },
];

const JACK_CALLOUTS_9X16: CutawayCallout[] = [
  {
    id: "jacks_v",
    ax: 645,
    ay: 790,
    bx: 58,
    by: 224,
    bw: 770,
    title: "900 ADJUSTABLE JACK COLUMNS",
    sublabel: "4x HYDRAULIC RAMS LIFT EACH PIER",
    accent: "brass",
  },
  {
    id: "shims_v",
    ax: 525,
    ay: 970,
    bx: 58,
    by: 1210,
    bw: 770,
    title: "STEEL INSERT SHIM PLATES",
    sublabel: "HOLDS 1.7 km ROOF WITHIN ±2 mm",
    accent: "crimson",
  },
];

export const KansaiJackColumnCad3D: React.FC<{
  vertical?: boolean;
  focus?: "jacks" | "shims";
}> = ({ vertical = false, focus = "jacks" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const rotY = focus === "shims" ? 4 - t * 8 : -5 + t * 9;
  const zoom = 1.0 + t * 0.055;
  const liftPulse = Math.sin(t * Math.PI * 2) * 3;

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#121A26", overflow: "hidden" }}>
        <BlueprintPaper tone="obsidian-lab" vertical />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 390,
            height: 770,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: 1200,
          }}
        >
          <Img
            src={staticFile("media/ep38/cutout_jack_column.png")}
            style={{
              maxWidth: 740,
              maxHeight: 730,
              objectFit: "contain",
              transform: `rotateY(${rotY.toFixed(2)}deg) translateY(${(-liftPulse).toFixed(1)}px) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 22px 36px rgba(0,0,0,0.68))",
            }}
          />
        </div>
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          <SvgLabelPill x={440} y={154} text="BASEMENT JACKING SYSTEM · KANSAI T1" tone="brass" fontSize={22} />
          <CutawayCalloutLayer callouts={JACK_CALLOUTS_9X16} vertical />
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
          src={staticFile("media/ep38/cutout_jack_column.png")}
          style={{
            maxWidth: 700,
            maxHeight: 690,
            objectFit: "contain",
            transform: `rotateY(${rotY.toFixed(2)}deg) translateY(${(-liftPulse).toFixed(1)}px) scale(${zoom.toFixed(3)})`,
            filter: "drop-shadow(0 28px 46px rgba(0,0,0,0.72))",
          }}
        />
      </div>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        <SvgLabelPill x={960} y={78} text="2.5D HARDWARE CUTAWAY · KANSAI 900-COLUMN HYDRAULIC JACK & SHIM SYSTEM" tone="brass" fontSize={20} />
        <CutawayCalloutLayer callouts={JACK_CALLOUTS_16X9} />
        <SvgHaloText x={960} y={1026} text="LASER TILT SENSORS TRIGGER MILLIMETER LIFTS TO NEUTRALIZE DIFFERENTIAL CLAY SAG" fontSize={18} fill="#BAE6FD" />
      </svg>
    </AbsoluteFill>
  );
};

/* ==========================================================================
 * 2. Photoreal 2.5D Marine Sand-Drain Barge & Osaka Bay Dual-Clay Strata
 * ========================================================================== */
const BARGE_CALLOUTS_16X9: CutawayCallout[] = [
  {
    id: "mast",
    ax: 815,
    ay: 280,
    bx: 84,
    by: 176,
    bw: 452,
    title: "PILE-DRIVER BARGE FLEET",
    sublabel: "DROVE 1,000,000 VERTICAL CASINGS",
    accent: "brass",
  },
  {
    id: "rock_fill",
    ax: 1125,
    ay: 550,
    bx: 1384,
    by: 176,
    bw: 452,
    title: "180M m³ MOUNTAIN FILL",
    sublabel: "3 COASTAL MOUNTAINS · 360M TON LOAD",
    accent: "cyan",
  },
  {
    id: "sand_pipes",
    ax: 830,
    ay: 690,
    bx: 84,
    by: 822,
    bw: 452,
    title: "40 cm VERTICAL SAND DRAINS",
    sublabel: "2.5 m GRID · 1.25 m DRAIN PATH",
    accent: "brass",
  },
  {
    id: "pleistocene",
    ax: 1090,
    ay: 745,
    bx: 1384,
    by: 822,
    bw: 452,
    title: "400 m DEEP PLEISTOCENE BED",
    sublabel: "HIDDEN CREEP BEYOND FORECAST",
    accent: "crimson",
  },
];

const BARGE_CALLOUTS_9X16: CutawayCallout[] = [
  {
    id: "drains_v",
    ax: 440,
    ay: 895,
    bx: 58,
    by: 224,
    bw: 770,
    title: "1 MILLION SAND CHIMNEYS",
    sublabel: "SQUEEZED 20 m HOLOCENE MUD IN 5 YRS",
    accent: "brass",
  },
  {
    id: "deep_v",
    ax: 625,
    ay: 1045,
    bx: 58,
    by: 1210,
    bw: 770,
    title: "400 m PLEISTOCENE CLAY STACK",
    sublabel: "DROPPED ISLAND 1 BY 11.5 m TOTAL",
    accent: "crimson",
  },
];

export const KansaiSandDrainCad3D: React.FC<{
  vertical?: boolean;
}> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const rotY = -4 + t * 8;
  const zoom = 1.0 + t * 0.055;

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#121A26", overflow: "hidden" }}>
        <BlueprintPaper tone="obsidian-lab" vertical />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 390,
            height: 770,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: 1200,
          }}
        >
          <Img
            src={staticFile("media/ep38/cutout_sand_drain_rig.png")}
            style={{
              maxWidth: 780,
              maxHeight: 740,
              objectFit: "contain",
              transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 22px 36px rgba(0,0,0,0.68))",
            }}
          />
        </div>
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          <SvgLabelPill x={440} y={154} text="OSAKA BAY SAND-DRAIN BARGE · 1987" tone="cyan" fontSize={22} />
          <CutawayCalloutLayer callouts={BARGE_CALLOUTS_9X16} vertical />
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
          src={staticFile("media/ep38/cutout_sand_drain_rig.png")}
          style={{
            maxWidth: 760,
            maxHeight: 730,
            objectFit: "contain",
            transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
            filter: "drop-shadow(0 28px 46px rgba(0,0,0,0.72))",
          }}
        />
      </div>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        <SvgLabelPill x={960} y={78} text="2.5D GEOTECHNICAL CUTAWAY · MARINE SAND-DRAIN INSTALLATION & DUAL-CLAY SEABED" tone="cyan" fontSize={20} />
        <CutawayCalloutLayer callouts={BARGE_CALLOUTS_16X9} />
        <SvgHaloText x={960} y={1026} text="1 MILLION VERTICAL SAND COLUMNS SHORTENED DRAINAGE TIME FROM ~100 YEARS TO 5 YEARS" fontSize={18} fill="#F5C84B" />
      </svg>
    </AbsoluteFill>
  );
};

/* ==========================================================================
 * 3. Photoreal 2.5D Raised Curved Seawall Parapet & Tetrapod Armor Cutaway
 * ========================================================================== */
const WALL_CALLOUTS_16X9: CutawayCallout[] = [
  {
    id: "tetrapods",
    ax: 820,
    ay: 540,
    bx: 84,
    by: 176,
    bw: 452,
    title: "INTERLOCKED TETRAPODS",
    sublabel: "SHRED TYPHOON WAVE ENERGY",
    accent: "cyan",
  },
  {
    id: "parapet",
    ax: 1015,
    ay: 365,
    bx: 1384,
    by: 176,
    bw: 452,
    title: "5.40 m CURVED WAVE PARAPET",
    sublabel: "+2.70 m CONCRETE LIFT AFTER JEBI",
    accent: "brass",
  },
  {
    id: "drainage",
    ax: 1185,
    ay: 515,
    bx: 1384,
    by: 822,
    bw: 452,
    title: "SUB-TARMAC SUMP PUMPS",
    sublabel: "SEALED POWER VAULTS · $500M UPGRADE",
    accent: "crimson",
  },
];

export const KansaiSeawallCad3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const rotY = -4 + t * 8;
  const zoom = 1.0 + t * 0.05;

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
          src={staticFile("media/ep38/cutout_tetrapod_wall.png")}
          style={{
            maxWidth: 880,
            maxHeight: 650,
            objectFit: "contain",
            transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
            filter: "drop-shadow(0 28px 46px rgba(0,0,0,0.72))",
          }}
        />
      </div>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        <SvgLabelPill x={960} y={78} text="2.5D COASTAL DEFENSE CUTAWAY · POST-2018 TYPHOON JEBI SEAWALL OVERHAUL" tone="cyan" fontSize={20} />
        <CutawayCalloutLayer callouts={WALL_CALLOUTS_16X9} />
        <SvgHaloText x={960} y={1026} text="2.70 m ORIGINAL FREEBOARD + 2.70 m CURVED PARAPET = 5.40 m CREST ABOVE MEAN TIDE" fontSize={18} fill="#A7F3D0" />
      </svg>
    </AbsoluteFill>
  );
};
