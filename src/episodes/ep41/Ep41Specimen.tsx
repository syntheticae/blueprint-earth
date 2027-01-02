import React from "react";
import {
  SpecimenStage,
  SvgHaloText,
  SvgLabelPill,
  formatBlueprintCaps,
} from "../../components/v10";

export const EP41_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "pinhole_fail", label: "PINHOLE TRAP", metric: "0 FLOW -> 200 bar" },
  { id: "force_balance", label: "F = P × A BRAIN", metric: "707 N · 100:1 AREA" },
  { id: "balanced_depth", label: "BALANCED 2-STAGE", metric: "0 N DRIFT · 30 m" },
  { id: "ice_and_tandem", label: "OIL & TANDEM", metric: "-40 °C · SLAM-SHUT" },
];

/**
 * Recurring 4-Stage Pressure Regulator Architecture Specimen Spine (`1240x540`).
 * Mounted across 4 chapters (`Ch02`, `Ch03`, `Ch04`, `Ch05`) with strictly increasing
 * `activeStageIndex` [0, 1, 2, 3].
 *
 * v12.6 Zero-Defect Invariants:
 *  - Bare specimenCode="BPE-41" (never prepend "SPECIMEN")
 *  - High-contrast solid navy/crimson/brass SvgLabelPill captions (zero pink borders/text)
 *  - formatBlueprintCaps preserving exact SI units (bar, mm, mm², N, °C, m)
 */
