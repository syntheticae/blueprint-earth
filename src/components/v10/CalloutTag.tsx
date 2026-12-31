import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { formatBlueprintCaps } from "./siText";
import { V10_COLORS, V10_FONTS, V10_STROKE } from "./tokens";

export type CalloutTagProps = {
  anchorX: number;
  anchorY: number;
  boxX: number;
  boxY: number;
  text: string;
  accent?: boolean;
  startFrame?: number;
  durFrames?: number;
};

export const CalloutTag: React.FC<CalloutTagProps> = ({
  anchorX,
  anchorY,
  boxX,
  boxY,
  text,
  accent = false,
  startFrame = 0,
  durFrames = 18,
}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [startFrame, startFrame + Math.max(1, durFrames)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  if (t <= 0.01) return null;

  const lineCol = accent ? "#FFFFFF" : V10_COLORS.line;
  const dotFill = accent ? V10_COLORS.crimsonPillBg : V10_COLORS.line;
  const boxBg = accent ? V10_COLORS.crimsonPillBg : V10_COLORS.boxBg;
  const borderCol = accent ? "#FFFFFF" : V10_COLORS.line;
  const textCol = accent ? V10_COLORS.crimsonPillText : V10_COLORS.line;
  const alignRight = boxX < anchorX;
  const elbowX = alignRight ? boxX + 20 : boxX - 20;

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: t }}>
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <circle cx={anchorX} cy={anchorY} r={5} fill={dotFill} stroke="#FFFFFF" strokeWidth={1.6} />
        <circle cx={anchorX} cy={anchorY} r={10} fill="none" stroke={lineCol} strokeWidth={1.2} opacity={0.55} />
        <polyline
          points={`${anchorX},${anchorY} ${elbowX},${boxY} ${boxX},${boxY}`}
          fill="none"
          stroke={lineCol}
          strokeWidth={V10_STROKE.hairline}
          opacity={0.92}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          left: boxX,
          top: boxY,
          transform: `translate(${alignRight ? "-100%" : "0%"}, -50%)`,
          background: boxBg,
          border: `${V10_STROKE.hairline}px solid ${borderCol}`,
          borderRadius: accent ? 4 : 0,
          padding: "7px 14px",
          fontFamily: V10_FONTS.mono,
          fontSize: 19,
          fontWeight: 700,
          letterSpacing: "0.06em",
          color: textCol,
          whiteSpace: "nowrap",
        }}
      >
        {formatBlueprintCaps(text)}
      </div>
    </div>
  );
};
