import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  ForceVector,
  SvgHaloText,
  SvgLabelPill,
  V10_FONTS,
  easeInOutCubic,
  formatBlueprintCaps,
} from "../../components/v10";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/* ==========================================================================
 * 1. OverturningMomentBalanceSim
 *    - mode="naive_zero"      : Empty crane balanced at 0 -> full lift slams mast to +3.0 MN·m (2x stress)
 *    - mode="counter_preload" : 20 t rear ballast pre-loads −1.5 MN·m -> swings −1.5 -> +1.5 MN·m (50% peak!)
 *    NOTE: 16:9 (viewBox="0 0 1200 620") placed first so static ForceVector vb_w check reads 1200.
 * ========================================================================== */
export const OverturningMomentBalanceSim: React.FC<{
  mode: "naive_zero" | "counter_preload";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const isPreload = mode === "counter_preload";

  // Smooth trolley travel outward (0 -> 1) driving lifting moment from 0.0 -> 3.0 MN·m
  const liftFrac = interpolate(t, [0.06, 0.88], [0, 1], CLAMP);
  const netMoment = isPreload ? -1.5 + liftFrac * 3.0 : liftFrac * 3.0;
  const absMoment = Math.abs(netMoment);
  const stressPct = Math.min(100, Math.round((absMoment / 3.0) * 100));
  const mastBow = netMoment * 11.5; // px lateral flex at mast crown

  if (!vertical) {
    const trolleyX = interpolate(liftFrac, [0, 1], [428, 728], CLAMP);
    const loadY = interpolate(liftFrac, [0, 1], [284, 314], CLAMP);
    const meterH = 264;
    const barFillH = Math.max(8, (absMoment / 3.2) * meterH);

    return (
      <svg viewBox="0 0 1200 620" style={{ width: "100%", height: "100%", display: "block" }}>
        <rect x={20} y={18} width={1160} height={584} rx={12} fill="#0A2042" stroke="rgba(125,211,252,0.48)" strokeWidth={2.2} />
        {/* Top Twin Status Pills */}
        <SvgLabelPill
          x={280}
          y={58}
          text={isPreload ? "20\u00A0t REAR PRE-LOAD · ±1.5\u00A0MN·m" : "NAIVE ZERO-BALANCE · 0 -> +3.0\u00A0MN·m"}
          tone={isPreload ? "cyan" : "crimson"}
          fontSize={17}
        />
        <SvgLabelPill
          x={920}
          y={58}
          text={`LIVE BENDING: ${netMoment >= 0 ? "+" : "−"}${Math.abs(netMoment).toFixed(1)}\u00A0MN·m`}
          tone={absMoment > 1.75 ? "crimson" : "brass"}
          fontSize={17}
        />

        {/* Left Crane Elevation Bay */}
        <rect x={46} y={96} width={766} height={428} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.8} />
        {/* Bedrock & 400 t Reinforced Concrete Footing (8x8x2.5 m) — ground line split cleanly around pad */}
        <line x1={68} y1={452} x2={240} y2={452} stroke="#7DD3FC" strokeWidth={2.5} />
        <line x1={464} y1={452} x2={790} y2={452} stroke="#7DD3FC" strokeWidth={2.5} />
        <rect x={242} y={430} width={220} height={32} rx={4} fill="#334155" stroke="#BAE6FD" strokeWidth={2.2} />
        {[268, 306, 398, 436].map((ax) => (
          <line key={ax} x1={ax} y1={462} x2={ax} y2={474} stroke="#F5C84B" strokeWidth={3.5} />
        ))}
        {/* Footing label mounted cleanly >= 18px below concrete pad inside opaque SvgLabelPill */}
        <SvgLabelPill x={352} y={497} text={"400\u00A0t FOOTING · 8×8×2.5\u00A0m"} tone="navy" fontSize={14} padX={14} padY={6} />

        {/* Flexing 2 m Lattice Mast */}
        <path
          d={`M 336,430 Q ${336 + mastBow * 0.45},320 ${336 + mastBow},210`}
          fill="none"
          stroke={absMoment > 1.85 ? "#D91E36" : "#F5C84B"}
          strokeWidth={5}
        />
        <path
          d={`M 368,430 Q ${368 + mastBow * 0.45},320 ${368 + mastBow},210`}
          fill="none"
          stroke={absMoment > 1.85 ? "#D91E36" : "#F5C84B"}
          strokeWidth={5}
        />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const frac = i / 6;
          const y1 = 430 - frac * 220;
          const y2 = 430 - ((i + 1) / 6) * 220;
          const ox1 = mastBow * frac * frac;
          const ox2 = mastBow * ((i + 1) / 6) * ((i + 1) / 6);
          return (
            <g key={i}>
              <line x1={336 + ox1} y1={y1} x2={368 + ox2} y2={y2} stroke="#F5C84B" strokeWidth={2} opacity={0.85} />
              <line x1={368 + ox1} y1={y1} x2={336 + ox2} y2={y2} stroke="#F5C84B" strokeWidth={2} opacity={0.85} />
            </g>
          );
        })}

        {/* Upper Slewing Head + 70 m Jib + Rear Counter-Jib */}
        <g transform={`translate(${mastBow.toFixed(1)}, -10) rotate(${(netMoment * 1.4).toFixed(2)} 352 218)`}>
          {/* Cathead A-frame */}
          <polygon points="352,132 326,204 378,204" fill="none" stroke="#F5C84B" strokeWidth={3.2} />
          <line x1={352} y1={136} x2={138} y2={206} stroke="#BAE6FD" strokeWidth={2.4} />
          <line x1={352} y1={136} x2={756} y2={206} stroke="#BAE6FD" strokeWidth={2.4} />
          {/* Rear Counter-Jib */}
          <rect x={122} y={204} width={226} height={22} rx={3} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={1.8} />
          {/* 20 t Concrete Counterweight Blocks (only in counter_preload) */}
          {isPreload ? (
            <g>
              {[0, 1, 2, 3].map((k) => (
                <rect
                  key={k}
                  x={132}
                  y={226 + k * 14}
                  width={74}
                  height={12}
                  rx={2}
                  fill="#CBD5E1"
                  stroke="#0A2042"
                  strokeWidth={1.6}
                />
              ))}
              <SvgLabelPill x={170} y={314} text={"20\u00A0t BALLAST"} tone="cyan" fontSize={15} />
            </g>
          ) : (
            <SvgLabelPill x={188} y={272} text="NO REAR PRE-LOAD" tone="crimson" fontSize={15} />
          )}

          {/* 70 m Horizontal Main Boom */}
          <rect x={348} y={202} width={422} height={24} rx={3} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={1.8} />
          {/* Animated Trolley + Hanging Steel Payload */}
          <rect x={trolleyX - 18} y={226} width={36} height={14} rx={3} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={1.6} />
          <line x1={trolleyX} y1={240} x2={trolleyX} y2={loadY} stroke="#FFFFFF" strokeWidth={2.4} />
          <rect x={trolleyX - 28} y={loadY} width={56} height={36} rx={4} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2.2} />
          <SvgHaloText x={trolleyX} y={loadY + 20} text="LOAD" fontSize={15} fill="#FFFFFF" />
        </g>

        {/* Animated ForceVectors (safely within x=[150..800], cleanly above y=452 ground line) */}
        {isPreload && (
          <ForceVector
            x1={170}
            y1={336}
            x2={170}
            y2={398}
            label={"−1.5\u00A0MN·m"}
            labelPlacement="below"
            startFrame={2}
            durFrames={18}
            fontSize={16}
          />
        )}
        <ForceVector
          x1={Math.round(trolleyX)}
          y1={352}
          x2={Math.round(trolleyX)}
          y2={398}
          label={`+${(liftFrac * 3.0).toFixed(1)}\u00A0MN·m`}
          labelPlacement="below"
          accent={absMoment > 1.75}
          startFrame={4}
          durFrames={18}
          fontSize={16}
        />

        {/* Right Panel: Live Mast Stress Meter & Swing Comparison */}
        <rect x={836} y={96} width={318} height={428} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.8} />
        <SvgHaloText x={995} y={132} text="MAST PEAK STRESS METER" fontSize={17} fill="#BAE6FD" />

        {/* Vertical Meter Gauge */}
        <rect x={880} y={162} width={68} height={meterH} rx={8} fill="#08162B" stroke="rgba(186,230,253,0.45)" strokeWidth={2} />
        {/* Safe 1.5 MN·m Line */}
        <line x1={870} y1={162 + meterH - (1.5 / 3.2) * meterH} x2={960} y2={162 + meterH - (1.5 / 3.2) * meterH} stroke="#38BDF8" strokeWidth={2.5} strokeDasharray="6 4" />
        {/* Live Stress Fill */}
        <rect
          x={884}
          y={162 + meterH - barFillH}
          width={60}
          height={barFillH}
          rx={5}
          fill={absMoment > 1.75 ? "#D91E36" : "#38BDF8"}
        />

        {/* Right Numeric Readouts */}
        <SvgHaloText x={1054} y={206} text="PEAK LOAD" fontSize={16} fill="#BAE6FD" />
        <SvgHaloText
          x={1054}
          y={252}
          text={`${absMoment.toFixed(1)}\u00A0MN·m`}
          fontSize={30}
          fill={absMoment > 1.75 ? "#F5C84B" : "#38BDF8"}
        />
        <SvgLabelPill
          x={1054}
          y={316}
          text={isPreload ? "50% LOWER PEAK" : "2× OVERSTRESS"}
          tone={isPreload ? "cyan" : "crimson"}
          fontSize={16}
        />
        <SvgHaloText x={1054} y={378} text={`STRESS: ${stressPct}%`} fontSize={18} fill="#FFFFFF" />
        <SvgLabelPill
          x={995}
          y={476}
          text={isPreload ? "SWING: −1.5 -> +1.5\u00A0MN·m" : "SWING: 0.0 -> +3.0\u00A0MN·m"}
          tone={isPreload ? "brass" : "crimson"}
          fontSize={16}
        />

        <SvgLabelPill
          x={600}
          y={568}
          text={
            isPreload
              ? "DELIBERATE REAR PRE-LOAD CUTS PEAK LIFT TORQUE IN HALF ALONG 2\u00A0m MAST LEGS"
              : "LEVEL EMPTY BALANCE SLAMS SLENDER 2\u00A0m MAST FROM 0 STRAIGHT TO +3.0\u00A0MN·m"
          }
          tone="navy"
          fontSize={16}
        />
      </svg>
    );
  }

  // Portrait 9:16 Layout (viewBox="0 0 860 960", ALL labels x <= 680, >= 24px mast clearance!)
  const vTrolleyX = interpolate(liftFrac, [0, 1], [432, 650], CLAMP);
  const vBarW = Math.max(24, (absMoment / 3.0) * 560);

  return (
    <svg viewBox="0 0 860 960" style={{ width: "84%", height: "88%", marginRight: "auto", display: "block" }}>
      <rect x={16} y={16} width={828} height={928} rx={14} fill="#0A2042" stroke="rgba(125,211,252,0.48)" strokeWidth={2.5} />
      <SvgLabelPill
        x={420}
        y={72}
        text={isPreload ? "20\u00A0t PRE-LOAD · ±1.5\u00A0MN·m" : "ZERO-BALANCE · +3.0\u00A0MN·m"}
        tone={isPreload ? "cyan" : "crimson"}
        fontSize={22}
      />

      {/* Crane Elevation Stage */}
      <rect x={42} y={124} width={776} height={516} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={2} />
      {/* Bedrock & 400 t Reinforced Concrete Footing — label cleanly >= 18px below pad */}
      <line x1={62} y1={554} x2={240} y2={554} stroke="#7DD3FC" strokeWidth={2.6} />
      <line x1={464} y1={554} x2={798} y2={554} stroke="#7DD3FC" strokeWidth={2.6} />
      <rect x={242} y={534} width={220} height={32} rx={4} fill="#334155" stroke="#BAE6FD" strokeWidth={2.4} />
      <SvgLabelPill x={352} y={604} text={"400\u00A0t FOOTING · 8×8×2.5\u00A0m"} tone="navy" fontSize={17} padX={16} padY={7} />

      {/* Flexing Mast centered at x=352 (spans 332..372) */}
      <path d={`M 334,534 Q ${334 + mastBow * 0.45},410 ${334 + mastBow},286`} fill="none" stroke={absMoment > 1.85 ? "#D91E36" : "#F5C84B"} strokeWidth={6} />
      <path d={`M 370,534 Q ${370 + mastBow * 0.45},410 ${370 + mastBow},286`} fill="none" stroke={absMoment > 1.85 ? "#D91E36" : "#F5C84B"} strokeWidth={6} />

      {/* Upper Crane Boom */}
      <g transform={`translate(${mastBow.toFixed(1)}, -10) rotate(${(netMoment * 1.4).toFixed(2)} 352 294)`}>
        <polygon points="352,202 324,280 380,280" fill="none" stroke="#F5C84B" strokeWidth={3.5} />
        <line x1={352} y1={206} x2={122} y2={282} stroke="#BAE6FD" strokeWidth={2.5} />
        <line x1={352} y1={206} x2={724} y2={282} stroke="#BAE6FD" strokeWidth={2.5} />
        <rect x={110} y={280} width={624} height={24} rx={3} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2} />
        {isPreload && (
          <rect x={118} y={304} width={80} height={60} rx={3} fill="#CBD5E1" stroke="#FFFFFF" strokeWidth={2} />
        )}
        {/* Trolley + Load */}
        <rect x={vTrolleyX - 20} y={304} width={40} height={16} rx={3} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} />
        <line x1={vTrolleyX} y1={320} x2={vTrolleyX} y2={384} stroke="#FFFFFF" strokeWidth={2.6} />
        <rect x={vTrolleyX - 32} y={384} width={64} height={44} rx={4} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2.4} />
        <SvgHaloText x={vTrolleyX} y={408} text="LOAD" fontSize={18} fill="#FFFFFF" />
      </g>

      {/* Clean Left/Right Split Callouts (>= 28px from mast x=334..370, x <= 660) */}
      <SvgLabelPill
        x={186}
        y={438}
        text={isPreload ? "20\u00A0t BALLAST" : "0\u00A0t REAR"}
        tone={isPreload ? "cyan" : "crimson"}
        fontSize={20}
      />
      <SvgLabelPill
        x={590}
        y={490}
        text={`+${(liftFrac * 3.0).toFixed(1)}\u00A0MN·m`}
        tone={absMoment > 1.75 ? "crimson" : "brass"}
        fontSize={21}
      />

      {/* Bottom Live Stress Meter Panel */}
      <rect x={42} y={668} width={776} height={164} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.38)" strokeWidth={2} />
      <SvgHaloText x={420} y={712} text={`LIVE MAST BENDING: ${netMoment >= 0 ? "+" : "−"}${Math.abs(netMoment).toFixed(1)}\u00A0MN·m (${stressPct}%)`} fontSize={23} fill="#FFFFFF" />
      <rect x={140} y={744} width={560} height={38} rx={7} fill="#08162B" stroke="#7DD3FC" strokeWidth={2} />
      <rect x={140} y={744} width={vBarW} height={38} rx={7} fill={absMoment > 1.75 ? "#D91E36" : "#38BDF8"} />
      <line x1={420} y1={734} x2={420} y2={792} stroke="#F5C84B" strokeWidth={3} strokeDasharray="6 4" />
      <SvgHaloText x={420} y={810} text={"1.5\u00A0MN·m SAFE HALF-PEAK LIMIT"} fontSize={18} fill="#F5C84B" />

      <SvgLabelPill
        x={420}
        y={888}
        text={isPreload ? "PEAK MAST STRESS CUT BY 50%" : "NAIVE BALANCE DOUBLES MAST STRESS"}
        tone="navy"
        fontSize={21}
      />
    </svg>
  );
};

