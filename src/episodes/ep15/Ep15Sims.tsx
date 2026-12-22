import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/**
 * Ep15 Custom Hydraulic Physics Simulator 1 (Dual-Mode 16:9 & Stacked 9:16):
 * Cavitation Implosion Physics on Crisp Cyanotype Blueprint Canvas (`#163C6B`):
 *   - `bernoulli_drop`: 160 km/h spillway flow hits a 6.5mm calcite bump -> pressure drops below 0.023 bar -> cold water boils.
 *   - `microjet_blast`: Downstream pressure rebound triggers asymmetric bubble collapse -> 500 m/s microjet -> 10,000 bar crater.
 */
export const CavitationImplosionSim: React.FC<{
  mode?: "bernoulli_drop" | "microjet_blast";
  vertical?: boolean;
}> = ({ mode = "bernoulli_drop", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = frame / Math.max(1, durationInFrames - 1);
  const flowPhase = (frame * 12) % 120;
  const collapseCycle = (frame % 48) / 48;
  const pressureDrop = mode === "bernoulli_drop" ? interpolate(t, [0, 0.75], [4.2, 0.018], CLAMP) : 0.018;
  const peakShockBar =
    mode === "microjet_blast"
      ? Math.round(interpolate(collapseCycle, [0, 0.55, 0.72, 1], [4800, 6200, 10400, 5400], CLAMP))
      : 120;

  if (vertical) {
    const jetTipY = interpolate(collapseCycle, [0.35, 0.7], [490, 616], CLAMP);
    const shockR = interpolate(collapseCycle, [0.68, 0.98], [8, 128], CLAMP);
    const shockOp = interpolate(collapseCycle, [0.68, 0.76, 0.98], [0, 0.95, 0], CLAMP);

    return (
      <AbsoluteFill style={{ backgroundColor: "#163C6B", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 162, left: SAFE_9X16.left, right: SAFE_9X16.right }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 2.8, color: "#FDE68A" }}>
            {mode === "bernoulli_drop" ? "BERNOULLI PRESSURE COLLAPSE" : "ASYMMETRIC BUBBLE IMPLOSION"}
          </div>
          <div style={{ marginTop: 4, fontFamily: FONTS.condensed, fontSize: 56, fontWeight: 700, lineHeight: 0.94, color: EDITORIAL.boneWhite }}>
            {mode === "bernoulli_drop" ? "COLD WATER BOILS AT 0.023 BAR" : "500 M/S SUPERSONIC MICROJET"}
          </div>
        </div>

        <svg
          width={920}
          height={860}
          viewBox="0 0 920 860"
          style={{ position: "absolute", left: SAFE_9X16.left - 8, top: 318, width: 1080 - SAFE_9X16.left - SAFE_9X16.right + 16, height: 820 }}
        >
          <rect x={8} y={8} width={904} height={844} rx={10} fill="#1D4B82" stroke="rgba(244,241,234,0.34)" strokeWidth={2} />
          <text x={36} y={48} fill="#BAE6FD" fontFamily={FONTS.mono} fontSize={18} fontWeight={700} letterSpacing={2}>
            01 // 160 KM/H FLOW OVER 6.5 MM CALCITE BUMP
          </text>
          <rect x={36} y={68} width={848} height={258} rx={6} fill="#14355E" stroke="rgba(186,230,253,0.35)" />
          <path d="M 36 270 L 290 270 L 315 248 L 340 270 L 884 270 L 884 326 L 36 326 Z" fill="#64748B" stroke="#E2E8F0" strokeWidth={2} />
          <text x={315} y={306} fill="#FDE68A" fontFamily={FONTS.mono} fontSize={15} fontWeight={700} textAnchor="middle">
            6.5 MM BUMP
          </text>
          {[0, 1, 2, 3].map((row) => {
            const sy = 104 + row * 30;
            return (
              <path
                key={row}
                d={`M 42 ${sy} C 240 ${sy}, 280 ${sy - (row === 3 ? 22 : 8)}, 350 ${sy - (row === 3 ? 18 : 5)} S 620 ${sy}, 878 ${sy}`}
                fill="none"
                stroke="#7DD3FC"
                strokeWidth={row === 3 ? 3.5 : 2}
                strokeDasharray="24 16"
                strokeDashoffset={-flowPhase}
                opacity={0.92}
              />
            );
          })}
          <ellipse cx={455} cy={248} rx={98} ry={20} fill="rgba(200,30,30,0.42)" stroke="#F87171" strokeWidth={2.5} strokeDasharray="6 4" />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const bx = 370 + ((i * 34 + frame * 3) % 190);
            const by = 248 + Math.sin(frame * 0.25 + i) * 8;
            return <circle key={i} cx={bx} cy={by} r={5 + (i % 3) * 2} fill="#F0F9FF" stroke="#38BDF8" strokeWidth={1.5} />;
          })}
          <rect x={275} y={196} width={360} height={30} rx={4} fill="#0E2A4D" stroke="#F87171" strokeWidth={1.6} />
          <text x={455} y={217} fill="#FECACA" fontFamily={FONTS.mono} fontSize={16} fontWeight={700} textAnchor="middle">
            P = {pressureDrop.toFixed(3)} BAR {pressureDrop <= 0.023 ? "< 0.023 BAR BOIL" : "→ 0.023 BAR BOIL"}
          </text>

          <text x={36} y={386} fill="#FDE68A" fontFamily={FONTS.mono} fontSize={18} fontWeight={700} letterSpacing={2}>
            02 // DOWNSTREAM COLLAPSE → 10,000 BAR SHOCKWAVE
          </text>
          <rect x={36} y={404} width={848} height={338} rx={6} fill="#14355E" stroke="rgba(253,230,138,0.42)" />
          <path d="M 36 626 L 355 626 L 385 662 L 420 676 L 455 654 L 485 626 L 884 626 L 884 742 L 36 742 Z" fill="#64748B" stroke="#E2E8F0" strokeWidth={2} />
          <ellipse
            cx={420}
            cy={526}
            rx={interpolate(collapseCycle, [0, 0.72, 1], [86, 48, 86], CLAMP)}
            ry={interpolate(collapseCycle, [0, 0.72, 1], [76, 36, 76], CLAMP)}
            fill="rgba(125,211,252,0.28)"
            stroke="#BAE6FD"
            strokeWidth={3}
          />
          <line x1={420} y1={454} x2={420} y2={jetTipY} stroke="#FDE68A" strokeWidth={10} strokeLinecap="round" />
          <polygon points={`420,${jetTipY + 18} 404,${jetTipY - 4} 436,${jetTipY - 4}`} fill="#EF4444" />
          <circle cx={420} cy={632} r={shockR} fill="none" stroke="#F87171" strokeWidth={4} opacity={shockOp} />
          <circle cx={420} cy={632} r={shockR * 0.62} fill="none" stroke="#FDE68A" strokeWidth={3} opacity={shockOp} />

          <text x={56} y={806} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={38} fontWeight={700}>
            {mode === "microjet_blast" ? `PEAK: ${peakShockBar.toLocaleString()} BAR` : "BOIL LIMIT: 0.023 BAR"}
          </text>
          <text x={864} y={806} fill="#FECACA" fontFamily={FONTS.mono} fontSize={20} fontWeight={700} textAnchor="end">
            500 M/S JET • 5,000°C FLASH
          </text>
        </svg>
      </AbsoluteFill>
    );
  }

  // 16:9 Wide Crisp Architectural Cyanotype Blueprint Layout
  const jetTipY = interpolate(collapseCycle, [0.35, 0.7], [218, 396], CLAMP);
  const shockR = interpolate(collapseCycle, [0.68, 0.98], [10, 148], CLAMP);
  const shockOp = interpolate(collapseCycle, [0.68, 0.76, 0.98], [0, 0.95, 0], CLAMP);

  return (
    <AbsoluteFill style={{ backgroundColor: "#163C6B", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 52, left: 86, right: 86 }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3.2, color: "#FDE68A" }}>
          {mode === "bernoulli_drop" ? "FLUID PHYSICS // BERNOULLI VAPOR NUCLEATION" : "CAVITATION IMPLOSION // SUPERSONIC MICROJET MECHANICS"}
        </div>
        <div style={{ marginTop: 6, fontFamily: FONTS.condensed, fontSize: 68, fontWeight: 700, lineHeight: 0.94, color: EDITORIAL.boneWhite }}>
          {mode === "bernoulli_drop" ? "WHY 160 KM/H COLD WATER BOILS WITHOUT HEAT" : "10,000 BAR LIQUID NEEDLES HAMMERING CONCRETE"}
        </div>
      </div>

      <svg width={1748} height={680} viewBox="0 0 1748 680" style={{ position: "absolute", left: 86, top: 215 }}>
        <rect x={0} y={0} width={1748} height={680} rx={10} fill="#1E4E87" stroke="rgba(244,241,234,0.34)" strokeWidth={2} />

        {/* LEFT HALF: High-velocity flow separation over 6.5mm calcite bump */}
        <rect x={28} y={32} width={860} height={540} rx={8} fill="#153864" stroke="rgba(186,230,253,0.36)" strokeWidth={1.8} />
        <text x={54} y={74} fill="#BAE6FD" fontFamily={FONTS.mono} fontSize={17} fontWeight={700} letterSpacing={2.2}>
          PHASE 01 // FLOW SEPARATION &amp; VAPOR BOILING
        </text>
        <path d="M 28 456 L 310 456 L 340 426 L 372 456 L 888 456 L 888 572 L 28 572 Z" fill="#64748B" stroke="#E2E8F0" strokeWidth={2.5} />
        <line x1={340} y1={426} x2={340} y2={382} stroke="#FDE68A" strokeWidth={2} strokeDasharray="4 4" />
        <text x={340} y={518} fill="#FDE68A" fontFamily={FONTS.mono} fontSize={16} fontWeight={700} textAnchor="middle">
          6.5 MM CALCITE BUMP (3 STACKED COINS)
        </text>
        {[0, 1, 2, 3, 4].map((r) => {
          const sy = 128 + r * 46;
          const lift = r >= 3 ? 28 : 10;
          return (
            <path
              key={r}
              d={`M 40 ${sy} C 250 ${sy}, 300 ${sy - lift}, 380 ${sy - lift * 0.8} S 640 ${sy}, 876 ${sy}`}
              fill="none"
              stroke="#7DD3FC"
              strokeWidth={r === 4 ? 4 : 2.2}
              strokeDasharray="28 18"
              strokeDashoffset={-flowPhase}
              opacity={0.92}
            />
          );
        })}
        <ellipse cx={545} cy={424} rx={128} ry={26} fill="rgba(220,38,38,0.42)" stroke="#F87171" strokeWidth={2.5} strokeDasharray="8 5" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const bx = 435 + ((i * 36 + frame * 3.6) % 240);
          const by = 424 + Math.sin(frame * 0.25 + i) * 10;
          return <circle key={i} cx={bx} cy={by} r={6 + (i % 3) * 2.5} fill="#F0F9FF" stroke="#38BDF8" strokeWidth={1.6} />;
        })}
        <rect x={295} y={350} width={500} height={36} rx={5} fill="#0E2A4D" stroke="#F87171" strokeWidth={1.8} />
        <text x={545} y={374} fill="#FECACA" fontFamily={FONTS.mono} fontSize={17} fontWeight={700} textAnchor="middle">
          P = {pressureDrop.toFixed(3)} BAR ({pressureDrop <= 0.023 ? "< 0.023 BAR VAPOR THRESHOLD" : "→ 0.023 BAR VAPOR THRESHOLD"})
        </text>

        {/* RIGHT HALF: Asymmetric bubble collapse microjet into concrete */}
        <rect x={916} y={32} width={804} height={540} rx={8} fill="#153864" stroke={mode === "microjet_blast" ? "#F87171" : "rgba(253,230,138,0.45)"} strokeWidth={2} />
        <text x={944} y={74} fill="#FDE68A" fontFamily={FONTS.mono} fontSize={17} fontWeight={700} letterSpacing={2.2}>
          PHASE 02 // ASYMMETRIC IMPLOSION &amp; CRATERING
        </text>
        <path d="M 916 420 L 1220 420 L 1265 478 L 1318 498 L 1368 468 L 1412 420 L 1720 420 L 1720 572 L 916 572 Z" fill="#64748B" stroke="#E2E8F0" strokeWidth={2.5} />
        <ellipse
          cx={1318}
          cy={278}
          rx={interpolate(collapseCycle, [0, 0.72, 1], [116, 62, 116], CLAMP)}
          ry={interpolate(collapseCycle, [0, 0.72, 1], [98, 44, 98], CLAMP)}
          fill="rgba(125,211,252,0.28)"
          stroke="#BAE6FD"
          strokeWidth={3.5}
        />
        {[
          [1160, 278, 1212, 278],
          [1476, 278, 1424, 278],
          [1318, 134, 1318, 182],
        ].map(([x1, y1, x2, y2], idx) => (
          <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#BAE6FD" strokeWidth={3} strokeDasharray="6 4" />
        ))}
        <line x1={1318} y1={188} x2={1318} y2={jetTipY} stroke="#FDE68A" strokeWidth={12} strokeLinecap="round" />
        <polygon points={`1318,${jetTipY + 22} 1300,${jetTipY - 4} 1336,${jetTipY - 4}`} fill="#EF4444" />
        <circle cx={1318} cy={426} r={shockR} fill="none" stroke="#F87171" strokeWidth={5} opacity={shockOp} />
        <circle cx={1318} cy={426} r={shockR * 0.6} fill="none" stroke="#FDE68A" strokeWidth={3.5} opacity={shockOp} />
        <text x={1560} y={248} fill="#FDE68A" fontFamily={FONTS.condensed} fontSize={40} fontWeight={700} textAnchor="middle">
          500 M/S JET
        </text>
        <text x={1560} y={282} fill="#FECACA" fontFamily={FONTS.mono} fontSize={16} fontWeight={700} textAnchor="middle">
          5,000°C FLASH
        </text>

        <text x={36} y={640} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={44} fontWeight={700}>
          VELOCITY: 160 KM/H (45 M/S)
        </text>
        <text x={874} y={640} fill="#FDE68A" fontFamily={FONTS.condensed} fontSize={44} fontWeight={700} textAnchor="middle">
          {mode === "microjet_blast" ? `SHOCK SPIKE: ${peakShockBar.toLocaleString()} BAR` : "VAPOR THRESHOLD: 0.023 BAR"}
        </text>
        <text x={1712} y={640} fill="#FECACA" fontFamily={FONTS.mono} fontSize={18} fontWeight={700} textAnchor="end">
          CONCRETE LIMIT: 400 BAR (25× EXCEEDED)
        </text>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * Ep15 Custom Hydraulic Physics Simulator 2 (Dual-Mode 16:9 & Stacked 9:16):
 * Spillway Aeration Shield & Flip-Bucket Ski Jump on Museum Archival Drafting Paper (`#F4F1EA`):
 *   - `air_cushion`: Stepped wedge ramp lifts 160 km/h water sheet, sucking 6-8% air bubbles beneath -> cuts shock pressure >95%.
 *   - `ski_jump`: Upturned flip bucket hurls 50,000 m³/s river 90m into the sky -> aerodynamic mist dispersion into plunge pool.
 */
