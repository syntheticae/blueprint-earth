import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * Blueprint Earth v8.2 — High-Impact Typographic Match-Cut Reset Card (Johnny Harris × Fern).
 *
 * Crisp 1.8-3.0s full-bleed attention-reset interstitial using luminous Warm Archival Paper
 * (`#F2EDE4`, mid-episode ONLY — never Frame 0 or first 25s!) or signature Blueprint Navy (`#0E2A4D`),
 * snapping straight into bright 4K footage to break visual monotony and punctuate big numbers.
 */
export const KineticMatchCutCard: React.FC<{
  eyebrow: string;
  headline: string;
  subline?: string;
  theme?: "paper" | "navy" | "slate";
  accent?: string;
  vertical?: boolean;
}> = ({
  eyebrow,
  headline,
  subline,
  theme = "paper",
  accent = EDITORIAL.signalCrimson,
  vertical = false,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const slam = spring({ frame, fps, config: { damping: 16, stiffness: 230, mass: 0.72 } });
  const push = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [1.0, 1.055], {
    ...CLAMP,
    easing: Easing.out(Easing.quad),
  });
  const ruleW = interpolate(frame, [2, 16], [0, 100], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  const isPaper = theme === "paper";
  const bg = isPaper ? EDITORIAL.paperWarm : theme === "slate" ? "#19314A" : EDITORIAL.blueprintNavy;
  const ink = isPaper ? EDITORIAL.paperInk : EDITORIAL.boneWhite;
  const gridColor = isPaper ? "rgba(17, 19, 24, 0.085)" : "rgba(244, 241, 234, 0.11)";
  const accentText =
    isPaper
      ? accent
      : accent === EDITORIAL.signalCrimson
        ? EDITORIAL.crimsonText
        : accent;

  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden" }}>
      {/* Tactile Architectural Drafting Grid */}
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <defs>
          <pattern id={`kmc-grid-${theme}`} width="64" height="64" patternUnits="userSpaceOnUse">
            <path d="M 64 0 L 0 0 0 64" fill="none" stroke={gridColor} strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#kmc-grid-${theme})`} />
      </svg>

      {/* Precision Corner Vernier Ticks */}
      <div
        style={{
          position: "absolute",
          top: vertical ? 150 : 54,
          left: vertical ? SAFE_9X16.left : 72,
          width: 42,
          height: 42,
          borderTop: `3px solid ${accent}`,
          borderLeft: `3px solid ${accent}`,
          opacity: 0.85,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: vertical ? 150 : 54,
          right: vertical ? SAFE_9X16.right : 72,
          width: 42,
          height: 42,
          borderTop: `3px solid ${accent}`,
          borderRight: `3px solid ${accent}`,
          opacity: 0.85,
        }}
      />

      {/* Centered Monumental Typography Lockup */}
      <div
        style={{
          position: "absolute",
          top: vertical ? 240 : 0,
          bottom: vertical ? 540 : 86,
          left: vertical ? SAFE_9X16.left : 120,
          right: vertical ? SAFE_9X16.right : 120,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          transform: `scale(${(push * interpolate(slam, [0, 1], [0.92, 1], CLAMP)).toFixed(4)})`,
          opacity: slam,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: isPaper ? EDITORIAL.blueprintNavy : "rgba(244, 241, 234, 0.14)",
            borderLeft: `4px solid ${accent}`,
            padding: "8px 18px",
            fontFamily: FONTS.mono,
            fontSize: vertical ? 16 : 18,
            fontWeight: 700,
            letterSpacing: 3.6,
            color: EDITORIAL.boneWhite,
            textTransform: "uppercase",
            marginBottom: 20,
          }}
        >
          {eyebrow}
        </div>

        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: vertical ? 116 : 184,
            fontWeight: 700,
            lineHeight: 0.90,
            letterSpacing: -2,
            color: ink,
            textTransform: "uppercase",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {headline}
        </div>

        <div
          style={{
            width: `${Math.round(ruleW * 0.42)}%`,
            maxWidth: 460,
            height: 6,
            backgroundColor: accent,
            marginTop: 22,
          }}
        />

        {subline && (
          <div
            style={{
              marginTop: 18,
              fontFamily: FONTS.mono,
              fontSize: vertical ? 19 : 22,
              fontWeight: 700,
              letterSpacing: 2.8,
              color: accentText,
              textTransform: "uppercase",
            }}
          >
            {subline}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
