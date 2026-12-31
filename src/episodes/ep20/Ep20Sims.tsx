import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { DimensionLine, DrawOnPath, ForceVector, V10_COLORS, V10_FONTS } from "../../components/v10";

const useAnimProgress = (endRatio = 0.72): { frame: number; progress: number; pulse: number; flow: number } => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [0, Math.max(14, Math.round(durationInFrames * endRatio))], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.16);
  const flow = (frame % 48) / 48;
  return { frame, progress, pulse, flow };
};

/**
 * 1. AerodynamicStagnationSim — Ram Compression Heating (-56°C -> 300-330°C) & Aluminum vs Titanium Yield.
 * Dual-mode: "ram_compression" | "aluminum_vs_titanium". Supports 16:9 and stacked 9:16 (`vertical`).
 */
export const AerodynamicStagnationSim: React.FC<{
  mode: "ram_compression" | "aluminum_vs_titanium";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const { frame, progress, pulse, flow } = useAnimProgress(0.68);
  const dashShift = -(frame * 2.2);

  if (mode === "ram_compression") {
    const noseTemp = Math.round(20 + progress * 310); // 20 -> 330°C
    const wingTemp = Math.round(15 + progress * 285); // 15 -> 300°C
    const machVal = (0.8 + progress * 2.4).toFixed(1);
    if (!vertical) {
      return (
        <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
          {/* Left ambient air molecules streaming into nose shockwave */}
          <rect x={36} y={40} width={280} height={492} rx={8} fill="rgba(10,45,96,0.52)" stroke="rgba(56,189,248,0.55)" strokeWidth={2} />
          <text x={176} y={84} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#38BDF8">
            25 KM STRATOSPHERE
          </text>
          <text x={176} y={128} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
            −56°C AIR
          </text>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const y = 175 + i * 56;
            const x = 64 + ((flow + i * 0.17) % 1) * 230;
            return (
              <g key={i}>
                <line x1={54} y1={y} x2={310} y2={y} stroke="rgba(56,189,248,0.34)" strokeWidth={2} strokeDasharray="10 8" strokeDashoffset={dashShift} />
                <circle cx={x} cy={y} r={7.5} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={1.6} />
              </g>
            );
          })}

          {/* Mach 3.2 Oblique Shock Envelope */}
          <path
            d="M 342 290 Q 430 110 1160 54 M 342 290 Q 430 470 1160 526"
            fill="rgba(245,200,75,0.12)"
            stroke={V10_COLORS.brass}
            strokeWidth={4}
            strokeDasharray="16 10"
            strokeDashoffset={dashShift}
          />

          {/* SR-71 Nose & Forward Wing Thermal Profile */}
          <polygon
            points="382,290 1140,148 1140,432"
            fill="rgba(15,62,126,0.88)"
            stroke={V10_COLORS.line}
            strokeWidth={3.2}
          />
          <polygon
            points="382,290 548,259 548,321"
            fill={V10_COLORS.crimsonPillBg}
            opacity={0.78 + pulse * 0.22}
          />
          <polygon points="548,259 1140,148 1140,196 548,284" fill="rgba(245,200,75,0.35)" />
          <polygon points="548,321 1140,432 1140,384 548,296" fill="rgba(245,200,75,0.35)" />

          {/* Dynamic synced thermal readout bar cleanly sized for condensed uppercase */}
          <rect x={556} y={244} width={564} height={92} rx={6} fill="rgba(10,31,58,0.95)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
          <text x={838} y={279} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
            MACH {machVal} STAGNATION HEATING
          </text>
          <text x={838} y={321} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill="#FFFFFF">
            WING +{wingTemp}°C · NOSE +{noseTemp}°C
          </text>

          <ForceVector x1={210} y1={290} x2={376} y2={290} label="RAM COMPRESSION" accent startFrame={8} />
          <rect x={596} y={462} width={544} height={56} rx={6} fill={V10_COLORS.crimsonPillBg} />
          <text x={868} y={500} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={30} fontWeight={700} fill="#FFFFFF">
            MOLECULES PILE UP · 3,529 KM/H
          </text>
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 900 840" style={{ width: "100%", height: "100%" }}>
        {/* Stratosphere ambient band */}
        <rect x={44} y={34} width={812} height={100} rx={8} fill="rgba(10,45,96,0.72)" stroke={V10_COLORS.line} strokeWidth={2.2} />
        <text x={82} y={76} fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill="#38BDF8">
          25 KM STRATOSPHERE · AMBIENT AIR
        </text>
        <text x={82} y={114} fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill="#FFFFFF">
          −56°C FREEZING OUTSIDE
        </text>
        <text x={822} y={100} textAnchor="end" fontFamily={V10_FONTS.condensed} fontSize={46} fontWeight={700} fill={V10_COLORS.brass}>
          MACH {machVal}
        </text>

        {/* Animated supersonic shock cone & nose wedge */}
        <g transform="translate(0, -16)">
          <path
            d="M 210 385 Q 285 215 805 180 M 210 385 Q 285 555 805 590"
            fill="none"
            stroke={V10_COLORS.brass}
            strokeWidth={4.5}
            strokeDasharray="16 10"
            strokeDashoffset={dashShift}
          />
          <polygon points="245,385 815,255 815,515" fill="rgba(217,30,54,0.28)" stroke="#FFFFFF" strokeWidth={3.5} />
          <polygon points="245,385 385,353 385,417" fill={V10_COLORS.crimsonPillBg} opacity={0.75 + pulse * 0.25} />
          {[0, 1, 2, 3, 4].map((row) => {
            const y = 245 + row * 70;
            const x = 54 + ((flow + row * 0.19) % 1) * 145;
            return <circle key={row} cx={x} cy={y} r={7} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={1.5} />;
          })}
          <ForceVector x1={52} y1={385} x2={198} y2={385} label="RAM AIR" startFrame={6} />
        </g>

        {/* Crisp bordered readout pill cleanly separated below the wedge */}
        <rect x={84} y={584} width={732} height={116} rx={10} fill="rgba(10,31,58,0.95)" stroke={V10_COLORS.brass} strokeWidth={2.6} />
        <text x={450} y={634} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill="#FFFFFF">
          WING +{wingTemp}°C · NOSE TIP +{noseTemp}°C
        </text>
        <text x={450} y={678} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700} fill={V10_COLORS.brass}>
          MACH 3.2 TARGET: ~300°C SKIN · &gt;330°C LEADING EDGE
        </text>

        {/* Bottom crimson stagnation pill */}
        <rect x={68} y={732} width={764} height={66} rx={8} fill={V10_COLORS.crimsonPillBg} />
        <text x={450} y={776} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill="#FFFFFF">
          COMPRESSED AIR TURNS INTO A 330°C OVEN
        </text>
      </svg>
    );
  }

  // mode === "aluminum_vs_titanium"
  const barW = (pct: number) => Math.round(pct * progress);
  if (vertical) {
    return (
      <svg viewBox="0 0 900 840" style={{ width: "100%", height: "100%" }}>
        <text x={450} y={58} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill={V10_COLORS.brass}>
          STRUCTURAL STRENGTH RETENTION AT 315°C
        </text>

        {/* Card 1: 7075 Aluminum Collapse */}
        <rect x={54} y={95} width={792} height={290} rx={8} fill="rgba(10,45,96,0.72)" stroke="#FFFFFF" strokeWidth={2.4} />
        <text x={90} y={148} fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
          7075 AEROSPACE ALUMINUM
        </text>
        <rect x={90} y={176} width={716} height={56} rx={6} fill="rgba(248,250,253,0.14)" />
        <rect x={90} y={176} width={Math.max(40, barW(115))} height={56} rx={6} fill={V10_COLORS.crimsonPillBg} />
        <text x={228} y={214} fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill="#FFFFFF">
          ~14% STRENGTH LEFT · SAGS PAST 200°C
        </text>
        <rect x={90} y={266} width={420} height={54} rx={6} fill={V10_COLORS.crimsonPillBg} />
        <text x={300} y={302} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill="#FFFFFF">
          FAILS FAR BELOW MACH 3
        </text>

        {/* Card 2: Titanium Alloy */}
        <rect x={54} y={435} width={792} height={330} rx={8} fill="rgba(10,45,96,0.72)" stroke={V10_COLORS.brass} strokeWidth={2.8} />
        <text x={90} y={490} fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.brass}>
          TITANIUM ALLOY (85%+ OF AIRFRAME)
        </text>
        <rect x={90} y={520} width={716} height={56} rx={6} fill="rgba(248,250,253,0.14)" />
        <rect x={90} y={520} width={barW(610)} height={56} rx={6} fill={V10_COLORS.brass} />
        <text x={112} y={558} fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill="#0A1F3A">
          ~85% STRENGTH INTACT AT 330°C
        </text>
        <text x={90} y={634} fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
          • CADMIUM TOOLS BANNED (CRACKS HOT TI)
        </text>
        <text x={90} y={676} fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#38BDF8">
          • SOVIET ORE SOURCED VIA SHELL COMPANIES
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      {/* Coordinate grid & axes */}
      <line x1={130} y1={465} x2={1140} y2={465} stroke={V10_COLORS.line} strokeWidth={3} />
      <line x1={130} y1={72} x2={130} y2={465} stroke={V10_COLORS.line} strokeWidth={3} />

      {[100, 200, 300, 400].map((deg, idx) => {
        const x = 130 + ((idx + 1) / 4.4) * 980;
        return (
          <g key={deg}>
            <line x1={x} y1={80} x2={x} y2={465} stroke="rgba(248,250,253,0.16)" strokeWidth={1.5} strokeDasharray="6 6" />
            <text x={x} y={502} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.line}>
              {deg}°C
            </text>
          </g>
        );
      })}
      <text x={94} y={102} textAnchor="end" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.lineMuted}>100%</text>
      <text x={94} y={272} textAnchor="end" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.lineMuted}>50%</text>
      <text x={94} y={465} textAnchor="end" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.lineMuted}>0%</text>

      {/* Mach 3.2 Cruise Vertical Band (300-330°C) */}
      <rect x={798} y={76} width={78} height={389} fill="rgba(245,200,75,0.18)" stroke={V10_COLORS.brass} strokeWidth={2} strokeDasharray="8 6" />
      <text x={837} y={58} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
        MACH 3.2 CRUISE (300–330°C)
      </text>

      {/* Titanium Alloy Curve (stays strong past 330°C) */}
      <DrawOnPath
        d="M 130 104 C 360 114, 620 132, 840 162 C 960 182, 1040 212, 1110 245"
        startFrame={4}
        durFrames={34}
        weight="hero"
        color={V10_COLORS.brass}
      />
      <rect x={842} y={114} width={346} height={48} rx={6} fill="rgba(10,31,58,0.94)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
      <text x={1015} y={147} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={26} fontWeight={700} fill={V10_COLORS.brass}>
        TITANIUM · ~85% INTACT
      </text>

      {/* 7075 Aluminum Curve (collapses past 200°C) */}
      <DrawOnPath
        d="M 130 108 C 280 124, 420 156, 575 292 C 655 375, 725 432, 830 452"
        startFrame={10}
        durFrames={34}
        weight="hero"
        color="#FF5C5C"
      />
      <circle cx={575} cy={292} r={9 + pulse * 4} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2.5} />
      <rect x={198} y={328} width={504} height={56} rx={6} fill={V10_COLORS.crimsonPillBg} />
      <text x={450} y={365} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={28} fontWeight={700} fill="#FFFFFF">
        7075 ALUMINUM SAGS PAST 200°C
      </text>

      <text x={635} y={554} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700} fill="#FFFFFF">
        SKIN TEMPERATURE (°C) — 85%+ TITANIUM AIRFRAME REQUIRED FOR SUSTAINED MACH 3.2
      </text>
    </svg>
  );
};

