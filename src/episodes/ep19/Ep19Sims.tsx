import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { DimensionLine, DrawOnPath, ForceVector, V10_COLORS, V10_FONTS } from "../../components/v10";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * Helper: High-contrast Signal Crimson pill badge (#D91E36 bg + #FFFFFF text)
 * so warning/failure annotations NEVER render low-contrast red text on cyanotype blue.
 */
const CrimsonPill: React.FC<{ x: number; y: number; w: number; h?: number; text: string; fontSize?: number }> = ({
  x,
  y,
  w,
  h = 34,
  text,
  fontSize = 15,
}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={4} fill={V10_COLORS.crimsonPillBg} />
    <text
      x={x + w / 2}
      y={y + h * 0.68}
      textAnchor="middle"
      fontFamily={V10_FONTS.mono}
      fontSize={fontSize}
      fontWeight={700}
      fill="#FFFFFF"
    >
      {text}
    </text>
  </g>
);

/**
 * SIM 1: ThermalDensityWallSim
 * mode="density_anomaly": Water density peak at 4°C (1,000 kg/m³) vs 0°C ice & 24°C summer water.
 * mode="thermocline_lid": Lake Bled 30.1m cross-section showing 24°C warm cap blocking alpine wind.
 */
export const ThermalDensityWallSim: React.FC<{
  mode: "density_anomaly" | "thermocline_lid";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const waveShift = Math.sin(frame * 0.16) * 14;

  if (mode === "density_anomaly") {
    const vb = vertical ? "0 0 820 820" : "0 0 1240 580";
    // Real freshwater density curve: (0°C: 999.84), (4°C: 1000.00 PEAK!), (12°C: 999.50), (24°C: 997.30)
    if (vertical) {
      return (
        <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
          {/* Upper Density Curve Plot */}
          <line x1={96} y1={370} x2={750} y2={370} stroke={V10_COLORS.line} strokeWidth={2.4} />
          <line x1={96} y1={85} x2={96} y2={370} stroke={V10_COLORS.line} strokeWidth={2.4} />
          <text x={425} y={62} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.brass}>
            PEAK WATER DENSITY AT 4°C
          </text>
          <DrawOnPath
            d="M 120 175 Q 230 112 265 112 Q 440 130 715 322"
            startFrame={4}
            durFrames={26}
            weight="hero"
            color={V10_COLORS.brass}
          />
          {/* Peak 4°C Marker */}
          <line x1={265} y1={112} x2={265} y2={370} stroke={V10_COLORS.brass} strokeWidth={2} strokeDasharray="7 5" />
          <circle cx={265} cy={112} r={10} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2.5} />
          <rect x={285} y={90} width={275} height={36} rx={4} fill="rgba(10,31,58,0.92)" stroke={V10_COLORS.brass} strokeWidth={2} />
          <text x={422} y={114} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
            4°C · 1,000 KG/M³ (HEAVIEST)
          </text>
          {/* 24°C Summer Surface Marker */}
          <circle cx={715} cy={322} r={9} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2.2} />
          <CrimsonPill x={465} y={248} w={278} text="24°C · 997 KG/M³ (FLOATS)" fontSize={14} />
          <text x={125} y={400} fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.lineMuted}>0°C ICE</text>
          <text x={265} y={400} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>4°C</text>
          <text x={715} y={400} textAnchor="end" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">24°C JULY</text>

          {/* Lower Molecular Packing Comparison (3 visual cells) */}
          {[
            { x: 64, title: "0°C ICE LATTICE", sub: "OPEN HEX RINGS", r: 10, pts: [[70, 560], [115, 535], [160, 560], [160, 610], [115, 635], [70, 610]] },
            { x: 304, title: "4°C TIGHT PACK", sub: "1,000 KG/M³ PEAK", r: 10, pts: [[375, 565], [405, 555], [435, 565], [390, 592], [420, 592], [405, 618]] },
            { x: 544, title: "24°C THERMAL", sub: "997 KG/M³ LIGHTER", r: 10, pts: [[595, 540], [670, 548], [625, 588], [692, 608], [600, 636], [656, 642]] },
          ].map((cell, ci) => (
            <g key={ci}>
              <rect x={cell.x} y={456} width={216} height={240} rx={6} fill="rgba(10,45,96,0.52)" stroke={ci === 1 ? V10_COLORS.brass : "rgba(248,250,253,0.45)"} strokeWidth={ci === 1 ? 2.6 : 1.6} />
              <text x={cell.x + 108} y={488} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={ci === 1 ? V10_COLORS.brass : "#FFFFFF"}>
                {cell.title}
              </text>
              {cell.pts.map(([mx, my], mi) => (
                <circle key={mi} cx={mx} cy={my} r={cell.r} fill={ci === 1 ? V10_COLORS.brass : "#38BDF8"} stroke="#FFFFFF" strokeWidth={2} />
              ))}
              <text x={cell.x + 108} y={680} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={13} fontWeight={700} fill={V10_COLORS.lineMuted}>
                {cell.sub}
              </text>
            </g>
          ))}
        </svg>
      );
    }

    return (
      <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
        {/* Left Plot: Freshwater Density vs Temperature (x=86..730) */}
        <line x1={96} y1={460} x2={720} y2={460} stroke={V10_COLORS.line} strokeWidth={2.5} />
        <line x1={96} y1={80} x2={96} y2={460} stroke={V10_COLORS.line} strokeWidth={2.5} />
        {[140, 240, 340, 420].map((gy) => (
          <line key={gy} x1={96} y1={gy} x2={720} y2={gy} stroke="rgba(248,250,253,0.16)" strokeWidth={1.2} strokeDasharray="6 6" />
        ))}
        <text x={112} y={70} fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
          DENSITY (KG / M³)
        </text>
        <DrawOnPath
          d="M 118 220 Q 225 124 272 124 Q 450 144 695 392"
          startFrame={4}
          durFrames={28}
          weight="hero"
          color={V10_COLORS.brass}
        />
        <line x1={272} y1={124} x2={272} y2={460} stroke={V10_COLORS.brass} strokeWidth={2} strokeDasharray="7 5" />
        <circle cx={272} cy={124} r={10} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2.6} />
        <rect x={294} y={98} width={285} height={36} rx={4} fill="rgba(10,31,58,0.92)" stroke={V10_COLORS.brass} strokeWidth={2} />
        <text x={436} y={122} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
          4°C PEAK · 1,000 KG/M³
        </text>

        <circle cx={695} cy={392} r={9} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2.4} />
        <CrimsonPill x={412} y={316} w={298} text="24°C SUMMER · 997 KG/M³" fontSize={15} />

        <text x={120} y={492} fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.lineMuted}>0°C</text>
        <text x={272} y={492} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>4°C MAX</text>
        <text x={480} y={492} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.lineMuted}>14°C</text>
        <text x={695} y={492} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">24°C</text>

        {/* Right Side: Molecular Structure Comparison Stack (x=762..1204) */}
        {[
          { y: 68, title: "0°C OPEN CRYSTAL", sub: "917 KG/M³ · ICE FLOATS", accent: false, pts: [[800, 128], [838, 112], [876, 128], [876, 162], [838, 178], [800, 162]] },
          { y: 218, title: "4°C DENSITY PEAK", sub: "1,000 KG/M³ · SINKS DOWN", accent: true, pts: [[816, 282], [840, 272], [864, 282], [828, 306], [852, 306], [840, 326]] },
          { y: 368, title: "24°C WARM LAYER", sub: "997 KG/M³ · FLOATS ON TOP", accent: false, pts: [[794, 424], [848, 420], [888, 442], [812, 464], [868, 474], [802, 484]] },
        ].map((box, bi) => (
          <g key={bi}>
            <rect
              x={764}
              y={box.y}
              width={436}
              height={132}
              rx={6}
              fill="rgba(10,45,96,0.58)"
              stroke={box.accent ? V10_COLORS.brass : "rgba(248,250,253,0.42)"}
              strokeWidth={box.accent ? 2.6 : 1.6}
            />
            {box.pts.map(([mx, my], mi) => (
              <circle key={mi} cx={mx} cy={my} r={8} fill={box.accent ? V10_COLORS.brass : "#38BDF8"} stroke="#FFFFFF" strokeWidth={1.8} />
            ))}
            <text x={922} y={box.y + 58} fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={box.accent ? V10_COLORS.brass : "#FFFFFF"}>
              {box.title}
            </text>
            <text x={922} y={box.y + 88} fontFamily={V10_FONTS.mono} fontSize={13} fontWeight={600} fill={V10_COLORS.lineMuted}>
              {box.sub}
            </text>
          </g>
        ))}

        <DimensionLine x1={272} y1={526} x2={695} y2={526} label="3 KG/M³ GAP = SUMMER LID" side="below" offset={26} startFrame={12} />
      </svg>
    );
  }

  // mode === "thermocline_lid"
  const vb = vertical ? "0 0 820 820" : "0 0 1240 580";
  if (vertical) {
    return (
      <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
        {/* Sunlit Warm Epilimnion */}
        <rect x={60} y={130} width={700} height={190} fill="rgba(56,189,248,0.28)" stroke={V10_COLORS.line} strokeWidth={2.4} />
        {/* Alpine Wind Recirculation Arrows bouncing off thermocline */}
        <path
          d={`M ${130 + waveShift} 190 Q 410 165 ${660 + waveShift} 195 Q 410 278 ${150 + waveShift} 260`}
          fill="none"
          stroke={V10_COLORS.brass}
          strokeWidth={4}
          strokeDasharray="12 8"
        />
        <text x={410} y={170} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
          0–8 M WARM SUNLIT LAYER · 24°C · 997 KG/M³
        </text>
        <text x={410} y={295} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
          ALPINE WIND BOUNCES SIDEWAYS — ZERO DEEP MIXING
        </text>

        {/* Razor-Sharp Thermocline Density Barrier */}
        <rect x={60} y={320} width={700} height={68} fill="rgba(245,200,75,0.24)" stroke={V10_COLORS.brass} strokeWidth={3} />
        <text x={410} y={362} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill={V10_COLORS.brass}>
          THERMOCLINE WALL · −19°C DROP IN METERS
        </text>

        {/* Cold Dark Sealed Hypolimnion */}
        <rect x={60} y={388} width={700} height={320} fill="rgba(10,45,96,0.74)" stroke={V10_COLORS.line} strokeWidth={2.4} />
        <text x={410} y={485} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
          SEALED 20-METER BASEMENT
        </text>
        <text x={410} y={530} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700} fill={V10_COLORS.lineMuted}>
          4–5°C · 1,000 KG/M³ · LOCKED FOR 6 MONTHS
        </text>
        <CrimsonPill x={205} y={575} w={410} h={42} text="OXYGEN CUT OFF → DROPS TO 0.0 MG/L" fontSize={16} />
        <DimensionLine x1={60} y1={748} x2={760} y2={748} label="30.1 M GLACIAL BASIN FLOOR" side="below" offset={18} startFrame={8} />
      </svg>
    );
  }

  return (
    <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
      {/* Lake Cross-Section Bowl (Left/Center x=70..890) */}
      <rect x={76} y={76} width={810} height={148} fill="rgba(56,189,248,0.26)" stroke={V10_COLORS.line} strokeWidth={2.4} />
      <rect x={76} y={224} width={810} height={58} fill="rgba(245,200,75,0.24)" stroke={V10_COLORS.brass} strokeWidth={2.8} />
      <rect x={76} y={282} width={810} height={224} fill="rgba(10,45,96,0.76)" stroke={V10_COLORS.line} strokeWidth={2.4} />

      {/* Animated Wind Slosh Loop confined cleanly below upper label */}
      <path
        d={`M ${155 + waveShift} 156 Q 480 134 ${790 + waveShift} 158 Q 480 206 ${175 + waveShift} 196`}
        fill="none"
        stroke={V10_COLORS.brass}
        strokeWidth={3.6}
        strokeDasharray="12 8"
      />
      <ForceVector x1={210} y1={52} x2={445} y2={52} label="ALPINE SURFACE WIND" startFrame={4} />

      <text x={480} y={108} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
        0–8 M WARM SUNLIT BLANKET · 24°C · 997 KG/M³ (OXYGEN RICH)
      </text>
      <text x={480} y={261} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill={V10_COLORS.brass}>
        THERMOCLINE DENSITY WALL · WIND CANNOT PENETRATE
      </text>
      <text x={480} y={365} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
        HYPOLIMNION · SEALED 20-METER BASEMENT
      </text>
      <text x={480} y={405} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.lineMuted}>
        4–5°C · 1,000 KG/M³ · ISOLATED FOR 6 STRAIGHT MONTHS
      </text>
      <CrimsonPill x={295} y={432} w={370} h={38} text="NO AIR EXCHANGE → ANOXIC FLOOR" fontSize={15} />

      {/* Right Side Vertical Temperature Profile Plot (x=936..1185) */}
      <rect x={936} y={76} width={250} height={430} rx={4} fill="rgba(10,31,58,0.65)" stroke="rgba(248,250,253,0.44)" strokeWidth={1.8} />
      <text x={1061} y={108} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
        JULY TEMP PROFILE
      </text>
      <line x1={966} y1={134} x2={1156} y2={134} stroke="rgba(248,250,253,0.4)" strokeWidth={1.4} />
      <DrawOnPath
        d="M 1142 136 L 1136 220 C 1132 252 1002 258 994 294 L 986 476"
        startFrame={6}
        durFrames={26}
        weight="hero"
        color={V10_COLORS.brass}
      />
      <text x={1120} y={164} textAnchor="end" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">24°C</text>
      <text x={1010} y={472} fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#38BDF8">4.5°C</text>
      <text x={1166} y={316} textAnchor="end" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.brass}>−19°C CLIFF</text>

      <DimensionLine x1={76} y1={536} x2={886} y2={536} label="LAKE BLED DEPTH: 0 M → 30.1 M FLOOR" side="below" offset={14} startFrame={10} />
    </svg>
  );
};

