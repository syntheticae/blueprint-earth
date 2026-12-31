import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { DimensionLine, DrawOnPath, ForceVector, V10_COLORS, V10_FONTS } from "../../components/v10";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * 1. RelativisticClockDriftSim — 3 Modes:
 *   - "light_ruler": c = 30 cm/ns -> 1 us = 300m -> 38.6 us = 11.4 km bridge-to-ocean drift
 *   - "dual_clash": Earth 1.00g vs 20,200 km MEO dual clock dial divergence (-7.2 SR vs +45.9 GR = +38.6 us/day)
 *   - "nts2_switch": 1977 NTS-2 20-day telemetry strip chart climbing +4.42e-10 until Day-20 switch snaps to 0.0 lock
 */
export const RelativisticClockDriftSim: React.FC<{
  mode: "light_ruler" | "dual_clash" | "nts2_switch";
  vertical?: boolean;
  holdSwitchOff?: boolean;
}> = ({ mode, vertical = false, holdSwitchOff = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(
    frame,
    vertical && mode === "dual_clash" ? [2, 20] : [4, Math.min(72, Math.max(24, durationInFrames - 12))],
    [0, 1],
    {
      ...CLAMP,
      easing: Easing.out(Easing.cubic),
    }
  );
  const vb = vertical ? "0 0 860 980" : "0 0 1240 560";

  if (mode === "light_ruler") {
    if (vertical) {
      const driftX = 210 + p * 450;
      const kmVal = (p * 11.4).toFixed(1);
      return (
        <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
          {/* Top scale ladder */}
          {[
            { y: 76, label: "1 NANOSECOND", dist: "30 CM (FOREARM)", w: 220, col: "#38BDF8" },
            { y: 204, label: "1 MICROSECOND", dist: "300 METERS (OFF BRIDGE)", w: 460, col: V10_COLORS.brass },
            { y: 332, label: "38.6 MICROSECONDS / DAY", dist: "11.4 KILOMETERS ERROR", w: 720, col: V10_COLORS.crimsonPillBg },
          ].map((row, idx) => {
            const rw = Math.max(28, row.w * Math.min(1, p * (1.25 - idx * 0.12)));
            return (
              <g key={idx}>
                <text x={70} y={row.y} fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill="#FFFFFF">
                  {row.label}
                </text>
                <rect x={70} y={row.y + 14} width={720} height={58} rx={6} fill="rgba(10,31,58,0.82)" stroke="rgba(248,250,253,0.28)" strokeWidth={1.6} />
                <rect x={70} y={row.y + 14} width={rw} height={58} rx={6} fill={row.col} opacity={0.92} />
                <text x={88} y={row.y + 52} fontFamily={V10_FONTS.condensed} fontSize={28} fontWeight={700} fill={idx === 1 ? "#0A1F3A" : "#FFFFFF"}>
                  {row.dist}
                </text>
              </g>
            );
          })}
          {/* Bottom map drift visualization */}
          <rect x={70} y={474} width={720} height={386} rx={10} fill="rgba(10,31,58,0.88)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
          <text x={430} y={516} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.brass}>
            LIVE DAILY NAVIGATION DRIFT · ZERO RELATIVITY FIX
          </text>
          {/* Bridge deck vertical stripe */}
          <rect x={182} y={546} width={56} height={240} fill="rgba(248,250,253,0.20)" stroke="#FFFFFF" strokeWidth={2.4} />
          <line x1={210} y1={556} x2={210} y2={776} stroke={V10_COLORS.brass} strokeWidth={2} strokeDasharray="10 8" />
          <text x={210} y={818} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
            BRIDGE LANE
          </text>
          {/* Drifting error vector into ocean */}
          <line x1={210} y1={666} x2={driftX} y2={666} stroke={V10_COLORS.crimson} strokeWidth={5} strokeDasharray="12 6" />
          <circle cx={210} cy={666} r={12} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={3} />
          <circle cx={driftX} cy={666} r={16} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={3} />
          <rect x={390} y={718} width={360} height={60} rx={6} fill={V10_COLORS.crimsonPillBg} />
          <text x={570} y={757} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill="#FFFFFF">
            OFFSET: +{kmVal} KM OFF-ROAD
          </text>
        </svg>
      );
    }

    const driftX = 330 + p * 740;
    const kmVal = (p * 11.4).toFixed(1);
    return (
      <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
        {/* Left 3-tier light-speed ruler cards */}
        {[
          { y: 46, t: "1 NANOSECOND", v: "30 CM", s: "LENGTH OF YOUR FOREARM", col: "#38BDF8" },
          { y: 204, t: "1 MICROSECOND", v: "300 METERS", s: "DROPPED OFF THE BRIDGE", col: V10_COLORS.brass },
          { y: 362, t: "38.6 μs / DAY", v: "11.4 KM", s: "TOTAL DAILY NAVIGATION FAIL", col: V10_COLORS.crimsonPillBg },
        ].map((card, i) => (
          <g key={i}>
            <rect x={54} y={card.y} width={450} height={134} rx={8} fill="rgba(10,31,58,0.88)" stroke={card.col} strokeWidth={2.6} />
            <text x={78} y={card.y + 34} fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={i === 2 ? "#FFFFFF" : card.col}>
              {card.t}
            </text>
            <text x={78} y={card.y + 84} fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
              {card.v}
            </text>
            <text x={78} y={card.y + 116} fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="rgba(248,250,253,0.85)">
              {card.s}
            </text>
          </g>
        ))}

        {/* Right live bridge-to-ocean drift map */}
        <rect x={544} y={46} width={642} height={450} rx={10} fill="rgba(10,31,58,0.88)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
        <text x={865} y={88} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
          c = 299,792,458 M/S · BRIDGE TO OPEN WATER DRIFT
        </text>
        {/* Coastal bridge stripe */}
        <rect x={600} y={118} width={64} height={290} fill="rgba(248,250,253,0.22)" stroke="#FFFFFF" strokeWidth={2.4} />
        <line x1={632} y1={126} x2={632} y2={398} stroke={V10_COLORS.brass} strokeWidth={2} strokeDasharray="10 8" />
        <text x={632} y={438} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#FFFFFF">
          TRUE LANE
        </text>
        {/* Ocean drift grid lines */}
        {[750, 870, 990, 1110].map((gx) => (
          <line key={gx} x1={gx} y1={120} x2={gx} y2={406} stroke="rgba(56,189,248,0.18)" strokeWidth={1.5} strokeDasharray="6 6" />
        ))}
        {/* True position vs drifting blue dot */}
        <line x1={632} y1={258} x2={632 + p * 468} y2={258} stroke={V10_COLORS.crimson} strokeWidth={5} strokeDasharray="12 6" />
        <circle cx={632} cy={258} r={12} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={3} />
        <circle cx={632 + p * 468} cy={258} r={16} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={3} />
        <rect x={744} y={334} width={394} height={60} rx={6} fill={V10_COLORS.crimsonPillBg} />
        <text x={941} y={374} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill="#FFFFFF">
          DRIFT: +{kmVal} KM OFF HIGHWAY
        </text>
        {/* Unused driftX guarded via clean math */}
        <circle cx={Math.min(1140, Math.max(632, driftX * 0 + 632 + p * 468))} cy={258} r={26} fill="none" stroke={V10_COLORS.crimson} strokeWidth={2} opacity={0.55} />
      </svg>
    );
  }

  if (mode === "dual_clash") {
    const srNum = +(7.21 * p).toFixed(2);
    const grNum = +(45.85 * p).toFixed(2);
    const netNum = +(grNum - srNum).toFixed(2);
    const srVal = (-srNum).toFixed(2);
    const grVal = grNum.toFixed(2);
    const netVal = netNum.toFixed(2);
    const srAngle = -35 * p;
    const grAngle = 148 * p;

    if (vertical) {
      return (
        <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
          {/* Special Relativity card */}
          <rect x={68} y={64} width={724} height={240} rx={10} fill="rgba(10,31,58,0.88)" stroke={V10_COLORS.crimson} strokeWidth={2.8} />
          <text x={100} y={108} fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill="#FFFFFF">
            1905 SPECIAL RELATIVITY · 14,000 KM/H SPEED
          </text>
          <text x={100} y={178} fontFamily={V10_FONTS.condensed} fontSize={58} fontWeight={700} fill="#FF8585">
            {srVal} μs / DAY SLOW
          </text>
          <rect x={100} y={214} width={660} height={36} rx={4} fill="rgba(255,255,255,0.12)" />
          <rect x={100} y={214} width={Math.max(16, 140 * p)} height={36} rx={4} fill={V10_COLORS.crimsonPillBg} />

          {/* General Relativity card */}
          <rect x={68} y={338} width={724} height={252} rx={10} fill="rgba(10,31,58,0.88)" stroke={V10_COLORS.brass} strokeWidth={2.8} />
          <text x={100} y={382} fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.brass}>
            1915 GENERAL RELATIVITY · 20,200 KM WEAK GRAVITY
          </text>
          <text x={100} y={452} fontFamily={V10_FONTS.condensed} fontSize={58} fontWeight={700} fill={V10_COLORS.brass}>
            +{grVal} μs / DAY FAST
          </text>
          <rect x={100} y={488} width={660} height={36} rx={4} fill="rgba(255,255,255,0.12)" />
          <rect x={100} y={488} width={Math.max(16, 620 * p)} height={36} rx={4} fill={V10_COLORS.brass} />
          <text x={430} y={562} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700} fill="#38BDF8">
            OVER 6× STRONGER THAN ORBITAL SPEED DRAG
          </text>

          {/* Net Result Banner */}
          <rect x={68} y={634} width={724} height={210} rx={10} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2.8} />
          <text x={430} y={688} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill="#FFFFFF">
            NET RELATIVISTIC CLOCK GAIN IN ORBIT
          </text>
          <text x={430} y={766} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={50} fontWeight={700} fill="#FFFFFF">
            +{netVal} μs / DAY = 11.4 KM
          </text>
        </svg>
      );
    }

    return (
      <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
        {/* Left Clock Dial: Special Relativity (-7.21 us) */}
        <rect x={48} y={44} width={356} height={352} rx={10} fill="rgba(10,31,58,0.88)" stroke={V10_COLORS.crimson} strokeWidth={2.6} />
        <text x={226} y={84} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
          1905 SPECIAL RELATIVITY
        </text>
        <text x={226} y={108} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#38BDF8">
          SPEED: 14,000 KM/H
        </text>
        <g transform="translate(226, 214)">
          <circle r={72} fill="rgba(14,42,77,0.9)" stroke="#FFFFFF" strokeWidth={3} />
          <line x1={0} y1={0} x2={0} y2={-52} stroke="rgba(255,255,255,0.45)" strokeWidth={3} />
          <line x1={0} y1={0} x2={0} y2={-56} stroke={V10_COLORS.crimson} strokeWidth={5} strokeLinecap="round" transform={`rotate(${srAngle})`} />
          <circle r={6} fill="#FFFFFF" />
        </g>
        <rect x={80} y={316} width={292} height={54} rx={6} fill={V10_COLORS.crimsonPillBg} />
        <text x={226} y={352} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={28} fontWeight={700} fill="#FFFFFF">
          {srVal} μs / DAY SLOW
        </text>

        {/* Center Clock Dial: General Relativity (+45.85 us) */}
        <rect x={442} y={44} width={356} height={352} rx={10} fill="rgba(10,31,58,0.88)" stroke={V10_COLORS.brass} strokeWidth={2.6} />
        <text x={620} y={84} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
          1915 GENERAL RELATIVITY
        </text>
        <text x={620} y={108} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#38BDF8">
          ALTITUDE: 20,200 KM (0.06 g)
        </text>
        <g transform="translate(620, 214)">
          <circle r={72} fill="rgba(14,42,77,0.9)" stroke={V10_COLORS.brass} strokeWidth={3} />
          <line x1={0} y1={0} x2={0} y2={-52} stroke="rgba(255,255,255,0.45)" strokeWidth={3} />
          <line x1={0} y1={0} x2={0} y2={-58} stroke={V10_COLORS.brass} strokeWidth={5} strokeLinecap="round" transform={`rotate(${grAngle})`} />
          <circle r={6} fill={V10_COLORS.brass} />
        </g>
        <rect x={474} y={316} width={292} height={54} rx={6} fill="rgba(245,200,75,0.22)" stroke={V10_COLORS.brass} strokeWidth={2} />
        <text x={620} y={352} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={28} fontWeight={700} fill={V10_COLORS.brass}>
          +{grVal} μs / DAY FAST
        </text>

        {/* Right Net Outcome Box */}
        <rect x={836} y={44} width={356} height={352} rx={10} fill="rgba(10,31,58,0.92)" stroke="#FFFFFF" strokeWidth={2.6} />
        <text x={1014} y={84} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
          NET ORBITAL TIME GAIN
        </text>
        <text x={1014} y={182} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={68} fontWeight={700} fill={V10_COLORS.brass}>
          +{netVal} μs
        </text>
        <text x={1014} y={224} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#38BDF8">
          EVERY 24 HOURS FASTER
        </text>
        <rect x={854} y={278} width={320} height={88} rx={6} fill={V10_COLORS.crimsonPillBg} />
        <text x={1014} y={318} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={27} fontWeight={700} fill="#FFFFFF">
          = 11.4 KM / DAY ERROR
        </text>
        <text x={1014} y={350} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#FFFFFF">
          6.4× GRAVITY DOMINANCE
        </text>

        {/* Bottom Comparative Force Bar */}
        <rect x={48} y={428} width={1144} height={92} rx={8} fill="rgba(10,31,58,0.88)" stroke="rgba(248,250,253,0.35)" strokeWidth={2} />
        <text x={78} y={462} fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
          BALANCE:  −7.21 μs (SPEED)  +  45.85 μs (WEAK GRAVITY)  =  +38.64 μs NET DAILY GAIN
        </text>
        <rect x={78} y={478} width={150 * p} height={22} rx={4} fill={V10_COLORS.crimsonPillBg} />
        <rect x={246} y={478} width={910 * p} height={22} rx={4} fill={V10_COLORS.brass} />
      </svg>
    );
  }

  // mode === "nts2_switch": 1977 NTS-2 20-Day Telemetry Strip Chart
  const switchPhase = interpolate(p, [0, 0.62, 0.72, 1], [0, 1, 1, 1], CLAMP);
  const lockPhase = holdSwitchOff ? 0 : interpolate(p, [0.64, 0.96], [0, 1], CLAMP);

  if (vertical) {
    return (
      <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
        <rect x={54} y={84} width={752} height={540} rx={10} fill="rgba(10,31,58,0.90)" stroke={V10_COLORS.brass} strokeWidth={2.6} />
        <text x={430} y={132} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill={V10_COLORS.brass}>
          NTS-2 TELEMETRY STRIP · JUNE–JULY 1977
        </text>
        {/* Axes */}
        <line x1={124} y1={520} x2={760} y2={520} stroke="#FFFFFF" strokeWidth={2.4} />
        <line x1={124} y1={174} x2={124} y2={520} stroke="#FFFFFF" strokeWidth={2.4} />
        {/* Einstein predicted dashed line */}
        <line x1={124} y1={246} x2={520} y2={246} stroke={V10_COLORS.brass} strokeWidth={2.2} strokeDasharray="10 6" />
        <text x={144} y={232} fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
          EINSTEIN PREDICTION: +4.46E-10
        </text>
        {/* 20-day uncompensated high drift line */}
        <DrawOnPath d="M 124 252 L 516 252" startFrame={4} durFrames={28} weight="hero" color={V10_COLORS.crimson} />
        {/* Day 20 switch drop straight to 0.0 Earth lock */}
        {lockPhase > 0.02 && (
          <path
            d={`M 516 252 L 534 ${252 + lockPhase * 268} L ${534 + lockPhase * 218} ${252 + lockPhase * 268}`}
            fill="none"
            stroke="#38BDF8"
            strokeWidth={5.5}
            strokeLinecap="round"
          />
        )}
        <line x1={520} y1={174} x2={520} y2={520} stroke="#FFFFFF" strokeWidth={2} strokeDasharray="8 6" />
        <rect x={136} y={272} width={372} height={46} rx={5} fill={V10_COLORS.crimsonPillBg} />
        <text x={322} y={302} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={22} fontWeight={700} fill="#FFFFFF">
          DAYS 1–20: SWITCH OFF (+4.42E-10)
        </text>
        <text x={642} y={488} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700} fill={holdSwitchOff ? "rgba(248,250,253,0.68)" : "#38BDF8"}>
          {holdSwitchOff ? "DAY 20 PENDING" : "SWITCH ON: LOCKED"}
        </text>
        <text x={430} y={564} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
          MATCHED 1915 RELATIVITY WITHIN 1%
        </text>

        {/* Bottom Switch Status Box */}
        <rect x={54} y={666} width={752} height={192} rx={10} fill="rgba(10,31,58,0.88)" stroke={holdSwitchOff ? V10_COLORS.crimson : "#38BDF8"} strokeWidth={2.4} />
        <text x={430} y={722} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={holdSwitchOff ? "#FFFFFF" : "#38BDF8"}>
          FREQUENCY SYNTHESIZER COMMAND
        </text>
        <text x={430} y={796} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={48} fontWeight={700} fill={lockPhase > 0.5 ? V10_COLORS.brass : "#FF7878"}>
          {holdSwitchOff
            ? "RELATIVITY SWITCH: OFF · +38.6 μs/D"
            : lockPhase > 0.5
              ? "RELATIVITY FIX: ON · 0.0 ns DRIFT"
              : `SWITCH OFF · DAY ${Math.max(1, Math.round(switchPhase * 20))}`}
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
      <rect x={54} y={38} width={1132} height={482} rx={10} fill="rgba(10,31,58,0.90)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
      <text x={94} y={82} fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
        US NAVAL RESEARCH LAB · NTS-2 CESIUM TELEMETRY (JUNE 23 – JULY 1977)
      </text>
      {/* Chart grid — shifted right to x=184 so +4.5E-10 sits 48px inside border */}
      <line x1={184} y1={432} x2={1144} y2={432} stroke="#FFFFFF" strokeWidth={2.6} />
      <line x1={184} y1={118} x2={184} y2={432} stroke="#FFFFFF" strokeWidth={2.6} />
      <text x={170} y={436} textAnchor="end" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#38BDF8">
        0.0
      </text>
      <text x={170} y={182} textAnchor="end" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.brass}>
        +4.5E-10
      </text>
      {/* Predicted line */}
      <line x1={184} y1={178} x2={772} y2={178} stroke={V10_COLORS.brass} strokeWidth={2.2} strokeDasharray="10 6" />
      <text x={200} y={160} fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
        EINSTEIN 1915 PREDICTION: +4.46E-10 (+38.6 μs/DAY)
      </text>
      {/* Observed 20-day uncompensated trace */}
      <DrawOnPath d="M 184 186 L 772 186" startFrame={4} durFrames={28} weight="hero" color={V10_COLORS.crimson} />
      {/* Day 20 vertical marker */}
      <line x1={772} y1={118} x2={772} y2={432} stroke="#FFFFFF" strokeWidth={2.2} strokeDasharray="8 6" />
      <rect x={658} y={108} width={228} height={38} rx={5} fill="rgba(14,42,77,0.95)" stroke="#FFFFFF" strokeWidth={1.8} />
      <text x={772} y={133} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
        DAY 20 · RADIO COMMAND
      </text>
      {/* Post-switch drop straight to 0.0 lock */}
      {lockPhase > 0.02 && (
        <path
          d={`M 772 186 L 798 ${186 + lockPhase * 246} L ${798 + lockPhase * 336} ${186 + lockPhase * 246}`}
          fill="none"
          stroke="#38BDF8"
          strokeWidth={5.5}
          strokeLinecap="round"
        />
      )}
      <rect x={200} y={214} width={544} height={54} rx={6} fill={V10_COLORS.crimsonPillBg} />
      <text x={472} y={248} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={23} fontWeight={700} fill="#FFFFFF">
        OFF-SWITCH OBSERVED: +4.42E-10 (WITHIN 1%)
      </text>
      <rect x={818} y={326} width={316} height={74} rx={6} fill="rgba(14,42,77,0.94)" stroke="#38BDF8" strokeWidth={2.4} />
      <text x={976} y={356} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#38BDF8">
        SYNTHESIZER SWITCH ON
      </text>
      <text x={976} y={386} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={26} fontWeight={700} fill="#FFFFFF">
        SNAPPED TO EARTH LOCK
      </text>
      <text x={478} y={472} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
        DAYS 1 – 20 (RELATIVITY BYPASSED)
      </text>
      <text x={960} y={472} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#38BDF8">
        DAY 20+ (SYNTHESIZER ACTIVE)
      </text>
    </svg>
  );
};