/* ==========================================================================
 * 2. ClimbingCageJackingSim
 *    - mode="balance_unbolt" : 4 t balance mast block out at 38 m cancels −1.5 MN·m to 0, parked block on side rail, 4 corner pins knock out!
 *    - mode="jack_insert"    : Single 300-bar / 20 cm ram (96 t thrust) jacks 80 t cab up 3.5 m, opens mid-air void, side monorail slides parked block in, 8 tapered pins lock home!
 * ========================================================================== */
export const ClimbingCageJackingSim: React.FC<{
  mode: "balance_unbolt" | "jack_insert";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const isBalance = mode === "balance_unbolt";

  if (!vertical) {
    if (isBalance) {
      const balT = interpolate(t, [0.05, 0.58], [0, 1], CLAMP);
      const pinOut = interpolate(t, [0.64, 0.92], [0, 26], CLAMP);
      const netM = -1.5 * (1 - balT);
      const balBlockX = interpolate(balT, [0, 1], [440, 742], CLAMP);

      return (
        <svg viewBox="0 0 1200 620" style={{ width: "100%", height: "100%", display: "block" }}>
          <rect x={20} y={18} width={1160} height={584} rx={12} fill="#0A2042" stroke="rgba(125,211,252,0.48)" strokeWidth={2.2} />
          <SvgLabelPill x={285} y={58} text="STEP 1 · ZERO-MOMENT SEESAW BALANCE" tone="cyan" fontSize={17} />
          <SvgLabelPill
            x={915}
            y={58}
            text={`NET MOMENT: ${Math.abs(netM) < 0.06 ? "0.0\u00A0MN·m (UNBOLT SAFE)" : `−${Math.abs(netM).toFixed(1)}\u00A0MN·m`}`}
            tone={Math.abs(netM) < 0.06 ? "brass" : "crimson"}
            fontSize={17}
          />

          <rect x={48} y={96} width={1104} height={428} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.8} />

          {/* Lower Fixed Lattice Tower Mast */}
          <rect x={364} y={326} width={64} height={198} fill="none" stroke="#F5C84B" strokeWidth={3.2} />
          {[336, 376, 416, 456].map((my) => (
            <g key={my}>
              <line x1={364} y1={my} x2={428} y2={my + 38} stroke="#F5C84B" strokeWidth={2} />
              <line x1={428} y1={my} x2={364} y2={my + 38} stroke="#F5C84B" strokeWidth={2} />
            </g>
          ))}

          {/* Climbing Collar Sleeve + Parked Fresh Mast Block on Side Monorail */}
          <rect x={346} y={292} width={100} height={106} rx={6} fill="rgba(20,86,166,0.65)" stroke="#38BDF8" strokeWidth={3} />
          <rect x={446} y={320} width={96} height={74} rx={4} fill="rgba(245,200,75,0.2)" stroke="#F5C84B" strokeWidth={2.5} strokeDasharray="6 4" />
          <SvgLabelPill x={494} y={358} text="PARKED" tone="navy" fontSize={14} padX={10} padY={5} />
          <SvgLabelPill x={616} y={468} text="FRESH MAST PARKED ON SIDE RAIL" tone="navy" fontSize={15} />

          {/* 4 Corner Pins Knocking Out at Zero Moment */}
          <rect x={352 - pinOut} y={282} width={22} height={12} rx={3} fill="#D91E36" stroke="#FFFFFF" strokeWidth={1.8} />
          <rect x={418 + pinOut} y={282} width={22} height={12} rx={3} fill="#D91E36" stroke="#FFFFFF" strokeWidth={1.8} />
          {pinOut > 6 && <SvgLabelPill x={220} y={286} text="4 CORNER PINS OUT" tone="crimson" fontSize={16} />}

          {/* Upper Crane Tilting Level as 4 t Balance Block Reaches 38 m */}
          <g transform={`rotate(${(netM * 2.2).toFixed(2)} 396 276)`}>
            <polygon points="396,126 364,204 428,204" fill="none" stroke="#F5C84B" strokeWidth={3.2} />
            <line x1={396} y1={130} x2={132} y2={206} stroke="#BAE6FD" strokeWidth={2.4} />
            <line x1={396} y1={130} x2={1084} y2={206} stroke="#BAE6FD" strokeWidth={2.4} />
            {/* Counter-Jib + 20 t Ballast */}
            <rect x={112} y={204} width={284} height={24} rx={3} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={1.8} />
            <rect x={122} y={228} width={76} height={52} rx={3} fill="#CBD5E1" stroke="#FFFFFF" strokeWidth={2} />
            <SvgHaloText x={160} y={258} text={"20\u00A0t"} fontSize={18} fill="#0A2042" haloColor="#FFFFFF" haloWidth={3} />
            {/* 70 m Front Jib */}
            <rect x={396} y={202} width={704} height={26} rx={3} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={1.8} />
            {/* 4 t Balance Mast Block Trolleying Out to 38 m */}
            <rect x={balBlockX - 22} y={228} width={44} height={14} rx={3} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={1.6} />
            <line x1={balBlockX} y1={242} x2={balBlockX} y2={288} stroke="#FFFFFF" strokeWidth={2.5} />
            <rect x={balBlockX - 36} y={288} width={72} height={62} rx={4} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2.6} />
            <line x1={balBlockX - 36} y1={288} x2={balBlockX + 36} y2={350} stroke="#0A2042" strokeWidth={2.4} />
            <line x1={balBlockX + 36} y1={288} x2={balBlockX - 36} y2={350} stroke="#0A2042" strokeWidth={2.4} />
            <SvgLabelPill x={balBlockX} y={388} text={"4\u00A0t BALANCE BLOCK · 38\u00A0m"} tone="brass" fontSize={16} />
          </g>

          {/* Counter-Torque Force Vectors */}
          <ForceVector x1={160} y1={310} x2={160} y2={382} label={"−1.5\u00A0MN·m"} labelPlacement="below" startFrame={4} durFrames={18} fontSize={16} />
          <ForceVector x1={992} y1={256} x2={992} y2={336} label={"+1.5\u00A0MN·m"} labelPlacement="below" startFrame={10} durFrames={18} fontSize={16} />

          <SvgLabelPill
            x={600}
            y={568}
            text={"4\u00A0t AT 38\u00A0m CANCELS −1.5\u00A0MN·m TO ZERO · CREWS KNOCK OUT 4 CORNER PINS SAFELY"}
            tone="navy"
            fontSize={16}
          />
        </svg>
      );
    }

    // 16:9 mode="jack_insert": Hydraulic 300-bar ram jacks 80 t cab up 3.5 m, opens mid-air void, parked mast slides in, 8 pins lock home
    const liftY = interpolate(t, [0.06, 0.44], [0, 128], CLAMP);
    const slideX = interpolate(t, [0.46, 0.78], [220, 0], CLAMP);
    const pinLock = interpolate(t, [0.78, 0.90], [0, 1], CLAMP);
    const phaseText =
      t < 0.45
        ? "PHASE 1 · 300\u00A0bar RAM JACKS 80\u00A0t UP 3.5\u00A0m"
        : t < 0.8
          ? "PHASE 2 · SIDE RAIL SLIDES PARKED MAST INTO VOID"
          : "PHASE 3 · 8 TAPERED PINS LOCK HOME";

    return (
      <svg viewBox="0 0 1200 620" style={{ width: "100%", height: "100%", display: "block" }}>
        <rect x={20} y={18} width={1160} height={584} rx={12} fill="#0A2042" stroke="rgba(125,211,252,0.48)" strokeWidth={2.2} />
        <SvgLabelPill x={324} y={58} text={phaseText} tone={t >= 0.8 ? "cyan" : "brass"} fontSize={17} />
        <SvgLabelPill x={940} y={58} text={"20\u00A0cm PISTON · 96\u00A0t THRUST"} tone="crimson" fontSize={17} />

        <rect x={48} y={96} width={1104} height={428} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.8} />

        {/* Lower Fixed Mast Tower (x: 416..556, y: 374..514) */}
        <rect x={416} y={374} width={140} height={140} fill="rgba(245,200,75,0.12)" stroke="#F5C84B" strokeWidth={3.5} />
        <line x1={416} y1={374} x2={556} y2={514} stroke="#F5C84B" strokeWidth={2.4} />
        <line x1={556} y1={374} x2={416} y2={514} stroke="#F5C84B" strokeWidth={2.4} />

        {/* Outer Telescoping Climbing Collar Frame */}
        <rect x={378} y={222} width={216} height={272} rx={8} fill="none" stroke="#38BDF8" strokeWidth={4} strokeDasharray="12 6" />
        {/* Side Monorail Track Extending Right */}
        <rect x={594} y={360} width={250} height={14} rx={3} fill="#94A3B8" stroke="#FFFFFF" strokeWidth={1.6} />

        {/* Glowing Mid-Air Spine Void Zone (hidden once sliding mast enters void to prevent text collisions) */}
        {liftY > 28 && slideX > 120 && (
          <g>
            <rect
              x={420}
              y={374 - liftY + 6}
              width={132}
              height={Math.max(12, liftY - 12)}
              rx={4}
              fill="rgba(217,30,54,0.22)"
              stroke="#D91E36"
              strokeWidth={2.8}
              strokeDasharray="8 6"
            />
            <SvgLabelPill x={486} y={374 - liftY * 0.5} text={"3.5\u00A0m MID-AIR VOID"} tone="crimson" fontSize={16} />
          </g>
        )}

        {/* Single 300-bar / 20 cm Chrome Hydraulic Ram (Left side of collar) */}
        <rect x={312} y={346} width={36} height={142} rx={5} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2.4} />
        {/* Extending Chrome Piston Rod */}
        <rect x={321} y={346 - liftY} width={18} height={liftY + 12} rx={3} fill="#E2E8F0" stroke="#38BDF8" strokeWidth={2} />
        <line x1={330} y1={346 - liftY} x2={394} y2={346 - liftY} stroke="#F5C84B" strokeWidth={7} strokeLinecap="round" />
        <SvgLabelPill x={182} y={404} text={"300\u00A0bar RAM"} tone="crimson" fontSize={17} />
        <ForceVector x1={264} y1={432} x2={264} y2={268} label={"96\u00A0t UP"} labelPlacement="above" startFrame={4} durFrames={22} fontSize={16} />

        {/* Unbolted 80 t Cab Housing & Glass Cab Rising 3.5 m (generous >= 30px side margin around '80 t CAB') */}
        <g transform={`translate(0, ${-liftY.toFixed(1)})`}>
          <rect x={386} y={294} width={166} height={80} rx={6} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={3} />
          {/* Operator Glass Cab cleanly adjacent without overlapping yellow housing */}
          <rect x={552} y={304} width={64} height={60} rx={5} fill="#38BDF8" fillOpacity={0.82} stroke="#FFFFFF" strokeWidth={2.4} />
          <SvgHaloText x={469} y={336} text={"80\u00A0t CAB"} fontSize={19} fill="#0A2042" haloColor="#FFFFFF" haloWidth={3} />
        </g>

        {/* Parked Fresh 3.5 m Lattice Mast Block Sliding Horizontally into Gap */}
        <g transform={`translate(${slideX.toFixed(1)}, 0)`}>
          <rect x={418} y={248} width={136} height={124} rx={4} fill="rgba(245,200,75,0.28)" stroke="#F5C84B" strokeWidth={3.5} />
          <line x1={418} y1={248} x2={554} y2={372} stroke="#F5C84B" strokeWidth={2.6} />
          <line x1={554} y1={248} x2={418} y2={372} stroke="#F5C84B" strokeWidth={2.6} />
          {/* Clean leader arrow + opaque SvgLabelPill offset >= 40px right of mast truss (zero truss strokes touch text!) */}
          <line x1={614} y1={310} x2={566} y2={310} stroke="#F5C84B" strokeWidth={2.8} strokeLinecap="round" />
          <polygon points="558,310 572,303 572,317" fill="#F5C84B" />
          <SvgLabelPill x={684} y={310} text={"3.5\u00A0m MAST"} tone="brass" fontSize={16} padX={14} padY={7} />
        </g>
        {slideX > 30 && (
          <ForceVector x1={796} y1={408} x2={658} y2={408} label="SIDE RAIL" labelPlacement="below" startFrame={22} durFrames={20} fontSize={16} />
        )}

        {/* 8 Tapered Steel Pins Locking Home (4 Bottom + 4 Top) */}
        {pinLock > 0.05 && (
          <g opacity={pinLock}>
            {[424, 548].map((px) => (
              <g key={px}>
                <circle cx={px} cy={250} r={10} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2.5} />
                <circle cx={px} cy={372} r={10} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2.5} />
              </g>
            ))}
            <SvgLabelPill x={968} y={266} text="8 TAPERED PINS LOCKED" tone="cyan" fontSize={17} />
          </g>
        )}

        {/* Right Cycle Counter Telemetry */}
        <SvgLabelPill x={968} y={448} text={"5 CYCLES = 17.5\u00A0m (~18\u00A0m)"} tone="brass" fontSize={16} />

        <SvgLabelPill
          x={600}
          y={568}
          text={"ONE DINNER-PLATE 20\u00A0cm PISTON JACKS 80\u00A0t UNBOLTED · SLIDES FRESH STEEL INTO SPINE"}
          tone="navy"
          fontSize={16}
        />
      </svg>
    );
  }

  // Portrait 9:16 Layout (viewBox="0 0 860 960", ALL labels x <= 680)
  const vLiftY = isBalance ? 0 : interpolate(t, [0.08, 0.48], [0, 150], CLAMP);
  const vSlideX = isBalance ? 210 : interpolate(t, [0.50, 0.82], [210, 0], CLAMP);
  const vPinOut = isBalance ? interpolate(t, [0.55, 0.88], [0, 26], CLAMP) : 0;
  const vPinLock = !isBalance ? interpolate(t, [0.84, 0.98], [0, 1], CLAMP) : 0;

  return (
    <svg viewBox="0 0 860 960" style={{ width: "84%", height: "88%", marginRight: "auto", display: "block" }}>
      <rect x={16} y={16} width={828} height={928} rx={14} fill="#0A2042" stroke="rgba(125,211,252,0.48)" strokeWidth={2.5} />
      <SvgLabelPill
        x={420}
        y={72}
        text={isBalance ? "ZERO-MOMENT BALANCE · UNBOLT" : "300\u00A0bar RAM · 3.5\u00A0m MID-AIR LIFT"}
        tone={isBalance ? "brass" : "crimson"}
        fontSize={22}
      />

      <rect x={42} y={124} width={776} height={704} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={2} />

      {/* Lower Fixed Tower Mast (x: 248..392, y: 586..804) */}
      <rect x={248} y={586} width={144} height={218} fill="rgba(245,200,75,0.12)" stroke="#F5C84B" strokeWidth={3.8} />
      <line x1={248} y1={586} x2={392} y2={730} stroke="#F5C84B" strokeWidth={2.5} />
      <line x1={392} y1={586} x2={248} y2={730} stroke="#F5C84B" strokeWidth={2.5} />

      {/* Outer Climbing Collar Cage */}
      <rect x={212} y={392} width={216} height={310} rx={8} fill="none" stroke="#38BDF8" strokeWidth={4} strokeDasharray="12 6" />
      <rect x={428} y={574} width={240} height={14} rx={3} fill="#94A3B8" stroke="#FFFFFF" strokeWidth={1.8} />

      {/* Hydraulic 300-bar Ram Left of Collar */}
      <rect x={144} y={548} width={38} height={164} rx={6} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2.5} />
      <rect x={154} y={548 - vLiftY} width={18} height={vLiftY + 14} rx={3} fill="#E2E8F0" stroke="#38BDF8" strokeWidth={2} />
      <line x1={163} y1={548 - vLiftY} x2={232} y2={548 - vLiftY} stroke="#F5C84B" strokeWidth={7} strokeLinecap="round" />

      {/* Unbolted 80 t Cab Rising (clean adjacent glass window, generous margins) */}
      <g transform={`translate(0, ${-vLiftY.toFixed(1)})`}>
        <rect x={216} y={488} width={166} height={96} rx={6} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={3.2} />
        <rect x={382} y={502} width={64} height={64} rx={5} fill="#38BDF8" fillOpacity={0.82} stroke="#FFFFFF" strokeWidth={2.4} />
        <SvgHaloText x={299} y={538} text={"80\u00A0t CAB"} fontSize={22} fill="#0A2042" haloColor="#FFFFFF" haloWidth={3} />
      </g>

      {/* Mid-Air Void Banner (only visible before sliding mast enters void!) */}
      {!isBalance && vLiftY > 36 && vSlideX > 140 && (
        <SvgLabelPill x={320} y={586 - vLiftY * 0.5} text={"3.5\u00A0m VOID"} tone="crimson" fontSize={20} />
      )}

      {/* Parked Mast Block Sliding Horizontally into Gap — opaque pill badge cleanly offset to right with leader */}
      <g transform={`translate(${vSlideX.toFixed(1)}, 0)`}>
        <rect x={252} y={438} width={136} height={144} rx={5} fill="rgba(245,200,75,0.28)" stroke="#F5C84B" strokeWidth={3.6} />
        <line x1={252} y1={438} x2={388} y2={582} stroke="#F5C84B" strokeWidth={2.6} />
        <line x1={388} y1={438} x2={252} y2={582} stroke="#F5C84B" strokeWidth={2.6} />
        <line x1={436} y1={510} x2={398} y2={510} stroke="#F5C84B" strokeWidth={3} strokeLinecap="round" />
        <polygon points="390,510 404,502 404,518" fill="#F5C84B" />
        <SvgLabelPill x={516} y={510} text={"3.5\u00A0m MAST"} tone="brass" fontSize={17} padX={12} padY={6} />
      </g>

      {/* Corner Pins Indicator */}
      {isBalance && (
        <g>
          <rect x={236 - vPinOut} y={580} width={26} height={14} rx={3} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2} />
          <rect x={380 + vPinOut} y={580} width={26} height={14} rx={3} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2} />
          <SvgLabelPill x={560} y={248} text={"4\u00A0t BLOCK @ 38\u00A0m = 0\u00A0MN·m"} tone="brass" fontSize={20} />
          <SvgLabelPill x={560} y={326} text="4 CORNER PINS OUT" tone="crimson" fontSize={20} />
        </g>
      )}
      {!isBalance && (
        <g>
          <SvgLabelPill x={570} y={232} text={"96\u00A0t THRUST (20\u00A0cm RAM)"} tone="crimson" fontSize={20} />
          <SvgLabelPill x={570} y={310} text={vPinLock > 0.2 ? "8 TAPERED PINS LOCKED" : "SIDE RAIL -> SPINE GAP"} tone="cyan" fontSize={20} />
        </g>
      )}

      <SvgLabelPill
        x={420}
        y={888}
        text={isBalance ? "BALANCED ON A KNIFE EDGE BEFORE JACKING" : "5 CYCLES = 17.5\u00A0m HIGHER IN ONE AFTERNOON"}
        tone="navy"
        fontSize={21}
      />
    </svg>
  );
};

