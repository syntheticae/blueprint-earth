import React from "react";
import {
  SpecimenSpine,
  type SpecimenStage,
  SvgHaloText,
  SvgLabelPill,
  V10_FONTS,
  formatBlueprintCaps,
} from "../../components/v10";

export const EP43_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "footing", label: "FOUNDATION FOOTING", metric: "400\u00A0t · 10+\u00A0MN·m" },
  { id: "climbing_collar", label: "CLIMBING COLLAR", metric: "300\u00A0bar · 3.5\u00A0m" },
  { id: "slewing_turntable", label: "SLEWING TURNTABLE", metric: "2\u00A0m RING · −75% WIND" },
  { id: "counter_jib", label: "70\u00A0m COUNTER-JIB", metric: "20\u00A0t · ±1.5\u00A0MN·m" },
  { id: "roof_core_exit", label: "ROOF CORE EXIT", metric: "80\u00A0t -> 15\u00A0t -> 2\u00A0t" },
];

type StageRowSpec = {
  idx: number;
  title: string;
  elevation: string;
  detail: string;
  badge: string;
  craneY: number;
  rowY: number;
};

const STAGE_ROWS: StageRowSpec[] = [
  {
    idx: 4,
    title: "05 · ROOF CORE EXIT",
    elevation: "+300\u00A0m",
    detail: "25\u00A0m CORE · 15\u00A0t -> 2\u00A0t HOIST",
    badge: "FREIGHT LIFT",
    craneY: 132,
    rowY: 122,
  },
  {
    idx: 3,
    title: "04 · 70\u00A0m COUNTER-JIB",
    elevation: "+200\u00A0m",
    detail: "20\u00A0t BALLAST · −1.5\u00A0MN·m PRE-LOAD",
    badge: "±1.5\u00A0MN·m",
    craneY: 176,
    rowY: 186,
  },
  {
    idx: 2,
    title: "03 · SLEWING TURNTABLE",
    elevation: "+196\u00A0m",
    detail: "2\u00A0m CROSS-ROLLER · FREE-SLEW MODE",
    badge: "−75% TORQUE",
    craneY: 232,
    rowY: 250,
  },
  {
    idx: 1,
    title: "02 · CLIMBING COLLAR",
    elevation: "+185\u00A0m",
    detail: "300\u00A0bar / 20\u00A0cm RAM · 3.5\u00A0m LIFT",
    badge: "96\u00A0t THRUST",
    craneY: 298,
    rowY: 314,
  },
  {
    idx: 0,
    title: "01 · FOUNDATION FOOTING",
    elevation: "−2.5\u00A0m",
    detail: "8×8×2.5\u00A0m (160\u00A0m³) + 40\u00A0m TIE-INS",
    badge: "400\u00A0t ANCHOR",
    craneY: 406,
    rowY: 378,
  },
];

const STAGE_SUMMARIES = [
  "400\u00A0t REINFORCED BEDROCK FOOTING & 40\u00A0m TIE-IN COLLARS RESIST 10+\u00A0MN·m OVERTURNING",
  "ONE 300\u00A0bar HYDRAULIC PISTON JACKS 80\u00A0t UNBOLTED 3.5\u00A0m TO INSERT FRESH LATTICE MAST",
  "2\u00A0m CROSS-ROLLER SLEWING RING UNLOCKS IN 150\u00A0km/h GALES TO CUT WIND TORQUE 75%",
  "20\u00A0t REAR CONCRETE BALLAST SWINGS BENDING −1.5 -> +1.5\u00A0MN·m (HALF PEAK MAST STRESS)",
  "INTERNAL 25\u00A0m CORE CLIMBER EXITS VIA 15\u00A0t DERRICK -> 2\u00A0t HOIST -> FREIGHT ELEVATOR",
] as const;

/**
 * Recurring 5-Stage Vertical Tower Crane Elevation Specimen Blueprint (`1240x540`).
 * Supports strictly increasing `activeStageIndex` across 0..4 with Signal Crimson active indicator.
 * Zero-Defect v12.6 Invariants: bare specimenCode="BPE-43", >=15px SVG text, SI-safe formatBlueprintCaps.
 */
