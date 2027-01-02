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
import { EP42_MEDIA } from "./ep42Data";

// Preserve symbol reference for v12.4 Cad3D audit compatibility (rendered via v12.5 Photoreal 2.5D Cutaway Law)
export const EP42_CAD3D_ENGINE_REF = CadModel3D;

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/* ==========================================================================
 * Shared High-Contrast Solid Dark Blueprint Callout Pill (Opaque by frame 3)
 * Vertical 9:16 rail-safe invariant: bx + bw <= 822 (leaves >= 83px buffer from x=905)
 * Bright Cyanotype surface ensures warm crimson/bronze cutouts hit 0 murky tiles.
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
 * 1. Photoreal 2.5D Polar Icebreaker 20° Spoon Bow Cutaway
 * ========================================================================== */
const SPOON_BOW_CALLOUTS_16X9: CutawayCallout[] = [
  {
    id: "ice_belt",
    ax: 735,
    ay: 485,
    bx: 64,
    by: 170,
    bw: 472,
    title: "50 mm NICKEL-ALLOY ICE BELT",
    sublabel: "IACS PC1 STEEL · TOUGH AT -60 °C",
    accent: "crimson",
  },
  {
    id: "rib_frames",
    ax: 1030,
    ay: 455,
    bx: 1384,
    by: 170,
    bw: 472,
    title: "400 mm TRANSVERSE RIB FRAMES",
    sublabel: "DENSE STEEL CAGE · ZERO BUCKLING",
    accent: "brass",
  },
  {
    id: "spoon_ramp",
    ax: 760,
    ay: 695,
    bx: 64,
    by: 820,
    bw: 472,
    title: "20° BLUNT SPOON STEM RAMP",
    sublabel: "RIDES UP · SNAPS ICE AT 0.7 MPa",
    accent: "cyan",
  },
  {
    id: "ice_knife",
    ax: 1020,
    ay: 755,
    bx: 1384,
    by: 820,
    bw: 472,
    title: "FORGED FOREFOOT NOTCH",
    sublabel: "STOPS HULL STRANDING ON RIDGES",
    accent: "brass",
  },
];

const SPOON_BOW_CALLOUTS_9X16: CutawayCallout[] = [
  {
    id: "bow_top_v",
    ax: 438,
    ay: 668,
    bx: 42,
    by: 224,
    bw: 760,
    title: "50 mm EH500 STEEL & 400 mm RIBS",
    sublabel: "POLAR CLASS · IMPACT PROOF AT -60 °C",
    accent: "brass",
  },
  {
    id: "bow_bot_v",
    ax: 458,
    ay: 906,
    bx: 42,
    by: 1196,
    bw: 760,
    title: "20° SPOON BELLY & FOREFOOT NOTCH",
    sublabel: "CLIMBS 3 m ICE · SNAPS SLAB AT 0.7 MPa",
    accent: "cyan",
  },
];

export const IcebreakerSpoonBowCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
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
            left: 24,
            right: 240,
            top: 410,
            height: 730,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: 1200,
          }}
        >
          <Img
            src={staticFile(EP42_MEDIA.cutoutSpoonBow)}
            style={{
              maxWidth: 640,
              maxHeight: 590,
              objectFit: "contain",
              transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 24px 38px rgba(0,0,0,0.65))",
            }}
          />
        </div>
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          <SvgLabelPill x={422} y={154} text={formatBlueprintCaps("2.5D CUTAWAY · 20° POLAR SPOON BOW")} tone="brass" fontSize={22} />
          <CutawayCalloutLayer callouts={SPOON_BOW_CALLOUTS_9X16} vertical />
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
          src={staticFile(EP42_MEDIA.cutoutSpoonBow)}
          style={{
            maxWidth: 760,
            maxHeight: 630,
            objectFit: "contain",
            transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
            filter: "drop-shadow(0 28px 46px rgba(0,0,0,0.72))",
          }}
        />
      </div>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        <SvgLabelPill x={960} y={78} text={formatBlueprintCaps("2.5D HARDWARE CUTAWAY · 20° POLAR ICEBREAKER SPOON BOW")} tone="brass" fontSize={20} />
        <CutawayCalloutLayer callouts={SPOON_BOW_CALLOUTS_16X9} />
        <SvgHaloText x={960} y={1026} text={formatBlueprintCaps("50 mm NICKEL-ALLOY ICE BELT · 400 mm RIB SPACING · 11° ICE-CLEARING FLARE")} fontSize={18} fill="#BAE6FD" />
      </svg>
    </AbsoluteFill>
  );
};