/* ==========================================================================
 * 3. FreeSlewWeathervaneSim
 *    - mode="locked_shear" : Brakes clamped in 150 km/h gale -> broadside 70 m jib acts like a rigid sail (100% torque, bolt shear!)
 *    - mode="free_slew"    : Brakes released -> cross-roller ring spins tail-first downwind like a wind sock (−75% torque!)
 * ========================================================================== */
export const FreeSlewWeathervaneSim: React.FC<{
  mode: "locked_shear" | "free_slew";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const isFree = mode === "free_slew";

  // Angle of 70 m front jib relative to +X (downwind direction):
  // locked_shear holds broadside at -90 deg with violent wind shudder;
  // free_slew weathervanes cleanly from -82 deg straight to 0 deg downwind!
  const shudder = isFree ? 0 : Math.sin(frame * 1.15) * 3.2;
  const boomAngleDeg = isFree ? interpolate(t, [0.06, 0.72], [-82, 0], CLAMP) : -90 + shudder;
  const torquePct = isFree ? Math.round(interpolate(t, [0.06, 0.72], [100, 25], CLAMP)) : 100;
  const windShift = (frame * 14) % 180;

  if (!vertical) {
    const cx = 468;
    const cy = 314;
    const torqueBarW = Math.round((torquePct / 100) * 260);

    return (
      <svg viewBox="0 0 1200 620" style={{ width: "100%", height: "100%", display: "block" }}>
        <rect x={20} y={18} width={1160} height={584} rx={12} fill="#0A2042" stroke="rgba(125,211,252,0.48)" strokeWidth={2.2} />
        <SvgLabelPill
          x={290}
          y={58}
          text={isFree ? "FREE-SLEW UNLOCKED · WIND SOCK MODE" : "BRAKES LOCKED · 70\u00A0m RIGID SAIL"}
          tone={isFree ? "cyan" : "crimson"}
          fontSize={17}
        />
        <SvgLabelPill
          x={910}
          y={58}
          text={`150\u00A0km/h GALE · LATERAL TORQUE: ${torquePct}%`}
          tone={isFree ? "brass" : "crimson"}
          fontSize={17}
        />

        {/* Top-Down Plan View Wind Tunnel Stage */}
        <rect x={48} y={96} width={764} height={428} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.8} />
        {/* Dedicated top-left corner pill cleanly clear (>= 40px) of SHEAR and boom clearance arc */}
        <SvgLabelPill x={172} y={130} text={"PLAN VIEW · 150\u00A0km/h"} tone="navy" fontSize={14} padX={12} padY={6} />

        {/* Deterministic Hurricane Wind Streamlines (Left -> Right) */}
        {[178, 232, 286, 340, 394, 448].map((wy, idx) => {
          const offset = (windShift + idx * 37) % 180;
          return (
            <g key={wy} opacity={0.62}>
              <line
                x1={66 + offset * 0.4}
                y1={wy}
                x2={772}
                y2={wy}
                stroke={isFree ? "#38BDF8" : "#F5C84B"}
                strokeWidth={2.5}
                strokeDasharray="34 26"
                strokeDashoffset={-frame * 12}
              />
              <polygon
                points={`${138 + (offset % 120)},${wy} ${120 + (offset % 120)},${wy - 7} ${120 + (offset % 120)},${wy + 7}`}
                fill={isFree ? "#38BDF8" : "#F5C84B"}
              />
            </g>
          );
        })}

        {/* 360° Free-Slew Clearance Circle (stays 100% inside stage y=126..502, >= 48px below top banner pill) */}
        <circle cx={cx} cy={cy} r={188} fill="none" stroke="rgba(186,230,253,0.28)" strokeWidth={2} strokeDasharray="10 8" />

        {/* Rotating Top-Down Tower Crane Boom (tip stays at y >= 130, clearing top crimson banner by >= 52px!) */}
        <g transform={`translate(${cx}, ${cy}) rotate(${boomAngleDeg.toFixed(2)})`}>
          {/* Short Rear Counter-Jib (-X direction) + 20 t Concrete Tail */}
          <rect x={-88} y={-13} width={88} height={26} rx={4} fill="#94A3B8" stroke="#FFFFFF" strokeWidth={2} />
          <rect x={-96} y={-20} width={34} height={40} rx={4} fill="#CBD5E1" stroke="#0A2042" strokeWidth={2} />
          {/* Long 70 m Front Lattice Boom (+X direction, length=184px) */}
          <rect
            x={0}
            y={-14}
            width={184}
            height={28}
            rx={4}
            fill={isFree ? "#F5C84B" : "#D91E36"}
            stroke="#FFFFFF"
            strokeWidth={2.4}
          />
          {[24, 56, 88, 120, 152].map((bx) => (
            <line key={bx} x1={bx} y1={-14} x2={bx + 20} y2={14} stroke="#0A2042" strokeWidth={2.2} />
          ))}
          {/* 2 m Cross-Roller Slewing Turntable Hub */}
          <circle cx={0} cy={0} r={32} fill="#0A2042" stroke={isFree ? "#38BDF8" : "#D91E36"} strokeWidth={5} />
          <circle cx={0} cy={0} r={13} fill={isFree ? "#38BDF8" : "#F5C84B"} />
        </g>

        {/* Broadside Pressure Impact Arrows in Locked Mode (cleanly separated from PLAN VIEW corner pill & hub) */}
        {!isFree && (
          <g>
            <ForceVector x1={302} y1={196} x2={436} y2={196} label="SHEAR" labelPlacement="above" accent startFrame={6} durFrames={16} fontSize={15} />
            <ForceVector x1={302} y1={270} x2={436} y2={270} label="F ∝ v²" labelPlacement="above" accent startFrame={2} durFrames={16} fontSize={15} />
          </g>
        )}
        {isFree && (
          <SvgLabelPill x={568} y={396} text={"70\u00A0m JIB ALIGNS DOWNWIND"} tone="cyan" fontSize={16} />
        )}

        {/* Right Telemetry Panel: Square Law & Torque Drop */}
        <rect x={836} y={96} width={318} height={428} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.8} />
        <SvgHaloText x={995} y={136} text="LATERAL MAST TORQUE" fontSize={18} fill="#BAE6FD" />
        <SvgHaloText x={995} y={208} text={`${torquePct}%`} fontSize={54} fill={isFree ? "#38BDF8" : "#F5C84B"} />

        {/* Live Bar */}
        <rect x={865} y={252} width={260} height={36} rx={6} fill="#08162B" stroke="#7DD3FC" strokeWidth={2} />
        <rect x={865} y={252} width={torqueBarW} height={36} rx={6} fill={isFree ? "#38BDF8" : "#D91E36"} />

        <SvgLabelPill
          x={995}
          y={336}
          text={isFree ? "−75% TORQUE DROP" : "BOLTS SHEAR OFF"}
          tone={isFree ? "cyan" : "crimson"}
          fontSize={17}
        />
        <SvgHaloText x={995} y={404} text="F ∝ v² SQUARE LAW" fontSize={17} fill="#F5C84B" />
        <SvgHaloText x={995} y={436} text="2× WIND = 4× FORCE" fontSize={17} fill="#FFFFFF" />
        <SvgLabelPill
          x={995}
          y={482}
          text={isFree ? "BRAKE: RELEASED" : "BRAKE: CLAMPED"}
          tone={isFree ? "brass" : "crimson"}
          fontSize={16}
        />

        <SvgLabelPill
          x={600}
          y={568}
          text={
            isFree
              ? "RELEASING SLEWING BRAKES SPINS TAIL INTO GALE · CUTTING WIND TORQUE BY 75%"
              : "CLAMPING SLEWING BRAKES IN 150\u00A0km/h WIND TURNS 70\u00A0m JIB INTO A RIGID SAIL"
          }
          tone="navy"
          fontSize={16}
        />
      </svg>
    );
  }

  // Portrait 9:16 Layout (viewBox="0 0 860 960", ALL labels x <= 680)
  const vCx = 415;
  const vCy = 412;
  const vBarW = Math.round((torquePct / 100) * 560);

  return (
    <svg viewBox="0 0 860 960" style={{ width: "84%", height: "88%", marginRight: "auto", display: "block" }}>
      <rect x={16} y={16} width={828} height={928} rx={14} fill="#0A2042" stroke="rgba(125,211,252,0.48)" strokeWidth={2.5} />
      <SvgLabelPill
        x={420}
        y={72}
        text={isFree ? "FREE-SLEW · −75% STORM TORQUE" : "LOCKED BRAKE · 150\u00A0km/h SHEAR"}
        tone={isFree ? "cyan" : "crimson"}
        fontSize={22}
      />

      <rect x={42} y={124} width={776} height={536} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={2} />
      {/* Wind Streamlines */}
      {[184, 266, 348, 430, 512, 594].map((wy) => (
        <line
          key={wy}
          x1={68}
          y1={wy}
          x2={792}
          y2={wy}
          stroke={isFree ? "#38BDF8" : "#F5C84B"}
          strokeWidth={3}
          strokeDasharray="34 24"
          strokeDashoffset={-frame * 13}
          opacity={0.62}
        />
      ))}

      <circle cx={vCx} cy={vCy} r={198} fill="none" stroke="rgba(186,230,253,0.3)" strokeWidth={2.4} strokeDasharray="10 8" />
      <g transform={`translate(${vCx}, ${vCy}) rotate(${boomAngleDeg.toFixed(2)})`}>
        <rect x={-96} y={-14} width={96} height={28} rx={4} fill="#94A3B8" stroke="#FFFFFF" strokeWidth={2} />
        <rect x={-106} y={-22} width={36} height={44} rx={4} fill="#CBD5E1" stroke="#0A2042" strokeWidth={2} />
        <rect x={0} y={-15} width={216} height={30} rx={4} fill={isFree ? "#F5C84B" : "#D91E36"} stroke="#FFFFFF" strokeWidth={2.6} />
        <circle cx={0} cy={0} r={34} fill="#0A2042" stroke={isFree ? "#38BDF8" : "#D91E36"} strokeWidth={5.5} />
        <circle cx={0} cy={0} r={14} fill={isFree ? "#38BDF8" : "#F5C84B"} />
      </g>

      <SvgLabelPill x={186} y={168} text={"150\u00A0km/h WIND ->"} tone="brass" fontSize={20} />
      <SvgLabelPill
        x={585}
        y={594}
        text={isFree ? "SPINS DOWNWIND" : "BROADSIDE SAIL"}
        tone={isFree ? "cyan" : "crimson"}
        fontSize={20}
      />

      {/* Bottom Live Torque Gauge */}
      <rect x={42} y={684} width={776} height={150} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.38)" strokeWidth={2} />
      <SvgHaloText x={420} y={726} text={`LATERAL MAST TORQUE: ${torquePct}% (F ∝ v²)`} fontSize={24} fill="#FFFFFF" />
      <rect x={140} y={756} width={560} height={40} rx={8} fill="#08162B" stroke="#7DD3FC" strokeWidth={2} />
      <rect x={140} y={756} width={vBarW} height={40} rx={8} fill={isFree ? "#38BDF8" : "#D91E36"} />

      <SvgLabelPill
        x={420}
        y={888}
        text={isFree ? "FREE-SLEW CUTS STORM TORQUE 75%" : "2× WIND SPEED = 4× FORCE ON STEEL"}
        tone="navy"
        fontSize={21}
      />
    </svg>
  );
};

