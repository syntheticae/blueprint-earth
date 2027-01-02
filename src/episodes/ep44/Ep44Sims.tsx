import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  SvgHaloText,
  SvgLabelPill,
  formatBlueprintCaps,
} from "../../components/v10";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/* ==========================================================================
 * SIM 1: ConicalTaperSteeringSim
 * Modes: "flat_fail" (naive flat cylinders drag & jump) | "conical_steer" (1:20 rim-to-rim cone)
 * ========================================================================== */
export const ConicalTaperSteeringSim: React.FC<{
  mode: "flat_fail" | "conical_steer";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(24, durationInFrames - 12)], [0, 1], CLAMP);
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.22);

  if (vertical) {
    const isFail = mode === "flat_fail";
    const shiftX = isFail ? p * 26 : 16 * Math.sin(Math.min(1, p * 1.4) * Math.PI * 0.5);
    return (
      <svg viewBox="0 0 780 740" style={{ width: "100%", height: "100%", display: "block" }}>
        <rect x={16} y={16} width={748} height={708} rx={12} fill="#0A2042" stroke="rgba(125,211,252,0.52)" strokeWidth={2.2} />
        <SvgLabelPill
          x={390}
          y={54}
          text={formatBlueprintCaps(isFail ? "FLAT CYLINDERS ON SOLID AXLE" : "1:20 OUTWARD CONICAL TREAD")}
          tone={isFail ? "crimson" : "brass"}
          fontSize={20}
        />

        {/* Upper Cross-Section View (y: 94..400) */}
        <rect x={44} y={96} width={692} height={290} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.6} />
        {/* Two Steel Rails */}
        <rect x={186} y={322} width={56} height={42} rx={4} fill="#94A3B8" stroke="#F2EDE4" strokeWidth={1.8} />
        <rect x={538} y={322} width={56} height={42} rx={4} fill="#94A3B8" stroke="#F2EDE4" strokeWidth={1.8} />
        <SvgHaloText x={214} y={379} text={formatBlueprintCaps("INNER RAIL")} fontSize={17} fill="#BAE6FD" />
        <SvgHaloText x={566} y={379} text={formatBlueprintCaps("OUTER RAIL")} fontSize={17} fill="#F5C84B" />

        {/* Wheelset Cross-Section */}
        <g transform={`translate(${shiftX.toFixed(1)}, 0)`}>
          <rect x={176} y={208} width={428} height={26} rx={4} fill="#CBD5E1" stroke="#FFFFFF" strokeWidth={2} />
          {isFail ? (
            <>
              <rect x={174} y={144} width={78} height={176} rx={4} fill="rgba(217,30,54,0.32)" stroke="#F5C84B" strokeWidth={2.6} />
              <rect x={528} y={144} width={78} height={176} rx={4} fill="rgba(217,30,54,0.32)" stroke="#F5C84B" strokeWidth={2.6} />
            </>
          ) : (
            <>
              {/* Left wheel: wider near inner flange on right (x=254), narrower outward on left (x=174) */}
              <polygon points="174,166 244,142 256,142 256,318 244,318 174,294" fill="rgba(56,189,248,0.30)" stroke="#38BDF8" strokeWidth={2.8} />
              {/* Right wheel: wider near inner flange on left (x=524), narrower outward on right (x=606) */}
              <polygon points="524,142 536,142 606,166 606,294 536,318 524,318" fill="rgba(245,200,75,0.36)" stroke="#F5C84B" strokeWidth={2.8} />
            </>
          )}
          <SvgHaloText x={390} y={196} text={formatBlueprintCaps("SOLID AXLE · SAME RPM")} fontSize={16} fill="#FFFFFF" />
        </g>

        {/* Contact indicators */}
        {isFail ? (
          <>
            <circle cx={538} cy={318} r={10 + pulse * 5} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2} />
            <SvgLabelPill x={390} y={128} text={formatBlueprintCaps("R_OUT = R_IN -> DRAGS & JUMPS")} tone="crimson" fontSize={18} />
          </>
        ) : (
          <>
            <circle cx={214} cy={316} r={8} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} />
            <circle cx={566} cy={316} r={10} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2} />
            <SvgLabelPill x={200} y={128} text={formatBlueprintCaps("SMALL R_IN")} tone="cyan" fontSize={17} />
            <SvgLabelPill x={578} y={128} text={formatBlueprintCaps("WIDER R_OUT")} tone="brass" fontSize={17} />
            <line x1={476} y1={348} x2={528} y2={316} stroke="#22C55E" strokeWidth={2} strokeDasharray="5 4" />
            <SvgLabelPill x={390} y={352} text={formatBlueprintCaps("Δy = 5\u00A0mm · CLEAR")} tone="cyan" fontSize={15} />
          </>
        )}

        {/* Lower Top-Down Curve Trajectory (y: 410..695) */}
        <rect x={44} y={412} width={692} height={284} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.6} />
        <path d="M 110 645 Q 340 505 675 470" fill="none" stroke="#94A3B8" strokeWidth={8} />
        <path d="M 140 676 Q 360 546 686 516" fill="none" stroke="#CBD5E1" strokeWidth={8} />
        {isFail ? (
          <>
            <line x1={260} y1={590} x2={520} y2={480} stroke="#D91E36" strokeWidth={5} strokeDasharray="10 8" />
            <SvgLabelPill x={390} y={650} text={formatBlueprintCaps("FLAT AXLE FORCES STRAIGHT -> FLANGE CRASH")} tone="crimson" fontSize={18} />
          </>
        ) : (
          <>
            <path d="M 125 660 Q 350 525 680 493" fill="none" stroke="#38BDF8" strokeWidth={5} strokeDasharray="12 7" />
            <SvgLabelPill x={390} y={650} text={formatBlueprintCaps("5\u00A0mm SHIFT STEERS 1,400\u00A0m CURVE · ZERO SCRAPE")} tone="cyan" fontSize={18} />
          </>
        )}
      </svg>
    );
  }

  const isFail = mode === "flat_fail";
  const shiftX = isFail ? p * 34 : 20 * Math.sin(Math.min(1, p * 1.4) * Math.PI * 0.5);

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%", display: "block" }}>
      <rect x={24} y={20} width={1192} height={500} rx={12} fill="#0A2042" stroke="rgba(125,211,252,0.52)" strokeWidth={2.2} />

      {/* Left Bay: Cross-Section Wheelset Geometry (x: 48..700) */}
      <rect x={48} y={44} width={652} height={452} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.6} />
      <SvgLabelPill
        x={374}
        y={78}
        text={formatBlueprintCaps(isFail ? "NAIVE FLAT CYLINDERS (WELDED AXLE)" : "AAR / EN 13715 · 1:20 OUTWARD CONICAL TREAD")}
        tone={isFail ? "crimson" : "brass"}
        fontSize={17}
      />

      {/* Twin 1:40 Canted Steel Rails */}
      <path d="M 184 378 L 238 378 L 232 426 L 248 436 L 174 436 L 190 426 Z" fill="#CBD5E1" stroke="#FFFFFF" strokeWidth={1.6} />
      <path d="M 510 378 L 564 378 L 558 426 L 574 436 L 500 436 L 516 426 Z" fill="#CBD5E1" stroke="#FFFFFF" strokeWidth={1.6} />
      <SvgHaloText x={211} y={462} text={formatBlueprintCaps("INNER RAIL (1:40 CANT)")} fontSize={15} fill="#BAE6FD" />
      <SvgHaloText x={537} y={462} text={formatBlueprintCaps("OUTER RAIL (1:40 CANT)")} fontSize={15} fill="#F5C84B" />

      {/* Rigid Axle + Conical or Flat Wheels */}
      <g transform={`translate(${shiftX.toFixed(1)}, 0)`}>
        <rect x={166} y={248} width={416} height={28} rx={4} fill="#CBD5E1" stroke="#FFFFFF" strokeWidth={2} />
        {isFail ? (
          <>
            <rect x={164} y={176} width={82} height={198} rx={4} fill="rgba(217,30,54,0.34)" stroke="#F5C84B" strokeWidth={2.6} />
            <rect x={502} y={176} width={82} height={198} rx={4} fill="rgba(217,30,54,0.34)" stroke="#F5C84B" strokeWidth={2.6} />
          </>
        ) : (
          <>
            {/* Left wheel: wider at inner flange (x=248), narrower outward (x=162) */}
            <polygon points="162,202 238,176 250,176 250,374 238,374 162,348" fill="rgba(56,189,248,0.28)" stroke="#38BDF8" strokeWidth={2.6} />
            {/* Right wheel: wider at inner flange (x=498), narrower outward (x=586) */}
            <polygon points="498,176 510,176 586,202 586,348 510,374 498,374" fill="rgba(245,200,75,0.34)" stroke="#F5C84B" strokeWidth={2.6} />
          </>
        )}
        <SvgHaloText x={374} y={236} text={formatBlueprintCaps("SOLID AXLE · SAME RPM")} fontSize={15} fill="#FFFFFF" />
      </g>

      {isFail ? (
        <>
          <circle cx={506 + shiftX} cy={372} r={10 + pulse * 5} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2} />
          <SvgLabelPill x={374} y={134} text={formatBlueprintCaps("R_OUT = R_IN -> OUTER WHEEL LAGS & BINDS")} tone="crimson" fontSize={16} />
        </>
      ) : (
        <>
          <circle cx={211} cy={374} r={8} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} />
          <circle cx={537} cy={374} r={10} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2} />
          <SvgLabelPill x={198} y={134} text={formatBlueprintCaps("SMALLER R_IN")} tone="cyan" fontSize={16} />
          <SvgLabelPill x={548} y={134} text={formatBlueprintCaps("LARGER R_OUT")} tone="brass" fontSize={16} />
          <line x1={462} y1={408} x2={514} y2={364} stroke="#22C55E" strokeWidth={2.2} strokeDasharray="5 4" />
          <circle cx={514} cy={364} r={4.5} fill="#22C55E" stroke="#FFFFFF" strokeWidth={1.5} />
          <SvgLabelPill x={374} y={412} text={formatBlueprintCaps("Δy = 5\u00A0mm · FLANGE CLEAR")} tone="cyan" fontSize={15} />
        </>
      )}

      {/* Right Bay: Plan View Curve Steering Proof (x: 724..1192) */}
      <rect x={724} y={44} width={468} height={452} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.6} />
      <SvgLabelPill
        x={958}
        y={78}
        text={formatBlueprintCaps(isFail ? "PLAN VIEW · STRAIGHT TANGENT JUMP" : "PLAN VIEW · AUTOMATIC CURVE RADIUS")}
        tone={isFail ? "crimson" : "cyan"}
        fontSize={16}
      />

      {/* Curved Twin Rails */}
      <path d="M 780 415 Q 920 215 1145 145" fill="none" stroke="#94A3B8" strokeWidth={8} />
      <path d="M 822 440 Q 956 254 1162 192" fill="none" stroke="#CBD5E1" strokeWidth={8} />

      {isFail ? (
        <>
          <line x1={815} y1={410} x2={1065} y2={155} stroke="#D91E36" strokeWidth={5} strokeDasharray="10 8" />
          <circle cx={995} cy={226} r={12 + pulse * 5} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2} />
          <SvgLabelPill x={958} y={356} text={formatBlueprintCaps("FLANGE CLIMBS RAIL HEAD")} tone="crimson" fontSize={16} />
          <SvgHaloText x={958} y={464} text={formatBlueprintCaps("SKIDS · SHRIEKS · DERAILS")} fontSize={16} fill="#F5C84B" />
        </>
      ) : (
        <>
          <path d="M 801 428 Q 938 234 1154 168" fill="none" stroke="#38BDF8" strokeWidth={4.5} strokeDasharray="12 7" />
          <SvgLabelPill x={958} y={354} text={formatBlueprintCaps("R = 1,400\u00A0m NATURAL ARC")} tone="brass" fontSize={16} />
          <SvgHaloText x={958} y={464} text={formatBlueprintCaps("ZERO STEERING GEAR · ZERO FLANGE SCRAPE")} fontSize={15} fill="#BAE6FD" />
        </>
      )}
    </svg>
  );
};