/**
 * 2. ThermalExpansionSealSim — Curated Signature Simulator (`curated_slate.json`).
 * Dual-mode: "flat_buckle" (naive tight flat panels shear rivets) | "corrugated_seal" (accordion wing + slip seam closes at 300°C).
 */
export const ThermalExpansionSealSim: React.FC<{
  mode: "flat_buckle" | "corrugated_seal";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const { progress, pulse } = useAnimProgress(0.74);

  if (mode === "flat_buckle") {
    const bowH = Math.round(62 * progress);
    const rivetPop = Math.round(28 * Math.max(0, (progress - 0.45) / 0.55));
    if (vertical) {
      return (
        <svg viewBox="0 0 900 840" style={{ width: "100%", height: "100%" }}>
          {/* Locked rigid wing spars */}
          <rect x={80} y={480} width={740} height={86} fill="rgba(10,45,96,0.85)" stroke={V10_COLORS.line} strokeWidth={3} />
          <text x={450} y={534} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill={V10_COLORS.lineMuted}>
            RIGID INTERNAL TITANIUM WING SPAR
          </text>

          {/* Flat sheet buckling sharply upward under +10cm thermal growth */}
          <path
            d={`M 90 470 Q 450 ${470 - bowH * 2.6} 810 470`}
            fill="rgba(217,30,54,0.30)"
            stroke="#FFFFFF"
            strokeWidth={7}
          />

          {/* Popping sheared rivets */}
          {[220, 340, 450, 560, 680].map((rx, idx) => (
            <circle
              key={rx}
              cx={rx}
              cy={452 - rivetPop * (idx === 2 ? 2.4 : 1.5)}
              r={8}
              fill={V10_COLORS.crimsonPillBg}
              stroke="#FFFFFF"
              strokeWidth={2}
            />
          ))}

          <ForceVector x1={92} y1={264} x2={285} y2={264} label="THERMAL PUSH" accent startFrame={8} />
          <ForceVector x1={808} y1={264} x2={615} y2={264} label="LOCKED EDGE" accent startFrame={8} />

          {/* Header stat */}
          <rect x={68} y={64} width={764} height={116} rx={8} fill="rgba(10,31,58,0.94)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
          <text x={450} y={110} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.brass}>
            32.7 M AIRFRAME · 20°C -&gt; 300°C
          </text>
          <text x={450} y={158} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill="#FFFFFF">
            +10 CM EXPANSION WITH NOWHERE TO GO
          </text>

          <rect x={80} y={654} width={740} height={74} rx={8} fill={V10_COLORS.crimsonPillBg} />
          <text x={450} y={704} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
            FLAT PANELS BUCKLE &amp; SHEAR RIVETS
          </text>
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
        {/* Left rigid end stop & Right rigid end stop */}
        <rect x={86} y={240} width={54} height={180} fill="rgba(10,45,96,0.9)" stroke={V10_COLORS.line} strokeWidth={3} />
        <rect x={1100} y={240} width={54} height={180} fill="rgba(10,45,96,0.9)" stroke={V10_COLORS.line} strokeWidth={3} />

        {/* Wing spar beam */}
        <rect x={140} y={365} width={960} height={55} fill="rgba(10,45,96,0.82)" stroke={V10_COLORS.line} strokeWidth={2.5} />
        <text x={620} y={400} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700} fill={V10_COLORS.lineMuted}>
          RIGID TITANIUM SPAR · BOLTED FLAT SHEET
        </text>

        {/* Buckling flat titanium plate */}
        <path
          d={`M 140 356 Q 620 ${356 - bowH * 3.1} 1100 356`}
          fill="rgba(217,30,54,0.28)"
          stroke="#FFFFFF"
          strokeWidth={6}
        />
        {/* Popped rivets */}
        {[310, 465, 620, 775, 930].map((rx, idx) => (
          <g key={rx} transform={`translate(0, ${-rivetPop * (idx === 2 ? 2.6 : 1.4)})`}>
            <circle cx={rx} cy={340} r={8} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2} />
          </g>
        ))}

        <ForceVector x1={155} y1={186} x2={385} y2={186} label="THERMAL EXPANSION" accent startFrame={6} />
        <ForceVector x1={1085} y1={186} x2={855} y2={186} label="LOCKED FASTENERS" accent startFrame={6} />

        <DimensionLine x1={140} y1={452} x2={1100} y2={452} label="32.7 M AIRFRAME GROWS +10 CM AT 300°C" offset={22} side="below" startFrame={10} fontSize={18} />

        <rect x={320} y={36} width={600} height={58} rx={6} fill={V10_COLORS.crimsonPillBg} />
        <text x={620} y={76} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill="#FFFFFF">
          NAIVE TIGHT SKIN · RIVET SHEAR
        </text>
      </svg>
    );
  }

  // mode === "corrugated_seal"
  const curTemp = Math.round(20 + progress * 280); // 20 -> 300°C
  const gapPx = Math.max(2, Math.round(44 * (1 - progress)));
  const sealed = progress >= 0.85;
  const waveAmp = 24 + progress * 14;

  const makeWave = (xStart: number, xEnd: number, yBase: number, cycles: number): string => {
    const pts: string[] = [];
    const n = 48;
    for (let i = 0; i <= n; i++) {
      const f = i / n;
      const x = xStart + f * (xEnd - xStart);
      const y = yBase - Math.sin(f * Math.PI * 2 * cycles) * waveAmp;
      pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  if (vertical) {
    const leftEnd = 450 - gapPx / 2;
    const rightStart = 450 + gapPx / 2;
    return (
      <svg viewBox="0 0 900 840" style={{ width: "100%", height: "100%" }}>
        {/* Live temperature strip */}
        <rect x={54} y={38} width={792} height={96} rx={8} fill="rgba(10,31,58,0.9)" stroke={sealed ? "#22C55E" : V10_COLORS.brass} strokeWidth={2.5} />
        <text x={90} y={82} fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.brass}>
          WING SKIN TEMPERATURE
        </text>
        <text x={90} y={118} fontFamily={V10_FONTS.condensed} fontSize={38} fontWeight={700} fill="#FFFFFF">
          {curTemp}°C · {sealed ? "MACH 3 SEAL LOCKED" : "COLD RUNWAY GAP OPEN"}
        </text>

        {/* Wet-wing JP-7 fuel chamber */}
        <rect x={68} y={365} width={764} height={225} rx={6} fill="rgba(56,189,248,0.28)" stroke={V10_COLORS.line} strokeWidth={2.4} />
        <text x={450} y={485} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill="#FFFFFF">
          WET-WING JP-7 FUEL TANK
        </text>

        {/* Left & Right corrugated accordion titanium panels sliding shut */}
        <path d={makeWave(68, leftEnd, 330, 4)} fill="none" stroke={V10_COLORS.brass} strokeWidth={8} strokeLinecap="round" />
        <path d={makeWave(rightStart, 832, 330, 4)} fill="none" stroke={V10_COLORS.brass} strokeWidth={8} strokeLinecap="round" />

        {/* Fluorosilicone slip-joint cradle */}
        <rect x={410} y={356} width={80} height={28} rx={4} fill={sealed ? "#22C55E" : V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2} />

        {/* Drip droplets only when cold */}
        {!sealed && (
          <g opacity={1 - progress * 0.9}>
            <circle cx={450} cy={622 + pulse * 26} r={9} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} />
            <circle cx={450} cy={664 + pulse * 18} r={7} fill="#38BDF8" />
            <rect x={315} y={705} width={270} height={38} rx={4} fill="rgba(248,250,253,0.18)" stroke={V10_COLORS.line} strokeWidth={2.5} />
            <text x={450} y={730} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
              RUNWAY DRIP PAN
            </text>
          </g>
        )}

        {sealed && (
          <g>
            <rect x={120} y={665} width={660} height={70} rx={8} fill="#15803D" stroke="#FFFFFF" strokeWidth={2.4} />
            <text x={450} y={712} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
              300°C THERMAL SEAL · ZERO LEAK
            </text>
          </g>
        )}

        <ForceVector x1={120} y1={220} x2={345} y2={220} label="EXPANDS RIGHT" startFrame={6} />
        <ForceVector x1={780} y1={220} x2={555} y2={220} label="EXPANDS LEFT" startFrame={6} />
      </svg>
    );
  }

  const leftEnd = 620 - gapPx / 2;
  const rightStart = 620 + gapPx / 2;
  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      {/* Top temperature telemetry header */}
      <rect x={72} y={24} width={1096} height={64} rx={6} fill="rgba(10,31,58,0.88)" stroke={sealed ? "#22C55E" : V10_COLORS.brass} strokeWidth={2.2} />
      <text x={102} y={66} fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill={V10_COLORS.brass}>
        SKIN TEMP: {curTemp}°C
      </text>
      <text x={1138} y={66} textAnchor="end" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill={sealed ? "#4ADE80" : "#FFFFFF"}>
        {sealed ? "MACH 3 · SLIP SEAM LOCKED TIGHT" : "COLD TARMAC · EXPANSION GAP OPEN"}
      </text>

      {/* Wet-wing integral JP-7 bay */}
      <rect x={92} y={280} width={1056} height={156} rx={6} fill="rgba(56,189,248,0.24)" stroke={V10_COLORS.line} strokeWidth={2.4} />
      <text x={620} y={370} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill="#FFFFFF">
        INTEGRAL WET-WING JP-7 TANK (NO RUBBER BLADDERS)
      </text>

      {/* Corrugated accordion titanium left & right wing skins */}
      <path d={makeWave(92, leftEnd, 248, 5)} fill="none" stroke={V10_COLORS.brass} strokeWidth={8} strokeLinecap="round" />
      <path d={makeWave(rightStart, 1148, 248, 5)} fill="none" stroke={V10_COLORS.brass} strokeWidth={8} strokeLinecap="round" />

      {/* Fluorosilicone slip-joint seal strip */}
      <rect x={582} y={272} width={76} height={24} rx={4} fill={sealed ? "#22C55E" : V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2} />

      {/* Force arrows sliding panels together */}
      <ForceVector x1={165} y1={164} x2={470} y2={164} label="ACCORDION FLEXES VERTICALLY" startFrame={6} />
      <ForceVector x1={1075} y1={164} x2={770} y2={164} label="PANEL SLIDES SHUT AT 300°C" startFrame={10} />

      {/* Bottom leak drip vs sealed status */}
      {!sealed ? (
        <g opacity={Math.max(0.2, 1 - progress * 0.85)}>
          <circle cx={620} cy={462 + pulse * 18} r={8} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} />
          <rect x={370} y={502} width={500} height={48} rx={6} fill={V10_COLORS.crimsonPillBg} />
          <text x={620} y={536} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={28} fontWeight={700} fill="#FFFFFF">
            COLD SEEP -&gt; RUNWAY DRIP PAN
          </text>
        </g>
      ) : (
        <g>
          <rect x={320} y={486} width={600} height={58} rx={6} fill="#15803D" stroke="#FFFFFF" strokeWidth={2.4} />
          <text x={620} y={526} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill="#FFFFFF">
            300°C THERMAL SEAL · ZERO BUCKLE
          </text>
        </g>
      )}
    </svg>
  );
};

