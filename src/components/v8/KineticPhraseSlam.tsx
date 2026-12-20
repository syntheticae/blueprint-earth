import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * Blueprint Earth v8 — Minimalist Johnny Harris / Neo Typographic Impact Slam.
 *
 * Strictly visual-first: displays ONLY 1 bold metric or 2-5 punchy words + optional tiny
 * eyebrow — ZERO multi-sentence prose paragraphs competing with the narrator!
 */
export const KineticPhraseSlam: React.FC<{
  phrase: string;
  eyebrow?: string;
  accent?: string;
  enterFrame?: number;
  exitFrame?: number;
  align?: "left" | "center" | "right";
  vertical?: boolean;
  fontSize?: number;
  style?: React.CSSProperties;
}> = ({
  phrase,
  eyebrow,
  accent = EDITORIAL.oxidizedBrass,
  enterFrame = 0,
  exitFrame,
  align = "left",
  vertical = false,
  fontSize,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < enterFrame) {
    return null;
  }
  const local = frame - enterFrame;
  const pop = spring({ frame: local, fps, config: { damping: 18, stiffness: 210, mass: 0.85 } });
  const exitOp =
    exitFrame !== undefined
      ? interpolate(frame, [exitFrame - 8, exitFrame], [1, 0], CLAMP)
      : 1;
  if (exitOp <= 0.01) {
    return null;
  }

  const ruleW = interpolate(local, [0, 14], [0, 100], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const textAccent = accent === EDITORIAL.signalCrimson ? EDITORIAL.crimsonText : accent;
  const alignItems = align === "center" ? "center" : align === "right" ? "flex-end" : "flex-start";

  return (
    <div
      style={{
        position: "absolute",
        left: vertical ? SAFE_9X16.left : 92,
        right: vertical ? SAFE_9X16.right : 92,
        ...(vertical ? { top: 205 } : { bottom: 162 }),
        display: "flex",
        flexDirection: "column",
        alignItems,
        textAlign: align,
        opacity: Math.min(1, pop) * exitOp,
        transform: `translate3d(0, ${(1 - pop) * 24}px, 0) scale(${interpolate(pop, [0, 1], [0.96, 1], CLAMP)})`,
        pointerEvents: "none",
        ...style,
      }}
    >
      {eyebrow && (
        <div
          style={{
            display: "inline-block",
            backgroundColor: "rgba(14, 42, 77, 0.92)",
            borderLeft: `4px solid ${accent}`,
            padding: "6px 14px",
            fontFamily: FONTS.mono,
            fontSize: vertical ? 15 : 16,
            fontWeight: 700,
            letterSpacing: 2.8,
            color: textAccent === EDITORIAL.crimsonText ? EDITORIAL.boneWhite : textAccent,
            textTransform: "uppercase",
            marginBottom: 10,
          }}
        >
          {eyebrow}
        </div>
      )}
      <div
        style={{
          fontFamily: FONTS.condensed,
          fontSize: fontSize ?? (vertical ? 82 : 122),
          fontWeight: 700,
          lineHeight: 0.9,
          letterSpacing: -1.0,
          color: EDITORIAL.boneWhite,
          textTransform: "uppercase",
          textShadow: "0 14px 44px rgba(0,0,0,0.96), 0 3px 10px rgba(0,0,0,0.90)",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {phrase}
      </div>
      <div
        style={{
          width: `${ruleW}%`,
          maxWidth: vertical ? 140 : 220,
          height: 4,
          backgroundColor: accent,
          marginTop: 12,
        }}
      />
    </div>
  );
};
