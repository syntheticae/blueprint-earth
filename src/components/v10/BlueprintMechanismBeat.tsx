import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SAFE_9X16 } from "../../design/tokens";
import { BlueprintPaper } from "./BlueprintPaper";
import { V10_COLORS, V10_FONTS, V10_STROKE, type BlueprintTone } from "./tokens";
import { BlueprintHeadlineReveal, TelemetryLabelType } from "../v11/BlueprintTextReveal";

export type BlueprintMechanismBeatProps = {
  drawingNumber: string;
  eyebrow: string;
  headline: string;
  children: React.ReactNode;
  overlays?: React.ReactNode;
  mechanismPanel?: React.ReactNode;
  vertical?: boolean;
  tone?: BlueprintTone;
  /** v12: opt out of subtle documentary camera drift on the inner diagram stage (default false). */
  disableCameraDrift?: boolean;
  /** v12.3: opt out of CAD plotter header reveal (default false; finishes by frame 14). */
  disableHeaderReveal?: boolean;
};

/** World 1 Typed Wrapper — Living Blueprint Navy + DWG stamp + gentle documentary camera drift + overlays slot. */
export const BlueprintMechanismBeat: React.FC<BlueprintMechanismBeatProps> = ({
  drawingNumber,
  eyebrow,
  headline,
  children,
  overlays,
  mechanismPanel,
  vertical = false,
  tone = "cyanotype",
  disableCameraDrift = false,
  disableHeaderReveal = false,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const span = Math.max(45, durationInFrames - 1);
  const driftScale = disableCameraDrift
    ? 1.0
    : interpolate(frame, [0, span], [1.0, vertical ? 1.014 : 1.032], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.sin),
      });
  const driftX = disableCameraDrift
    ? 0
    : interpolate(frame, [0, span], vertical ? [-3, 3] : [-6, 6], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.sin),
      });

  return (
    <BlueprintPaper vertical={vertical} tone={tone}>
      <div
        style={{
          position: "absolute",
          top: vertical ? SAFE_9X16.top - 96 : 54,
          left: vertical ? SAFE_9X16.left : 76,
          right: vertical ? SAFE_9X16.right + 16 : 76,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          pointerEvents: "none",
          zIndex: 4,
        }}
      >
        <div style={{ maxWidth: vertical ? 660 : 1220 }}>
          <TelemetryLabelType
            text={eyebrow}
            startFrame={0}
            durationFrames={10}
            fontSize={vertical ? 15 : 14}
            color={V10_COLORS.brass}
            letterSpacing="0.12em"
            disableReveal={disableHeaderReveal}
          />
          <BlueprintHeadlineReveal
            text={headline}
            startFrame={2}
            durationFrames={12}
            fontSize={vertical ? 50 : 60}
            lineHeight={0.96}
            color={V10_COLORS.line}
            cursorColor={V10_COLORS.brass}
            disableReveal={disableHeaderReveal}
            style={{ marginTop: 6 }}
          />
        </div>

        <div
          style={{
            border: `${V10_STROKE.hairline}px solid ${V10_COLORS.lineMuted}`,
            background: V10_COLORS.boxBg,
            padding: "6px 12px",
            fontFamily: V10_FONTS.mono,
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: "0.08em",
            color: V10_COLORS.lineMuted,
            whiteSpace: "nowrap",
          }}
        >
          {drawingNumber}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: vertical ? 310 : 178,
          bottom: vertical ? SAFE_9X16.bottom + 84 : 84,
          left: vertical ? SAFE_9X16.left : 76,
          right: vertical ? SAFE_9X16.right + 20 : 76,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: disableCameraDrift
            ? undefined
            : `translate3d(${driftX.toFixed(2)}px, 0, 0) scale(${driftScale.toFixed(4)})`,
          transformOrigin: "center center",
        }}
      >
        {children}
      </div>

      {overlays}
      {mechanismPanel}
    </BlueprintPaper>
  );
};
