import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { DimensionLine, DrawOnPath, ForceVector, V10_COLORS, V10_FONTS } from "../../components/v10";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * 1. HyperboloidShellDraftSim (Ch01, Ch02, Ch03, Ch04, Short1):
 * Modes:
 *  - "eggshell_ratio": 200m Niederaussem (20cm waist = 1:1,000) vs 55mm Chicken Egg (0.35mm = 1:157) -> 6.4x thinner
 *  - "double_curvature": Flat plate vs single-curve cylinder vs negative-Gaussian saddle hyperboloid (K < 0)
 *  - "natural_draft": 42°C spray -> 2% evaporation (2,400 kJ/kg) -> 30°C basin + 25,000 kg/s zero-fan draft
 *  - "ferrybridge_wake": Nov 1, 1965 2x4 staggered array: twin upwind vortices hammering leeward row (1B/1A/2A)
 */
export const HyperboloidShellDraftSim: React.FC<{
  mode: "eggshell_ratio" | "double_curvature" | "natural_draft" | "ferrybridge_wake";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const prog = interpolate(frame, [0, Math.min(75, Math.max(24, durationInFrames - 8))], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const pulse = (frame % 40) / 40;
  const vb = vertical ? "0 0 820 760" : "0 0 1240 560";

  if (mode === "eggshell_ratio") {
    if (vertical) {
      return (
        <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
          {/* Top card: Chicken Eggshell cross-section (1:157) */}
          <rect x={44} y={24} width={732} height={310} rx={10} fill="rgba(10,31,58,0.62)" stroke="rgba(248,250,253,0.38)" strokeWidth={2} />
          <text x={80} y={66} fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.brass}>
            CHICKEN EGG · 55 MM HIGH
          </text>
          {/* Egg cross-section ring showing proportionally thick 0.35mm wall */}
          <ellipse cx={230} cy={196} rx={78} ry={98} fill="rgba(245,200,75,0.16)" stroke={V10_COLORS.brass} strokeWidth={14} />
          <ellipse cx={230} cy={196} rx={68} ry={88} fill="rgba(14,65,133,0.9)" stroke="#FFFFFF" strokeWidth={1.6} strokeDasharray="5 4" />
          <text x={410} y={154} fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
            0.35 MM WALL
          </text>
          <text x={410} y={204} fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill={V10_COLORS.brass}>
            RATIO  1 : 157
          </text>
          <rect x={410} y={228} width={320} height={46} rx={6} fill="rgba(20,86,166,0.9)" stroke={V10_COLORS.line} strokeWidth={1.6} />
          <text x={570} y={258} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
            PROPORTIONALLY 6.4× THICKER
          </text>

          {/* Bottom card: 200m Cooling Tower cross-section (1:1,000) */}
          <rect x={44} y={366} width={732} height={356} rx={10} fill="rgba(10,31,58,0.72)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
          <text x={80} y={408} fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill="#38BDF8">
            NIEDERAUSSEM TOWER · 200 M HIGH
          </text>
          {/* Hyperboloid silhouette scaled to exact same height showing hairline 20cm wall */}
          <path
            d="M 176 446 Q 198 524 148 660 L 312 660 Q 262 524 284 446 Z"
            fill="rgba(56,189,248,0.16)"
            stroke="#FFFFFF"
            strokeWidth={2.4}
          />
          <line x1={148} y1={660} x2={312} y2={660} stroke={V10_COLORS.brass} strokeWidth={3} />
          <text x={410} y={496} fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
            20 CM WAIST
          </text>
          <text x={410} y={546} fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill="#38BDF8">
            RATIO  1 : 1,000
          </text>
          <rect x={392} y={576} width={356} height={54} rx={6} fill={V10_COLORS.crimsonPillBg} />
          <text x={570} y={610} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={23} fontWeight={700} fill="#FFFFFF">
            6.4× THINNER THAN EGGSHELL
          </text>
          <text x={410} y={668} fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="rgba(248,250,253,0.85)">
            ZERO COLUMNS · 40,000 TONS HOLLOW
          </text>
        </svg>
      );
    }

    return (
      <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
        {/* Left Panel: Chicken Eggshell (Scaled to Same Display Height) */}
        <rect x={46} y={32} width={540} height={496} rx={10} fill="rgba(10,31,58,0.56)" stroke="rgba(248,250,253,0.34)" strokeWidth={2} />
        <text x={316} y={76} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill={V10_COLORS.brass}>
          CHICKEN EGGSHELL · 55 MM
        </text>
        <ellipse cx={270} cy={276} rx={92} ry={128} fill="rgba(245,200,75,0.14)" stroke={V10_COLORS.brass} strokeWidth={17} />
        <ellipse cx={270} cy={276} rx={78} ry={114} fill="rgba(14,65,133,0.92)" stroke="#FFFFFF" strokeWidth={1.6} strokeDasharray="6 5" />
        <DimensionLine x1={146} y1={148} x2={146} y2={404} label="55 MM" offset={18} side="left" startFrame={6} fontSize={15} />
        <ForceVector x1={546} y1={242} x2={376} y2={256} label="0.35 MM WALL" startFrame={12} fontSize={16} />
        <rect x={116} y={448} width={400} height={54} rx={6} fill="rgba(20,86,166,0.9)" stroke={V10_COLORS.brass} strokeWidth={2} />
        <text x={316} y={482} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill="#FFFFFF">
          SLENDERNESS RATIO  1 : 157
        </text>

        {/* Center VS divider badge */}
        <circle cx={620} cy={280} r={34} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2.5} />
        <text x={620} y={290} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={28} fontWeight={700} fill="#FFFFFF">
          6.4×
        </text>

        {/* Right Panel: 200m Niederaussem Hyperbolic Cooling Tower */}
        <rect x={654} y={32} width={540} height={496} rx={10} fill="rgba(10,31,58,0.68)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
        <text x={924} y={76} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={30} fontWeight={700} fill="#FFFFFF">
          200 M COOLING TOWER · 20 CM
        </text>
        {/* Scaled exact same height (272px): shell wall line at 1:1000 is razor-thin! */}
        <path
          d={`M 852 140 Q 882 232 806 412 L 1034 412 Q 958 232 988 140 Z`}
          fill="rgba(56,189,248,0.18)"
          stroke="#FFFFFF"
          strokeWidth={2.6}
        />
        <ellipse cx={920} cy={140} rx={68} ry={10} fill="rgba(10,31,58,0.8)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
        {/* Animated zoom caliper dot on 20 cm waist */}
        <circle cx={972} cy={234} r={8 + Math.sin(pulse * Math.PI * 2) * 3} fill="none" stroke={V10_COLORS.crimsonPillBg} strokeWidth={3} />
        <DimensionLine x1={770} y1={140} x2={770} y2={412} label="200 M" offset={22} side="left" startFrame={8} fontSize={16} />
        <ForceVector x1={1138} y1={234} x2={986} y2={234} label="20 CM SKIN" accent startFrame={14} fontSize={16} />
        <rect x={704} y={448} width={440} height={54} rx={6} fill={V10_COLORS.crimsonPillBg} />
        <text x={924} y={482} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
          RATIO 1 : 1,000 · 6.4× THINNER
        </text>
      </svg>
    );
  }

  if (mode === "double_curvature") {
    const bendOffset = Math.round(28 * prog);
    if (vertical) {
      return (
        <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
          {/* Panel 1: Flat / Cylinder buckles */}
          <rect x={44} y={24} width={732} height={320} rx={10} fill="rgba(10,31,58,0.62)" stroke="rgba(248,250,253,0.36)" strokeWidth={2} />
          <text x={80} y={68} fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill="#FFFFFF">
            FLAT OR CYLINDER WALL · K = 0
          </text>
          <path
            d={`M 254 108 Q ${254 + bendOffset * 1.4} 200 254 296`}
            fill="none"
            stroke={V10_COLORS.crimsonPillBg}
            strokeWidth={7}
          />
          <ForceVector x1={84} y1={200} x2={238} y2={200} label="GALE WIND" accent startFrame={6} fontSize={16} />
          <rect x={346} y={142} width={402} height={116} rx={8} fill="rgba(217,30,54,0.22)" stroke={V10_COLORS.crimsonPillBg} strokeWidth={2} />
          <text x={547} y={188} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={24} fontWeight={700} fill="#FFFFFF">
            BENDS &amp; CRACKS UNDER TENSION
          </text>
          <text x={547} y={228} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
            NEEDS METERS-THICK CONCRETE
          </text>

          {/* Panel 2: Hyperboloid saddle locks bending */}
          <rect x={44} y={376} width={732} height={352} rx={10} fill="rgba(10,31,58,0.74)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
          <text x={80} y={422} fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill={V10_COLORS.brass}>
            SADDLE HYPERBOLOID · K &lt; 0
          </text>
          <path
            d="M 170 462 Q 204 560 144 686 L 316 686 Q 256 560 290 462 Z"
            fill="rgba(56,189,248,0.22)"
            stroke="#FFFFFF"
            strokeWidth={3.2}
          />
          {/* Opposing curvature arcs */}
          <DrawOnPath d="M 164 560 Q 230 584 296 560" startFrame={6} durFrames={22} weight="hero" color={V10_COLORS.brass} />
          <DrawOnPath d="M 230 466 Q 206 560 230 682" startFrame={10} durFrames={22} weight="hero" color="#38BDF8" />
          <rect x={346} y={482} width={402} height={164} rx={8} fill="rgba(20,86,166,0.85)" stroke={V10_COLORS.brass} strokeWidth={2} />
          <text x={547} y={528} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={26} fontWeight={700} fill={V10_COLORS.brass}>
            TWO OPPOSITE CURVES LOCK
          </text>
          <text x={547} y={568} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
            OUTWARD RING + INWARD SLOPE
          </text>
          <text x={547} y={608} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#38BDF8">
            CONVERTS BENDING TO SKIN LOAD
          </text>
        </svg>
      );
    }

    return (
      <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
        {/* Left: Flat Wall (Folds) */}
        <rect x={38} y={38} width={356} height={484} rx={10} fill="rgba(10,31,58,0.52)" stroke="rgba(248,250,253,0.3)" strokeWidth={2} />
        <text x={216} y={84} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={26} fontWeight={700} fill="#FFFFFF">
          1. FLAT PLATE · K = 0
        </text>
        <path
          d={`M 244 130 Q ${244 + bendOffset * 1.4} 265 244 396`}
          fill="none"
          stroke={V10_COLORS.crimsonPillBg}
          strokeWidth={8}
        />
        <ForceVector x1={68} y1={264} x2={228} y2={264} label="WIND BEND" accent startFrame={6} fontSize={15} />
        <rect x={66} y={438} width={300} height={54} rx={6} fill={V10_COLORS.crimsonPillBg} />
        <text x={216} y={472} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
          CRACKS UNDER BENDING
        </text>

        {/* Center: Cylinder (Single Curve -> Ovalizes) */}
        <rect x={422} y={38} width={356} height={484} rx={10} fill="rgba(10,31,58,0.58)" stroke="rgba(248,250,253,0.36)" strokeWidth={2} />
        <text x={600} y={84} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={26} fontWeight={700} fill="#FFFFFF">
          2. CYLINDER · 1-WAY CURVE
        </text>
        <rect x={556} y={136} width={160} height={252} rx={10} fill="rgba(248,250,253,0.10)" stroke="#FFFFFF" strokeWidth={2.8} strokeDasharray="8 6" />
        <path
          d={`M 556 136 Q ${556 + bendOffset} 262 556 388 L 716 388 Q ${716 - bendOffset * 0.6} 262 716 136 Z`}
          fill="rgba(217,30,54,0.22)"
          stroke={V10_COLORS.brass}
          strokeWidth={3}
        />
        <ForceVector x1={444} y1={262} x2={544} y2={262} label="BUCKLES" accent startFrame={10} fontSize={15} />
        <rect x={450} y={438} width={300} height={54} rx={6} fill="rgba(20,86,166,0.9)" stroke={V10_COLORS.brass} strokeWidth={1.8} />
        <text x={600} y={472} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
          NEEDS 2× CONCRETE MASS
        </text>

        {/* Right: Double-Curved Hyperboloid (K < 0) */}
        <rect x={806} y={38} width={396} height={484} rx={10} fill="rgba(10,31,58,0.74)" stroke={V10_COLORS.brass} strokeWidth={2.8} />
        <text x={1004} y={84} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={25} fontWeight={700} fill={V10_COLORS.brass}>
          3. HYPERBOLOID · K &lt; 0 SADDLE
        </text>
        <path
          d="M 964 132 Q 1002 252 936 396 L 1144 396 Q 1078 252 1116 132 Z"
          fill="rgba(56,189,248,0.22)"
          stroke="#FFFFFF"
          strokeWidth={3.4}
        />
        <DrawOnPath d="M 960 264 Q 1040 294 1120 264" startFrame={8} durFrames={22} weight="hero" color={V10_COLORS.brass} />
        <DrawOnPath d="M 1040 138 Q 1012 260 1040 392" startFrame={12} durFrames={22} weight="hero" color="#38BDF8" />
        <ForceVector x1={826} y1={264} x2={944} y2={264} label="SKIN LOCK" startFrame={16} fontSize={15} />
        <rect x={834} y={438} width={340} height={54} rx={6} fill="rgba(34,197,94,0.24)" stroke="#4ADE80" strokeWidth={2} />
        <text x={1004} y={472} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#FFFFFF">
          MEMBRANE TENSION · −50% CONCRETE
        </text>
      </svg>
    );
  }

  if (mode === "natural_draft") {
    const flowY = interpolate(pulse, [0, 1], [392, 86], CLAMP);
    return (
      <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
        {/* Cutaway Hyperboloid Chimney */}
        <path
          d="M 480 68 Q 528 214 416 462 L 824 462 Q 712 214 760 68 Z"
          fill="rgba(10,31,58,0.68)"
          stroke="#FFFFFF"
          strokeWidth={3.4}
        />
        <line x1={350} y1={506} x2={890} y2={506} stroke="#FFFFFF" strokeWidth={2.8} />
        {/* Open base V-columns letting outside cool air rush inward */}
        {[-180, -120, -60, 0, 60, 120, 180].map((dx, i) => (
          <g key={i}>
            <line x1={620 + dx - 22} y1={462} x2={620 + dx} y2={506} stroke="#FFFFFF" strokeWidth={3} />
            <line x1={620 + dx + 22} y1={462} x2={620 + dx} y2={506} stroke="#FFFFFF" strokeWidth={3} />
          </g>
        ))}

        {/* Hot 42°C Water Spray Bar + Film-Fill Pack */}
        <line x1={476} y1={356} x2={764} y2={356} stroke={V10_COLORS.crimsonPillBg} strokeWidth={6} />
        <rect x={448} y={392} width={344} height={44} rx={4} fill="rgba(245,200,75,0.22)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
        <text x={620} y={420} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
          CORRUGATED PVC FILM FILL
        </text>
        {/* Cold 30°C collection basin */}
        <rect x={424} y={482} width={392} height={24} fill="rgba(56,189,248,0.45)" stroke="#38BDF8" strokeWidth={1.8} />

        {/* Rising Buoyant Warm Humid Plume */}
        <DrawOnPath d="M 558 342 Q 576 210 568 58" startFrame={4} durFrames={26} weight="hero" color="#38BDF8" />
        <DrawOnPath d="M 620 342 L 620 48" startFrame={6} durFrames={26} weight="hero" color="#FFFFFF" />
        <DrawOnPath d="M 682 342 Q 664 210 672 58" startFrame={8} durFrames={26} weight="hero" color="#38BDF8" />
        <circle cx={620} cy={flowY} r={10} fill="#38BDF8" opacity={0.85} />

        {/* Left & Right Telemetry Cards + Intake Arrows */}
        <ForceVector x1={230} y1={484} x2={404} y2={484} label="COOL AIR INTAKE" startFrame={6} fontSize={17} />
        <ForceVector x1={1010} y1={484} x2={836} y2={484} label="ZERO FANS" accent startFrame={10} fontSize={17} />

        <rect x={42} y={70} width={346} height={148} rx={8} fill="rgba(10,31,58,0.92)" stroke={V10_COLORS.crimsonPillBg} strokeWidth={2.2} />
        <text x={215} y={110} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={26} fontWeight={700} fill="#FFFFFF">
          2% EVAPORATION DROP
        </text>
        <text x={215} y={146} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
          42°C IN → 30°C BASIN
        </text>
        <text x={215} y={182} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#38BDF8">
          2,400 KJ/KG LATENT HEAT
        </text>

        <rect x={852} y={70} width={348} height={148} rx={8} fill="rgba(10,31,58,0.92)" stroke="#38BDF8" strokeWidth={2.2} />
        <text x={1026} y={110} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={26} fontWeight={700} fill="#38BDF8">
          BUOYANT CHIMNEY DRAFT
        </text>
        <text x={1026} y={146} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
          25,000 KG/S AIRFLOW
        </text>
        <text x={1026} y={182} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
          &gt; 2,000 MW HEAT REJECTED
        </text>
      </svg>
    );
  }

  // mode === "ferrybridge_wake": Nov 1, 1965 Ferrybridge C 2x4 staggered cooling tower wind-wake failure
  const frontRow = [
    { id: "3A", x: 430, y: 120 },
    { id: "3B", x: 430, y: 235 },
    { id: "4A", x: 430, y: 350 },
    { id: "4B", x: 430, y: 465 },
  ];
  const backRow = [
    { id: "1B", x: 745, y: 165, collapsed: true, time: "10:30" },
    { id: "1A", x: 745, y: 280, collapsed: true, time: "10:40" },
    { id: "2A", x: 745, y: 395, collapsed: true, time: "11:20" },
    { id: "2B", x: 745, y: 500, collapsed: false, time: "INTACT" },
  ];

  return (
    <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
      {/* Gale wind streamlines racing left -> right and funneling through upwind gaps */}
      <ForceVector x1={62} y1={175} x2={342} y2={175} label="135 KM/H GALE" accent startFrame={4} fontSize={17} />
      <ForceVector x1={62} y1={395} x2={342} y2={395} label="SW WIND" startFrame={8} fontSize={17} />

      {/* Twin swirling wake vortices channeled onto leeward back row */}
      {[176, 290, 405].map((vy, idx) => (
        <g key={idx}>
          <DrawOnPath
            d={`M 476 ${vy - 18} C 555 ${vy - 36}, 612 ${vy + 22}, 696 ${vy - 10}`}
            startFrame={10 + idx * 4}
            durFrames={24}
            weight="hero"
            color={V10_COLORS.brass}
          />
          <circle
            cx={585 + Math.sin((pulse + idx * 0.25) * Math.PI * 2) * 18}
            cy={vy}
            r={16}
            fill="none"
            stroke={V10_COLORS.crimsonPillBg}
            strokeWidth={3}
            strokeDasharray="6 4"
          />
        </g>
      ))}

      {/* Upwind Front Row (4 Intact Towers) */}
      {frontRow.map((t) => (
        <g key={t.id}>
          <circle cx={t.x} cy={t.y} r={42} fill="rgba(20,86,166,0.85)" stroke="#FFFFFF" strokeWidth={3} />
          <text x={t.x} y={t.y + 6} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill="#FFFFFF">
            {t.id}
          </text>
        </g>
      ))}
      <text x={430} y={54} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#38BDF8">
        FRONT ROW (ALL 4 INTACT)
      </text>

      {/* Downwind Back Row (3 Collapsed in 50 Minutes!) */}
      {backRow.map((t) => (
        <g key={t.id}>
          <circle
            cx={t.x}
            cy={t.y}
            r={42}
            fill={t.collapsed ? "rgba(217,30,54,0.82)" : "rgba(20,86,166,0.85)"}
            stroke={t.collapsed ? "#FFFFFF" : "#4ADE80"}
            strokeWidth={t.collapsed ? 3.5 : 3}
            strokeDasharray={t.collapsed ? "8 5" : undefined}
          />
          <text x={t.x} y={t.y - 2} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill="#FFFFFF">
            {t.id}
          </text>
          <text x={t.x} y={t.y + 20} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={13} fontWeight={700} fill={V10_COLORS.brass}>
            {t.time}
          </text>
        </g>
      ))}
      <text x={745} y={54} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
        LEEWARD ROW (3 OF 4 FELL)
      </text>

      {/* Right Summary Forensic Panel */}
      <rect x={844} y={96} width={366} height={340} rx={10} fill="rgba(10,31,58,0.92)" stroke={V10_COLORS.crimsonPillBg} strokeWidth={2.6} />
      <rect x={862} y={118} width={330} height={46} rx={6} fill={V10_COLORS.crimsonPillBg} />
      <text x={1027} y={148} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={23} fontWeight={700} fill="#FFFFFF">
        NOV 1, 1965 · FERRYBRIDGE C
      </text>
      <text x={1030} y={208} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700} fill={V10_COLORS.brass}>
        +25% WAKE VORTEX AMPLIFICATION
      </text>
      <text x={1030} y={252} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
        10:30 1B → 10:40 1A → 11:20 2A
      </text>
      <text x={1030} y={296} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#38BDF8">
        12.7 CM WALL · 1 REBAR LAYER
      </text>
      <text x={1030} y={346} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={22} fontWeight={700} fill={V10_COLORS.brass}>
        WINDWARD STEEL SNAPPED
      </text>
      <text x={1030} y={396} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="rgba(248,250,253,0.85)">
        3 SHELLS GONE IN 50 MINUTES
      </text>
    </svg>
  );
};