/**
 * SIM 2: IronPhosphorusRedoxSim
 * mode="oxygen_crust": Oxidized Fe(III) rust glue binds PO4 tightly to bottom mud when O2 > 2 mg/L.
 * mode="anoxic_bomb": Sinking dead algae drain O2 -> 0 mg/L, Fe(III) -> Fe(II) dissolves, PO4 floods lake.
 */
export const IronPhosphorusRedoxSim: React.FC<{
  mode: "oxygen_crust" | "anoxic_bomb";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);
  const isBomb = mode === "anoxic_bomb";
  const vb = vertical ? "0 0 820 820" : "0 0 1240 580";

  if (vertical) {
    return (
      <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
        {/* Deep Water Column */}
        <rect x={54} y={64} width={712} height={410} fill={isBomb ? "rgba(153,27,27,0.22)" : "rgba(20,86,166,0.45)"} stroke={V10_COLORS.line} strokeWidth={2.4} />
        {/* Iron Oxide Boundary Crust */}
        <rect
          x={54}
          y={474}
          width={712}
          height={44}
          fill={isBomb ? "rgba(217,30,54,0.28)" : "rgba(245,200,75,0.42)"}
          stroke={isBomb ? "#FFFFFF" : V10_COLORS.brass}
          strokeWidth={2.6}
          strokeDasharray={isBomb ? "10 10" : undefined}
        />
        {/* Lakebed Sediment Layer */}
        <rect x={54} y={518} width={712} height={210} fill="rgba(10,31,58,0.88)" stroke={V10_COLORS.line} strokeWidth={2.4} />

        <text x={410} y={114} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
          {isBomb ? "OXYGEN HITS 0.0 MG/L" : "OXYGENATED FLOOR (> 2 MG/L)"}
        </text>
        {isBomb ? (
          <CrimsonPill x={175} y={136} w={470} h={38} text="FE(III) DISSOLVES → PHOSPHORUS EXPLODES UP" fontSize={15} />
        ) : (
          <text x={410} y={154} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
            INSOLUBLE FE(III) RUST CRUST LOCKS PHOSPHATE IN MUD
          </text>
        )}

        {/* Animated Particles: Locked in mud vs rising upward */}
        {[150, 260, 370, 480, 590, 680].map((px, i) => {
          const riseY = isBomb ? 560 - ((p * 330 + i * 48) % 340) : 585 + (i % 2) * 32;
          return (
            <g key={i}>
              <circle cx={px} cy={riseY} r={18} fill={isBomb ? V10_COLORS.brass : "rgba(245,200,75,0.38)"} stroke="#FFFFFF" strokeWidth={2.2} />
              <text x={px} y={riseY + 5} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={13} fontWeight={700} fill={isBomb ? "#0A1F3A" : "#FFFFFF"}>
                PO₄
              </text>
            </g>
          );
        })}

        <text x={410} y={502} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
          {isBomb ? "RUST CRUST MELTED: FE(III) → SOLUBLE FE(II)" : "SOLID IRON-THREE (FE³⁺) OXIDE SEAL INTACT"}
        </text>
        <text x={410} y={692} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.lineMuted}>
          30.1 M LAKEBED SEDIMENT (DECADES OF STORED PHOSPHORUS)
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
      {/* Water Column */}
      <rect x={76} y={64} width={1088} height={284} fill={isBomb ? "rgba(153,27,27,0.22)" : "rgba(20,86,166,0.42)"} stroke={V10_COLORS.line} strokeWidth={2.4} />
      {/* Iron Oxide Interface Layer */}
      <rect
        x={76}
        y={348}
        width={1088}
        height={42}
        fill={isBomb ? "rgba(217,30,54,0.30)" : "rgba(245,200,75,0.42)"}
        stroke={isBomb ? "#FFFFFF" : V10_COLORS.brass}
        strokeWidth={2.6}
        strokeDasharray={isBomb ? "12 10" : undefined}
      />
      {/* Deep Mud Sediment */}
      <rect x={76} y={390} width={1088} height={134} fill="rgba(10,31,58,0.88)" stroke={V10_COLORS.line} strokeWidth={2.4} />

      {/* Header Status Inside Diagram (clean >70px gap between title and right O2 pill) */}
      <text x={108} y={112} fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
        {isBomb ? "INTERNAL LOADING: SELF-FERTILIZING FLOOR" : "RUST GLUE: PHOSPHATE LOCKED IN MUD"}
      </text>
      {isBomb ? (
        <CrimsonPill x={832} y={82} w={308} h={38} text="DISSOLVED O₂: 0.0 MG/L" fontSize={15} />
      ) : (
        <rect x={832} y={82} width={308} height={38} rx={4} fill="rgba(10,31,58,0.9)" stroke={V10_COLORS.brass} strokeWidth={2} />
      )}
      {!isBomb && (
        <text x={986} y={107} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
          DISSOLVED O₂: &gt; 4.0 MG/L
        </text>
      )}

      {/* Sinking Dead Algae Rain (left) vs Released PO4 Flood (center/right) */}
      {isBomb &&
        [180, 260, 340].map((ax, ai) => {
          const ay = 148 + ((p * 140 + ai * 46) % 148);
          return (
            <g key={ai}>
              <ellipse cx={ax} cy={ay} rx={16} ry={7} fill="#94A3B8" stroke="#FFFFFF" strokeWidth={1.4} />
            </g>
          );
        })}
      {isBomb && (
        <text x={260} y={326} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.lineMuted}>
          DEAD ALGAE RAIN → BACTERIA BURN O₂
        </text>
      )}

      {/* Phosphate Molecules (Locked in mud below y=420 vs Rising cleanly outside center ForceVector x=550..810) */}
      {[420, 495, 845, 945, 1045].map((px, i) => {
        const py = isBomb ? 316 - ((p * 155 + i * 32) % 165) : 448 + (i % 2) * 24;
        return (
          <g key={i}>
            <circle cx={px} cy={py} r={19} fill={isBomb ? V10_COLORS.brass : "rgba(245,200,75,0.42)"} stroke="#FFFFFF" strokeWidth={2.2} />
            <text x={px} y={py + 6} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={13} fontWeight={700} fill={isBomb ? "#0A1F3A" : "#FFFFFF"}>
              PO₄
            </text>
          </g>
        );
      })}

      {isBomb && <ForceVector x1={685} y1={322} x2={685} y2={166} label="NUTRIENT BOMB RISES" accent startFrame={6} />}

      <text x={620} y={375} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
        {isBomb ? "ANAEROBIC MICROBES REDUCE FE(III) → SOLUBLE FE(II) — SEAL BROKEN" : "OXIDIZED IRON-THREE (FE³⁺) MINERAL CRUST HOLDS PHOSPHATE DOWN"}
      </text>
      <text x={620} y={506} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.lineMuted}>
        30.1 M SEDIMENT VAULT · DECADES OF LEGACY PHOSPHORUS
      </text>
    </svg>
  );
};

