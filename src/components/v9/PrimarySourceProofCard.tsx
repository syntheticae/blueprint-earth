import React, { useMemo } from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { evolvePath } from "@remotion/paths";
import rough from "roughjs";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export type PrimarySourceProofCardProps = {
  sourceName: string;
  dateLabel: string;
  headline: string;
  quoteLines: string[];
  highlightPhrase: string;
  citation?: string;
  theme?: "paper" | "dark";
  accent?: string;
  pointerLabel?: string;
  vertical?: boolean;
};

/**
 * Blueprint Earth v9.0 — Primary Source / Paper / Headline Proof Stage.
 *
 * Presents authentic research excerpts, news headlines, or engineering logs on a
 * tactile 2.5D editorial sheet with deterministic `roughjs` highlighter sweeps
 * and an evolved `@remotion/paths` curved pointer arrow (zero CPU SVG filters!).
 */
export const PrimarySourceProofCard: React.FC<PrimarySourceProofCardProps> = ({
  sourceName,
  dateLabel,
  headline,
  quoteLines,
  highlightPhrase,
  citation,
  theme = "paper",
  accent = EDITORIAL.signalCrimson,
  pointerLabel,
  vertical = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isPaper = theme === "paper";
  const stageBg = isPaper ? "#182230" : "#060B15";
  const cardBg = isPaper ? "#F5F1E8" : "#111C2D";
  const ink = isPaper ? "#111318" : EDITORIAL.boneWhite;
  const muted = isPaper ? "#57524A" : "rgba(244,241,234,0.68)";
  const accentText = !isPaper && accent === EDITORIAL.signalCrimson ? EDITORIAL.crimsonText : accent;

  const enter = spring({ frame, fps, config: { damping: 20, stiffness: 150 } });
  const tiltX = interpolate(frame, [0, 120], [5.5, 2.2], CLAMP);
  const tiltY = interpolate(frame, [0, 120], [-6.5, -1.8], CLAMP);
  const markProgress = interpolate(frame, [4, 24], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const arrowDraw = interpolate(frame, [6, 22], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  // Deterministic roughjs underline/highlight brush path
  const roughPaths = useMemo(() => {
    const gen = rough.generator();
    const line1 = gen.line(8, 22, 420, 18, {
      seed: 42,
      roughness: 1.8,
      bowing: 1.2,
      stroke: accent,
      strokeWidth: 4,
    });
    const rect = gen.rectangle(4, 4, 418, 36, {
      seed: 19,
      roughness: 1.5,
      stroke: accent,
      strokeWidth: 2,
    });
    return {
      lineInfo: gen.toPaths(line1),
      rectInfo: gen.toPaths(rect),
    };
  }, [accent]);

  const pointerCurve = "M 18 54 Q 2 20 34 4";
  const pointerEvol = evolvePath(arrowDraw, pointerCurve);

  const highlightIdx = quoteLines.findIndex((l) =>
    l.toLowerCase().includes(highlightPhrase.toLowerCase()),
  );
  const resolvedHlIdx = highlightIdx >= 0 ? highlightIdx : Math.max(0, quoteLines.length - 1);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: stageBg,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Subtle architectural desk lines */}
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <defs>
          <pattern id="v9-proof-grid" width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M 72 0 L 0 0 0 72" fill="none" stroke="rgba(244,241,234,0.05)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#v9-proof-grid)" />
      </svg>

      {/* Tilted 2.5D Archival Source Sheet */}
      <div
        style={{
          position: "relative",
          width: vertical ? 820 : 1120,
          marginLeft: vertical ? -(SAFE_9X16.right - SAFE_9X16.left) / 2 : 0,
          marginBottom: vertical ? 240 : 0,
          backgroundColor: cardBg,
          padding: vertical ? "42px 38px" : "58px 72px",
          boxShadow: "0 38px 96px rgba(0, 0, 0, 0.62)",
          borderTop: `6px solid ${accent}`,
          opacity: enter,
          transform: `perspective(1400px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateY(${((1 - enter) * 32).toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: `1.5px solid ${isPaper ? "rgba(17,19,24,0.22)" : "rgba(244,241,234,0.22)"}`,
            paddingBottom: 14,
            marginBottom: 26,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: vertical ? 15 : 16,
              fontWeight: 700,
              letterSpacing: 3,
              color: accentText,
              textTransform: "uppercase",
            }}
          >
            {sourceName}
          </span>
          <span style={{ fontFamily: FONTS.mono, fontSize: 14, color: muted, letterSpacing: 1.5 }}>
            {dateLabel}
          </span>
        </div>

        <div
          style={{
            fontFamily: FONTS.serif,
            fontSize: vertical ? 40 : 54,
            fontWeight: 900,
            lineHeight: 1.08,
            color: ink,
            marginBottom: 28,
          }}
        >
          {headline}
        </div>

        {/* Quote lines with deterministic roughjs highlighter sweep on target line */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
          {quoteLines.map((line, idx) => {
            const isTarget = idx === resolvedHlIdx;
            return (
              <div
                key={idx}
                style={{
                  position: "relative",
                  display: "inline-block",
                  width: "fit-content",
                  fontFamily: FONTS.body,
                  fontSize: vertical ? 24 : 28,
                  lineHeight: 1.42,
                  color: ink,
                  fontWeight: isTarget ? 700 : 400,
                  padding: isTarget ? "4px 8px" : "0 8px",
                }}
              >
                {isTarget && (
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 2,
                      bottom: 2,
                      width: `${(markProgress * 100).toFixed(1)}%`,
                      backgroundColor: isPaper ? "rgba(230, 193, 122, 0.56)" : "rgba(200, 155, 84, 0.30)",
                      zIndex: 0,
                    }}
                  />
                )}
                <span style={{ position: "relative", zIndex: 1 }}>{line}</span>
                {isTarget && (
                  <svg
                    width="100%"
                    height="28"
                    viewBox="0 0 430 44"
                    preserveAspectRatio="none"
                    style={{
                      position: "absolute",
                      left: 0,
                      bottom: -10,
                      pointerEvents: "none",
                      opacity: markProgress,
                    }}
                  >
                    {roughPaths.lineInfo.map((p, pi) => (
                      <path
                        key={pi}
                        d={p.d}
                        fill="none"
                        stroke={accent}
                        strokeWidth={3.5}
                        strokeLinecap="round"
                        {...evolvePath(markProgress, p.d)}
                      />
                    ))}
                  </svg>
                )}
              </div>
            );
          })}
        </div>

        {citation && (
          <div
            style={{
              marginTop: 34,
              fontFamily: FONTS.mono,
              fontSize: 13.5,
              color: muted,
              letterSpacing: 1.2,
            }}
          >
            SOURCE // {citation}
          </div>
        )}

        {/* Curved evolved pointer label */}
        {pointerLabel && (
          <div
            style={{
              position: "absolute",
              right: 0,
              bottom: vertical ? -94 : -78,
              display: "flex",
              alignItems: "center",
              gap: 10,
              pointerEvents: "none",
              opacity: interpolate(frame, [6, 18], [0, 1], CLAMP),
            }}
          >
            <svg width={44} height={58} style={{ overflow: "visible" }}>
              <path d={pointerCurve} fill="none" stroke={EDITORIAL.oxidizedBrass} strokeWidth={3} strokeLinecap="round" {...pointerEvol} />
              <polygon points="36,2 24,4 32,14" fill={EDITORIAL.oxidizedBrass} opacity={arrowDraw} />
            </svg>
            <div
              style={{
                backgroundColor: EDITORIAL.blueprintNavy,
                borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`,
                padding: "8px 16px",
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: 2,
                color: EDITORIAL.boneWhite,
                whiteSpace: "nowrap",
              }}
            >
              {pointerLabel}
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