export const renderEp43SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const safeIdx = Math.max(0, Math.min(4, stageIndex));
  const pulse = 0.5 + 0.5 * Math.sin(progress * Math.PI * 6);
  const ramLift = safeIdx >= 1 ? Math.sin(progress * Math.PI) * 14 : 0;
  const activeRow = STAGE_ROWS.find((r) => r.idx === safeIdx) ?? STAGE_ROWS[4];

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%", display: "block" }}>
      {/* Upper Technical Datum */}
      <line x1={68} y1={30} x2={1172} y2={30} stroke="rgba(125,211,252,0.44)" strokeWidth={1.6} strokeDasharray="10 6" />
      <SvgHaloText
        x={620}
        y={19}
        text={formatBlueprintCaps(`200\u00A0m TOP-SLEWING SELF-CLIMBING CRANE · STAGE 0${safeIdx + 1} OF 05`)}
        fontSize={16}
        fill="#BAE6FD"
      />

      {/* Main Blueprint Elevation Container */}
      <rect
        x={68}
        y={46}
        width={1104}
        height={422}
        rx={10}
        fill="#0A2042"
        stroke="rgba(125,211,252,0.52)"
        strokeWidth={2.2}
      />

      {/* Left Architectural Crane Tower Elevation Bay (x: 88..460) */}
      <rect
        x={88}
        y={64}
        width={376}
        height={386}
        rx={8}
        fill="#0E2C59"
        stroke="rgba(125,211,252,0.34)"
        strokeWidth={1.6}
      />
      <SvgHaloText
        x={276}
        y={88}
        text={formatBlueprintCaps("CRANE ELEVATION · 2\u00A0m MAST")}
        fontSize={16}
        fill="#F5C84B"
      />

      {/* Faint Skyscraper Core Silhouette Behind Crane */}
      <rect
        x={338}
        y={128}
        width={106}
        height={292}
        fill="rgba(56,189,248,0.10)"
        stroke="rgba(186,230,253,0.38)"
        strokeWidth={1.6}
        strokeDasharray="6 5"
      />
      {[166, 206, 246, 286, 326, 366].map((fy) => (
        <line
          key={fy}
          x1={338}
          y1={fy}
          x2={444}
          y2={fy}
          stroke="rgba(186,230,253,0.24)"
          strokeWidth={1.2}
        />
      ))}

      {/* Building Tie-In Collars (every 40 m above 60 m) */}
      {[256, 336].map((ty) => (
        <line
          key={ty}
          x1={258}
          y1={ty}
          x2={338}
          y2={ty}
          stroke={safeIdx === 0 ? "#F5C84B" : "#38BDF8"}
          strokeWidth={4.5}
          strokeLinecap="round"
        />
      ))}

      {/* Stage 0: 400 t Bedrock Concrete Footing (8x8x2.5 m) */}
      <rect
        x={152}
        y={392}
        width={186}
        height={32}
        rx={3}
        fill={safeIdx === 0 ? "#D91E36" : "#1E3A5F"}
        stroke={safeIdx === 0 ? "#FFFFFF" : "#7DD3FC"}
        strokeWidth={safeIdx === 0 ? 3 : 2}
      />
      <line x1={116} y1={424} x2={446} y2={424} stroke="#7DD3FC" strokeWidth={2.2} />
      {[178, 212, 278, 312].map((ax) => (
        <line key={ax} x1={ax} y1={414} x2={ax} y2={438} stroke="#F5C84B" strokeWidth={3} />
      ))}

      {/* Slender 2 m Lattice Mast Column */}
      <rect x={226} y={196} width={38} height={196} fill="none" stroke="#F5C84B" strokeWidth={3} />
      {[206, 232, 258, 284, 310, 336, 362].map((my) => (
        <g key={my}>
          <line x1={226} y1={my} x2={264} y2={my + 24} stroke="#F5C84B" strokeWidth={1.8} />
          <line x1={264} y1={my} x2={226} y2={my + 24} stroke="#F5C84B" strokeWidth={1.8} />
        </g>
      ))}

      {/* Stage 1: Telescoping Hydraulic Climbing Collar */}
      <g transform={`translate(0, ${-ramLift.toFixed(1)})`}>
        <rect
          x={214}
          y={274}
          width={62}
          height={48}
          rx={4}
          fill={safeIdx === 1 ? "rgba(217,30,54,0.88)" : "rgba(15,62,126,0.92)"}
          stroke={safeIdx === 1 ? "#FFFFFF" : "#38BDF8"}
          strokeWidth={safeIdx === 1 ? 3 : 2.2}
        />
        {/* Chrome 300-bar Ram Cylinder */}
        <rect x={200} y={280} width={10} height={38} rx={3} fill="#E2E8F0" stroke="#F5C84B" strokeWidth={1.5} />
        {/* Side Monorail Bay */}
        <rect x={276} y={282} width={34} height={30} rx={3} fill="rgba(245,200,75,0.22)" stroke="#F5C84B" strokeWidth={2} />
      </g>

      {/* Stage 2: 2 m Cross-Roller Slewing Ring Turntable */}
      <rect
        x={218}
        y={220}
        width={54}
        height={22}
        rx={4}
        fill={safeIdx === 2 ? "#D91E36" : "#334155"}
        stroke={safeIdx === 2 ? "#FFFFFF" : "#38BDF8"}
        strokeWidth={safeIdx === 2 ? 3 : 2.2}
      />

      {/* Stage 3: 70 m Main Jib + 20 t Rear Counter-Jib + Cathead A-Frame */}
      {/* Cathead A-frame */}
      <polygon
        points="245,126 224,186 266,186"
        fill="none"
        stroke={safeIdx === 3 ? "#FFFFFF" : "#F5C84B"}
        strokeWidth={3}
      />
      {/* Pendant steel tie-rods */}
      <line x1={245} y1={130} x2={124} y2={178} stroke="#BAE6FD" strokeWidth={2.2} />
      <line x1={245} y1={130} x2={418} y2={178} stroke="#BAE6FD" strokeWidth={2.2} />
      {/* Rear Counter-Jib + 20 t Concrete Ballast */}
      <rect
        x={116}
        y={174}
        width={126}
        height={18}
        rx={2}
        fill={safeIdx === 3 ? "#D91E36" : "#F5C84B"}
        stroke="#FFFFFF"
        strokeWidth={1.6}
      />
      <rect x={118} y={182} width={38} height={30} rx={2} fill="#CBD5E1" stroke="#FFFFFF" strokeWidth={2} />
      {/* 70 m Horizontal Main Boom */}
      <rect
        x={242}
        y={172}
        width={194}
        height={20}
        rx={2}
        fill={safeIdx === 3 ? "#D91E36" : "rgba(245,200,75,0.88)"}
        stroke="#FFFFFF"
        strokeWidth={1.6}
      />
      {/* Hook Trolley */}
      <rect x={372} y={192} width={18} height={10} fill="#38BDF8" />
      <line x1={381} y1={202} x2={381} y2={236} stroke="#FFFFFF" strokeWidth={2} />
      <circle cx={381} cy={240} r={5} fill="#F5C84B" />

      {/* Stage 4: Rooftop Recovery Derrick Silhouette */}
      <g opacity={safeIdx >= 4 ? 1 : 0.45}>
        <rect
          x={366}
          y={114}
          width={48}
          height={14}
          rx={2}
          fill={safeIdx === 4 ? "#D91E36" : "#38BDF8"}
          stroke="#FFFFFF"
          strokeWidth={1.8}
        />
        <line x1={388} y1={114} x2={426} y2={92} stroke={safeIdx === 4 ? "#FFFFFF" : "#38BDF8"} strokeWidth={3.5} />
      </g>

      {/* Active Signal Crimson Reticle & Connecting Datum Line */}
      <circle
        cx={245}
        cy={activeRow.craneY}
        r={14 + pulse * 8}
        fill="none"
        stroke="#D91E36"
        strokeWidth={3.2}
        opacity={0.92 - pulse * 0.35}
      />
      <circle cx={245} cy={activeRow.craneY} r={8} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2.5} />
      <line
        x1={255}
        y1={activeRow.craneY}
        x2={486}
        y2={activeRow.rowY + 26}
        stroke="#D91E36"
        strokeWidth={2.8}
        strokeDasharray="8 5"
      />

      {/* Right 5-Stage Architectural Anatomy Stack (x: 486..1152) */}
      <SvgHaloText
        x={819}
        y={88}
        text={formatBlueprintCaps("5-STAGE VERTICAL CLIMBING ANATOMY")}
        fontSize={17}
        fill="#BAE6FD"
      />

      {STAGE_ROWS.map((row) => {
        const isActive = row.idx === safeIdx;
        const isUnlocked = row.idx <= safeIdx;
        return (
          <g key={row.idx}>
            <rect
              x={486}
              y={row.rowY}
              width={666}
              height={54}
              rx={7}
              fill={
                isActive
                  ? "rgba(217,30,54,0.22)"
                  : isUnlocked
                    ? "rgba(20,86,166,0.46)"
                    : "rgba(10,24,48,0.58)"
              }
              stroke={isActive ? "#D91E36" : isUnlocked ? "#38BDF8" : "rgba(148,163,184,0.34)"}
              strokeWidth={isActive ? 3 : 1.6}
            />
            {/* Active Signal Crimson Status Strip */}
            <rect
              x={486}
              y={row.rowY}
              width={10}
              height={54}
              rx={3}
              fill={isActive ? "#D91E36" : isUnlocked ? "#38BDF8" : "#475569"}
            />
            {/* Elevation Datum */}
            <text
              x={504}
              y={row.rowY + 33}
              fill={isActive ? "#F5C84B" : "#7DD3FC"}
              fontFamily={V10_FONTS.mono}
              fontSize={16}
              fontWeight={700}
            >
              {formatBlueprintCaps(row.elevation)}
            </text>
            {/* Stage Name & Technical Detail */}
            <text
              x={588}
              y={row.rowY + 23}
              fill="#FFFFFF"
              fontFamily={V10_FONTS.mono}
              fontSize={16}
              fontWeight={800}
            >
              {formatBlueprintCaps(row.title)}
            </text>
            <text
              x={588}
              y={row.rowY + 45}
              fill={isActive ? "#FEF08A" : "#BAE6FD"}
              fontFamily={V10_FONTS.mono}
              fontSize={15}
              fontWeight={600}
            >
              {formatBlueprintCaps(row.detail)}
            </text>
            {/* Right Metric Pill */}
            <SvgLabelPill
              x={1062}
              y={row.rowY + 27}
              text={row.badge}
              tone={isActive ? "crimson" : isUnlocked ? "cyan" : "navy"}
              fontSize={15}
              width={162}
            />
          </g>
        );
      })}

      {/* Bottom Spine Telemetry Summary Pill */}
      <SvgLabelPill
        x={620}
        y={506}
        text={STAGE_SUMMARIES[safeIdx]}
        tone="navy"
        fontSize={16}
      />
    </svg>
  );
};