/**
 * SIM 3: RadovnaVsOlszewskiSim
 * mode="radovna_backfire": 1964 3.2 km cold Radovna River inflow plunging & nudging nutrient water upward.
 * mode="aeration_trap": Bottom compressed air bubble curtains punching through the thermocline.
 */
export const RadovnaVsOlszewskiSim: React.FC<{
  mode: "radovna_backfire" | "aeration_trap";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const isRadovna = mode === "radovna_backfire";
  const bubbleShift = (frame * 3.2) % 210;
  const vb = vertical ? "0 0 820 820" : "0 0 1240 580";

  if (vertical) {
    return (
      <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
        <rect x={56} y={120} width={708} height={150} fill="rgba(56,189,248,0.24)" stroke={V10_COLORS.line} strokeWidth={2.4} />
        <rect x={56} y={270} width={708} height={360} fill="rgba(10,45,96,0.74)" stroke={V10_COLORS.line} strokeWidth={2.4} />
        <line x1={56} y1={270} x2={764} y2={270} stroke={V10_COLORS.brass} strokeWidth={2.8} strokeDasharray="10 8" />
        <CrimsonPill x={165} y={660} w={490} h={42} text={isRadovna ? "1964 RADOVNA INFLOW: DISTURBS BOUNDARY" : "AIR BUBBLERS: SHRED THERMOCLINE"} fontSize={15} />
        {isRadovna ? (
          <>
            <DrawOnPath d="M 56 172 Q 190 184 265 365 Q 360 445 500 385" startFrame={4} durFrames={24} weight="hero" color="#38BDF8" />
            <ForceVector x1={485} y1={375} x2={560} y2={195} label="NUDGES NUTRIENTS UP" accent startFrame={10} />
            <text x={410} y={100} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
              500 L/S COLD RIVER SINKS BELOW WARM SURFACE
            </text>
          </>
        ) : (
          <>
            {[290, 410, 530].map((bx, i) => (
              <g key={i}>
                <circle cx={bx} cy={590 - ((bubbleShift + i * 62) % 410)} r={11} fill="none" stroke="#FFFFFF" strokeWidth={2.5} />
                <circle cx={bx + 18} cy={560 - ((bubbleShift + i * 40) % 410)} r={7} fill="#FFFFFF" opacity={0.8} />
              </g>
            ))}
            <ForceVector x1={410} y1={460} x2={410} y2={190} label="MUCK LIFTED TO SUNLIGHT" accent startFrame={8} />
            <text x={410} y={100} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
              RISING BUBBLES ACT LIKE UNDERWATER ELEVATORS
            </text>
          </>
        )}
      </svg>
    );
  }

  return (
    <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
      {/* Lake Cross-Section Basin */}
      <rect x={80} y={96} width={1080} height={138} fill="rgba(56,189,248,0.24)" stroke={V10_COLORS.line} strokeWidth={2.4} />
      <rect x={80} y={234} width={1080} height={272} fill="rgba(10,45,96,0.74)" stroke={V10_COLORS.line} strokeWidth={2.4} />
      <line x1={80} y1={234} x2={1160} y2={234} stroke={V10_COLORS.brass} strokeWidth={2.8} strokeDasharray="10 7" />

      {isRadovna ? (
        <>
          {/* 1964 Radovna Cold Supply Pipe Entering Left */}
          <rect x={36} y={134} width={96} height={28} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2} />
          <text x={96} y={120} fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.brass}>
            1964 RADOVNA PIPE · 500 L/S (COLD)
          </text>
          {/* Cold Dense Plume Plunging Downward to Middle Depths */}
          <DrawOnPath
            d="M 132 148 Q 255 156 340 316 Q 430 390 540 344"
            startFrame={4}
            durFrames={24}
            weight="hero"
            color="#38BDF8"
          />
          <ForceVector x1={535} y1={345} x2={590} y2={175} label="NUDGES NUTRIENTS UP" accent startFrame={12} />

          {/* Natural Surface Outlet Skimming ONLY Clean Top Water */}
          <ForceVector x1={890} y1={148} x2={1115} y2={148} label="CLEAN TOP SPILLS OUT" startFrame={10} />
          <CrimsonPill x={685} y={422} w={435} h={38} text="DEEPEST ANOXIC SOUP STILL TRAPPED AT 25 M" fontSize={14} />
          <DimensionLine x1={80} y1={536} x2={1160} y2={536} label="RETENTION CUT 3.6 → 1.5 YRS, YET BLOOD BLOOMS RETURNED" side="below" offset={14} startFrame={14} />
        </>
      ) : (
        <>
          {/* Mechanical Bottom Air Diffuser Manifold */}
          <rect x={440} y={462} width={360} height={28} rx={4} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2} />
          <text x={620} y={482} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#0A1F3A">
            COMPRESSED AIR DIFFUSER (HIGH POWER COST)
          </text>
          {/* Rising Bubble Plumes Punching Straight Through Thermocline */}
          {[490, 560, 620, 680, 750].map((bx, i) => (
            <g key={i}>
              <circle cx={bx} cy={450 - ((bubbleShift + i * 42) % 320)} r={11} fill="none" stroke="#FFFFFF" strokeWidth={2.4} />
              <circle cx={bx + 12} cy={420 - ((bubbleShift + i * 74) % 320)} r={7} fill="#FFFFFF" opacity={0.82} />
            </g>
          ))}
          <ForceVector x1={380} y1={415} x2={380} y2={265} label="PIERCES THERMAL LID" accent startFrame={8} />
          <ForceVector x1={860} y1={415} x2={860} y2={265} label="LIFTS MUCK TO SUN" accent startFrame={12} />
          <CrimsonPill x={115} y={136} w={345} h={38} text="TRIGGERS WORSE GREEN BLOOMS" fontSize={14} />
          <CrimsonPill x={780} y={136} w={345} h={38} text="NONSTOP ELECTRICITY BILLS" fontSize={14} />
        </>
      )}
    </svg>
  );
};