/**
 * 2. RuledStraightRebarSim (Ch02, Ch04, Ch05, Short1):
 * Modes:
 *  - "straight_generators": Proves a curved hyperboloid is generated by 100% STRAIGHT diagonal rods (+α / -α)
 *  - "uplift_vs_double_mat": 1965 Single Central Mesh Snap vs Modern ACI 334.2R Twin Rebar Cages
 */
export const RuledStraightRebarSim: React.FC<{
  mode: "straight_generators" | "uplift_vs_double_mat";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const prog = interpolate(frame, [0, Math.min(68, Math.max(24, durationInFrames - 8))], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const vb = vertical ? "0 0 820 760" : "0 0 1240 560";

  if (mode === "straight_generators") {
    const cx = vertical ? 410 : 450;
    const topY = vertical ? 90 : 76;
    const botY = vertical ? 450 : 482;
    const rTop = vertical ? 156 : 168;
    const rBot = vertical ? 210 : 228;
    const nLines = 18;
    const drawnCount = Math.max(2, Math.round(prog * nLines));

    return (
      <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
        {/* Top & Bottom Structural Circles */}
        <ellipse cx={cx} cy={topY} rx={rTop} ry={22} fill="none" stroke="#FFFFFF" strokeWidth={2.6} />
        <ellipse cx={cx} cy={botY} rx={rBot} ry={28} fill="none" stroke="#FFFFFF" strokeWidth={2.6} />

        {/* Two counter-twisting families of 100% STRAIGHT line segments creating a smooth curved waist! */}
        {Array.from({ length: drawnCount }).map((_, i) => {
          const th = (i / nLines) * Math.PI * 2;
          const twist = 1.18;
          const x1 = cx + Math.cos(th) * rTop;
          const y1 = topY + Math.sin(th) * 22;
          const x2a = cx + Math.cos(th + twist) * rBot;
          const y2a = botY + Math.sin(th + twist) * 28;
          const x2b = cx + Math.cos(th - twist) * rBot;
          const y2b = botY + Math.sin(th - twist) * 28;
          return (
            <g key={i}>
              <line x1={x1} y1={y1} x2={x2a} y2={y2a} stroke={V10_COLORS.brass} strokeWidth={2.5} opacity={0.9} />
              <line x1={x1} y1={y1} x2={x2b} y2={y2b} stroke="#38BDF8" strokeWidth={2.2} opacity={0.82} />
            </g>
          );
        })}

        {vertical ? (
          <g>
            <rect x={60} y={512} width={700} height={212} rx={10} fill="rgba(10,31,58,0.92)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
            <text x={410} y={558} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill={V10_COLORS.brass}>
              100% STRAIGHT DIAGONAL REBAR
            </text>
            <text x={410} y={602} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill="#FFFFFF">
              EVERY POINT = 2 STRAIGHT LINES CROSSING
            </text>
            <text x={410} y={644} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700} fill="#38BDF8">
              NARROW STRAIGHT FORMWORK PLANKS
            </text>
            <text x={410} y={688} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700} fill="#4ADE80">
              CUTS CONCRETE VOLUME NEARLY IN HALF
            </text>
          </g>
        ) : (
          <g>
            <rect x={764} y={88} width={434} height={368} rx={10} fill="rgba(10,31,58,0.92)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
            <text x={981} y={138} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill={V10_COLORS.brass}>
              DOUBLY-RULED SURFACE
            </text>
            <line x1={804} y1={162} x2={1158} y2={162} stroke="rgba(248,250,253,0.28)" strokeWidth={1.5} strokeDasharray="6 6" />
            <text x={981} y={208} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700} fill={V10_COLORS.brass}>
              CLOCKWISE STRAIGHT STEEL BARS
            </text>
            <text x={981} y={248} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700} fill="#38BDF8">
              COUNTER-ANGLED STEEL BARS
            </text>
            <text x={981} y={298} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
              NO CURVED REBAR BENDING REQUIRED
            </text>
            <rect x={796} y={338} width={370} height={54} rx={6} fill={V10_COLORS.crimsonPillBg} />
            <text x={981} y={372} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={24} fontWeight={700} fill="#FFFFFF">
              −50% CONCRETE VS CYLINDER
            </text>
            <text x={981} y={430} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="rgba(248,250,253,0.85)">
              VAN ITERSON &amp; KUYPERS · 1918
            </text>
          </g>
        )}
      </svg>
    );
  }

  // mode === "uplift_vs_double_mat"
  return (
    <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
      {/* Left: 1965 Ferrybridge Single Central Mesh */}
      <rect x={44} y={36} width={546} height={488} rx={10} fill="rgba(10,31,58,0.62)" stroke={V10_COLORS.crimsonPillBg} strokeWidth={2.4} />
      <rect x={68} y={56} width={498} height={46} rx={6} fill={V10_COLORS.crimsonPillBg} />
      <text x={317} y={87} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={23} fontWeight={700} fill="#FFFFFF">
        1965 FERRYBRIDGE · SINGLE CENTRAL MESH
      </text>
      {/* Thin 12.7 cm concrete cross-section with single snapped center bar */}
      <rect x={286} y={136} width={110} height={272} fill="rgba(248,250,253,0.16)" stroke="#FFFFFF" strokeWidth={2.8} />
      <line x1={341} y1={144} x2={341} y2={252} stroke={V10_COLORS.brass} strokeWidth={5} />
      <line x1={341} y1={288} x2={341} y2={400} stroke={V10_COLORS.brass} strokeWidth={5} />
      {/* Jagged fracture crack */}
      <path d="M 286 270 L 320 262 L 341 278 L 364 264 L 396 272" fill="none" stroke={V10_COLORS.crimsonPillBg} strokeWidth={4.5} />
      <ForceVector x1={168} y1={264} x2={168} y2={162} label="UPLIFT TENSION" accent startFrame={6} fontSize={15} />
      <text x={317} y={452} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700} fill={V10_COLORS.brass}>
        12.7 CM SHELL · ~0.15% STEEL
      </text>
      <text x={317} y={488} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
        WINDWARD SKIN TEARS CLEANLY APART
      </text>

      {/* Right: Modern ACI 334.2R Twin Rebar Cages */}
      <rect x={650} y={36} width={546} height={488} rx={10} fill="rgba(10,31,58,0.74)" stroke="#4ADE80" strokeWidth={2.4} />
      <rect x={674} y={56} width={498} height={46} rx={6} fill="rgba(20,86,166,0.95)" stroke={V10_COLORS.brass} strokeWidth={2} />
      <text x={923} y={87} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={23} fontWeight={700} fill={V10_COLORS.brass}>
        MODERN ACI 334.2R · DOUBLE STEEL CAGES
      </text>
      {/* 20cm+ reinforced wall with INNER & OUTER double rebar mats */}
      <rect x={872} y={136} width={158} height={272} fill="rgba(56,189,248,0.18)" stroke="#FFFFFF" strokeWidth={3} />
      {/* Outer mat */}
      <line x1={900} y1={144} x2={900} y2={400} stroke={V10_COLORS.brass} strokeWidth={6} />
      {/* Inner mat */}
      <line x1={1002} y1={144} x2={1002} y2={400} stroke={V10_COLORS.brass} strokeWidth={6} />
      {/* Transverse tie bars connecting both cages */}
      {[178, 228, 278, 328, 378].map((ty) => (
        <g key={ty}>
          <line x1={900} y1={ty} x2={1002} y2={ty} stroke="#38BDF8" strokeWidth={3} />
          <circle cx={900} cy={ty} r={5} fill="#FFFFFF" />
          <circle cx={1002} cy={ty} r={5} fill="#FFFFFF" />
        </g>
      ))}
      <ForceVector x1={748} y1={272} x2={748} y2={166} label="2× STEEL CAGES" startFrame={10} fontSize={14} />
      <text x={923} y={452} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700} fill="#4ADE80">
        INNER + OUTER MATS · ANCHORED V-STRUTS
      </text>
      <text x={923} y={488} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
        GRIPS SHELL EVEN UNDER HAIRLINE CRACKS
      </text>
    </svg>
  );
};