/**
 * 2. FourSatelliteTrilaterationSim — 2 Modes:
 *   - "quartz_fail": 3 spheres miss each other into a 300 km crimson error triangle due to smartphone quartz clock bias
 *   - "fourth_lock": 4th satellite sweeps in and slides receiver bias Δt_r until all 4 arcs lock onto one pinpoint!
 */
export const FourSatelliteTrilaterationSim: React.FC<{
  mode: "quartz_fail" | "fourth_lock";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [4, Math.min(64, Math.max(24, durationInFrames - 10))], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const vb = vertical ? "0 0 860 980" : "0 0 1240 560";
  const isLock = mode === "fourth_lock";
  const biasOffset = isLock ? (1 - p) * 44 : 44;

  if (vertical) {
    const cx = 430;
    const cy = 470;
    const sats = [
      { x: 185, y: 185, lbl: "SAT 1" },
      { x: 675, y: 185, lbl: "SAT 2" },
      { x: 205, y: 745, lbl: "SAT 3" },
      ...(isLock ? [{ x: 655, y: 745, lbl: "SAT 4 (TIME)" }] : []),
    ];
    return (
      <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
        {sats.map((s, idx) => {
          const dist = Math.hypot(cx - s.x, cy - s.y);
          const r = dist + (idx === 3 ? 0 : biasOffset);
          const col = idx === 3 ? V10_COLORS.brass : isLock ? "#38BDF8" : V10_COLORS.crimson;
          return (
            <g key={idx}>
              <circle cx={s.x} cy={s.y} r={r} fill="none" stroke={col} strokeWidth={3} strokeDasharray={idx === 3 ? "none" : "10 6"} opacity={0.85} />
              <rect x={s.x - 42} y={s.y - 20} width={84} height={40} rx={6} fill="rgba(10,31,58,0.92)" stroke={col} strokeWidth={2.4} />
              <text x={s.x} y={s.y + 6} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
                {s.lbl}
              </text>
            </g>
          );
        })}
        {!isLock ? (
          <g>
            <polygon points="388,432 478,442 426,518" fill="rgba(217,30,54,0.36)" stroke={V10_COLORS.crimson} strokeWidth={3.5} />
            <rect x={140} y={842} width={580} height={74} rx={8} fill={V10_COLORS.crimsonPillBg} />
            <text x={430} y={888} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill="#FFFFFF">
              1 ms QUARTZ ERROR = 300 KM MISS
            </text>
          </g>
        ) : (
          <g>
            <circle cx={cx} cy={cy} r={14 + (1 - p) * 24} fill="none" stroke={V10_COLORS.brass} strokeWidth={3.5} />
            <circle cx={cx} cy={cy} r={10} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2.6} />
            <rect x={120} y={842} width={620} height={74} rx={8} fill="rgba(10,31,58,0.94)" stroke={V10_COLORS.brass} strokeWidth={2.6} />
            <text x={430} y={888} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill={V10_COLORS.brass}>
              4TH SATELLITE SOLVES X, Y, Z + CLOCK Δt
            </text>
          </g>
        )}
      </svg>
    );
  }

  const cx = 420;
  const cy = 285;
  const sats = [
    { x: 170, y: 112, lbl: "SAT 1" },
    { x: 664, y: 112, lbl: "SAT 2" },
    { x: 184, y: 462, lbl: "SAT 3" },
    ...(isLock ? [{ x: 650, y: 462, lbl: "SAT 4" }] : []),
  ];

  return (
    <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
      {/* Left Trilateration Stage */}
      <rect x={44} y={36} width={712} height={488} rx={10} fill="rgba(10,31,58,0.72)" stroke="rgba(248,250,253,0.32)" strokeWidth={2} />
      <defs>
        <clipPath id="ep22-trilat-clip">
          <rect x={46} y={38} width={708} height={484} rx={8} />
        </clipPath>
      </defs>
      <g clipPath="url(#ep22-trilat-clip)">
        {sats.map((s, idx) => {
          const dist = Math.hypot(cx - s.x, cy - s.y);
          const r = dist + (idx === 3 ? 0 : biasOffset);
          const col = idx === 3 ? V10_COLORS.brass : isLock ? "#38BDF8" : V10_COLORS.crimson;
          return (
            <circle key={idx} cx={s.x} cy={s.y} r={r} fill="none" stroke={col} strokeWidth={3.2} strokeDasharray={idx === 3 ? "none" : "10 6"} opacity={0.86} />
          );
        })}
      </g>
      {sats.map((s, idx) => {
        const col = idx === 3 ? V10_COLORS.brass : "#FFFFFF";
        return (
          <g key={idx}>
            <rect x={s.x - 42} y={s.y - 20} width={84} height={38} rx={5} fill="rgba(10,31,58,0.95)" stroke={col} strokeWidth={2.2} />
            <text x={s.x} y={s.y + 5} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={col}>
              {s.lbl}
            </text>
          </g>
        );
      })}
      {!isLock ? (
        <g>
          <polygon points="376,246 468,258 416,334" fill="rgba(217,30,54,0.42)" stroke={V10_COLORS.crimson} strokeWidth={3.4} />
          <text x={420} y={294} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#FFFFFF">
            ERROR ZONE
          </text>
        </g>
      ) : (
        <g>
          <circle cx={cx} cy={cy} r={14 + (1 - p) * 26} fill="none" stroke={V10_COLORS.brass} strokeWidth={3.2} />
          <circle cx={cx} cy={cy} r={10} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2.6} />
          <rect x={cx - 56} y={cy - 44} width={112} height={26} rx={4} fill="rgba(10,31,58,0.95)" stroke={V10_COLORS.brass} strokeWidth={1.6} />
          <text x={cx} y={cy - 26} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.brass}>
            EXACT FIX
          </text>
        </g>
      )}

      {/* Right Algebra & Clock Bias Telemetry Panel */}
      <rect x={788} y={36} width={408} height={488} rx={10} fill="rgba(10,31,58,0.92)" stroke={isLock ? V10_COLORS.brass : V10_COLORS.crimson} strokeWidth={2.6} />
      <text x={992} y={84} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={isLock ? V10_COLORS.brass : "#FFFFFF"}>
        {isLock ? "4-EQUATION ALGEBRA SOLVER" : "3-SATELLITE QUARTZ FAILURE"}
      </text>
      <DrawOnPath d="M 822 104 L 1162 104" startFrame={4} durFrames={18} color={isLock ? V10_COLORS.brass : V10_COLORS.crimson} />

      {[
        { k: "X · LATITUDE", ok: true },
        { k: "Y · LONGITUDE", ok: true },
        { k: "Z · ALTITUDE", ok: true },
        { k: "Δt · PHONE CLOCK BIAS", ok: isLock },
      ].map((u, idx) => (
        <g key={idx}>
          <rect
            x={818}
            y={130 + idx * 66}
            width={348}
            height={52}
            rx={6}
            fill={u.ok ? "rgba(26,103,184,0.45)" : V10_COLORS.crimsonPillBg}
            stroke={u.ok ? "#38BDF8" : "#FFFFFF"}
            strokeWidth={1.8}
          />
          <text x={838} y={163 + idx * 66} fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
            {u.k}
          </text>
          <text x={1148} y={163 + idx * 66} textAnchor="end" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={u.ok ? V10_COLORS.brass : "#FFFFFF"}>
            {u.ok ? "SOLVED" : "UNSOLVED"}
          </text>
        </g>
      ))}

      <rect x={818} y={408} width={348} height={84} rx={6} fill={isLock ? "rgba(245,200,75,0.18)" : V10_COLORS.crimsonPillBg} stroke={isLock ? V10_COLORS.brass : "#FFFFFF"} strokeWidth={2} />
      <text x={992} y={444} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={28} fontWeight={700} fill={isLock ? V10_COLORS.brass : "#FFFFFF"}>
        {isLock ? "CLOCK ERROR: ±3 ns" : "1 ms SLIP = 300 KM"}
      </text>
      <text x={992} y={474} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#FFFFFF">
        {isLock ? "CHEAP QUARTZ BECOMES ATOMIC" : "SPHERES REFUSE TO INTERSECT"}
      </text>
    </svg>
  );
};