/**
 * 3. Jp7HeatSinkTebSim — JP-7 60°C Flash Point / Match Extinguish & 700 kW Heat-Sink Loop + 16 Green TEB Shots.
 */
export const Jp7HeatSinkTebSim: React.FC<{
  mode: "match_flashpoint" | "heatsink_teb";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const { frame, progress, pulse, flow } = useAnimProgress(0.72);
  const dashShift = -(frame * 2.0);

  if (mode === "match_flashpoint") {
    const jetaBar = Math.round(280 * progress);
    const jp7Bar = Math.round(44 * progress);
    if (vertical) {
      return (
        <svg viewBox="0 0 900 840" style={{ width: "100%", height: "100%" }}>
          {/* Panel 1: Standard Jet Fuel */}
          <rect x={54} y={44} width={792} height={310} rx={8} fill="rgba(10,45,96,0.72)" stroke="#FFFFFF" strokeWidth={2.4} />
          <text x={90} y={96} fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill="#FFFFFF">
            STANDARD JET-A / JP-4 FUEL
          </text>
          <rect x={90} y={124} width={712} height={46} rx={5} fill="rgba(248,250,253,0.14)" />
          <rect x={90} y={124} width={Math.round(620 * progress)} height={46} rx={5} fill={V10_COLORS.crimsonPillBg} />
          <text x={112} y={156} fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill="#FFFFFF">
            HIGH VOLATILE VAPOR · IGNITES READILY
          </text>
          <rect x={90} y={208} width={520} height={54} rx={6} fill={V10_COLORS.crimsonPillBg} />
          <text x={350} y={244} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill="#FFFFFF">
            BOILS AT 300°C · CAPPED AT MACH 1.5
          </text>
          <text x={90} y={316} fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700} fill={V10_COLORS.lineMuted}>
            EMERGENCY USE ONLY IN SR-71 FLIGHT MANUAL
          </text>

          {/* Panel 2: Custom JP-7 */}
          <rect x={54} y={396} width={792} height={385} rx={8} fill="rgba(10,45,96,0.78)" stroke={V10_COLORS.brass} strokeWidth={2.8} />
          <text x={90} y={450} fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.brass}>
            CUSTOM JP-7 (MIL-T-38219)
          </text>
          <rect x={90} y={478} width={712} height={46} rx={5} fill="rgba(248,250,253,0.14)" />
          <rect x={90} y={478} width={Math.max(40, Math.round(92 * progress))} height={46} rx={5} fill="#38BDF8" />
          <text x={202} y={510} fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill="#38BDF8">
            NEAR-ZERO VAPOR PRESSURE
          </text>
          <text x={90} y={564} fontFamily={V10_FONTS.condensed} fontSize={38} fontWeight={700} fill="#FFFFFF">
            60°C FLASH POINT · MATCH DIES
          </text>
          <text x={90} y={624} fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#4ADE80">
            • PYROPHORIC TEB GREEN FLAME IGNITION
          </text>
          <text x={90} y={668} fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill={V10_COLORS.brass}>
            • STRICTLY 16 SHOTS PER ENGINE / FLIGHT
          </text>
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
        {/* Left: Standard Jet Fuel volatility beaker */}
        <rect x={60} y={72} width={508} height={438} rx={8} fill="rgba(10,45,96,0.68)" stroke="#FFFFFF" strokeWidth={2.4} />
        <text x={314} y={120} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill="#FFFFFF">
          STANDARD AIRLINE KEROSENE
        </text>
        {/* Volatile vapor bars */}
        <rect x={102} y={420 - jetaBar} width={104} height={jetaBar} rx={4} fill={V10_COLORS.crimsonPillBg} />
        <text x={154} y={456} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">VAPOR</text>
        <rect x={228} y={194} width={316} height={56} rx={6} fill={V10_COLORS.crimsonPillBg} />
        <text x={386} y={230} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={24} fontWeight={700} fill="#FFFFFF">
          FLASH ~38°C · EXPLOSIVE
        </text>
        <text x={386} y={302} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.line}>
          BOILS IN 300°C WINGS
        </text>
        <text x={386} y={342} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
          EMERGENCY CAP: MACH 1.5
        </text>

        {/* Right: Custom JP-7 Stability */}
        <rect x={672} y={72} width={508} height={438} rx={8} fill="rgba(10,45,96,0.78)" stroke={V10_COLORS.brass} strokeWidth={2.8} />
        <text x={926} y={120} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill={V10_COLORS.brass}>
          CUSTOM JP-7 (SR-71 BLEND)
        </text>
        <rect x={718} y={420 - jp7Bar} width={104} height={jp7Bar} rx={4} fill="#38BDF8" />
        <text x={770} y={456} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#38BDF8">LOW VAPOR</text>
        <rect x={852} y={194} width={300} height={56} rx={6} fill="#15803D" stroke="#FFFFFF" strokeWidth={2} />
        <text x={1002} y={230} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={26} fontWeight={700} fill="#FFFFFF">
          60°C FLASH POINT
        </text>
        <text x={1002} y={302} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
          LIT MATCH DIES IN PUDDLE
        </text>
        <text x={1002} y={342} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#38BDF8">
          NITROGEN-INERTED TANKS
        </text>
      </svg>
    );
  }

  // mode === "heatsink_teb"
  const nodes = [
    { x: 140, y: 270, title: "COLD JP-7", sub: "TANK BAY ~20°C", col: "#38BDF8", subCol: "#38BDF8" },
    { x: 430, y: 155, title: "COCKPIT AC", sub: "COOLS CREW", col: V10_COLORS.brass, subCol: V10_COLORS.brass },
    { x: 430, y: 385, title: "AVIONICS + OIL", sub: "HYDRAULICS", col: V10_COLORS.brass, subCol: V10_COLORS.brass },
    { x: 760, y: 270, title: "700 KW SINK", sub: "PREHEATED 300°C", col: V10_COLORS.crimsonPillBg, subCol: V10_COLORS.brass },
    { x: 1065, y: 270, title: "TEB IGNITER", sub: "16 GREEN SHOTS", col: "#22C55E", subCol: "#4ADE80" },
  ];

  if (vertical) {
    return (
      <svg viewBox="0 0 900 840" style={{ width: "100%", height: "100%" }}>
        {/* Left side vertical manifold rail so animated flow droplet NEVER collides with text */}
        <DrawOnPath d="M 52 130 L 52 670" startFrame={4} durFrames={32} weight="hero" color={V10_COLORS.brass} />
        <line x1={52} y1={130} x2={52} y2={670} stroke="#FFFFFF" strokeWidth={2.5} strokeDasharray="12 10" strokeDashoffset={dashShift} />

        {[
          { y: 65, title: "1. COLD JP-7 WET-WING TANKS", sub: "INERT NITROGEN BLANKET · ~20°C", border: "#38BDF8", subCol: "#38BDF8" },
          { y: 245, title: "2. COCKPIT AC & AVIONICS EXCHANGERS", sub: "ABSORBS 700 KW OF WASTE HEAT", border: V10_COLORS.brass, subCol: V10_COLORS.brass },
          { y: 425, title: "3. PREHEATED TO ~300°C AT NOZZLES", sub: "FUEL ACTS AS ENTIRE JET'S RADIATOR", border: V10_COLORS.crimsonPillBg, subCol: "#F5C84B" },
          { y: 605, title: "4. TRIETHYLBORANE (TEB) IGNITION", sub: "600 ML · 16 PYROPHORIC GREEN SHOTS", border: "#22C55E", subCol: "#4ADE80" },
        ].map((st, idx) => (
          <g key={idx}>
            <line x1={52} y1={st.y + 66} x2={106} y2={st.y + 66} stroke={st.border} strokeWidth={4} />
            <rect x={106} y={st.y} width={742} height={132} rx={8} fill="rgba(10,31,58,0.94)" stroke={st.border} strokeWidth={3} />
            <text x={136} y={st.y + 56} fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill="#FFFFFF">
              {st.title}
            </text>
            <text x={136} y={st.y + 98} fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={st.subCol}>
              {st.sub}
            </text>
          </g>
        ))}

        {/* Moving flow droplet traveling cleanly along left manifold rail */}
        <circle cx={52} cy={130 + flow * 540} r={12} fill="#4ADE80" stroke="#FFFFFF" strokeWidth={2.5} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      {/* Animated cooling loop pipes */}
      <DrawOnPath d="M 225 270 L 330 155 L 555 155 L 665 270" startFrame={4} durFrames={28} weight="hero" color="#38BDF8" />
      <DrawOnPath d="M 225 270 L 330 385 L 555 385 L 665 270" startFrame={6} durFrames={28} weight="hero" color="#38BDF8" />
      <DrawOnPath d="M 865 270 L 965 270" startFrame={14} durFrames={20} weight="hero" color="#22C55E" />
      <line x1={225} y1={270} x2={965} y2={270} stroke="rgba(248,250,253,0.28)" strokeWidth={2} strokeDasharray="12 10" strokeDashoffset={dashShift} />

      {/* Traveling flow beads */}
      <circle cx={225 + flow * 740} cy={270} r={9} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} />

      {nodes.map((nd, idx) => (
        <g key={idx}>
          <rect
            x={nd.x - 106}
            y={nd.y - 52}
            width={212}
            height={104}
            rx={8}
            fill="rgba(10,31,58,0.95)"
            stroke={nd.col}
            strokeWidth={3}
          />
          <text x={nd.x} y={nd.y - 4} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill="#FFFFFF">
            {nd.title}
          </text>
          <text x={nd.x} y={nd.y + 30} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={nd.subCol}>
            {nd.sub}
          </text>
        </g>
      ))}

      {/* Vivid Green TEB Flame Burst Indicator cleanly separated above TEB box */}
      <circle cx={1065} cy={104} r={22 + pulse * 8} fill="rgba(34,197,94,0.34)" stroke="#4ADE80" strokeWidth={3} />
      <text x={1065} y={110} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
        TEB
      </text>
      <text x={1065} y={156} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#4ADE80">
        600 ML · 16 SHOTS
      </text>
      <line x1={1065} y1={168} x2={1065} y2={212} stroke="#4ADE80" strokeWidth={3} strokeDasharray="6 5" />

      {/* Bottom Summary Strip widened cleanly so text has generous side padding */}
      <rect x={120} y={492} width={1000} height={58} rx={8} fill="#0A1F3A" stroke={V10_COLORS.brass} strokeWidth={2.5} />
      <text x={620} y={530} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={28} fontWeight={700} fill={V10_COLORS.brass}>
        NO SPARK PLUGS · PYROPHORIC GREEN FIRE IGNITES 300°C JP-7
      </text>
    </svg>
  );
};

