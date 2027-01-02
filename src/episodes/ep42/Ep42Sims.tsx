import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  SvgHaloText,
  SvgLabelPill,
  V10_FONTS,
  easeInOutCubic,
  formatBlueprintCaps,
} from "../../components/v10";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/* ==========================================================================
 * 1. IceFlexureVsWedgeSim
 *    - mode="wedge_lock"   : Sharp 75° bow slamming into 6.0 MPa ice wall + side vise clamp
 *    - mode="spoon_flexure": 20° blunt spoon bow riding UP, bending 3m slab until bottom snaps at 0.7 MPa
 * ========================================================================== */
export const IceFlexureVsWedgeSim: React.FC<{
  mode: "wedge_lock" | "spoon_flexure";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const pulse = 0.5 + 0.5 * Math.sin((frame / 18) * Math.PI);
  const isWedge = mode === "wedge_lock";

  if (vertical) {
    const pushX = isWedge ? interpolate(t, [0, 0.45, 1], [0, 26, 26], CLAMP) : interpolate(t, [0, 0.7, 1], [0, 96, 108], CLAMP);
    const climbY = isWedge ? 0 : interpolate(t, [0.15, 0.7, 1], [0, -52, -56], CLAMP);
    const bendY = isWedge ? 0 : interpolate(t, [0.35, 0.85, 1], [0, 42, 46], CLAMP);
    const crackOp = isWedge ? 0 : interpolate(t, [0.55, 0.78], [0, 1], CLAMP);

    return (
      <svg viewBox="0 0 760 980" style={{ width: "82%", height: "86%", marginRight: "auto", display: "block" }}>
        <rect x={16} y={16} width={728} height={948} rx={14} fill="#08162B" stroke="rgba(125,211,252,0.45)" strokeWidth={2.5} />
        <SvgLabelPill
          x={380}
          y={72}
          text={formatBlueprintCaps(isWedge ? "75° SHARP WEDGE · VISE LOCK" : "20° SPOON BOW · CLIMB & SNAP")}
          tone={isWedge ? "crimson" : "cyan"}
          fontSize={22}
        />

        {/* Waterline & Sea Surface */}
        <rect x={36} y={470} width={688} height={330} rx={8} fill="#0E3468" fillOpacity={0.62} />
        <line x1={36} y1={470} x2={724} y2={470} stroke="#38BDF8" strokeWidth={3} strokeDasharray="12 8" />

        {isWedge ? (
          <>
            {/* Top-down wedge trap view in portrait */}
            <rect x={60} y={190} width={640} height={580} rx={10} fill="#0A1E3D" stroke="rgba(125,211,252,0.35)" strokeWidth={2} />
            <SvgHaloText x={380} y={232} text={formatBlueprintCaps("PLAN VIEW · 3 m PACK ICE VISE")} fontSize={22} fill="#BAE6FD" />
            {/* Left & Right Solid Sea Ice Banks */}
            <path d="M84,274 L330,274 L292,720 L84,720 Z" fill="#38BDF8" fillOpacity={0.32} stroke="#BAE6FD" strokeWidth={3} />
            <path d="M676,274 L430,274 L468,720 L676,720 Z" fill="#38BDF8" fillOpacity={0.32} stroke="#BAE6FD" strokeWidth={3} />
            {/* Sharp V-Bow Wedged Dead */}
            <g transform={`translate(0, ${-pushX})`}>
              <path d="M380,304 L486,678 L274,678 Z" fill="#D91E36" stroke="#FFFFFF" strokeWidth={3} />
              <SvgHaloText x={380} y={616} text={formatBlueprintCaps("STALLED")} fontSize={22} fill="#FFFFFF" />
            </g>
            {/* Clamping Force Arrows */}
            <line x1={130} y1={490} x2={290} y2={490} stroke="#F5C84B" strokeWidth={8} />
            <polygon points="304,490 274,474 274,506" fill="#F5C84B" />
            <line x1={630} y1={490} x2={470} y2={490} stroke="#F5C84B" strokeWidth={8} />
            <polygon points="456,490 486,474 486,506" fill="#F5C84B" />
            <SvgLabelPill x={205} y={422} text={formatBlueprintCaps("6.0 MPa")} tone="brass" fontSize={22} />
            <SvgLabelPill x={555} y={422} text={formatBlueprintCaps("CLAMP")} tone="crimson" fontSize={22} />
          </>
        ) : (
          <>
            {/* Side Profile: 20° Spoon Climbing 3m Ice */}
            <path
              d={`M310,455 L696,455 L696,555 L310,${555 + bendY * 0.7} Q420,${555 + bendY} 540,555 Z`}
              fill="#38BDF8"
              fillOpacity={0.36}
              stroke="#BAE6FD"
              strokeWidth={3}
            />
            {/* Radiating Bottom Tension Crack */}
            <g opacity={crackOp}>
              <path d="M446,568 L462,516 L440,486 L468,458" fill="none" stroke="#F5C84B" strokeWidth={6} strokeLinecap="round" />
              <path d="M518,560 L504,512 L526,476" fill="none" stroke="#FFFFFF" strokeWidth={4.5} strokeLinecap="round" />
            </g>
            {/* 20° Spoon Bow Riding Up */}
            <g transform={`translate(${pushX}, ${climbY})`}>
              <path d="M56,286 L342,286 L396,358 Q336,448 212,462 L56,462 Z" fill="#D91E36" stroke="#FFFFFF" strokeWidth={3} />
              <path d="M56,422 L286,422 Q232,462 186,462 L56,462 Z" fill="#1E293B" />
              <SvgHaloText x={212} y={376} text={formatBlueprintCaps("20° RAMP")} fontSize={24} fill="#FFFFFF" />
            </g>
            {/* Vertical Gravity Vector */}
            <line x1={396} y1={210} x2={396} y2={358} stroke="#F5C84B" strokeWidth={8} />
            <polygon points="396,380 378,348 414,348" fill="#F5C84B" />
            <SvgLabelPill x={546} y={248} text={formatBlueprintCaps("GRAVITY LOAD")} tone="brass" fontSize={22} />
            <SvgLabelPill x={520} y={662} text={formatBlueprintCaps("0.7 MPa BOTTOM SNAP")} tone="cyan" fontSize={22} />
          </>
        )}

        <SvgLabelPill
          x={380}
          y={878}
          text={formatBlueprintCaps(isWedge ? "COMPRESSION = 6.0 MPa (CONCRETE)" : "BENDING TENSION = 0.7 MPa (8× WEAKER)")}
          tone="navy"
          fontSize={22}
        />
      </svg>
    );
  }

  // 16:9 Canonical 1200x620 Layout
  const pushX = isWedge ? interpolate(t, [0, 0.5, 1], [0, 36, 36], CLAMP) : interpolate(t, [0, 0.75, 1], [0, 145, 160], CLAMP);
  const climbY = isWedge ? 0 : interpolate(t, [0.15, 0.75, 1], [0, -64, -70], CLAMP);
  const bendY = isWedge ? 0 : interpolate(t, [0.35, 0.85, 1], [0, 48, 52], CLAMP);
  const crackOp = isWedge ? 0 : interpolate(t, [0.55, 0.78], [0, 1], CLAMP);

  return (
    <svg viewBox="0 0 1200 620" style={{ width: "100%", height: "100%", display: "block" }}>
      <rect x={20} y={18} width={1160} height={584} rx={12} fill="#08162B" stroke="rgba(125,211,252,0.45)" strokeWidth={2.2} />
      <SvgLabelPill
        x={270}
        y={60}
        text={formatBlueprintCaps(isWedge ? "75° SHARP KNIFE BOW · WEDGE LOCK" : "20° ROUNDED SPOON STEM · RIDE-UP")}
        tone={isWedge ? "crimson" : "cyan"}
        fontSize={17}
      />
      <SvgLabelPill
        x={930}
        y={60}
        text={formatBlueprintCaps(isWedge ? "HORIZONTAL CRUSH: 6.0 MPa" : "BOTTOM FLEXURE SNAP: 0.7 MPa (8× WEAKER)")}
        tone="brass"
        fontSize={17}
      />

      {isWedge ? (
        <>
          {/* Left Side: Elevation Hit | Right Side: Plan-View Bench Vise */}
          <rect x={48} y={98} width={520} height={428} rx={10} fill="#0B2244" stroke="rgba(125,211,252,0.3)" strokeWidth={1.8} />
          <SvgHaloText x={308} y={132} text={formatBlueprintCaps("SIDE PROFILE · 75° VERTICAL STEM")} fontSize={16} fill="#BAE6FD" />
          <rect x={68} y={322} width={480} height={184} rx={6} fill="#0F3E7E" fillOpacity={0.55} />
          <rect x={312} y={292} width={220} height={82} rx={4} fill="#38BDF8" fillOpacity={0.38} stroke="#BAE6FD" strokeWidth={2.5} />
          <SvgHaloText x={422} y={340} text={formatBlueprintCaps("3 m SEA ICE")} fontSize={18} fill="#FFFFFF" />
          <g transform={`translate(${pushX}, 0)`}>
            <path d="M84,218 L272,218 L286,374 L84,374 Z" fill="#D91E36" stroke="#FFFFFF" strokeWidth={2.4} />
            <SvgHaloText x={180} y={302} text={formatBlueprintCaps("STALLED")} fontSize={18} fill="#FFFFFF" />
          </g>
          <circle cx={308} cy={326} r={10 + pulse * 6} fill="#F5C84B" fillOpacity={0.75} />
          <SvgLabelPill x={308} y={454} text={formatBlueprintCaps("WALL IMPACT · 6.0 MPa CONCRETE")} tone="crimson" fontSize={16} />

          {/* Right Panel: Plan View Clamping Vise */}
          <rect x={612} y={98} width={540} height={428} rx={10} fill="#0B2244" stroke="rgba(125,211,252,0.3)" strokeWidth={1.8} />
          <SvgHaloText x={882} y={132} text={formatBlueprintCaps("TOP VIEW · FLANK FRICTION VISE")} fontSize={16} fill="#BAE6FD" />
          <path d="M644,168 L1120,168 L1120,276 L792,276 L644,234 Z" fill="#38BDF8" fillOpacity={0.32} stroke="#BAE6FD" strokeWidth={2.2} />
          <path d="M644,458 L1120,458 L1120,350 L792,350 L644,392 Z" fill="#38BDF8" fillOpacity={0.32} stroke="#BAE6FD" strokeWidth={2.2} />
          <g transform={`translate(${pushX}, 0)`}>
            <path d="M648,256 L878,313 L648,370 Z" fill="#D91E36" stroke="#FFFFFF" strokeWidth={2.6} />
            <SvgHaloText x={726} y={320} text={formatBlueprintCaps("WEDGED")} fontSize={17} fill="#FFFFFF" />
          </g>
          {/* Clamping Normal Arrows */}
          <line x1={830} y1={194} x2={830} y2={282} stroke="#F5C84B" strokeWidth={6} />
          <polygon points="830,296 818,274 842,274" fill="#F5C84B" />
          <line x1={830} y1={432} x2={830} y2={344} stroke="#F5C84B" strokeWidth={6} />
          <polygon points="830,330 818,352 842,352" fill="#F5C84B" />
          <SvgLabelPill x={990} y={222} text={formatBlueprintCaps("NORMAL CLAMP")} tone="brass" fontSize={16} />
          <SvgLabelPill x={990} y={404} text={formatBlueprintCaps("FULL REVERSE FAILS")} tone="crimson" fontSize={16} />
        </>
      ) : (
        <>
          {/* Full-Stage 20° Spoon Climb & Bottom Tensile Fracture */}
          <rect x={48} y={102} width={1104} height={424} rx={10} fill="#0B2244" stroke="rgba(125,211,252,0.32)" strokeWidth={1.8} />
          {/* Sea Water */}
          <rect x={60} y={328} width={1080} height={186} rx={6} fill="#0F3E7E" fillOpacity={0.62} />
          <line x1={60} y1={328} x2={1140} y2={328} stroke="#38BDF8" strokeWidth={2.5} strokeDasharray="12 8" />

          {/* 3-Meter Floating Ice Sheet Flexing Downward */}
          <path
            d={`M540,308 L1120,308 L1120,398 L540,${398 + bendY * 0.75} Q700,${404 + bendY} 880,398 Z`}
            fill="#38BDF8"
            fillOpacity={0.36}
            stroke="#BAE6FD"
            strokeWidth={2.8}
          />
          <SvgHaloText x={988} y={358} text={formatBlueprintCaps("3 m ARCTIC SEA ICE")} fontSize={18} fill="#FFFFFF" />

          {/* Bottom Tension Cracks Opening Upward */}
          <g opacity={crackOp}>
            <path d="M708,426 L724,368 L698,338 L730,310" fill="none" stroke="#F5C84B" strokeWidth={5.5} strokeLinecap="round" />
            <path d="M792,418 L776,368 L802,324" fill="none" stroke="#FFFFFF" strokeWidth={4.2} strokeLinecap="round" />
            <SvgLabelPill x={760} y={468} text={formatBlueprintCaps("TENSILE CRACK FROM BOTTOM · 0.7 MPa")} tone="brass" fontSize={16} />
          </g>

          {/* 20° Spoon Bow Riding Up On Top */}
          <g transform={`translate(${pushX}, ${climbY})`}>
            <path d="M108,186 L468,186 L538,256 Q468,354 316,366 L108,366 Z" fill="#D91E36" stroke="#FFFFFF" strokeWidth={2.8} />
            <path d="M108,318 L404,318 Q352,366 286,366 L108,366 Z" fill="#1E293B" />
            {/* Forged Ice Knife Forefoot Notch */}
            <path d="M276,366 L296,396 L326,366 Z" fill="#F5C84B" stroke="#FFFFFF" strokeWidth={1.6} />
            <SvgHaloText x={294} y={266} text={formatBlueprintCaps("30,000 t HULL · 20° STEM")} fontSize={19} fill="#FFFFFF" />
          </g>

          {/* Force Vector Decomposition */}
          <line x1={698} y1={148} x2={698} y2={266} stroke="#F5C84B" strokeWidth={7} />
          <polygon points="698,286 684,256 712,256" fill="#F5C84B" />
          <SvgLabelPill x={910} y={176} text={formatBlueprintCaps("GRAVITY DOWNFORCE > 8,000 t")} tone="brass" fontSize={16} />
        </>
      )}

      <SvgLabelPill
        x={600}
        y={568}
        text={formatBlueprintCaps(
          isWedge
            ? "SHARP WEDGE PUSHES AGAINST 6.0 MPa CRUSHING STRENGTH AND LOCKS IN PACK ICE"
            : "20° SPOON STEM CONVERTS THRUST INTO VERTICAL GRAVITY BENDING (0.7 MPa FAILURE)",
        )}
        tone="navy"
        fontSize={16}
      />
    </svg>
  );
};