/**
 * 3. EvaporativeLatentHeatSim (Ch03, Short2):
 * Modes:
 *  - "closed_loops": Isolated Turbine Steam Circuit vs Open Cooling Tower Water Circuit (0% smoke/radiation)
 *  - "molar_buoyancy": Molecular weight balance: Dry Air (N2=28, O2=32 -> 29) vs Humid H2O Vapor (18) = LIFT!
 */
export const EvaporativeLatentHeatSim: React.FC<{
  mode: "closed_loops" | "molar_buoyancy";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const pulse = (frame % 36) / 36;
  const vb = vertical ? "0 0 820 760" : "0 0 1240 560";

  if (mode === "closed_loops") {
    return (
      <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
        {/* Left: Sealed Turbine Loop */}
        <rect x={44} y={64} width={440} height={416} rx={10} fill="rgba(10,31,58,0.68)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
        <text x={264} y={110} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={30} fontWeight={700} fill={V10_COLORS.brass}>
          SEALED POWER LOOP
        </text>
        <rect x={112} y={148} width={304} height={84} rx={8} fill="rgba(217,30,54,0.28)" stroke={V10_COLORS.crimsonPillBg} strokeWidth={2} />
        <text x={264} y={198} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill="#FFFFFF">
          BOILER / REACTOR STEAM
        </text>
        <rect x={112} y={272} width={304} height={74} rx={8} fill="rgba(20,86,166,0.85)" stroke="#FFFFFF" strokeWidth={2} />
        <text x={264} y={316} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill="#FFFFFF">
          STEAM TURBINE GENERATOR
        </text>
        <text x={264} y={432} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#4ADE80">
          100% SEALED · NEVER TOUCHES AIR
        </text>

        {/* Center Metal Barrier Wall (Condenser Heat Exchanger) */}
        <rect x={512} y={96} width={216} height={352} rx={10} fill="rgba(10,31,58,0.92)" stroke="#38BDF8" strokeWidth={3} />
        <text x={620} y={142} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={23} fontWeight={700} fill="#38BDF8">
          METAL CONDENSER
        </text>
        {/* Heat-transfer tubes separating circuits */}
        {[196, 246, 296, 346].map((cy) => (
          <line key={cy} x1={542} y1={cy} x2={698} y2={cy} stroke={V10_COLORS.brass} strokeWidth={6} strokeLinecap="round" />
        ))}
        <rect x={526} y={376} width={188} height={46} rx={6} fill={V10_COLORS.crimsonPillBg} />
        <text x={620} y={405} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#FFFFFF">
          HEAT ONLY · NO MIX
        </text>

        {/* Right: Separate Cooling Tower Water Circuit */}
        <rect x={756} y={64} width={440} height={416} rx={10} fill="rgba(10,31,58,0.68)" stroke="#38BDF8" strokeWidth={2.4} />
        <text x={976} y={110} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={30} fontWeight={700} fill="#38BDF8">
          SEPARATE TOWER WATER
        </text>
        <path
          d="M 880 148 Q 908 252 842 386 L 1110 386 Q 1044 252 1072 148 Z"
          fill="rgba(56,189,248,0.22)"
          stroke="#FFFFFF"
          strokeWidth={3}
        />
        <text x={976} y={292} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={24} fontWeight={700} fill="#FFFFFF">
          PURE H2O MIST
        </text>
        <text x={976} y={334} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
          42°C → 30°C BASIN
        </text>
        <text x={976} y={432} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
          ZERO SMOKE · ZERO RADIATION
        </text>
      </svg>
    );
  }

  // mode === "molar_buoyancy" (works in both 16:9 and stacked 9:16 for Short2!)
  const floatDy = Math.round(Math.sin(pulse * Math.PI * 2) * 10);
  if (vertical) {
    return (
      <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
        {/* Top panel: Heavy Dry Air */}
        <rect x={44} y={28} width={732} height={310} rx={10} fill="rgba(10,31,58,0.64)" stroke="rgba(248,250,253,0.36)" strokeWidth={2} />
        <text x={410} y={76} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill="#FFFFFF">
          COOL DRY OUTDOOR AIR · HEAVY
        </text>
        <circle cx={224} cy={186} r={58} fill="rgba(248,250,253,0.16)" stroke="#FFFFFF" strokeWidth={3} />
        <text x={224} y={180} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={24} fontWeight={700} fill="#FFFFFF">N2</text>
        <text x={224} y={208} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>28 G/MOL</text>

        <circle cx={416} cy={186} r={62} fill="rgba(248,250,253,0.16)" stroke="#FFFFFF" strokeWidth={3} />
        <text x={416} y={180} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={24} fontWeight={700} fill="#FFFFFF">O2</text>
        <text x={416} y={208} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>32 G/MOL</text>

        <rect x={534} y={146} width={206} height={82} rx={8} fill="rgba(20,86,166,0.9)" stroke={V10_COLORS.line} strokeWidth={2} />
        <text x={637} y={182} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">AVG MASS</text>
        <text x={637} y={214} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill={V10_COLORS.brass}>29 G/MOL</text>

        <text x={410} y={302} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700} fill="rgba(248,250,253,0.85)">
          SINKS &amp; PUSHES INWARD THROUGH BASE V-STRUTS
        </text>

        {/* Bottom panel: Light Humid Vapor */}
        <rect x={44} y={376} width={732} height={352} rx={10} fill="rgba(10,31,58,0.78)" stroke="#38BDF8" strokeWidth={2.6} />
        <text x={410} y={424} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill="#38BDF8">
          WARM HUMID TOWER AIR · LIGHTER!
        </text>
        <g transform={`translate(0, ${floatDy})`}>
          <circle cx={274} cy={556} r={58} fill="rgba(56,189,248,0.34)" stroke="#38BDF8" strokeWidth={3.4} />
          <text x={274} y={550} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={24} fontWeight={700} fill="#FFFFFF">H2O</text>
          <text x={274} y={578} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.brass}>18 G/MOL</text>
        </g>
        <ForceVector x1={126} y1={630} x2={126} y2={486} label="BUOYANCY" startFrame={6} fontSize={15} />
        <rect x={378} y={482} width={370} height={154} rx={8} fill={V10_COLORS.crimsonPillBg} />
        <text x={563} y={530} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={28} fontWeight={700} fill="#FFFFFF">
          38% LIGHTER MOLECULE
        </text>
        <text x={563} y={572} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.brass}>
          25 TONS/SEC SKYWARD
        </text>
        <text x={563} y={612} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
          ZERO ELECTRIC FANS
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
      {/* Left: Dry Ambient Air (Heavy) */}
      <rect x={44} y={42} width={536} height={476} rx={10} fill="rgba(10,31,58,0.62)" stroke="rgba(248,250,253,0.35)" strokeWidth={2} />
      <text x={312} y={92} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill="#FFFFFF">
        DRY OUTDOOR AIR · 29 G/MOL
      </text>
      <circle cx={206} cy={250} r={62} fill="rgba(248,250,253,0.16)" stroke="#FFFFFF" strokeWidth={3} />
      <text x={206} y={244} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={26} fontWeight={700} fill="#FFFFFF">N2</text>
      <text x={206} y={274} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>28 G/MOL</text>

      <circle cx={408} cy={250} r={68} fill="rgba(248,250,253,0.16)" stroke="#FFFFFF" strokeWidth={3} />
      <text x={408} y={244} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={26} fontWeight={700} fill="#FFFFFF">O2</text>
      <text x={408} y={274} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>32 G/MOL</text>

      <ForceVector x1={312} y1={356} x2={312} y2={444} label="DENSE · SINKS INWARD" startFrame={8} fontSize={17} />

      {/* Right: Warm Humid Water Vapor (Lighter -> Rockets Up!) */}
      <rect x={660} y={42} width={536} height={476} rx={10} fill="rgba(10,31,58,0.76)" stroke="#38BDF8" strokeWidth={2.6} />
      <text x={928} y={92} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill="#38BDF8">
        WATER VAPOR · 18 G/MOL
      </text>
      <g transform={`translate(0, ${floatDy})`}>
        <circle cx={856} cy={246} r={60} fill="rgba(56,189,248,0.34)" stroke="#38BDF8" strokeWidth={3.4} />
        <text x={856} y={240} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={26} fontWeight={700} fill="#FFFFFF">H2O</text>
        <text x={856} y={270} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>18 G/MOL</text>
      </g>
      <ForceVector x1={1046} y1={352} x2={1046} y2={156} label="BUOYANT LIFT" accent startFrame={10} fontSize={17} />

      <rect x={718} y={418} width={420} height={62} rx={8} fill={V10_COLORS.crimsonPillBg} />
      <text x={928} y={456} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={28} fontWeight={700} fill="#FFFFFF">
        25 TONS/SEC · ZERO FANS
      </text>
    </svg>
  );
};

