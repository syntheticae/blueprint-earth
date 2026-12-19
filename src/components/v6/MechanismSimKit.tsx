/**
 * Blueprint Earth v6 — Animated Physics & Engineering Mechanism Simulator Kit
 *
 * Reusable GPU-friendly SVG primitives so chapters visually PROVE how physical systems work
 * (fluid/photon flows, load/force vectors, human-scale comparisons, and multi-stage cause-and-effect)
 * instead of drawing static red circles over still photos.
 */

import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/** Animated dashed flow stream along any SVG path (water, plasma, electricity, data pulses). */
export const FlowStream: React.FC<{
  d: string;
  color?: string;
  width?: number;
  speedPxPerFrame?: number;
  dashArray?: string;
  opacity?: number;
}> = ({
  d,
  color = EDITORIAL.oxidizedBrass,
  width = 5,
  speedPxPerFrame = 3.2,
  dashArray = "18 14",
  opacity = 0.92,
}) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <path d={d} fill="none" stroke={color} strokeWidth={width * 2.2} strokeOpacity={opacity * 0.16} strokeLinecap="round" />
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeDasharray={dashArray}
        strokeDashoffset={-frame * speedPxPerFrame}
        strokeOpacity={opacity}
        strokeLinecap="round"
      />
    </g>
  );
};

/** Animated engineering force/pressure vector arrow with crisp telemetry badge. */
export const ForceVectorOverlay: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
  color?: string;
  enterFrame?: number;
  pulse?: boolean;
  labelDx?: number;
  labelDy?: number;
  textAnchor?: "start" | "middle" | "end";
}> = ({
  x1,
  y1,
  x2,
  y2,
  label,
  color = EDITORIAL.signalCrimson,
  enterFrame = 10,
  pulse = true,
  labelDx = 0,
  labelDy = 0,
  textAnchor = "middle",
}) => {
  const frame = useCurrentFrame();
  const grow = interpolate(frame, [enterFrame, enterFrame + 22], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const cx = x1 + (x2 - x1) * grow;
  const cy = y1 + (y2 - y1) * grow;
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = 16;
  const h1x = cx - head * Math.cos(angle - 0.45);
  const h1y = cy - head * Math.sin(angle - 0.45);
  const h2x = cx - head * Math.cos(angle + 0.45);
  const h2y = cy - head * Math.sin(angle + 0.45);
  const alpha = pulse ? 0.85 + 0.15 * Math.sin(frame * 0.14) : 1;
  const isVertical = Math.abs(x2 - x1) < Math.abs(y2 - y1);
  const autoVert = isVertical && labelDx === 0 && labelDy === 0 && textAnchor === "middle";
  const tx = (x1 + x2) / 2 + (autoVert ? 18 : labelDx);
  const ty = (y1 + y2) / 2 + (autoVert ? 5 : -14 + labelDy);
  const resolvedAnchor = autoVert ? "start" : textAnchor;

  return (
    <g opacity={grow * alpha}>
      <line x1={x1} y1={y1} x2={cx} y2={cy} stroke={color} strokeWidth={4} strokeLinecap="round" />
      <polygon points={`${cx},${cy} ${h1x},${h1y} ${h2x},${h2y}`} fill={color} />
      <text
        x={tx}
        y={ty}
        fill={EDITORIAL.boneWhite}
        fontFamily={FONTS.mono}
        fontSize={16}
        fontWeight={700}
        letterSpacing={1.5}
        textAnchor={resolvedAnchor}
      >
        {label}
      </text>
    </g>
  );
};

/** Sliding proportional scale comparator translating raw metrics into intuitive human-scale bars. */
export const ScaleComparator: React.FC<{
  title: string;
  items: { label: string; metric: string; ratio: number; highlight?: boolean }[];
  enterFrame?: number;
}> = ({ title, items, enterFrame = 12 }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        backgroundColor: "rgba(9, 13, 20, 0.86)",
        border: `1px solid rgba(244, 241, 234, 0.16)`,
        padding: "22px 26px",
        width: 540,
      }}
    >
      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 14,
          fontWeight: 700,
          letterSpacing: 3,
          color: EDITORIAL.oxidizedBrass,
          marginBottom: 16,
          textTransform: "uppercase",
        }}
      >
        {title}
      </div>
      {items.map((it, idx) => {
        const pct =
          interpolate(frame, [enterFrame + idx * 10, enterFrame + idx * 10 + 26], [0, it.ratio], {
            ...CLAMP,
            easing: Easing.out(Easing.cubic),
          }) * 100;
        return (
          <div key={it.label} style={{ marginBottom: idx === items.length - 1 ? 0 : 14 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: FONTS.body,
                fontSize: 16,
                fontWeight: 700,
                color: EDITORIAL.boneWhite,
                marginBottom: 6,
              }}
            >
              <span>{it.label}</span>
              <span style={{ fontFamily: FONTS.mono, color: it.highlight ? EDITORIAL.oxidizedBrass : EDITORIAL.boneWhite }}>
                {it.metric}
              </span>
            </div>
            <div style={{ height: 10, width: "100%", backgroundColor: "rgba(244, 241, 234, 0.12)" }}>
              <div
                style={{
                  height: "100%",
                  width: `${Math.max(2, Math.min(100, pct))}%`,
                  backgroundColor: it.highlight ? EDITORIAL.blueprintNavy : EDITORIAL.mutedStone,
                  borderRight: `3px solid ${it.highlight ? EDITORIAL.oxidizedBrass : EDITORIAL.boneWhite}`,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Multi-step synchronized mechanism stage header/progress strip ensuring visual progress every 3-5s. */
export const StepMechanismStage: React.FC<{
  steps: { code: string; title: string; detail: string }[];
  accentColor?: string;
}> = ({ steps, accentColor = EDITORIAL.oxidizedBrass }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const perStep = Math.max(1, durationInFrames / Math.max(1, steps.length));
  const activeIdx = Math.min(steps.length - 1, Math.floor(frame / perStep));

  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        bottom: 122,
        display: "flex",
        gap: 14,
      }}
    >
      {steps.map((st, idx) => {
        const active = idx === activeIdx;
        const done = idx < activeIdx;
        const progress = active
          ? interpolate(frame - idx * perStep, [0, perStep], [0, 100], CLAMP)
          : done
            ? 100
            : 0;
        return (
          <div
            key={st.code}
            style={{
              flex: 1,
              backgroundColor: active ? "rgba(14, 42, 77, 0.92)" : "rgba(9, 13, 20, 0.78)",
              borderTop: `3px solid ${active ? accentColor : "rgba(244, 241, 234, 0.2)"}`,
              padding: "12px 16px",
              opacity: active ? 1 : done ? 0.78 : 0.45,
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, fontWeight: 700, letterSpacing: 2, color: accentColor }}>
              {st.code}
            </div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: 24, fontWeight: 700, color: EDITORIAL.boneWhite }}>
              {st.title}
            </div>
            <div style={{ fontFamily: FONTS.body, fontSize: 13, color: "rgba(244, 241, 234, 0.82)", marginTop: 3 }}>
              {st.detail}
            </div>
            <div style={{ marginTop: 8, height: 3, backgroundColor: "rgba(244, 241, 234, 0.14)" }}>
              <div style={{ width: `${progress}%`, height: "100%", backgroundColor: accentColor }} />
            </div>
          </div>
        );
      })}
    </div>
  );
};