/* ==========================================================================
 * 2. HeelingTankTorqueSim
 *    Transverse hull rolling ±7° by slamming 1,000 t seawater port <-> starboard in 45 s
 * ========================================================================== */
export const HeelingTankTorqueSim: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const phase = (frame / Math.max(1, durationInFrames)) * Math.PI * 3.2;
  const rollDeg = Math.sin(phase) * 7.0;
  const portFill = 0.5 - Math.sin(phase) * 0.36;
  const stbdFill = 0.5 + Math.sin(phase) * 0.36;
  const crackGap = Math.abs(Math.sin(phase)) * 22;

  if (vertical) {
    return (
      <svg viewBox="0 0 760 980" style={{ width: "82%", height: "86%", marginRight: "auto", display: "block" }}>
        <rect x={16} y={16} width={728} height={948} rx={14} fill="#08162B" stroke="rgba(125,211,252,0.45)" strokeWidth={2.5} />
        <SvgLabelPill x={380} y={72} text={formatBlueprintCaps("ACTIVE HEELING TANKS · ±7° ROLL")} tone="cyan" fontSize={22} />

        {/* Sea & Clamping Pack Ice Flanks */}
        <rect x={36} y={480} width={688} height={310} rx={8} fill="#0F3E7E" fillOpacity={0.55} />
        <rect x={44} y={438} width={118 - crackGap * 0.5} height={84} rx={4} fill="#38BDF8" fillOpacity={0.4} stroke="#BAE6FD" strokeWidth={2.5} />
        <rect x={598 + crackGap * 0.5} y={438} width={118 - crackGap * 0.5} height={84} rx={4} fill="#38BDF8" fillOpacity={0.4} stroke="#BAE6FD" strokeWidth={2.5} />

        {/* Rolling Midship Hull */}
        <g transform={`rotate(${rollDeg.toFixed(2)} 380 495)`}>
          <path d="M168,310 L592,310 L562,620 Q380,682 198,620 Z" fill="#1E3A5F" stroke="#FFFFFF" strokeWidth={3.5} />
          <rect x={168} y={310} width={424} height={44} fill="#D91E36" />
          {/* Port & Starboard Wing Ballast Tanks */}
          <rect x={198} y={388} width={88} height={192} rx={6} fill="#08162B" stroke="#BAE6FD" strokeWidth={2.5} />
          <rect x={198} y={388 + (1 - portFill) * 192} width={88} height={portFill * 192} rx={4} fill="#38BDF8" />
          <rect x={474} y={388} width={88} height={192} rx={6} fill="#08162B" stroke="#BAE6FD" strokeWidth={2.5} />
          <rect x={474} y={388 + (1 - stbdFill) * 192} width={88} height={stbdFill * 192} rx={4} fill="#38BDF8" />
          {/* Cross-Duct Transfer Pipe */}
          <rect x={286} y={536} width={188} height={30} rx={6} fill="#D99B26" stroke="#FEF08A" strokeWidth={2} />
          <circle cx={380} cy={551} r={24} fill="#08162B" stroke="#F5C84B" strokeWidth={3.5} />
          <SvgHaloText x={380} y={456} text={formatBlueprintCaps(`${rollDeg >= 0 ? "+" : ""}${rollDeg.toFixed(1)}°`)} fontSize={36} fill="#F5C84B" />
        </g>

        <SvgLabelPill x={200} y={230} text={formatBlueprintCaps("1,000 t WATER")} tone="brass" fontSize={22} />
        <SvgLabelPill x={560} y={230} text={formatBlueprintCaps("45 s CYCLE")} tone="cyan" fontSize={22} />
        <SvgLabelPill x={380} y={878} text={formatBlueprintCaps("SHATTERS STATIC SIDE-ICE CLAMP")} tone="navy" fontSize={22} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1200 620" style={{ width: "100%", height: "100%", display: "block" }}>
      <rect x={20} y={18} width={1160} height={584} rx={12} fill="#08162B" stroke="rgba(125,211,252,0.45)" strokeWidth={2.2} />
      <SvgLabelPill x={270} y={60} text={formatBlueprintCaps("WING BALLAST TRANSFER · 1,000 t IN 45 s")} tone="cyan" fontSize={17} />
      <SvgLabelPill x={930} y={60} text={formatBlueprintCaps(`LIVE HEEL ANGLE: ${rollDeg >= 0 ? "+" : ""}${rollDeg.toFixed(1)}°`)} tone="brass" fontSize={17} />

      {/* Ocean & Side Pack-Ice Clamps Breaking Free */}
      <rect x={54} y={310} width={1092} height={212} rx={8} fill="#0F3E7E" fillOpacity={0.56} />
      <rect x={68} y={272} width={250 - crackGap} height={78} rx={5} fill="#38BDF8" fillOpacity={0.38} stroke="#BAE6FD" strokeWidth={2.5} />
      <rect x={882 + crackGap} y={272} width={250 - crackGap} height={78} rx={5} fill="#38BDF8" fillOpacity={0.38} stroke="#BAE6FD" strokeWidth={2.5} />
      <SvgHaloText x={182} y={316} text={formatBlueprintCaps("PACK ICE WALL")} fontSize={17} fill="#FFFFFF" />
      <SvgHaloText x={1018} y={316} text={formatBlueprintCaps("PACK ICE WALL")} fontSize={17} fill="#FFFFFF" />

      {/* Rolling Midship Section */}
      <g transform={`rotate(${rollDeg.toFixed(2)} 600 330)`}>
        <path d="M352,158 L848,158 L810,452 Q600,510 390,452 Z" fill="#1E3A5F" stroke="#FFFFFF" strokeWidth={3} />
        <rect x={352} y={158} width={496} height={38} fill="#D91E36" />
        {/* Port Tank */}
        <rect x={392} y={222} width={104} height={186} rx={6} fill="#08162B" stroke="#BAE6FD" strokeWidth={2.2} />
        <rect x={392} y={222 + (1 - portFill) * 186} width={104} height={portFill * 186} rx={4} fill="#38BDF8" />
        {/* Starboard Tank */}
        <rect x={704} y={222} width={104} height={186} rx={6} fill="#08162B" stroke="#BAE6FD" strokeWidth={2.2} />
        <rect x={704} y={222 + (1 - stbdFill) * 186} width={104} height={stbdFill * 186} rx={4} fill="#38BDF8" />
        {/* Cross-Duct Transfer Pipe */}
        <rect x={496} y={366} width={208} height={28} rx={5} fill="#D99B26" stroke="#FEF08A" strokeWidth={2} />
        <circle cx={600} cy={380} r={22} fill="#08162B" stroke="#F5C84B" strokeWidth={3} />
        <SvgHaloText x={600} y={288} text={formatBlueprintCaps("11° FLARE HULL")} fontSize={20} fill="#FFFFFF" />
        <SvgHaloText x={600} y={322} text={formatBlueprintCaps("CROSS-DUCT PUMP")} fontSize={16} fill="#F5C84B" />
      </g>

      <SvgLabelPill
        x={600}
        y={568}
        text={formatBlueprintCaps("RAPID BALLAST ROLL BREAKS STATIC ICE FREEZE-LOCK ALONG BOTH HULL FLANKS")}
        tone="navy"
        fontSize={16}
      />
    </svg>
  );
};