/* ==========================================================================
 * SIM 2: HertzianContactPatchSim
 * Modes: "dime_stress" (15 t on 1.3 cm2 < dime, 1,100 MPa, 10x lower drag)
 *      | "leaf_glaze" (pectin film mu=0.30->0.04 + quartz sand blast)
 * ========================================================================== */
export const HertzianContactPatchSim: React.FC<{
  mode: "dime_stress" | "leaf_glaze";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(24, durationInFrames - 12)], [0, 1], CLAMP);
  const sandCycle = (frame % 36) / 36;
  const isLeaf = mode === "leaf_glaze";

  if (vertical) {
    return (
      <svg viewBox="0 0 780 740" style={{ width: "100%", height: "100%", display: "block" }}>
        <rect x={16} y={16} width={748} height={708} rx={12} fill="#0A2042" stroke="rgba(125,211,252,0.52)" strokeWidth={2.2} />
        <SvgLabelPill
          x={390}
          y={54}
          text={formatBlueprintCaps(isLeaf ? "WET LEAF PECTIN GLAZE VS QUARTZ SAND" : "15\u00A0t LOAD ON 1.3\u00A0cm² STEEL PATCH")}
          tone={isLeaf ? "crimson" : "brass"}
          fontSize={19}
        />

        {/* Upper Contact Nip Bay */}
        <rect x={44} y={96} width={692} height={310} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.6} />
        {/* Giant Wheel Arc Pressing Down */}
        <path d="M 185 124 A 240 240 0 0 0 595 124 L 595 100 L 185 100 Z" fill="rgba(148,163,184,0.30)" stroke="#CBD5E1" strokeWidth={3} />
        {/* Rail Crown */}
        <rect x={100} y={310} width={580} height={64} rx={8} fill="#475569" stroke="#E2E8F0" strokeWidth={2.4} />
        {/* 15 t Downward Force Vector */}
        <line x1={390} y1={134} x2={390} y2={284} stroke="#F5C84B" strokeWidth={8} strokeLinecap="round" />
        <polygon points="390,306 374,278 406,278" fill="#F5C84B" />
        <SvgLabelPill x={390} y={168} text={formatBlueprintCaps("15\u00A0t WHEEL LOAD")} tone="brass" fontSize={18} />

        {isLeaf ? (
          <>
            {/* Black Pectin Glaze Layer on Rail */}
            <rect x={230} y={302} width={320} height={12} rx={5} fill="#090E16" stroke="#D91E36" strokeWidth={2.2} />
            {/* Pneumatic Quartz Sand Nozzle on Left */}
            <rect x={82} y={240} width={96} height={22} rx={5} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={1.8} />
            {[0, 1, 2, 3, 4].map((i) => {
              const frac = (sandCycle + i * 0.2) % 1;
              return (
                <circle
                  key={i}
                  cx={182 + frac * 170}
                  cy={252 + frac * 54 + Math.sin(i * 2.1) * 6}
                  r={4.5}
                  fill="#F5C84B"
                  opacity={1 - frac * 0.3}
                />
              );
            })}
            <SvgLabelPill x={176} y={214} text={formatBlueprintCaps("QUARTZ SAND JET")} tone="brass" fontSize={16} />
            <SvgLabelPill x={568} y={272} text={formatBlueprintCaps("PECTIN FILM μ=0.04")} tone="crimson" fontSize={16} />
          </>
        ) : (
          <>
            {/* Hertzian Elastic Stress Rings */}
            <ellipse cx={390} cy={310} rx={54} ry={14} fill="rgba(217,30,54,0.65)" stroke="#FFFFFF" strokeWidth={2} />
            <ellipse cx={390} cy={310} rx={88} ry={22} fill="none" stroke="#F5C84B" strokeWidth={2} strokeDasharray="6 5" />
            <SvgLabelPill x={575} y={266} text={formatBlueprintCaps("1,100\u00A0MPa STRESS")} tone="crimson" fontSize={17} />
          </>
        )}

        {/* Bottom Comparison Bay */}
        <rect x={44} y={422} width={692} height={272} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.6} />
        {isLeaf ? (
          <>
            <SvgHaloText x={390} y={462} text={formatBlueprintCaps("RAIL ADHESION COLLAPSE (7.5× DROP)")} fontSize={19} fill="#BAE6FD" />
            <rect x={86} y={492} width={520} height={38} rx={6} fill="#38BDF8" />
            <SvgHaloText x={198} y={517} text={formatBlueprintCaps("DRY STEEL  μ = 0.30")} fontSize={18} fill="#090E16" />
            <rect x={86} y={548} width={380} height={38} rx={6} fill="#22C55E" />
            <SvgHaloText x={210} y={573} text={formatBlueprintCaps("WITH QUARTZ SAND  μ = 0.22")} fontSize={18} fill="#090E16" />
            <rect x={86} y={604} width={72} height={38} rx={6} fill="#D91E36" />
            <SvgLabelPill x={352} y={623} text={formatBlueprintCaps("WET LEAVES  μ = 0.04 (< ICE)")} tone="crimson" fontSize={18} />
          </>
        ) : (
          <>
            {/* Top-Down Dime vs 1.3 cm2 Contact Patch */}
            <circle cx={230} cy={556} r={78} fill="rgba(186,230,253,0.16)" stroke="#BAE6FD" strokeWidth={2.6} strokeDasharray="8 6" />
            <ellipse cx={230} cy={556} rx={62} ry={40} fill="rgba(217,30,54,0.68)" stroke="#FFFFFF" strokeWidth={2.4} />
            <SvgHaloText x={230} y={562} text={formatBlueprintCaps("1.3\u00A0cm²")} fontSize={20} fill="#FFFFFF" />
            <SvgHaloText x={230} y={664} text={formatBlueprintCaps("SMALLER THAN A US DIME")} fontSize={16} fill="#F5C84B" />

            {/* Right Rolling Drag 10x Advantage */}
            <SvgHaloText x={548} y={474} text={formatBlueprintCaps("ROLLING RESISTANCE")} fontSize={18} fill="#BAE6FD" />
            <rect x={410} y={504} width={280} height={42} rx={6} fill="#D91E36" />
            <SvgHaloText x={550} y={531} text={formatBlueprintCaps("RUBBER TIRE: 0.010")} fontSize={18} fill="#FFFFFF" />
            <rect x={410} y={566} width={34} height={42} rx={6} fill="#38BDF8" />
            <SvgLabelPill x={578} y={587} text={formatBlueprintCaps("STEEL: 0.001 (10× LESS)")} tone="cyan" fontSize={17} />
          </>
        )}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%", display: "block" }}>
      <rect x={24} y={20} width={1192} height={500} rx={12} fill="#0A2042" stroke="rgba(125,211,252,0.52)" strokeWidth={2.2} />

      {/* Left Bay: Hertzian Wheel-on-Rail Contact Nip (x: 48..668) */}
      <rect x={48} y={44} width={620} height={452} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.6} />
      <SvgLabelPill
        x={358}
        y={78}
        text={formatBlueprintCaps(isLeaf ? "1,100\u00A0MPa CRUSHES WET LEAVES INTO PECTIN" : "HERTZ (1881) · ELASTIC STEEL FLATTENING")}
        tone={isLeaf ? "crimson" : "brass"}
        fontSize={16}
      />

      {/* Curved Steel Wheel Segment */}
      <path d="M 140 138 A 270 270 0 0 0 576 138 L 576 112 L 140 112 Z" fill="rgba(148,163,184,0.28)" stroke="#CBD5E1" strokeWidth={2.8} />
      {/* Steel Rail Head */}
      <rect x={92} y={346} width={532} height={74} rx={8} fill="#475569" stroke="#E2E8F0" strokeWidth={2.2} />
      {/* 15 t Load Arrow */}
      <line x1={358} y1={146} x2={358} y2={314} stroke="#F5C84B" strokeWidth={8} strokeLinecap="round" />
      <polygon points="358,338 342,310 374,310" fill="#F5C84B" />
      <SvgLabelPill x={358} y={182} text={formatBlueprintCaps("15\u00A0t / WHEEL")} tone="brass" fontSize={17} />

      {isLeaf ? (
        <>
          <rect x={198} y={336} width={320} height={12} rx={5} fill="#090E16" stroke="#D91E36" strokeWidth={2.4} />
          {/* Pneumatic Sand Nozzle */}
          <rect x={76} y={262} width={104} height={24} rx={5} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={1.8} />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const frac = (sandCycle + i * 0.166) % 1;
            return (
              <circle
                key={i}
                cx={184 + frac * 150}
                cy={274 + frac * 62 + Math.sin(i * 1.7) * 5}
                r={4.2}
                fill="#F5C84B"
              />
            );
          })}
          <SvgLabelPill x={164} y={232} text={formatBlueprintCaps("QUARTZ SAND JET")} tone="brass" fontSize={15} />
          <SvgLabelPill x={534} y={292} text={formatBlueprintCaps("PECTIN FILM μ=0.04")} tone="crimson" fontSize={15} />
          <SvgHaloText x={358} y={462} text={formatBlueprintCaps("BRAKING DISTANCE TRIPLES · FLAT SPOTS BURN TREAD")} fontSize={15} fill="#BAE6FD" />
        </>
      ) : (
        <>
          <ellipse cx={358} cy={346} rx={58} ry={15} fill="rgba(217,30,54,0.72)" stroke="#FFFFFF" strokeWidth={2} />
          <ellipse cx={358} cy={346} rx={96} ry={24} fill="none" stroke="#F5C84B" strokeWidth={2} strokeDasharray="6 5" />
          <SvgLabelPill x={532} y={294} text={formatBlueprintCaps("1,100\u00A0MPa PEAK")} tone="crimson" fontSize={16} />
          <SvgHaloText x={358} y={462} text={formatBlueprintCaps("11,000× ATMOSPHERIC PRESSURE · ELASTIC REBOUND")} fontSize={15} fill="#BAE6FD" />
        </>
      )}

      {/* Right Bay: Scale Proof or Friction Collapse (x: 692..1192) */}
      <rect x={692} y={44} width={500} height={452} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.6} />
      {isLeaf ? (
        <>
          <SvgLabelPill x={942} y={78} text={formatBlueprintCaps("ADHESION COEFFICIENT (μ)")} tone="cyan" fontSize={16} />
          <SvgHaloText x={730} y={154} textAnchor="start" text={formatBlueprintCaps("DRY STEEL RAIL")} fontSize={16} fill="#F2EDE4" />
          <rect x={730} y={168} width={Math.round(390 * Math.min(1, p * 1.6))} height={36} rx={6} fill="#38BDF8" />
          <SvgHaloText x={1135} y={192} textAnchor="end" text="0.30" fontSize={18} fill="#FFFFFF" />

          <SvgHaloText x={730} y={248} textAnchor="start" text={formatBlueprintCaps("SAND-GRIT RESTORED")} fontSize={16} fill="#F2EDE4" />
          <rect x={730} y={262} width={Math.round(286 * Math.min(1, p * 1.6))} height={36} rx={6} fill="#22C55E" />
          <SvgHaloText x={1060} y={286} textAnchor="end" text="0.22" fontSize={18} fill="#FFFFFF" />

          <SvgHaloText x={730} y={342} textAnchor="start" text={formatBlueprintCaps("WET LEAF PECTIN GLAZE")} fontSize={16} fill="#F5C84B" />
          <rect x={730} y={356} width={Math.round(52 * Math.min(1, p * 1.6))} height={36} rx={6} fill="#D91E36" />
          <SvgLabelPill x={968} y={374} text={formatBlueprintCaps("0.04 (> 7× SLICKER)")} tone="crimson" fontSize={16} />
        </>
      ) : (
        <>
          <SvgLabelPill x={942} y={78} text={formatBlueprintCaps("CONTACT FOOTPRINT VS US DIME")} tone="cyan" fontSize={16} />
          {/* Dime dashed outer ring + 1.3 cm² crimson Hertzian oval positioned cleanly on left of bay */}
          <circle cx={832} cy={236} r={82} fill="rgba(186,230,253,0.14)" stroke="#BAE6FD" strokeWidth={2.5} strokeDasharray="8 6" />
          <ellipse cx={832} cy={236} rx={54} ry={34} fill="rgba(217,30,54,0.78)" stroke="#FFFFFF" strokeWidth={2.4} />
          {/* Clean external callouts with leader lines (zero overflow!) */}
          <line x1={886} y1={226} x2={978} y2={192} stroke="#FFFFFF" strokeWidth={2.2} />
          <circle cx={886} cy={226} r={4} fill="#D91E36" stroke="#FFFFFF" strokeWidth={1.5} />
          <SvgLabelPill x={1068} y={192} text={formatBlueprintCaps("1.3\u00A0cm² PATCH")} tone="crimson" fontSize={16} />

          <line x1={912} y1={256} x2={978} y2={276} stroke="#BAE6FD" strokeWidth={2} strokeDasharray="5 4" />
          <circle cx={912} cy={256} r={4} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={1.5} />
          <SvgLabelPill x={1068} y={276} text={formatBlueprintCaps("US DIME 2.52\u00A0cm²")} tone="cyan" fontSize={15} />

          <SvgHaloText x={942} y={356} text={formatBlueprintCaps("SMALLER THAN A DIME · 0.001 ROLLING DRAG")} fontSize={15} fill="#F5C84B" />
          <SvgLabelPill x={942} y={422} text={formatBlueprintCaps("10× LOWER DRAG THAN TRUCK TIRES")} tone="cyan" fontSize={16} />
        </>
      )}
    </svg>
  );
};

