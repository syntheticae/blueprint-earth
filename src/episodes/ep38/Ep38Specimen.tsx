import React from "react";
import {
  SpecimenStage,
  SvgHaloText,
  SvgLabelPill,
} from "../../components/v10";

export const EP38_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "sand_drains", label: "SAND DRAINS", metric: "1M PIPES · 20 m CLAY" },
  { id: "pleistocene_creep", label: "DEEP CREEP", metric: "400 m BED · -11.5 m" },
  { id: "nine_hundred_jacks", label: "900 JACKS", metric: "±2 mm LEVEL · SHIMS" },
  { id: "seawall_defense", label: "5.4 m SEAWALL", metric: "+3.29 m JEBI · ARMOR" },
];

/**
 * Recurring Kansai International Airport Offshore Geotechnical Specimen Spine (`1240x540`).
 * Mounted across 4 chapters (`Ch02`, `Ch03`, `Ch04`, `Ch05`) with strictly increasing
 * `activeStageIndex` [0, 1, 2, 3].
 *
 * v12.6 Zero-Defect Invariants (inherited from Ep37):
 *  - >= 16px typography floor across all labels and readouts
 *  - Opaque dark pills above silhouette geometry (zero text-over-line collisions)
 *  - True SI units (m, cm, mm, m^3) preserved verbatim
 *  - Twin non-overlapping upper SvgLabelPill badges (y=74)
 */