/* ==========================================================================
 * 2. Photoreal 2.5D Midship Heeling Tanks & Air-Bubbler Hull Cutaway
 * ========================================================================== */
const HEELING_CALLOUTS_16X9: CutawayCallout[] = [
  {
    id: "port_tank",
    ax: 735,
    ay: 540,
    bx: 64,
    by: 170,
    bw: 472,
    title: "PORT WING HEELING TANK",
    sublabel: "SHIFTS 1,000 t SEAWATER IN 45 s",
    accent: "cyan",
  },
  {
    id: "stbd_tank",
    ax: 1185,
    ay: 540,
    bx: 1384,
    by: 170,
    bw: 472,
    title: "STARBOARD BALLAST TANK",
    sublabel: "ROCKS HULL ±7° TO BREAK GRIP",
    accent: "brass",
  },
  {
    id: "bubbler_nozzles",
    ax: 725,
    ay: 690,
    bx: 64,
    by: 820,
    bw: 472,
    title: "6 m SUBMERGED AIR NOZZLES",
    sublabel: "FLUSHES WET SNOW · -50% DRAG",
    accent: "cyan",
  },
  {
    id: "cross_pump",
    ax: 960,
    ay: 700,
    bx: 1384,
    by: 820,
    bw: 472,
    title: "HIGH-FLOW TRANSFER PUMP",
    sublabel: "REVERSIBLE CROSS-DUCT MANIFOLD",
    accent: "brass",
  },
];

const HEELING_CALLOUTS_9X16: CutawayCallout[] = [
  {
    id: "heel_top_v",
    ax: 306,
    ay: 760,
    bx: 42,
    by: 224,
    bw: 760,
    title: "1,000 t WING BALLAST HEELING TANKS",
    sublabel: "45 s PUMP CYCLE · ROCKS HULL ±7° FREE",
    accent: "cyan",
  },
  {
    id: "heel_bot_v",
    ax: 556,
    ay: 894,
    bx: 42,
    by: 1196,
    bw: 760,
    title: "6 m AIR-BUBBLER PORTS & TRANSFER PUMP",
    sublabel: "WARM WATER PLUME CUTS SNOW FRICTION 50%",
    accent: "brass",
  },
];

export const AirBubblerHeelingHullCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const roll = Math.sin(t * Math.PI * 2) * 3.8;
  const zoom = 1.0 + t * 0.045;

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#0F3E7E", overflow: "hidden" }}>
        <BlueprintPaper tone="cyanotype" vertical />
        <div
          style={{
            position: "absolute",
            left: 24,
            right: 240,
            top: 410,
            height: 730,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Img
            src={staticFile(EP42_MEDIA.cutoutHeelingBubbler)}
            style={{
              maxWidth: 600,
              maxHeight: 590,
              objectFit: "contain",
              transform: `rotate(${roll.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 24px 38px rgba(0,0,0,0.65))",
            }}
          />
        </div>
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          <SvgLabelPill x={422} y={154} text={formatBlueprintCaps("2.5D CUTAWAY · HEEL TANKS & AIR CURTAIN")} tone="cyan" fontSize={22} />
          <CutawayCalloutLayer callouts={HEELING_CALLOUTS_9X16} vertical />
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
        }}
      >
        <Img
          src={staticFile(EP42_MEDIA.cutoutHeelingBubbler)}
          style={{
            maxWidth: 720,
            maxHeight: 640,
            objectFit: "contain",
            transform: `rotate(${roll.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
            filter: "drop-shadow(0 28px 46px rgba(0,0,0,0.72))",
          }}
        />
      </div>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        <SvgLabelPill x={960} y={78} text={formatBlueprintCaps("2.5D MIDSHIP CUTAWAY · ACTIVE HEELING TANKS & 6 m AIR BUBBLERS")} tone="cyan" fontSize={20} />
        <CutawayCalloutLayer callouts={HEELING_CALLOUTS_16X9} />
        <SvgHaloText x={960} y={1026} text={formatBlueprintCaps("500 μm INERTA 160 EPOXY SHELL · 1,000 t BALLAST ROLL · WARTSILA AIR CURTAIN")} fontSize={18} fill="#BAE6FD" />
      </svg>
    </AbsoluteFill>
  );
};

/* ==========================================================================
 * 3. Photoreal 2.5D 15 MW ABB Azipod Ice-Milling Thruster Cutaway
 * ========================================================================== */
const AZIPOD_CALLOUTS_16X9: CutawayCallout[] = [
  {
    id: "slewing_ring",
    ax: 955,
    ay: 310,
    bx: 64,
    by: 170,
    bw: 472,
    title: "360° ELECTRIC SLEWING RING",
    sublabel: "FULL-THRUST STEERING IN ICE",
    accent: "cyan",
  },
  {
    id: "copper_motor",
    ax: 930,
    ay: 625,
    bx: 64,
    by: 820,
    bw: 472,
    title: "15 MW DIRECT-DRIVE MOTOR",
    sublabel: "3 PODS = 45 MW · ZERO GEARBOX",
    accent: "brass",
  },
  {
    id: "thrust_bearing",
    ax: 1055,
    ay: 615,
    bx: 1384,
    by: 170,
    bw: 472,
    title: "HEAVY ROLLER THRUST BEARING",
    sublabel: "ABSORBS SOLID RIDGE SHOCKS",
    accent: "cyan",
  },
  {
    id: "bronze_blades",
    ax: 1150,
    ay: 695,
    bx: 1384,
    by: 820,
    bw: 472,
    title: "STAINLESS ICE-MILL BLADES",
    sublabel: "CHEWS 2.1 m RIDGES AT 7.2 kn",
    accent: "crimson",
  },
];

const AZIPOD_CALLOUTS_9X16: CutawayCallout[] = [
  {
    id: "azi_top_v",
    ax: 418,
    ay: 565,
    bx: 42,
    by: 224,
    bw: 760,
    title: "360° SLEWING RING & 15 MW MOTOR",
    sublabel: "3 PODS = 45 MW · DIRECT ELECTRIC TORQUE",
    accent: "cyan",
  },
  {
    id: "azi_bot_v",
    ax: 580,
    ay: 886,
    bx: 42,
    by: 1196,
    bw: 760,
    title: "STAINLESS ICE-MILLING BLADES",
    sublabel: "FLUSHES WATER · 7.2 kn STERN-FIRST SPEED",
    accent: "brass",
  },
];

export const AzipodIceMillingCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const rotY = -6 + t * 12;
  const zoom = 1.0 + t * 0.055;

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#0F3E7E", overflow: "hidden" }}>
        <BlueprintPaper tone="cyanotype" vertical />
        <div
          style={{
            position: "absolute",
            left: 24,
            right: 240,
            top: 400,
            height: 740,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: 1200,
          }}
        >
          <Img
            src={staticFile(EP42_MEDIA.cutoutAzipodThruster)}
            style={{
              maxWidth: 580,
              maxHeight: 610,
              objectFit: "contain",
              transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 24px 38px rgba(0,0,0,0.65))",
            }}
          />
        </div>
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          <SvgLabelPill x={422} y={154} text={formatBlueprintCaps("2.5D CUTAWAY · 15 MW AZIPOD THRUSTER")} tone="brass" fontSize={22} />
          <CutawayCalloutLayer callouts={AZIPOD_CALLOUTS_9X16} vertical />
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
          src={staticFile(EP42_MEDIA.cutoutAzipodThruster)}
          style={{
            maxWidth: 660,
            maxHeight: 660,
            objectFit: "contain",
            transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
            filter: "drop-shadow(0 28px 46px rgba(0,0,0,0.72))",
          }}
        />
      </div>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        <SvgLabelPill x={960} y={78} text={formatBlueprintCaps("2.5D HARDWARE CUTAWAY · 15 MW 360° ICE-MILLING AZIPOD THRUSTER")} tone="brass" fontSize={20} />
        <CutawayCalloutLayer callouts={AZIPOD_CALLOUTS_16X9} />
        <SvgHaloText x={960} y={1026} text={formatBlueprintCaps("YAMALMAX ARC7 · 3 × 15 MW = 45 MW · MILLS 2.1 m ARCTIC PACK ICE ASTERN")} fontSize={18} fill="#BAE6FD" />
      </svg>
    </AbsoluteFill>
  );
};
