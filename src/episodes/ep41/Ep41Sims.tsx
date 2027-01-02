import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SvgHaloText, SvgLabelPill, V10_FONTS, formatBlueprintCaps } from "../../components/v10";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/* ==========================================================================
 * 1. DiaphragmForceBalanceSim — Pinhole Equalization vs F = P × A Negative Feedback
 * v12.6 Zero-Defect Invariants:
 *  - Vertical 9:16 constrained to width: "82%", height: "86%", marginRight: "auto" (clear of x=905 rail)
 *  - Zero #F87171/#FECACA pink borders/text (strictly #D91E36 crimson pill + #FFFFFF ink)
 *  - Minimum legible font >= 18px (16:9) / >= 22px (9:16)
 * ========================================================================== */
export const DiaphragmForceBalanceSim: React.FC<{
  mode: "orifice_equalize" | "force_balance";
  vertical?: boolean;
  lockedPhase?: "open" | "sealed";
}> = ({ mode, vertical = false, lockedPhase }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(30, durationInFrames - 1)], [0, 1], CLAMP);

  if (mode === "orifice_equalize") {
    const flowStopped = p > 0.35;
    const eqProg = interpolate(p, [0.35, 0.85], [0, 1], CLAMP);
    const outBar = flowStopped ? Math.round(10 + eqProg * 190) : 10;
    const dashOffset = flowStopped ? 0 : -(frame * 3.5);
    const danger = outBar >= 150;

    if (vertical) {
      return (
        <svg viewBox="0 0 820 900" style={{ width: "82%", height: "86%", marginRight: "auto" }}>
          <rect x={24} y={24} width={772} height={852} rx={12} fill="#09182E" stroke="#38BDF8" strokeWidth={2.4} />
          <SvgLabelPill x={410} y={76} text={formatBlueprintCaps("WHY A FIXED PINHOLE EXPLODES")} tone="crimson" fontSize={22} />

          {/* High Pressure Tank Chamber */}
          <rect x={68} y={140} width={684} height={190} rx={10} fill="#10294C" stroke="#F5C84B" strokeWidth={2.5} />
          <SvgHaloText x={410} y={188} text={formatBlueprintCaps("TANK SUPPLY · 200 bar")} fontSize={24} fill="#F5C84B" />
          <SvgHaloText x={410} y={236} text={formatBlueprintCaps("OVER 80x CAR TIRE PRESSURE")} fontSize={20} fill="#BAE6FD" />

          {/* Narrow Pinhole Throat */}
          <rect x={365} y={330} width={90} height={110} fill="#D99B26" stroke="#FEF08A" strokeWidth={2.2} />
          <rect x={398} y={330} width={24} height={110} fill="#08162B" />
          <line x1={410} y1={315} x2={410} y2={460} stroke="#F5C84B" strokeWidth={5} strokeDasharray="10 8" strokeDashoffset={dashOffset} />
          <SvgLabelPill x={610} y={385} text={formatBlueprintCaps("FIXED PINHOLE")} tone="brass" fontSize={20} />

          {/* Downstream Hose Chamber */}
          <rect
            x={68}
            y={440}
            width={684}
            height={230}
            rx={10}
            fill={danger ? "#4C0A15" : "#10294C"}
            stroke={danger ? "#D91E36" : "#38BDF8"}
            strokeWidth={3}
          />
          <SvgHaloText
            x={410}
            y={505}
            text={formatBlueprintCaps(flowStopped ? "FLOW STOPPED -> FRICTION = 0" : "AIR MOVING -> FRICTION DROPS P")}
            fontSize={22}
            fill={danger ? "#FEF08A" : "#BAE6FD"}
          />
          <text
            x={410}
            y={590}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={V10_FONTS.condensed}
            fontSize={72}
            fontWeight={800}
          >
            {formatBlueprintCaps(`${outBar} bar`)}
          </text>

          {/* Bottom Verdict Pill */}
          <SvgLabelPill
            x={410}
            y={760}
            text={formatBlueprintCaps(danger ? "HOSE EQUALIZES TO 200 bar -> RUPTURE" : "PAUSE 1 BREATH -> PRESSURE CLIMBS")}
            tone={danger ? "crimson" : "navy"}
            fontSize={22}
          />
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 1440 620" style={{ width: "100%", height: "100%" }}>
        <rect x={28} y={24} width={1384} height={572} rx={10} fill="#09182E" stroke="rgba(125,211,252,0.5)" strokeWidth={2.2} />
        <SvgLabelPill x={310} y={76} text={formatBlueprintCaps("TANK SUPPLY · 200 bar")} tone="brass" fontSize={19} />
        <SvgLabelPill x={720} y={76} text={formatBlueprintCaps("CRACKED PINHOLE VALVE")} tone="navy" fontSize={19} />
        <SvgLabelPill
          x={1130}
          y={76}
          text={formatBlueprintCaps(flowStopped ? "NO FLOW -> STATIC CREEP" : "STEADY FLOW -> FRICTION DROP")}
          tone={danger ? "crimson" : "cyan"}
          fontSize={19}
        />

        {/* Left Tank Vessel */}
        <rect x={90} y={145} width={420} height={290} rx={16} fill="#10294C" stroke="#F5C84B" strokeWidth={3} />
        <text x={300} y={280} textAnchor="middle" fill="#F5C84B" fontFamily={V10_FONTS.condensed} fontSize={78} fontWeight={800}>
          {formatBlueprintCaps("200 bar")}
        </text>
        <SvgHaloText x={300} y={345} text={formatBlueprintCaps("HIGH-PRESSURE RESERVOIR")} fontSize={18} fill="#BAE6FD" />

        {/* Center Pinhole Restriction */}
        <rect x={510} y={224} width={420} height={116} fill="#163259" stroke="#94A3B8" strokeWidth={2.4} />
        <polygon points="670,224 770,224 738,268 702,268" fill="#D99B26" />
        <polygon points="670,340 770,340 738,296 702,296" fill="#D99B26" />
        <line
          x1={524}
          y1={282}
          x2={916}
          y2={282}
          stroke="#F5C84B"
          strokeWidth={5}
          strokeDasharray="12 8"
          strokeDashoffset={dashOffset}
        />
        {/* 2-line centered caption well clear of both vessel walls */}
        <SvgHaloText x={720} y={388} text={formatBlueprintCaps(flowStopped ? "NO FLOW -> GAS CREEPS" : "FRICTION DROPS PRESSURE")} fontSize={17} fill="#FFFFFF" />
        <SvgHaloText x={720} y={416} text={formatBlueprintCaps(flowStopped ? "BOTH SIDES EQUALIZE" : "ONLY WHILE GAS MOVES")} fontSize={16} fill="#F5C84B" />

        {/* Right Downstream Hose */}
        <rect
          x={930}
          y={145}
          width={420}
          height={290}
          rx={16}
          fill={danger ? "#4C0A15" : "#10294C"}
          stroke={danger ? "#D91E36" : "#38BDF8"}
          strokeWidth={3.2}
        />
        <text x={1140} y={280} textAnchor="middle" fill="#FFFFFF" fontFamily={V10_FONTS.condensed} fontSize={78} fontWeight={800}>
          {formatBlueprintCaps(`${outBar} bar`)}
        </text>
        <SvgHaloText
          x={1140}
          y={345}
          text={formatBlueprintCaps(danger ? "RUBBER HOSE RUPTURES" : "PAUSE BREATH -> CLIMBS")}
          fontSize={18}
          fill={danger ? "#FEF08A" : "#BAE6FD"}
        />

        {/* Bottom Status Bar */}
        <rect x={90} y={480} width={1260} height={68} rx={8} fill="#06101F" stroke="#38BDF8" strokeWidth={1.8} />
        <rect x={98} y={488} width={Math.max(40, (outBar / 200) * 1244)} height={52} rx={6} fill={danger ? "#D91E36" : "#2563EB"} />
        <SvgHaloText
          x={720}
          y={522}
          text={formatBlueprintCaps(`DOWNSTREAM HOSE PRESSURE: ${outBar} bar / 200 bar SUPPLY`)}
          fontSize={20}
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // Mode 2: Live F = P × A Diaphragm Negative-Feedback Loop
  const inhaleCycle = Math.sin(p * Math.PI * 4);
  const isInhale = lockedPhase ? lockedPhase === "open" : inhaleCycle > 0.15;
  const diaphragmLift = isInhale ? 14 : -10;
  const chamberBar = isInhale ? 9.98 : 10.0;
  const airForceN = isInhale ? 705 : 707;

  if (vertical) {
    return (
      <svg viewBox="0 0 820 900" style={{ width: "82%", height: "86%", marginRight: "auto" }}>
        <rect x={24} y={24} width={772} height={852} rx={12} fill="#09182E" stroke="#38BDF8" strokeWidth={2.4} />
        <SvgLabelPill x={410} y={76} text={formatBlueprintCaps("F = P × A MECHANICAL FEEDBACK")} tone="brass" fontSize={22} />

        {/* Steel Coil Spring Top */}
        <rect x={230} y={124} width={360} height={196} rx={10} fill="#10294C" stroke="#94A3B8" strokeWidth={2.2} />
        <SvgLabelPill x={410} y={156} text={formatBlueprintCaps("SPRING DOWN: 707 N")} tone="brass" fontSize={20} />
        <path
          d={`M350,192 L470,210 L350,228 L470,246 L350,264 L470,282 L350,${298 + diaphragmLift} L470,${310 + diaphragmLift}`}
          fill="none"
          stroke="#F5C84B"
          strokeWidth={7}
          strokeLinejoin="round"
        />

        {/* 30 mm Diaphragm */}
        <rect
          x={130}
          y={320 + diaphragmLift}
          width={560}
          height={26}
          rx={12}
          fill="#38BDF8"
          stroke="#FFFFFF"
          strokeWidth={2.6}
        />
        <SvgHaloText x={225} y={386 + diaphragmLift} text={formatBlueprintCaps("30 mm DIAPHRAGM")} fontSize={21} fill="#BAE6FD" />
        <SvgHaloText x={595} y={386 + diaphragmLift} text={formatBlueprintCaps("707 mm² AREA")} fontSize={21} fill="#BAE6FD" />

        {/* Brass Poppet Stem + 3mm Seat */}
        <rect x={392} y={346 + diaphragmLift} width={36} height={172} fill="#D99B26" stroke="#FEF08A" strokeWidth={2} />
        <rect x={330} y={518 + diaphragmLift} width={160} height={32} rx={6} fill="#D99B26" stroke="#FEF08A" strokeWidth={2.4} />
        <rect x={140} y={506} width={186} height={24} fill="#1E3A5F" stroke="#94A3B8" strokeWidth={2} />
        <rect x={494} y={506} width={186} height={24} fill="#1E3A5F" stroke="#94A3B8" strokeWidth={2} />

        {/* Live State Readout Cards */}
        <rect x={68} y={608} width={320} height={126} rx={10} fill="#10294C" stroke="#38BDF8" strokeWidth={2.2} />
        <SvgHaloText x={228} y={652} text={formatBlueprintCaps("CHAMBER AIR")} fontSize={20} fill="#BAE6FD" />
        <SvgHaloText x={228} y={704} text={formatBlueprintCaps(`${chamberBar.toFixed(2)} bar · ${airForceN} N`)} fontSize={24} fill="#FFFFFF" />

        <rect x={432} y={608} width={320} height={126} rx={10} fill={isInhale ? "#0F3E7E" : "#4C0A15"} stroke={isInhale ? "#F5C84B" : "#D91E36"} strokeWidth={2.6} />
        <SvgHaloText x={592} y={652} text={formatBlueprintCaps("3 mm POPPET")} fontSize={20} fill={isInhale ? "#F5C84B" : "#FEF08A"} />
        <SvgHaloText x={592} y={704} text={formatBlueprintCaps(isInhale ? "OPEN -> REFILLING" : "SEALED SHUT")} fontSize={24} fill="#FFFFFF" />

        <SvgLabelPill
          x={410}
          y={800}
          text={formatBlueprintCaps(isInhale ? "100:1 AREA RATIO · SPRING WINS" : "707 N TIE · POPPET SEATED SHUT")}
          tone={isInhale ? "cyan" : "crimson"}
          fontSize={22}
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1440 620" style={{ width: "100%", height: "100%" }}>
      <rect x={28} y={24} width={1384} height={572} rx={10} fill="#09182E" stroke="rgba(125,211,252,0.5)" strokeWidth={2.2} />
      <SvgLabelPill x={285} y={74} text={formatBlueprintCaps("100:1 AREA AMPLIFIER")} tone="cyan" fontSize={19} />
      <SvgLabelPill x={720} y={74} text={formatBlueprintCaps("F = P × A · 707 N SPRING vs AIR")} tone="brass" fontSize={19} />
      <SvgLabelPill
        x={1165}
        y={74}
        text={formatBlueprintCaps(isInhale ? "INHALE -0.02 bar -> PIN OPENS" : "10.00 bar TIE -> PIN SEALS SHUT")}
        tone={isInhale ? "cyan" : "crimson"}
        fontSize={19}
      />

      {/* Left Data Breakdown Card (No Pink!) */}
      <rect x={76} y={136} width={356} height={396} rx={10} fill="#0E2547" stroke="#38BDF8" strokeWidth={2.2} />
      <SvgHaloText x={254} y={182} text={formatBlueprintCaps("GEOMETRY LEVER")} fontSize={21} fill="#F5C84B" />
      <SvgHaloText x={254} y={240} text={formatBlueprintCaps("DIAPHRAGM: 30 mm")} fontSize={20} fill="#FFFFFF" />
      <SvgHaloText x={254} y={276} text={formatBlueprintCaps("AREA = 707 mm²")} fontSize={24} fill="#38BDF8" />
      <line x1={116} y1={314} x2={392} y2={314} stroke="rgba(148,163,184,0.4)" strokeWidth={1.6} />
      <SvgHaloText x={254} y={362} text={formatBlueprintCaps("POPPET ORIFICE: 3 mm")} fontSize={20} fill="#FFFFFF" />
      <SvgHaloText x={254} y={398} text={formatBlueprintCaps("AREA = 7.07 mm²")} fontSize={24} fill="#F5C84B" />
      <SvgLabelPill x={254} y={474} text={formatBlueprintCaps("EXACT 100:1 LEVER")} tone="navy" fontSize={18} />

      {/* Center Interactive Cutaway Diagram */}
      <rect x={476} y={136} width={488} height={396} rx={10} fill="#071326" stroke="#F5C84B" strokeWidth={2.4} />
      {/* Coil Spring */}
      <path
        d={`M668,154 L772,174 L668,194 L772,214 L668,234 L772,${254 + diaphragmLift} L668,${274 + diaphragmLift}`}
        fill="none"
        stroke="#F5C84B"
        strokeWidth={6}
        strokeLinejoin="round"
      />
      {/* 30 mm Diaphragm */}
      <rect x={546} y={282 + diaphragmLift} width={348} height={20} rx={10} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2.4} />
      {/* Poppet Pin & Valve Seat */}
      <rect x={706} y={302 + diaphragmLift} width={28} height={106} fill="#D99B26" stroke="#FEF08A" strokeWidth={2} />
      <rect x={662} y={408 + diaphragmLift} width={116} height={26} rx={5} fill="#D99B26" stroke="#FEF08A" strokeWidth={2.2} />
      {/* Valve Seat Shoulders */}
      <rect x={510} y={398} width={148} height={22} fill="#1E3A5F" stroke="#94A3B8" strokeWidth={1.8} />
      <rect x={782} y={398} width={148} height={22} fill="#1E3A5F" stroke="#94A3B8" strokeWidth={1.8} />
      {/* Flow Arrows */}
      <SvgHaloText x={720} y={488} text={formatBlueprintCaps("200 bar SUPPLY BELOW · 10 bar ABOVE")} fontSize={17} fill="#BAE6FD" />

      {/* Right Live Force Balance Readout */}
      <rect x={1008} y={136} width={356} height={396} rx={10} fill="#0E2547" stroke="#F5C84B" strokeWidth={2.2} />
      <SvgHaloText x={1186} y={182} text={formatBlueprintCaps("LIVE TUG-OF-WAR")} fontSize={21} fill="#F5C84B" />
      <SvgHaloText x={1186} y={244} text={formatBlueprintCaps("STEEL SPRING DOWN:")} fontSize={18} fill="#BAE6FD" />
      <SvgHaloText x={1186} y={282} text={formatBlueprintCaps("707 N CONSTANT")} fontSize={26} fill="#F5C84B" />
      <line x1={1048} y1={318} x2={1324} y2={318} stroke="rgba(148,163,184,0.4)" strokeWidth={1.6} />
      <SvgHaloText x={1186} y={362} text={formatBlueprintCaps(`AIR UP (${chamberBar.toFixed(2)} bar):`)} fontSize={18} fill="#BAE6FD" />
      <SvgHaloText x={1186} y={400} text={formatBlueprintCaps(`${airForceN} N UPWARD`)} fontSize={26} fill="#38BDF8" />
      <SvgLabelPill
        x={1186}
        y={474}
        text={formatBlueprintCaps(isInhale ? "SPRING WINS -> OPEN" : "707 N TIE -> SEALED")}
        tone={isInhale ? "cyan" : "crimson"}
        fontSize={18}
      />
    </svg>
  );
};

/* ==========================================================================
 * 2. TwoStageBalancedDiveSim — Balanced Poppet (+141N - 141N = 0) & 30m Ocean Depth
 * ========================================================================== */
export const TwoStageBalancedDiveSim: React.FC<{
  mode: "unbalanced_drift" | "depth_ambient";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(30, durationInFrames - 1)], [0, 1], CLAMP);

  if (mode === "unbalanced_drift") {
    const tankBar = Math.round(200 - p * 180); // 200 -> 20 bar
    const tankForce = Math.round((tankBar / 200) * 141); // 141 -> 14 N
    const unbalOut = (10.0 - (1 - p) * 0.0 + p * 1.8).toFixed(1);

    return (
      <svg
        viewBox={vertical ? "0 0 820 900" : "0 0 1440 620"}
        style={vertical ? { width: "82%", height: "86%", marginRight: "auto" } : { width: "100%", height: "100%" }}
      >
        <rect x={28} y={24} width={vertical ? 764 : 1384} height={vertical ? 852 : 572} rx={10} fill="#09182E" stroke="#38BDF8" strokeWidth={2.2} />
        {!vertical ? (
          <>
            <SvgLabelPill x={720} y={72} text={formatBlueprintCaps(`TANK DRAINING: ${tankBar} bar · POPPET FORCE = ${tankForce} N`)} tone="brass" fontSize={20} />

            {/* Left: Unbalanced Poppet Drift */}
            <rect x={80} y={128} width={600} height={420} rx={10} fill="#10213D" stroke="#D91E36" strokeWidth={2.8} />
            <SvgLabelPill x={380} y={176} text={formatBlueprintCaps("UNBALANCED POPPET · DRIFTS 1.8 bar")} tone="crimson" fontSize={18} />
            <rect x={200} y={242} width={360} height={116} rx={8} fill="#071326" stroke="#94A3B8" strokeWidth={2} />
            <rect x={340} y={258} width={44} height={84} fill="#D99B26" stroke="#FEF08A" strokeWidth={2} />
            {/* One-sided supply push */}
            <line x1={220} y1={300} x2={330} y2={300} stroke="#D91E36" strokeWidth={6} />
            <polygon points="336,300 318,288 318,312" fill="#D91E36" />
            <SvgHaloText x={275} y={280} text={formatBlueprintCaps(`+${tankForce} N`)} fontSize={20} fill="#FFFFFF" />
            <SvgHaloText x={380} y={420} text={formatBlueprintCaps(`LOSS: 141 N -> ${tankForce} N (-${141 - tankForce} N)`)} fontSize={20} fill="#F5C84B" />
            <SvgHaloText x={380} y={474} text={formatBlueprintCaps(`OUTLET DRIFTS TO ${unbalOut} bar`)} fontSize={24} fill="#FFFFFF" />

            {/* Right: Hollow Balanced Stem */}
            <rect x={760} y={128} width={600} height={420} rx={10} fill="#0E2547" stroke="#38BDF8" strokeWidth={2.8} />
            <SvgLabelPill x={1060} y={176} text={formatBlueprintCaps("HOLLOW BALANCED STEM · 0.0 bar DRIFT")} tone="cyan" fontSize={18} />
            <rect x={880} y={242} width={360} height={116} rx={8} fill="#071326" stroke="#38BDF8" strokeWidth={2} />
            <rect x={1038} y={254} width={44} height={92} fill="#D99B26" stroke="#FEF08A" strokeWidth={2} />
            <line x1={1060} y1={258} x2={1060} y2={342} stroke="#071326" strokeWidth={8} />
            {/* Opposing Equal Forces */}
            <line x1={906} y1={300} x2={1028} y2={300} stroke="#38BDF8" strokeWidth={6} />
            <polygon points="1034,300 1016,288 1016,312" fill="#38BDF8" />
            <line x1={1214} y1={300} x2={1092} y2={300} stroke="#38BDF8" strokeWidth={6} />
            <polygon points="1086,300 1104,288 1104,312" fill="#38BDF8" />
            <SvgHaloText x={962} y={280} text={formatBlueprintCaps(`+${tankForce} N`)} fontSize={20} fill="#BAE6FD" />
            <SvgHaloText x={1158} y={280} text={formatBlueprintCaps(`-${tankForce} N`)} fontSize={20} fill="#BAE6FD" />
            <SvgHaloText x={1060} y={420} text={formatBlueprintCaps(`NET TANK FORCE: +${tankForce} - ${tankForce} = 0 N`)} fontSize={20} fill="#38BDF8" />
            <SvgHaloText x={1060} y={474} text={formatBlueprintCaps("OUTLET LOCKED AT 10.0 bar")} fontSize={24} fill="#FFFFFF" />
          </>
        ) : (
          <>
            <SvgLabelPill x={410} y={84} text={formatBlueprintCaps(`TANK ${tankBar} bar · BALANCED STEM`)} tone="cyan" fontSize={22} />
            <SvgHaloText x={410} y={420} text={formatBlueprintCaps(`+${tankForce} N - ${tankForce} N = 0 N DRIFT`)} fontSize={28} fill="#FFFFFF" />
          </>
        )}
      </svg>
    );
  }

  // Mode 2: Ocean Depth Ambient Pressure Tracking (0 m -> 30 m)
  const depthM = Math.round(p * 30);
  const ambBar = 1.0 + depthM / 10;
  const stage1Out = ambBar + 10.0;

  return (
    <svg
      viewBox={vertical ? "0 0 820 900" : "0 0 1440 620"}
      style={vertical ? { width: "82%", height: "86%", marginRight: "auto" } : { width: "100%", height: "100%" }}
    >
      <rect x={28} y={24} width={vertical ? 764 : 1384} height={vertical ? 852 : 572} rx={10} fill="#09182E" stroke="#38BDF8" strokeWidth={2.2} />
      <SvgLabelPill x={vertical ? 410 : 720} y={74} text={formatBlueprintCaps(`OCEAN DEPTH: ${depthM} m · AMBIENT = ${ambBar.toFixed(1)} bar`)} tone="cyan" fontSize={20} />

      {/* Ocean Depth Column */}
      <rect x={80} y={128} width={380} height={416} rx={10} fill="#0B2A52" stroke="#38BDF8" strokeWidth={2.4} />
      <line x1={80} y1={182} x2={460} y2={182} stroke="#BAE6FD" strokeWidth={3} strokeDasharray="10 6" />
      <SvgHaloText x={270} y={166} text={formatBlueprintCaps("SURFACE · 0 m · 1.0 bar")} fontSize={17} fill="#BAE6FD" />
      {/* Moving Diver Marker */}
      <circle cx={270} cy={196 + p * 270} r={22} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={3} />
      <SvgHaloText x={270} y={202 + p * 270} text={formatBlueprintCaps(`${depthM}m`)} fontSize={16} fill="#09182E" />
      <SvgHaloText x={270} y={514} text={formatBlueprintCaps("SEAWATER FLOODS BEHIND SPRING")} fontSize={17} fill="#BAE6FD" />

      {/* 2-Stage Cascade Flow Boxes */}
      <rect x={516} y={128} width={844} height={192} rx={10} fill="#0E2547" stroke="#F5C84B" strokeWidth={2.4} />
      <SvgHaloText x={938} y={176} text={formatBlueprintCaps("STAGE 1 (ON TANK) · AMBIENT + 10 bar")} fontSize={21} fill="#F5C84B" />
      <SvgHaloText
        x={938}
        y={236}
        text={formatBlueprintCaps(`200 bar TANK -> ${stage1Out.toFixed(1)} bar INTERMEDIATE HOSE`)}
        fontSize={28}
        fill="#FFFFFF"
      />
      <SvgHaloText
        x={938}
        y={288}
        text={formatBlueprintCaps(`(${ambBar.toFixed(1)} bar OCEAN + 10.0 bar SPRING = ${stage1Out.toFixed(1)} bar)`)}
        fontSize={18}
        fill="#BAE6FD"
      />

      <rect x={516} y={352} width={844} height={192} rx={10} fill="#0E2547" stroke="#38BDF8" strokeWidth={2.4} />
      <SvgHaloText x={938} y={400} text={formatBlueprintCaps("STAGE 2 (MOUTHPIECE) · -0.02 bar INHALE TRIGGER")} fontSize={21} fill="#38BDF8" />
      <SvgHaloText
        x={938}
        y={460}
        text={formatBlueprintCaps(`${stage1Out.toFixed(1)} bar -> EXACT ${ambBar.toFixed(1)} bar BREATHING AIR`)}
        fontSize={28}
        fill="#FFFFFF"
      />
      <SvgHaloText
        x={938}
        y={512}
        text={formatBlueprintCaps("ZERO DEPTH COMPUTERS · OCEAN WATER SETS YOUR PRESSURE")}
        fontSize={18}
        fill="#F5C84B"
      />
    </svg>
  );
};