export const AeratorFlipBucketSim: React.FC<{
  mode?: "air_cushion" | "ski_jump";
  vertical?: boolean;
}> = ({ mode = "air_cushion", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = frame / Math.max(1, durationInFrames - 1);
  const dash = (frame * 11) % 90;
  const airPct = interpolate(t, [0.1, 0.72], [0.0, 7.8], CLAMP);
  const shockBar = Math.round(interpolate(airPct, [0, 2, 7.8], [10000, 3200, 240], CLAMP));

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#F4F1EA", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 162, left: SAFE_9X16.left, right: SAFE_9X16.right }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 2.8, color: EDITORIAL.signalCrimson }}>
            {mode === "air_cushion" ? "PETERKA 1953 // AIR-CUSHION SHIELD" : "ENERGY DISSIPATION // FLIP-BUCKET SKI JUMP"}
          </div>
          <div style={{ marginTop: 4, fontFamily: FONTS.condensed, fontSize: 56, fontWeight: 700, lineHeight: 0.94, color: EDITORIAL.blueprintNavy }}>
            {mode === "air_cushion" ? "FIGHTING BUBBLES WITH 8% AIR" : "LAUNCHING A RIVER 90 METERS"}
          </div>
        </div>

        <svg
          width={920}
          height={840}
          viewBox="0 0 920 840"
          style={{ position: "absolute", left: SAFE_9X16.left - 8, top: 318, width: 1080 - SAFE_9X16.left - SAFE_9X16.right + 16, height: 800 }}
        >
          <rect x={8} y={8} width={904} height={824} rx={10} fill="#FFFFFF" stroke="rgba(14,42,77,0.22)" strokeWidth={2} />
          {mode === "air_cushion" ? (
            <>
              <path d="M 36 440 L 290 440 L 340 412 L 340 500 L 884 500 L 884 620 L 36 620 Z" fill="#94A3B8" stroke={EDITORIAL.blueprintNavy} strokeWidth={2.5} />
              <rect x={352} y={456} width={44} height={164} fill="#FEF3C7" stroke="#B45309" strokeWidth={2.5} />
              <line x1={374} y1={608} x2={374} y2={468} stroke="#B45309" strokeWidth={4} strokeDasharray="10 8" strokeDashoffset={dash * 0.5} />
              <text x={374} y={662} fill="#92400E" fontFamily={FONTS.mono} fontSize={17} fontWeight={700} textAnchor="middle">
                OUTSIDE AIR INTAKE SHAFT
              </text>
              <path d="M 42 364 L 290 364 Q 350 342 470 400 T 878 446" fill="none" stroke="#0284C7" strokeWidth={44} strokeOpacity={0.34} />
              <path d="M 42 364 L 290 364 Q 350 342 470 400 T 878 446" fill="none" stroke="#0369A1" strokeWidth={4} strokeDasharray="24 14" strokeDashoffset={-dash} />
              {Array.from({ length: 16 }).map((_, i) => {
                const bx = 385 + ((i * 34 + frame * 5) % 485);
                const by = 478 + Math.sin(i * 1.7 + frame * 0.2) * 11;
                return <circle key={i} cx={bx} cy={by} r={5 + (i % 3) * 2} fill="#FFFFFF" stroke="#0284C7" strokeWidth={1.8} />;
              })}
              <text x={640} y={548} fill={EDITORIAL.blueprintNavy} fontFamily={FONTS.mono} fontSize={18} fontWeight={700} textAnchor="middle">
                COMPRESSIBLE AIR-WATER CUSHION
              </text>
              <text x={52} y={134} fill={EDITORIAL.blueprintNavy} fontFamily={FONTS.condensed} fontSize={68} fontWeight={700}>
                {airPct.toFixed(1)}% AIR MIX
              </text>
              <text x={52} y={182} fill={EDITORIAL.signalCrimson} fontFamily={FONTS.mono} fontSize={19} fontWeight={700}>
                SHOCK PRESSURE DROPS: {shockBar.toLocaleString()} BAR
              </text>
              <text x={460} y={766} fill={EDITORIAL.blueprintNavy} fontFamily={FONTS.condensed} fontSize={38} fontWeight={700} textAnchor="middle">
                EROSION CUT &gt;95% • ZERO DAMAGE (1984)
              </text>
            </>
          ) : (
            <>
              <path d="M 36 160 L 140 160 L 245 480 Q 275 535 335 510 L 348 530 L 36 620 Z" fill="#94A3B8" stroke={EDITORIAL.blueprintNavy} strokeWidth={2.5} />
              <rect x={540} y={564} width={344} height={96} fill="rgba(2,132,199,0.22)" stroke="#0284C7" strokeWidth={2.5} />
              <path d="M 110 160 L 245 470 Q 285 524 345 485 Q 520 260 720 564" fill="none" stroke="#38BDF8" strokeWidth={28} strokeOpacity={0.55} />
              <path d="M 110 160 L 245 470 Q 285 524 345 485 Q 520 260 720 564" fill="none" stroke="#0369A1" strokeWidth={4} strokeDasharray="24 14" strokeDashoffset={-dash} />
              {[0, 1, 2, 3, 4].map((i) => (
                <circle key={i} cx={660 + i * 36} cy={540 - Math.sin(frame * 0.15 + i) * 24} r={22 + (i % 3) * 8} fill="#BAE6FD" opacity={0.55} />
              ))}
              <text x={540} y={248} fill={EDITORIAL.blueprintNavy} fontFamily={FONTS.condensed} fontSize={54} fontWeight={700} textAnchor="middle">
                90 M AIRBORNE ARC
              </text>
              <text x={540} y={286} fill="#0369A1" fontFamily={FONTS.mono} fontSize={17} fontWeight={700} textAnchor="middle">
                AIR DRAG SHREDS 75 GW JET INTO MIST
              </text>
              <text x={710} y={696} fill={EDITORIAL.blueprintNavy} fontFamily={FONTS.mono} fontSize={17} fontWeight={700} textAnchor="middle">
                SACRIFICIAL PLUNGE POOL
              </text>
              <text x={460} y={778} fill={EDITORIAL.signalCrimson} fontFamily={FONTS.condensed} fontSize={38} fontWeight={700} textAnchor="middle">
                DAM FOUNDATION TOE: 100% SAFE FROM SCOUR
              </text>
            </>
          )}
        </svg>
      </AbsoluteFill>
    );
  }

  // 16:9 Wide Museum Drafting Paper Layout
  return (
    <AbsoluteFill style={{ backgroundColor: "#F4F1EA", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 52, left: 86, right: 86 }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3.2, color: EDITORIAL.signalCrimson }}>
          {mode === "air_cushion" ? "SPILLWAY AERATION RAMP // PETERKA 1953 AIR-CUSHION LAW" : "FLOOD ENERGY DISSIPATION // FLIP-BUCKET SKI-JUMP TRAJECTORY"}
        </div>
        <div style={{ marginTop: 6, fontFamily: FONTS.condensed, fontSize: 68, fontWeight: 700, lineHeight: 0.94, color: EDITORIAL.blueprintNavy }}>
          {mode === "air_cushion" ? "HOW 8% AIR BUBBLES DISARM 10,000-BAR IMPLOSIONS" : "WHY MEGA-DAMS HURL ENTIRE RIVERS 100 METERS INTO THE SKY"}
        </div>
      </div>

      <svg width={1748} height={680} viewBox="0 0 1748 680" style={{ position: "absolute", left: 86, top: 215 }}>
        <rect x={0} y={0} width={1748} height={680} rx={10} fill="#FFFFFF" stroke="rgba(14,42,77,0.22)" strokeWidth={2} />
        {mode === "air_cushion" ? (
          <>
            <path d="M 36 390 L 540 390 L 630 342 L 630 470 L 1712 470 L 1712 586 L 36 586 Z" fill="#94A3B8" stroke={EDITORIAL.blueprintNavy} strokeWidth={2.5} />
            <rect x={648} y={404} width={68} height={182} fill="#FEF3C7" stroke="#B45309" strokeWidth={3} />
            <line x1={682} y1={572} x2={682} y2={420} stroke="#B45309" strokeWidth={5} strokeDasharray="12 8" strokeDashoffset={dash * 0.6} />
            <text x={682} y={630} fill="#92400E" fontFamily={FONTS.mono} fontSize={17} fontWeight={700} textAnchor="middle">
              CIRCUMFERENTIAL AIR INTAKE SLOT
            </text>
            <path d="M 44 302 L 540 302 Q 645 268 850 364 T 1704 412" fill="none" stroke="#0284C7" strokeWidth={64} strokeOpacity={0.34} />
            <path d="M 44 302 L 540 302 Q 645 268 850 364 T 1704 412" fill="none" stroke="#0369A1" strokeWidth={4.5} strokeDasharray="30 16" strokeDashoffset={-dash} />
            {Array.from({ length: 28 }).map((_, i) => {
              const bx = 720 + ((i * 38 + frame * 6.5) % 970);
              const by = 446 + Math.sin(i * 1.4 + frame * 0.22) * 14;
              return <circle key={i} cx={bx} cy={by} r={6 + (i % 3) * 2.5} fill="#FFFFFF" stroke="#0284C7" strokeWidth={1.8} />;
            })}
            <text x={300} y={248} fill="#0369A1" fontFamily={FONTS.mono} fontSize={18} fontWeight={700} textAnchor="middle">
              160 KM/H INCOMPRESSIBLE WATER
            </text>
            <text x={1220} y={538} fill={EDITORIAL.blueprintNavy} fontFamily={FONTS.mono} fontSize={18} fontWeight={700} textAnchor="middle">
              6%–8% ENTRAINED AIR BOUNDARY LAYER (MICROSCOPIC SHOCK ABSORBERS)
            </text>
            {/* Widened live comparison gauge — zero clipping! */}
            <rect x={1076} y={40} width={636} height={192} rx={8} fill="#F8FAFC" stroke={EDITORIAL.blueprintNavy} strokeWidth={2.5} />
            <text x={1108} y={78} fill="#B45309" fontFamily={FONTS.mono} fontSize={15} fontWeight={700} letterSpacing={2}>
              BOUNDARY AIR CONCENTRATION
            </text>
            <text x={1108} y={142} fill={EDITORIAL.blueprintNavy} fontFamily={FONTS.condensed} fontSize={54} fontWeight={700}>
              {airPct.toFixed(1)}% AIR → {shockBar.toLocaleString()} BAR
            </text>
            <text x={1108} y={186} fill={EDITORIAL.signalCrimson} fontFamily={FONTS.mono} fontSize={16} fontWeight={700}>
              SHOCKWAVE ATTENUATION: &gt;95% (ZERO DAMAGE 1984 TEST)
            </text>
          </>
        ) : (
          <>
            <path d="M 48 110 L 245 110 L 430 462 Q 492 536 588 492 L 608 524 L 48 610 Z" fill="#94A3B8" stroke={EDITORIAL.blueprintNavy} strokeWidth={2.5} />
            <line x1={620} y1={590} x2={1060} y2={590} stroke="#15803D" strokeWidth={4.5} strokeDasharray="10 6" />
            <text x={840} y={628} fill="#166534" fontFamily={FONTS.mono} fontSize={16} fontWeight={700} textAnchor="middle">
              PROTECTED DAM TOE (ZERO EROSION ZONE)
            </text>
            <rect x={1120} y={534} width={586} height={96} rx={6} fill="rgba(2,132,199,0.22)" stroke="#0284C7" strokeWidth={2.5} />
            <text x={1412} y={592} fill={EDITORIAL.blueprintNavy} fontFamily={FONTS.mono} fontSize={18} fontWeight={700} textAnchor="middle">
              DEEP SACRIFICIAL PLUNGE POOL (80–100 M DOWNSTREAM)
            </text>
            <path d="M 192 110 L 420 448 Q 490 520 598 460 Q 940 120 1380 534" fill="none" stroke="#38BDF8" strokeWidth={38} strokeOpacity={0.55} />
            <path d="M 192 110 L 420 448 Q 490 520 598 460 Q 940 120 1380 534" fill="none" stroke="#0369A1" strokeWidth={4.5} strokeDasharray="28 16" strokeDashoffset={-dash} />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <circle
                key={i}
                cx={1180 + i * 68}
                cy={492 - Math.sin(frame * 0.14 + i) * 34}
                r={26 + (i % 3) * 10}
                fill="#BAE6FD"
                opacity={0.55}
              />
            ))}
            <text x={960} y={142} fill={EDITORIAL.blueprintNavy} fontFamily={FONTS.condensed} fontSize={58} fontWeight={700} textAnchor="middle">
              75 GIGAWATTS SHREDDED IN MID-AIR
            </text>
            <text x={960} y={180} fill="#0369A1" fontFamily={FONTS.mono} fontSize={17} fontWeight={700} textAnchor="middle">
              50,000 M³/S • 20 OLYMPIC POOLS/SEC LAUNCHED 100 M CLEAR OF FOUNDATION
            </text>
          </>
        )}
      </svg>
    </AbsoluteFill>
  );
};

