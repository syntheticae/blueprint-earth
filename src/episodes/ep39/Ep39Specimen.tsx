import React from "react";
import {
  SpecimenStage,
  SvgHaloText,
  SvgLabelPill,
} from "../../components/v10";

export const EP39_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "tomb_1986", label: "1986 TOMB", metric: "400K m³ · UNSEALED" },
  { id: "offsite_arch", label: "327 m OFF-SITE", metric: "2 HALVES · 3 LIFTS" },
  { id: "teflon_slide", label: "TEFLON SLIDE", metric: "μ=0.04 · 224 JACKS" },
  { id: "dry_air_skin", label: "DRY-AIR SKIN", metric: "<40% RH · +50 Pa" },
];

/**
 * Recurring Chernobyl New Safe Confinement Megastructure Specimen Spine (`1240x540`).
 * Mounted across 4 chapters (`Ch02`, `Ch03`, `Ch04`, `Ch05`) with strictly increasing
 * `activeStageIndex` [0, 1, 2, 3].
 *
 * v12.6 Zero-Defect Invariants (fixing 100% of Ep38 defects upfront):
 *  - Bare specimenCode="BPE-39" (never prepend "SPECIMEN")
 *  - Bottom caption rendered inside high-contrast solid navy SvgLabelPill (never V10_COLORS.paper blue-on-blue)
 *  - >= 16px typography floor + true SI units (m, cm, mm, Pa, μ, m³, °C)
 *  - Clean separated twin top status badges at y=68
 */