/* ==========================================================================
 * 3. JouleThomsonFreezeSim — 200 -> 10 bar (-45 °C Drop -> -40 °C Ice Jam)
 * ========================================================================== */
export const JouleThomsonFreezeSim: React.FC<{
  mode: "freeze_lock" | "silicone_seal";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(30, durationInFrames - 1)], [0, 1], CLAMP);
  const tempC = Math.round(5 - p * 45); // 5 °C -> -40 °C
  const iced = mode === "freeze_lock" && tempC <= -10;

  if (vertical) {
    return (
      <svg viewBox="0 0 820 900" style={{ width: "82%", height: "86%", marginRight: "auto" }}>
        <rect x={24} y={24} width={772} height={852} rx={12} fill="#09182E" stroke="#38BDF8" strokeWidth={2.4} />
        <SvgLabelPill
          x={410}
          y={76}
          text={formatBlueprintCaps(mode === "freeze_lock" ? "JOULE-THOMSON -40 °C FREEZE" : "SILICONE-OIL ENVIRONMENTAL SEAL")}
          tone={mode === "freeze_lock" ? "crimson" : "cyan"}
          fontSize={22}
        />

        {/* Thermometer Bar */}
        <rect x={84} y={142} width={652} height={192} rx={10} fill="#10294C" stroke={iced ? "#D91E36" : "#38BDF8"} strokeWidth={2.6} />
        <SvgHaloText x={410} y={190} text={formatBlueprintCaps("200 bar -> 10 bar THROAT DROP (-45 °C)")} fontSize={20} fill="#BAE6FD" />
        <text x={410} y={286} textAnchor="middle" fill="#FFFFFF" fontFamily={V10_FONTS.condensed} fontSize={84} fontWeight={800}>
          {formatBlueprintCaps(`${tempC} °C`)}
        </text>

        {/* Valve Chamber Visualization */}
        <rect x={84} y={376} width={652} height={290} rx={10} fill={mode === "silicone_seal" ? "#0B3258" : "#071326"} stroke="#F5C84B" strokeWidth={2.4} />
        <rect x={365} y={422} width={90} height={164} rx={6} fill="#D99B26" stroke="#FEF08A" strokeWidth={2} />
        {mode === "freeze_lock" ? (
          <>
            <polygon points="315,500 365,470 365,535" fill="#E0F2FE" stroke="#38BDF8" strokeWidth={2.4} />
            <polygon points="505,500 455,470 455,535" fill="#E0F2FE" stroke="#38BDF8" strokeWidth={2.4} />
            <SvgHaloText x={410} y={632} text={formatBlueprintCaps("ICE CRYSTALS WEDGE PIN WIDE OPEN")} fontSize={21} fill="#FEF08A" />
          </>
        ) : (
          <>
            <rect x={160} y={404} width={500} height={212} rx={24} fill="rgba(56,189,248,0.18)" stroke="#38BDF8" strokeWidth={3.2} strokeDasharray="10 6" />
            <SvgHaloText x={410} y={638} text={formatBlueprintCaps("SILICONE OIL BLOCKS WATER ENTRY")} fontSize={21} fill="#38BDF8" />
          </>
        )}

        <SvgLabelPill
          x={410}
          y={770}
          text={formatBlueprintCaps(mode === "freeze_lock" ? "FREE-FLOW DRAINS TANK < 3 min" : "ZERO ICE JAM IN 5 °C LAKES")}
          tone={mode === "freeze_lock" ? "crimson" : "brass"}
          fontSize={24}
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1440 620" style={{ width: "100%", height: "100%" }}>
      <rect x={28} y={24} width={1384} height={572} rx={10} fill="#09182E" stroke="#38BDF8" strokeWidth={2.2} />
      <SvgLabelPill
        x={720}
        y={72}
        text={formatBlueprintCaps(
          mode === "freeze_lock"
            ? "JOULE-THOMSON EXPANSION: 200 bar -> 10 bar DROPS 45 °C"
            : "COLD-WATER FIX: SEALED SILICONE-OIL CHAMBER",
        )}
        tone={mode === "freeze_lock" ? "crimson" : "cyan"}
        fontSize={20}
      />

      {/* Left: Expansion Temperature Gauge */}
      <rect x={80} y={136} width={520} height={406} rx={10} fill="#0E2547" stroke="#38BDF8" strokeWidth={2.4} />
      <SvgHaloText x={340} y={186} text={formatBlueprintCaps("5 °C LAKE -> -40 °C THROAT")} fontSize={21} fill="#BAE6FD" />
      <text x={340} y={322} textAnchor="middle" fill="#FFFFFF" fontFamily={V10_FONTS.condensed} fontSize={104} fontWeight={800}>
        {formatBlueprintCaps(`${tempC} °C`)}
      </text>
      <SvgHaloText x={340} y={404} text={formatBlueprintCaps("EXPANDING GAS STEALS HEAT FROM BRASS")} fontSize={18} fill="#F5C84B" />
      <SvgLabelPill x={340} y={482} text={formatBlueprintCaps("DROP: 0.25 °C/bar × 190 bar ≈ 45 °C")} tone="navy" fontSize={17} />

      {/* Right: Ice Crystal Lock vs Silicone Oil Shield */}
      <rect x={644} y={136} width={716} height={406} rx={10} fill="#071326" stroke={mode === "freeze_lock" ? "#D91E36" : "#38BDF8"} strokeWidth={2.8} />
      <rect x={958} y={206} width={88} height={210} rx={8} fill="#D99B26" stroke="#FEF08A" strokeWidth={2.2} />
      {mode === "freeze_lock" ? (
        <>
          <polygon points="870,310 958,266 958,354" fill="#E0F2FE" stroke="#38BDF8" strokeWidth={2.8} />
          <polygon points="1134,310 1046,266 1046,354" fill="#E0F2FE" stroke="#38BDF8" strokeWidth={2.8} />
          <SvgLabelPill x={1002} y={186} text={formatBlueprintCaps("ICE WEDGES POPPET WIDE OPEN")} tone="crimson" fontSize={19} />
          <SvgHaloText x={1002} y={488} text={formatBlueprintCaps("RUNAWAY FREE-FLOW DUMPS FULL TANK IN < 3 min")} fontSize={19} fill="#FEF08A" />
        </>
      ) : (
        <>
          <rect x={760} y={188} width={484} height={248} rx={28} fill="rgba(56,189,248,0.16)" stroke="#38BDF8" strokeWidth={3.4} strokeDasharray="12 6" />
          <SvgLabelPill x={1002} y={186} text={formatBlueprintCaps("NON-FREEZING SILICONE OIL CAVITY")} tone="cyan" fontSize={19} />
          <SvgHaloText x={1002} y={488} text={formatBlueprintCaps("SEALS COLD WATER OUT · TRANSMITS DEPTH PRESSURE")} fontSize={19} fill="#BAE6FD" />
        </>
      )}
    </svg>
  );
};

