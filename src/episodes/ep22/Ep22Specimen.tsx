import React from "react";
import { DimensionLine, DrawOnPath, ForceVector, SpecimenStage, V10_COLORS, V10_FONTS } from "../../components/v10";

export const EP22_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "light_ruler", label: "LIGHT-SPEED RULER", metric: "30 CM / ns · 11.4 KM/D" },
  { id: "relativity_clash", label: "SPACETIME CLASH", metric: "+45.85 GR − 7.21 SR" },
  { id: "factory_detune", label: "FACTORY DETUNE", metric: "−4.57 MILLIHERTZ CUT" },
  { id: "full_stack", label: "FULL GPS STACK", metric: "4 SATS · OVAL · SAGNAC" },
];

/**
 * Recurring GPS Orbital Relativity Specimen Spine (1240x540 canonical viewBox).
 * Mounted across 4 chapters (Ch01, Ch03, Ch04, Ch06) with strictly increasing activeStageIndex [0,1,2,3].
 */
export const renderEp22SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const earthCx = 620;
  const earthCy = 760;
  const earthR = 360;
  const satX = 620;
  const satY = 128;

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Medium Earth Orbit dashed arc */}
      <path
        d="M 120 228 Q 620 42 1120 228"
        fill="none"
        stroke="rgba(248,250,253,0.34)"
        strokeWidth={2.2}
        strokeDasharray="10 8"
      />
      <text x={138} y={168} fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="rgba(248,250,253,0.85)">
        MEO ORBIT · 20,200 KM
      </text>

      {/* Curved Earth surface limb at bottom */}
      <defs>
        <clipPath id="ep22-earth-clip">
          <rect x={40} y={340} width={1160} height={190} />
        </clipPath>
      </defs>
      <g clipPath="url(#ep22-earth-clip)">
        <circle
          cx={earthCx}
          cy={earthCy}
          r={earthR}
          fill="rgba(10,31,58,0.82)"
          stroke={V10_COLORS.line}
          strokeWidth={3.2}
        />
        <circle
          cx={earthCx}
          cy={earthCy}
          r={earthR + 18}
          fill="none"
          stroke="rgba(56,189,248,0.35)"
          strokeWidth={2}
          strokeDasharray="6 6"
        />
      </g>

      {/* Ground receiver pin on Earth's surface (y=400 at x=620) */}
      <circle cx={earthCx} cy={400} r={9} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2.4} />
      <text x={earthCx} y={480} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
        SURFACE RECEIVER · 1.00 g GRAVITY WELL
      </text>

      {/* Central GPS Block III Satellite Schematic */}
      <g transform={`translate(${satX}, ${satY})`}>
        {/* Left & right solar wings */}
        <rect x={-196} y={-24} width={118} height={48} rx={3} fill="rgba(26,103,184,0.82)" stroke="#FFFFFF" strokeWidth={2.4} />
        <rect x={78} y={-24} width={118} height={48} rx={3} fill="rgba(26,103,184,0.82)" stroke="#FFFFFF" strokeWidth={2.4} />
        {[-156, -118, 118, 156].map((gx) => (
          <line key={gx} x1={gx} y1={-24} x2={gx} y2={24} stroke="rgba(255,255,255,0.45)" strokeWidth={1.4} />
        ))}
        <line x1={-78} y1={0} x2={-46} y2={0} stroke="#FFFFFF" strokeWidth={3} />
        <line x1={46} y1={0} x2={78} y2={0} stroke="#FFFFFF" strokeWidth={3} />
        {/* Gold Kapton spacecraft bus */}
        <rect x={-46} y={-34} width={92} height={68} rx={6} fill="rgba(245,200,75,0.28)" stroke={V10_COLORS.brass} strokeWidth={3} />
        {/* Helical antenna base facing Earth */}
        <polygon points="-24,34 24,34 14,50 -14,50" fill="rgba(10,31,58,0.9)" stroke="#FFFFFF" strokeWidth={2} />
        <text x={0} y={6} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
          Rb-87
        </text>
      </g>

      {/* Downlink timing pulse beam */}
      <DrawOnPath
        d={`M ${satX} ${satY + 54} L ${earthCx} 388`}
        startFrame={4}
        durFrames={24}
        weight="hero"
        color={stageIndex === 1 ? V10_COLORS.crimson : "#38BDF8"}
      />

      {/* Altitude Dimension Line strictly inside open central channel (x=556, label sits cleanly in x=446..540) */}
      <DimensionLine
        x1={556}
        y1={164}
        x2={556}
        y2={394}
        label="20,200 KM"
        side="left"
        offset={16}
        startFrame={8}
      />

      {/* Stage 0: Light-speed ruler & 11.4 km drift */}
      {stageIndex === 0 && (
        <g opacity={Math.min(1, progress * 1.8)}>
          <rect x={734} y={208} width={462} height={112} rx={8} fill="rgba(10,31,58,0.90)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
          <text x={965} y={244} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
            LIGHT TRAVEL RULER · c = 30 CM / ns
          </text>
          <text x={965} y={288} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={29} fontWeight={700} fill="#FFFFFF">
            38.6 μs = 11.4 KM / DAY DRIFT
          </text>
        </g>
      )}

      {/* Stage 1: Special Relativity vs General Relativity opposing vectors */}
      {stageIndex === 1 && (
        <g opacity={Math.min(1, progress * 1.8)}>
          <ForceVector
            x1={382}
            y1={256}
            x2={106}
            y2={256}
            label="SPEED −7.21 MICROSEC/D"
            accent
            startFrame={6}
            labelPlacement="above"
          />
          <ForceVector
            x1={790}
            y1={256}
            x2={1140}
            y2={256}
            label="GRAVITY +45.85 MICROSEC/D"
            startFrame={14}
            labelPlacement="above"
          />
          <rect x={766} y={294} width={424} height={64} rx={6} fill={V10_COLORS.crimsonPillBg} />
          <text x={978} y={334} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={25} fontWeight={700} fill="#FFFFFF">
            NET GAIN: +38.64 μs FAST DAILY
          </text>
        </g>
      )}

      {/* Stage 2: Factory Detuning (-4.57 mHz -> 10.23 MHz lock) */}
      {stageIndex === 2 && (
        <g opacity={Math.min(1, progress * 1.8)}>
          <rect x={72} y={222} width={316} height={106} rx={8} fill="rgba(10,31,58,0.90)" stroke={V10_COLORS.crimson} strokeWidth={2.4} />
          <text x={230} y={258} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#FFFFFF">
            CLEANROOM PRE-OFFSET
          </text>
          <text x={230} y={298} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={27} fontWeight={700} fill={V10_COLORS.brass}>
            10.22999999543 MHz
          </text>

          <rect x={766} y={222} width={420} height={106} rx={8} fill="rgba(10,31,58,0.90)" stroke={V10_COLORS.brass} strokeWidth={2.6} />
          <text x={976} y={258} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#38BDF8">
            AT 20,200 KM WEAK GRAVITY
          </text>
          <text x={976} y={298} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={27} fontWeight={700} fill="#FFFFFF">
            LOCKED: 10.23000000000 MHz
          </text>
        </g>
      )}

      {/* Stage 3: Complete 4-Layer Relativistic Stack */}
      {stageIndex === 3 && (
        <g opacity={Math.min(1, progress * 1.8)}>
          {[
            { x: 72, y: 220, t: "1. FACTORY DETUNE", s: "−4.57 mHz (−4.46E-10)" },
            { x: 72, y: 310, t: "2. 4-SAT BIAS SOLVE", s: "CURES QUARTZ DRIFT" },
            { x: 796, y: 220, t: "3. OVAL GRAVITY TIDE", s: "±45 ns (±14 m)" },
            { x: 796, y: 310, t: "4. EARTH SAGNAC SPIN", s: "UP TO 133 ns (40 m)" },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={b.y} width={324} height={70} rx={6} fill="rgba(10,31,58,0.90)" stroke={V10_COLORS.brass} strokeWidth={2} />
              <text x={b.x + 162} y={b.y + 28} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
                {b.t}
              </text>
              <text x={b.x + 162} y={b.y + 54} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={23} fontWeight={700} fill="#FFFFFF">
                {b.s}
              </text>
            </g>
          ))}
        </g>
      )}
    </svg>
  );
};