/* ==========================================================================
 * 3. AirBubblerFrictionSim
 *    - mode="snow_brake"    : Wet snow μ=0.25 eating 70% resistance + 225 μm rough hull
 *    - mode="bubbler_plume" : 6 m submerged air nozzles + 500 μm Inerta 160 epoxy -> -50% friction
 * ========================================================================== */
export const AirBubblerFrictionSim: React.FC<{
  mode: "snow_brake" | "bubbler_plume";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const isSnow = mode === "snow_brake";
  const rise = (frame * 5.2) % 210;

  if (vertical) {
    return (
      <svg viewBox="0 0 760 980" style={{ width: "82%", height: "86%", marginRight: "auto", display: "block" }}>
        <rect x={16} y={16} width={728} height={948} rx={14} fill="#08162B" stroke="rgba(125,211,252,0.45)" strokeWidth={2.5} />
        <SvgLabelPill
          x={380}
          y={72}
          text={formatBlueprintCaps(isSnow ? "WET SNOW BRAKE · 70% DRAG" : "6 m AIR CURTAIN · -50% FRICTION")}
          tone={isSnow ? "crimson" : "cyan"}
          fontSize={22}
        />
        <rect x={36} y={390} width={688} height={390} rx={8} fill="#0F3E7E" fillOpacity={0.6} />
        {/* Snow & Ice Blanket */}
        <rect x={36} y={322} width={156} height={68} rx={4} fill="#E2E8F0" stroke="#FFFFFF" strokeWidth={2} />
        <rect x={568} y={322} width={156} height={68} rx={4} fill="#E2E8F0" stroke="#FFFFFF" strokeWidth={2} />
        {/* Hull Section */}
        <path d="M196,246 L564,246 L520,664 Q380,728 240,664 Z" fill="#1E3A5F" stroke={isSnow ? "#D91E36" : "#38BDF8"} strokeWidth={4} />
        <SvgHaloText x={380} y={462} text={formatBlueprintCaps(isSnow ? "μ = 0.25" : "μ = 0.09")} fontSize={44} fill={isSnow ? "#F5C84B" : "#38BDF8"} />
        <SvgHaloText x={380} y={522} text={formatBlueprintCaps(isSnow ? "ROUGH 225 μm" : "500 μm INERTA 160")} fontSize={22} fill="#FFFFFF" />

        {!isSnow &&
          [0, 1, 2, 3, 4].map((i) => {
            const y = 620 - ((rise + i * 44) % 240);
            return (
              <g key={i}>
                <circle cx={216 - (i % 2) * 14} cy={y} r={9} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} />
                <circle cx={544 + (i % 2) * 14} cy={y} r={9} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} />
              </g>
            );
          })}

        <SvgLabelPill x={380} y={878} text={formatBlueprintCaps(isSnow ? "60 MW STALLS IN WET SPRING SNOW" : "WARM PLUME TURNS SNOW TO SLICK SLUSH")} tone="navy" fontSize={21} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1200 620" style={{ width: "100%", height: "100%", display: "block" }}>
      <rect x={20} y={18} width={1160} height={584} rx={12} fill="#08162B" stroke="rgba(125,211,252,0.45)" strokeWidth={2.2} />
      <SvgLabelPill
        x={270}
        y={60}
        text={formatBlueprintCaps(isSnow ? "WET SNOW FRICTION: μ = 0.25" : "WARTSILA 6 m AIR BUBBLER CURTAIN")}
        tone={isSnow ? "crimson" : "cyan"}
        fontSize={17}
      />
      <SvgLabelPill
        x={930}
        y={60}
        text={formatBlueprintCaps(isSnow ? "FRICTION = 70% TOTAL ICE DRAG" : "500 μm INERTA 160 · -50% FRICTION")}
        tone="brass"
        fontSize={17}
      />

      {/* Left: Hull Cross-Section + Snow/Bubble Interface */}
      <rect x={50} y={102} width={660} height={422} rx={10} fill="#0B2244" stroke="rgba(125,211,252,0.32)" strokeWidth={1.8} />
      <rect x={64} y={286} width={632} height={224} rx={6} fill="#0F3E7E" fillOpacity={0.6} />
      {/* Wet Snow Cover Left & Right */}
      <rect x={72} y={240} width={144} height={46} rx={4} fill="#F1F5F9" stroke="#CBD5E1" strokeWidth={2} />
      <rect x={544} y={240} width={144} height={46} rx={4} fill="#F1F5F9" stroke="#CBD5E1" strokeWidth={2} />
      <rect x={72} y={286} width={144} height={42} rx={4} fill="#38BDF8" fillOpacity={0.35} stroke="#BAE6FD" strokeWidth={2} />
      <rect x={544} y={286} width={144} height={42} rx={4} fill="#38BDF8" fillOpacity={0.35} stroke="#BAE6FD" strokeWidth={2} />

      {/* Hull Bow Cross-Section */}
      <path d="M220,174 L540,174 L504,458 Q380,504 256,458 Z" fill="#1E3A5F" stroke={isSnow ? "#D91E36" : "#38BDF8"} strokeWidth={3.2} />
      <rect x={220} y={174} width={320} height={36} fill="#D91E36" />
      <SvgHaloText x={380} y={306} text={formatBlueprintCaps(isSnow ? "CLAMPED IN SNOW" : "AIR-LUBRICATED HULL")} fontSize={20} fill="#FFFFFF" />
      <SvgHaloText x={380} y={346} text={formatBlueprintCaps(isSnow ? "225 μm CORRODED STEEL" : "500 μm INERTA 160 EPOXY")} fontSize={16} fill="#F5C84B" />

      {!isSnow ? (
        [0, 1, 2, 3, 4, 5].map((i) => {
          const y = 446 - ((rise + i * 35) % 205);
          return (
            <g key={i}>
              <circle cx={236 - (i % 2) * 12} cy={y} r={7.5} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={1.6} />
              <circle cx={524 + (i % 2) * 12} cy={y} r={7.5} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={1.6} />
            </g>
          );
        })
      ) : (
        <>
          <SvgLabelPill x={144} y={208} text={formatBlueprintCaps("0.5 m SNOW")} tone="crimson" fontSize={15} />
          <SvgLabelPill x={616} y={208} text={formatBlueprintCaps("0.5 m SNOW")} tone="crimson" fontSize={15} />
        </>
      )}

      {/* Right: Resistance Breakdown Bar Panel */}
      <rect x={736} y={102} width={414} height={422} rx={10} fill="#0B2244" stroke="rgba(125,211,252,0.32)" strokeWidth={1.8} />
      <SvgHaloText x={943} y={138} text={formatBlueprintCaps("TOTAL RESISTANCE BUDGET")} fontSize={18} fill="#BAE6FD" />
      {[
        { label: "BARE WET ICE", mu: "μ = 0.06", w: 72, col: "#38BDF8", y: 196 },
        { label: "AIR BUBBLER + EPOXY", mu: "μ = 0.09", w: 112, col: "#22C55E", y: 288 },
        { label: "0.5 m WET SNOW", mu: "μ = 0.25", w: 286, col: "#D91E36", y: 380 },
      ].map((row) => (
        <g key={row.label}>
          <text x={764} y={row.y - 14} fill="#FFFFFF" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700}>
            {formatBlueprintCaps(`${row.label} (${row.mu})`)}
          </text>
          <rect x={764} y={row.y} width={356} height={34} rx={6} fill="#08162B" stroke="rgba(125,211,252,0.35)" strokeWidth={1.5} />
          <rect x={764} y={row.y} width={row.w} height={34} rx={6} fill={row.col} />
        </g>
      ))}
      <SvgLabelPill
        x={943}
        y={476}
        text={formatBlueprintCaps(isSnow ? "70% LOST TO FRICTION" : "-50% DRAG · -10% FUEL")}
        tone={isSnow ? "crimson" : "brass"}
        fontSize={16}
      />

      <SvgLabelPill
        x={600}
        y={568}
        text={formatBlueprintCaps(
          isSnow
            ? "WET SNOW TRIPLES FRICTION PAST 0.25 · ABRASION DOUBLES HULL ROUGHNESS TO 225 μm"
            : "SUBMERGED 6 m AIR PLUMES FLUSH SNOW SLUSH · INERTA 160 HOLDS SMOOTH AT -50 °C",
        )}
        tone="navy"
        fontSize={16}
      />
    </svg>
  );
};

