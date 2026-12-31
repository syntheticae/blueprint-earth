import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  DimensionLine,
  DrawOnPath,
  ForceVector,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";

/**
 * 1. CompositeLinerBarrierSim (Ch02 / Short1):
 * Visualizes the Giroud & Bonaparte (1989) composite-liner breakthrough:
 * - "standalone_leak": 5 mm puncture in bare 2 mm HDPE over porous gravel -> 3,000 L/day plume.
 * - "composite_seal": 2 mm HDPE bonded tightly to 60 cm compacted clay (10^-7 cm/s) -> lateral flow
 *   chokes off, cutting seepage 10,000x to 0.3 L/day (barely a coffee cup).
 * - "seam_weld_test": Dual-track hot-wedge fusion weld with pressurized air-channel test dial.
 */
export const CompositeLinerBarrierSim: React.FC<{
  mode?: "standalone_leak" | "composite_seal" | "seam_weld_test";
  vertical?: boolean;
}> = ({ mode = "composite_seal", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const reveal = interpolate(frame, [0, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const flowPhase = (frame % 42) / 42;
  const pressureHold = interpolate(frame, [8, Math.min(48, durationInFrames)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (vertical) {
    return (
      <svg viewBox="0 0 860 980" style={{ width: "100%", height: "100%" }}>
        {/* Header Bar */}
        <rect x={44} y={32} width={664} height={54} rx={8} fill="rgba(10,31,58,0.88)" stroke="#7DD3FC" strokeWidth={2} />
        <SvgHaloText
          x={376}
          y={66}
          text={
            mode === "standalone_leak"
              ? "BARE 2 mm HDPE OVER GRAVEL · 5 mm HOLE"
              : mode === "seam_weld_test"
                ? "DUAL HOT-WEDGE WELD · AIR-CHANNEL TEST"
                : "COMPOSITE SEAL: 2 mm HDPE + 60 cm CLAY"
          }
          fontSize={20}
          fill="#FFFFFF"
        />

        {/* Top Panel: Standing 30 cm Leachate Head */}
        <rect x={44} y={118} width={664} height={116} rx={8} fill="rgba(217,155,38,0.28)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
        <SvgHaloText x={376} y={168} text="30 cm STANDING LEACHATE HEAD" fontSize={22} fill="#FFFFFF" />
        <SvgHaloText x={376} y={204} text="CORROSIVE RAINWATER PERCOLATING THROUGH WASTE" fontSize={14} fill="#BAE6FD" />

        {/* 2 mm Textured HDPE Membrane Strip with Central 5 mm Puncture */}
        <rect x={44} y={248} width={316} height={24} rx={3} fill="#0B1628" stroke="#38BDF8" strokeWidth={2.5} />
        <rect x={392} y={248} width={316} height={24} rx={3} fill="#0B1628" stroke="#38BDF8" strokeWidth={2.5} />
        <circle cx={376} cy={260} r={10} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2} />
        <SvgLabelPill x={200} y={306} text="2 mm HDPE SHEET" subtext="5 mm PUNCTURE" tone="crimson" fontSize={15} subFontSize={12} />

        {mode === "standalone_leak" ? (
          <g>
            {/* Porous Gravel Below -> Wide Unchecked Spreading Plume */}
            <rect x={44} y={288} width={664} height={360} rx={8} fill="rgba(148,163,184,0.24)" stroke="rgba(248,250,253,0.68)" strokeWidth={2} />
            <path
              d={`M 366 272 L ${366 - 240 * reveal} 636 L ${386 + 240 * reveal} 636 L 386 272 Z`}
              fill="rgba(217,30,54,0.36)"
              stroke="#FCA5A5"
              strokeWidth={2}
              strokeDasharray="8 5"
            />
            {[0, 1, 2, 3].map((i) => {
              const p = (flowPhase + i * 0.25) % 1;
              const cy = 286 + p * 336;
              return (
                <g key={i}>
                  <circle cx={376 - p * 120} cy={cy} r={6} fill="#FCA5A5" />
                  <circle cx={376} cy={cy} r={7} fill="#FFFFFF" />
                  <circle cx={376 + p * 120} cy={cy} r={6} fill="#FCA5A5" />
                </g>
              );
            })}
            <SvgLabelPill x={548} y={420} text="3,000 L/day" subtext="UNCHECKED PLUME" tone="crimson" fontSize={18} subFontSize={13} />
            <SvgLabelPill x={376} y={718} text="POROUS GRAVEL FLOOR" subtext="ZERO LATERAL RESISTANCE -> AQUIFER POLLUTED" tone="crimson" fontSize={16} subFontSize={13} />
          </g>
        ) : (
          <g>
            {/* 60 cm Compacted Clay Floor -> Lateral Flow Choked Off */}
            <rect x={44} y={288} width={664} height={334} rx={8} fill="rgba(161,136,127,0.36)" stroke={V10_COLORS.brass} strokeWidth={2.5} />
            {[340, 412, 484, 556].map((gy, idx) => (
              <line key={idx} x1={68} y1={gy} x2={684} y2={gy} stroke="rgba(245,200,75,0.32)" strokeWidth={2} strokeDasharray="14 8" />
            ))}
            {/* Tiny choked drip stopped tight beneath hole */}
            <ellipse cx={376} cy={318} rx={22} ry={18 + 8 * Math.sin(frame * 0.14)} fill="rgba(56,189,248,0.68)" stroke="#FFFFFF" strokeWidth={2} />
            <ForceVector x1={376} y1={226} x2={376} y2={282} label="" accent startFrame={4} />
            <SvgLabelPill x={552} y={376} text="0.3 L/day" subtext="10,000× CUT" tone="cyan" fontSize={18} subFontSize={13} />
            <SvgHaloText x={376} y={498} text="60 cm COMPACTED CLAY (10⁻⁷ cm/s)" fontSize={20} fill="#FFFFFF" />
            <SvgHaloText x={376} y={540} text="INTIMATE CONTACT CHOKES LATERAL SPREAD" fontSize={15} fill="#BAE6FD" />

            {/* Clean Blue Aquifer Protected Below */}
            <rect x={44} y={644} width={664} height={110} rx={8} fill="rgba(47,183,255,0.30)" stroke="#38BDF8" strokeWidth={2.4} />
            <SvgHaloText x={376} y={706} text="CLEAN DRINKING WATER AQUIFER · SAFE" fontSize={20} fill="#FFFFFF" />
          </g>
        )}
      </svg>
    );
  }

  if (mode === "seam_weld_test") {
    return (
      <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
        {/* Left: Cross-Section of Hot-Wedge Double Fusion Seam */}
        <rect x={46} y={46} width={712} height={468} rx={10} fill="rgba(10,31,58,0.72)" stroke="rgba(248,250,253,0.70)" strokeWidth={2} />
        <SvgHaloText x={402} y={92} text="HOT-WEDGE DUAL-TRACK FUSION SEAM CROSS-SECTION" fontSize={18} fill="#FFFFFF" />

        {/* Upper & Lower Overlapping 2 mm HDPE Sheets */}
        <rect x={84} y={220} width={400} height={28} rx={3} fill="#1E293B" stroke="#7DD3FC" strokeWidth={2.4} />
        <rect x={320} y={258} width={400} height={28} rx={3} fill="#1E293B" stroke="#7DD3FC" strokeWidth={2.4} />
        {/* Two Parallel Fusion Tracks */}
        <rect x={338} y={244} width={38} height={20} rx={2} fill={V10_COLORS.brass} />
        <rect x={430} y={244} width={38} height={20} rx={2} fill={V10_COLORS.brass} />
        {/* Pressurized Hollow Air Test Channel Between Tracks */}
        <ellipse cx={403} cy={254} rx={24} ry={13 + 3 * Math.sin(frame * 0.2)} fill="rgba(56,189,248,0.72)" stroke="#FFFFFF" strokeWidth={2.2} />

        <ForceVector x1={403} y1={154} x2={403} y2={228} label="" startFrame={6} />
        <SvgLabelPill x={200} y={160} text="TRACK A FUSION" subtext="MELTED POLYMER BOND" tone="brass" fontSize={14} subFontSize={11} />
        <SvgLabelPill x={596} y={160} text="AIR TEST CHANNEL" subtext="PRESSURIZED TO 200 kPa" tone="cyan" fontSize={14} subFontSize={11} />
        <SvgLabelPill x={402} y={372} text="5-MINUTE PRESSURE HOLD" subtext="ANY DROP = PATCHED BEFORE TRASH ARRIVES" tone="navy" fontSize={15} subFontSize={12} />
        <DimensionLine x1={96} y1={422} x2={708} y2={422} label="100% SEAM QA BEFORE LOADING" side="below" offset={14} startFrame={10} />

        {/* Right: Pressure Hold Dial Readout */}
        <rect x={792} y={46} width={402} height={468} rx={10} fill="rgba(10,31,58,0.82)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
        <SvgHaloText x={993} y={96} text="SEAM AIR-PRESSURE GAUGE" fontSize={18} fill="#FFFFFF" />
        <circle cx={993} cy={254} r={104} fill="rgba(15,62,126,0.74)" stroke="#FFFFFF" strokeWidth={3} />
        <circle cx={993} cy={254} r={86} fill="none" stroke="rgba(186,230,253,0.45)" strokeWidth={2} strokeDasharray="6 6" />
        {/* Stable needle locked at 200 kPa */}
        <line
          x1={993}
          y1={254}
          x2={993 + Math.cos((-140 + pressureHold * 165) * (Math.PI / 180)) * 74}
          y2={254 + Math.sin((-140 + pressureHold * 165) * (Math.PI / 180)) * 74}
          stroke={V10_COLORS.brass}
          strokeWidth={4.5}
          strokeLinecap="round"
        />
        <circle cx={993} cy={254} r={9} fill="#FFFFFF" />
        <SvgLabelPill x={993} y={418} text="200 kPa STEADY" subtext="ZERO LEAK · SEAM APPROVED" tone="cyan" fontSize={17} subFontSize={12} />
      </svg>
    );
  }

  // Default 16:9 Side-by-Side Giroud & Bonaparte Composite Comparison
  return (
    <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
      {/* LEFT PANEL: Bare 2 mm HDPE Over Gravel (3,000 L/day) */}
      <rect x={40} y={36} width={556} height={488} rx={10} fill="rgba(10,31,58,0.68)" stroke="rgba(252,165,165,0.68)" strokeWidth={2} />
      <SvgLabelPill x={318} y={76} text="BARE 2 mm HDPE OVER GRAVEL" subtext="5 mm PUNCTURE · 30 cm HEAD" tone="crimson" fontSize={15} subFontSize={12} />

      {/* Leachate head */}
      <rect x={70} y={128} width={496} height={54} rx={4} fill="rgba(217,155,38,0.34)" stroke={V10_COLORS.brass} strokeWidth={1.8} />
      <SvgHaloText x={318} y={161} text="30 cm LEACHATE HEAD" fontSize={15} fill="#FFFFFF" />
      {/* Torn HDPE sheet */}
      <rect x={70} y={188} width={236} height={18} fill="#0B1628" stroke="#7DD3FC" strokeWidth={2} />
      <rect x={330} y={188} width={236} height={18} fill="#0B1628" stroke="#7DD3FC" strokeWidth={2} />
      <circle cx={318} cy={197} r={8} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={1.8} />
      {/* Porous gravel + wide red plume */}
      <rect x={70} y={212} width={496} height={186} rx={4} fill="rgba(148,163,184,0.22)" stroke="rgba(248,250,253,0.45)" strokeWidth={1.5} />
      <path
        d={`M 308 206 L ${308 - 186 * reveal} 394 L ${328 + 186 * reveal} 394 L 328 206 Z`}
        fill="rgba(217,30,54,0.38)"
        stroke="#FCA5A5"
        strokeWidth={2}
        strokeDasharray="7 5"
      />
      {[0, 1, 2].map((i) => {
        const p = (flowPhase + i / 3) % 1;
        const cy = 222 + p * 162;
        return (
          <g key={i}>
            <circle cx={318 - p * 105} cy={cy} r={5} fill="#FCA5A5" />
            <circle cx={318} cy={cy} r={6} fill="#FFFFFF" />
            <circle cx={318 + p * 105} cy={cy} r={5} fill="#FCA5A5" />
          </g>
        );
      })}
      <SvgLabelPill x={318} y={456} text="~3,000 L/day LEAK" subtext="WIDE LATERAL FLOODING" tone="crimson" fontSize={18} subFontSize={12} />

      {/* RIGHT PANEL: Composite 2 mm HDPE + 60 cm Compacted Clay (0.3 L/day) */}
      <rect x={644} y={36} width={556} height={488} rx={10} fill="rgba(10,31,58,0.76)" stroke="#38BDF8" strokeWidth={2.4} />
      <SvgLabelPill x={922} y={76} text="COMPOSITE: 2 mm HDPE + 60 cm CLAY" subtext="GIROUD & BONAPARTE (1989)" tone="cyan" fontSize={15} subFontSize={12} />

      {/* Leachate head */}
      <rect x={674} y={128} width={496} height={54} rx={4} fill="rgba(217,155,38,0.34)" stroke={V10_COLORS.brass} strokeWidth={1.8} />
      <SvgHaloText x={922} y={161} text="SAME 30 cm HEAD · SAME 5 mm HOLE" fontSize={15} fill="#FFFFFF" />
      {/* HDPE tightly pressed on clay */}
      <rect x={674} y={188} width={236} height={18} fill="#0B1628" stroke={V10_COLORS.brass} strokeWidth={2.2} />
      <rect x={934} y={188} width={236} height={18} fill="#0B1628" stroke={V10_COLORS.brass} strokeWidth={2.2} />
      <circle cx={922} cy={197} r={8} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={1.8} />
      {/* Compacted clay bed */}
      <rect x={674} y={208} width={496} height={134} rx={4} fill="rgba(161,136,127,0.38)" stroke={V10_COLORS.brass} strokeWidth={2} />
      {[246, 282, 316].map((ly, idx) => (
        <line key={idx} x1={692} y1={ly} x2={1152} y2={ly} stroke="rgba(245,200,75,0.34)" strokeWidth={1.8} strokeDasharray="12 8" />
      ))}
      {/* Choked tiny blue bead */}
      <ellipse cx={922} cy={226} rx={16} ry={13 + 3 * Math.sin(frame * 0.16)} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} />
      <SvgHaloText x={922} y={304} text="60 cm CLAY (10⁻⁷ cm/s) · LATERAL FLOW CHOKED" fontSize={14} fill="#FFFFFF" />
      {/* Clean aquifer strip */}
      <rect x={674} y={348} width={496} height={50} rx={4} fill="rgba(47,183,255,0.32)" stroke="#38BDF8" strokeWidth={2} />
      <SvgHaloText x={922} y={379} text="CLEAN AQUIFER PROTECTED" fontSize={14} fill="#FFFFFF" />

      <SvgLabelPill x={922} y={456} text="~0.3 L/day (10,000× CUT)" subtext="BARELY ONE COFFEE CUP A DAY" tone="brass" fontSize={18} subFontSize={12} />
    </svg>
  );
};

/**
 * 2. LeachateHydraulicHeadSim (Ch03):
 * Demonstrates Darcy hydraulic head law inside an active landfill floor:
 * - "bathtub_trap": Deep pooled leachate amplifies hydraulic push through liner defects.
 * - "herringbone_drain": 2% graded floor, 30 cm gravel drain, perforated HDPE pipes & inclined
 *   side-slope riser pump (ZERO bottom penetrations!) holding head strictly <= 30 cm.
 */
export const LeachateHydraulicHeadSim: React.FC<{
  mode?: "bathtub_trap" | "herringbone_drain";
  vertical?: boolean;
}> = ({ mode = "herringbone_drain", vertical = false }) => {
  const frame = useCurrentFrame();
  const flow = (frame % 48) / 48;
  const headH = mode === "bathtub_trap" ? 154 : 36;

  if (vertical) {
    return (
      <svg viewBox="0 0 860 980" style={{ width: "100%", height: "100%" }}>
        <rect x={44} y={36} width={664} height={56} rx={8} fill="rgba(10,31,58,0.88)" stroke="#7DD3FC" strokeWidth={2} />
        <SvgHaloText x={376} y={71} text="EPA 40 CFR 258 · <= 30 cm LEACHATE HEAD LAW" fontSize={20} fill="#FFFFFF" />

        {/* Graded Basin Cutaway */}
        <path
          d="M 60 220 L 146 610 L 580 648 L 690 220"
          fill="none"
          stroke={V10_COLORS.brass}
          strokeWidth={6}
        />
        {/* 30 cm Gravel & Perforated Collector */}
        <path d="M 148 564 L 582 602 L 580 648 L 146 610 Z" fill="rgba(56,189,248,0.28)" stroke="#38BDF8" strokeWidth={2} />
        {/* Side-Slope Riser Pipe Climbing Out Over Rim */}
        <line x1={562} y1={620} x2={672} y2={206} stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" />
        <line x1={562} y1={620} x2={672} y2={206} stroke="#0F3E7E" strokeWidth={6} strokeLinecap="round" />
        {[0, 1, 2].map((i) => {
          const p = (flow + i / 3) % 1;
          return <circle key={i} cx={562 + p * 110} cy={620 - p * 414} r={7} fill={V10_COLORS.brass} />;
        })}

        <SvgLabelPill x={240} y={320} text="2% FLOOR SLOPE" subtext="DRAINS FAST TO SUMP" tone="cyan" fontSize={17} subFontSize={13} />
        <SvgLabelPill x={496} y={420} text="SIDE-SLOPE RISER" subtext="ZERO BOTTOM HOLES" tone="brass" fontSize={17} subFontSize={13} />
        <SvgLabelPill x={376} y={760} text="HEAD HELD <= 30 cm" subtext="PUMPED TO REVERSE-OSMOSIS PLANT" tone="navy" fontSize={18} subFontSize={13} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
      {/* Outer Basin Cross-Section */}
      <rect x={42} y={34} width={1156} height={492} rx={10} fill="rgba(10,31,58,0.72)" stroke="rgba(248,250,253,0.68)" strokeWidth={2} />
      <SvgHaloText
        x={620}
        y={74}
        text={
          mode === "bathtub_trap"
            ? "HYDRAULIC HEAD RISK · WHY LANDFILLS CANNOT ACT AS BATHTUBS"
            : "HERRINGBONE GRAVEL DRAIN + SIDE-SLOPE RISER · <= 30 cm HEAD"
        }
        fontSize={18}
        fill="#FFFFFF"
      />

      {/* Compacted Clay & 2 mm HDPE Basin Contour (2% Slope to Right Sump) */}
      <path
        d="M 104 166 L 210 388 L 836 422 L 998 166"
        fill="none"
        stroke={V10_COLORS.brass}
        strokeWidth={7}
        strokeLinejoin="round"
      />
      <path
        d="M 94 176 L 200 404 L 844 438 L 1012 176"
        fill="none"
        stroke="rgba(161,136,127,0.88)"
        strokeWidth={14}
        strokeLinejoin="round"
      />

      {/* Standing Leachate Layer inside Basin */}
      <path
        d={`M ${210 - (headH * 0.42)} ${388 - headH} L ${836 + (headH * 0.45)} ${422 - headH} L 836 422 L 210 388 Z`}
        fill={mode === "bathtub_trap" ? "rgba(217,30,54,0.34)" : "rgba(56,189,248,0.30)"}
        stroke={mode === "bathtub_trap" ? "#FCA5A5" : "#38BDF8"}
        strokeWidth={2}
      />

      {/* Perforated HDPE Collector Pipes Along 2% Graded Floor */}
      {[320, 500, 680].map((px, i) => {
        const py = 390 + (px - 210) * 0.054 - 14;
        return (
          <g key={i}>
            <circle cx={px} cy={py} r={14} fill="#0A1F3A" stroke="#7DD3FC" strokeWidth={2.5} />
            <circle cx={px} cy={py} r={4} fill={V10_COLORS.brass} />
          </g>
        );
      })}

      {/* Animated Downslope Flow Dots toward Right Sump */}
      {[0, 1, 2, 3].map((i) => {
        const p = (flow + i * 0.25) % 1;
        return (
          <circle
            key={i}
            cx={248 + p * 560}
            cy={376 + p * 30}
            r={5.5}
            fill={mode === "bathtub_trap" ? "#FCA5A5" : "#7DD3FC"}
          />
        );
      })}

      {/* Inclined Side-Slope Riser Pump Pipe (Never Pierces Bottom Liner!) */}
      <line x1={822} y1={412} x2={988} y2={152} stroke="#FFFFFF" strokeWidth={13} strokeLinecap="round" />
      <line x1={822} y1={412} x2={988} y2={152} stroke="#1456A6" strokeWidth={7} strokeLinecap="round" />
      {mode === "herringbone_drain" &&
        [0, 1, 2].map((i) => {
          const p = (flow + i / 3) % 1;
          return <circle key={i} cx={822 + p * 166} cy={412 - p * 260} r={6} fill={V10_COLORS.brass} />;
        })}

      {/* Reverse-Osmosis Treatment Tank on Right Rim */}
      <rect x={1026} y={136} width={144} height={92} rx={8} fill="rgba(47,183,255,0.28)" stroke="#38BDF8" strokeWidth={2.4} />
      <SvgHaloText x={1098} y={178} text="RO TREATMENT" fontSize={14} fill="#FFFFFF" />
      <SvgHaloText x={1098} y={204} text="CLEAN WATER" fontSize={12} fill="#BAE6FD" />

      {/* Clean Spaced Callout Pills & Dimension Lines (>= 32px clear of slope walls, pipes & outer frame) */}
      {mode === "bathtub_trap" ? (
        <DimensionLine x1={310} y1={392 - headH} x2={310} y2={392} label="3.0 m HEAD" side="right" offset={18} fontSize={16} startFrame={6} />
      ) : (
        <DimensionLine x1={356} y1={358} x2={356} y2={394} label="<= 30 cm" side="right" offset={14} fontSize={15} startFrame={6} />
      )}

      {mode === "bathtub_trap" ? (
        <>
          <ForceVector x1={620} y1={246} x2={620} y2={376} label="" accent startFrame={6} />
          <SvgLabelPill x={560} y={168} text="HIGH HYDRAULIC HEAD" subtext="DRIVES FLUID THROUGH FLAWS" tone="crimson" fontSize={16} subFontSize={12} />
          <SvgLabelPill x={520} y={480} text="ILLEGAL UNDER SUBTITLE D" subtext="DEPTH MUST STAY <= 30 cm" tone="crimson" fontSize={15} subFontSize={12} />
        </>
      ) : (
        <>
          <SvgLabelPill x={402} y={176} text="30 cm WASHED GRAVEL" subtext="2% LASER-GRADED SLOPE" tone="cyan" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={762} y={176} text="SIDE-SLOPE RISER" subtext="ZERO HOLES IN LINER FLOOR" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={520} y={480} text="SUBMERSIBLE SUMP PUMP" subtext="EXTRACTS LEACHATE OVER EARTHEN RIM" tone="navy" fontSize={15} subFontSize={12} />
        </>
      )}
    </svg>
  );
};

/**
 * 3. AnaerobicBioreactorPhaseSim (Ch04):
 * - "biogas_curves": 4-stage microbial succession (O2 depletion -> Acidogenic pH 5.5 ->
 *   Methanogenic 50% CH4 / 45% CO2 / 5% N2 at 55°C for 20-30 yr -> Post-closure decay).
 * - "slope_friction": Geotechnical shear stability comparing smooth HDPE (10° slip hazard) vs
 *   micro-spiked textured HDPE (26° friction + 3:1 terraced benches).
 */
export const AnaerobicBioreactorPhaseSim: React.FC<{
  mode?: "biogas_curves" | "slope_friction";
  vertical?: boolean;
}> = ({ mode = "biogas_curves", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const prog = interpolate(frame, [4, Math.min(54, durationInFrames - 8)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  if (mode === "slope_friction") {
    return (
      <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
        {/* Left: Smooth HDPE 10° Slip Plane */}
        <rect x={40} y={36} width={556} height={488} rx={10} fill="rgba(10,31,58,0.72)" stroke="#FCA5A5" strokeWidth={2} />
        <SvgLabelPill x={318} y={76} text="SMOOTH PLASTIC LINER (10°)" subtext="LOW INTERFACE FRICTION · SHEAR RISK" tone="crimson" fontSize={15} subFontSize={12} />

        {/* Steep Slope Sliding Mass (shear plane cleanly below sliding wedge label) */}
        <line x1={88} y1={212} x2={528} y2={394} stroke="#FCA5A5" strokeWidth={5} strokeDasharray="10 6" />
        <g transform={`translate(${prog * 30}, ${prog * 12})`}>
          <polygon points="154,154 374,154 446,316 218,220" fill="rgba(217,30,54,0.34)" stroke="#FFFFFF" strokeWidth={2.2} />
          <rect x={208} y={172} width={180} height={34} rx={5} fill="rgba(10,31,58,0.92)" stroke="#FCA5A5" strokeWidth={1.6} />
          <SvgHaloText x={298} y={195} text="WET WASTE MASS" fontSize={15} fill="#FFFFFF" />
        </g>
        <ForceVector x1={250} y1={322} x2={398} y2={384} label="" accent startFrame={8} />
        <SvgLabelPill x={318} y={456} text="1997 DONA JUANA LESSON" subtext="1,000,000+ t LANDSLIDE ON WET SHEAR PLANE" tone="crimson" fontSize={15} subFontSize={12} />

        {/* Right: Textured Micro-Spike HDPE 26° + 3:1 Terraced Benches */}
        <rect x={644} y={36} width={556} height={488} rx={10} fill="rgba(10,31,58,0.78)" stroke="#38BDF8" strokeWidth={2.4} />
        <SvgLabelPill x={922} y={76} text="TEXTURED HDPE (> 26°) + 3:1 BENCH" subtext="EMBOSSED MICRO-SPIKES LOCK SOIL GRIP" tone="cyan" fontSize={15} subFontSize={12} />

        {/* Terraced 3:1 Engineered Slope Profile */}
        <path
          d="M 692 178 L 814 178 L 870 236 L 972 236 L 1030 296 L 1146 296 L 1146 382 L 692 382 Z"
          fill="rgba(56,189,248,0.24)"
          stroke={V10_COLORS.brass}
          strokeWidth={3}
        />
        {/* Micro-spike teeth along interface */}
        {Array.from({ length: 16 }, (_, i) => (
          <polygon
            key={i}
            points={`${706 + i * 27},382 ${714 + i * 27},370 ${722 + i * 27},382`}
            fill={V10_COLORS.brass}
          />
        ))}
        <SvgHaloText x={920} y={336} text="MICRO-SPIKE TEXTURED HDPE INTERFACE" fontSize={14} fill="#FFFFFF" />
        <SvgLabelPill x={922} y={456} text="3 HORIZONTAL : 1 VERTICAL" subtext="2.6× HIGHER INTERFACE FRICTION ANGLE" tone="brass" fontSize={15} subFontSize={12} />
      </svg>
    );
  }

  // Biogas Biochemical Phase Curves (16:9 or 9:16)
  if (vertical) {
    return (
      <svg viewBox="0 0 860 980" style={{ width: "100%", height: "100%" }}>
        <rect x={44} y={36} width={664} height={56} rx={8} fill="rgba(10,31,58,0.88)" stroke={V10_COLORS.brass} strokeWidth={2} />
        <SvgHaloText x={376} y={71} text="55°C ANAEROBIC BIOREACTOR PHASES" fontSize={20} fill="#FFFFFF" />

        {/* Phase Chart Box */}
        <rect x={44} y={120} width={664} height={476} rx={10} fill="rgba(10,31,58,0.74)" stroke="rgba(248,250,253,0.62)" strokeWidth={2} />
        <line x1={96} y1={528} x2={676} y2={528} stroke="#FFFFFF" strokeWidth={2} />
        <line x1={96} y1={172} x2={96} y2={528} stroke="#FFFFFF" strokeWidth={2} />

        {/* O2 Drops Rapidly */}
        <DrawOnPath d="M 96 226 Q 158 242 204 522" startFrame={4} durFrames={22} color="#94A3B8" weight="hero" />
        {/* CO2 Climbs to 45% */}
        <DrawOnPath d="M 96 520 C 170 480, 232 288, 340 318 C 460 326, 560 330, 668 344" startFrame={10} durFrames={32} color={V10_COLORS.brass} weight="hero" />
        {/* CH4 Climbs to 50% Peak */}
        <DrawOnPath d="M 204 522 C 266 516, 304 252, 412 252 C 512 252, 588 262, 668 274" startFrame={14} durFrames={34} color="#38BDF8" weight="hero" />

        <SvgLabelPill x={210} y={222} text="O2 GONE" subtext="WEEKS" tone="navy" fontSize={14} subFontSize={11} />
        <SvgLabelPill x={496} y={222} text="50% CH4 PEAK" subtext="20–30 YEARS" tone="cyan" fontSize={15} subFontSize={12} />
        <SvgLabelPill x={496} y={404} text="45% CO2 + 5% N2" subtext="EXACT 100% MIX" tone="brass" fontSize={14} subFontSize={11} />

        <SvgLabelPill x={376} y={692} text="55°C INTERNAL CORE HEAT" subtext="ACID PHASE pH 5.5 -> METHANOGENS TAKE OVER" tone="brass" fontSize={17} subFontSize={13} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
      <rect x={42} y={32} width={1156} height={496} rx={10} fill="rgba(10,31,58,0.74)" stroke="rgba(248,250,253,0.68)" strokeWidth={2} />
      <SvgHaloText x={620} y={72} text="LANDFILL BIOGEOCHEMICAL SUCCESSION · 55°C ANAEROBIC CORE" fontSize={18} fill="#FFFFFF" />

      {/* Phase Band Dividers */}
      {[270, 470, 920].map((vx, i) => (
        <line key={i} x1={vx} y1={104} x2={vx} y2={442} stroke="rgba(248,250,253,0.34)" strokeWidth={1.8} strokeDasharray="6 6" />
      ))}
      <SvgHaloText x={190} y={122} text="I. AEROBIC" fontSize={13} fill="#BAE6FD" />
      <SvgHaloText x={370} y={122} text="II. ACID (pH 5.5)" fontSize={13} fill={V10_COLORS.brass} />
      <SvgHaloText x={695} y={122} text="III. METHANOGENIC PEAK (20–30 YR · 55°C)" fontSize={14} fill="#38BDF8" />
      <SvgHaloText x={1040} y={122} text="IV. STABILIZING" fontSize={13} fill="#86EFAC" />

      {/* Axes */}
      <line x1={110} y1={442} x2={1154} y2={442} stroke="#FFFFFF" strokeWidth={2.2} />
      <line x1={110} y1={144} x2={110} y2={442} stroke="#FFFFFF" strokeWidth={2.2} />
      <SvgHaloText x={76} y={204} text="50%" fontSize={13} fill="#FFFFFF" />
      <SvgHaloText x={76} y={322} text="25%" fontSize={13} fill="#BAE6FD" />
      <SvgHaloText x={76} y={444} text="0%" fontSize={13} fill="#BAE6FD" />

      {/* O2 Depletion Curve */}
      <DrawOnPath d="M 112 204 Q 204 222 268 438" startFrame={4} durFrames={20} color="#CBD5E1" weight="hero" />
      {/* CO2 Curve (45% plateau) */}
      <DrawOnPath d="M 112 436 C 218 416, 304 196, 464 232 C 630 242, 850 244, 1140 278" startFrame={10} durFrames={32} color={V10_COLORS.brass} weight="hero" />
      {/* CH4 Curve (50% plateau) */}
      <DrawOnPath d="M 272 438 C 362 430, 444 192, 578 192 C 740 192, 900 196, 1140 232" startFrame={14} durFrames={34} color="#38BDF8" weight="hero" />

      {/* Clean Pills Parked Clear of Curves */}
      <SvgLabelPill x={198} y={360} text="O2 DEPLETED" subtext="COMPACTED TO 900 kg/m³" tone="navy" fontSize={13} subFontSize={11} />
      <SvgLabelPill x={694} y={168} text="50% CH4 METHANE" subtext="EXPLOSIVE 5–15% IN AIR" tone="cyan" fontSize={15} subFontSize={11} />
      <SvgLabelPill x={694} y={324} text="45% CO2 · 5% N2/TRACE" subtext="50 + 45 + 5 = 100% BIOGAS" tone="brass" fontSize={14} subFontSize={11} />

      <SvgHaloText x={620} y={492} text="ELAPSED TIME: WEEKS -> DECADES OF CONTINUOUS ANAEROBIC FERMENTATION" fontSize={14} fill="#FFFFFF" />
    </svg>
  );
};

/**
 * 4. MethaneWellAndCapClosureSim (Ch05 / Ch06 / Short2):
 * - "vacuum_tightrope": 3-zone landfill gas vacuum gauge (-0 kPa escape vs -5 kPa safe harvest
 *   vs -15 kPa oxygen intrusion -> >65°C subterranean fire).
 * - "lldpe_parkland_cap": Mirror-image top closure cap showing 15-25% settlement flexing 1 mm
 *   LLDPE umbrella, drainage net, 60 cm topsoil, shallow-root native grass & 30-year monitoring.
 */
export const MethaneWellAndCapClosureSim: React.FC<{
  mode?: "vacuum_tightrope" | "lldpe_parkland_cap";
  vertical?: boolean;
}> = ({ mode = "vacuum_tightrope", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const sweep = interpolate(frame, [6, Math.min(52, durationInFrames - 8)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  if (mode === "lldpe_parkland_cap") {
    const settleY = Math.sin(sweep * Math.PI * 0.5) * 28;
    return (
      <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
        <rect x={42} y={32} width={1156} height={496} rx={10} fill="rgba(10,31,58,0.74)" stroke="#86EFAC" strokeWidth={2.2} />
        <SvgHaloText x={620} y={72} text="FINAL CLOSURE UMBRELLA CAP · BUILT FOR 15–25% SETTLEMENT" fontSize={18} fill="#FFFFFF" />

        {/* Shallow-Root Meadow Grass & 60 cm Topsoil */}
        <path
          d={`M 100 184 Q 620 ${152 + settleY} 1140 184 L 1140 242 Q 620 ${210 + settleY} 100 242 Z`}
          fill="rgba(34,197,94,0.34)"
          stroke="#4ADE80"
          strokeWidth={2.6}
        />
        <SvgHaloText x={620} y={208 + settleY * 0.7} text="60 cm TOPSOIL + SHALLOW-ROOT NATIVE GRASS (NO DEEP TREES)" fontSize={14} fill="#FFFFFF" />

        {/* Geocomposite Rain Drainage Net */}
        <path
          d={`M 100 246 Q 620 ${214 + settleY} 1140 246 L 1140 274 Q 620 ${242 + settleY} 100 274 Z`}
          fill="rgba(56,189,248,0.28)"
          stroke="#38BDF8"
          strokeWidth={2}
        />
        {/* Flexible 1 mm LLDPE Umbrella Membrane Bending Without Cracking */}
        <path
          d={`M 100 280 Q 620 ${248 + settleY} 1140 280`}
          fill="none"
          stroke={V10_COLORS.brass}
          strokeWidth={7}
        />
        {/* Settling Waste Core Underneath */}
        <path
          d={`M 100 294 Q 620 ${262 + settleY} 1140 294 L 1140 442 L 100 442 Z`}
          fill="rgba(71,85,105,0.46)"
          stroke="rgba(248,250,253,0.42)"
          strokeWidth={1.8}
        />
        <SvgHaloText x={620} y={376} text="DECOMPOSING WASTE SETTLES 15–25% OVER DECADES" fontSize={15} fill="#FFFFFF" />

        {/* Shedding Rainwater Arrows Off Crown */}
        <ForceVector x1={380} y1={146} x2={220} y2={166} label="" startFrame={8} />
        <ForceVector x1={860} y1={146} x2={1020} y2={166} label="" startFrame={8} />

        <SvgLabelPill x={244} y={480} text="1 mm STRETCHY LLDPE" subtext="BENDS WITHOUT TEARING" tone="brass" fontSize={15} subFontSize={12} />
        <SvgLabelPill x={620} y={480} text="ZERO FRESH RAINWATER" subtext="CUTS NEW LEACHATE GENERATION" tone="cyan" fontSize={15} subFontSize={12} />
        <SvgLabelPill x={996} y={480} text="30-YEAR FEDERAL CARE" subtext="GROUNDWATER · GAS · PUMPS" tone="navy" fontSize={15} subFontSize={12} />
      </svg>
    );
  }

  // Vacuum Tightrope Mode (16:9 or 9:16)
  if (vertical) {
    return (
      <svg viewBox="0 0 860 980" style={{ width: "100%", height: "100%" }}>
        <rect x={44} y={34} width={664} height={56} rx={8} fill="rgba(10,31,58,0.88)" stroke={V10_COLORS.brass} strokeWidth={2} />
        <SvgHaloText x={376} y={69} text="LANDFILL GAS VACUUM TIGHTROPE" fontSize={21} fill="#FFFFFF" />

        {/* 3 Stacked Operational Pressure Zones (Cleanly Inside x <= 708!) */}
        {/* Zone 1: Too Weak */}
        <rect x={44} y={120} width={664} height={176} rx={10} fill="rgba(217,155,38,0.20)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
        <SvgLabelPill x={228} y={178} text="0 kPa · TOO WEAK" subtext="PRESSURE BUILDS UP" tone="brass" fontSize={17} subFontSize={12} />
        <SvgHaloText x={520} y={184} text="50% CH4 ESCAPES" fontSize={18} fill="#FFFFFF" />
        <SvgHaloText x={520} y={222} text="28× HEAT · BASEMENT RISK" fontSize={14} fill="#BAE6FD" />

        {/* Zone 2: Optimal Sweet Spot */}
        <rect x={44} y={326} width={664} height={212} rx={10} fill="rgba(47,183,255,0.24)" stroke="#38BDF8" strokeWidth={3.2} />
        <SvgLabelPill x={228} y={396} text="-5 kPa · SWEET SPOT" subtext="BALANCED WELLHEADS" tone="cyan" fontSize={18} subFontSize={12} />
        <SvgHaloText x={524} y={398} text="SAFE CH4 HARVEST" fontSize={19} fill="#FFFFFF" />
        <SvgHaloText x={524} y={436} text="0% O2 INTRUSION" fontSize={15} fill="#86EFAC" />
        <SvgHaloText x={524} y={474} text="20,000+ HOMES POWER" fontSize={15} fill="#BAE6FD" />

        {/* Zone 3: Too Hard -> Subterranean Fire */}
        <rect x={44} y={568} width={664} height={192} rx={10} fill="rgba(217,30,54,0.28)" stroke="#FCA5A5" strokeWidth={2.8} />
        <SvgLabelPill x={228} y={634} text="-15 kPa · TOO HARD" subtext="SUCKS OUTSIDE O2 IN" tone="crimson" fontSize={17} subFontSize={12} />
        <SvgHaloText x={524} y={634} text="> 65°C RUNAWAY" fontSize={19} fill="#FFFFFF" />
        <SvgHaloText x={524} y={672} text="UNDERGROUND TRASH FIRE" fontSize={15} fill="#FCA5A5" />
        <SvgHaloText x={524} y={710} text="BURNS FOR YEARS" fontSize={14} fill="#FFFFFF" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
      <rect x={42} y={32} width={1156} height={496} rx={10} fill="rgba(10,31,58,0.74)" stroke="rgba(248,250,253,0.68)" strokeWidth={2} />
      <SvgHaloText x={620} y={72} text="NEGATIVE-PRESSURE EXTRACTION TIGHTROPE · 30–60 m GAS WELLS" fontSize={18} fill="#FFFFFF" />

      {/* 3 Horizontal Engineering Operating Zones */}
      {/* Zone 1: Too Weak */}
      <rect x={76} y={114} width={336} height={310} rx={10} fill="rgba(217,155,38,0.18)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
      <SvgLabelPill x={244} y={160} text="0 kPa · TOO WEAK" subtext="POSITIVE CORE PRESSURE" tone="brass" fontSize={16} subFontSize={12} />
      <ForceVector x1={244} y1={342} x2={244} y2={236} label="" startFrame={8} />
      <SvgHaloText x={244} y={376} text="METHANE MIGRATES OUT" fontSize={15} fill="#FFFFFF" />
      <SvgHaloText x={244} y={404} text="5–15% AIR EXPLOSION BAND" fontSize={13} fill="#BAE6FD" />

      {/* Zone 2: Sweet Spot */}
      <rect x={452} y={106} width={336} height={326} rx={10} fill="rgba(47,183,255,0.22)" stroke="#38BDF8" strokeWidth={3.2} />
      <SvgLabelPill x={620} y={156} text="-5 kPa · SWEET SPOT" subtext="GENTLE BALANCED VACUUM" tone="cyan" fontSize={17} subFontSize={12} />
      <circle cx={620} cy={276} r={54} fill="rgba(10,31,58,0.82)" stroke="#38BDF8" strokeWidth={2.8} />
      <text
        x={620}
        y={272}
        textAnchor="middle"
        fontFamily={V10_FONTS.mono}
        fontSize={26}
        fontWeight={800}
        fill="#FFFFFF"
      >
        -5 kPa
      </text>
      <text
        x={620}
        y={298}
        textAnchor="middle"
        fontFamily={V10_FONTS.mono}
        fontSize={13}
        fontWeight={700}
        fill="#86EFAC"
      >
        O2 &lt; 1%
      </text>
      <SvgHaloText x={620} y={374} text="SCRUBBED CH4 TO TURBINES" fontSize={15} fill="#FFFFFF" />
      <SvgHaloText x={620} y={404} text="20,000+ HOMES POWERED" fontSize={13} fill="#86EFAC" />

      {/* Zone 3: Over-Vacuum Fire */}
      <rect x={828} y={114} width={336} height={310} rx={10} fill="rgba(217,30,54,0.24)" stroke="#FCA5A5" strokeWidth={2.6} />
      <SvgLabelPill x={996} y={160} text="-15 kPa · TOO HARD" subtext="SUCKS OUTSIDE O2 DOWN" tone="crimson" fontSize={16} subFontSize={12} />
      <ForceVector x1={996} y1={236} x2={996} y2={342} label="" accent startFrame={12} />
      <SvgHaloText x={996} y={376} text="> 65°C AEROBIC RUNAWAY" fontSize={15} fill="#FFFFFF" />
      <SvgHaloText x={996} y={404} text="SUBTERRANEAN SMOLDERING FIRE" fontSize={13} fill="#FCA5A5" />

      <SvgHaloText x={620} y={482} text="WEEKLY WELLHEAD VALVE TUNING PREVENTS BOTH METHANE LEAKS & UNDERGROUND FIRES" fontSize={14} fill="#FFFFFF" />
    </svg>
  );
};