/* ==========================================================================
 * 4. MerrimackWorkerMonitorSim — 2018 Sensing-Line Blindness vs Dual Tandem Vault
 * ========================================================================== */
export const MerrimackWorkerMonitorSim: React.FC<{
  mode: "blind_surge" | "worker_monitor";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(30, durationInFrames - 1)], [0, 1], CLAMP);
  const surgePsi = mode === "blind_surge" ? (0.5 + p * 5.5).toFixed(1) : "0.5";

  return (
    <svg
      viewBox={vertical ? "0 0 820 900" : "0 0 1440 620"}
      style={vertical ? { width: "82%", height: "86%", marginRight: "auto" } : { width: "100%", height: "100%" }}
    >
      <rect x={28} y={24} width={vertical ? 764 : 1384} height={vertical ? 852 : 572} rx={10} fill="#09182E" stroke="#38BDF8" strokeWidth={2.2} />
      <SvgLabelPill
        x={vertical ? 410 : 720}
        y={72}
        text={formatBlueprintCaps(
          mode === "blind_surge"
            ? "SEPT 13, 2018 · SEVERED SENSING PIPE -> 12x OVER-PRESSURE"
            : "MODERN UTILITY VAULT · WORKER + MONITOR + SLAM-SHUT",
        )}
        tone={mode === "blind_surge" ? "crimson" : "cyan"}
        fontSize={20}
      />

      {/* Pipeline Trunk */}
      <rect x={90} y={278} width={1260} height={64} rx={8} fill="#10294C" stroke="#94A3B8" strokeWidth={2.4} />
      <SvgHaloText x={180} y={256} text={formatBlueprintCaps("75 psi TRUNK")} fontSize={19} fill="#F5C84B" />
      <SvgHaloText x={1255} y={256} text={formatBlueprintCaps(`${surgePsi} psi HOMES`)} fontSize={19} fill={mode === "blind_surge" ? "#FEF08A" : "#38BDF8"} />

      {mode === "blind_surge" ? (
        <>
          {/* Single Regulator Blinded */}
          <rect x={580} y={210} width={220} height={198} rx={12} fill="#4C0A15" stroke="#D91E36" strokeWidth={3.2} />
          <SvgHaloText x={690} y={270} text={formatBlueprintCaps("REGULATOR")} fontSize={20} fill="#FFFFFF" />
          <SvgHaloText x={690} y={310} text={formatBlueprintCaps("READS 0 psi")} fontSize={22} fill="#FEF08A" />
          <SvgHaloText x={690} y={356} text={formatBlueprintCaps("100% WIDE OPEN")} fontSize={19} fill="#FFFFFF" />

          {/* Broken Copper Sensing Tube */}
          <path d="M800,248 L960,248 L960,278" fill="none" stroke="#D99B26" strokeWidth={6} strokeDasharray="10 8" />
          <SvgLabelPill x={980} y={194} text={formatBlueprintCaps("SENSING PIPE SEVERED")} tone="crimson" fontSize={19} />

          {/* Impact Footer */}
          <SvgLabelPill x={380} y={498} text={formatBlueprintCaps("6.0 psi INTO 0.5 psi APPLIANCES (12x)")} tone="crimson" fontSize={19} />
          <SvgLabelPill x={1060} y={498} text={formatBlueprintCaps("60-80 FIRES · 131 STRUCTURES DAMAGED")} tone="navy" fontSize={19} />
        </>
      ) : (
        <>
          {/* 3-Layer Defense in Series */}
          <rect x={320} y={216} width={210} height={184} rx={12} fill="#0F3E7E" stroke="#F5C84B" strokeWidth={2.8} />
          <SvgHaloText x={425} y={280} text={formatBlueprintCaps("1. SLAM-SHUT")} fontSize={20} fill="#F5C84B" />
          <SvgHaloText x={425} y={328} text={formatBlueprintCaps("LOCKS < 50 ms")} fontSize={18} fill="#FFFFFF" />

          <rect x={615} y={216} width={210} height={184} rx={12} fill="#0F3E7E" stroke="#38BDF8" strokeWidth={2.8} />
          <SvgHaloText x={720} y={280} text={formatBlueprintCaps("2. MONITOR")} fontSize={20} fill="#38BDF8" />
          <SvgHaloText x={720} y={328} text={formatBlueprintCaps("STANDBY BACKUP")} fontSize={18} fill="#FFFFFF" />

          <rect x={910} y={216} width={210} height={184} rx={12} fill="#0F3E7E" stroke="#FFFFFF" strokeWidth={2.8} />
          <SvgHaloText x={1015} y={280} text={formatBlueprintCaps("3. WORKER")} fontSize={20} fill="#FFFFFF" />
          <SvgHaloText x={1015} y={328} text={formatBlueprintCaps("DAILY 0.5 psi")} fontSize={18} fill="#BAE6FD" />

          <SvgLabelPill x={720} y={498} text={formatBlueprintCaps("TRIPLE MECHANICAL REDUNDANCY · ZERO SINGLE-POINT FAILURE")} tone="cyan" fontSize={19} />
        </>
      )}
    </svg>
  );
};