export const renderEp41SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const diaphragmBob = Math.sin(progress * Math.PI * 6) * 8;
  const poppetShift = stageIndex >= 1 ? diaphragmBob * 0.55 : 0;
  const flowDash = (progress * 180) % 28;
  const depthDrop = stageIndex >= 2 ? Math.sin(progress * Math.PI) * 26 : 0;

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Upper Technical Datum */}
      <line x1={76} y1={32} x2={1164} y2={32} stroke="rgba(125,211,252,0.42)" strokeWidth={1.5} strokeDasharray="10 6" />
      <SvgHaloText
        x={620}
        y={21}
        text={formatBlueprintCaps(
          stageIndex === 0
            ? "STAGE 1 · FIXED PINHOLE ORIFICE (STATIC EQUALIZATION BACK TO 200 bar)"
            : stageIndex === 1
              ? "STAGE 2 · 30 mm DIAPHRAGM vs 3 mm POPPET (707 N NEGATIVE FEEDBACK)"
              : stageIndex === 2
                ? "STAGE 3 · HOLLOW BALANCED STEM (+141 N - 141 N = 0 N) + AMBIENT DEPTH"
                : "STAGE 4 · SILICONE-OIL ANTI-FREEZE CHAMBER & WORKER + MONITOR TANDEM",
        )}
        fontSize={16}
        fill="#BAE6FD"
      />

      {/* Twin Separated Top Status Pills */}
      <SvgLabelPill
        x={272}
        y={68}
        text={formatBlueprintCaps(
          stageIndex === 0
            ? "NO FLOW -> FRICTION = 0"
            : stageIndex === 1
              ? "AREA RATIO: 707 mm² / 7 mm²"
              : stageIndex === 2
                ? "TANK DRIFT: 1.8 bar -> 0.0 bar"
                : "THROAT CHILL: 5 °C -> -40 °C",
        )}
        tone={stageIndex === 0 ? "crimson" : "cyan"}
        fontSize={16}
      />
      <SvgLabelPill
        x={968}
        y={68}
        text={formatBlueprintCaps(
          stageIndex === 0
            ? "HOSE SPIKES TO 200 bar"
            : stageIndex === 1
              ? "ZERO WIRES · ZERO CHIPS"
              : stageIndex === 2
                ? "AT 30 m DEPTH -> 4 bar AIR"
                : "DUAL VALVE + SLAM-SHUT",
        )}
        tone={stageIndex === 0 ? "crimson" : "brass"}
        fontSize={16}
      />

      {/* Main Architectural Stage Frame */}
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

      {/* 4 Architectural Bay Columns Showing Progressive Engineering Solutions */}
      {[
        { x: 112, w: 238, title: "1. PINHOLE", sub: "STATIC 200 bar" },
        { x: 372, w: 238, title: "2. DIAPHRAGM", sub: "707 N BALANCE" },
        { x: 632, w: 238, title: "3. BALANCED", sub: "2-STAGE · 30 m" },
        { x: 892, w: 238, title: "4. FAIL-SAFE", sub: "OIL + MONITOR" },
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
              y={152}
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

      {/* Bay 0: Cracked Pinhole Valve Equalizing to Redline */}
      <g opacity={stageIndex >= 0 ? 1 : 0.4}>
        <rect x={136} y={248} width={80} height={36} rx={4} fill="#1E3A5F" stroke="#F5C84B" strokeWidth={2.2} />
        <rect x={246} y={248} width={80} height={36} rx={4} fill="#7F1D1D" stroke="#D91E36" strokeWidth={2.2} />
        <polygon points="216,248 246,262 246,270 216,284" fill="#D99B26" />
        <line
          x1={142}
          y1={266}
          x2={320}
          y2={266}
          stroke="#F5C84B"
          strokeWidth={3}
          strokeDasharray="8 6"
          strokeDashoffset={-flowDash}
        />
        <SvgHaloText x={176} y={232} text={formatBlueprintCaps("200 bar")} fontSize={14} fill="#F5C84B" />
        <SvgHaloText x={286} y={232} text={formatBlueprintCaps("-> 200 bar")} fontSize={14} fill="#FFFFFF" />
      </g>

      {/* Bay 1: Spring + 30mm Diaphragm + 3mm Poppet Force Balance */}
      <g opacity={stageIndex >= 1 ? 1 : 0.35}>
        {/* Steel Spring Coils */}
        <path
          d={`M464,184 L518,196 L464,208 L518,220 L464,232 L518,${244 + poppetShift}`}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth={4}
          strokeLinejoin="round"
        />
        {/* 30 mm Diaphragm */}
        <rect
          x={414}
          y={246 + poppetShift}
          width={154}
          height={14}
          rx={7}
          fill="#38BDF8"
          stroke="#FFFFFF"
          strokeWidth={2}
        />
        {/* Brass Poppet Pin */}
        <rect x={484} y={260 + poppetShift} width={14} height={46} fill="#D99B26" stroke="#FEF08A" strokeWidth={1.6} />
        <rect x={464} y={306 + poppetShift} width={54} height={14} rx={3} fill="#D99B26" stroke="#FEF08A" strokeWidth={1.8} />
        <SvgHaloText x={491} y={348} text={formatBlueprintCaps("707 N = 707 N")} fontSize={14} fill="#BAE6FD" />
      </g>

      {/* Bay 2: Hollow Balanced Stem + 2-Stage Ocean Ambient Depth */}
      <g opacity={stageIndex >= 2 ? 1 : 0.35}>
        {/* Hollow Balanced Stem Cross-Section */}
        <rect x={718} y={196} width={66} height={122} rx={8} fill="#1E3A5F" stroke="#38BDF8" strokeWidth={2.2} />
        <rect x={744} y={182} width={14} height={150} fill="#D99B26" stroke="#FEF08A" strokeWidth={1.6} />
        <line x1={751} y1={188} x2={751} y2={326} stroke="#08162B" strokeWidth={4} />
        {/* Opposing +141N / -141N Arrows */}
        <line x1={676} y1={222 + depthDrop * 0.2} x2={714} y2={222 + depthDrop * 0.2} stroke="#F5C84B" strokeWidth={3.2} />
        <line x1={826} y1={292 - depthDrop * 0.2} x2={788} y2={292 - depthDrop * 0.2} stroke="#38BDF8" strokeWidth={3.2} />
        <SvgHaloText x={751} y={352} text={formatBlueprintCaps("+141 N - 141 N = 0")} fontSize={14} fill="#F5C84B" />
      </g>

      {/* Bay 3: Silicone Oil Seal + Worker/Monitor Tandem */}
      <g opacity={stageIndex >= 3 ? 1 : 0.35}>
        <rect x={922} y={206} width={76} height={72} rx={8} fill="#0F3E7E" stroke="#38BDF8" strokeWidth={2.4} />
        <rect x={1024} y={206} width={76} height={72} rx={8} fill="#0F3E7E" stroke="#F5C84B" strokeWidth={2.4} />
        <line
          x1={998}
          y1={242}
          x2={1024}
          y2={242}
          stroke="#FFFFFF"
          strokeWidth={4}
        />
        <SvgHaloText x={960} y={248} text={formatBlueprintCaps("MON")} fontSize={16} fill="#38BDF8" />
        <SvgHaloText x={1062} y={248} text={formatBlueprintCaps("WORK")} fontSize={16} fill="#F5C84B" />
        <rect x={942} y={302} width={138} height={34} rx={6} fill="#D91E36" />
        <SvgHaloText x={1011} y={325} text={formatBlueprintCaps("SLAM-SHUT")} fontSize={15} fill="#FFFFFF" />
      </g>

      {/* Bottom Spine Telemetry Pill */}
      <SvgLabelPill
        x={620}
        y={500}
        text={formatBlueprintCaps(
          stageIndex === 0
            ? "FIXED ORIFICES EQUALIZE TO FULL TANK PRESSURE WHEN FLOW STOPS"
            : stageIndex === 1
              ? "30 mm DIAPHRAGM AMPLIFIES 10 bar AIR TO BALANCE A 707 N STEEL SPRING"
              : stageIndex === 2
                ? "BALANCED STEM ZEROES TANK DRIFT · AMBIENT SEA PRESSURE TRACKS 30 m DEPTH"
                : "SILICONE SEAL BLOCKS -40 °C ICE · WORKER + MONITOR STOPS OVER-PRESSURE",
        )}
        tone="navy"
        fontSize={16}
      />
    </svg>
  );
};