/**
 * 4. MachShockConeInletSim — Translating 66 cm Inlet Spike + 54/29/17% Thrust Split & Violent Inlet Unstart.
 */
export const MachShockConeInletSim: React.FC<{
  mode: "spike_ramjet" | "inlet_unstart";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const { frame, progress, pulse, flow } = useAnimProgress(0.74);
  const dashShift = -(frame * 2.4);

  if (mode === "spike_ramjet") {
    const slidePx = Math.round(96 * progress);
    const slideCm = Math.round(66 * progress);
    if (vertical) {
      return (
        <svg viewBox="0 0 900 840" style={{ width: "100%", height: "100%" }}>
          {/* Nacelle side cutaway */}
          <rect x={225} y={130} width={600} height={240} rx={10} fill="rgba(10,45,96,0.78)" stroke={V10_COLORS.line} strokeWidth={3} />
          {/* Sliding pointed inlet spike */}
          <polygon
            points={`${95 + slidePx},250 ${280 + slidePx},184 ${280 + slidePx},316`}
            fill={V10_COLORS.brass}
            stroke="#FFFFFF"
            strokeWidth={2.5}
          />
          {/* Oblique shock locked on cowl lip */}
          <line x1={95 + slidePx} y1={250} x2={230} y2={130} stroke="#38BDF8" strokeWidth={4} strokeDasharray="10 6" strokeDashoffset={dashShift} />
          <line x1={95 + slidePx} y1={250} x2={230} y2={370} stroke="#38BDF8" strokeWidth={4} strokeDasharray="10 6" strokeDashoffset={dashShift} />
          {/* 6 Bypass bleed tubes */}
          <path d="M 380 185 Q 520 75 725 185" fill="none" stroke="#38BDF8" strokeWidth={6} strokeDasharray="14 8" strokeDashoffset={dashShift} />
          <text x={552} y={92} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700} fill="#38BDF8">
            6 BLEED TUBES (20% AIR -&gt; AFTERBURNER)
          </text>
          <text x={545} y={260} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
            SPIKE RETRACTED: {slideCm} CM
          </text>

          {/* 54 / 29 / 17 Thrust Breakdown Bars */}
          <text x={450} y={448} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill={V10_COLORS.brass}>
            MACH 3.2 THRUST SHARE (TURBORAMJET)
          </text>
          {[
            { y: 482, lbl: "INLET CONE", pct: 54, col: V10_COLORS.brass },
            { y: 582, lbl: "EJECTOR NOZZLE", pct: 29, col: "#38BDF8" },
            { y: 682, lbl: "TURBOJET CORE", pct: 17, col: V10_COLORS.crimsonPillBg },
          ].map((b) => (
            <g key={b.lbl}>
              <text x={72} y={b.y + 42} fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill="#FFFFFF">
                {b.lbl}
              </text>
              <rect x={315} y={b.y + 6} width={510} height={46} rx={5} fill="rgba(248,250,253,0.14)" />
              <rect x={315} y={b.y + 6} width={Math.round((b.pct / 60) * 510 * progress)} height={46} rx={5} fill={b.col} />
              <text x={335} y={b.y + 40} fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill={b.col === V10_COLORS.brass ? "#0A1F3A" : "#FFFFFF"}>
                {b.pct}%
              </text>
            </g>
          ))}
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
        {/* Top nacelle cross-section with sliding 66cm spike */}
        <rect x={285} y={88} width={865} height={240} rx={10} fill="rgba(10,45,96,0.78)" stroke={V10_COLORS.line} strokeWidth={3} />
        {/* Pointed titanium inlet spike retracting right */}
        <polygon
          points={`${110 + slidePx},208 ${355 + slidePx},136 ${355 + slidePx},280`}
          fill={V10_COLORS.brass}
          stroke="#FFFFFF"
          strokeWidth={2.5}
        />
        {/* Oblique shock anchored onto circular cowl lip */}
        <line x1={110 + slidePx} y1={208} x2={292} y2={88} stroke="#38BDF8" strokeWidth={4} strokeDasharray="12 6" strokeDashoffset={dashShift} />
        <line x1={110 + slidePx} y1={208} x2={292} y2={328} stroke="#38BDF8" strokeWidth={4} strokeDasharray="12 6" strokeDashoffset={dashShift} />
        {/* Normal shock trapped in throat */}
        <line x1={385} y1={94} x2={385} y2={322} stroke={V10_COLORS.crimsonPillBg} strokeWidth={6} opacity={0.75 + pulse * 0.25} />

        {/* Compressor block + Afterburner block */}
        <rect x={470} y={134} width={220} height={148} rx={4} fill="rgba(248,250,253,0.14)" stroke={V10_COLORS.line} strokeWidth={2.2} />
        <text x={580} y={200} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={28} fontWeight={700} fill="#FFFFFF">
          J58 CORE
        </text>
        <text x={580} y={234} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.lineMuted}>
          &lt; MACH 0.5 AIR
        </text>

        <rect x={732} y={120} width={394} height={176} rx={6} fill="rgba(217,30,54,0.28)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
        <text x={929} y={198} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={27} fontWeight={700} fill={V10_COLORS.brass}>
          CONTINUOUS AFTERBURNER
        </text>
        <text x={929} y={236} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
          RAMJET MODE · 40× PRESSURE
        </text>

        {/* 6 Bleed bypass duct arching over compressor core */}
        <path d="M 555 134 Q 705 26 885 120" fill="none" stroke="#38BDF8" strokeWidth={6} strokeDasharray="14 8" strokeDashoffset={dashShift} />
        <circle cx={555 + flow * 330} cy={128 - Math.sin(flow * Math.PI) * 62} r={8} fill="#FFFFFF" stroke="#38BDF8" strokeWidth={2} />
        <text x={720} y={46} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#38BDF8">
          6 BLEED-BYPASS TUBES · 20% STAGE-4 AIR
        </text>

        <DimensionLine x1={110} y1={352} x2={206} y2={352} label={`${slideCm} CM TRAVEL`} offset={22} side="below" startFrame={6} fontSize={16} />

        {/* Bottom 54 / 29 / 17 Thrust Split Bar */}
        <text x={88} y={456} fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
          MACH 3.2 THRUST SHARE:
        </text>
        <rect x={88} y={474} width={Math.round(572 * progress)} height={58} rx={4} fill={V10_COLORS.brass} />
        <rect x={88 + Math.round(572 * progress)} y={474} width={Math.round(308 * progress)} height={58} rx={4} fill="#38BDF8" />
        <rect x={88 + Math.round(880 * progress)} y={474} width={Math.round(180 * progress)} height={58} rx={4} fill={V10_COLORS.crimsonPillBg} />
        <text x={374} y={513} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill="#0A1F3A">
          INLET SPIKE · 54%
        </text>
        <text x={814} y={513} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={30} fontWeight={700} fill="#0A1F3A">
          NOZZLE · 29%
        </text>
        <text x={1058} y={513} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={28} fontWeight={700} fill="#FFFFFF">
          CORE 17%
        </text>
      </svg>
    );
  }

  // mode === "inlet_unstart"
  const expelX = Math.round(215 * progress);
  const yawDeg = (progress * 11.5).toFixed(1);
  return (
    <svg viewBox={vertical ? "0 0 900 840" : "0 0 1240 580"} style={{ width: "100%", height: "100%" }}>
      {vertical ? (
        <>
          <rect x={68} y={44} width={764} height={68} rx={8} fill={V10_COLORS.crimsonPillBg} />
          <text x={450} y={90} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
            INLET UNSTART · −75% THRUST ON 1 WING
          </text>
          <g transform={`translate(450, 420) rotate(${yawDeg}) translate(-450, -420)`}>
            <polygon points="450,180 650,590 450,530 250,590" fill="rgba(10,45,96,0.85)" stroke="#FFFFFF" strokeWidth={3.2} />
            <rect x={282} y={365} width={74} height={180} rx={8} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2.5} />
            <rect x={544} y={365} width={74} height={180} rx={8} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2.5} />
          </g>
          <ForceVector x1={315} y1={355} x2={315} y2={215} label="SHOCK EXPELLED" accent startFrame={6} />
          <ForceVector x1={580} y1={635} x2={580} y2={485} label="100% PUSH" startFrame={8} />
          <rect x={68} y={715} width={764} height={74} rx={8} fill="rgba(10,31,58,0.92)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
          <text x={450} y={762} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill={V10_COLORS.brass}>
            HELMETS SLAM 120°C GLASS · FIXED BY DAFICS
          </text>
        </>
      ) : (
        <>
          {/* Left: Nacelle shock blowback */}
          <rect x={265} y={118} width={410} height={170} rx={8} fill="rgba(10,45,96,0.82)" stroke="#FFFFFF" strokeWidth={3} />
          <polygon points="180,203 320,152 320,254" fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2} />
          {/* Expelled shockwave blasting left out the mouth */}
          <path
            d={`M ${345 - expelX} 122 Q ${300 - expelX} 203 ${345 - expelX} 284`}
            fill="none"
            stroke={V10_COLORS.crimsonPillBg}
            strokeWidth={9}
            opacity={0.78 + pulse * 0.22}
          />
          <ForceVector x1={400} y1={82} x2={165} y2={82} label="SHOCK BLASTS FORWARD" accent startFrame={6} />
          <rect x={140} y={326} width={560} height={58} rx={6} fill={V10_COLORS.crimsonPillBg} />
          <text x={420} y={365} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={28} fontWeight={700} fill="#FFFFFF">
            LEFT ENGINE: −75% THRUST INSTANTLY
          </text>

          {/* Right: Asymmetric violent yaw on SR-71 planform */}
          <g transform={`translate(970, 268) rotate(${-Number(yawDeg)}) translate(-970, -268)`}>
            <polygon
              points="970,84 1135,400 970,352 805,400"
              fill="rgba(10,45,96,0.86)"
              stroke="#FFFFFF"
              strokeWidth={3}
            />
            <rect x={838} y={244} width={54} height={134} rx={6} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2} />
            <rect x={1048} y={244} width={54} height={134} rx={6} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2} />
          </g>
          <ForceVector x1={1152} y1={460} x2={1088} y2={408} label="100% PUSH" startFrame={10} />
          <ForceVector x1={845} y1={116} x2={730} y2={156} label="VIOLENT YAW" accent startFrame={12} />

          {/* Bottom recovery strip */}
          <rect x={80} y={492} width={1080} height={58} rx={6} fill="rgba(10,31,58,0.94)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
          <text x={620} y={530} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={30} fontWeight={700} fill={V10_COLORS.brass}>
            HELMETS SLAM 120°C CANOPY GLASS · TAMED BY DIGITAL DAFICS COMPUTER
          </text>
        </>
      )}
    </svg>
  );
};
