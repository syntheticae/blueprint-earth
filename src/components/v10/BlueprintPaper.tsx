import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { V10_BLUEPRINT_TONES, V10_COLORS, V10_GRID, type BlueprintTone } from "./tokens";

export type BlueprintPaperProps = {
  children?: React.ReactNode;
  showFrame?: boolean;
  vertical?: boolean;
  /** Blueprint Family tonal register (default "cyanotype" #1456A6). */
  tone?: BlueprintTone;
  /** v12.4: Subtle CSS grid parallax drift factor relative to foreground camera drift (default 0.35; 0 disables). */
  driftFactor?: number;
};

/**
 * Blueprint Earth v11.2/v12.4 Living Architectural Cyanotype drafting surface.
 * Pure CSS bright cyanotype radial wash + 24/120px parallax millimeter grid + outer dimension-arrow margin frame.
 * Zero CPU SVG turbulence filters (blazing fast on `--gl=swangle`).
 */
export const BlueprintPaper: React.FC<BlueprintPaperProps> = ({
  children,
  showFrame = true,
  vertical = false,
  tone = "cyanotype",
  driftFactor = 0.35,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const inset = vertical ? 24 : 30;
  const w = vertical ? 1080 : 1920;
  const h = vertical ? 1920 : 1080;
  const pal = V10_BLUEPRINT_TONES[tone];
  const x0 = inset;
  const x1 = w - inset;
  const y0 = inset;
  const y1 = h - inset;

  const span = Math.max(45, durationInFrames - 1);
  const gridShiftX =
    driftFactor !== 0
      ? interpolate(frame, [0, span], [-10 * driftFactor, 10 * driftFactor], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.sin),
        })
      : 0;
  const gridShiftY =
    driftFactor !== 0
      ? interpolate(frame, [0, span], [-4 * driftFactor, 4 * driftFactor], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.sin),
        })
      : 0;
  const bgPos = `${gridShiftX.toFixed(2)}px ${gridShiftY.toFixed(2)}px`;

  return (
    <AbsoluteFill
      data-world="blueprint-navy"
      data-blueprint-tone={tone}
      style={{
        background: `radial-gradient(ellipse 90% 84% at 50% 44%, ${pal.center} 0%, ${pal.center} 52%, ${pal.edge} 100%)`,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage: [
            `linear-gradient(to right, ${pal.gridMajor} 1px, transparent 1px)`,
            `linear-gradient(to bottom, ${pal.gridMajor} 1px, transparent 1px)`,
            `linear-gradient(to right, ${pal.gridMinor} 1px, transparent 1px)`,
            `linear-gradient(to bottom, ${pal.gridMinor} 1px, transparent 1px)`,
          ].join(", "),
          backgroundSize: [
            `${V10_GRID.majorPx}px ${V10_GRID.majorPx}px`,
            `${V10_GRID.majorPx}px ${V10_GRID.majorPx}px`,
            `${V10_GRID.minorPx}px ${V10_GRID.minorPx}px`,
            `${V10_GRID.minorPx}px ${V10_GRID.minorPx}px`,
          ].join(", "),
          backgroundPosition: `${bgPos}, ${bgPos}, ${bgPos}, ${bgPos}`,
          pointerEvents: "none",
        }}
      />

      {showFrame && (
        <svg
          width={w}
          height={h}
          viewBox={`0 0 ${w} ${h}`}
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Sleek architectural drafting margin dimension rails with crisp corner arrowheads */}
          <line x1={x0 + 18} y1={y0} x2={x1 - 18} y2={y0} stroke="rgba(255,255,255,0.44)" strokeWidth={1.2} />
          <line x1={x0 + 18} y1={y1} x2={x1 - 18} y2={y1} stroke="rgba(255,255,255,0.44)" strokeWidth={1.2} />
          <line x1={x0} y1={y0 + 18} x2={x0} y2={y1 - 18} stroke="rgba(255,255,255,0.44)" strokeWidth={1.2} />
          <line x1={x1} y1={y0 + 18} x2={x1} y2={y1 - 18} stroke="rgba(255,255,255,0.44)" strokeWidth={1.2} />

          {/* Corner dimension arrowheads (left/right on top & bottom rails, up/down on side rails) */}
          <polygon points={`${x0 + 14},${y0} ${x0 + 28},${y0 - 4} ${x0 + 28},${y0 + 4}`} fill={V10_COLORS.line} opacity={0.78} />
          <polygon points={`${x1 - 14},${y0} ${x1 - 28},${y0 - 4} ${x1 - 28},${y0 + 4}`} fill={V10_COLORS.line} opacity={0.78} />
          <polygon points={`${x0 + 14},${y1} ${x0 + 28},${y1 - 4} ${x0 + 28},${y1 + 4}`} fill={V10_COLORS.line} opacity={0.78} />
          <polygon points={`${x1 - 14},${y1} ${x1 - 28},${y1 - 4} ${x1 - 28},${y1 + 4}`} fill={V10_COLORS.line} opacity={0.78} />

          <polygon points={`${x0},${y0 + 14} ${x0 - 4},${y0 + 28} ${x0 + 4},${y0 + 28}`} fill={V10_COLORS.line} opacity={0.78} />
          <polygon points={`${x0},${y1 - 14} ${x0 - 4},${y1 - 28} ${x0 + 4},${y1 - 28}`} fill={V10_COLORS.line} opacity={0.78} />
          <polygon points={`${x1},${y0 + 14} ${x1 - 4},${y0 + 28} ${x1 + 4},${y0 + 28}`} fill={V10_COLORS.line} opacity={0.78} />
          <polygon points={`${x1},${y1 - 14} ${x1 - 4},${y1 - 28} ${x1 + 4},${y1 - 28}`} fill={V10_COLORS.line} opacity={0.78} />
        </svg>
      )}

      {children}
    </AbsoluteFill>
  );
};
