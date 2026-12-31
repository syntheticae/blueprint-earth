import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SAFE_9X16 } from "../../design/tokens";
import { BlueprintPaper } from "./BlueprintPaper";
import { formatBlueprintCaps } from "./siText";
import { V10_COLORS, V10_FONTS, V10_STROKE } from "./tokens";

export type SpecimenStage = {
  id: string;
  label: string;
  metric?: string;
};

export type SpecimenSpineProps = {
  specimenCode: string;
  specimenName: string;
  stages: SpecimenStage[];
  activeStageIndex: number;
  stressLevel: number;
  renderSpecimenSvg: (stageIndex: number, progress: number) => React.ReactNode;
  vertical?: boolean;
};

/**
 * Blueprint Earth v10 Signature Motif — Recurring Hero Specimen Dossier.
 * Appears in >= 4 chapters with advancing activeStageIndex & rising stressLevel (0..1).
 */
export const SpecimenSpine: React.FC<SpecimenSpineProps> = ({
  specimenCode,
  specimenName,
  stages,
  activeStageIndex,
  stressLevel,
  renderSpecimenSvg,
  vertical = false,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [0, Math.max(12, Math.round(durationInFrames * 0.72))], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const clampedStress = Math.max(0, Math.min(1, stressLevel));
  const stressColor = clampedStress >= 0.65 ? V10_COLORS.crimson : V10_COLORS.brass;
  const safeStageIdx = Math.max(0, Math.min(stages.length - 1, activeStageIndex));

  return (
    <BlueprintPaper vertical={vertical}>
      {/* Top dossier header */}
      <div
        style={{
          position: "absolute",
          top: vertical ? SAFE_9X16.top - 96 : 54,
          left: vertical ? SAFE_9X16.left : 76,
          right: vertical ? SAFE_9X16.right : 76,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div>
          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: "0.12em", color: V10_COLORS.brass }}>
            {formatBlueprintCaps(`SPECIMEN ${specimenCode} // STAGE 0${safeStageIdx + 1} OF 0${stages.length}`)}
          </div>
          <div style={{ marginTop: 6, fontFamily: V10_FONTS.condensed, fontSize: vertical ? 50 : 58, fontWeight: 700, lineHeight: 0.96, color: V10_COLORS.line }}>
            {formatBlueprintCaps(specimenName)}
          </div>
        </div>

        {/* Stress gauge */}
        <div
          style={{
            minWidth: vertical ? 185 : 220,
            background: V10_COLORS.boxBg,
            border: `${V10_STROKE.hairline}px solid ${stressColor}`,
            padding: "10px 14px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: V10_FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: "0.08em", color: clampedStress >= 0.65 ? "#FFFFFF" : V10_COLORS.brass }}>
            <span>LOAD</span>
            <span
              style={
                clampedStress >= 0.65
                  ? { backgroundColor: V10_COLORS.crimsonPillBg, color: "#FFFFFF", padding: "1px 7px", borderRadius: 3 }
                  : undefined
              }
            >
              {Math.round(clampedStress * 100)}%
            </span>
          </div>
          <div style={{ marginTop: 6, height: 6, background: "rgba(244,241,234,0.14)", overflow: "hidden" }}>
            <div style={{ width: `${Math.round(clampedStress * progress * 100)}%`, height: "100%", background: stressColor }} />
          </div>
        </div>
      </div>

      {/* Center specimen artwork slot */}
      <div
        style={{
          position: "absolute",
          top: vertical ? 310 : 178,
          bottom: vertical ? SAFE_9X16.bottom + 165 : 154,
          left: vertical ? SAFE_9X16.left : 86,
          right: vertical ? SAFE_9X16.right : 86,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {renderSpecimenSvg(safeStageIdx, progress)}
      </div>

      {/* Bottom stage spine progress */}
      <div
        style={{
          position: "absolute",
          left: vertical ? SAFE_9X16.left : 86,
          right: vertical ? SAFE_9X16.right : 86,
          bottom: vertical ? SAFE_9X16.bottom + 20 : 44,
          display: "grid",
          gridTemplateColumns: `repeat(${Math.max(1, stages.length)}, 1fr)`,
          gap: 16,
        }}
      >
        {stages.map((st, idx) => {
          const active = idx === safeStageIdx;
          const past = idx < safeStageIdx;
          const highStressActive = active && clampedStress >= 0.65;
          const barCol = highStressActive ? V10_COLORS.crimsonPillBg : active ? V10_COLORS.line : past ? V10_COLORS.brass : V10_COLORS.lineMuted;
          return (
            <div key={st.id} style={{ borderTop: `${active ? 3.5 : 1.5}px solid ${barCol}`, paddingTop: 10 }}>
              <div style={{ fontFamily: V10_FONTS.mono, fontSize: vertical ? 15 : 17, fontWeight: 700, color: active ? V10_COLORS.line : V10_COLORS.lineMuted, letterSpacing: "0.04em" }}>
                0{idx + 1} · {formatBlueprintCaps(st.label)}
              </div>
              {st.metric && (
                <div
                  style={{
                    marginTop: 5,
                    display: "inline-block",
                    fontFamily: V10_FONTS.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: highStressActive ? "#FFFFFF" : V10_COLORS.brass,
                    backgroundColor: highStressActive ? V10_COLORS.crimsonPillBg : "transparent",
                    padding: highStressActive ? "2px 8px" : "0",
                    borderRadius: highStressActive ? 3 : 0,
                  }}
                >
                  {formatBlueprintCaps(st.metric)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </BlueprintPaper>
  );
};
