import React from "react";
import { getLength } from "@remotion/paths";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { V10_COLORS, V10_STROKE } from "./tokens";

export type DrawOnPathProps = {
  d: string;
  startFrame: number;
  durFrames: number;
  weight?: keyof typeof V10_STROKE;
  color?: string;
  fill?: string;
  dasharray?: string;
  opacity?: number;
};

export const DrawOnPath: React.FC<DrawOnPathProps> = ({
  d,
  startFrame,
  durFrames,
  weight = "standard",
  color = V10_COLORS.line,
  fill = "none",
  dasharray,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const len = getLength(d);
  const progress = interpolate(frame, [startFrame, startFrame + Math.max(1, durFrames)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  if (progress <= 0.001) return null;

  return (
    <path
      d={d}
      fill={fill}
      stroke={color}
      strokeWidth={V10_STROKE[weight]}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={dasharray ?? `${len}`}
      strokeDashoffset={dasharray ? 0 : len * (1 - progress)}
      opacity={dasharray ? opacity * progress : opacity}
    />
  );
};