export interface Ep43SpecimenSpineProps {
  activeStageIndex: number;
  stressLevel?: number;
  vertical?: boolean;
  specimenName?: string;
}

const DEFAULT_STRESS_BY_STAGE = [0.42, 0.78, 0.88, 0.56, 0.34] as const;

/**
 * Convenience 5-Stage SpecimenSpine wrapper for Ep43 chapters.
 * Note: Chapters may also mount `<SpecimenSpine specimenCode="BPE-43" ... stages={EP43_SPECIMEN_STAGES} renderSpecimenSvg={renderEp43SpecimenSvg} />`
 * directly so static `<SpecimenSpine` progression audits detect every chapter's activeStageIndex.
 */
export const Ep43SpecimenSpine: React.FC<Ep43SpecimenSpineProps> = ({
  activeStageIndex,
  stressLevel,
  vertical = false,
  specimenName = "SELF-CLIMBING TOWER CRANE",
}) => {
  const safeIdx = Math.max(0, Math.min(EP43_SPECIMEN_STAGES.length - 1, activeStageIndex));
  const resolvedStress = stressLevel ?? DEFAULT_STRESS_BY_STAGE[safeIdx] ?? 0.5;

  return (
    <SpecimenSpine
      specimenCode="BPE-43"
      specimenName={specimenName}
      stages={EP43_SPECIMEN_STAGES}
      activeStageIndex={safeIdx}
      stressLevel={resolvedStress}
      renderSpecimenSvg={renderEp43SpecimenSvg}
      vertical={vertical}
    />
  );
};
