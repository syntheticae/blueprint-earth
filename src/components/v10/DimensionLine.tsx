import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { formatBlueprintCaps } from "./siText";
import { V10_COLORS, V10_FONTS, V10_STROKE } from "./tokens";

export type DimensionLineProps = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
  startFrame?: number;
  durFrames?: number;
  offset?: number;
  /** v11.3 explicit label side so vertical/horizontal lines never flip inward regardless of point order */
  side?: "auto" | "left" | "right" | "above" | "below";
  color?: string;
  fontSize?: number;
};

export const DimensionLine: React.FC<DimensionLineProps> = ({
  x1,
  y1,
  x2,
  y2,
  label,
  startFrame = 0,
  durFrames = 24,
  offset = -22,
  side = "auto",
  color = V10_COLORS.lineMuted,
  fontSize = 20,
}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [startFrame, startFrame + Math.max(1, durFrames)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  if (t <= 0.01) return null;

  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.max(1, Math.hypot(dx, dy));
  const nx = -dy / len;
  const ny = dx / len;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const ex = x1 + dx * t;
  const ey = y1 + dy * t;
  const tick = 10;
  const absOff = Math.abs(offset);
  const labelX =
    side === "left" ? mx - absOff : side === "right" ? mx + absOff : side === "above" || side === "below" ? mx : mx + nx * offset;
  const labelY =
    side === "above" ? my - absOff : side === "below" ? my + absOff : side === "left" || side === "right" ? my : my + ny * offset;
  const textAnchor = side === "left" ? "end" : side === "right" ? "start" : "middle";

  return (
    <g opacity={t}>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={color} strokeWidth={V10_STROKE.hairline} />
      <line x1={x1 - nx * tick} y1={y1 - ny * tick} x2={x1 + nx * tick} y2={y1 + ny * tick} stroke={color} strokeWidth={V10_STROKE.hairline} />
      <line x1={ex - nx * tick} y1={ey - ny * tick} x2={ex + nx * tick} y2={ey + ny * tick} stroke={color} strokeWidth={V10_STROKE.hairline} />
      <text
        x={labelX}
        y={labelY}
        fill={V10_COLORS.line}
        fontFamily={V10_FONTS.mono}
        fontSize={fontSize}
        fontWeight={600}
        letterSpacing="0.06em"
        textAnchor={textAnchor}
        dominantBaseline="middle"
      >
        {formatBlueprintCaps(label)}
      </text>
    </g>
  );
};