/* ==========================================================================
 * 4. DoubleActingAzipodSim
 *    - mode="bow_vs_stern" : 2017 Kara Sea 2.5 kn bow-first vs 7.2 kn stern-first (45 MW Azipods)
 *    - mode="charpy_steel" : Ductile-to-brittle cliff (-20 °C carbon vs -60 °C 50 mm PC1 steel)
 * ========================================================================== */
export const DoubleActingAzipodSim: React.FC<{
  mode: "bow_vs_stern" | "charpy_steel";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const isStern = mode === "bow_vs_stern";

  if (vertical) {
    const bowX = interpolate(t, [0, 1], [0, 74], CLAMP);
    const sternX = interpolate(t, [0, 1], [0, 214], CLAMP);
    return (
      <svg viewBox="0 0 760 980" style={{ width: "82%", height: "86%", marginRight: "auto", display: "block" }}>
        <rect x={16} y={16} width={728} height={948} rx={14} fill="#08162B" stroke="rgba(125,211,252,0.45)" strokeWidth={2.5} />
        <SvgLabelPill x={380} y={72} text={formatBlueprintCaps("2017 KARA SEA TRIALS · 1.5 m ICE")} tone="brass" fontSize={22} />

        {/* Track 1: Bow-First Crawl */}
        <rect x={44} y={156} width={672} height={284} rx={10} fill="#0B2244" stroke="#D91E36" strokeWidth={2.5} />
        <SvgLabelPill x={246} y={206} text={formatBlueprintCaps("BOW-FIRST · 2.5 kn")} tone="crimson" fontSize={22} />
        <rect x={76} y={272} width={608} height={74} rx={6} fill="#38BDF8" fillOpacity={0.28} stroke="#BAE6FD" strokeWidth={2} />
        <g transform={`translate(${bowX}, 0)`}>
          <path d="M88,284 L298,284 L334,309 L298,334 L88,334 Z" fill="#94A3B8" stroke="#FFFFFF" strokeWidth={2.5} />
          <SvgHaloText x={200} y={316} text={formatBlueprintCaps("BOW")} fontSize={22} fill="#08162B" />
        </g>
        <SvgHaloText x={380} y={398} text={formatBlueprintCaps("BULBOUS BOW STALLS IN PACK ICE")} fontSize={21} fill="#BAE6FD" />

        {/* Track 2: 180° Reversed Stern-First Surge */}
        <rect x={44} y={482} width={672} height={310} rx={10} fill="#0B2244" stroke="#38BDF8" strokeWidth={2.5} />
        <SvgLabelPill x={286} y={534} text={formatBlueprintCaps("STERN-FIRST · 7.2 kn (3×)")} tone="cyan" fontSize={22} />
        <rect x={76} y={604} width={608} height={82} rx={6} fill="#0F3E7E" stroke="#38BDF8" strokeWidth={2} />
        <g transform={`translate(${sternX}, 0)`}>
          <path d="M88,616 L328,616 L354,645 L328,674 L88,674 Z" fill="#D91E36" stroke="#FFFFFF" strokeWidth={2.5} />
          <circle cx={364} cy={645} r={14} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2.5} />
          <SvgHaloText x={210} y={652} text={formatBlueprintCaps("45 MW PODS")} fontSize={22} fill="#FFFFFF" />
        </g>
        <SvgHaloText x={380} y={744} text={formatBlueprintCaps("-50% RESISTANCE · 2.1 m RIDGES")} fontSize={22} fill="#F5C84B" />

        <SvgLabelPill x={380} y={878} text={formatBlueprintCaps("CHRISTOPHE DE MARGERIE · ARC7")} tone="navy" fontSize={22} />
      </svg>
    );
  }

  if (isStern) {
    const bowX = interpolate(t, [0, 1], [0, 145], CLAMP);
    const sternX = interpolate(t, [0, 1], [0, 418], CLAMP);
    return (
      <svg viewBox="0 0 1200 620" style={{ width: "100%", height: "100%", display: "block" }}>
        <rect x={20} y={18} width={1160} height={584} rx={12} fill="#08162B" stroke="rgba(125,211,252,0.45)" strokeWidth={2.2} />
        <SvgLabelPill x={270} y={60} text={formatBlueprintCaps("2017 KARA SEA TRIALS · 1.5 m ICE")} tone="cyan" fontSize={17} />
        <SvgLabelPill x={930} y={60} text={formatBlueprintCaps("3 × 15 MW AZIPODS = 45 MW TOTAL")} tone="brass" fontSize={17} />

        {/* Lane 1: Bow-First 2.5 kn */}
        <rect x={54} y={108} width={1092} height={186} rx={10} fill="#0B2244" stroke="rgba(217,30,54,0.75)" strokeWidth={2.2} />
        <SvgLabelPill x={224} y={148} text={formatBlueprintCaps("BOW-FIRST · 2.5 kn")} tone="crimson" fontSize={16} />
        <SvgHaloText x={976} y={154} text={formatBlueprintCaps("100% ICE RESISTANCE")} fontSize={17} fill="#BAE6FD" />
        <rect x={84} y={186} width={1032} height={74} rx={6} fill="#38BDF8" fillOpacity={0.28} stroke="#BAE6FD" strokeWidth={2} />
        <g transform={`translate(${bowX}, 0)`}>
          <path d="M98,196 L354,196 L396,223 L354,250 L98,250 Z" fill="#94A3B8" stroke="#FFFFFF" strokeWidth={2.4} />
          <SvgHaloText x={226} y={230} text={formatBlueprintCaps("299 m HULL (AHEAD)")} fontSize={17} fill="#08162B" />
        </g>

        {/* Lane 2: Stern-First 7.2 kn */}
        <rect x={54} y={322} width={1092} height={196} rx={10} fill="#0B2244" stroke="#38BDF8" strokeWidth={2.4} />
        <SvgLabelPill x={256} y={362} text={formatBlueprintCaps("STERN-FIRST · 7.2 kn (2.9× FASTER)")} tone="cyan" fontSize={16} />
        <SvgHaloText x={968} y={368} text={formatBlueprintCaps("-40 TO -50% DRAG · 1,760 m TURN")} fontSize={17} fill="#F5C84B" />
        <rect x={84} y={400} width={1032} height={82} rx={6} fill="#0F3E7E" stroke="#38BDF8" strokeWidth={2} />
        {/* Flushing Water Wake */}
        <rect x={84} y={408} width={Math.max(40, sternX + 320)} height={66} rx={4} fill="#38BDF8" fillOpacity={0.26} />
        <g transform={`translate(${sternX}, 0)`}>
          <path d="M98,412 L354,412 L396,441 L354,470 L98,470 Z" fill="#D91E36" stroke="#FFFFFF" strokeWidth={2.6} />
          <circle cx={408} cy={441} r={14} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2.4} />
          <SvgHaloText x={232} y={448} text={formatBlueprintCaps("45 MW AZIPODS MILLING")} fontSize={17} fill="#FFFFFF" />
        </g>

        <SvgLabelPill
          x={600}
          y={568}
          text={formatBlueprintCaps("DOUBLE-ACTING SHIP: 19.5 kn OPEN OCEAN AHEAD · 7.2 kn IN 1.5 m ICE ASTERN")}
          tone="navy"
          fontSize={16}
        />
      </svg>
    );
  }

  // Charpy Ductile-to-Brittle Impact Toughness Curve (+20°C to -60°C)
  const revealW = interpolate(t, [0, 0.85], [40, 880], CLAMP);
  return (
    <svg viewBox="0 0 1200 620" style={{ width: "100%", height: "100%", display: "block" }}>
      <rect x={20} y={18} width={1160} height={584} rx={12} fill="#08162B" stroke="rgba(125,211,252,0.45)" strokeWidth={2.2} />
      <SvgLabelPill x={270} y={60} text={formatBlueprintCaps("CHARPY IMPACT TOUGHNESS vs COLD")} tone="cyan" fontSize={17} />
      <SvgLabelPill x={930} y={60} text={formatBlueprintCaps("50 mm PC1 STEEL · CERTIFIED -60 °C")} tone="brass" fontSize={17} />

      <rect x={92} y={108} width={1048} height={396} rx={10} fill="#0B2244" stroke="rgba(125,211,252,0.3)" strokeWidth={1.8} />
      {/* Axes */}
      <line x1={164} y1={148} x2={164} y2={446} stroke="#94A3B8" strokeWidth={2.5} />
      <line x1={164} y1={446} x2={1084} y2={446} stroke="#94A3B8" strokeWidth={2.5} />

      {/* Temperature Ticks (+20 to -60 °C) */}
      {[
        { x: 204, lbl: "+20 °C" },
        { x: 414, lbl: "0 °C" },
        { x: 624, lbl: "-20 °C" },
        { x: 834, lbl: "-40 °C" },
        { x: 1044, lbl: "-60 °C" },
      ].map((tk) => (
        <g key={tk.lbl}>
          <line x1={tk.x} y1={154} x2={tk.x} y2={446} stroke="rgba(148,163,184,0.18)" strokeWidth={1.5} strokeDasharray="6 6" />
          <text x={tk.x} y={478} textAnchor="middle" fill="#BAE6FD" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700}>
            {formatBlueprintCaps(tk.lbl)}
          </text>
        </g>
      ))}

      <defs>
        <clipPath id="charpyRevealEp42">
          <rect x={164} y={132} width={revealW} height={320} />
        </clipPath>
      </defs>

      <g clipPath="url(#charpyRevealEp42)">
        {/* PC1 50mm Nickel-Alloyed Steel (stays ductile all the way to -60 °C) */}
        <path d="M204,174 C420,176 740,188 1044,220" fill="none" stroke="#38BDF8" strokeWidth={6} strokeLinecap="round" />
        {/* Ordinary Carbon Ship Steel (falls off brittle cliff near -20 °C) */}
        <path d="M204,196 C380,202 478,246 572,368 C624,424 720,432 1044,434" fill="none" stroke="#D91E36" strokeWidth={6} strokeLinecap="round" />
      </g>

      {/* Non-overlapping Curve Callouts */}
      <SvgLabelPill x={834} y={168} text={formatBlueprintCaps("50 mm EH500 PC1 STEEL (DUCTILE)")} tone="cyan" fontSize={16} />
      <SvgLabelPill x={790} y={392} text={formatBlueprintCaps("CARBON STEEL BRITTLE CLIFF")} tone="crimson" fontSize={16} />
      <circle cx={435} cy={222} r={8} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2} />
      <SvgLabelPill x={346} y={294} text={formatBlueprintCaps("TITANIC · -2 °C")} tone="brass" fontSize={15} />

      <SvgLabelPill
        x={600}
        y={568}
        text={formatBlueprintCaps("NICKEL-ALLOYED POLAR STEEL + 400 mm RIB FRAMES RESIST FRACTURE DOWN TO -60 °C")}
        tone="navy"
        fontSize={16}
      />
    </svg>
  );
};
