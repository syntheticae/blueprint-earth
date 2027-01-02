import React from "react";
import {
  SpecimenStage,
  SvgHaloText,
  SvgLabelPill,
  formatBlueprintCaps,
} from "../../components/v10";

export const EP40_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "brass_gimbal", label: "SPINNING WHEEL", metric: "2 kg · 20,000 rpm" },
  { id: "coriolis_fork", label: "25 kHz FORK", metric: "±5 μm · 0.01 nm" },
  { id: "vacuum_drie", label: "1 mbar VACUUM", metric: "30:1 DRIE · 100 aF" },
  { id: "laser_quartz", label: "LASER & QUARTZ", metric: "0.005 °/h · 10M HRS" },
];

/**
 * Recurring 4-Generation Gyroscope Evolution Specimen Spine (`1240x540`).
 * Mounted across 4 chapters (`Ch02`, `Ch03`, `Ch04`, `Ch05`) with strictly increasing
 * `activeStageIndex` [0, 1, 2, 3].
 *
 * v12.6 Zero-Defect Invariants:
 *  - Bare specimenCode="BPE-40" (never prepend "SPECIMEN")
 *  - High-contrast solid navy SvgLabelPill bottom caption
 *  - formatBlueprintCaps preserving exact SI units (μm, nm, aF, kHz, mbar, °/h, rpm)
 */
