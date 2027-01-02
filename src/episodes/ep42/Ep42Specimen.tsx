import React from "react";
import {
  SpecimenStage,
  SvgHaloText,
  SvgLabelPill,
  formatBlueprintCaps,
} from "../../components/v10";

export const EP42_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "wedge_lock", label: "WEDGE LOCK", metric: "6.0 MPa CRUSH" },
  { id: "spoon_heel", label: "20° SPOON + HEEL", metric: "0.7 MPa · ±7° ROLL" },
  { id: "air_curtain", label: "AIR CURTAIN", metric: "6 m · -50% DRAG" },
  { id: "stern_azipods", label: "STERN AZIPODS", metric: "45 MW · 7.2 kn" },
];

/**
 * Recurring 4-Stage Polar Icebreaker Architecture Specimen Spine (`1240x540`).
 * Mounted across Ch02, Ch03, Ch04, Ch05 with strictly increasing `activeStageIndex` [0, 1, 2, 3].
 * Zero-Defect v12.6 Invariants: bare specimenCode="BPE-42", >=15px SVG text, solid SvgLabelPill captions.
 */
export const renderEp42SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const hullHeel = stageIndex >= 1 ? Math.sin(progress * Math.PI * 4) * 6 : 0;
  const bubbleRise = (progress * 110) % 44;
  const propSpin = (progress * 360) % 360;

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Upper Technical Datum */}
      <line x1={76} y1={32} x2={1164} y2={32} stroke="rgba(125,211,252,0.42)" strokeWidth={1.5} strokeDasharray="10 6" />
      <SvgHaloText
        x={620}
        y={21}
        text={formatBlueprintCaps(
          stageIndex === 0
            ? "STAGE 1 · SHARP KNIFE BOW WEDGE TRAP (6.0 MPa COMPRESSION vs 0.7 MPa FLEXURE)"
            : stageIndex === 1
              ? "STAGE 2 · 20° SPOON STEM + 11° FLARE + 1,000 t ACTIVE HEELING TANKS"
              : stageIndex === 2
                ? "STAGE 3 · 500 μm INERTA 160 EPOXY + 6 m UNDERWATER AIR-BUBBLER CURTAIN"
                : "STAGE 4 · DOUBLE-ACTING STERN-FIRST 45 MW AZIPOD ICE-MILLING PODS",
        )}
        fontSize={16}
        fill="#BAE6FD"
      />

      {/* Twin Separated Top Status Pills */}
      <SvgLabelPill
        x={276}
        y={68}
        text={formatBlueprintCaps(
          stageIndex === 0
            ? "CRUSH: 6.0 MPa (CONCRETE)"
            : stageIndex === 1
              ? "STEM RAMP: 75° -> 20°"
              : stageIndex === 2
                ? "SNOW DRAG: 70% RESISTANCE"
                : "BOW-FIRST: 2.5 kn STALL",
        )}
        tone={stageIndex === 0 ? "crimson" : "cyan"}
        fontSize={16}
      />
      <SvgLabelPill
        x={964}
        y={68}
        text={formatBlueprintCaps(
          stageIndex === 0
            ? "BEND: 0.7 MPa (8× WEAKER)"
            : stageIndex === 1
              ? "1,000 t PUMP · 45 s ROLL"
              : stageIndex === 2
                ? "AIR PLUME: -50% FRICTION"
                : "STERN-FIRST: 7.2 kn (3×)",
        )}
        tone={stageIndex === 0 ? "brass" : stageIndex === 3 ? "brass" : "navy"}
        fontSize={16}
      />

      {/* Main Architectural Frame */}
      <rect
        x={84}
        y={104}
        width={1072}
        height={358}
        rx={8}
        fill="#08162B"
        stroke="rgba(125,211,252,0.5)"
        strokeWidth={2}
      />

      {/* 4 Architectural Stage Bays */}
      {[
        { x: 112, w: 238, title: "1. WEDGE TRAP", sub: "6.0 MPa LOCK" },
        { x: 372, w: 238, title: "2. 20° SPOON", sub: "CLIMB & SNAP" },
        { x: 632, w: 238, title: "3. AIR CURTAIN", sub: "-50% SNOW DRAG" },
        { x: 892, w: 238, title: "4. STERN PODS", sub: "3 × 15 MW MILL" },
      ].map((bay, idx) => {
        const active = idx === stageIndex;
        const unlocked = idx <= stageIndex;
        return (
          <g key={bay.title}>
            <rect
              x={bay.x}
              y={124}
              width={bay.w}
              height={284}
              rx={6}
              fill={active ? "rgba(30,64,118,0.62)" : unlocked ? "rgba(15,38,71,0.55)" : "rgba(10,22,40,0.45)"}
              stroke={active ? "#F5C84B" : unlocked ? "#38BDF8" : "rgba(148,163,184,0.32)"}
              strokeWidth={active ? 2.8 : 1.5}
            />
            <SvgHaloText
              x={bay.x + bay.w / 2}
              y={154}
              text={formatBlueprintCaps(bay.title)}
              fontSize={16}
              fill={active ? "#F5C84B" : unlocked ? "#FFFFFF" : "#94A3B8"}
            />
            <SvgHaloText
              x={bay.x + bay.w / 2}
              y={390}
              text={formatBlueprintCaps(bay.sub)}
              fontSize={15}
              fill={active ? "#BAE6FD" : "#94A3B8"}
            />
          </g>
        );
      })}

      {/* Bay 0: Sharp V-Wedge Clamped in Sea Ice */}
      <g opacity={stageIndex >= 0 ? 1 : 0.4}>
        <rect x={128} y={248} width={68} height={34} rx={4} fill="#38BDF8" fillOpacity={0.35} stroke="#BAE6FD" strokeWidth={2} />
        <rect x={266} y={248} width={68} height={34} rx={4} fill="#38BDF8" fillOpacity={0.35} stroke="#BAE6FD" strokeWidth={2} />
        <polygon points="231,208 264,296 198,296" fill="#D91E36" stroke="#FFFFFF" strokeWidth={2} />
        <line x1={144} y1={265} x2={200} y2={265} stroke="#F5C84B" strokeWidth={4} />
        <line x1={318} y1={265} x2={262} y2={265} stroke="#F5C84B" strokeWidth={4} />
        <SvgHaloText x={231} y={338} text={formatBlueprintCaps("VISE CLAMP")} fontSize={15} fill="#FFFFFF" />
      </g>

      {/* Bay 1: 20° Spoon Bow Climbing & Bending Slab */}
      <g opacity={stageIndex >= 1 ? 1 : 0.35} transform={`rotate(${hullHeel * 0.4} 491 268)`}>
        <path d="M402,262 L528,262 L582,282 L582,306 L402,286 Z" fill="#38BDF8" fillOpacity={0.35} stroke="#BAE6FD" strokeWidth={2} />
        <path d="M396,204 L518,204 L554,238 Q500,268 418,264 L396,244 Z" fill="#D91E36" stroke="#FFFFFF" strokeWidth={2.2} />
        <path d="M498,268 L484,294 L506,304" fill="none" stroke="#F5C84B" strokeWidth={3.2} />
        <SvgHaloText x={491} y={342} text={formatBlueprintCaps("20° RAMP -> SNAP")} fontSize={15} fill="#F5C84B" />
      </g>

      {/* Bay 2: Underwater Air-Bubbler Curtain & Inerta 160 */}
      <g opacity={stageIndex >= 2 ? 1 : 0.35}>
        <path d="M680,214 L822,214 L812,306 Q751,334 690,306 Z" fill="#1E3A5F" stroke="#F5C84B" strokeWidth={2.4} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <circle cx={674 - i * 3} cy={306 - ((bubbleRise + i * 18) % 72)} r={5.5} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={1.2} />
            <circle cx={828 + i * 3} cy={306 - ((bubbleRise + i * 18) % 72)} r={5.5} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={1.2} />
          </g>
        ))}
        <SvgHaloText x={751} y={266} text={formatBlueprintCaps("6 m AIR")} fontSize={16} fill="#FFFFFF" />
        <SvgHaloText x={751} y={352} text={formatBlueprintCaps("μ: 0.25 -> 0.09")} fontSize={15} fill="#BAE6FD" />
      </g>

      {/* Bay 3: Double-Acting Stern 360° Azipod Thruster */}
      <g opacity={stageIndex >= 3 ? 1 : 0.35}>
        <path d="M922,212 L1098,212 L1080,254 L940,254 Z" fill="#D91E36" stroke="#FFFFFF" strokeWidth={2} />
        <rect x={998} y={254} width={26} height={36} fill="#94A3B8" stroke="#FFFFFF" strokeWidth={1.6} />
        <rect x={956} y={288} width={104} height={30} rx={15} fill="#1E3A5F" stroke="#F5C84B" strokeWidth={2.4} />
        <g transform={`translate(1068, 303) rotate(${propSpin})`}>
          <line x1={0} y1={-22} x2={0} y2={22} stroke="#F5C84B" strokeWidth={6} strokeLinecap="round" />
          <line x1={-16} y1={0} x2={16} y2={0} stroke="#F5C84B" strokeWidth={5} strokeLinecap="round" />
        </g>
        <SvgHaloText x={1011} y={354} text={formatBlueprintCaps("180° ASTERN")} fontSize={15} fill="#F5C84B" />
      </g>

      {/* Bottom Spine Telemetry Pill */}
      <SvgLabelPill
        x={620}
        y={500}
        text={formatBlueprintCaps(
          stageIndex === 0
            ? "SHARP WEDGE BOWS TRIGGER 6.0 MPa CRUSHING & SIDE-WALL VISE LOCK"
            : stageIndex === 1
              ? "20° SPOON STEM FLIPS THRUST DOWNWARD · 1,000 t HEEL TANKS BREAK GRIP"
              : stageIndex === 2
                ? "INERTA 160 EPOXY + 6 m AIR BUBBLERS CUT WET-SNOW FRICTION BY 50%"
                : "DOUBLE-ACTING STERN + 45 MW AZIPODS MILL 2.1 m ICE AT 7.2 kn ASTERN",
        )}
        tone="navy"
        fontSize={16}
      />
    </svg>
  );
};
