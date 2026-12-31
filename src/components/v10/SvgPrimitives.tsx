import React from "react";
import { estimateBlueprintTextWidth, formatBlueprintCaps } from "./siText";
import { V10_COLORS, V10_FONTS } from "./tokens";

export type SvgLabelPillTone = "navy" | "crimson" | "brass" | "cyan";

export type SvgLabelPillProps = {
  /** Anchor X coordinate in parent SVG viewBox */
  x: number;
  /** Vertical center Y coordinate in parent SVG viewBox */
  y: number;
  text: string;
  subtext?: string;
  tone?: SvgLabelPillTone;
  anchor?: "middle" | "start" | "end";
  fontSize?: number;
  subFontSize?: number;
  font?: "mono" | "condensed";
  /** Explicit pill width override; when omitted, auto-sized cleanly from text length so text never overflows */
  width?: number;
  height?: number;
  padX?: number;
  padY?: number;
  rx?: number;
  opacity?: number;
  /** Preserve exact casing without formatBlueprintCaps (default false — SI units still preserved!) */
  preserveCase?: boolean;
};

const PILL_TONES: Record<
  SvgLabelPillTone,
  { bg: string; border: string; text: string; subtext: string }
> = {
  navy: {
    bg: "rgba(10, 31, 58, 0.94)",
    border: "rgba(248, 250, 253, 0.72)",
    text: "#FFFFFF",
    subtext: V10_COLORS.brass,
  },
  crimson: {
    bg: V10_COLORS.crimsonPillBg,
    border: "rgba(248, 250, 253, 0.78)",
    text: V10_COLORS.crimsonPillText,
    subtext: "#FFFFFF",
  },
  brass: {
    bg: "rgba(10, 31, 58, 0.94)",
    border: V10_COLORS.brass,
    text: V10_COLORS.brass,
    subtext: "#FFFFFF",
  },
  cyan: {
    bg: "rgba(10, 31, 58, 0.94)",
    border: "#38BDF8",
    text: "#38BDF8",
    subtext: "#FFFFFF",
  },
};

/**
 * Blueprint Earth v12.4 — Auto-Sized High-Contrast SVG Label Pill.
 * Structurally prevents Oswald/Mono SVG rect overflows, low-contrast red-on-blue text,
 * SI unit uppercasing corruption, and background diagram lines crossing label copy.
 */
export const SvgLabelPill: React.FC<SvgLabelPillProps> = ({
  x,
  y,
  text,
  subtext,
  tone = "navy",
  anchor = "middle",
  fontSize = 16,
  subFontSize = 13,
  font = "mono",
  width,
  height,
  padX = 16,
  padY = 9,
  rx = 5,
  opacity = 1,
  preserveCase = false,
}) => {
  const pal = PILL_TONES[tone];
  const displayMain = preserveCase ? text : formatBlueprintCaps(text);
  const displaySub = subtext ? (preserveCase ? subtext : formatBlueprintCaps(subtext)) : undefined;
  const fontFamily = font === "condensed" ? V10_FONTS.condensed : V10_FONTS.mono;

  const mainW = estimateBlueprintTextWidth(displayMain, fontSize, font, font === "mono" ? 0.05 : 0.02);
  const subW = displaySub ? estimateBlueprintTextWidth(displaySub, subFontSize, "mono", 0.05) : 0;
  const boxW = width ?? Math.max(84, Math.max(mainW, subW) + padX * 2);
  const boxH =
    height ??
    (displaySub
      ? Math.round(fontSize * 1.15 + subFontSize * 1.25 + padY * 2 + 4)
      : Math.round(fontSize * 1.28 + padY * 2));

  const rectX = anchor === "start" ? x : anchor === "end" ? x - boxW : x - boxW / 2;
  const rectY = y - boxH / 2;
  const textX = rectX + boxW / 2;
  const mainY = displaySub ? rectY + padY + fontSize * 0.56 : y + 1;
  const subY = rectY + boxH - padY - subFontSize * 0.38;

  return (
    <g opacity={opacity}>
      <rect
        x={rectX}
        y={rectY}
        width={boxW}
        height={boxH}
        rx={rx}
        fill={pal.bg}
        stroke={pal.border}
        strokeWidth={1.8}
      />
      <text
        x={textX}
        y={mainY}
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily={fontFamily}
        fontSize={fontSize}
        fontWeight={700}
        letterSpacing={font === "mono" ? "0.05em" : "0.02em"}
        fill={pal.text}
      >
        {displayMain}
      </text>
      {displaySub && (
        <text
          x={textX}
          y={subY}
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily={V10_FONTS.mono}
          fontSize={subFontSize}
          fontWeight={700}
          letterSpacing="0.05em"
          fill={pal.subtext}
        >
          {displaySub}
        </text>
      )}
    </g>
  );
};

export type SvgHaloTextProps = {
  x: number;
  y: number;
  text: string;
  fill?: string;
  haloColor?: string;
  haloWidth?: number;
  fontSize?: number;
  fontWeight?: number;
  font?: "mono" | "condensed" | "body";
  textAnchor?: "start" | "middle" | "end";
  dominantBaseline?: "auto" | "middle" | "central" | "hanging";
  letterSpacing?: string;
  opacity?: number;
  preserveCase?: boolean;
};

/**
 * Blueprint Earth v12.4 — Paint-Order Stroke-Halo SVG Text.
 * Draws a crisp cyanotype/navy contour behind glyphs (`paintOrder="stroke"`) so dashed orbital
 * paths, reference grids, and geometry vectors never cut through labels in custom simulators.
 */
export const SvgHaloText: React.FC<SvgHaloTextProps> = ({
  x,
  y,
  text,
  fill = V10_COLORS.line,
  haloColor = V10_COLORS.paperEdge,
  haloWidth = 5,
  fontSize = 15,
  fontWeight = 700,
  font = "mono",
  textAnchor = "middle",
  dominantBaseline = "middle",
  letterSpacing = "0.05em",
  opacity = 1,
  preserveCase = false,
}) => {
  const display = preserveCase ? text : formatBlueprintCaps(text);
  const fontFamily =
    font === "condensed" ? V10_FONTS.condensed : font === "body" ? V10_FONTS.body : V10_FONTS.mono;

  return (
    <text
      x={x}
      y={y}
      textAnchor={textAnchor}
      dominantBaseline={dominantBaseline}
      fontFamily={fontFamily}
      fontSize={fontSize}
      fontWeight={fontWeight}
      letterSpacing={letterSpacing}
      fill={fill}
      stroke={haloColor}
      strokeWidth={haloWidth}
      strokeLinejoin="round"
      paintOrder="stroke"
      opacity={opacity}
    >
      {display}
    </text>
  );
};