export const renderEp40SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const driveShift = Math.sin(progress * Math.PI * 10) * 18;
  const coriolisShift = stageIndex >= 1 ? Math.cos(progress * Math.PI * 10) * 10 : 0;
  const laserPhase = (progress * 220) % 44;

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Upper Technical Datum */}
      <line x1={76} y1={32} x2={1164} y2={32} stroke="rgba(125,211,252,0.42)" strokeWidth={1.5} strokeDasharray="10 6" />
      <SvgHaloText
        x={620}
        y={21}
        text={formatBlueprintCaps(
          stageIndex === 0
            ? "GENERATION 1 · 3-AXIS MECHANICAL GIMBAL FLYWHEEL (BEARING WEAR & GIMBAL LOCK)"
            : stageIndex === 1
              ? "GENERATION 2 · DRAPER ANTI-PHASE 25 kHz SILICON CORIOLIS TUNING FORK"
              : stageIndex === 2
                ? "GENERATION 3 · BOSCH 30:1 DRIE COMB FINGERS SEALED IN 1 mbar TITANIUM VACUUM"
                : "GENERATION 4 · ZERODUR 632.8 nm SAGNAC RING LASER & FUSED-QUARTZ SPACE SHELL",
        )}
        fontSize={16}
        fill="#BAE6FD"
      />

      {/* Twin Separated Top Status Pills */}
      <SvgLabelPill
        x={270}
        y={68}
        text={formatBlueprintCaps(
          stageIndex === 0
            ? "MASS: 2.0 kg BRASS · GIMBAL LOCK @ 90°"
            : stageIndex === 1
              ? "DRIVE STROKE: ±5 μm @ 25 kHz"
              : stageIndex === 2
                ? "SHOCK REJECT: 50,000:1 ANTI-PHASE"
                : "AIRLINER RLG DRIFT: <0.005 °/h",
        )}
        tone={stageIndex === 0 ? "brass" : "cyan"}
        fontSize={16}
      />
      <SvgLabelPill
        x={970}
        y={68}
        text={formatBlueprintCaps(
          stageIndex === 0
            ? "BEARINGS FAIL UNDER 1,000 g DROP"
            : stageIndex === 1
              ? "CORIOLIS SHIFT: 0.01 nm (1/10 ATOM)"
              : stageIndex === 2
                ? "CAVITY SEAL: 1 mbar + Ti GETTER"
                : "SPACE QUARTZ HRG: >10M FLIGHT HRS",
        )}
        tone={stageIndex === 3 ? "cyan" : "brass"}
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

      {/* 4 Architectural Bay Columns Showing Progressive Miniaturization & Physics Shift */}
      {[
        { x: 112, w: 238, title: "1. BRASS ROTOR", sub: "20,000 rpm" },
        { x: 372, w: 238, title: "2. 25 kHz FORK", sub: "CORIOLIS F_c" },
        { x: 632, w: 238, title: "3. 1 mbar MEMS", sub: "200 COMBS · 100 aF" },
        { x: 892, w: 238, title: "4. RING LASER", sub: "632.8 nm SAGNAC" },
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

      {/* Bay 0 Illustration: 3-Ring Mechanical Gimbal Wheel */}
      <g opacity={stageIndex >= 0 ? 1 : 0.4}>
        <circle cx={231} cy={268} r={72} fill="none" stroke="#94A3B8" strokeWidth={4} />
        <ellipse cx={231} cy={268} rx={54} ry={26} fill="none" stroke="#E2E8F0" strokeWidth={3.2} />
        <ellipse cx={231} cy={268} rx={36} ry={14} fill="#D99B26" stroke="#FEF08A" strokeWidth={2.2} />
        <line x1={231} y1={192} x2={231} y2={344} stroke="#F5C84B" strokeWidth={4} />
        {stageIndex === 0 && (
          <circle cx={231} cy={196} r={8} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2} />
        )}
      </g>

      {/* Bay 1 Illustration: Anti-Phase Vibrating Silicon Proof Masses */}
      <g opacity={stageIndex >= 1 ? 1 : 0.35}>
        {/* Left Proof Mass */}
        <rect
          x={412 - (stageIndex >= 1 ? driveShift * 0.55 : 0)}
          y={226 - coriolisShift}
          width={62}
          height={82}
          rx={4}
          fill="#1E3A5F"
          stroke="#38BDF8"
          strokeWidth={2.4}
        />
        {/* Right Proof Mass (Anti-Phase!) */}
        <rect
          x={508 + (stageIndex >= 1 ? driveShift * 0.55 : 0)}
          y={226 + coriolisShift}
          width={62}
          height={82}
          rx={4}
          fill="#1E3A5F"
          stroke="#F5C84B"
          strokeWidth={2.4}
        />
        {/* Central Tuning Coupling Stem */}
        <line x1={474} y1={267} x2={508} y2={267} stroke="#E2E8F0" strokeWidth={3} strokeDasharray="4 3" />
      </g>

      {/* Bay 2 Illustration: Sealed 1 mbar Vacuum Cap + Titanium Getter + Comb Teeth */}
      <g opacity={stageIndex >= 2 ? 1 : 0.35}>
        {/* Hermetic Glass-Frit Silicon Cap Dome */}
        <rect x={662} y={196} width={178} height={144} rx={8} fill="rgba(14,116,144,0.18)" stroke="#38BDF8" strokeWidth={2.4} />
        {/* Titanium Getter Patch on Lid Ceiling */}
        <rect x={704} y={204} width={94} height={12} rx={3} fill="#F5C84B" />
        {/* Interdigitated Comb Fingers */}
        {Array.from({ length: 7 }).map((_, i) => {
          const fy = 234 + i * 14;
          return (
            <g key={`cf_${i}`}>
              <line x1={684} y1={fy} x2={756} y2={fy} stroke="#38BDF8" strokeWidth={3} />
              <line x1={736} y1={fy + 7} x2={816} y2={fy + 7} stroke="#F5C84B" strokeWidth={3} />
            </g>
          );
        })}
      </g>

      {/* Bay 3 Illustration: Zerodur Triangular Ring Laser + 400 Hz Dither Hub */}
      <g opacity={stageIndex >= 3 ? 1 : 0.35}>
        <polygon
          points="1011,186 926,334 1096,334"
          fill="rgba(217,155,38,0.22)"
          stroke="#F5C84B"
          strokeWidth={3}
        />
        <polygon
          points="1011,204 944,322 1078,322"
          fill="none"
          stroke="#F59E0B"
          strokeWidth={2.6}
          strokeDasharray="10 6"
          strokeDashoffset={-laserPhase}
        />
        {/* 3 Corner Mirrors */}
        <rect x={997} y={178} width={28} height={10} rx={2} fill="#E2E8F0" />
        <rect x={914} y={330} width={24} height={10} rx={2} fill="#E2E8F0" />
        <rect x={1084} y={330} width={24} height={10} rx={2} fill="#E2E8F0" />
        {/* Central 400 Hz Piezo Dither Wheel */}
        <circle cx={1011} cy={284} r={20} fill="#0F172A" stroke="#38BDF8" strokeWidth={2.2} />
      </g>

      {/* Bottom Corner Engineering Stamps */}
      <rect x={110} y={420} width={256} height={30} rx={5} fill="rgba(8,18,34,0.92)" stroke="#94A3B8" strokeWidth={1.3} />
      <SvgHaloText x={238} y={440} text={formatBlueprintCaps("SIZE DROP: 120 mm -> 1.0 mm")} fontSize={14} fill="#E2E8F0" />

      <rect x={874} y={420} width={264} height={30} rx={5} fill="rgba(8,18,34,0.92)" stroke="#F5C84B" strokeWidth={1.3} />
      <SvgHaloText
        x={1006}
        y={440}
        text={formatBlueprintCaps(
          stageIndex === 0
            ? "DRIFT: BEARING FRICTION"
            : stageIndex === 1
              ? "FORCE: F_c = -2m(Ω × v)"
              : stageIndex === 2
                ? "PHONE MEMS: ~10 °/h"
                : "RLG / HRG: <0.005 °/h",
        )}
        fontSize={14}
        fill="#F5C84B"
      />

      {/* High-Contrast Solid Navy Bottom Caption Pill */}
      <SvgLabelPill
        x={620}
        y={506}
        text={formatBlueprintCaps(
          stageIndex === 0
            ? "STAGE 1/4 · SPINNING BRASS GIMBALS GRIND DOWN AT MICRO-SCALE & JAM AT 90°"
            : stageIndex === 1
              ? "STAGE 2/4 · TWIN 25 kHz SILICON FORKS TURN WRIST ROTATION INTO A 0.01 nm PUSH"
              : stageIndex === 2
                ? "STAGE 3/4 · 200 DRIE COMB TEETH IN 1 mbar VACUUM CANCEL 1,000 g DROPS 50,000:1"
                : "STAGE 4/4 · ZERODUR LASER LOOPS & QUARTZ WINE GLASSES GUIDE JETS & DEEP SPACE",
        )}
        tone="navy"
        fontSize={15}
      />
    </svg>
  );
};