/**
 * Ep15 Custom Civil/Thermal Physics Simulator 3 (Dual-Mode 16:9 & Stacked 9:16):
 * Hoover Dam 125-Year Concrete Hydration Heat Trap vs 937 km Frozen Brine Pipe Grid
 * on Crisp Architectural Blueprint Cyanotype (`#163C6B`).
 */
export const HydrationCoolingPipeSim: React.FC<{
  mode?: "thermal_crack" | "ice_grid";
  vertical?: boolean;
}> = ({ mode = "ice_grid", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = frame / Math.max(1, durationInFrames - 1);
  const flowDash = (frame * 9) % 72;
  const monolithCoreC = Math.round(interpolate(t, [0, 0.5, 1], [34, 74, 68], CLAMP));
  const cooledCoreC = Math.round(interpolate(t, [0, 0.25, 0.85, 1], [34, 52, 16, 14], CLAMP));
  const crackProg = interpolate(t, [0.35, 0.88], [0, 1], CLAMP);

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#163C6B", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 162, left: SAFE_9X16.left, right: SAFE_9X16.right }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 2.8, color: "#FDE68A" }}>
            {mode === "thermal_crack" ? "EXOTHERMIC HYDRATION // 125-YEAR HEAT TRAP" : "HOOVER DAM 1933 // 937 KM CHILLED PIPE GRID"}
          </div>
          <div style={{ marginTop: 4, fontFamily: FONTS.condensed, fontSize: 54, fontWeight: 700, lineHeight: 0.94, color: EDITORIAL.boneWhite }}>
            {mode === "thermal_crack" ? "ONE SOLID POUR SPLITS ITSELF OPEN" : "215 BLOCKS COOLED IN 22 MONTHS"}
          </div>
        </div>

        <svg
          width={920}
          height={820}
          viewBox="0 0 920 820"
          style={{ position: "absolute", left: SAFE_9X16.left - 8, top: 318, width: 1080 - SAFE_9X16.left - SAFE_9X16.right + 16, height: 790 }}
        >
          <rect x={8} y={8} width={904} height={804} rx={10} fill="#1E4E87" stroke="rgba(244,241,234,0.34)" strokeWidth={2} />
          <rect x={34} y={36} width={852} height={340} rx={8} fill="#153864" stroke="rgba(248,113,113,0.58)" strokeWidth={2} />
          <text x={58} y={76} fill="#FECACA" fontFamily={FONTS.mono} fontSize={17} fontWeight={700}>
            NAIVE MONOLITHIC POUR — 125 YEARS TO COOL
          </text>
          <rect x={58} y={102} width={330} height={242} rx={6} fill="#64748B" stroke="#E2E8F0" strokeWidth={2} />
          <ellipse cx={223} cy={223} rx={122} ry={82} fill="rgba(220,38,38,0.72)" />
          <text x={223} y={232} fill="#FEF2F2" fontFamily={FONTS.condensed} fontSize={44} fontWeight={700} textAnchor="middle">
            {monolithCoreC}°C CORE
          </text>
          <path d={`M 223 102 L 210 ${102 + crackProg * 95} L 238 ${102 + crackProg * 150}`} fill="none" stroke="#FEE2E2" strokeWidth={4} />
          <text x={420} y={176} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={48} fontWeight={700}>
            CORE EXPANDS
          </text>
          <text x={420} y={222} fill="#FECACA" fontFamily={FONTS.mono} fontSize={18} fontWeight={700}>
            OUTER SHELL SHRINKS → CRACKS
          </text>
          <text x={420} y={264} fill="rgba(244,241,234,0.86)" fontFamily={FONTS.mono} fontSize={16}>
            2.48 MILLION M³ TRAPPED HEAT
          </text>

          <rect x={34} y={406} width={852} height={374} rx={8} fill="#153864" stroke="#FDE68A" strokeWidth={2.2} />
          <text x={58} y={448} fill="#FDE68A" fontFamily={FONTS.mono} fontSize={17} fontWeight={700}>
            HOOVER SOLUTION // 215 COLUMNS + 937 KM ICE PIPES
          </text>
          {[0, 1, 2, 3].map((col) => (
            <rect key={col} x={58 + col * 84} y={474} width={76} height={268} rx={4} fill="#475569" stroke="#CBD5E1" strokeWidth={2} />
          ))}
          {[0, 1, 2, 3].map((row) => (
            <line
              key={row}
              x1={48}
              y1={514 + row * 62}
              x2={394}
              y2={514 + row * 62}
              stroke="#7DD3FC"
              strokeWidth={6}
              strokeDasharray="18 12"
              strokeDashoffset={-flowDash}
            />
          ))}
          <text x={424} y={554} fill="#BAE6FD" fontFamily={FONTS.condensed} fontSize={54} fontWeight={700}>
            {cooledCoreC}°C IN 22 MO
          </text>
          <text x={424} y={602} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={18} fontWeight={700}>
            AMMONIA BRINE + RIVER WATER
          </text>
          <text x={424} y={646} fill="#FDE68A" fontFamily={FONTS.mono} fontSize={17} fontWeight={700}>
            PRESSURE-GROUTED SEAMS = 0 CRACKS
          </text>
        </svg>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#163C6B", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 52, left: 86, right: 86 }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3.2, color: "#FDE68A" }}>
          {mode === "thermal_crack" ? "THERMAL CONCRETE PHYSICS // EXOTHERMIC HYDRATION" : "HOOVER DAM 1933–1935 // ACTIVE INTERNAL REFRIGERATION"}
        </div>
        <div style={{ marginTop: 6, fontFamily: FONTS.condensed, fontSize: 68, fontWeight: 700, lineHeight: 0.94, color: EDITORIAL.boneWhite }}>
          {mode === "thermal_crack" ? "WHY ONE SOLID CONCRETE POUR SHATTERS ITSELF" : "937 KILOMETERS OF FROZEN PIPE INSIDE 215 BLOCKS"}
        </div>
      </div>

      <svg width={1748} height={680} viewBox="0 0 1748 680" style={{ position: "absolute", left: 86, top: 215 }}>
        <rect x={0} y={0} width={1748} height={680} rx={10} fill="#1E4E87" stroke="rgba(244,241,234,0.34)" strokeWidth={2} />

        <rect x={32} y={36} width={814} height={520} rx={8} fill="#153864" stroke="rgba(248,113,113,0.58)" strokeWidth={2} />
        <text x={60} y={80} fill="#FECACA" fontFamily={FONTS.mono} fontSize={17} fontWeight={700} letterSpacing={2}>
          UNCOOLED MONOLITH — 125 YEARS TO AMBIENT
        </text>
        <path d="M 180 140 L 660 140 L 760 470 L 80 470 Z" fill="#64748B" stroke="#E2E8F0" strokeWidth={2.5} />
        <ellipse cx={420} cy={340} rx={210} ry={108} fill="rgba(220,38,38,0.72)" />
        <ellipse cx={420} cy={340} rx={124} ry={62} fill="rgba(249,115,22,0.76)" />
        <text x={420} y={356} fill="#FFFFFF" fontFamily={FONTS.condensed} fontSize={62} fontWeight={700} textAnchor="middle">
          {monolithCoreC}°C CORE
        </text>
        <path d={`M 360 140 L 336 ${140 + crackProg * 140} L 372 ${140 + crackProg * 230}`} fill="none" stroke="#FEE2E2" strokeWidth={5} />
        <path d={`M 510 140 L 538 ${140 + crackProg * 120} L 496 ${140 + crackProg * 210}`} fill="none" stroke="#FEE2E2" strokeWidth={4} />
        <text x={420} y={522} fill="#FECACA" fontFamily={FONTS.mono} fontSize={17} fontWeight={700} textAnchor="middle">
          OUTER SKIN SHRINKS FASTER THAN HOT CORE → STRUCTURAL SPLITS
        </text>

        <rect x={890} y={36} width={826} height={520} rx={8} fill="#153864" stroke="#FDE68A" strokeWidth={2.2} />
        <text x={918} y={80} fill="#FDE68A" fontFamily={FONTS.mono} fontSize={17} fontWeight={700} letterSpacing={2}>
          215 INTERLOCKING COLUMNS + 937 KM CHILLED STEEL PIPES
        </text>
        {[0, 1, 2, 3, 4, 5].map((col) => (
          <rect
            key={col}
            x={946 + col * 118}
            y={140 + (col === 0 || col === 5 ? 56 : 0)}
            width={106}
            height={330 - (col === 0 || col === 5 ? 56 : 0)}
            rx={3}
            fill="#475569"
            stroke="#CBD5E1"
            strokeWidth={2}
          />
        ))}
        {[0, 1, 2, 3].map((row) => (
          <line
            key={row}
            x1={926}
            y1={216 + row * 68}
            x2={1678}
            y2={216 + row * 68}
            stroke="#7DD3FC"
            strokeWidth={7}
            strokeDasharray="24 14"
            strokeDashoffset={-flowDash}
          />
        ))}
        <rect x={1068} y={248} width={470} height={96} rx={6} fill="#0E2A4D" stroke="#7DD3FC" strokeWidth={2.5} />
        <text x={1303} y={310} fill="#BAE6FD" fontFamily={FONTS.condensed} fontSize={46} fontWeight={700} textAnchor="middle">
          {cooledCoreC}°C • 22 MONTHS
        </text>
        <text x={1303} y={522} fill="#FDE68A" fontFamily={FONTS.mono} fontSize={17} fontWeight={700} textAnchor="middle">
          AMMONIA BRINE EXTRACTS HEAT → GROUT SEALS EVERY SEAM
        </text>

        <text x={42} y={634} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={44} fontWeight={700}>
          68× FASTER CURING (125 YRS → 22 MO)
        </text>
        <text x={1706} y={634} fill="#BAE6FD" fontFamily={FONTS.mono} fontSize={18} fontWeight={700} textAnchor="end">
          582 MILES (937 KM) OF 1-INCH STEEL PIPE • ZERO THERMAL CRACKS
        </text>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * Ep15 Custom Structural Physics Simulator 4 (Dual-Mode 16:9 & Stacked 9:16):
 * Arch-Gravity Canyon Compression & Foundation Uplift Drainage Gallery
 * on Warm Archival Drafting Paper (`#F4F1EA`).
 */
export const ArchGravityUpliftSim: React.FC<{
  mode?: "arch_thrust" | "uplift_drain";
  vertical?: boolean;
}> = ({ mode = "arch_thrust", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = frame / Math.max(1, durationInFrames - 1);
  const pulse = (frame * 6) % 60;
  const upliftBar = mode === "uplift_drain" ? interpolate(t, [0.15, 0.8], [22.0, 2.4], CLAMP) : 22.0;
  const upliftCutPct = Math.max(0, Math.round((1 - upliftBar / 22.0) * 100));

  return (
    <AbsoluteFill style={{ backgroundColor: "#F4F1EA", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: vertical ? 162 : 52,
          left: vertical ? SAFE_9X16.left : 86,
          right: vertical ? SAFE_9X16.right : 86,
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.signalCrimson }}>
          {mode === "arch_thrust" ? "ARCH-GRAVITY GEOMETRY // TOP-DOWN STRESS VECTORS" : "FOUNDATION STABILITY // HYDROSTATIC UPLIFT RELIEF"}
        </div>
        <div style={{ marginTop: 6, fontFamily: FONTS.condensed, fontSize: vertical ? 54 : 68, fontWeight: 700, lineHeight: 0.94, color: EDITORIAL.blueprintNavy }}>
          {mode === "arch_thrust" ? "40 MILLION TONS WEDGED INTO GRANITE CANYON WALLS" : "BLEEDING THE BUOYANT FORCE THAT FLOATS DAMS"}
        </div>
      </div>

      <svg
        width={1748}
        height={680}
        viewBox="0 0 1748 680"
        style={{
          position: "absolute",
          left: vertical ? SAFE_9X16.left : 86,
          top: vertical ? 350 : 215,
          width: vertical ? 1080 - SAFE_9X16.left - SAFE_9X16.right : 1748,
          height: vertical ? 540 : 680,
        }}
      >
        <rect x={0} y={0} width={1748} height={680} rx={10} fill="#FFFFFF" stroke="rgba(14,42,77,0.22)" strokeWidth={2} />
        {mode === "arch_thrust" ? (
          <>
            <rect x={280} y={32} width={1188} height={240} fill="rgba(2,132,199,0.18)" />
            <text x={874} y={92} fill="#0369A1" fontFamily={FONTS.mono} fontSize={20} fontWeight={700} textAnchor="middle" letterSpacing={3}>
              UPSTREAM RESERVOIR • 40 MILLION TONS HORIZONTAL LOAD
            </text>
            <path d="M 32 32 L 320 32 L 420 350 L 310 640 L 32 640 Z" fill="#A67C5B" stroke="#5C3D2E" strokeWidth={2.5} />
            <path d="M 1716 32 L 1428 32 L 1328 350 L 1438 640 L 1716 640 Z" fill="#A67C5B" stroke="#5C3D2E" strokeWidth={2.5} />
            <text x={195} y={356} fill="#FFFBEB" fontFamily={FONTS.condensed} fontSize={28} fontWeight={700} textAnchor="middle">
              GRANITE ABUTMENT
            </text>
            <text x={1553} y={356} fill="#FFFBEB" fontFamily={FONTS.condensed} fontSize={28} fontWeight={700} textAnchor="middle">
              GRANITE ABUTMENT
            </text>
            <path d="M 355 340 Q 874 128 1393 340 L 1356 446 Q 874 268 392 446 Z" fill="#CBD5E1" stroke={EDITORIAL.blueprintNavy} strokeWidth={3} />
            {[540, 700, 874, 1048, 1208].map((x) => (
              <g key={x}>
                <line x1={x} y1={120} x2={x} y2={236} stroke="#0284C7" strokeWidth={5} strokeDasharray="12 8" strokeDashoffset={-pulse} />
                <polygon points={`${x},248 ${x - 10},228 ${x + 10},228`} fill="#0284C7" />
              </g>
            ))}
            <path d="M 874 276 Q 620 282 402 384" fill="none" stroke="#B45309" strokeWidth={7} strokeDasharray="16 10" strokeDashoffset={-pulse} />
            <path d="M 874 276 Q 1128 282 1346 384" fill="none" stroke="#B45309" strokeWidth={7} strokeDasharray="16 10" strokeDashoffset={-pulse} />
            <text x={874} y={534} fill={EDITORIAL.blueprintNavy} fontFamily={FONTS.condensed} fontSize={54} fontWeight={700} textAnchor="middle">
              FULLER LAKE = TIGHTER ARCH COMPRESSION
            </text>
            <text x={874} y={582} fill="#92400E" fontFamily={FONTS.mono} fontSize={18} fontWeight={700} textAnchor="middle">
              CONCRETE COMPRESSIVE STRENGTH: 10× HIGHER THAN TENSILE STRENGTH
            </text>
          </>
        ) : (
          <>
            <rect x={36} y={76} width={540} height={384} fill="rgba(2,132,199,0.22)" />
            <text x={290} y={142} fill="#0369A1" fontFamily={FONTS.mono} fontSize={19} fontWeight={700} textAnchor="middle">
              220 M DEEP LAKE • 22 BAR BASE HEAD
            </text>
            <rect x={36} y={460} width={1676} height={184} fill="#D6C7B2" stroke="#78716C" strokeWidth={2} />
            <path d="M 576 76 L 690 76 L 1180 460 L 576 460 Z" fill="#CBD5E1" stroke={EDITORIAL.blueprintNavy} strokeWidth={3} />
            <rect x={616} y={460} width={34} height={154} fill={EDITORIAL.blueprintNavy} stroke="#B45309" strokeWidth={3} />
            <text x={633} y={634} fill={EDITORIAL.blueprintNavy} fontFamily={FONTS.mono} fontSize={15} fontWeight={700} textAnchor="middle">
              GROUT CURTAIN
            </text>
            <rect x={718} y={376} width={76} height={68} rx={18} fill="#FFFFFF" stroke="#0284C7" strokeWidth={3.5} />
            <line x1={756} y1={444} x2={756} y2={586} stroke="#0284C7" strokeWidth={6} strokeDasharray="10 8" strokeDashoffset={pulse * 0.6} />
            {/* Clean 2-line open-air callout well clear of both dam slope and uplift telemetry box */}
            <line x1={876} y1={174} x2={778} y2={382} stroke="#0369A1" strokeWidth={2.5} strokeDasharray="6 4" />
            <circle cx={778} cy={382} r={5} fill="#0369A1" />
            <text x={886} y={146} fill="#0369A1" fontFamily={FONTS.mono} fontSize={17} fontWeight={700}>
              INTERNAL
            </text>
            <text x={886} y={168} fill="#0369A1" fontFamily={FONTS.mono} fontSize={17} fontWeight={700}>
              DRAINAGE GALLERY
            </text>
            <path d="M 460 510 L 604 510" fill="none" stroke={EDITORIAL.signalCrimson} strokeWidth={6} strokeDasharray="12 8" strokeDashoffset={-pulse} />
            {[820, 940, 1060].map((x, idx) => {
              const h = Math.round(interpolate(upliftBar, [2.4, 22], [28, 108], CLAMP) * (1 - idx * 0.2));
              return (
                <g key={x}>
                  <line x1={x} y1={560} x2={x} y2={560 - h} stroke={upliftBar > 10 ? EDITORIAL.signalCrimson : "#15803D"} strokeWidth={6} />
                  <polygon points={`${x},${548 - h} ${x - 10},${566 - h} ${x + 10},${566 - h}`} fill={upliftBar > 10 ? EDITORIAL.signalCrimson : "#15803D"} />
                </g>
              );
            })}
            <rect x={1188} y={76} width={492} height={224} rx={8} fill="#F8FAFC" stroke={EDITORIAL.blueprintNavy} strokeWidth={2.5} />
            <text x={1216} y={118} fill="#B45309" fontFamily={FONTS.mono} fontSize={15} fontWeight={700} letterSpacing={2}>
              NET BASE UPLIFT PRESSURE
            </text>
            <text x={1216} y={190} fill={upliftBar > 10 ? EDITORIAL.signalCrimson : "#15803D"} fontFamily={FONTS.condensed} fontSize={74} fontWeight={700}>
              {upliftBar.toFixed(1)} BAR
            </text>
            <text x={1216} y={244} fill={EDITORIAL.blueprintNavy} fontFamily={FONTS.mono} fontSize={16} fontWeight={700}>
              RELIEF DRAINS CUT BUOYANCY BY {upliftCutPct}%
            </text>
          </>
        )}
      </svg>
    </AbsoluteFill>
  );
};
