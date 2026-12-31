import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { formatBlueprintCaps } from "./siText";
import { V10_COLORS, V10_FONTS, V10_STROKE } from "./tokens";

export type ForceVectorProps = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
  labelPlacement?: "above" | "below" | "tip";
  accent?: boolean;
  startFrame?: number;
  durFrames?: number;
  fontSize?: number;
};

export const ForceVector: React.FC<ForceVectorProps> = ({
  x1,
  y1,
  x2,
  y2,
  label,
  labelPlacement = "above",
  accent = false,
  startFrame = 0,
  durFrames = 20,
  fontSize = 20,
}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [startFrame, startFrame + Math.max(1, durFrames)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  if (t <= 0.01) return null;

  const col = accent ? V10_COLORS.crimson : V10_COLORS.line;
  const ex = x1 + (x2 - x1) * t;
  const ey = y1 + (y2 - y1) * t;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const head = 14;
  const ax1 = ex - Math.cos(ang - 0.45) * head;
  const ay1 = ey - Math.sin(ang - 0.45) * head;
  const ax2 = ex - Math.cos(ang + 0.45) * head;
  const ay2 = ey - Math.sin(ang + 0.45) * head;

  // v11/v12.4 safe label placement: default "above" mid-shaft so right-edge vectors never clip viewBox bounds,
  // SI-unit-safe caps via formatBlueprintCaps, and extra clearance on horizontal crimson pills.
  const midX = (x1 + ex) / 2;
  const isTip = labelPlacement === "tip";
  const upperLabel = label ? formatBlueprintCaps(label) : "";
  const pillW = upperLabel ? Math.max(88, Math.round(upperLabel.length * fontSize * 0.66) + 22) : 0;
  const pillH = Math.round(fontSize * 1.48);
  const isHorizontal = Math.abs(y2 - y1) < 16;
  const clearAbove = accent && isHorizontal ? Math.max(24, Math.round(pillH / 2 + 12)) : Math.max(14, fontSize * 0.75);
  const clearBelow = accent && isHorizontal ? Math.max(24, Math.round(pillH / 2 + 12)) : fontSize + 10;
  const labelX = isTip ? ex + Math.cos(ang) * 18 : midX;
  const labelY = isTip
    ? ey + Math.sin(ang) * 18
    : labelPlacement === "below"
      ? Math.max(y1, ey) + clearBelow
      : Math.min(y1, ey) - clearAbove;
  const labelAnchor = isTip ? (Math.cos(ang) >= 0 ? "start" : "end") : "middle";
  const pillX =
    labelAnchor === "start" ? labelX - 10 : labelAnchor === "end" ? labelX - pillW + 10 : labelX - pillW / 2;

  const settled = t >= 0.98;
  const pulsePhase = settled ? ((Math.max(0, frame - (startFrame + durFrames)) % 36) / 36) : 0;
  const flowBeadX = x1 + (x2 - x1) * pulsePhase;
  const flowBeadY = y1 + (y2 - y1) * pulsePhase;
  const flowBeadOp = settled ? Math.sin(pulsePhase * Math.PI) * 0.92 : 0;

  return (
    <g opacity={Math.min(1, t * 1.4)}>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={col} strokeWidth={V10_STROKE.standard} strokeLinecap="round" />
      {settled && flowBeadOp > 0.05 && (
        <circle
          cx={flowBeadX}
          cy={flowBeadY}
          r={5.2}
          fill={accent ? "#FFFFFF" : V10_COLORS.brass}
          opacity={flowBeadOp}
        />
      )}
      <polyline
        points={`${ax1},${ay1} ${ex},${ey} ${ax2},${ay2}`}
        fill="none"
        stroke={col}
        strokeWidth={V10_STROKE.standard}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {upperLabel && (
        <g>
          {accent && (
            <rect
              x={pillX}
              y={labelY - pillH / 2}
              width={pillW}
              height={pillH}
              rx={4}
              fill={V10_COLORS.crimsonPillBg}
              stroke="rgba(248, 250, 253, 0.68)"
              strokeWidth={1.2}
            />
          )}
          <text
            x={labelX}
            y={labelY + 1}
            fill={accent ? V10_COLORS.crimsonPillText : V10_COLORS.line}
            stroke={accent ? "none" : V10_COLORS.paperEdge}
            strokeWidth={accent ? 0 : 4}
            paintOrder="stroke"
            fontFamily={V10_FONTS.mono}
            fontSize={fontSize}
            fontWeight={700}
            letterSpacing="0.06em"
            textAnchor={labelAnchor}
            dominantBaseline="middle"
          >
            {upperLabel}
          </text>
        </g>
      )}
    </g>
  );
};
