import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { evolvePath } from "@remotion/paths";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export type ScaleComparisonItem = {
  label: string;
  metric: string;
  imageSrc?: string;
  /** Relative size (0.15..1.0) when rendering clean silhouette blocks without imageSrc. */
  scaleRatio?: number;
};

export type VisualMultiplicationStageProps = {
  mode: "unit-march" | "silhouette-scale";
  bgTheme?: "light" | "obsidian" | "navy";
  accent?: string;
  eyebrow?: string;
  punchWord: string;
  metricLabel: string;
  unitCount?: number;
  unitShape?: "circle" | "globe" | "bar" | "blade" | "custom";
  unitImageSrc?: string;
  leftItem?: ScaleComparisonItem;
  rightItem?: ScaleComparisonItem;
  vertical?: boolean;
};

/**
 * Blueprint Earth v9.0 — Visual Multiplication & Clean Silhouette Scale Stage.
 *
 * Replaces dry number statements with immediate visual math:
 *   - `unit-march`: N icons marching sequentially across a calibrated caliper gap (30 Earths style)
 *   - `silhouette-scale`: uncluttered subject-vs-subject scale comparison + 1 giant punch word (zero box chrome!)
 */
export const VisualMultiplicationStage: React.FC<VisualMultiplicationStageProps> = ({
  mode,
  bgTheme = "light",
  accent = EDITORIAL.signalCrimson,
  eyebrow,
  punchWord,
  metricLabel,
  unitCount = 12,
  unitShape = "circle",
  unitImageSrc,
  leftItem,
  rightItem,
  vertical = false,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps, durationInFrames } = useVideoConfig();

  const isLight = bgTheme === "light";
  const bg = isLight ? "#F7F6F2" : bgTheme === "navy" ? EDITORIAL.blueprintNavy : "#080D17";
  const ink = isLight ? EDITORIAL.paperInk : EDITORIAL.boneWhite;
  const muted = isLight ? "rgba(17,19,24,0.58)" : "rgba(244,241,234,0.62)";
  const accentText = !isLight && accent === EDITORIAL.signalCrimson ? EDITORIAL.crimsonText : accent;

  const enterEnd = Math.min(Math.max(40, durationInFrames - 24), 78);
  const wordPop = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 16, stiffness: 200 } });

  if (mode === "unit-march") {
    const safeCount = Math.max(2, Math.min(36, Math.round(unitCount)));
    const revealed = Math.max(1, Math.min(safeCount, Math.floor(interpolate(frame, [6, enterEnd], [1, safeCount + 0.99], CLAMP))));
    const leftX = vertical ? SAFE_9X16.left + 12 : 120;
    const rightX = width - (vertical ? SAFE_9X16.right + 12 : 120);
    const spanW = Math.max(220, rightX - leftX);
    const unitSize = Math.max(18, Math.min(vertical ? 44 : 62, (spanW / safeCount) * 0.86));
    const railY = vertical ? 920 : 540;
    const caliperD = `M ${leftX} ${railY - 120} L ${rightX} ${railY - 120}`;
    const caliperEvol = evolvePath(interpolate(frame, [0, 26], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) }), caliperD);

    return (
      <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden" }}>
        {/* Calibrated hairline span bracket */}
        <svg width={width} height={height} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <path d={caliperD} fill="none" stroke={accent} strokeWidth={3} {...caliperEvol} />
          <line x1={leftX} y1={railY - 138} x2={leftX} y2={railY + unitSize + 36} stroke={ink} strokeWidth={2.5} opacity={0.5} />
          <line x1={rightX} y1={railY - 138} x2={rightX} y2={railY + unitSize + 36} stroke={ink} strokeWidth={2.5} opacity={0.5} />
        </svg>

        {/* Top header */}
        <div
          style={{
            position: "absolute",
            top: vertical ? 186 : 84,
            left: vertical ? SAFE_9X16.left : 120,
            right: vertical ? SAFE_9X16.right : 120,
            pointerEvents: "none",
          }}
        >
          {eyebrow && (
            <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3.2, color: accentText }}>
              {eyebrow}
            </div>
          )}
          <div style={{ marginTop: 6, fontFamily: FONTS.condensed, fontSize: vertical ? 64 : 84, fontWeight: 700, color: ink, lineHeight: 0.94 }}>
            {metricLabel}
          </div>
        </div>

        {/* Sequential unit march */}
        <div
          style={{
            position: "absolute",
            left: leftX,
            top: railY - unitSize / 2,
            width: spanW,
            height: unitSize + 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {Array.from({ length: safeCount }).map((_, idx) => {
            const visible = idx < revealed;
            const pop = visible ? spring({ frame: Math.max(0, frame - (6 + idx * ((enterEnd - 6) / safeCount))), fps, config: { damping: 16, stiffness: 260 } }) : 0;
            const scale = interpolate(pop, [0, 1], [0.4, 1], CLAMP);

            return (
              <div
                key={idx}
                style={{
                  width: unitSize,
                  height: unitSize,
                  opacity: pop,
                  transform: `scale(${scale.toFixed(3)})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {unitShape === "custom" && unitImageSrc ? (
                  <Img src={staticFile(unitImageSrc)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                ) : unitShape === "bar" ? (
                  <div style={{ width: "70%", height: "100%", backgroundColor: idx === revealed - 1 ? accent : ink, borderRadius: 2 }} />
                ) : unitShape === "blade" ? (
                  <svg width="100%" height="100%" viewBox="0 0 24 24">
                    <path d="M12 1 L17 19 L12 23 L7 19 Z" fill={idx === revealed - 1 ? accent : ink} />
                  </svg>
                ) : unitShape === "globe" ? (
                  <svg width="100%" height="100%" viewBox="0 0 32 32">
                    <circle cx="16" cy="16" r="14" fill={isLight ? EDITORIAL.blueprintNavy : "#1B3B63"} stroke={accent} strokeWidth="2" />
                    <ellipse cx="16" cy="16" rx="6" ry="14" fill="none" stroke="#F4F1EA" strokeWidth="1.2" opacity="0.65" />
                    <line x1="2" y1="16" x2="30" y2="16" stroke="#F4F1EA" strokeWidth="1.2" opacity="0.65" />
                  </svg>
                ) : (
                  <div
                    style={{
                      width: "84%",
                      height: "84%",
                      borderRadius: "50%",
                      backgroundColor: idx === revealed - 1 ? accent : isLight ? EDITORIAL.blueprintNavy : EDITORIAL.boneWhite,
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Live counter + giant punch word */}
        <div
          style={{
            position: "absolute",
            left: vertical ? SAFE_9X16.left : 120,
            right: vertical ? SAFE_9X16.right : 120,
            bottom: vertical ? 610 : 128,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            opacity: wordPop,
          }}
        >
          <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 72 : 108, fontWeight: 700, color: accentText, lineHeight: 0.9, fontVariantNumeric: "tabular-nums" }}>
            {`${revealed}×`}
          </div>
          <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 54 : 78, fontWeight: 700, color: ink, textTransform: "uppercase", lineHeight: 0.92 }}>
            {punchWord}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // `silhouette-scale` — clean boat-over-whale comparison without card borders
  const a: ScaleComparisonItem = leftItem ?? { label: "BASELINE", metric: "1×", scaleRatio: 0.3 };
  const b: ScaleComparisonItem = rightItem ?? { label: "TARGET", metric: "10×", scaleRatio: 1.0 };
  const aBar = interpolate(frame, [6, 34], [0, Math.max(0.14, Math.min(1, a.scaleRatio ?? 0.3))], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const bBar = interpolate(frame, [18, 46], [0, Math.max(0.14, Math.min(1, b.scaleRatio ?? 1.0))], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const maxDim = vertical ? 580 : 980;

  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: vertical ? 186 : 78,
          left: vertical ? SAFE_9X16.left : 110,
          right: vertical ? SAFE_9X16.right : 110,
        }}
      >
        {eyebrow && (
          <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3.2, color: accentText }}>
            {eyebrow}
          </div>
        )}
        <div style={{ marginTop: 4, fontFamily: FONTS.condensed, fontSize: vertical ? 56 : 72, fontWeight: 700, color: ink }}>
          {metricLabel}
        </div>
      </div>

      {/* Stacked silhouettes with hairline ruler */}
      <div
        style={{
          position: "absolute",
          top: vertical ? 410 : 285,
          left: vertical ? SAFE_9X16.left : 140,
          right: vertical ? SAFE_9X16.right : 140,
          display: "flex",
          flexDirection: "column",
          gap: vertical ? 44 : 72,
          alignItems: "flex-start",
        }}
      >
        {[
          { item: a, ratio: aBar, hi: false },
          { item: b, ratio: bBar, hi: true },
        ].map(({ item, ratio, hi }) => (
          <div key={item.label} style={{ width: "100%" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginBottom: 14 }}>
              <span style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 42 : 52, fontWeight: 700, color: hi ? accentText : ink }}>
                {item.metric}
              </span>
              <span style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 2.2, color: muted }}>
                {item.label}
              </span>
            </div>
            {item.imageSrc ? (
              <Img
                src={staticFile(item.imageSrc)}
                style={{
                  height: vertical ? 150 : 190,
                  width: Math.max(90, Math.round(maxDim * ratio)),
                  objectFit: "contain",
                  objectPosition: "left center",
                  display: "block",
                }}
              />
            ) : (
              <div
                style={{
                  height: vertical ? 54 : 68,
                  width: Math.max(60, Math.round(maxDim * ratio)),
                  backgroundColor: hi ? accent : ink,
                  opacity: hi ? 1 : 0.78,
                  borderRadius: 2,
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Single monumental punch word */}
      <div
        style={{
          position: "absolute",
          left: vertical ? SAFE_9X16.left : 110,
          right: vertical ? SAFE_9X16.right : 110,
          bottom: vertical ? 610 : 108,
          textAlign: "center",
          fontFamily: FONTS.condensed,
          fontSize: vertical ? 92 : 128,
          fontWeight: 700,
          letterSpacing: 2,
          color: accentText,
          textTransform: "uppercase",
          opacity: wordPop,
          transform: `scale(${interpolate(wordPop, [0, 1], [0.88, 1], CLAMP)})`,
        }}
      >
        {punchWord}
      </div>
    </AbsoluteFill>
  );
};