/* ==========================================================================
 * SIM 3: KlingelHuntingStabilitySim
 * Modes: "hunting_wild" (undamped >180 km/h rail-to-rail) | "yaw_damped" (1:40 + dampers -> 320 km/h)
 * ========================================================================== */
export const KlingelHuntingStabilitySim: React.FC<{
  mode: "hunting_wild" | "yaw_damped";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const isWild = mode === "hunting_wild";
  const phase = frame * 0.16;

  const buildWave = (x0: number, x1: number, cy: number, maxAmp: number, damped: boolean) => {
    const pts: string[] = [];
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      const x = x0 + (x1 - x0) * f;
      const env = damped ? Math.exp(-f * 3.4) * 0.72 : 0.18 + Math.pow(f, 1.45) * 0.85;
      const freq = damped ? 4.5 : 8.5;
      const y = cy + Math.sin(f * Math.PI * freq - phase) * maxAmp * env;
      pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  if (vertical) {
    const wavePath = buildWave(74, 706, 326, 94, !isWild);
    return (
      <svg viewBox="0 0 780 740" style={{ width: "100%", height: "100%", display: "block" }}>
        <rect x={16} y={16} width={748} height={708} rx={12} fill="#0A2042" stroke="rgba(125,211,252,0.52)" strokeWidth={2.2} />
        <SvgLabelPill
          x={390}
          y={54}
          text={formatBlueprintCaps(isWild ? "KLINGEL HUNTING PAST 180\u00A0km/h" : "1:40 CONE + HYDRAULIC YAW DAMPERS")}
          tone={isWild ? "crimson" : "cyan"}
          fontSize={19}
        />

        {/* Top-Down Track Envelope */}
        <rect x={44} y={96} width={692} height={420} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.6} />
        <line x1={74} y1={222} x2={706} y2={222} stroke="#CBD5E1" strokeWidth={8} />
        <line x1={74} y1={430} x2={706} y2={430} stroke="#CBD5E1" strokeWidth={8} />
        <line x1={74} y1={326} x2={706} y2={326} stroke="rgba(186,230,253,0.35)" strokeWidth={2} strokeDasharray="8 6" />
        <path d={wavePath} fill="none" stroke={isWild ? "#D91E36" : "#38BDF8"} strokeWidth={6} strokeLinecap="round" />

        {isWild ? (
          <>
            <circle cx={622} cy={226} r={14} fill="#D91E36" stroke="#F5C84B" strokeWidth={3} />
            <circle cx={542} cy={426} r={14} fill="#D91E36" stroke="#F5C84B" strokeWidth={3} />
            <SvgLabelPill x={390} y={144} text={formatBlueprintCaps("FLANGES SLAM RAIL TO RAIL")} tone="crimson" fontSize={18} />
          </>
        ) : (
          <>
            <SvgLabelPill x={390} y={144} text={formatBlueprintCaps("OIL DAMPERS BLEED TWIST INTO HEAT")} tone="cyan" fontSize={18} />
          </>
        )}

        {/* Bottom 3-Pillar Readout */}
        <rect x={44} y={536} width={692} height={158} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.6} />
        <SvgLabelPill
          x={390}
          y={584}
          text={formatBlueprintCaps(isWild ? "UNDAMPED 1:20 LIMIT: ~180\u00A0km/h" : "SHINKANSEN / TGV CRUISE: 320\u00A0km/h")}
          tone={isWild ? "crimson" : "brass"}
          fontSize={20}
        />
        <SvgHaloText
          x={390}
          y={650}
          text={formatBlueprintCaps(isWild ? "KLINGEL (1883) · SELF-EXCITED SINUSOIDAL WEAVE" : "2007 STEEL-WHEEL RECORD: 574.8\u00A0km/h")}
          fontSize={17}
          fill="#BAE6FD"
        />
      </svg>
    );
  }

  const wavePath = buildWave(88, 1152, 268, 92, !isWild);

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%", display: "block" }}>
      <rect x={24} y={20} width={1192} height={500} rx={12} fill="#0A2042" stroke="rgba(125,211,252,0.52)" strokeWidth={2.2} />
      <SvgLabelPill
        x={620}
        y={58}
        text={formatBlueprintCaps(
          isWild
            ? "KLINGEL (1883) HUNTING OSCILLATION · UNDAMPED BOGIE > 180\u00A0km/h"
            : "WICKENS (1965) & SHINKANSEN CURE · 1:40 CONE + STIFF BUSHINGS + YAW DAMPERS",
        )}
        tone={isWild ? "crimson" : "cyan"}
        fontSize={17}
      />

      {/* Main Plan-View Track Corridor */}
      <rect x={54} y={92} width={1132} height={352} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.6} />
      {/* Left/Right Steel Rails */}
      <line x1={88} y1={164} x2={1152} y2={164} stroke="#CBD5E1" strokeWidth={8} />
      <line x1={88} y1={372} x2={1152} y2={372} stroke="#CBD5E1" strokeWidth={8} />
      <line x1={88} y1={268} x2={1152} y2={268} stroke="rgba(186,230,253,0.34)" strokeWidth={2} strokeDasharray="10 6" />
      <SvgHaloText x={156} y={146} text={formatBlueprintCaps("LEFT RAIL")} fontSize={15} fill="#BAE6FD" />
      <SvgHaloText x={156} y={404} text={formatBlueprintCaps("RIGHT RAIL")} fontSize={15} fill="#BAE6FD" />

      {/* Sinusoidal Axle Trajectory */}
      <path d={wavePath} fill="none" stroke={isWild ? "#D91E36" : "#38BDF8"} strokeWidth={6} strokeLinecap="round" />

      {isWild ? (
        <>
          <circle cx={882} cy={170} r={13} fill="#D91E36" stroke="#F5C84B" strokeWidth={3} />
          <circle cx={1015} cy={366} r={13} fill="#D91E36" stroke="#F5C84B" strokeWidth={3} />
          <SvgLabelPill x={882} y={128} text={formatBlueprintCaps("FLANGE IMPACT!")} tone="crimson" fontSize={16} />
          <SvgLabelPill x={620} y={478} text={formatBlueprintCaps("ENERGY GROWS FASTER THAN FRICTION -> VIOLENT RAIL-TO-RAIL SLAM")} tone="crimson" fontSize={16} />
        </>
      ) : (
        <>
          <SvgLabelPill x={340} y={128} text={formatBlueprintCaps("INITIAL 1\u00A0mm BUMP")} tone="brass" fontSize={15} />
          <SvgLabelPill x={910} y={128} text={formatBlueprintCaps("DEAD-FLAT AT 320\u00A0km/h")} tone="cyan" fontSize={16} />
          <SvgLabelPill x={620} y={478} text={formatBlueprintCaps("1:40 TREAD + STIFF BUSHINGS + OIL YAW DAMPERS -> 574.8\u00A0km/h RECORD (2007)")} tone="brass" fontSize={16} />
        </>
      )}
    </svg>
  );
};