/**
 * SIM 4: SiphonHydraulicsSim
 * mode="barometric_10_3m": Atmospheric push + 5.0m gravity head vs 10.3m theoretical / ~7m practical ceiling.
 * mode="gas_airlock_skim": Left = high-crest CH4/H2S gas airlock failure; Right = low-crest calm skim & bleed valve.
 */
export const SiphonHydraulicsSim: React.FC<{
  mode: "barometric_10_3m" | "gas_airlock_skim";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const p = (frame % 45) / 45;
  const vb = vertical ? "0 0 820 820" : "0 0 1240 580";

  if (mode === "barometric_10_3m") {
    if (vertical) {
      return (
        <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
          {/* 10.3m Hard Barometric Ceiling Line */}
          <line x1={50} y1={132} x2={770} y2={132} stroke={V10_COLORS.crimsonPillBg} strokeWidth={3.5} strokeDasharray="12 8" />
          <CrimsonPill x={150} y={76} w={520} h={40} text="10.3 M BAROMETRIC ROOF (VACUUM LIMIT)" fontSize={16} />

          {/* Practical ~7m Friction & Altitude Line */}
          <line x1={50} y1={245} x2={770} y2={245} stroke={V10_COLORS.brass} strokeWidth={2.2} strokeDasharray="8 6" />
          <text x={410} y={232} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
            ~7.0 M PRACTICAL LIMIT (PIPE FRICTION + 475 M ALTITUDE)
          </text>

          {/* Lake Level Datum */}
          <rect x={54} y={390} width={360} height={310} fill="rgba(20,86,166,0.58)" stroke={V10_COLORS.line} strokeWidth={2.4} />
          <line x1={54} y1={390} x2={766} y2={390} stroke="rgba(248,250,253,0.45)" strokeWidth={1.6} strokeDasharray="6 6" />

          {/* Siphon Pipe Path (Safe Low Crest vs Failed >10.3m Arch) */}
          <path d="M 160 645 L 430 645 L 495 110 Q 525 84 555 110 L 620 490" fill="none" stroke="rgba(217,30,54,0.42)" strokeWidth={8} strokeDasharray="10 8" />
          <DrawOnPath d="M 150 645 L 385 645 L 460 326 Q 505 288 552 326 L 675 512" startFrame={4} durFrames={26} weight="hero" color={V10_COLORS.brass} />

          {/* Animated Flow Bead */}
          <circle cx={390 + p * 270} cy={p < 0.45 ? 645 - p * 740 : 312 + (p - 0.45) * 360} r={9} fill="#FFFFFF" stroke={V10_COLORS.brass} strokeWidth={2.4} />

          <ForceVector x1={230} y1={296} x2={230} y2={382} label="AIR PRESSURE PUSH" startFrame={8} />
          <DimensionLine x1={715} y1={390} x2={715} y2={512} label="−5.0 M" side="right" offset={12} startFrame={10} />
          <text x={234} y={678} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
            25.3 M INTAKE · 0 W MOTORS
          </text>
        </svg>
      );
    }

    return (
      <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
        {/* Hard 10.3m Barometric Vacuum Roof */}
        <line x1={74} y1={96} x2={1166} y2={96} stroke={V10_COLORS.crimsonPillBg} strokeWidth={3.2} strokeDasharray="12 8" />
        <CrimsonPill x={665} y={48} w={486} h={36} text="10.3 M BAROMETRIC ROOF (SEA-LEVEL VACUUM LIMIT)" fontSize={14} />

        {/* Practical ~7m Friction & Altitude Cap */}
        <line x1={74} y1={174} x2={1166} y2={174} stroke={V10_COLORS.brass} strokeWidth={2.0} strokeDasharray="8 6" />
        <text x={1156} y={162} textAnchor="end" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.brass}>
          ~7.0 M PRACTICAL CAP (FRICTION + 475 M)
        </text>

        {/* Left Lake Basin + Lake Surface Datum cleanly inside lake rim so ForceVector never pierces text */}
        <rect x={76} y={290} width={520} height={224} fill="rgba(10,45,96,0.72)" stroke={V10_COLORS.line} strokeWidth={2.4} />
        <line x1={76} y1={290} x2={1140} y2={290} stroke="rgba(248,250,253,0.45)" strokeWidth={1.6} strokeDasharray="6 6" />
        <text x={335} y={322} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#FFFFFF">
          475 M LAKE BLED SURFACE DATUM
        </text>

        {/* Failed High-Crest Ghost Path hitting 10.3m wall */}
        <path
          d="M 520 468 L 690 96 Q 730 70 770 96 L 880 390"
          fill="none"
          stroke="rgba(217,30,54,0.46)"
          strokeWidth={7}
          strokeDasharray="10 8"
        />

        {/* Real Lake Bled Low-Crest 40cm Steel Siphon */}
        <DrawOnPath
          d="M 160 468 L 545 468 L 685 232 Q 748 198 812 232 L 975 408"
          startFrame={4}
          durFrames={26}
          weight="hero"
          color={V10_COLORS.brass}
        />

        {/* Traveling Flow Beads */}
        {[0, 0.33, 0.66].map((off, idx) => {
          const u = (p + off) % 1;
          const bx = 200 + u * 745;
          const by = bx < 545 ? 468 : bx < 748 ? 468 - ((bx - 545) / 203) * 255 : 213 + ((bx - 748) / 227) * 195;
          return <circle key={idx} cx={bx} cy={by} r={8} fill="#FFFFFF" stroke={V10_COLORS.brass} strokeWidth={2.2} />;
        })}

        <ForceVector x1={290} y1={174} x2={290} y2={278} label="OUTSIDE AIR PUSH (~96 KPA)" startFrame={8} />
        <DimensionLine x1={1008} y1={290} x2={1008} y2={408} label="−5.0 M HEAD" side="right" offset={18} startFrame={10} />
        <text x={335} y={498} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
          25.3 M DEEP FLOOR · 40 CM STEEL · 300 L/S PEAK
        </text>
        <text x={975} y={454} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#38BDF8">
          JEZERNICA OUTFALL (0 W MOTORS)
        </text>
      </svg>
    );
  }

  // mode === "gas_airlock_skim"
  if (vertical) {
    return (
      <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
        {/* Top Half: Air-Lock Failure */}
        <rect x={54} y={56} width={712} height={328} rx={6} fill="rgba(10,31,58,0.68)" stroke="rgba(248,250,253,0.42)" strokeWidth={2} />
        <CrimsonPill x={170} y={76} w={480} h={36} text="HIGH CREST → CH₄ / H₂S GAS AIR LOCK" fontSize={15} />
        <path d="M 110 330 L 310 190 Q 410 135 510 190 L 700 330" fill="none" stroke="rgba(248,250,253,0.52)" strokeWidth={28} strokeLinecap="round" />
        {/* Trapped Gas Pocket Pill cleanly sized around copy */}
        <rect x={275} y={144} width={270} height={38} rx={19} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2.4} />
        <text x={410} y={168} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#FFFFFF">
          GAS POCKET · FLOW DEAD
        </text>
        <text x={410} y={362} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.lineMuted}>
          SUB-ATMOSPHERIC SUCTION FIZZES SWAMP GAS OUT
        </text>

        {/* Bottom Half: Bled Low-Crest + Air Bleed + Calm Skim */}
        <rect x={54} y={420} width={712} height={340} rx={6} fill="rgba(10,45,96,0.72)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
        <rect x={165} y={442} width={490} height={36} rx={4} fill="rgba(10,31,58,0.92)" stroke={V10_COLORS.brass} strokeWidth={2} />
        <text x={410} y={466} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
          LOW CREST + AIR-BLEED VALVE → CONTINUOUS FLOW
        </text>
        <DrawOnPath d="M 110 676 L 315 572 Q 410 538 505 572 L 705 688" startFrame={6} durFrames={24} weight="hero" color={V10_COLORS.brass} />
        <circle cx={410} cy={540} r={14} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2.4} />
        <text x={410} y={518} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#FFFFFF">
          VENT VALVE PURGES GAS
        </text>
        <text x={410} y={732} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
          294 KG/YR PHOSPHORUS EXPORTED · THERMOCLINE SAFE
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
      {/* Left Panel: High-Crest Dissolved Gas Air-Lock Failure */}
      <rect x={64} y={64} width={532} height={456} rx={6} fill="rgba(10,31,58,0.68)" stroke="rgba(248,250,253,0.38)" strokeWidth={2} />
      <CrimsonPill x={110} y={90} w={440} h={38} text="FAILURE MODE: CREST GAS AIR LOCK" fontSize={15} />
      <path d="M 116 420 L 245 220 Q 330 158 415 220 L 544 420" fill="none" stroke="rgba(248,250,253,0.45)" strokeWidth={30} strokeLinecap="round" />
      {/* Fizzing Gas Bubbles strictly constrained along upward left pipe diagonal (116,420 -> 245,220) */}
      {[0, 1, 2, 3].map((bi) => {
        const u = ((frame * 0.018 + bi * 0.25) % 0.88) + 0.06;
        const bx = 116 + u * 129;
        const by = 420 - u * 200;
        return <circle key={bi} cx={bx} cy={by} r={6.5} fill="#FFFFFF" opacity={0.9} />;
      })}
      <rect x={222} y={176} width={216} height={40} rx={20} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2.4} />
      <text x={330} y={201} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#FFFFFF">
        CH₄ + H₂S AIR LOCK
      </text>
      <text x={330} y={462} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#FFFFFF">
        LOW PRESSURE FIZZES DISSOLVED GASES OUT
      </text>
      <text x={330} y={490} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.lineMuted}>
        BUBBLE PLUG HALTS SIPHON COMPLETELY
      </text>

      {/* Right Panel: Lake Bled Engineered Low-Crest + Air Bleed + Calm Intake Skim */}
      <rect x={644} y={64} width={532} height={456} rx={6} fill="rgba(10,45,96,0.74)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
      <rect x={690} y={90} width={440} height={38} rx={4} fill="rgba(10,31,58,0.92)" stroke={V10_COLORS.brass} strokeWidth={2} />
      <text x={910} y={115} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
        BLED FIX: LOW CREST + BLEED VALVE
      </text>

      {/* Calm Stratified Lake Layer Line */}
      <line x1={676} y1={276} x2={920} y2={276} stroke={V10_COLORS.brass} strokeWidth={2} strokeDasharray="7 5" />
      <text x={796} y={264} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={13} fontWeight={700} fill={V10_COLORS.brass}>
        THERMOCLINE UNBROKEN
      </text>

      <DrawOnPath d="M 690 398 L 835 398 L 912 246 Q 960 218 1008 246 L 1134 398" startFrame={6} durFrames={24} weight="hero" color={V10_COLORS.brass} />
      <circle cx={960} cy={222} r={12} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2.4} />
      <text x={960} y={196} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#FFFFFF">
        AIR-BLEED VENT VALVE
      </text>
      <circle cx={710 + p * 400} cy={p < 0.35 ? 398 : p < 0.65 ? 398 - (p - 0.35) * 560 : 230 + (p - 0.65) * 480} r={8} fill="#FFFFFF" stroke={V10_COLORS.brass} strokeWidth={2} />

      <text x={910} y={458} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
        CALM INTAKE SKIMS ONLY ANOXIC FLOOR
      </text>
      <text x={910} y={488} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#FFFFFF">
        10× NUTRIENT DENSITY → 294 KG/YR P OUT
      </text>
    </svg>
  );
};