/* ==========================================================================
 * 4. KangarooRoofDisassemblySim
 *    - mode="internal_climb"   : Short 25 m crane trunk climbing inside skyscraper elevator core on 2 hydraulic floor collars
 *    - mode="derrick_stepdown" : 4-stage recursive rooftop escape (80 t Main Crane -> 15 t Derrick -> 2 t Roof Hoist -> Freight Elevator)
 * ========================================================================== */
const STEPDOWN_STAGES = [
  { num: "01", title: "80\u00A0t MAIN CRANE", sub: "HOISTS DERRICK PARTS", badge: "300\u00A0m ROOF" },
  { num: "02", title: "15\u00A0t DERRICK", sub: "UNBOLTS MAIN CRANE", badge: "FACADE DROP" },
  { num: "03", title: "2\u00A0t ROOF HOIST", sub: "DISMANTLES DERRICK", badge: "PORTABLE" },
  { num: "04", title: "FREIGHT LIFT", sub: "HAND-WRENCH EXIT", badge: "DOWN SHAFT" },
] as const;

export const KangarooRoofDisassemblySim: React.FC<{
  mode: "internal_climb" | "derrick_stepdown";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const isInternal = mode === "internal_climb";
  const activeStep = Math.min(3, Math.floor(t * 4));
  const dropPhase = (frame % 48) / 48;

  if (!vertical) {
    if (isInternal) {
      const climbShift = interpolate(t, [0.1, 0.85], [0, 74], CLAMP);

      return (
        <svg viewBox="0 0 1200 620" style={{ width: "100%", height: "100%", display: "block" }}>
          <rect x={20} y={18} width={1160} height={584} rx={12} fill="#0A2042" stroke="rgba(125,211,252,0.48)" strokeWidth={2.2} />
          <SvgLabelPill x={300} y={58} text={"INTERNAL CORE CLIMBING · PAST 300\u00A0m"} tone="cyan" fontSize={17} />
          <SvgLabelPill x={910} y={58} text={"25\u00A0m TRUNK · 2 HYDRAULIC FLOOR COLLARS"} tone="brass" fontSize={17} />

          {/* Left: Skyscraper Concrete Elevator Shaft Cutaway */}
          <rect x={48} y={96} width={640} height={428} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.8} />
          {/* Concrete Core Walls & Cured Floor Slabs */}
          <rect x={166} y={136} width={112} height={376} fill="#1E3A5F" stroke="#7DD3FC" strokeWidth={2.2} />
          <rect x={454} y={136} width={112} height={376} fill="#1E3A5F" stroke="#7DD3FC" strokeWidth={2.2} />
          {[184, 248, 312, 376, 440].map((sy, idx) => (
            <g key={sy}>
              <line x1={166} y1={sy} x2={278} y2={sy} stroke="#BAE6FD" strokeWidth={3} />
              <line x1={454} y1={sy} x2={566} y2={sy} stroke="#BAE6FD" strokeWidth={3} />
              <text x={182} y={sy - 10} fill="#BAE6FD" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700}>
                {`FL ${74 - idx * 3}`}
              </text>
            </g>
          ))}
          {/* Hollow Elevator Shaft Channel */}
          <rect x={278} y={136} width={176} height={376} fill="#08162B" stroke="#38BDF8" strokeWidth={2} />

          {/* Finished Elevator Car Wiring Below Crane */}
          <line x1={366} y1={436} x2={366} y2={510} stroke="#38BDF8" strokeWidth={2.5} strokeDasharray="6 4" />
          <rect x={332} y={462} width={68} height={38} rx={4} fill="#1456A6" stroke="#38BDF8" strokeWidth={2} />
          <SvgHaloText x={366} y={482} text="LIFT" fontSize={15} fill="#FFFFFF" />

          {/* Climbing 25 m Steel Trunk + Two Floor Collars + Roof Crane */}
          <g transform={`translate(0, ${-climbShift.toFixed(1)})`}>
            {/* 25 m Short Lattice Trunk */}
            <rect x={342} y={248} width={48} height={174} fill="rgba(245,200,75,0.16)" stroke="#F5C84B" strokeWidth={3.5} />
            {[258, 294, 330, 366].map((ly) => (
              <g key={ly}>
                <line x1={342} y1={ly} x2={390} y2={ly + 32} stroke="#F5C84B" strokeWidth={2} />
                <line x1={390} y1={ly} x2={342} y2={ly + 32} stroke="#F5C84B" strokeWidth={2} />
              </g>
            ))}
            {/* Upper & Lower Hydraulic Floor Collars Wedged into Wall Pockets */}
            <rect x={264} y={292} width={204} height={22} rx={4} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2.2} />
            <rect x={264} y={398} width={204} height={22} rx={4} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2.2} />
            {/* Crane Boom Perched Above Shaft */}
            <rect x={212} y={224} width={388} height={22} rx={3} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2} />
            <polygon points="366,184 344,224 388,224" fill="none" stroke="#F5C84B" strokeWidth={3} />
          </g>

          <ForceVector x1={624} y1={412} x2={624} y2={244} label="INCHWORM" labelPlacement="above" startFrame={4} durFrames={22} fontSize={16} />

          {/* Right Explanation Panel */}
          <rect x={712} y={96} width={440} height={428} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.8} />
          <SvgHaloText x={932} y={138} text="ELEVATOR-CORE CLIMB STEPS" fontSize={18} fill="#BAE6FD" />
          {[
            { y: 196, badge: "01", title: "ZERO STREET MAST", detail: "DROPS INTO CONCRETE CORE" },
            { y: 294, badge: "02", title: "2 FLOOR COLLARS", detail: "HYDRAULIC RAMS PUSH 25\u00A0m TRUNK" },
            { y: 392, badge: "03", title: "SUPPORT DOGS SNAP", detail: "ELEVATOR CREWS WIRE BELOW" },
          ].map((item) => (
            <g key={item.badge}>
              <rect x={740} y={item.y - 28} width={384} height={74} rx={8} fill="#08162B" stroke="#38BDF8" strokeWidth={1.8} />
              <SvgLabelPill x={776} y={item.y + 9} text={item.badge} tone="brass" fontSize={16} width={48} />
              <text x={814} y={item.y + 2} fill="#FFFFFF" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={800}>
                {formatBlueprintCaps(item.title)}
              </text>
              <text x={814} y={item.y + 28} fill="#BAE6FD" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={600}>
                {formatBlueprintCaps(item.detail)}
              </text>
            </g>
          ))}
          <SvgLabelPill x={932} y={482} text="NO EXTERNAL TOWER TO SIDEWALK" tone="crimson" fontSize={16} />

          <SvgLabelPill
            x={600}
            y={568}
            text={"SHORT 25\u00A0m TRUNK CRAWLS UP ELEVATOR CORE LIKE AN INCHWORM PAST 300\u00A0m"}
            tone="navy"
            fontSize={16}
          />
        </svg>
      );
    }

    // 16:9 mode="derrick_stepdown": 4-stage recursive rooftop escape chain
    return (
      <svg viewBox="0 0 1200 620" style={{ width: "100%", height: "100%", display: "block" }}>
        <rect x={20} y={18} width={1160} height={584} rx={12} fill="#0A2042" stroke="rgba(125,211,252,0.48)" strokeWidth={2.2} />
        <SvgLabelPill x={300} y={58} text="RECURSIVE ROOFTOP ESCAPE CHAIN" tone="brass" fontSize={17} />
        <SvgLabelPill x={910} y={58} text={"80\u00A0t -> 15\u00A0t -> 2\u00A0t -> FREIGHT ELEVATOR"} tone="cyan" fontSize={17} />

        <rect x={48} y={96} width={1104} height={428} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={1.8} />

        {/* 4 Sequential Stage Cards with Mini Silhouettes */}
        {STEPDOWN_STAGES.map((st, idx) => {
          const x = 76 + idx * 268;
          const active = idx === activeStep;
          const done = idx < activeStep;
          return (
            <g key={st.num}>
              <rect
                x={x}
                y={128}
                width={244}
                height={366}
                rx={10}
                fill={active ? "rgba(217,30,54,0.2)" : done ? "rgba(20,86,166,0.5)" : "#08162B"}
                stroke={active ? "#D91E36" : done ? "#38BDF8" : "rgba(148,163,184,0.38)"}
                strokeWidth={active ? 3.2 : 1.8}
              />
              <SvgLabelPill
                x={x + 122}
                y={162}
                text={`STEP ${st.num}`}
                tone={active ? "crimson" : done ? "cyan" : "navy"}
                fontSize={16}
                width={118}
              />
              {/* Roof Deck Base Line */}
              <rect x={x + 26} y={322} width={192} height={16} rx={3} fill="#334155" stroke="#BAE6FD" strokeWidth={1.6} />

              {/* Stage-Specific Silhouette */}
              {idx === 0 && (
                <g>
                  <rect x={x + 106} y={244} width={22} height={78} fill="none" stroke="#F5C84B" strokeWidth={3} />
                  <rect x={x + 42} y={228} width={164} height={18} rx={2} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={1.6} />
                  <line x1={x + 180} y1={246} x2={x + 180} y2={280 + dropPhase * 22} stroke="#FFFFFF" strokeWidth={2.2} />
                  <rect x={x + 162} y={280 + dropPhase * 22} width={36} height={22} rx={3} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={1.6} />
                </g>
              )}
              {idx === 1 && (
                <g>
                  <rect x={x + 68} y={292} width={52} height={30} rx={3} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} />
                  <line x1={x + 106} y1={296} x2={x + 178} y2={228} stroke="#F5C84B" strokeWidth={7} strokeLinecap="round" />
                  <line x1={x + 178} y1={228} x2={x + 178} y2={266 + dropPhase * 34} stroke="#FFFFFF" strokeWidth={2.2} />
                  <rect x={x + 158} y={266 + dropPhase * 34} width={40} height={24} rx={3} fill="#D91E36" stroke="#FFFFFF" strokeWidth={1.6} />
                </g>
              )}
              {idx === 2 && (
                <g>
                  <line x1={x + 90} y1={322} x2={x + 122} y2={244} stroke="#38BDF8" strokeWidth={5} />
                  <line x1={x + 154} y1={322} x2={x + 122} y2={244} stroke="#38BDF8" strokeWidth={5} />
                  <line x1={x + 122} y1={244} x2={x + 122} y2={282 + dropPhase * 22} stroke="#FFFFFF" strokeWidth={2.2} />
                  <rect x={x + 106} y={282 + dropPhase * 22} width={32} height={18} rx={3} fill="#F5C84B" />
                </g>
              )}
              {idx === 3 && (
                <g>
                  <rect x={x + 84} y={214} width={76} height={108} rx={4} fill="#0A2042" stroke="#38BDF8" strokeWidth={2.2} />
                  <rect x={x + 96} y={224 + dropPhase * 56} width={52} height={36} rx={4} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} />
                  <SvgHaloText x={x + 122} y={244 + dropPhase * 56} text="DOWN" fontSize={15} fill="#0A2042" haloColor="#FFFFFF" haloWidth={2} />
                </g>
              )}

              <SvgHaloText x={x + 122} y={374} text={st.title} fontSize={18} fill="#FFFFFF" />
              <SvgHaloText x={x + 122} y={408} text={st.sub} fontSize={15} fill="#BAE6FD" />
              <SvgLabelPill x={x + 122} y={456} text={st.badge} tone={active ? "brass" : "navy"} fontSize={15} width={172} />

              {idx < 3 && (
                <polygon
                  points={`${x + 264},308 ${x + 248},294 ${x + 248},322`}
                  fill={idx < activeStep ? "#38BDF8" : "#F5C84B"}
                />
              )}
            </g>
          );
        })}

        <SvgLabelPill
          x={600}
          y={568}
          text="BIG STEEL BUILDS MEDIUM · MEDIUM DISMANTLES BIG · SMALL RIDES THE FREIGHT ELEVATOR"
          tone="navy"
          fontSize={16}
        />
      </svg>
    );
  }

  // Portrait 9:16 Layout (viewBox="0 0 860 960", ALL labels x <= 680)
  if (isInternal) {
    const vClimbShift = interpolate(t, [0.1, 0.85], [0, 124], CLAMP);
    return (
      <svg viewBox="0 0 860 960" style={{ width: "84%", height: "88%", marginRight: "auto", display: "block" }}>
        <rect x={16} y={16} width={828} height={928} rx={14} fill="#0A2042" stroke="rgba(125,211,252,0.48)" strokeWidth={2.5} />
        <SvgLabelPill x={420} y={72} text={"INTERNAL 25\u00A0m ELEVATOR CORE CLIMB"} tone="cyan" fontSize={22} />

        <rect x={42} y={124} width={776} height={704} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={2} />

        {/* Skyscraper Core Concrete Walls centered around x=350 (shaft x: 248..452) */}
        <rect x={116} y={180} width={132} height={610} fill="#1E3A5F" stroke="#7DD3FC" strokeWidth={2.4} />
        <rect x={452} y={180} width={132} height={610} fill="#1E3A5F" stroke="#7DD3FC" strokeWidth={2.4} />
        <rect x={248} y={180} width={204} height={610} fill="#08162B" stroke="#38BDF8" strokeWidth={2.2} />
        {[260, 360, 460, 560, 660].map((sy, idx) => (
          <g key={sy}>
            <line x1={116} y1={sy} x2={248} y2={sy} stroke="#BAE6FD" strokeWidth={3} />
            <line x1={452} y1={sy} x2={584} y2={sy} stroke="#BAE6FD" strokeWidth={3} />
            <text x={144} y={sy - 14} fill="#BAE6FD" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700}>
              {`FL ${74 - idx * 3}`}
            </text>
          </g>
        ))}

        {/* Finished Elevator Car Below */}
        <line x1={350} y1={660} x2={350} y2={786} stroke="#38BDF8" strokeWidth={3} strokeDasharray="8 5" />
        <rect x={306} y={708} width={88} height={52} rx={5} fill="#1456A6" stroke="#38BDF8" strokeWidth={2.4} />
        <SvgHaloText x={350} y={736} text="LIFT" fontSize={18} fill="#FFFFFF" />

        {/* Animated Climbing 25 m Steel Trunk + Two Floor Collars */}
        <g transform={`translate(0, ${-vClimbShift.toFixed(1)})`}>
          <rect x={320} y={388} width={60} height={240} fill="rgba(245,200,75,0.16)" stroke="#F5C84B" strokeWidth={3.8} />
          {[398, 456, 514, 572].map((ly) => (
            <g key={ly}>
              <line x1={320} y1={ly} x2={380} y2={ly + 52} stroke="#F5C84B" strokeWidth={2.2} />
              <line x1={380} y1={ly} x2={320} y2={ly + 52} stroke="#F5C84B" strokeWidth={2.2} />
            </g>
          ))}
          <rect x={232} y={448} width={236} height={26} rx={4} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2.4} />
          <rect x={232} y={592} width={236} height={26} rx={4} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2.4} />
          <rect x={164} y={360} width={450} height={26} rx={3} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2.2} />
          <polygon points="350,308 324,360 376,360" fill="none" stroke="#F5C84B" strokeWidth={3.4} />
        </g>

        <SvgLabelPill x={662} y={306} text={"25\u00A0m TRUNK"} tone="brass" fontSize={19} />
        <SvgLabelPill x={662} y={432} text="2 COLLARS" tone="crimson" fontSize={19} />
        <SvgLabelPill x={662} y={558} text="NO STREET MAST" tone="cyan" fontSize={18} />

        <SvgLabelPill x={420} y={888} text={"INCHWORMS UP CONCRETE SHAFT PAST 300\u00A0m"} tone="navy" fontSize={21} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 860 960" style={{ width: "84%", height: "88%", marginRight: "auto", display: "block" }}>
      <rect x={16} y={16} width={828} height={928} rx={14} fill="#0A2042" stroke="rgba(125,211,252,0.48)" strokeWidth={2.5} />
      <SvgLabelPill x={420} y={72} text="4-STAGE ROOFTOP DERRICK ESCAPE" tone="brass" fontSize={22} />

      <rect x={42} y={124} width={776} height={704} rx={10} fill="#0E2C59" stroke="rgba(125,211,252,0.34)" strokeWidth={2} />

      {STEPDOWN_STAGES.map((st, idx) => {
        const y = 156 + idx * 164;
        const active = idx === activeStep;
        return (
          <g key={st.num}>
            <rect
              x={68}
              y={y}
              width={724}
              height={138}
              rx={10}
              fill={active ? "rgba(217,30,54,0.22)" : "#08162B"}
              stroke={active ? "#D91E36" : "#38BDF8"}
              strokeWidth={active ? 3.2 : 1.8}
            />
            <SvgLabelPill x={136} y={y + 69} text={st.num} tone={active ? "crimson" : "cyan"} fontSize={22} width={82} />
            <text x={204} y={y + 56} fill="#FFFFFF" fontFamily={V10_FONTS.mono} fontSize={24} fontWeight={800}>
              {formatBlueprintCaps(st.title)}
            </text>
            <text x={204} y={y + 96} fill="#BAE6FD" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={600}>
              {formatBlueprintCaps(st.sub)}
            </text>
            <SvgLabelPill x={662} y={y + 69} text={st.badge} tone={active ? "brass" : "navy"} fontSize={18} width={176} />
          </g>
        );
      })}

      <SvgLabelPill
        x={420}
        y={888}
        text={"80\u00A0t -> 15\u00A0t DERRICK -> 2\u00A0t HOIST -> ELEVATOR"}
        tone="navy"
        fontSize={21}
      />
    </svg>
  );
};