/* ==========================================================================
 * SIM 4: ContinuousWeldedRailSim
 * Modes: "sun_kink" (58 cm/km expansion -> 100 t lateral buckle past 55°C)
 *      | "neutral_lock" (pre-stretched 35-40°C RNT + 20 kN Pandrol + granite ballast)
 * ========================================================================== */
export const ContinuousWeldedRailSim: React.FC<{
  mode: "sun_kink" | "neutral_lock";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(24, durationInFrames - 14)], [0, 1], CLAMP);
  const isKink = mode === "sun_kink";
  const kinkAmp = isKink ? Math.pow(p, 1.5) * 92 : 0;

  if (vertical) {
    return (
      <svg viewBox="0 0 780 740" style={{ width: "100%", height: "100%", display: "block" }}>
        <rect x={16} y={16} width={748} height={708} rx={12} fill="#0A2042" stroke="rgba(125,211,252,0.52)" strokeWidth={2.2} />
        <SvgLabelPill
          x={390}
          y={54}
          text={formatBlueprintCaps(isKink ? "BALLAST LOSS > 55°C -> 100\u00A0t SUN KINK" : "PRE-STRETCHED CWR · 35–40°C NEUTRAL")}
          tone={isKink ? "crimson" : "brass"}
          fontSize={18}
        />

        <rect x={44} y={96} width={692} height={410} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.6} />
        {/* Concrete Sleepers */}
        {[120, 210, 300, 390, 480, 570, 660].map((sx) => (
          <rect key={sx} x={sx - 12} y={182} width={24} height={240} rx={4} fill="rgba(148,163,184,0.28)" stroke="rgba(186,230,253,0.45)" strokeWidth={1.5} />
        ))}
        {/* Twin Welded Steel Rails */}
        <path
          d={`M 74 236 C 240 236, 310 ${(236 - kinkAmp).toFixed(1)}, 390 ${(236 - kinkAmp).toFixed(1)} C 470 ${(236 - kinkAmp).toFixed(1)}, 540 236, 706 236`}
          fill="none"
          stroke={isKink ? "#D91E36" : "#F5C84B"}
          strokeWidth={10}
          strokeLinecap="round"
        />
        <path
          d={`M 74 366 C 240 366, 310 ${(366 - kinkAmp).toFixed(1)}, 390 ${(366 - kinkAmp).toFixed(1)} C 470 ${(366 - kinkAmp).toFixed(1)}, 540 366, 706 366`}
          fill="none"
          stroke={isKink ? "#D91E36" : "#F5C84B"}
          strokeWidth={10}
          strokeLinecap="round"
        />

        <SvgLabelPill
          x={390}
          y={462}
          text={formatBlueprintCaps(isKink ? "100+\u00A0t COMPRESSION SNAPS SIDEWAYS" : "20\u00A0kN PANDROL + 300\u00A0kg TIES LOCK STRAIGHT")}
          tone={isKink ? "crimson" : "cyan"}
          fontSize={17}
        />

        <rect x={44} y={528} width={692} height={166} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.6} />
        <SvgHaloText x={390} y={584} text={formatBlueprintCaps("50°C SWING -> 58\u00A0cm EXPANSION PER km")} fontSize={19} fill="#F5C84B" />
        <SvgHaloText x={390} y={644} text={formatBlueprintCaps("FRA 49 CFR §213.119 · TRAPPED AS INTERNAL STRESS")} fontSize={16} fill="#BAE6FD" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%", display: "block" }}>
      <rect x={24} y={20} width={1192} height={500} rx={12} fill="#0A2042" stroke="rgba(125,211,252,0.52)" strokeWidth={2.2} />
      <SvgLabelPill
        x={620}
        y={58}
        text={formatBlueprintCaps(
          isKink
            ? "THERMAL BUCKLE FAILURE · RAIL > 55°C WITH WEAK BALLAST SHOULDER"
            : "FRA 49 CFR §213.119 · CONTINUOUS WELDED RAIL LOCKED AT 35–40°C NEUTRAL TEMP",
        )}
        tone={isKink ? "crimson" : "brass"}
        fontSize={17}
      />

      {/* Plan-View Track Bed */}
      <rect x={54} y={92} width={1132} height={352} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.6} />

      {/* 300 kg Concrete Sleepers */}
      {[130, 218, 306, 394, 482, 570, 658, 746, 834, 922, 1010, 1098].map((sx) => (
        <rect
          key={sx}
          x={sx - 12}
          y={156}
          width={24}
          height={224}
          rx={4}
          fill="rgba(148,163,184,0.28)"
          stroke={isKink ? "rgba(217,30,54,0.42)" : "rgba(186,230,253,0.46)"}
          strokeWidth={1.5}
        />
      ))}

      {/* Twin Welded Steel Ribbons */}
      <path
        d={`M 86 212 C 340 212, 490 ${(212 - kinkAmp).toFixed(1)}, 620 ${(212 - kinkAmp).toFixed(1)} C 750 ${(212 - kinkAmp).toFixed(1)}, 900 212, 1154 212`}
        fill="none"
        stroke={isKink ? "#D91E36" : "#F5C84B"}
        strokeWidth={10}
        strokeLinecap="round"
      />
      <path
        d={`M 86 324 C 340 324, 490 ${(324 - kinkAmp).toFixed(1)}, 620 ${(324 - kinkAmp).toFixed(1)} C 750 ${(324 - kinkAmp).toFixed(1)}, 900 324, 1154 324`}
        fill="none"
        stroke={isKink ? "#D91E36" : "#F5C84B"}
        strokeWidth={10}
        strokeLinecap="round"
      />

      {/* Compressive Axial Arrows Pushing Inward */}
      <line x1={96} y1={268} x2={250} y2={268} stroke={isKink ? "#D91E36" : "#38BDF8"} strokeWidth={6} strokeLinecap="round" />
      <polygon points="274,268 246,255 246,281" fill={isKink ? "#D91E36" : "#38BDF8"} />
      <line x1={1144} y1={268} x2={990} y2={268} stroke={isKink ? "#D91E36" : "#38BDF8"} strokeWidth={6} strokeLinecap="round" />
      <polygon points="966,268 994,255 994,281" fill={isKink ? "#D91E36" : "#38BDF8"} />

      {isKink ? (
        <>
          <SvgLabelPill x={620} y={268} text={formatBlueprintCaps("100+\u00A0t COMPRESSION -> SUN KINK!")} tone="crimson" fontSize={18} />
          <SvgLabelPill x={620} y={478} text={formatBlueprintCaps("50°C SWING = 58\u00A0cm/km EXPANSION URGE -> EXPLODES SIDEWAYS")} tone="crimson" fontSize={16} />
        </>
      ) : (
        <>
          <SvgLabelPill x={620} y={268} text={formatBlueprintCaps("20\u00A0kN CLIPS + 300\u00A0kg TIES + GRANITE BALLAST")} tone="cyan" fontSize={17} />
          <SvgLabelPill x={620} y={478} text={formatBlueprintCaps("PRE-STRETCHED AT 35–40°C RNT -> ZERO EXPANSION GAPS NEEDED")} tone="brass" fontSize={16} />
        </>
      )}
    </svg>
  );
};