/**
 * 3. FactoryDetuneFrequencySim — 2 Modes:
 *   - "ground_broken": Cleanroom frequency shaved -4.57 mHz (10.22999999543 MHz) failing Earth spec
 *   - "orbit_sync": Lifting from 0 km -> 20,200 km raises frequency dead onto exact 10.23000000000 MHz!
 */
export const FactoryDetuneFrequencySim: React.FC<{
  mode: "ground_broken" | "orbit_sync";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, vertical ? [2, 18] : [4, Math.min(64, Math.max(24, durationInFrames - 10))], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const vb = vertical ? "0 0 860 980" : "0 0 1240 560";
  const isOrbit = mode === "orbit_sync";
  const altKm = isOrbit ? Math.round(p * 20200) : 0;
  const freqShift = isOrbit ? p : 0; // 0 = 10.22999999543, 1 = 10.23000000000

  if (vertical) {
    const markerX = 160 + freqShift * 540;
    return (
      <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
        <rect x={60} y={84} width={740} height={360} rx={10} fill="rgba(10,31,58,0.92)" stroke={isOrbit ? V10_COLORS.brass : V10_COLORS.crimson} strokeWidth={2.8} />
        <text x={430} y={136} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill={isOrbit ? "#38BDF8" : "#FFFFFF"}>
          {isOrbit ? `ORBIT ALTITUDE: ${altKm.toLocaleString()} KM` : "LOCKHEED CLEANROOM · 0 KM SURFACE"}
        </text>
        <text x={430} y={248} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={54} fontWeight={700} fill={isOrbit && p > 0.8 ? V10_COLORS.brass : "#FF8585"}>
          {isOrbit && p > 0.85 ? "10.23000000000 MHz" : "10.22999999543 MHz"}
        </text>
        <text x={430} y={306} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
          {isOrbit && p > 0.85 ? "EXACT GPS-200 RECEIVER LOCK" : "FACTORY CUT: −4.57 mHz (−4.46E-10)"}
        </text>
        <rect x={140} y={346} width={580} height={60} rx={6} fill={isOrbit && p > 0.85 ? "rgba(56,189,248,0.24)" : V10_COLORS.crimsonPillBg} />
        <text x={430} y={386} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={30} fontWeight={700} fill="#FFFFFF">
          {isOrbit && p > 0.85 ? "WEAK GRAVITY RESTORES SYNC" : "FAILS EARTH BENCH SPEC BY −38.6 μs/D"}
        </text>

        {/* Bottom frequency scale gauge */}
        <rect x={60} y={496} width={740} height={320} rx={10} fill="rgba(10,31,58,0.88)" stroke="rgba(248,250,253,0.35)" strokeWidth={2} />
        <text x={430} y={548} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.brass}>
          OSCILLATOR FREQUENCY SHIFT CURVE
        </text>
        <line x1={120} y1={658} x2={740} y2={658} stroke="#FFFFFF" strokeWidth={4} />
        <line x1={160} y1={628} x2={160} y2={688} stroke={V10_COLORS.crimson} strokeWidth={4} />
        <line x1={700} y1={628} x2={700} y2={688} stroke={V10_COLORS.brass} strokeWidth={4} />
        <circle cx={markerX} cy={658} r={18} fill={isOrbit && p > 0.85 ? V10_COLORS.brass : V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={3.5} />
        <text x={160} y={732} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FF8585">
          −4.57 mHz
        </text>
        <text x={700} y={732} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
          10.23 MHz
        </text>
      </svg>
    );
  }

  const markerX = 240 + freqShift * 740;
  return (
    <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
      {/* Top Frequency Counter Readout */}
      <rect x={54} y={38} width={1132} height={200} rx={10} fill="rgba(10,31,58,0.92)" stroke={isOrbit ? V10_COLORS.brass : V10_COLORS.crimson} strokeWidth={2.8} />
      <text x={94} y={82} fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={isOrbit ? "#38BDF8" : "#FFFFFF"}>
        {isOrbit ? `IS-GPS-200 FLIGHT FREQUENCY · ALTITUDE ${altKm.toLocaleString()} KM` : "IS-GPS-200 CLEANROOM BENCH · 0 KM EARTH GRAVITY"}
      </text>
      <text x={94} y={168} fontFamily={V10_FONTS.condensed} fontSize={68} fontWeight={700} fill={isOrbit && p > 0.85 ? V10_COLORS.brass : "#FFFFFF"}>
        {isOrbit && p > 0.85 ? "10.23000000000 MHz" : "10.22999999543 MHz"}
      </text>
      <rect x={764} y={96} width={388} height={92} rx={6} fill={isOrbit && p > 0.85 ? "rgba(56,189,248,0.22)" : V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2} />
      <text x={958} y={136} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={30} fontWeight={700} fill="#FFFFFF">
        {isOrbit && p > 0.85 ? "STATUS: EARTH LOCKED" : "STATUS: BUILT SLOW"}
      </text>
      <text x={958} y={168} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={isOrbit && p > 0.85 ? V10_COLORS.brass : "#FFFFFF"}>
        {isOrbit && p > 0.85 ? "+38.6 μs GRAVITY LIFT APPLIED" : "−4.57 mHz (−4.46E-10 OFFSET)"}
      </text>

      {/* Bottom Frequency Detuning Track */}
      <rect x={54} y={270} width={1132} height={248} rx={10} fill="rgba(10,31,58,0.88)" stroke="rgba(248,250,253,0.32)" strokeWidth={2} />
      <text x={620} y={314} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
        PRE-DETUNING OFFSET VS GRAVITATIONAL BLUE-SHIFT RECOVERY
      </text>
      <line x1={180} y1={392} x2={1060} y2={392} stroke="#FFFFFF" strokeWidth={4} />
      <line x1={240} y1={356} x2={240} y2={428} stroke={V10_COLORS.crimson} strokeWidth={4} />
      <line x1={980} y1={356} x2={980} y2={428} stroke={V10_COLORS.brass} strokeWidth={4} />
      {isOrbit && (
        <ForceVector x1={262} y1={364} x2={Math.max(300, markerX - 24)} y2={364} label="+4.46E-10 GRAVITY LIFT" startFrame={8} labelPlacement="above" />
      )}
      <circle cx={markerX} cy={392} r={18} fill={isOrbit && p > 0.85 ? V10_COLORS.brass : V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={3.5} />
      <text x={240} y={468} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FF9898">
        BENCH: 10.22999999543 MHz
      </text>
      <text x={980} y={468} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
        ORBIT: 10.23000000000 MHz
      </text>
    </svg>
  );
};

/**
 * 4. OrbitalWobbleSagnacSim — 2 Modes:
 *   - "eccentricity": Slightly oval GPS orbit (e=0.02) producing a 12-hour ±45 ns (±14 m) sinusoidal relativistic wave
 *   - "sagnac_spin": Top-down Earth spinning eastward during 67–85 ms signal flight -> up to 133 ns (40 m) Sagnac offset!
 */
export const OrbitalWobbleSagnacSim: React.FC<{
  mode: "eccentricity" | "sagnac_spin";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [2, Math.max(24, durationInFrames - 6)], [0, 1], CLAMP);
  const vb = vertical ? "0 0 860 980" : "0 0 1240 560";

  if (mode === "eccentricity") {
    const theta = p * Math.PI * 2;
    const ox = 320 + Math.cos(theta) * 218;
    const oy = 278 + Math.sin(theta) * 148;
    // Build sine wave path for right panel
    const pts: string[] = [];
    for (let i = 0; i <= 48; i++) {
      const f = i / 48;
      const sx = 660 + f * 484;
      const sy = 276 - Math.sin(f * Math.PI * 2) * 102;
      pts.push(`${i === 0 ? "M" : "L"} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
    }
    const waveX = 660 + p * 484;
    const waveY = 276 - Math.sin(theta) * 102;

    return (
      <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
        {/* Left Oval Orbit Diagram */}
        <rect x={44} y={38} width={544} height={484} rx={10} fill="rgba(10,31,58,0.86)" stroke="rgba(248,250,253,0.34)" strokeWidth={2} />
        <text x={316} y={78} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
          OVAL ORBIT · ECCENTRICITY e ≤ 0.02
        </text>
        {/* Reference perfect circle dashed */}
        <circle cx={320} cy={278} r={180} fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth={1.8} strokeDasharray="8 6" />
        {/* Actual oval orbit */}
        <ellipse cx={320} cy={278} rx={218} ry={148} fill="none" stroke="#38BDF8" strokeWidth={3.2} />
        {/* Earth off-focus */}
        <circle cx={268} cy={278} r={54} fill="rgba(26,103,184,0.88)" stroke="#FFFFFF" strokeWidth={2.8} />
        <text x={268} y={284} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
          EARTH
        </text>
        <text x={118} y={468} fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#FF9898">
          PERIGEE: CLOSER → SLOWER CLOCK
        </text>
        <text x={368} y={118} fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.brass}>
          APOGEE: HIGHER → FASTER
        </text>
        {/* Orbiting satellite marker */}
        <circle cx={ox} cy={oy} r={12} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={3} />

        {/* Right Sinusoidal ±45 ns Timing Tide */}
        <rect x={616} y={38} width={580} height={484} rx={10} fill="rgba(10,31,58,0.90)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
        <text x={906} y={78} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#38BDF8">
          12-HOUR GRAVITY TIDE · SOLVED BY PHONE CHIP
        </text>
        <line x1={652} y1={276} x2={1156} y2={276} stroke="rgba(255,255,255,0.45)" strokeWidth={2} strokeDasharray="8 6" />
        <path d={pts.join(" ")} fill="none" stroke={V10_COLORS.brass} strokeWidth={4} />
        <circle cx={waveX} cy={waveY} r={11} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={3} />
        <DimensionLine x1={1142} y1={174} x2={1142} y2={378} label="" side="left" offset={18} startFrame={6} />
        <rect x={928} y={176} width={202} height={36} rx={5} fill="rgba(10,31,58,0.96)" stroke={V10_COLORS.brass} strokeWidth={1.8} />
        <text x={1029} y={200} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
          ±45 ns (±14 m)
        </text>
        <rect x={636} y={428} width={540} height={66} rx={6} fill="rgba(26,103,184,0.36)" stroke={V10_COLORS.brass} strokeWidth={2} />
        <text x={906} y={468} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={23} fontWeight={700} fill="#FFFFFF">
          Δt = F · e · √A · sin(E) RUNS LIVE IN SILICON
        </text>
      </svg>
    );
  }

  // mode === "sagnac_spin": Earth Rotation Sagnac Shift (67-85 ms -> up to 133 ns / 40 m)
  const rotDeg = p * 26;
  const rxStart = 390;
  const rxMovedX = 390 + p * 84;
  return (
    <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
      <rect x={44} y={38} width={664} height={484} rx={10} fill="rgba(10,31,58,0.88)" stroke="rgba(248,250,253,0.34)" strokeWidth={2} />
      <text x={376} y={78} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
        POLAR VIEW · EARTH SPINS UNDER FALLING RADIO WAVE
      </text>
      {/* Spinning Earth circle */}
      <g transform={`translate(376, 336) rotate(${rotDeg.toFixed(1)})`}>
        <circle r={134} fill="rgba(26,103,184,0.82)" stroke="#FFFFFF" strokeWidth={3} />
        {[-60, 0, 60].map((ang) => (
          <line key={ang} x1={0} y1={-134} x2={0} y2={134} stroke="rgba(255,255,255,0.22)" strokeWidth={1.6} transform={`rotate(${ang})`} />
        ))}
      </g>
      <text x={376} y={346} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
        465 M/S SPIN →
      </text>
      {/* Satellite at upper-left */}
      <rect x={120} y={102} width={114} height={40} rx={6} fill="rgba(10,31,58,0.95)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
      <text x={177} y={128} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
        GPS SAT
      </text>
      {/* Original receiver point vs rotated point */}
      <line x1={177} y1={144} x2={rxStart} y2={202} stroke="rgba(255,255,255,0.45)" strokeWidth={2.6} strokeDasharray="8 6" />
      <line x1={177} y1={144} x2={rxMovedX} y2={212} stroke="#38BDF8" strokeWidth={4} />
      <circle cx={rxStart} cy={202} r={8} fill="rgba(255,255,255,0.5)" />
      <circle cx={rxMovedX} cy={212} r={11} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2.6} />
      <ForceVector x1={386} y1={182} x2={516} y2={182} label="+40 M EASTWARD SHIFT" accent startFrame={8} labelPlacement="above" />

      {/* Right Sagnac Telemetry Panel */}
      <rect x={740} y={38} width={456} height={484} rx={10} fill="rgba(10,31,58,0.92)" stroke={V10_COLORS.brass} strokeWidth={2.6} />
      <text x={968} y={84} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
        SAGNAC ROTATION CORRECTION
      </text>
      <DrawOnPath d="M 776 106 L 1160 106" startFrame={4} durFrames={18} color={V10_COLORS.brass} />
      <text x={968} y={176} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={54} fontWeight={700} fill="#FFFFFF">
        67 – 85 ms FLIGHT
      </text>
      <text x={968} y={214} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#38BDF8">
        SIGNAL FALL TIME FROM 20,200 KM
      </text>
      <rect x={762} y={266} width={412} height={94} rx={6} fill={V10_COLORS.crimsonPillBg} />
      <text x={968} y={308} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={30} fontWeight={700} fill="#FFFFFF">
        UP TO 133 ns = 40 m ERROR
      </text>
      <text x={968} y={340} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#FFFFFF">
        IF EARTH ROTATION IS IGNORED
      </text>
      <text x={968} y={418} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
        RECEIVER TRANSFORMS INTO
      </text>
      <text x={968} y={460} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={27} fontWeight={700} fill="#FFFFFF">
        EARTH-CENTERED INERTIAL FRAME
      </text>
    </svg>
  );
};