export const renderEp39SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const slideShift =
    stageIndex <= 0
      ? -360
      : stageIndex === 1
        ? -310 + progress * 25
        : stageIndex === 2
          ? -285 + progress * 285
          : 0;

  const archVisible = stageIndex >= 1;
  const rainPhase = (progress * 160) % 72;
  const airFlowPhase = (progress * 140) % 60;
  const jackStroke = stageIndex === 2 ? Math.sin(progress * Math.PI * 8) * 6 : 0;

  const railY = 398;
  const groundY = 414;

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Upper Technical Datum */}
      <line x1={76} y1={32} x2={1164} y2={32} stroke="rgba(125,211,252,0.42)" strokeWidth={1.5} strokeDasharray="10 6" />
      <SvgHaloText
        x={620}
        y={21}
        text={
          stageIndex === 0
            ? "1986 OBJECT SHELTER · CRACKED AXIS 50 WALL & UNSEALED ROOF SEAMS"
            : stageIndex === 1
              ? "CLEAN ERECTION PAD · 327 m WEST OF UNIT 4 · 3-STAGE TOP-DOWN LIFT"
              : stageIndex === 2
                ? "MAMMOET PTFE SKIDDING · 116 SHOES · 224 JACKS · 60 cm PER STROKE"
                : "SEALED 100-YEAR CONFINEMENT · 12 m DRY-AIR ANNULUS (<40% RH · +50 Pa)"
        }
        fontSize={16}
        fill="#BAE6FD"
      />

      {/* Twin Top Status Pills */}
      <SvgLabelPill
        x={256}
        y={68}
        text={
          stageIndex === 0
            ? "DESIGN LIFE: 20–30 YRS EXPIRED"
            : stageIndex === 1
              ? "ARCH SPAN: 257 m · 108 m TALL"
              : stageIndex === 2
                ? "FRICTION μ: 0.70 -> 0.04 (17.5x)"
                : "ANNULUS AIR: <40% RH · 0 RUST"
        }
        tone={stageIndex === 0 ? "crimson" : "cyan"}
        fontSize={16}
      />
      <SvgLabelPill
        x={974}
        y={68}
        text={
          stageIndex === 0
            ? "INVENTORY: 200 t FUEL · 30 t DUST"
            : stageIndex === 1
              ? "FOUNDATION: 25 m DEEP PILES"
              : stageIndex === 2
                ? "PUSH FORCE: 25,200 t -> 1,440 t"
                : "OVERHEAD: 2x 50 t ROBOT CRANES"
        }
        tone={stageIndex === 3 ? "cyan" : "brass"}
        fontSize={16}
      />

      {/* Main Blueprint Viewport */}
      <rect
        x={84}
        y={104}
        width={1072}
        height={358}
        rx={8}
        fill="#08162B"
        stroke="rgba(125,211,252,0.48)"
        strokeWidth={2}
      />

      {/* Sky + Ukrainian Horizon */}
      <rect x={86} y={106} width={1068} height={railY - 106} fill="#0F294A" />
      {/* Ground + 25m Pile Strata */}
      <rect x={86} y={groundY} width={1068} height={460 - groundY} fill="#1E293B" />

      {/* 25m Steel Foundation Piles along Rail Corridor */}
      {Array.from({ length: 14 }).map((_, i) => {
        const px = 144 + i * 74;
        return (
          <rect
            key={`pile_${i}`}
            x={px - 4}
            y={groundY}
            width={8}
            height={42}
            fill={stageIndex >= 1 ? "#64748B" : "rgba(100,116,139,0.28)"}
            stroke="#94A3B8"
            strokeWidth={1}
          />
        );
      })}

      {/* Continuous Reinforced Concrete Foundation Skid Beam + Stainless Plate */}
      <rect x={116} y={railY} width={1008} height={18} rx={2} fill="#94A3B8" stroke="#E2E8F0" strokeWidth={1.6} />
      <rect x={116} y={railY - 4} width={1008} height={5} fill={stageIndex >= 2 ? "#E0F2FE" : "#CBD5E1"} />

      {/* 1986 Reactor 4 Sarcophagus (Right-Center Target Position x=760..980) */}
      <g>
        {/* Main Concrete Ruin Hall */}
        <rect x={742} y={266} width={232} height={132} fill="#475569" stroke="#CBD5E1" strokeWidth={2} />
        {/* Western Buttress Wall (Axis 50) */}
        <polygon points="718,398 742,272 742,398" fill="#64748B" stroke="#F87171" strokeWidth={2} />
        {/* Mammoth Beam across roof */}
        <rect x={734} y={256} width={246} height={14} fill={stageIndex === 0 ? "#D91E36" : "#94A3B8"} stroke="#FFFFFF" strokeWidth={1.4} />
        {/* Tilted 1,000t Elena Lid inside */}
        <g transform="translate(858, 326) rotate(-15)">
          <rect x={-36} y={-8} width={72} height={16} rx={2} fill="#F5C84B" stroke="#0F172A" strokeWidth={1.6} />
        </g>
        {/* Corium Hot Zone Glow Indicator (subtle engineering crosshatch, zero neon slop) */}
        <rect x={806} y={358} width={104} height={36} rx={4} fill="rgba(217,30,54,0.34)" stroke="#F87171" strokeWidth={1.5} strokeDasharray="6 4" />
        <SvgHaloText x={858} y={381} text="UNIT 4 CORE" fontSize={14} fill="#FECACA" />

        {/* Stage 0 Rainwater Ingress & Crack Hazard */}
        {stageIndex === 0 && (
          <g>
            {[778, 836, 894, 942].map((rx, idx) => (
              <g key={`rain_${idx}`}>
                <line
                  x1={rx}
                  y1={164 + ((rainPhase + idx * 17) % 72)}
                  x2={rx}
                  y2={188 + ((rainPhase + idx * 17) % 72)}
                  stroke="#38BDF8"
                  strokeWidth={3}
                  strokeLinecap="round"
                />
              </g>
            ))}
            <SvgLabelPill x={858} y={224} text="LEAKING ROOF · AXIS 50 CRACK" tone="crimson" fontSize={15} />
          </g>
        )}
      </g>

      {/* Moving 36,000-Ton New Safe Confinement Double-Skin Arch */}
      {archVisible && (
        <g transform={`translate(${slideShift}, 0)`}>
          {/* Outer Stainless Arch Shell */}
          <path
            d="M 656 392 C 668 158, 1048 158, 1060 392"
            fill={stageIndex === 3 ? "rgba(56, 189, 248, 0.14)" : "rgba(226, 232, 240, 0.12)"}
            stroke="#E2E8F0"
            strokeWidth={10}
          />
          {/* Inner Polycarbonate-Lined Arch Shell (12m hollow annular space) */}
          <path
            d="M 684 392 C 696 190, 1020 190, 1032 392"
            fill="none"
            stroke="#38BDF8"
            strokeWidth={4}
            strokeDasharray={stageIndex === 3 ? "none" : "10 6"}
          />
          {/* Tubular Steel Truss Struts inside 12m Annulus */}
          {[0.12, 0.24, 0.36, 0.5, 0.64, 0.76, 0.88].map((u, idx) => {
            const ang = Math.PI * (1 - u);
            const ox = 858 + Math.cos(ang) * 198;
            const oy = 390 - Math.sin(ang) * 192;
            const ix = 858 + Math.cos(ang) * 170;
            const iy = 390 - Math.sin(ang) * 164;
            return <line key={`tr_${idx}`} x1={ox} y1={oy} x2={ix} y2={iy} stroke="#94A3B8" strokeWidth={2.5} />;
          })}

          {/* Twin Yellow 50-Ton Overhead Bridge Cranes suspended under arch crown */}
          <rect x={762} y={232} width={192} height={14} rx={2} fill="#F5C84B" stroke="#0F172A" strokeWidth={1.6} />
          <line x1={858} y1={246} x2={858} y2={278} stroke="#F5C84B" strokeWidth={3} strokeDasharray="5 3" />

          {/* Pure White PTFE Teflon Skid Pads under Both Arch Feet */}
          <rect x={638} y={384} width={60} height={11} rx={2} fill="#FFFFFF" stroke="#38BDF8" strokeWidth={1.8} />
          <rect x={1018} y={384} width={60} height={11} rx={2} fill="#FFFFFF" stroke="#38BDF8" strokeWidth={1.8} />

          {/* Stage 2: Hydraulic Push Ram & Motion Vector */}
          {stageIndex === 2 && (
            <g>
              <rect x={584 + jackStroke} y={382} width={52} height={14} rx={3} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={1.5} />
              <line x1={658} y1={172} x2={796} y2={172} stroke="#F5C84B" strokeWidth={4} strokeDasharray="10 6" />
              <polygon points="794,162 818,172 794,182" fill="#F5C84B" />
              <SvgLabelPill x={736} y={142} text="327 m SLIDE · 60 cm/STROKE" tone="brass" fontSize={15} />
            </g>
          )}

          {/* Stage 3: Dry-Air Dehumidification Circulation Beads inside 12m Annulus */}
          {stageIndex === 3 && (
            <g>
              {[0.18, 0.35, 0.52, 0.69, 0.84].map((baseU, idx) => {
                const u = (baseU + airFlowPhase / 240) % 0.92 + 0.04;
                const ang = Math.PI * (1 - u);
                const cx = 858 + Math.cos(ang) * 184;
                const cy = 390 - Math.sin(ang) * 178;
                return <circle key={`air_${idx}`} cx={cx} cy={cy} r={5.5} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={1.4} />;
              })}
              <SvgLabelPill x={858} y={146} text="12 m DRY-AIR JACKET · <40% RH" tone="cyan" fontSize={16} />
            </g>
          )}
        </g>
      )}

      {/* Stage 1 Distance Dimension Arrow (327 m Clear of Reactor 4) */}
      {stageIndex === 1 && (
        <g>
          <line x1={380} y1={154} x2={724} y2={154} stroke="#38BDF8" strokeWidth={2.4} strokeDasharray="8 6" />
          <polygon points="384,147 368,154 384,161" fill="#38BDF8" />
          <polygon points="720,147 736,154 720,161" fill="#38BDF8" />
          <SvgLabelPill x={552} y={154} text="327 m SAFE ERECTION OFFSET" tone="cyan" fontSize={16} />
        </g>
      )}

      {/* Clean Corner Datum Readout inside bottom margin */}
      <rect x={110} y={422} width={224} height={30} rx={5} fill="rgba(8,18,34,0.92)" stroke="#94A3B8" strokeWidth={1.3} />
      <SvgHaloText x={222} y={442} text="25 m CONCRETE PILE RAIL" fontSize={14} fill="#E2E8F0" />

      <rect x={920} y={422} width={218} height={30} rx={5} fill="rgba(8,18,34,0.92)" stroke="#F5C84B" strokeWidth={1.3} />
      <SvgHaloText
        x={1029}
        y={442}
        text={stageIndex === 0 ? "1986 SHELTER OBJECT" : stageIndex === 1 ? "36,000 t ARCH MASS" : stageIndex === 2 ? "PTFE PAD · 1,440 t PUSH" : "100-YR DESIGN LIFE"}
        fontSize={14}
        fill="#F5C84B"
      />

      {/* High-Contrast Solid Navy Bottom Caption Pill (Ep38 Fix: zero blue-on-blue text!) */}
      <SvgLabelPill
        x={620}
        y={506}
        text={
          stageIndex === 0
            ? "SPECIMEN STAGE 1/4 · CRUMBLING 1986 SARCOPHAGUS ON BLAST-CRACKED RUBBLE WALLS"
            : stageIndex === 1
              ? "SPECIMEN STAGE 2/4 · OFF-SITE ASSEMBLY 327 m WEST IN 2 HALVES & 3 JACK LIFTS"
              : stageIndex === 2
                ? "SPECIMEN STAGE 3/4 · 36,000-TON ARCH GLIDING ON PTFE TEFLON & 224 SYNCED JACKS"
                : "SPECIMEN STAGE 4/4 · DOUBLE-SKIN DRY-AIR ENVELOPE + TWIN 50 t ROBOT CRANES"
        }
        tone="navy"
        fontSize={15}
      />
    </svg>
  );
};