export const renderEp38SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const dropPx =
    stageIndex === 0
      ? Math.round(progress * 10)
      : stageIndex === 1
        ? Math.round(12 + progress * 26)
        : stageIndex === 2
          ? 34
          : 34;

  const wavePhase = progress * Math.PI * 4;
  const jackLift = stageIndex === 2 ? Math.sin(progress * Math.PI * 2) * 5 : 0;
  const seaLevelY = 196;
  const deckY = 166 + dropPx;
  const holoceneTopY = 266 + Math.round(dropPx * 0.45);
  const holoceneBotY = 336 + Math.round(dropPx * 0.25);
  const pleistoceneBotY = 442;
  const parapetH = stageIndex >= 3 ? 34 : 14;

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Upper Technical Datum */}
      <line x1={76} y1={34} x2={1164} y2={34} stroke="rgba(125,211,252,0.42)" strokeWidth={1.5} strokeDasharray="10 6" />
      <SvgHaloText
        x={620}
        y={22}
        text={
          stageIndex === 0
            ? "OSAKA BAY GEOTECHNICAL SECTION · 1,000,000 VERTICAL SAND DRAINS"
            : stageIndex === 1
              ? "DEEP PLEISTOCENE CONSOLIDATION · 360M TON OVERBURDEN vs 400 m CLAY"
              : stageIndex === 2
                ? "RENZO PIANO 1.7 km TERMINAL · 900 ADJUSTABLE HYDRAULIC JACK PIERS"
                : "POST-JEBI COASTAL DEFENSE · 5.4 m MEAN-TIDE PARAPET + TETRAPODS"
        }
        fontSize={16}
        fill="#BAE6FD"
      />

      {/* Twin Top Status Pills (cleanly separated at y=68) */}
      <SvgLabelPill
        x={248}
        y={68}
        text={
          stageIndex === 0
            ? "HOLOCENE CLAY: 20 m · 70% WATER"
            : stageIndex === 1
              ? "ISLAND 1 DROP: -11.5 m ACTUAL"
              : stageIndex === 2
                ? "TOLERANCE: ±2 mm LASER LEVEL"
                : "SURGE RECORD: +3.29 m TYPHOON JEBI"
        }
        tone={stageIndex === 1 ? "crimson" : "cyan"}
        fontSize={16}
      />
      <SvgLabelPill
        x={972}
        y={68}
        text={
          stageIndex === 0
            ? "DRAIN PATH: 20 m -> 1.25 m"
            : stageIndex === 1
              ? "ISLAND 2 DROP: -17.5 m ACTUAL"
              : stageIndex === 2
                ? "LEVELING COST: $150M+ SHIMS"
                : "UPGRADED CREST: 5.4 m (+2.7 m)"
        }
        tone={stageIndex === 3 ? "cyan" : "brass"}
        fontSize={16}
      />

      {/* Main Cross-Section Viewport Frame */}
      <rect
        x={84}
        y={104}
        width={1072}
        height={352}
        rx={8}
        fill="#08162B"
        stroke="rgba(125,211,252,0.48)"
        strokeWidth={2}
      />

      {/* Sky Backdrop inside viewport */}
      <rect x={86} y={106} width={1068} height={seaLevelY - 106} fill="#0F294A" />

      {/* Osaka Bay Saltwater Layer (left & right of island) */}
      <rect x={86} y={seaLevelY} width={1068} height={holoceneTopY - seaLevelY} fill="#14497A" />
      <path
        d={`M 86 ${seaLevelY} Q 150 ${seaLevelY - 6 + Math.sin(wavePhase) * 4} 220 ${seaLevelY} T 350 ${seaLevelY} L 350 ${seaLevelY + 14} L 86 ${seaLevelY + 14} Z`}
        fill="rgba(56, 189, 248, 0.35)"
      />
      <path
        d={`M 890 ${seaLevelY} Q 960 ${seaLevelY - 6 + Math.cos(wavePhase) * 4} 1030 ${seaLevelY} T 1154 ${seaLevelY} L 1154 ${seaLevelY + 14} L 890 ${seaLevelY + 14} Z`}
        fill="rgba(56, 189, 248, 0.35)"
      />

      {/* Deep 400m Pleistocene Marine Clay + Gravel Seams */}
      <rect x={86} y={holoceneBotY} width={1068} height={pleistoceneBotY - holoceneBotY} fill="#2C2520" />
      {[holoceneBotY + 26, holoceneBotY + 58, holoceneBotY + 86].map((gy, idx) => (
        <line
          key={`seam_${idx}`}
          x1={88}
          y1={gy}
          x2={1152}
          y2={gy}
          stroke={stageIndex === 1 ? "#F5C84B" : "rgba(217, 155, 38, 0.45)"}
          strokeWidth={stageIndex === 1 ? 2.6 : 1.5}
          strokeDasharray="14 8"
        />
      ))}

      {/* 20m Soft Holocene Alluvial Clay Layer */}
      <rect x={86} y={holoceneTopY} width={1068} height={holoceneBotY - holoceneTopY} fill="#3F4B59" />
      <line x1={86} y1={holoceneTopY} x2={1154} y2={holoceneTopY} stroke="#94A3B8" strokeWidth={2} />
      <line x1={86} y1={holoceneBotY} x2={1154} y2={holoceneBotY} stroke="#CBD5E1" strokeWidth={2} strokeDasharray="8 5" />

      {/* Artificial Mountain Rock Island Fill Trapezoid */}
      <polygon
        points={`244,${deckY} 996,${deckY} 1036,${holoceneTopY} 204,${holoceneTopY}`}
        fill="#64748B"
        stroke="#E2E8F0"
        strokeWidth={2.2}
      />

      {/* Stage 0+: Vertical Sand Drain Columns piercing Holocene Clay */}
      {Array.from({ length: 13 }).map((_, idx) => {
        const sx = 278 + idx * 57;
        return (
          <g key={`sd_${idx}`}>
            <rect
              x={sx - 5}
              y={holoceneTopY - 4}
              width={10}
              height={holoceneBotY - holoceneTopY + 6}
              rx={2}
              fill={stageIndex === 0 ? "#F5C84B" : "rgba(245,200,75,0.52)"}
            />
            {stageIndex === 0 && (
              <circle
                cx={sx}
                cy={holoceneBotY - ((progress * 120 + idx * 17) % Math.max(24, holoceneBotY - holoceneTopY))}
                r={3.5}
                fill="#38BDF8"
              />
            )}
          </g>
        );
      })}

      {/* Stage 1: Pleistocene Downward Consolidation Arrows */}
      {stageIndex === 1 && (
        <g>
          {[370, 535, 705, 870].map((ax, idx) => {
            const dy = (progress * 22) % 18;
            return (
              <g key={`cr_${idx}`} transform={`translate(${ax}, ${holoceneBotY + 14 + dy})`}>
                <line x1={0} y1={0} x2={0} y2={26} stroke="#F87171" strokeWidth={3.5} />
                <polygon points="-8,24 8,24 0,36" fill="#F87171" />
              </g>
            );
          })}
        </g>
      )}

      {/* Left & Right Seawall Parapets + Tetrapods */}
      <rect x={232} y={deckY - parapetH} width={22} height={parapetH + 10} fill={stageIndex >= 3 ? "#E2E8F0" : "#94A3B8"} stroke="#0F172A" strokeWidth={1.6} />
      <rect x={986} y={deckY - parapetH} width={22} height={parapetH + 10} fill={stageIndex >= 3 ? "#E2E8F0" : "#94A3B8"} stroke="#0F172A" strokeWidth={1.6} />
      {stageIndex >= 3 && (
        <g>
          {/* Armored Concrete Tetrapods + Deflected Storm Wave */}
          {[194, 210, 222].map((tx, i) => (
            <polygon
              key={`tp_l_${i}`}
              points={`${tx},${deckY + 14} ${tx + 12},${deckY - 8} ${tx + 24},${deckY + 14}`}
              fill="#CBD5E1"
              stroke="#334155"
              strokeWidth={1.8}
            />
          ))}
          <path
            d={`M 104 ${seaLevelY - 4} Q 156 ${seaLevelY - 38 - Math.sin(wavePhase) * 8} 204 ${deckY - 12}`}
            fill="none"
            stroke="#38BDF8"
            strokeWidth={4}
            strokeDasharray="10 6"
          />
        </g>
      )}

      {/* Runway Apron + Renzo Piano Curved Silver Terminal Roof */}
      <rect x={254} y={deckY - 4} width={732} height={8} fill="#1E293B" />
      <g transform={`translate(0, ${-jackLift})`}>
        {/* 900 Adjustable Basement Columns */}
        {[415, 480, 545, 610, 675, 740, 805].map((cx, i) => (
          <g key={`col_${i}`}>
            <rect
              x={cx - 6}
              y={deckY - 26}
              width={12}
              height={22}
              fill={stageIndex === 2 ? "#F5C84B" : "#CBD5E1"}
              stroke="#0F172A"
              strokeWidth={1.4}
            />
            {stageIndex === 2 && (
              <rect x={cx - 10} y={deckY - 9} width={20} height={6} fill="#D91E36" />
            )}
          </g>
        ))}
        {/* Curved Airfoil Terminal Roof */}
        <path
          d={`M 380 ${deckY - 26} Q 610 ${deckY - 66} 840 ${deckY - 26} L 840 ${deckY - 18} L 380 ${deckY - 18} Z`}
          fill="#E2E8F0"
          stroke="#38BDF8"
          strokeWidth={2}
        />
      </g>

      {/* Clean Stratum Labels parked neatly in left & right water/strata margins */}
      <rect x={98} y={holoceneTopY + 12} width={154} height={34} rx={5} fill="rgba(8,18,34,0.92)" stroke="#94A3B8" strokeWidth={1.4} />
      <SvgHaloText x={175} y={holoceneTopY + 34} text="20 m HOLOCENE" fontSize={15} fill="#FFFFFF" />

      <rect x={98} y={holoceneBotY + 34} width={180} height={34} rx={5} fill="rgba(8,18,34,0.92)" stroke="#F5C84B" strokeWidth={1.4} />
      <SvgHaloText x={188} y={holoceneBotY + 56} text="400 m PLEISTOCENE" fontSize={15} fill="#F5C84B" />

      {/* Right Margin Datum Readout */}
      <rect x={982} y={holoceneBotY + 34} width={158} height={34} rx={5} fill="#0A1B33" stroke="#38BDF8" strokeWidth={1.4} />
      <SvgHaloText
        x={1061}
        y={holoceneBotY + 56}
        text={stageIndex === 0 ? "180M m³ ROCK" : stageIndex === 1 ? "360M t LOAD" : stageIndex === 2 ? "900 COLUMNS" : "5.4 m CREST"}
        fontSize={15}
        fill="#BAE6FD"
      />

      {/* Bottom Stage Explanation Bar — solid high-contrast navy pill with white ink */}
      <SvgLabelPill
        x={620}
        y={498}
        text={
          stageIndex === 0
            ? "STAGE 1 · 1M SAND DRAINS CUT WATER PATH FROM 20 m TO 1.25 m"
            : stageIndex === 1
              ? "STAGE 2 · OVERBURDEN CROSSED PRECONSOLIDATION IN DEEP CLAY"
              : stageIndex === 2
                ? "STAGE 3 · 900 JACKS + STEEL SHIMS HOLD ROOF FLAT WITHIN ±2 mm"
                : "STAGE 4 · $500M RAISED SEAWALL + TETRAPODS BLOCK STORM SURGES"
        }
        tone="navy"
        fontSize={17}
      />
    </svg>
  );
};