/**
 * 4. WindVortexBucklingSim (Ch05):
 * Modes:
 *  - "ovalization_ring": Top-down circular lip squashing into an oval under +1.0 nose push & -1.55 flank suction
 *  - "reverse_golf_ribs": Supercritical Re ~ 10^8 smooth concrete vs 3cm vertical ribs (-30% peak outward suction!)
 */
export const WindVortexBucklingSim: React.FC<{
  mode: "ovalization_ring" | "reverse_golf_ribs";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const prog = interpolate(frame, [0, Math.min(64, Math.max(24, durationInFrames - 8))], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const vb = vertical ? "0 0 820 760" : "0 0 1240 560";

  if (mode === "ovalization_ring") {
    const ovalRx = 114 - Math.round(24 * prog);
    const ovalRy = 114 + Math.round(28 * prog);
    return (
      <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
        {/* Left: Unstiffened rim squashing into oval */}
        <rect x={44} y={36} width={546} height={488} rx={10} fill="rgba(10,31,58,0.62)" stroke={V10_COLORS.crimsonPillBg} strokeWidth={2.4} />
        <text x={317} y={82} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={28} fontWeight={700} fill="#FFFFFF">
          UNSTIFFENED RIM · OVALIZATION
        </text>
        {/* Original round reference circle */}
        <circle cx={354} cy={284} r={110} fill="none" stroke="rgba(248,250,253,0.35)" strokeWidth={2} strokeDasharray="7 6" />
        {/* Squashed oval under wind + flank suction */}
        <ellipse cx={354} cy={284} rx={ovalRx} ry={ovalRy} fill="rgba(217,30,54,0.22)" stroke={V10_COLORS.crimsonPillBg} strokeWidth={4.5} />
        <ForceVector x1={74} y1={284} x2={228} y2={284} label="+1.0 PUSH" accent startFrame={6} fontSize={16} />
        <ForceVector x1={354} y1={174} x2={354} y2={114} label="−1.55 SUCTION" accent startFrame={12} fontSize={16} />
        <ForceVector x1={354} y1={394} x2={354} y2={456} label="−1.55 SUCTION" accent labelPlacement="below" startFrame={12} fontSize={16} />

        {/* Right: Thickened Cornice Stiffening Ring holds round */}
        <rect x={650} y={36} width={546} height={488} rx={10} fill="rgba(10,31,58,0.74)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
        <text x={923} y={82} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={27} fontWeight={700} fill={V10_COLORS.brass}>
          CORNICE STIFFENING RING · LOCKED
        </text>
        <circle cx={972} cy={284} r={110} fill="rgba(56,189,248,0.18)" stroke={V10_COLORS.brass} strokeWidth={12} />
        <circle cx={972} cy={284} r={100} fill="none" stroke="#FFFFFF" strokeWidth={2} />
        <ForceVector x1={676} y1={284} x2={836} y2={284} label="STORM GUST" startFrame={8} fontSize={16} />
        <rect x={708} y={442} width={430} height={54} rx={6} fill="rgba(20,86,166,0.92)" stroke={V10_COLORS.brass} strokeWidth={2} />
        <text x={923} y={476} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
          TOP RIM STAYS CIRCULAR UNDER GALES
        </text>
      </svg>
    );
  }

  // mode === "reverse_golf_ribs" (Supercritical Re ~ 10^8 physics: ribs roughen/thicken BL -> earlier separation -> -30% peak flank suction!)
  return (
    <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
      {/* Left: Smooth Concrete (Re ~ 10^8 — flow hugs TOO tightly, huge suction!) */}
      <rect x={44} y={36} width={546} height={488} rx={10} fill="rgba(10,31,58,0.62)" stroke={V10_COLORS.crimsonPillBg} strokeWidth={2.4} />
      <text x={317} y={82} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={26} fontWeight={700} fill="#FFFFFF">
        SMOOTH SHELL · SUPERCRITICAL RE 10⁸
      </text>
      <circle cx={322} cy={276} r={96} fill="rgba(248,250,253,0.14)" stroke="#FFFFFF" strokeWidth={3.4} />
      {/* Streamlines clinging tight past 90 deg -> accelerating -> giant suction zone */}
      <DrawOnPath d="M 88 232 C 190 232, 232 146, 354 156 C 420 162, 466 218, 540 232" startFrame={4} durFrames={26} weight="hero" color={V10_COLORS.crimsonPillBg} />
      <DrawOnPath d="M 88 320 C 190 320, 232 406, 354 396 C 420 390, 466 334, 540 320" startFrame={4} durFrames={26} weight="hero" color={V10_COLORS.crimsonPillBg} />
      <rect x={110} y={418} width={414} height={82} rx={8} fill={V10_COLORS.crimsonPillBg} />
      <text x={317} y={454} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={24} fontWeight={700} fill="#FFFFFF">
        FAST ATTACHED FLANK FLOW
      </text>
      <text x={317} y={486} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
        EXTREME SUCTION PEAK · CP ≈ −1.55
      </text>

      {/* Right: 3cm Vertical Ribs (Thickens BL -> Earlier Separation -> -30% Suction!) */}
      <rect x={650} y={36} width={546} height={488} rx={10} fill="rgba(10,31,58,0.74)" stroke="#4ADE80" strokeWidth={2.4} />
      <text x={923} y={82} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={25} fontWeight={700} fill={V10_COLORS.brass}>
        3 CM VERTICAL RIBS · REVERSE GOLF BALL
      </text>
      <circle cx={928} cy={276} r={96} fill="rgba(56,189,248,0.18)" stroke={V10_COLORS.brass} strokeWidth={3.4} />
      {/* 24 visible perimeter 3cm rib ticks around shell circumference */}
      {Array.from({ length: 24 }).map((_, k) => {
        const a = (k / 24) * Math.PI * 2;
        return (
          <line
            key={k}
            x1={928 + Math.cos(a) * 95}
            y1={276 + Math.sin(a) * 95}
            x2={928 + Math.cos(a) * 106}
            y2={276 + Math.sin(a) * 106}
            stroke={V10_COLORS.brass}
            strokeWidth={3.2}
          />
        );
      })}
      {/* Streamlines separating slightly earlier into calm wider wake */}
      <DrawOnPath d="M 694 232 C 796 232, 836 154, 926 146 C 1010 138, 1084 150, 1152 162" startFrame={8} durFrames={26} weight="hero" color="#4ADE80" />
      <DrawOnPath d="M 694 320 C 796 320, 836 398, 926 406 C 1010 414, 1084 402, 1152 390" startFrame={8} durFrames={26} weight="hero" color="#4ADE80" />
      <rect x={710} y={418} width={426} height={82} rx={8} fill="rgba(20,86,166,0.94)" stroke="#4ADE80" strokeWidth={2.2} />
      <text x={923} y={454} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={24} fontWeight={700} fill="#4ADE80">
        EARLIER BOUNDARY SEPARATION
      </text>
      <text x={923} y={486} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
        −30% PEAK OUTWARD FLANK SUCTION
      </text>
    </svg>
  );
};
