import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { formatBlueprintCaps } from "../v10/siText";
import { V10_COLORS, V10_FONTS } from "../v10/tokens";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export interface BlueprintHeadlineRevealProps {
  text: string;
  startFrame?: number;
  durationFrames?: number;
  fontSize?: number;
  color?: string;
  cursorColor?: string;
  lineHeight?: number;
  disableReveal?: boolean;
  /** v12.4: Auto-scale down 0.90x when text exceeds 36 chars to prevent 1-word orphan wraps (default true). */
  autoFit?: boolean;
  style?: React.CSSProperties;
}

/**
 * Blueprint Earth v12.4 — Technical CAD Plotter Clip-Wipe Headline Reveal.
 * Pure horizontal clip-path + hairline registration cursor + SI-unit-safe caps + balanced wrapping
 * + >36-char auto-fit scaling (zero serif, zero cream, zero CSS blur).
 */
export const BlueprintHeadlineReveal: React.FC<BlueprintHeadlineRevealProps> = ({
  text,
  startFrame = 2,
  durationFrames = 12,
  fontSize = 60,
  color = V10_COLORS.line,
  cursorColor = V10_COLORS.brass,
  lineHeight = 0.96,
  disableReveal = false,
  autoFit = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const p =
    disableReveal || startFrame < 0
      ? 1
      : interpolate(frame, [startFrame, startFrame + Math.max(1, durationFrames)], [0, 1], {
          ...CLAMP,
          easing: Easing.out(Easing.cubic),
        });
  const rightPct = Math.max(0, (1 - p) * 100);
  const cursorActive = !disableReveal && p > 0.03 && p < 0.97;
  const formatted = formatBlueprintCaps(text);
  const effectiveFontSize = autoFit && formatted.length > 36 ? Math.round(fontSize * 0.9) : fontSize;

  return (
    <div
      data-blueprint-headline-reveal="true"
      style={{
        position: "relative",
        display: "inline-block",
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: V10_FONTS.condensed,
          fontSize: effectiveFontSize,
          fontWeight: 700,
          lineHeight,
          color,
          textWrap: "balance",
          clipPath: p < 0.995 ? `inset(0 ${rightPct.toFixed(1)}% 0 0)` : undefined,
        }}
      >
        {formatted}
      </div>
      {cursorActive && (
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: 2,
            bottom: 2,
            left: `${(p * 100).toFixed(1)}%`,
            width: 3,
            backgroundColor: cursorColor,
            opacity: 0.92,
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
};

export interface TelemetryLabelTypeProps {
  text: string;
  startFrame?: number;
  durationFrames?: number;
  /** Optional explicit 0..1 progress override (e.g. coupled to a horizontal bar sweep). */
  progress?: number;
  fontSize?: number;
  color?: string;
  letterSpacing?: string;
  showCursor?: boolean;
  disableReveal?: boolean;
  style?: React.CSSProperties;
}

/**
 * Blueprint Earth v12.4 — Monospace Technical Telemetry Typewriter Reveal.
 * Zero layout jitter (hidden tail preserves width), SI-unit-safe caps, and Swangle-safe string slicing.
 */
export const TelemetryLabelType: React.FC<TelemetryLabelTypeProps> = ({
  text,
  startFrame = 0,
  durationFrames = 10,
  progress,
  fontSize = 14,
  color = V10_COLORS.brass,
  letterSpacing = "0.12em",
  showCursor = true,
  disableReveal = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const p =
    disableReveal
      ? 1
      : progress !== undefined
        ? Math.max(0, Math.min(1, progress))
        : startFrame < 0
          ? 1
          : interpolate(frame, [startFrame, startFrame + Math.max(1, durationFrames)], [0, 1], {
              ...CLAMP,
              easing: Easing.out(Easing.quad),
            });

  const formatted = formatBlueprintCaps(text);
  const count = p <= 0.01 ? 0 : Math.min(formatted.length, Math.max(1, Math.round(p * formatted.length)));
  const visible = formatted.slice(0, count);
  const hidden = formatted.slice(count);
  const cursorVisible = showCursor && !disableReveal && p > 0.02 && p < 0.96;

  return (
    <div
      data-telemetry-label-type="true"
      style={{
        fontFamily: V10_FONTS.mono,
        fontSize,
        fontWeight: 700,
        letterSpacing,
        color,
        ...style,
      }}
    >
      <span>{visible}</span>
      {cursorVisible && (
        <span
          aria-hidden
          style={{
            display: "inline-block",
            width: Math.max(6, Math.round(fontSize * 0.55)),
            height: Math.round(fontSize * 0.85),
            marginLeft: 2,
            verticalAlign: "-1px",
            backgroundColor: color,
            opacity: 0.85,
          }}
        />
      )}
      {hidden && <span style={{ opacity: 0 }}>{hidden}</span>}
    </div>
  );
};
