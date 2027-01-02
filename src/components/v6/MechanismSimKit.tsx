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
import { formatBlueprintCaps } from "../v10/siText";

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
  width?: number | string;
}> = ({ title, items, enterFrame = 12, width = 540 }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        backgroundColor: "rgba(9, 13, 20, 0.86)",
        border: `1px solid rgba(244, 241, 234, 0.16)`,
        padding: "22px 26px",
        width,
        boxSizing: "border-box",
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
        }}
      >
        {formatBlueprintCaps(title)}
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
                gap: 14,
                fontFamily: FONTS.body,
                fontSize: 16,
                fontWeight: 700,
                color: EDITORIAL.boneWhite,
                marginBottom: 6,
              }}
            >
              <span>{it.label}</span>
              <span style={{ fontFamily: FONTS.mono, whiteSpace: "nowrap", color: it.highlight ? EDITORIAL.oxidizedBrass : EDITORIAL.boneWhite }}>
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
  const codeColor = accentColor === EDITORIAL.signalCrimson ? EDITORIAL.crimsonText : accentColor;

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
              backgroundColor: active ? "rgba(14, 42, 77, 0.92)" : "rgba(9, 13, 20, 0.84)",
              borderTop: `3px solid ${active ? accentColor : "rgba(244, 241, 234, 0.28)"}`,
              padding: "12px 16px",
              opacity: active ? 1 : done ? 0.84 : 0.66,
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, fontWeight: 700, letterSpacing: 2, color: codeColor }}>
              {st.code}
            </div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: 24, fontWeight: 700, color: EDITORIAL.boneWhite }}>
              {st.title}
            </div>
            <div style={{ fontFamily: FONTS.body, fontSize: 13, color: "rgba(244, 241, 234, 0.86)", marginTop: 3 }}>
              {st.detail}
            </div>
            <div style={{ marginTop: 8, height: 3, backgroundColor: "rgba(244, 241, 234, 0.16)" }}>
              <div style={{ width: `${progress}%`, height: "100%", backgroundColor: accentColor }} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Parse numeric coordinate bounds from an SVG path string so userSpaceOnUse gradients never vanish on straight horizontal/vertical segments. */
function parseSvgPathEndpoints(d: string): { x1: number; y1: number; x2: number; y2: number } {
  const nums = (d.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  if (nums.length < 4) {
    return { x1: 0, y1: 0, x2: 100, y2: 0 };
  }
  const xs: number[] = [];
  const ys: number[] = [];
  for (let i = 0; i + 1 < nums.length; i += 2) {
    xs.push(nums[i]);
    ys.push(nums[i + 1]);
  }
  const firstX = xs[0];
  const firstY = ys[0];
  const lastX = xs[xs.length - 1];
  const lastY = ys[ys.length - 1];
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  return {
    x1: Math.abs(lastX - firstX) >= 4 ? firstX : minX,
    y1: Math.abs(lastY - firstY) >= 4 ? firstY : minY,
    x2: Math.abs(lastX - firstX) >= 4 ? lastX : maxX === minX ? minX + 1 : maxX,
    y2: Math.abs(lastY - firstY) >= 4 ? lastY : maxY === minY ? minY + 1 : maxY,
  };
}

/**
 * v7.2 ThermalGradientTube: GPU-fast SVG closed-loop thermal conduit that visually shifts
 * fluid temperature from cold supply (Blueprint Cobalt) to hot return (Signal Crimson/Amber)
 * with animated pulse flow inside a metallic pipe casing.
 * Uses gradientUnits="userSpaceOnUse" so purely horizontal or vertical straight pipes always render!
 */
export const ThermalGradientTube: React.FC<{
  id: string;
  d: string;
  coldColor?: string;
  hotColor?: string;
  pipeWidth?: number;
  speedPxPerFrame?: number;
  gradientDir?: "horizontal" | "vertical";
  opacity?: number;
}> = ({
  id,
  d,
  coldColor = "#3B82F6",
  hotColor = EDITORIAL.signalCrimson,
  pipeWidth = 10,
  speedPxPerFrame = 3.8,
  gradientDir = "horizontal",
  opacity = 0.95,
}) => {
  const frame = useCurrentFrame();
  const bounds = parseSvgPathEndpoints(d);
  const gx1 = gradientDir === "horizontal" ? bounds.x1 : bounds.x1;
  const gy1 = gradientDir === "horizontal" ? bounds.y1 : bounds.y1;
  const gx2 = gradientDir === "horizontal" ? (bounds.x2 === bounds.x1 ? bounds.x1 + 1 : bounds.x2) : bounds.x1;
  const gy2 = gradientDir === "vertical" ? (bounds.y2 === bounds.y1 ? bounds.y1 + 1 : bounds.y2) : bounds.y1;

  return (
    <g opacity={opacity}>
      <defs>
        <linearGradient
          id={`thermal-${id}`}
          gradientUnits="userSpaceOnUse"
          x1={gx1}
          y1={gy1}
          x2={gx2}
          y2={gy2}
        >
          <stop offset="0%" stopColor={coldColor} />
          <stop offset="52%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor={hotColor} />
        </linearGradient>
      </defs>
      {/* Pipe wall outer casing */}
      <path d={d} fill="none" stroke="rgba(244, 241, 234, 0.28)" strokeWidth={pipeWidth + 6} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="rgba(9, 13, 20, 0.92)" strokeWidth={pipeWidth + 2} strokeLinecap="round" strokeLinejoin="round" />
      {/* Continuous thermal fluid core */}
      <path d={d} fill="none" stroke={`url(#thermal-${id})`} strokeWidth={pipeWidth - 2} strokeOpacity={0.38} strokeLinecap="round" strokeLinejoin="round" />
      {/* Animated directional heat-transfer packets */}
      <path
        d={d}
        fill="none"
        stroke={`url(#thermal-${id})`}
        strokeWidth={Math.max(3, pipeWidth - 3)}
        strokeDasharray="22 18"
        strokeDashoffset={-frame * speedPxPerFrame}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
};

/**
 * v7.2 LiveTelemetryWaveform: Real-time SCADA / oscilloscope telemetry strip chart for
 * millisecond power surges, grid frequency sags, or thermal ramp spikes. Zero CSS blur.
 */
export const LiveTelemetryWaveform: React.FC<{
  title: string;
  unit: string;
  samples: number[];
  threshold?: number;
  thresholdLabel?: string;
  accentColor?: string;
  width?: number;
  height?: number;
  enterFrame?: number;
}> = ({
  title,
  unit,
  samples,
  threshold,
  thresholdLabel,
  accentColor = EDITORIAL.oxidizedBrass,
  width = 520,
  height = 176,
  enterFrame = 8,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const n = Math.max(2, samples.length);
  const progress = interpolate(frame, [enterFrame, Math.max(enterFrame + 36, durationInFrames - 18)], [0.08, 1], CLAMP);
  const visibleCount = Math.max(2, Math.round(progress * n));
  const padL = 16;
  const padR = 16;
  const padT = 44;
  const padB = 22;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const maxVal = Math.max(...samples, threshold ?? 0, 1) * 1.24;
  const minVal = Math.min(...samples, 0);
  const span = Math.max(0.001, maxVal - minVal);

  const pts = samples.slice(0, visibleCount).map((val, idx) => {
    const x = padL + (idx / (n - 1)) * plotW;
    const y = padT + plotH - ((val - minVal) / span) * plotH;
    return [x, y] as const;
  });
  const polyline = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const lastVal = samples[Math.min(n - 1, visibleCount - 1)];
  const lastPt = pts[pts.length - 1];
  const overThreshold = threshold !== undefined && lastVal >= threshold;
  const traceColor = overThreshold ? EDITORIAL.signalCrimson : accentColor;
  const threshY = threshold !== undefined ? padT + plotH - ((threshold - minVal) / span) * plotH : null;

  return (
    <div
      style={{
        width,
        height,
        backgroundColor: "rgba(9, 13, 20, 0.88)",
        border: `1px solid ${overThreshold ? EDITORIAL.signalCrimson : "rgba(244, 241, 234, 0.18)"}`,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 10,
          left: 16,
          right: 16,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          fontFamily: FONTS.mono,
        }}
      >
        <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2.2, color: "rgba(244, 241, 234, 0.78)" }}>
          {title}
        </span>
        <span style={{ fontSize: 20, fontWeight: 700, color: traceColor, fontVariantNumeric: "tabular-nums" }}>
          {Number.isInteger(lastVal) ? lastVal.toLocaleString("en-US") : lastVal.toFixed(2)} {unit}
        </span>
      </div>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block" }}>
        {[0.25, 0.5, 0.75].map((r) => (
          <line
            key={r}
            x1={padL}
            y1={padT + plotH * r}
            x2={width - padR}
            y2={padT + plotH * r}
            stroke="rgba(244, 241, 234, 0.10)"
            strokeWidth={1}
          />
        ))}
        {threshY !== null && (
          <>
            <line
              x1={padL}
              y1={threshY}
              x2={width - padR}
              y2={threshY}
              stroke={EDITORIAL.signalCrimson}
              strokeWidth={1.5}
              strokeDasharray="6 6"
              strokeOpacity={0.85}
            />
            {thresholdLabel && (
              <text
                x={width - padR - 4}
                y={threshY - padT < 20 ? threshY + 14 : threshY - 6}
                textAnchor="end"
                fill={EDITORIAL.signalCrimson}
                fontFamily={FONTS.mono}
                fontSize={11}
                fontWeight={700}
              >
                {thresholdLabel}
              </text>
            )}
          </>
        )}
        <polyline fill="none" stroke={traceColor} strokeWidth={3} strokeLinejoin="round" points={polyline} />
        <circle cx={lastPt[0]} cy={lastPt[1]} r={5} fill={traceColor} />
      </svg>
    </div>
  );
};

/**
 * v7.3 GeologicalStrataCrossSection: GPU-fast animated subterranean/seabed stratigraphy
 * cutaway showing stacked geological rock layers, hydrostatic head markers, and a live
 * animated bore/conduit trajectory (e.g., TBM following impermeable Chalk Marl under sea).
 */
export interface StrataLayer {
  name: string;
  detail?: string;
  color: string;
  topY: number;
  bottomY: number;
  /** Optional smooth SVG boundary wave amplitude in px (default 0 for flat horizon). */
  waveAmp?: number;
  hatched?: boolean;
}

export const GeologicalStrataCrossSection: React.FC<{
  width?: number;
  height?: number;
  layers: StrataLayer[];
  borePath: string;
  boreColor?: string;
  boreLabel?: string;
  showCutterhead?: boolean;
  enterFrame?: number;
  boreDurationFrames?: number;
}> = ({
  width = 1120,
  height = 460,
  layers,
  borePath,
  boreColor = EDITORIAL.oxidizedBrass,
  boreLabel,
  showCutterhead = true,
  enterFrame = 6,
  boreDurationFrames = 90,
}) => {
  const frame = useCurrentFrame();
  const boreProg = interpolate(frame, [enterFrame, enterFrame + boreDurationFrames], [0.06, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const bounds = parseSvgPathEndpoints(borePath);
  const headX = bounds.x1 + (bounds.x2 - bounds.x1) * boreProg;
  const headY = bounds.y1 + (bounds.y2 - bounds.y1) * boreProg;
  const spinDeg = (frame * 9) % 360;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block" }}>
      <defs>
        <pattern id="strata-hatch-v73" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="14" stroke={EDITORIAL.boneWhite} strokeOpacity="0.12" strokeWidth="1.5" />
        </pattern>
      </defs>
      {layers.map((layer, idx) => {
        const amp = layer.waveAmp ?? 0;
        const d =
          amp > 0
            ? `M 0 ${layer.topY} Q ${width * 0.25} ${layer.topY - amp} ${width * 0.5} ${layer.topY} T ${width} ${layer.topY} L ${width} ${layer.bottomY} L 0 ${layer.bottomY} Z`
            : `M 0 ${layer.topY} L ${width} ${layer.topY} L ${width} ${layer.bottomY} L 0 ${layer.bottomY} Z`;
        const midY = (layer.topY + layer.bottomY) / 2;
        return (
          <g key={`${layer.name}-${idx}`}>
            <path d={d} fill={layer.color} />
            {layer.hatched && <path d={d} fill="url(#strata-hatch-v73)" />}
            <line x1={0} y1={layer.topY} x2={width} y2={layer.topY} stroke="rgba(244,241,234,0.22)" strokeWidth={1.2} />
            <text
              x={22}
              y={midY - (layer.detail ? 4 : -5)}
              fill={EDITORIAL.boneWhite}
              fontFamily={FONTS.mono}
              fontSize={13}
              fontWeight={700}
              letterSpacing={1.6}
            >
              {layer.name}
            </text>
            {layer.detail && (
              <text
                x={22}
                y={midY + 14}
                fill="rgba(244,241,234,0.74)"
                fontFamily={FONTS.mono}
                fontSize={11}
                letterSpacing={1}
              >
                {layer.detail}
              </text>
            )}
          </g>
        );
      })}
      {/* Planned alignment dashed centerline */}
      <path d={borePath} fill="none" stroke="rgba(244,241,234,0.34)" strokeWidth={2} strokeDasharray="8 8" />
      {/* Excavated lined bore */}
      <path
        d={borePath}
        fill="none"
        stroke={EDITORIAL.obsidian}
        strokeWidth={18}
        strokeDasharray={1800}
        strokeDashoffset={Math.max(0, 1800 * (1 - boreProg))}
        strokeLinecap="round"
      />
      <path
        d={borePath}
        fill="none"
        stroke={boreColor}
        strokeWidth={6}
        strokeDasharray={1800}
        strokeDashoffset={Math.max(0, 1800 * (1 - boreProg))}
        strokeLinecap="round"
      />
      {showCutterhead && (
        <g transform={`translate(${headX.toFixed(1)}, ${headY.toFixed(1)})`}>
          <circle r={16} fill={EDITORIAL.blueprintNavy} stroke={boreColor} strokeWidth={3} />
          <g transform={`rotate(${spinDeg})`}>
            <line x1={-11} y1={0} x2={11} y2={0} stroke={EDITORIAL.boneWhite} strokeWidth={2.5} />
            <line x1={0} y1={-11} x2={0} y2={11} stroke={EDITORIAL.boneWhite} strokeWidth={2.5} />
          </g>
        </g>
      )}
      {boreLabel && (
        <text
          x={Math.min(width - 24, Math.max(24, headX))}
          y={Math.max(26, headY - 26)}
          textAnchor="middle"
          fill={boreColor}
          fontFamily={FONTS.mono}
          fontSize={13}
          fontWeight={700}
          letterSpacing={1.4}
        >
          {boreLabel}
        </text>
      )}
    </svg>
  );
};

/**
 * v7.3 PressureWaveTube: GPU-fast aerodynamic piston-effect & pressure-relief duct simulator.
 * Animates a moving vehicle/piston pushing a bow compression wave down a confined bore,
 * optionally venting high-pressure air through cross-ducts into an adjacent relief bore.
 */
export const PressureWaveTube: React.FC<{
  width?: number;
  height?: number;
  reliefDuctsOpen: boolean;
  trainSpeedLabel?: string;
  pressureLabel?: string;
  accentColor?: string;
}> = ({
  width = 960,
  height = 250,
  reliefDuctsOpen,
  trainSpeedLabel = "160 KM/H",
  pressureLabel,
  accentColor = EDITORIAL.oxidizedBrass,
}) => {
  const frame = useCurrentFrame();
  const cycle = (frame % 120) / 120;
  const trainX = 76 + cycle * (width - 280);
  const topY = 68;
  const botY = 184;
  const ductXs = [240, 460, 680];
  const waveColor = reliefDuctsOpen ? accentColor : EDITORIAL.signalCrimson;
  const resolvedPressure = pressureLabel ?? (reliefDuctsOpen ? "RELIEF OPEN: -30% DRAG" : "SEALED BORE: +4.2 KPA WALL");

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block" }}>
      {/* Twin running tunnels */}
      <rect x={24} y={topY - 26} width={width - 48} height={52} rx={6} fill="rgba(9,13,20,0.90)" stroke="rgba(244,241,234,0.28)" strokeWidth={2} />
      <rect x={24} y={botY - 26} width={width - 48} height={52} rx={6} fill="rgba(9,13,20,0.84)" stroke="rgba(244,241,234,0.22)" strokeWidth={2} />
      {/* Overhead piston-relief ducts connecting twin running tunnels */}
      {ductXs.map((dx, i) => {
        const active = reliefDuctsOpen && trainX + 120 > dx - 40 && trainX < dx + 120;
        return (
          <g key={i}>
            <rect
              x={dx - 11}
              y={topY + 24}
              width={22}
              height={botY - topY - 48}
              fill={reliefDuctsOpen ? "rgba(14, 42, 77, 0.92)" : "rgba(30, 36, 46, 0.45)"}
              stroke={active ? accentColor : "rgba(244,241,234,0.25)"}
              strokeWidth={active ? 2.5 : 1.5}
              strokeDasharray={reliefDuctsOpen ? undefined : "4 4"}
            />
            {active && (
              <path
                d={`M ${dx} ${topY + 26} L ${dx} ${botY - 24}`}
                fill="none"
                stroke={accentColor}
                strokeWidth={5}
                strokeDasharray="10 8"
                strokeDashoffset={-frame * 4}
              />
            )}
          </g>
        );
      })}
      {/* Bow compression wave rings in front of moving train nose */}
      {[1, 2, 3].map((ring) => {
        const offset = ring * (reliefDuctsOpen ? 22 : 30);
        const arcX = Math.min(width - 40, trainX + 132 + offset);
        const op = Math.max(0.15, (1 - ring * 0.24) * (reliefDuctsOpen ? 0.58 : 0.96));
        return (
          <path
            key={ring}
            d={`M ${arcX} ${topY - 20} Q ${arcX + 16} ${topY} ${arcX} ${topY + 20}`}
            fill="none"
            stroke={waveColor}
            strokeWidth={reliefDuctsOpen ? 3 : 5}
            strokeOpacity={op}
          />
        );
      })}
      {/* High-speed shuttle body */}
      <g transform={`translate(${trainX.toFixed(1)}, ${topY - 15})`}>
        <path d="M 0 4 L 116 4 L 136 15 L 116 26 L 0 26 Z" fill={EDITORIAL.boneWhite} stroke={EDITORIAL.blueprintNavy} strokeWidth={2} />
        <rect x={14} y={9} width={86} height={6} fill={EDITORIAL.blueprintNavy} />
        <text x={8} y={-18} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={11} fontWeight={700} letterSpacing={1.4}>
          {trainSpeedLabel}
        </text>
      </g>
      {/* Relief return flow along lower tunnel when ducts are open */}
      {reliefDuctsOpen && (
        <path
          d={`M ${width - 60} ${botY} L 60 ${botY}`}
          fill="none"
          stroke={accentColor}
          strokeWidth={4}
          strokeDasharray="14 12"
          strokeDashoffset={-frame * 4.5}
          strokeOpacity={0.85}
        />
      )}
      <text x={36} y={20} fill={waveColor} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} letterSpacing={1.8}>
        {resolvedPressure}
      </text>
      <text x={36} y={height - 10} fill="rgba(244,241,234,0.72)" fontFamily={FONTS.mono} fontSize={11} letterSpacing={1.4}>
        {reliefDuctsOpen ? "250M PISTON-RELIEF DUCTS: EQUALIZING BOW AIR INTO TWIN RUNNING BORE" : "UNVENTED SINGLE BORE: COMPRESSED AIR PISTON SPIKES POWER DRAW"}
      </text>
    </svg>
  );
};

/**
 * v7.4 OrbitalIlluminationArc: GPU-fast orbital & diurnal illumination geometry simulator.
 * Supports:
 *   - "diurnal": 29.53-Earth-day synodic rotation sweeping a base through 14.7 days of +120C sun
 *     into 354 uninterrupted hours of -180C lunar night.
 *   - "polar-grazing": 1.5-degree axial tilt grazing Shackleton Crater's 86%-lit rim while its
 *     4.2 km crater abyss remains frozen at -230C in permanent shadow.
 */
export const OrbitalIlluminationArc: React.FC<{
  width?: number;
  height?: number;
  mode: "diurnal" | "polar-grazing";
  accentColor?: string;
  nightColor?: string;
}> = ({
  width = 960,
  height = 360,
  mode,
  accentColor = EDITORIAL.oxidizedBrass,
  nightColor = EDITORIAL.signalCrimson,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [6, Math.max(48, durationInFrames - 18)], [0, 1], CLAMP);

  if (mode === "diurnal") {
    const compact = width < 900;
    const panelW = compact ? 256 : 278;
    const panelX = width - panelW - 14;
    const cx = compact ? width * 0.39 : width * 0.43;
    const cy = height * 0.56;
    const r = Math.min(width * (compact ? 0.132 : 0.15), height * 0.31);
    // Start at sunlit noon and rotate into deep night on right
    const angle = Math.PI + progress * Math.PI * 1.45;
    const baseX = cx + Math.cos(angle) * (r + 12);
    const baseY = cy + Math.sin(angle) * (r + 12);
    const inNight = Math.cos(angle) > 0;
    const earthDay = progress * 29.53;
    const tempC = inNight
      ? Math.round(interpolate(Math.cos(angle), [0, 0.35, 1], [-10, -140, -180], CLAMP))
      : Math.round(interpolate(-Math.cos(angle), [0, 0.5, 1], [15, 95, 120], CLAMP));
    const statusColor = inNight ? nightColor : accentColor;

    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block", width: "100%", height: "auto" }}>
        {/* Incoming parallel solar irradiance rays from left */}
        {[-60, -30, 0, 30, 60].map((dy, idx) => (
          <g key={idx}>
            <line
              x1={22}
              y1={cy + dy}
              x2={cx - r - 18}
              y2={cy + dy}
              stroke={accentColor}
              strokeWidth={2.5}
              strokeDasharray="14 10"
              strokeDashoffset={-frame * 2.8}
              strokeOpacity={0.78}
            />
          </g>
        ))}
        <text x={22} y={32} fill={accentColor} fontFamily={FONTS.mono} fontSize={compact ? 11.5 : 13} fontWeight={700} letterSpacing={1.4}>
          UNFILTERED SUN • 1,361 W/M²
        </text>

        {/* Lunar globe with sharp terminator split: sunlit left hemisphere vs pitch-black night hemisphere */}
        <circle cx={cx} cy={cy} r={r} fill="rgba(22, 28, 38, 0.96)" stroke="rgba(244,241,234,0.3)" strokeWidth={2} />
        <path
          d={`M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} Z`}
          fill="rgba(200, 155, 84, 0.24)"
        />
        {/* Night-side shadow cone */}
        <rect x={cx} y={cy - r} width={Math.max(40, panelX - cx - 16)} height={r * 2} fill="rgba(6, 9, 15, 0.62)" />
        <line x1={cx} y1={cy - r - 18} x2={cx} y2={cy + r + 18} stroke={nightColor} strokeWidth={2} strokeDasharray="6 6" />
        <text x={cx} y={cy - r - 24} textAnchor="middle" fill={nightColor} fontFamily={FONTS.mono} fontSize={compact ? 10.5 : 12} fontWeight={700} letterSpacing={1.1}>
          TERMINATOR (354 HR NIGHT)
        </text>

        {/* Orbiting surface base beacon */}
        <circle cx={cx} cy={cy} r={r + 12} fill="none" stroke="rgba(244,241,234,0.16)" strokeWidth={1.5} strokeDasharray="4 6" />
        <circle cx={baseX} cy={baseY} r={10} fill={statusColor} stroke={EDITORIAL.boneWhite} strokeWidth={2.5} />

        {/* Live Telemetry Panel cleanly anchored inside right bound */}
        <g transform={`translate(${panelX}, 44)`}>
          <rect width={panelW} height={248} fill="rgba(9,13,20,0.94)" stroke={statusColor} strokeWidth={1.8} />
          <text x={16} y={32} fill="rgba(244,241,234,0.72)" fontFamily={FONTS.mono} fontSize={11} fontWeight={700} letterSpacing={1.6}>
            SYNODIC CLOCK
          </text>
          <text x={16} y={66} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={compact ? 29 : 33} fontWeight={700}>
            DAY {earthDay.toFixed(1)} / 29.5
          </text>
          <line x1={16} y1={84} x2={panelW - 16} y2={84} stroke="rgba(244,241,234,0.16)" />
          <text x={16} y={114} fill="rgba(244,241,234,0.72)" fontFamily={FONTS.mono} fontSize={11} fontWeight={700} letterSpacing={1.6}>
            REGOLITH TEMP
          </text>
          <text x={16} y={154} fill={statusColor} fontFamily={FONTS.condensed} fontSize={compact ? 42 : 46} fontWeight={700}>
            {tempC > 0 ? `+${tempC}°C` : `${tempC}°C`}
          </text>
          <text x={16} y={194} fill={statusColor} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} letterSpacing={1.2}>
            {inNight ? "SOLAR OUTPUT: 0 W" : "SOLAR ACTIVE: 100%"}
          </text>
          <text x={16} y={218} fill="rgba(244,241,234,0.72)" fontFamily={FONTS.mono} fontSize={10.5} letterSpacing={0.8}>
            {inNight ? "VACUUM FREEZE — NO AIR" : "DAYTIME THERMAL PEAK"}
          </text>
        </g>
      </svg>
    );
  }

  // Polar-grazing mode (1.5-degree axial tilt across Shackleton Crater 21km wide x 4.2km deep)
  const rimY = height * 0.44;
  const floorY = height * 0.84;
  const mastX = width * 0.28;
  const sunOsc = Math.sin(frame * 0.055) * 14;
  const eclipsePhase = progress > 0.72;
  const beamColor = eclipsePhase ? nightColor : accentColor;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block", width: "100%", height: "auto" }}>
      {/* Grazing 1.5-degree sunlight beam skimming the rim */}
      {!eclipsePhase && (
        <polygon
          points={`0,${rimY - 72 + sunOsc} ${width},${rimY - 12 + sunOsc} ${width},${rimY + 14} 0,${rimY - 6}`}
          fill="rgba(200, 155, 84, 0.16)"
        />
      )}
      <line
        x1={16}
        y1={rimY - 46 + sunOsc}
        x2={width - 24}
        y2={rimY + 6 + sunOsc}
        stroke={beamColor}
        strokeWidth={3}
        strokeDasharray="16 10"
        strokeDashoffset={-frame * 3}
        strokeOpacity={eclipsePhase ? 0.55 : 0.92}
      />

      {/* Crater geological cross-section: sunlit rim left/right & pitch-black 4.2km permanently shadowed floor */}
      <path
        d={`M 0 ${rimY + 20} L ${mastX - 50} ${rimY} L ${mastX + 52} ${rimY} L ${width * 0.44} ${floorY} L ${width * 0.72} ${floorY} L ${width * 0.86} ${rimY + 8} L ${width} ${rimY + 24} L ${width} ${height} L 0 ${height} Z`}
        fill="rgba(28, 34, 44, 0.96)"
        stroke="rgba(244,241,234,0.34)"
        strokeWidth={2}
      />
      {/* Permanently shadowed ice zone */}
      <polygon
        points={`${mastX + 52},${rimY} ${width * 0.44},${floorY} ${width * 0.72},${floorY} ${width * 0.86},${rimY + 8}`}
        fill="rgba(6, 9, 15, 0.82)"
      />
      <rect x={width * 0.45} y={floorY - 10} width={width * 0.26} height={10} fill="#38BDF8" opacity={0.68} />

      {/* 16m Vertical Roll-Out Solar Tower perched on sunlit Shackleton Rim */}
      <g transform={`translate(${mastX}, ${rimY})`}>
        <line x1={0} y1={0} x2={0} y2={-96} stroke={EDITORIAL.boneWhite} strokeWidth={4} />
        <rect x={-16} y={-90} width={32} height={74} fill={EDITORIAL.blueprintNavy} stroke={beamColor} strokeWidth={2} />
        <line x1={-18} y1={0} x2={18} y2={0} stroke={EDITORIAL.boneWhite} strokeWidth={3} />
      </g>

      {/* Labels */}
      <text x={24} y={34} fill={beamColor} fontFamily={FONTS.mono} fontSize={width < 900 ? 12 : 14} fontWeight={700} letterSpacing={1.5}>
        {eclipsePhase
          ? "WINTER CRATER-RIM ECLIPSE • 100–160 HR BLACKOUT (0 W)"
          : "1.5° AXIAL TILT • SHACKLETON RIM SUNLIGHT 86% / YEAR"}
      </text>
      <text x={mastX + 32} y={rimY - 62} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
        16M VERTICAL SOLAR TOWER
      </text>
      <text x={width * 0.58} y={floorY - 46} textAnchor="middle" fill="#38BDF8" fontFamily={FONTS.mono} fontSize={13} fontWeight={700} letterSpacing={1.5}>
        PERMANENT SHADOW • -230°C
      </text>
      <text x={width * 0.58} y={floorY - 24} textAnchor="middle" fill="rgba(244,241,234,0.78)" fontFamily={FONTS.mono} fontSize={11}>
        4.2 KM DEEP • TRAPPED WATER ICE
      </text>
    </svg>
  );
};

/**
 * v7.4 VacuumRadiatorFinArray: GPU-fast Stefan-Boltzmann (P = e*sigma*A*T^4) infrared heat
 * rejection simulator proving why cooling a 40 kWe nuclear reactor in lunar vacuum requires
 * towering 16-meter, 134 m^2 double-sided radiator wings.
 */
export const VacuumRadiatorFinArray: React.FC<{
  width?: number;
  height?: number;
  thermalInputKw?: number;
  electricalOutputKw?: number;
  accentColor?: string;
}> = ({
  width = 960,
  height = 380,
  thermalInputKw = 160,
  electricalOutputKw = 40,
  accentColor = EDITORIAL.oxidizedBrass,
}) => {
  const frame = useCurrentFrame();
  const rejectKw = Math.max(0, thermalInputKw - electricalOutputKw);
  const compact = width < 900;
  const cx = Math.round(width * (compact ? 0.30 : 0.33));
  const panelX = Math.round(width * (compact ? 0.58 : 0.62));
  const panelRightW = Math.max(220, width - panelX - 28);
  const baseY = height - 42;
  const wingTop = 40;
  const wingH = baseY - wingTop - 68;
  const wingW = compact ? 58 : 70;
  const halfGap = compact ? 12 : 16;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block", width: "100%", height: "auto" }}>
      {/* Vacuum background indicator */}
      <rect x={14} y={12} width={width - 28} height={height - 24} fill="rgba(9,13,20,0.90)" stroke="rgba(244,241,234,0.18)" strokeWidth={1.5} />

      {/* Double-sided 16m radiator sails flanking central truss */}
      <rect x={cx - halfGap - wingW} y={wingTop} width={wingW} height={wingH} fill="rgba(244,241,234,0.10)" stroke={EDITORIAL.boneWhite} strokeWidth={2} />
      <rect x={cx + halfGap} y={wingTop} width={wingW} height={wingH} fill="rgba(244,241,234,0.10)" stroke={EDITORIAL.boneWhite} strokeWidth={2} />

      {/* Internal hot coolant channels */}
      {[-halfGap - wingW * 0.72, -halfGap - wingW * 0.28, halfGap + wingW * 0.28, halfGap + wingW * 0.72].map((dx, i) => (
        <line
          key={i}
          x1={cx + dx}
          y1={baseY - 68}
          x2={cx + dx}
          y2={wingTop + 8}
          stroke={EDITORIAL.signalCrimson}
          strokeWidth={4}
          strokeDasharray="14 10"
          strokeDashoffset={-frame * 3.4}
          strokeOpacity={0.9}
        />
      ))}

      {/* Compact uranium core + Stirling convertor drum at base (10x smaller than radiator!) */}
      <rect x={cx - 38} y={baseY - 64} width={76} height={50} rx={4} fill={EDITORIAL.blueprintNavy} stroke={accentColor} strokeWidth={2.5} />
      <text x={cx} y={baseY - 35} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={11} fontWeight={700}>
        40KW CORE
      </text>
      {/* Outrigger sled base */}
      <line x1={cx - 88} y1={baseY} x2={cx + 88} y2={baseY} stroke={EDITORIAL.boneWhite} strokeWidth={3} />
      <line x1={cx - 38} y1={baseY - 22} x2={cx - 82} y2={baseY} stroke={accentColor} strokeWidth={2.5} />
      <line x1={cx + 38} y1={baseY - 22} x2={cx + 82} y2={baseY} stroke={accentColor} strokeWidth={2.5} />

      {/* Animated Stefan-Boltzmann T^4 infrared wave fronts radiating left and right (strictly bounded clear of telemetry column!) */}
      {[0, 1, 2, 3].map((idx) => {
        const phase = (frame * 0.03 + idx * 0.25) % 1;
        const maxDist = compact ? 64 : 88;
        const dist = 12 + phase * maxDist;
        const op = (1 - phase) * 0.88;
        const outerEdge = halfGap + wingW + 6;
        return (
          <g key={idx} opacity={op}>
            <path
              d={`M ${cx - outerEdge - dist} ${wingTop + 26} Q ${cx - outerEdge - 14 - dist} ${wingTop + wingH / 2} ${cx - outerEdge - dist} ${wingTop + wingH - 26}`}
              fill="none"
              stroke={EDITORIAL.signalCrimson}
              strokeWidth={3}
            />
            <path
              d={`M ${cx + outerEdge + dist} ${wingTop + 26} Q ${cx + outerEdge + 14 + dist} ${wingTop + wingH / 2} ${cx + outerEdge + dist} ${wingTop + wingH - 26}`}
              fill="none"
              stroke={EDITORIAL.signalCrimson}
              strokeWidth={3}
            />
          </g>
        );
      })}

      {/* Right telemetry column — strictly separated from infrared arcs with generous right padding */}
      <g transform={`translate(${panelX}, 46)`}>
        <text x={0} y={18} fill={accentColor} fontFamily={FONTS.mono} fontSize={compact ? 11.5 : 13} fontWeight={700} letterSpacing={1.5}>
          STEFAN-BOLTZMANN LAW
        </text>
        <text x={0} y={54} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={compact ? 32 : 38} fontWeight={700}>
          P = ε · σ · A · T⁴
        </text>
        <line x1={0} y1={70} x2={panelRightW} y2={70} stroke="rgba(244,241,234,0.18)" />
        <text x={0} y={102} fill="rgba(244,241,234,0.78)" fontFamily={FONTS.mono} fontSize={compact ? 11.5 : 12.5} fontWeight={700}>
          THERMAL INPUT: {thermalInputKw} KWt
        </text>
        <text x={0} y={130} fill={accentColor} fontFamily={FONTS.mono} fontSize={compact ? 12 : 13} fontWeight={700}>
          ELECTRIC OUT: {electricalOutputKw} KWe (25%)
        </text>
        <text x={0} y={158} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={compact ? 12 : 13} fontWeight={700}>
          VACUUM IR REJECT: {rejectKw} KWt
        </text>
        <line x1={0} y1={178} x2={panelRightW} y2={178} stroke="rgba(244,241,234,0.18)" />
        <text x={0} y={212} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={compact ? 30 : 34} fontWeight={700}>
          16M TALL • 134 M² SAIL
        </text>
        <text x={0} y={242} fill="rgba(244,241,234,0.76)" fontFamily={FONTS.mono} fontSize={compact ? 11 : 12}>
          AIR CONVECTION: 0 W (VACUUM)
        </text>
        <text x={0} y={266} fill="rgba(244,241,234,0.76)" fontFamily={FONTS.mono} fontSize={compact ? 11 : 12}>
          RADIATOR = 10X CORE HEIGHT
        </text>
      </g>
    </svg>
  );
};

/**
 * v7.5 GrainBoundaryCreepSim: GPU-fast metallurgy crystal-lattice comparator showing why
 * polycrystalline cast turbine blades crack along random grain boundaries under 18-ton
 * centrifugal pull vs a Bridgman spiral-helix [001] single-crystal nickel superalloy.
 */
export const GrainBoundaryCreepSim: React.FC<{
  width?: number;
  height?: number;
  centrifugalTons?: number;
  accentColor?: string;
}> = ({
  width = 980,
  height = 380,
  centrifugalTons = 18,
  accentColor = EDITORIAL.oxidizedBrass,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [6, Math.max(48, durationInFrames - 16)], [0, 1], CLAMP);
  const compact = width < 860;
  const gap = compact ? 18 : 26;
  const panelW = Math.floor((width - 28 - gap) / 2);
  const leftX = 14;
  const rightX = leftX + panelW + gap;
  const crackGap = interpolate(progress, [0.15, 0.85], [0, 9], CLAMP);
  const growthY = interpolate(progress, [0.05, 0.9], [height - 70, 92], CLAMP);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block", width: "100%", height: "auto" }}>
      {/* LEFT PANEL: Polycrystalline cast alloy fracturing along horizontal grain boundaries */}
      <g transform={`translate(${leftX}, 10)`}>
        <rect width={panelW} height={height - 20} fill="rgba(24,10,14,0.92)" stroke={EDITORIAL.signalCrimson} strokeWidth={1.8} />
        <text x={18} y={30} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={compact ? 11 : 13} fontWeight={700} letterSpacing={1.4}>
          POLYCRYSTALLINE CAST (FAILS)
        </text>
        <text x={18} y={54} fill="rgba(244,241,234,0.78)" fontFamily={FONTS.mono} fontSize={compact ? 10 : 11.5}>
          GRAIN BOUNDARIES SLIDE UNDER {centrifugalTons}T PULL
        </text>

        {/* Upper crystal grains pulling upward under centrifugal load */}
        <g transform={`translate(0, ${(-crackGap * 0.5).toFixed(1)})`}>
          <polygon
            points={`42,84 ${panelW * 0.48},78 ${panelW * 0.56},148 34,158`}
            fill="rgba(200,155,84,0.18)"
            stroke="rgba(244,241,234,0.45)"
            strokeWidth={1.8}
          />
          <polygon
            points={`${panelW * 0.48},78 ${panelW - 38},88 ${panelW - 32},164 ${panelW * 0.56},148`}
            fill="rgba(56,189,248,0.14)"
            stroke="rgba(244,241,234,0.45)"
            strokeWidth={1.8}
          />
        </g>

        {/* Glowing crimson creep fracture opening between upper & lower grains */}
        <path
          d={`M 36 ${164 + crackGap * 0.1} L ${panelW * 0.34} ${156 - crackGap * 0.15} L ${panelW * 0.58} ${172 + crackGap * 0.25} L ${panelW - 34} ${166}`}
          fill="none"
          stroke={EDITORIAL.signalCrimson}
          strokeWidth={2.5 + crackGap * 0.45}
          strokeOpacity={0.92}
        />

        {/* Lower crystal grains */}
        <g transform={`translate(0, ${(crackGap * 0.5).toFixed(1)})`}>
          <polygon
            points={`34,174 ${panelW * 0.52},178 ${panelW * 0.46},268 42,272`}
            fill="rgba(148,163,184,0.16)"
            stroke="rgba(244,241,234,0.42)"
            strokeWidth={1.8}
          />
          <polygon
            points={`${panelW * 0.52},178 ${panelW - 32},172 ${panelW - 40},274 ${panelW * 0.46},268`}
            fill="rgba(200,155,84,0.14)"
            stroke="rgba(244,241,234,0.42)"
            strokeWidth={1.8}
          />
        </g>

        <rect x={18} y={height - 76} width={panelW - 36} height={42} fill="rgba(42,10,16,0.94)" stroke={EDITORIAL.signalCrimson} strokeWidth={1.2} />
        <text x={panelW / 2} y={height - 50} textAnchor="middle" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={compact ? 11 : 12.5} fontWeight={700}>
          INTERGRANULAR CREEP CRACK AT ~1,000°C
        </text>
      </g>

      {/* RIGHT PANEL: Single-Crystal [001] Bridgman Spiral Selector (0 Grain Boundaries) */}
      <g transform={`translate(${rightX}, 10)`}>
        <rect width={panelW} height={height - 20} fill="rgba(9,16,28,0.94)" stroke={accentColor} strokeWidth={1.8} />
        <text x={18} y={30} fill={accentColor} fontFamily={FONTS.mono} fontSize={compact ? 11 : 13} fontWeight={700} letterSpacing={1.4}>
          SINGLE-CRYSTAL CMSX-4 [001]
        </text>
        <text x={18} y={54} fill="rgba(244,241,234,0.78)" fontFamily={FONTS.mono} fontSize={compact ? 10 : 11.5}>
          SPIRAL HELIX SELECTOR • 0 GRAIN BOUNDARIES
        </text>

        {/* Ordered gamma-prime Ni3Al cubic precipitate lattice */}
        <rect x={36} y={78} width={panelW - 72} height={192} fill="rgba(14,42,77,0.52)" stroke="rgba(244,241,234,0.28)" strokeWidth={1.6} />
        {[0, 1, 2, 3, 4, 5].map((col) =>
          [0, 1, 2, 3].map((row) => {
            const cellW = (panelW - 96) / 6;
            const cellH = 42;
            const gx = 48 + col * cellW;
            const gy = 88 + row * cellH;
            const solidified = gy + 16 >= growthY;
            return (
              <rect
                key={`${col}-${row}`}
                x={gx + 4}
                y={gy + 4}
                width={cellW - 10}
                height={cellH - 10}
                rx={3}
                fill={solidified ? "rgba(200,155,84,0.34)" : "rgba(200,30,30,0.16)"}
                stroke={solidified ? accentColor : "rgba(244,241,234,0.18)"}
                strokeWidth={solidified ? 1.6 : 1}
              />
            );
          }),
        )}
        {/* Climbing directional solidification thermal front */}
        <line x1={32} y1={growthY} x2={panelW - 32} y2={growthY} stroke={EDITORIAL.boneWhite} strokeWidth={2.4} strokeDasharray="8 6" />
        <text x={panelW - 40} y={Math.max(94, growthY - 8)} textAnchor="end" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={10.5} fontWeight={700}>
          3–5 MM/MIN GROWTH FRONT
        </text>

        <rect x={18} y={height - 76} width={panelW - 36} height={42} fill="rgba(14,42,77,0.94)" stroke={accentColor} strokeWidth={1.2} />
        <text x={panelW / 2} y={height - 50} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={compact ? 11 : 12.5} fontWeight={700}>
          70% GAMMA-PRIME CUBES • 25,000+ HR LIFE
        </text>
      </g>
    </svg>
  );
};

/**
 * v7.5 BoundaryLayerCoolingFlow: GPU-fast turbine airfoil cross-section simulator illustrating
 * 600C internal serpentine bleed air erupting through laser-drilled 0.3mm film-cooling micro-holes
 * to shield a 1,100C CMSX-4 single-crystal blade inside a 1,700C supersonic flame stream.
 */
export const BoundaryLayerCoolingFlow: React.FC<{
  width?: number;
  height?: number;
  gasTempC?: number;
  bleedTempC?: number;
  metalTempC?: number;
  accentColor?: string;
}> = ({
  width = 980,
  height = 380,
  gasTempC = 1700,
  bleedTempC = 600,
  metalTempC = 1100,
  accentColor = EDITORIAL.oxidizedBrass,
}) => {
  const frame = useCurrentFrame();
  const compact = width < 860;
  const panelW = compact ? 276 : 316;
  const panelX = width - panelW - 18;
  const bladeLeft = compact ? 132 : 185;
  const bladeRight = panelX - (compact ? 30 : 48);
  const midY = height * 0.54;

  // Smooth cambered turbine airfoil contour
  const airfoilD = `M ${bladeLeft} ${midY + 6} C ${bladeLeft + 26} ${midY - 86}, ${bladeLeft + (bladeRight - bladeLeft) * 0.45} ${midY - 96}, ${bladeRight} ${midY + 18} C ${bladeLeft + (bladeRight - bladeLeft) * 0.52} ${midY + 54}, ${bladeLeft + 46} ${midY + 58}, ${bladeLeft} ${midY + 6} Z`;
  const cavityD = `M ${bladeLeft + 36} ${midY + 2} C ${bladeLeft + 54} ${midY - 46}, ${bladeLeft + (bladeRight - bladeLeft) * 0.44} ${midY - 50}, ${bladeRight - 54} ${midY + 8} C ${bladeLeft + (bladeRight - bladeLeft) * 0.48} ${midY + 24}, ${bladeLeft + 62} ${midY + 28}, ${bladeLeft + 36} ${midY + 2} Z`;
  const filmUpperD = `M ${bladeLeft - 8} ${midY + 2} C ${bladeLeft + 22} ${midY - 102}, ${bladeLeft + (bladeRight - bladeLeft) * 0.48} ${midY - 110}, ${bladeRight + 16} ${midY + 8}`;
  const filmLowerD = `M ${bladeLeft - 4} ${midY + 16} C ${bladeLeft + 48} ${midY + 72}, ${bladeLeft + (bladeRight - bladeLeft) * 0.54} ${midY + 68}, ${bladeRight + 14} ${midY + 28}`;

  const panelH = height - 48;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block", width: "100%", height: "auto" }}>
      <rect x={12} y={10} width={width - 24} height={height - 20} fill="rgba(9,13,20,0.92)" stroke="rgba(244,241,234,0.18)" strokeWidth={1.5} />

      {/* 1,700C oncoming crimson supersonic combustor flame streamlines from left */}
      {[-94, -52, 0, 56, 98].map((dy, idx) => (
        <line
          key={idx}
          x1={24}
          y1={midY + dy}
          x2={bladeLeft - 24}
          y2={midY + dy * 0.85}
          stroke={EDITORIAL.signalCrimson}
          strokeWidth={3.2}
          strokeDasharray="18 12"
          strokeDashoffset={-frame * 5.2}
          strokeOpacity={0.86}
        />
      ))}
      <text x={24} y={40} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={compact ? 11 : 13} fontWeight={700} letterSpacing={1.4}>
        {gasTempC.toLocaleString("en-US")}°C COMBUSTOR GAS (+300°C ABOVE MELTING)
      </text>

      {/* Protective 0.5mm cool laminar boundary-layer air film hugging upper & lower airfoil walls */}
      <path d={filmUpperD} fill="none" stroke="#38BDF8" strokeWidth={10} strokeOpacity={0.28} />
      <path d={filmUpperD} fill="none" stroke="#38BDF8" strokeWidth={3.2} strokeDasharray="16 10" strokeDashoffset={-frame * 4.2} />
      <path d={filmLowerD} fill="none" stroke="#38BDF8" strokeWidth={8} strokeOpacity={0.24} />
      <path d={filmLowerD} fill="none" stroke="#38BDF8" strokeWidth={2.6} strokeDasharray="14 10" strokeDashoffset={-frame * 3.8} />

      {/* CMSX-4 single-crystal blade shell with YSZ ceramic TBC outer edge */}
      <path d={airfoilD} fill="rgba(28,36,50,0.98)" stroke={accentColor} strokeWidth={4} />
      {/* Internal hollow serpentine cooling cavity fed by 600C compressor bleed air */}
      <path d={cavityD} fill="rgba(14,42,77,0.96)" stroke="#38BDF8" strokeWidth={2} />

      {/* Micro-jets firing out of laser-drilled 0.3mm cooling holes */}
      {[0.18, 0.34, 0.50, 0.66].map((t, i) => {
        const hx = bladeLeft + (bladeRight - bladeLeft) * t;
        const hy = midY - (i === 0 ? 44 : i === 1 ? 66 : i === 2 ? 62 : 40);
        return (
          <g key={i}>
            <line x1={hx} y1={hy + 14} x2={hx + 6} y2={hy - 12} stroke="#38BDF8" strokeWidth={2.4} strokeDasharray="5 4" strokeDashoffset={-frame * 2.5} />
            <circle cx={hx + 4} cy={hy - 4} r={3.2} fill={EDITORIAL.boneWhite} />
          </g>
        );
      })}

      <text x={(bladeLeft + bladeRight) * 0.48} y={midY + 6} textAnchor="middle" fill="#7DD3FC" fontFamily={FONTS.mono} fontSize={compact ? 10.5 : 12.5} fontWeight={700}>
        {bleedTempC}°C BLEED AIR MAZE
      </text>
      <text x={(bladeLeft + bladeRight) * 0.48} y={height - 32} textAnchor="middle" fill={accentColor} fontFamily={FONTS.mono} fontSize={compact ? 10 : 12} fontWeight={700}>
        {compact ? "300–400 MICRO-HOLES (0.3MM) + 200-MICRON YSZ" : "300–400 LASER MICRO-HOLES (0.3MM) + 200-MICRON YSZ CERAMIC COAT"}
      </text>

      {/* Right thermal drop telemetry panel — widened with crisp vertical rhythm & zero border overflow */}
      <g transform={`translate(${panelX}, 24)`}>
        <rect width={panelW} height={panelH} fill="rgba(11,17,28,0.96)" stroke={accentColor} strokeWidth={1.6} />
        <text x={18} y={32} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={11} fontWeight={700} letterSpacing={1.4}>
          EXTERNAL FLAME GAS
        </text>
        <text x={18} y={72} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={compact ? 34 : 38} fontWeight={700}>
          {gasTempC.toLocaleString("en-US")}°C
        </text>
        <line x1={18} y1={90} x2={panelW - 18} y2={90} stroke="rgba(244,241,234,0.16)" />

        <text x={18} y={118} fill="#38BDF8" fontFamily={FONTS.mono} fontSize={11} fontWeight={700} letterSpacing={1.4}>
          FILM AIR + YSZ DROP
        </text>
        <text x={18} y={158} fill="#7DD3FC" fontFamily={FONTS.condensed} fontSize={compact ? 32 : 36} fontWeight={700}>
          -{gasTempC - metalTempC}°C SHIELD
        </text>
        <line x1={18} y1={176} x2={panelW - 18} y2={176} stroke="rgba(244,241,234,0.16)" />

        <text x={18} y={204} fill={accentColor} fontFamily={FONTS.mono} fontSize={11} fontWeight={700} letterSpacing={1.4}>
          CMSX-4 ALLOY CORE
        </text>
        <text x={18} y={244} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={compact ? 34 : 38} fontWeight={700}>
          {metalTempC.toLocaleString("en-US")}°C SAFE
        </text>
        <text x={18} y={276} fill="rgba(244,241,234,0.78)" fontFamily={FONTS.mono} fontSize={10.5} fontWeight={700}>
          BELOW 1,350°C MELTING POINT
        </text>
      </g>
    </svg>
  );
};

/**
 * v8 AeroelasticFlutterSim: GPU-fast wind-tunnel cross-section physics simulator comparing
 * 1940 Tacoma Narrows bluff solid plate-girder torsional flutter (negative aerodynamic damping at 68 km/h)
 * against the 2022 1915 Canakkale slotted twin-box airfoil deck (9-meter central air gap venting pressure
 * past 300 km/h). Supports `bare` mode for direct placement inside v8 AnnotatedCutawayOverlay.
 */
export const AeroelasticFlutterSim: React.FC<{
  width?: number;
  height?: number;
  mode?: "tacoma-solid" | "twin-box-slotted" | "compare";
  bare?: boolean;
  accentColor?: string;
}> = ({
  width = 1040,
  height = 420,
  mode = "compare",
  bare = false,
  accentColor = EDITORIAL.oxidizedBrass,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const compact = width < 860;
  const ampGrow = interpolate(frame, [0, Math.min(180, Math.max(60, durationInFrames * 0.72))], [0.22, 1.0], CLAMP);
  const tacomaTiltDeg = Math.sin(frame * 0.14) * 26 * ampGrow;
  const tacomaHeaveY = Math.cos(frame * 0.14) * 14 * ampGrow;
  const twinTiltDeg = Math.sin(frame * 0.08) * 0.8;

  const renderTacoma = (ox: number, w: number, h: number) => {
    const cx = ox + w * 0.52;
    const cy = h * 0.52;
    const solo = mode === "tacoma-solid";
    const deckW = solo ? Math.min(440, w * 0.44) : Math.min(260, w * 0.56);
    const girderH = solo ? (compact ? 44 : 58) : (compact ? 38 : 44);
    return (
      <g>
        {!bare && (
          <rect x={ox} y={8} width={w} height={h - 16} fill="rgba(26,10,14,0.88)" stroke={EDITORIAL.signalCrimson} strokeWidth={1.6} />
        )}
        <text x={ox + 18} y={34} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={compact ? 11.5 : 14} fontWeight={700} letterSpacing={1.4}>
          1940 SOLID PLATE GIRDER (68 KM/H)
        </text>

        {/* Steady oncoming wind streamlines from left */}
        {[-68, -24, 24, 68].map((dy, i) => (
          <line
            key={i}
            x1={ox + 22}
            y1={cy + dy}
            x2={cx - deckW * 0.58}
            y2={cy + dy}
            stroke="rgba(244,241,234,0.68)"
            strokeWidth={solo ? 3.2 : 2.4}
            strokeDasharray="18 12"
            strokeDashoffset={-frame * 4.4}
          />
        ))}

        {/* Shedding Karman vortices behind bluff wall */}
        {[0, 1, 2].map((v) => {
          const phase = ((frame * 3.4 + v * 58) % 174);
          const vx = cx + deckW * 0.50 + phase * (compact ? 0.52 : 0.85);
          const vy = cy + Math.sin(phase * 0.09 + v * 2.1) * (36 + ampGrow * 18);
          const r = (solo ? 15 : 11) + v * 4;
          return (
            <circle
              key={v}
              cx={vx}
              cy={vy}
              r={r}
              fill="none"
              stroke={EDITORIAL.signalCrimson}
              strokeWidth={solo ? 3.0 : 2.2}
              strokeDasharray="9 6"
              strokeOpacity={Math.max(0.22, 0.9 - phase / 210)}
            />
          );
        })}

        {/* Twisting solid H-section bridge deck */}
        <g transform={`translate(${cx}, ${cy + tacomaHeaveY}) rotate(${tacomaTiltDeg.toFixed(2)})`}>
          {/* Asymmetric trapped pressure arrows pumping energy into twist */}
          <line x1={-deckW * 0.34} y1={girderH * 0.6 + 32} x2={-deckW * 0.34} y2={girderH * 0.5 + 4} stroke={EDITORIAL.signalCrimson} strokeWidth={4} />
          <polygon points={`${-deckW * 0.34},${girderH * 0.5 - 2} ${-deckW * 0.34 - 8},${girderH * 0.5 + 12} ${-deckW * 0.34 + 8},${girderH * 0.5 + 12}`} fill={EDITORIAL.signalCrimson} />
          <line x1={deckW * 0.34} y1={-girderH * 0.6 - 32} x2={deckW * 0.34} y2={-girderH * 0.5 - 4} stroke={EDITORIAL.signalCrimson} strokeWidth={4} />
          <polygon points={`${deckW * 0.34},${-girderH * 0.5 + 2} ${deckW * 0.34 - 8},${-girderH * 0.5 - 12} ${deckW * 0.34 + 8},${-girderH * 0.5 - 12}`} fill={EDITORIAL.signalCrimson} />
          {/* Solid H-plate girder cross-section */}
          <rect x={-deckW / 2} y={-girderH / 2} width={14} height={girderH} fill="#94A3B8" stroke={EDITORIAL.boneWhite} strokeWidth={1.8} />
          <rect x={deckW / 2 - 14} y={-girderH / 2} width={14} height={girderH} fill="#94A3B8" stroke={EDITORIAL.boneWhite} strokeWidth={1.8} />
          <rect x={-deckW / 2} y={-7} width={deckW} height={14} fill="#475569" stroke={EDITORIAL.boneWhite} strokeWidth={1.8} />
        </g>

        <rect x={ox + w * 0.5 - (compact ? 210 : 240)} y={h - 46} width={compact ? 420 : 480} height={30} fill="rgba(26,10,14,0.94)" stroke={EDITORIAL.signalCrimson} strokeWidth={1.2} />
        <text x={ox + w * 0.5} y={h - 26} textAnchor="middle" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={compact ? 11.5 : 13} fontWeight={700}>
          TORSION {Math.abs(tacomaTiltDeg).toFixed(0)}° • NEGATIVE DAMPING SNAP
        </text>
      </g>
    );
  };

  const renderTwinBox = (ox: number, w: number, h: number) => {
    const cx = ox + w * 0.52;
    const cy = h * 0.48;
    const boxW = Math.min(124, w * 0.24);
    const slotW = Math.min(68, w * 0.14);
    const boxH = compact ? 22 : 26;
    const leftBoxRight = -slotW / 2;
    const rightBoxLeft = slotW / 2;
    const leftNose = leftBoxRight - boxW;
    const rightTail = rightBoxLeft + boxW;

    return (
      <g>
        {!bare && (
          <rect x={ox} y={8} width={w} height={h - 16} fill="rgba(9,18,32,0.88)" stroke={accentColor} strokeWidth={1.6} />
        )}
        <text x={ox + 18} y={34} fill={accentColor} fontFamily={FONTS.mono} fontSize={compact ? 11.5 : 13.5} fontWeight={700} letterSpacing={1.4}>
          2022 TWIN-BOX SLOTTED DECK (300+ KM/H)
        </text>

        {/* Smooth laminar streamlines slicing cleanly across airfoil noses (strictly above cy+40) */}
        {[-44, -22, 22, 40].map((dy, i) => (
          <path
            key={i}
            d={`M ${ox + 18} ${cy + dy} C ${cx - boxW} ${cy + dy * 1.04}, ${cx + boxW} ${cy + dy * 1.04}, ${ox + w - 22} ${cy + dy}`}
            fill="none"
            stroke="#38BDF8"
            strokeWidth={2.3}
            strokeDasharray="18 12"
            strokeDashoffset={-frame * 5.0}
            strokeOpacity={0.82}
          />
        ))}

        {/* Central 9-meter pressure-relief vent jet shooting vertically up through slot (terminates strictly above slot pill) */}
        {[-12, 0, 12].map((dx, i) => (
          <g key={i}>
            <line
              x1={cx + dx}
              y1={cy + 38}
              x2={cx + dx}
              y2={cy - 58}
              stroke={accentColor}
              strokeWidth={2.6}
              strokeDasharray="10 8"
              strokeDashoffset={frame * 3.4}
            />
            <polygon points={`${cx + dx},${cy - 64} ${cx + dx - 5},${cy - 52} ${cx + dx + 5},${cy - 52}`} fill={accentColor} />
          </g>
        ))}

        {/* Streamlined twin-box airfoil cross-section with 9m open central air slot */}
        <g transform={`translate(${cx}, ${cy}) rotate(${twinTiltDeg.toFixed(2)})`}>
          {/* Transverse crossbeam bridging the 9m open slot */}
          <line x1={leftBoxRight} y1={0} x2={rightBoxLeft} y2={0} stroke="rgba(244,241,234,0.55)" strokeWidth={3} strokeDasharray="6 4" />
          {/* Left tapered aerodynamic box */}
          <polygon
            points={`${leftNose},0 ${leftNose + 24},${-boxH / 2} ${leftBoxRight - 10},${-boxH / 2} ${leftBoxRight},0 ${leftBoxRight - 10},${boxH / 2} ${leftNose + 24},${boxH / 2}`}
            fill="rgba(30,45,68,0.96)"
            stroke={EDITORIAL.boneWhite}
            strokeWidth={2}
          />
          {/* Right tapered aerodynamic box */}
          <polygon
            points={`${rightBoxLeft},0 ${rightBoxLeft + 10},${-boxH / 2} ${rightTail - 24},${-boxH / 2} ${rightTail},0 ${rightTail - 24},${boxH / 2} ${rightBoxLeft + 10},${boxH / 2}`}
            fill="rgba(30,45,68,0.96)"
            stroke={EDITORIAL.boneWhite}
            strokeWidth={2}
          />
        </g>

        {/* Clean non-overlapping 9M AIR SLOT pill strictly below cy + 40 streamline & arrows */}
        <line x1={cx + leftBoxRight} y1={cy + 58} x2={cx + rightBoxLeft} y2={cy + 58} stroke={accentColor} strokeWidth={2.2} />
        <rect x={cx - 64} y={cy + 66} width={128} height={26} fill="rgba(9,18,32,0.96)" stroke={accentColor} strokeWidth={1.3} />
        <text x={cx} y={cy + 83} textAnchor="middle" fill={accentColor} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
          9M AIR SLOT
        </text>

        <rect x={ox + w * 0.5 - (compact ? 210 : 240)} y={h - 46} width={compact ? 420 : 480} height={30} fill="rgba(9,18,32,0.94)" stroke="#38BDF8" strokeWidth={1.2} />
        <text x={ox + w * 0.5} y={h - 26} textAnchor="middle" fill="#7DD3FC" fontFamily={FONTS.mono} fontSize={compact ? 11.5 : 13} fontWeight={700}>
          PRESSURE EQUALIZED • ZERO FLUTTER &gt; 300 KM/H
        </text>
      </g>
    );
  };

  if (mode === "tacoma-solid") {
    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block", width: "100%", height: "auto" }}>
        {renderTacoma(12, width - 24, height)}
      </svg>
    );
  }
  if (mode === "twin-box-slotted") {
    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block", width: "100%", height: "auto" }}>
        {renderTwinBox(12, width - 24, height)}
      </svg>
    );
  }
  const gap = compact ? 14 : 22;
  const halfW = Math.floor((width - 24 - gap) / 2);
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block", width: "100%", height: "auto" }}>
      {renderTacoma(12, halfW, height)}
      {renderTwinBox(12 + halfW + gap, halfW, height)}
    </svg>
  );
};

/**
 * v8 CatenaryTensionLoadSim: GPU-fast suspension bridge global-geometry simulator with 3 modes:
 *   - "catenary-load": Live 120,000-ton horizontal pull vectors, 13 animated vertical hangers & 318m tower compression
 *   - "earth-curvature": Exaggerated Earth-arc plumb-line geometry showing 10.1 cm top tower divergence
 *   - "thermal-breathe": Winter (-10C) to Summer (+40C) 1.5-meter roadway expansion across truly interleaved comb teeth
 */
export const CatenaryTensionLoadSim: React.FC<{
  width?: number;
  height?: number;
  mode?: "catenary-load" | "earth-curvature" | "thermal-breathe";
  bare?: boolean;
  accentColor?: string;
}> = ({
  width = 1040,
  height = 420,
  mode = "earth-curvature",
  bare = false,
  accentColor = EDITORIAL.oxidizedBrass,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const compact = width < 920;
  const prog = interpolate(frame, [10, Math.max(70, durationInFrames - 18)], [0, 1], CLAMP);

  if (mode === "earth-curvature") {
    const cx = width * 0.5;
    const baseR = compact ? 920 : 1240;
    const horizonBaseY = height - 80;
    const earthCenterY = horizonBaseY + baseR;
    const spanAngleRad = 0.21;
    const towerLen = compact ? 172 : 205;

    const pt = (ang: number, r: number) => ({
      x: cx + Math.sin(ang) * r,
      y: earthCenterY - Math.cos(ang) * r,
    });
    const leftBase = pt(-spanAngleRad, baseR);
    const rightBase = pt(spanAngleRad, baseR);
    const leftTop = pt(-spanAngleRad, baseR + towerLen);
    const rightTop = pt(spanAngleRad, baseR + towerLen);
    const midSag = pt(0, baseR + towerLen * 0.34);

    const revealArc = interpolate(prog, [0, 0.55], [0, 1], CLAMP);
    const footerW = compact ? Math.min(width - 44, 560) : 700;
    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block", width: "100%", height: "auto" }}>
        {!bare && (
          <rect x={10} y={8} width={width - 20} height={height - 16} fill="rgba(9,14,24,0.88)" stroke="rgba(244,241,234,0.18)" strokeWidth={1.4} />
        )}
        {/* Exaggerated curved Earth horizon strictly above footer pill */}
        <path
          d={`M 36 ${horizonBaseY + 18} Q ${cx} ${horizonBaseY - 72} ${width - 36} ${horizonBaseY + 18}`}
          fill="rgba(14,42,77,0.52)"
          stroke="#38BDF8"
          strokeWidth={2.5}
        />
        {/* Radial gravity plumb lines converging toward Earth's core (stopping strictly above footer) */}
        <line x1={leftTop.x} y1={leftTop.y} x2={leftBase.x + (leftBase.x - leftTop.x) * 0.16} y2={horizonBaseY + 16} stroke="rgba(244,241,234,0.28)" strokeWidth={1.4} strokeDasharray="5 5" />
        <line x1={rightTop.x} y1={rightTop.y} x2={rightBase.x + (rightBase.x - rightTop.x) * 0.16} y2={horizonBaseY + 16} stroke="rgba(244,241,234,0.28)" strokeWidth={1.4} strokeDasharray="5 5" />

        {/* Vertical reference dashed lines straight up from tower bases to reveal angular tilt */}
        <line x1={leftBase.x} y1={leftBase.y} x2={leftBase.x} y2={leftTop.y - 12} stroke="rgba(200,155,84,0.45)" strokeWidth={1.6} strokeDasharray="4 4" />
        <line x1={rightBase.x} y1={rightBase.y} x2={rightBase.x} y2={rightTop.y - 12} stroke="rgba(200,155,84,0.45)" strokeWidth={1.6} strokeDasharray="4 4" />

        {/* 318m Crimson Bridge Pylons standing dead-perpendicular to Earth's curved surface */}
        <line x1={leftBase.x} y1={leftBase.y} x2={leftTop.x} y2={leftTop.y} stroke={EDITORIAL.signalCrimson} strokeWidth={10} strokeLinecap="butt" />
        <line x1={rightBase.x} y1={rightBase.y} x2={rightTop.x} y2={rightTop.y} stroke={EDITORIAL.signalCrimson} strokeWidth={10} strokeLinecap="butt" />

        {/* Parabolic catenary cable linking both diverging tower tops */}
        <path
          d={`M ${leftTop.x} ${leftTop.y} Q ${midSag.x} ${midSag.y} ${rightTop.x} ${rightTop.y}`}
          fill="none"
          stroke={EDITORIAL.boneWhite}
          strokeWidth={3.2}
        />

        {/* Top width caliper callout: +10.1 CM wider at 318m top */}
        <g opacity={revealArc}>
          <line x1={leftTop.x} y1={leftTop.y - 26} x2={rightTop.x} y2={rightTop.y - 26} stroke={accentColor} strokeWidth={2.4} />
          <line x1={leftTop.x} y1={leftTop.y - 34} x2={leftTop.x} y2={leftTop.y - 18} stroke={accentColor} strokeWidth={2.4} />
          <line x1={rightTop.x} y1={rightTop.y - 34} x2={rightTop.x} y2={rightTop.y - 18} stroke={accentColor} strokeWidth={2.4} />
          <rect x={cx - 148} y={leftTop.y - 54} width={296} height={36} fill="rgba(14,42,77,0.96)" stroke={accentColor} strokeWidth={1.4} />
          <text x={cx} y={leftTop.y - 30} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={compact ? 12 : 14} fontWeight={700}>
            TOP SPAN: 2,023 M + 10.1 CM
          </text>
        </g>

        {/* Clean non-overlapping footer pill strictly below horizonBaseY + 18 */}
        <rect x={cx - footerW / 2} y={height - 46} width={footerW} height={32} fill="rgba(9,16,28,0.96)" stroke="#38BDF8" strokeWidth={1.2} />
        <text x={cx} y={height - 25} textAnchor="middle" fill="#7DD3FC" fontFamily={FONTS.mono} fontSize={compact ? 11.5 : 13} fontWeight={700} letterSpacing={1.2}>
          {compact ? "BASE SPAN: 2,023 M • EARTH R = 6,371 KM" : "BASE SPAN: 2,023 M • EARTH RADIUS 6,371 KM (EXAGGERATED ARC)"}
        </text>
      </svg>
    );
  }

  if (mode === "thermal-breathe") {
    const tempPhase = Math.sin(frame * 0.045) * 0.5 + 0.5;
    const tempC = Math.round(-10 + tempPhase * 50);
    const expandM = (tempPhase * 1.5).toFixed(2);
    // Slide distance pulls interlocked comb teeth smoothly together/apart without head-on collision
    const slidePx = interpolate(tempPhase, [0, 1], [34, 4], CLAMP);
    const cy = height * 0.50;
    const midX = width * 0.5;
    const leftTeethY = [-62, -30, 2, 34];
    const rightTeethY = [-46, -14, 18, 50];
    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block", width: "100%", height: "auto" }}>
        {!bare && (
          <rect x={10} y={8} width={width - 20} height={height - 16} fill="rgba(9,14,24,0.88)" stroke="rgba(244,241,234,0.18)" strokeWidth={1.4} />
        )}
        <rect x={24} y={18} width={compact ? 460 : 620} height={32} fill="rgba(9,16,28,0.92)" stroke={tempC > 22 ? EDITORIAL.signalCrimson : "#38BDF8"} strokeWidth={1.2} />
        <text x={38} y={39} fill={tempC > 22 ? EDITORIAL.crimsonText : "#7DD3FC"} fontFamily={FONTS.mono} fontSize={compact ? 12 : 14} fontWeight={700} letterSpacing={1.4}>
          STEEL DECK TEMP: {tempC > 0 ? `+${tempC}` : tempC}°C • THERMAL GROWTH: +{expandM} M
        </text>
        {/* Left deck edge + 4 staggered steel comb fingers (rows -62, -30, +2, +34) */}
        <g transform={`translate(${(-slidePx).toFixed(1)}, 0)`}>
          <rect x={64} y={cy - 78} width={midX - 118} height={156} fill="rgba(18,28,44,0.72)" stroke={EDITORIAL.boneWhite} strokeWidth={2} />
          {leftTeethY.map((dy, i) => (
            <rect key={`l-${i}`} x={midX - 54} y={cy + dy} width={96} height={14} rx={3} fill="#CBD5E1" stroke={EDITORIAL.boneWhite} strokeWidth={1.3} />
          ))}
        </g>
        {/* Right deck edge + 4 interleaved brass comb fingers (rows -46, -14, +18, +50 — strictly between left teeth!) */}
        <g transform={`translate(${slidePx.toFixed(1)}, 0)`}>
          <rect x={midX + 54} y={cy - 78} width={midX - 118} height={156} fill="rgba(18,28,44,0.72)" stroke={accentColor} strokeWidth={2} />
          {rightTeethY.map((dy, i) => (
            <rect key={`r-${i}`} x={midX - 42} y={cy + dy} width={96} height={14} rx={3} fill={accentColor} stroke={EDITORIAL.boneWhite} strokeWidth={1.3} />
          ))}
        </g>
        <rect x={midX - 330} y={height - 46} width={660} height={30} fill="rgba(9,16,28,0.94)" stroke={accentColor} strokeWidth={1.2} />
        <text x={midX} y={height - 26} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={compact ? 11.5 : 13} fontWeight={700}>
          INTERLOCKING STEEL FINGER JOINTS ABSORB 1.5M WINTER-TO-SUMMER EXPANSION
        </text>
      </svg>
    );
  }

  // Default: "catenary-load" — live parabolic main cable tension + 13 animated vertical hangers + 318m tower compression
  const lAncX = 86;
  const rAncX = width - 86;
  const lTowX = width * 0.28;
  const rTowX = width * 0.72;
  const deckY = height * 0.66;
  const topY = height * 0.22;
  const cablePath = `M ${lAncX} ${deckY + 34} Q ${(lAncX + lTowX) * 0.5} ${deckY - 12} ${lTowX} ${topY} Q ${width * 0.5} ${deckY + 26} ${rTowX} ${topY} Q ${(rTowX + rAncX) * 0.5} ${deckY - 12} ${rAncX} ${deckY + 34}`;

  // Exact quadratic Bezier Y lookup along main span for crisp vertical suspender hangers
  const quadY = (t: number, y0: number, cyCtrl: number, y2: number) =>
    (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cyCtrl + t * t * y2;
  const mainHangerTs = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9];
  const sideHangerTs = [0.35, 0.68];

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block", width: "100%", height: "auto" }}>
      {!bare && (
        <rect x={10} y={8} width={width - 20} height={height - 16} fill="rgba(9,14,24,0.88)" stroke="rgba(244,241,234,0.18)" strokeWidth={1.4} />
      )}
      {/* Animated vertical suspender hangers pulling downward from main cable to roadway deck */}
      {mainHangerTs.map((t, idx) => {
        const hx = lTowX + (rTowX - lTowX) * t;
        const hy = quadY(t, topY, deckY + 26, topY);
        return (
          <line
            key={`mh-${idx}`}
            x1={hx}
            y1={hy}
            x2={hx}
            y2={deckY}
            stroke="#38BDF8"
            strokeWidth={2.0}
            strokeDasharray="10 6"
            strokeDashoffset={frame * 1.8}
            strokeOpacity={0.78}
          />
        );
      })}
      {sideHangerTs.map((t, idx) => {
        const lx = lAncX + (lTowX - lAncX) * t;
        const ly = quadY(t, deckY + 34, deckY - 12, topY);
        const rx = rTowX + (rAncX - rTowX) * (1 - t);
        const ry = quadY(1 - t, topY, deckY - 12, deckY + 34);
        return (
          <g key={`sh-${idx}`}>
            <line x1={lx} y1={Math.min(ly, deckY)} x2={lx} y2={deckY} stroke="#38BDF8" strokeWidth={1.8} strokeOpacity={0.65} />
            <line x1={rx} y1={Math.min(ry, deckY)} x2={rx} y2={deckY} stroke="#38BDF8" strokeWidth={1.8} strokeOpacity={0.65} />
          </g>
        );
      })}
      {/* Gravity anchorage blocks */}
      <rect x={28} y={deckY + 12} width={76} height={74} fill="rgba(14,42,77,0.94)" stroke={accentColor} strokeWidth={2} />
      <rect x={width - 104} y={deckY + 12} width={76} height={74} fill="rgba(14,42,77,0.94)" stroke={accentColor} strokeWidth={2} />
      {/* 318m twin steel pylons under axial compression */}
      <rect x={lTowX - 8} y={topY} width={16} height={deckY + 72 - topY} fill={EDITORIAL.signalCrimson} />
      <rect x={rTowX - 8} y={topY} width={16} height={deckY + 72 - topY} fill={EDITORIAL.signalCrimson} />
      {/* Suspended deck */}
      <line x1={lAncX + 16} y1={deckY} x2={rAncX - 16} y2={deckY} stroke={EDITORIAL.boneWhite} strokeWidth={6} />
      {/* Parabolic main cable with animated axial tension flow */}
      <path d={cablePath} fill="none" stroke="rgba(244,241,234,0.34)" strokeWidth={6} />
      <path d={cablePath} fill="none" stroke={accentColor} strokeWidth={3.5} strokeDasharray="22 14" strokeDashoffset={-frame * 3.8} />
      <text x={width * 0.5} y={40} textAnchor="middle" fill={accentColor} fontFamily={FONTS.mono} fontSize={compact ? 12 : 14} fontWeight={700} letterSpacing={1.6}>
        120,000T HORIZONTAL CABLE TENSION • 318M AXIAL COMPRESSION
      </text>
      <text x={width * 0.5} y={height - 22} textAnchor="middle" fill="rgba(244,241,234,0.88)" fontFamily={FONTS.mono} fontSize={compact ? 11 : 12.5} fontWeight={700}>
        VERTICAL HANGERS → PARABOLIC CATENARY → 350,000T GRAVITY ANCHORAGES
      </text>
    </svg>
  );
};

/**
 * v8.2 NullFluxLevitationSim: Passive Figure-8 null-flux levitation cross-section simulator.
 * Shows how a -269°C NbTi superconducting magnet induces opposing & attracting poles inside
 * completely UNPOWERED Figure-8 guideway coils whenever gravity dips the train below center,
 * self-centering 400 tons with a massive 10 cm air gap and zero track electricity for lift.
 */
export const NullFluxLevitationSim: React.FC<{
  width?: number;
  height?: number;
  accentColor?: string;
  mode?: "cycle" | "equilibrium" | "restoring";
}> = ({
  width = 980,
  height = 420,
  accentColor = EDITORIAL.oxidizedBrass,
  mode = "cycle",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  // Canonical 1040x440 coordinate space scaled cleanly to any 16:9 or 9:16 container -> zero text clipping or overlap!
  const vbW = 1040;
  const vbH = 440;

  // Smooth dip-and-restore cycle showing null-flux equilibrium vs downward drop restoring lift
  const p = interpolate(frame, [0, Math.max(45, durationInFrames - 12)], [0, 1], CLAMP);
  const dip =
    mode === "equilibrium"
      ? 0
      : mode === "restoring"
        ? 0.85 + Math.sin(frame * 0.14) * 0.12
        : p < 0.28
          ? 0
          : p < 0.72
            ? Math.sin(((p - 0.28) / 0.44) * Math.PI) * 0.95
            : 0.42 + Math.sin(frame * 0.16) * 0.22;

  const wallX = 200;
  const bogieX = 468;
  const centerY = Math.round(vbH * 0.50);
  const bogieOffsetY = Math.round(dip * 24);
  const activeRestoring = dip > 0.15;
  const panelX = 656;
  const panelW = vbW - panelX - 24;

  // Figure-8 loop center positions with generous interior padding for stacked pole labels
  const loopR = 46;
  const upperLoopY = centerY - loopR - 8;
  const lowerLoopY = centerY + loopR + 8;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${vbW} ${vbH}`}
      preserveAspectRatio="xMidYMid meet"
      style={{ display: "block", width: "100%", height: "auto", maxHeight: "100%" }}
    >
      <rect x={10} y={10} width={vbW - 20} height={vbH - 20} fill="rgba(10, 22, 38, 0.94)" stroke="rgba(244,241,234,0.22)" strokeWidth={1.5} />

      {/* Top status bar */}
      <text x={28} y={38} fill={activeRestoring ? accentColor : "#38BDF8"} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={1.4}>
        {activeRestoring
          ? "GRAVITY DIP DETECTED → AUTO-RESTORING LIFT (ZERO TRACK POWER)"
          : "CENTERLINE NULL-FLUX EQUILIBRIUM • NET COIL CURRENT = 0 A"}
      </text>

      {/* Center equilibrium datum line */}
      <line x1={32} y1={centerY} x2={panelX - 24} y2={centerY} stroke="rgba(244,241,234,0.28)" strokeWidth={1.5} strokeDasharray="8 6" />
      <text x={34} y={centerY - 8} fill="rgba(244,241,234,0.65)" fontFamily={FONTS.mono} fontSize={10.5} fontWeight={700}>
        NULL AXIS
      </text>

      {/* Concrete Guideway Wall (Left) */}
      <rect x={wallX - 68} y={56} width={68} height={vbH - 104} fill="rgba(244,241,234,0.12)" stroke="rgba(244,241,234,0.38)" strokeWidth={2} />
      <text x={wallX - 34} y={vbH - 62} textAnchor="middle" fill="rgba(244,241,234,0.72)" fontFamily={FONTS.mono} fontSize={10} fontWeight={700}>
        WALL
      </text>

      {/* Passive Aluminum Figure-8 Coil mounted on guideway wall */}
      <g>
        <circle
          cx={wallX + 26}
          cy={upperLoopY}
          r={loopR}
          fill={activeRestoring ? "rgba(56,189,248,0.16)" : "rgba(244,241,234,0.05)"}
          stroke={activeRestoring ? "#38BDF8" : "rgba(244,241,234,0.68)"}
          strokeWidth={activeRestoring ? 5 : 3.5}
        />
        <circle
          cx={wallX + 26}
          cy={lowerLoopY}
          r={loopR}
          fill={activeRestoring ? "rgba(200,30,30,0.22)" : "rgba(244,241,234,0.05)"}
          stroke={activeRestoring ? EDITORIAL.signalCrimson : "rgba(244,241,234,0.68)"}
          strokeWidth={activeRestoring ? 5 : 3.5}
        />
        <line x1={wallX + 12} y1={upperLoopY + loopR - 6} x2={wallX + 40} y2={lowerLoopY - loopR + 6} stroke={accentColor} strokeWidth={4} />
        <line x1={wallX + 40} y1={upperLoopY + loopR - 6} x2={wallX + 12} y2={lowerLoopY - loopR + 6} stroke={accentColor} strokeWidth={4} />

        {/* Cleanly stacked two-line induced pole readouts strictly inside circle diameter */}
        <text x={wallX + 26} y={upperLoopY - 2} textAnchor="middle" fill={activeRestoring ? "#38BDF8" : "rgba(244,241,234,0.72)"} fontFamily={FONTS.condensed} fontSize={26} fontWeight={700}>
          {activeRestoring ? "S" : "0 A"}
        </text>
        {activeRestoring && (
          <text x={wallX + 26} y={upperLoopY + 17} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={11} fontWeight={700}>
            PULL ↑
          </text>
        )}
        <text x={wallX + 26} y={lowerLoopY - 2} textAnchor="middle" fill={activeRestoring ? EDITORIAL.crimsonText : "rgba(244,241,234,0.72)"} fontFamily={FONTS.condensed} fontSize={26} fontWeight={700}>
          {activeRestoring ? "N" : "0 A"}
        </text>
        {activeRestoring && (
          <text x={wallX + 26} y={lowerLoopY + 17} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={11} fontWeight={700}>
            PUSH ↑
          </text>
        )}
      </g>

      {/* 10 CM Air Gap Dimension Caliper */}
      <g>
        <line x1={wallX + loopR + 34} y1={centerY - 82} x2={bogieX - 88} y2={centerY - 82} stroke={accentColor} strokeWidth={2.2} />
        <line x1={wallX + loopR + 34} y1={centerY - 90} x2={wallX + loopR + 34} y2={centerY - 74} stroke={accentColor} strokeWidth={2.2} />
        <line x1={bogieX - 88} y1={centerY - 90} x2={bogieX - 88} y2={centerY - 74} stroke={accentColor} strokeWidth={2.2} />
        <text x={(wallX + loopR + 34 + bogieX - 88) / 2} y={centerY - 94} textAnchor="middle" fill={accentColor} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
          10 CM GAP
        </text>
      </g>

      {/* Magnetic Flux Coupling Arcs + Upward Lift Force Vectors */}
      {activeRestoring && (
        <g>
          <path
            d={`M ${wallX + 26 + loopR} ${upperLoopY} Q ${(wallX + bogieX) / 2} ${upperLoopY - 10} ${bogieX - 86} ${centerY + bogieOffsetY - 18}`}
            fill="none"
            stroke="#38BDF8"
            strokeWidth={3.5}
            strokeDasharray="10 6"
            strokeDashoffset={-frame * 2.8}
          />
          <path
            d={`M ${wallX + 26 + loopR} ${lowerLoopY} Q ${(wallX + bogieX) / 2} ${lowerLoopY + 12} ${bogieX - 86} ${centerY + bogieOffsetY + 20}`}
            fill="none"
            stroke={EDITORIAL.signalCrimson}
            strokeWidth={3.5}
            strokeDasharray="10 6"
            strokeDashoffset={-frame * 2.8}
          />
          <line x1={bogieX} y1={centerY + bogieOffsetY - 46} x2={bogieX} y2={centerY + bogieOffsetY - 102} stroke={accentColor} strokeWidth={5} />
          <polygon
            points={`${bogieX},${centerY + bogieOffsetY - 114} ${bogieX - 11},${centerY + bogieOffsetY - 94} ${bogieX + 11},${centerY + bogieOffsetY - 94}`}
            fill={accentColor}
          />
          <text x={bogieX} y={centerY + bogieOffsetY - 122} textAnchor="middle" fill={accentColor} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
            NET LIFT ↑
          </text>
        </g>
      )}

      {/* Widened -269°C NbTi Superconducting Train Magnet Box (zero edge crowding!) */}
      <g transform={`translate(${bogieX}, ${centerY + bogieOffsetY})`}>
        <rect x={-84} y={-40} width={168} height={80} rx={6} fill={EDITORIAL.blueprintNavy} stroke="#38BDF8" strokeWidth={3} />
        <text x={0} y={-8} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={23} fontWeight={700}>
          SC MAGNET (N)
        </text>
        <text x={0} y={18} textAnchor="middle" fill="#38BDF8" fontFamily={FONTS.mono} fontSize={11.5} fontWeight={700}>
          -269°C • 4.2 K
        </text>
      </g>

      {/* Right Engineering Telemetry Panel (360px wide -> zero clipping!) */}
      <g transform={`translate(${panelX}, 66)`}>
        <rect x={0} y={0} width={panelW} height={vbH - 118} fill="rgba(14,42,77,0.78)" stroke="rgba(244,241,234,0.22)" strokeWidth={1.5} />
        <text x={18} y={32} fill={accentColor} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} letterSpacing={1.4}>
          FARADAY + LENZ STABILITY
        </text>
        <line x1={18} y1={46} x2={panelW - 18} y2={46} stroke="rgba(244,241,234,0.18)" />
        <text x={18} y={78} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
          TRACK LIFT POWER: 0 W
        </text>
        <text x={18} y={108} fill="#38BDF8" fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
          AIR GAP: 100 MM (10 CM)
        </text>
        <text x={18} y={138} fill={activeRestoring ? EDITORIAL.crimsonText : "rgba(244,241,234,0.78)"} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
          VERTICAL OFFSET: {(dip * -12.4).toFixed(1)} MM
        </text>
        <text x={18} y={168} fill={accentColor} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
          LIFT FORCE: {activeRestoring ? "+400 TONS" : "BALANCED"}
        </text>
        <line x1={18} y1={190} x2={panelW - 18} y2={190} stroke="rgba(244,241,234,0.18)" />
        <text x={18} y={224} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={26} fontWeight={700}>
          PASSIVE SELF-CENTERING
        </text>
        <text x={18} y={250} fill="rgba(244,241,234,0.76)" fontFamily={FONTS.mono} fontSize={11}>
          NO ACTIVE COMPUTER REQUIRED
        </text>
      </g>

      <text x={28} y={vbH - 22} fill="rgba(244,241,234,0.78)" fontFamily={FONTS.mono} fontSize={11.5} fontWeight={700}>
        PASSIVE ALUMINUM FIGURE-8 COILS • CROSS-WIRED UNDER FLOOR FOR LATERAL SEISMIC STABILITY
      </text>
    </svg>
  );
};

/**
 * v8.2 LinearSyncMotorSim: Unrolled trackside linear synchronous motor traveling magnetic wave
 * + 150 km/h retractable aircraft landing wheel lift-off simulator.
 */
export const LinearSyncMotorSim: React.FC<{
  width?: number;
  height?: number;
  accentColor?: string;
  showTakeoff?: boolean;
}> = ({
  width = 980,
  height = 410,
  accentColor = EDITORIAL.oxidizedBrass,
  showTakeoff = true,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const compact = width < 820;

  const p = interpolate(frame, [0, Math.max(60, durationInFrames - 12)], [0, 1], CLAMP);
  const speedKmh = showTakeoff ? Math.round(interpolate(p, [0, 0.48, 1], [65, 165, 603], CLAMP)) : 505;
  const airborne = speedKmh >= 150;
  const liftProg = showTakeoff ? interpolate(speedKmh, [140, 175], [0, 1], CLAMP) : 1;
  const wheelRetract = liftProg;

  const floorY = height - 86;
  const trainBaseY = floorY - 28 - liftProg * 36;
  const trainW = compact ? 310 : 410;
  const trainX = Math.round((width - trainW) / 2);
  const coilCount = compact ? 8 : 10;
  const coilSpacing = (width - 96) / coilCount;
  const waveShift = frame * 0.14;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block", width: "100%", height: "auto" }}>
      <rect x={10} y={10} width={width - 20} height={height - 20} fill="rgba(10, 22, 38, 0.94)" stroke="rgba(244,241,234,0.22)" strokeWidth={1.5} />

      {/* Top Telemetry Bar */}
      <text x={28} y={38} fill={airborne ? accentColor : "#38BDF8"} fontFamily={FONTS.mono} fontSize={compact ? 12 : 14} fontWeight={700} letterSpacing={1.5}>
        {airborne
          ? `AIRBORNE • ${speedKmh} KM/H • LANDING GEAR RETRACTED • 10 CM GAP`
          : `RUNWAY ROLLOUT • ${speedKmh} KM/H • RUBBER WHEELS ACTIVE (< 150 KM/H)`}
      </text>
      <text x={width - 28} y={38} textAnchor="end" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={compact ? 24 : 30} fontWeight={700}>
        {speedKmh} KM/H
      </text>

      {/* Strictly alternating N / S / N / S powered trackside propulsion stator coils matching train pole pitch */}
      {Array.from({ length: coilCount }).map((_, idx) => {
        const cx = 56 + idx * coilSpacing + coilSpacing * 0.5;
        const phaseWave = Math.cos(idx * Math.PI - waveShift);
        const isNorth = phaseWave >= 0;
        const mag = 0.35 + Math.abs(phaseWave) * 0.65;
        return (
          <g key={idx}>
            <rect
              x={cx - 26}
              y={74}
              width={52}
              height={46}
              rx={4}
              fill={isNorth ? `rgba(200,30,30,${0.25 + mag * 0.50})` : `rgba(56,189,248,${0.22 + mag * 0.50})`}
              stroke={isNorth ? EDITORIAL.signalCrimson : "#38BDF8"}
              strokeWidth={2.2}
            />
            <text x={cx} y={104} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={24} fontWeight={700}>
              {isNorth ? "N" : "S"}
            </text>
          </g>
        );
      })}
      <text x={28} y={142} fill="rgba(244,241,234,0.74)" fontFamily={FONTS.mono} fontSize={11} fontWeight={700}>
        GUIDEWAY PROPULSION STATOR • ALTERNATING N / S TRAVELING MAGNETIC WAVE → → →
      </text>

      {/* Pull-Ahead & Push-Behind Force Arrows */}
      <g>
        <line x1={trainX + trainW + 14} y1={trainBaseY - 46} x2={trainX + trainW + 86} y2={trainBaseY - 46} stroke="#38BDF8" strokeWidth={4.5} />
        <polygon points={`${trainX + trainW + 96},${trainBaseY - 46} ${trainX + trainW + 78},${trainBaseY - 56} ${trainX + trainW + 78},${trainBaseY - 36}`} fill="#38BDF8" />
        <text x={trainX + trainW + 52} y={trainBaseY - 60} textAnchor="middle" fill="#38BDF8" fontFamily={FONTS.mono} fontSize={11} fontWeight={700}>
          PULL
        </text>

        <line x1={trainX - 88} y1={trainBaseY - 46} x2={trainX - 18} y2={trainBaseY - 46} stroke={EDITORIAL.signalCrimson} strokeWidth={4.5} />
        <polygon points={`${trainX - 8},${trainBaseY - 46} ${trainX - 26},${trainBaseY - 56} ${trainX - 26},${trainBaseY - 36}`} fill={EDITORIAL.signalCrimson} />
        <text x={trainX - 52} y={trainBaseY - 60} textAnchor="middle" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={11} fontWeight={700}>
          PUSH
        </text>
      </g>

      {/* L0 Series Streamlined Duckbill Train Body + Fixed Superconducting Magnets */}
      <g transform={`translate(${trainX}, ${trainBaseY})`}>
        {/* Retractable Rubber Aircraft Wheels — fully vanishes (opacity=0) once stowed */}
        {wheelRetract < 0.72 &&
          [64, trainW - 118].map((wx, wi) => {
            const dropY = (1 - wheelRetract) * 26;
            const wheelOp = Math.max(0, 1 - wheelRetract * 1.45);
            return (
              <g key={wi} opacity={wheelOp}>
                <line x1={wx} y1={-4} x2={wx} y2={dropY} stroke="#CBD5E1" strokeWidth={5} />
                <circle cx={wx} cy={dropY + 2} r={13} fill="#1E293B" stroke="#E2E8F0" strokeWidth={3} />
              </g>
            );
          })}

        {/* Aerodynamic White Hull Silhouette with 15m Duckbill Nose */}
        <path
          d={`M 0 -10 L 0 -78 L ${trainW - 135} -78 C ${trainW - 70} -78, ${trainW - 35} -40, ${trainW} -18 C ${trainW + 6} -12, ${trainW - 8} -6, ${trainW - 30} -6 L 0 -6 Z`}
          fill="#F4F1EA"
          stroke={EDITORIAL.blueprintNavy}
          strokeWidth={2.5}
        />
        <line x1={4} y1={-32} x2={trainW - 22} y2={-22} stroke="#1D4ED8" strokeWidth={5} />

        {/* Fixed Onboard Superconducting Poles matching alternating guideway pitch */}
        {[58, 146, 234].map((mx, mi) => (
          <g key={mi} transform={`translate(${mx}, -58)`}>
            <rect x={-26} y={0} width={52} height={24} rx={3} fill={mi % 2 === 0 ? EDITORIAL.blueprintNavy : EDITORIAL.signalCrimson} />
            <text x={0} y={17} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
              {mi % 2 === 0 ? "SC-S" : "SC-N"}
            </text>
          </g>
        ))}
      </g>

      {/* Concrete Guideway Floor */}
      <rect x={28} y={floorY} width={width - 56} height={14} fill="rgba(244,241,234,0.28)" />
      {airborne && (
        <text x={width * 0.5} y={floorY - 12} textAnchor="middle" fill={accentColor} fontFamily={FONTS.mono} fontSize={12.5} fontWeight={700}>
          ↕ 10.0 CM FRICTIONLESS AIR GAP (10× WIDER THAN GERMAN EMS)
        </text>
      )}

      <text x={28} y={height - 26} fill="rgba(244,241,234,0.78)" fontFamily={FONTS.mono} fontSize={11.5} fontWeight={700}>
        TRACKSIDE SUBSTATIONS ENERGIZE ONLY THE ACTIVE BLOCK • ZERO ONBOARD PROPULSION ENGINE
      </text>
    </svg>
  );
};

/**
 * v8.3 MillimeterWaveWaveguideSim: 1-Megawatt 170 GHz Fusion Gyrotron Millimeter-Wave Drilling Simulator.
 * Supports BOTH canonical 16:9 (`1120x460`) and native stacked `vertical` (`820x580`) mobile layouts
 * so 9:16 viewers see 2x larger crisp engineering telemetry without squinting or clipping.
 */
export const MillimeterWaveWaveguideSim: React.FC<{
  width?: number;
  height?: number;
  vertical?: boolean;
  mode?: "wavelength" | "sublimation";
  accentColor?: string;
}> = ({ width = 1120, height = 460, vertical = false, mode = "sublimation", accentColor = EDITORIAL.oxidizedBrass }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(48, durationInFrames - 10)], [0, 1], CLAMP);
  const drillDepthKm = (4.0 + p * 16.0).toFixed(1);
  const rockTempC = Math.round(1450 + Math.sin(frame * 0.22) * 180 + p * 1250);

  if (vertical) {
    const vbW = 820;
    const vbH = 580;
    const shaftCx = 250;
    const rockFaceY = Math.round(335 + p * 75);
    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${vbW} ${vbH}`}
        preserveAspectRatio="xMidYMid meet"
        style={{ display: "block", width: "100%", height: "auto", maxHeight: "100%" }}
      >
        <rect x={8} y={8} width={vbW - 16} height={vbH - 16} fill="rgba(10, 22, 38, 0.95)" stroke="rgba(244,241,234,0.22)" strokeWidth={1.6} />
        <text x={28} y={40} fill={accentColor} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} letterSpacing={1.4}>
          1 MW GYROTRON • 170 GHZ NON-CONTACT BEAM
        </text>

        {/* TOP VISUAL STAGE: Vertical Gyrotron -> Corrugated Waveguide -> Granite Vaporization */}
        {/* Granite strata background */}
        <rect x={36} y={136} width={428} height={310} fill="rgba(200,155,84,0.10)" stroke="rgba(244,241,234,0.24)" strokeWidth={1.6} />
        <text x={52} y={168} fill="rgba(244,241,234,0.68)" fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
          BASEMENT
        </text>
        <text x={52} y={188} fill="rgba(244,241,234,0.68)" fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
          GRANITE
        </text>
        <text x={332} y={168} fill="rgba(244,241,234,0.68)" fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
          500°C
        </text>
        <text x={332} y={188} fill="rgba(244,241,234,0.68)" fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
          CRUST
        </text>
        {/* Vitrified glass borehole wall */}
        <rect x={shaftCx - 58} y={136} width={116} height={rockFaceY - 136} fill="#0B172A" stroke="#38BDF8" strokeWidth={3.5} />
        {/* Surface Gyrotron Tube */}
        <rect x={shaftCx - 110} y={58} width={220} height={68} rx={6} fill={EDITORIAL.blueprintNavy} stroke={accentColor} strokeWidth={2.8} />
        <text x={shaftCx} y={88} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={24} fontWeight={700}>
          1 MW GYROTRON
        </text>
        <text x={shaftCx} y={110} textAnchor="middle" fill={accentColor} fontFamily={FONTS.mono} fontSize={12.5} fontWeight={700}>
          170 GHZ • NO DRILL BIT
        </text>

        {/* Hollow Corrugated Waveguide Pipe */}
        <rect x={shaftCx - 22} y={126} width={44} height={rockFaceY - 156} fill="rgba(244,241,234,0.12)" stroke="rgba(244,241,234,0.62)" strokeWidth={2} />
        {/* Pulsing Millimeter-Wave Beam */}
        <line
          x1={shaftCx}
          y1={126}
          x2={shaftCx}
          y2={rockFaceY}
          stroke={EDITORIAL.signalCrimson}
          strokeWidth={11}
          strokeOpacity={0.34}
        />
        <line
          x1={shaftCx}
          y1={126}
          x2={shaftCx}
          y2={rockFaceY}
          stroke="#FDE68A"
          strokeWidth={4.5}
          strokeDasharray="16 10"
          strokeDashoffset={-frame * 5.2}
        />

        {/* Vaporized Granite Plasma Crater */}
        <ellipse cx={shaftCx} cy={rockFaceY + 6} rx={52} ry={16} fill="rgba(200,30,30,0.68)" stroke="#FDE68A" strokeWidth={2.5} />
        {/* Upward Purge Gas Ash Plumes along Annulus */}
        {[-38, 38].map((dx, i) => (
          <line
            key={i}
            x1={shaftCx + dx}
            y1={rockFaceY - 12}
            x2={shaftCx + dx}
            y2={148}
            stroke="#38BDF8"
            strokeWidth={3}
            strokeDasharray="10 10"
            strokeDashoffset={frame * 3.8}
          />
        ))}
        <text x={shaftCx} y={428} textAnchor="middle" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
          VAPORIZATION ZONE: {rockTempC.toLocaleString("en-US")}°C
        </text>

        {/* RIGHT SIDE STACKED TELEMETRY (Large Mobile Readouts!) */}
        <g transform="translate(490, 58)">
          <rect x={0} y={0} width={302} height={388} fill="rgba(14,42,77,0.82)" stroke="rgba(244,241,234,0.24)" strokeWidth={1.6} />
          <text x={20} y={36} fill={accentColor} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={1.4}>
            BEAM TELEMETRY
          </text>
          <line x1={20} y1={52} x2={282} y2={52} stroke="rgba(244,241,234,0.2)" />
          <text x={20} y={96} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={44} fontWeight={700}>
            {drillDepthKm} KM
          </text>
          <text x={20} y={120} fill="rgba(244,241,234,0.72)" fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
            TARGET DEPTH: 20.0 KM
          </text>
          <text x={20} y={176} fill="#38BDF8" fontFamily={FONTS.condensed} fontSize={40} fontWeight={700}>
            0 BITS WORN
          </text>
          <text x={20} y={200} fill="rgba(244,241,234,0.72)" fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
            ZERO MECHANICAL CONTACT
          </text>
          <line x1={20} y1={226} x2={282} y2={226} stroke="rgba(244,241,234,0.2)" />
          <text x={20} y={266} fill={accentColor} fontFamily={FONTS.condensed} fontSize={32} fontWeight={700}>
            DUST-IMMUNE WAVE
          </text>
          <text x={20} y={294} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={13}>
            λ = 1.8 MM PENETRATES
          </text>
          <text x={20} y={316} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={13}>
            ROCK VAPOR PLUMES
          </text>
          <text x={20} y={360} fill="#38BDF8" fontFamily={FONTS.mono} fontSize={13.5} fontWeight={700}>
            N₂ PURGE LIFTS ASH ↑
          </text>
        </g>

        {/* BOTTOM FULL-WIDTH SUMMARY BAR */}
        <rect x={28} y={468} width={vbW - 56} height={82} fill="rgba(14,42,77,0.9)" stroke={accentColor} strokeWidth={1.6} />
        <text x={vbW / 2} y={504} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={30} fontWeight={700}>
          FUSION PLASMA HEATER → GRANITE VAPORIZER
        </text>
        <text x={vbW / 2} y={532} textAnchor="middle" fill="#38BDF8" fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
          CORRUGATED WAVEGUIDE + SELF-VITRIFIED GLASS SHAFT
        </text>
      </svg>
    );
  }

  // Distinct 16:9 Wavelength Comparison mode: 1 micron Optical Laser (Blocked by Dust) vs 1.8 mm 170 GHz Wave (Penetrates!)
  if (mode === "wavelength") {
    const vbW = 1120;
    const vbH = 460;
    const dustX = 520;
    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${vbW} ${vbH}`}
        preserveAspectRatio="xMidYMid meet"
        style={{ display: "block", width: "100%", height: "auto", maxHeight: "100%" }}
      >
        <rect x={10} y={10} width={vbW - 20} height={vbH - 20} fill="rgba(10, 22, 38, 0.95)" stroke="rgba(244,241,234,0.22)" strokeWidth={1.5} />
        <text x={28} y={40} fill={accentColor} fontFamily={FONTS.mono} fontSize={13.5} fontWeight={700} letterSpacing={1.5}>
          WAVELENGTH PENETRATION TEST • 1 MICRON LASER VS 1.8 MM MILLIMETER WAVE
        </text>

        {/* TOP LANE: Optical Laser Blocked & Scattered by Vaporized Rock Dust */}
        <rect x={28} y={62} width={1064} height={164} rx={6} fill="rgba(24,10,14,0.72)" stroke="rgba(200,30,30,0.55)" strokeWidth={1.8} />
        <text x={48} y={92} fill="#FCA5A5" fontFamily={FONTS.condensed} fontSize={26} fontWeight={700}>
          INDUSTRIAL OPTICAL LASER (λ = 0.001 MM) — BLOCKED BY PLASMA DUST
        </text>
        <rect x={48} y={114} width={140} height={86} rx={4} fill="#1E293B" stroke="#FCA5A5" strokeWidth={1.8} />
        <text x={118} y={162} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12.5} fontWeight={700}>
          OPTICAL LASER
        </text>
        <line x1={188} y1={157} x2={dustX - 18} y2={157} stroke={EDITORIAL.signalCrimson} strokeWidth={5} strokeDasharray="10 6" strokeDashoffset={-frame * 5} />
        {/* Dust cloud wall scattering laser rays */}
        <ellipse cx={dustX} cy={157} rx={52} ry={58} fill="rgba(148,163,184,0.34)" stroke="rgba(244,241,234,0.45)" strokeDasharray="6 4" />
        <text x={dustX} y={162} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={11.5} fontWeight={700}>
          ROCK DUST
        </text>
        {/* Scattered dead rays */}
        {[-38, -18, 22, 42].map((dy, idx) => (
          <line key={idx} x1={dustX - 18} y1={157} x2={dustX - 74} y2={157 + dy} stroke={EDITORIAL.signalCrimson} strokeWidth={2.5} strokeDasharray="5 5" opacity={0.8} />
        ))}
        <rect x={636} y={112} width={430} height={90} rx={4} fill="rgba(200,30,30,0.16)" stroke="rgba(200,30,30,0.5)" />
        <text x={656} y={146} fill="#FCA5A5" fontFamily={FONTS.condensed} fontSize={30} fontWeight={700}>
          0% BEAM REACHES GRANITE
        </text>
        <text x={656} y={176} fill="rgba(244,241,234,0.82)" fontFamily={FONTS.mono} fontSize={12.5}>
          MICROSCOPIC PHOTONS BOUNCE OFF VAPOR ASH
        </text>

        {/* BOTTOM LANE: 170 GHz Millimeter Wave Piercing Effortlessly Through Dust */}
        <rect x={28} y={246} width={1064} height={184} rx={6} fill="rgba(14,42,77,0.84)" stroke={accentColor} strokeWidth={2} />
        <text x={48} y={278} fill={accentColor} fontFamily={FONTS.condensed} fontSize={26} fontWeight={700}>
          170 GHZ GYROTRON BEAM (λ = 1.8 MM • 1,000× WIDER) — PASSES STRAIGHT THROUGH
        </text>
        <rect x={48} y={302} width={140} height={102} rx={4} fill={EDITORIAL.blueprintNavy} stroke={accentColor} strokeWidth={2} />
        <text x={118} y={348} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={23} fontWeight={700}>
          1 MW BEAM
        </text>
        <text x={118} y={372} textAnchor="middle" fill={accentColor} fontFamily={FONTS.mono} fontSize={11.5} fontWeight={700}>
          170 GHZ
        </text>
        {/* Dust cloud penetrated cleanly by wide sine wave */}
        <ellipse cx={dustX} cy={353} rx={52} ry={58} fill="rgba(148,163,184,0.24)" stroke="rgba(56,189,248,0.45)" strokeDasharray="6 4" />
        <path
          d={`M 188 353 ${Array.from({ length: 24 }, (_, idx) => {
            const x = 188 + idx * 23;
            const y = 353 + Math.sin(idx * 0.9 - frame * 0.45) * 18;
            return `L ${x} ${y.toFixed(1)}`;
          }).join(" ")}`}
          fill="none"
          stroke="#FDE68A"
          strokeWidth={4.5}
        />
        {/* Granite target face glowing on right */}
        <rect x={732} y={298} width={334} height={110} rx={4} fill="rgba(10,22,40,0.84)" stroke="#38BDF8" strokeWidth={2} />
        <text x={752} y={334} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={30} fontWeight={700}>
          &lt; 1% LOSS PER KM
        </text>
        <text x={752} y={362} fill="#38BDF8" fontFamily={FONTS.mono} fontSize={12.5} fontWeight={700}>
          SUBLIMATES GRANITE AT 2,500°C
        </text>
        <text x={752} y={388} fill={accentColor} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
          CORRUGATED WAVEGUIDE • ZERO SCATTER
        </text>
      </svg>
    );
  }

  // Canonical 16:9 wide layout (`1120x460`, sublimation mode)
  const vbW = 1120;
  const vbH = 460;
  const rockFaceX = Math.round(545 + p * 145);
  const beamY = 235;
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${vbW} ${vbH}`}
      preserveAspectRatio="xMidYMid meet"
      style={{ display: "block", width: "100%", height: "auto", maxHeight: "100%" }}
    >
      <rect x={10} y={10} width={vbW - 20} height={vbH - 20} fill="rgba(10, 22, 38, 0.94)" stroke="rgba(244,241,234,0.22)" strokeWidth={1.5} />
      <text x={28} y={40} fill={accentColor} fontFamily={FONTS.mono} fontSize={13.5} fontWeight={700} letterSpacing={1.5}>
        1 MW GYROTRON MILLIMETER-WAVE DRILLING • 95–170 GHZ NON-CONTACT ROCK VAPORIZATION
      </text>

      {/* Surface Gyrotron Vacuum Cavity (Left) */}
      <rect x={30} y={145} width={186} height={180} rx={6} fill={EDITORIAL.blueprintNavy} stroke={accentColor} strokeWidth={2.6} />
      <text x={123} y={180} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={26} fontWeight={700}>
        1 MW GYROTRON
      </text>
      <text x={123} y={204} textAnchor="middle" fill="#38BDF8" fontFamily={FONTS.mono} fontSize={11.5} fontWeight={700}>
        SUPERCONDUCTING COIL
      </text>
      {/* Helical electron beam icon */}
      <path
        d={`M 54 ${beamY} Q 80 ${beamY - 26} 104 ${beamY} T 154 ${beamY} T 196 ${beamY}`}
        fill="none"
        stroke="#38BDF8"
        strokeWidth={3.2}
        strokeDasharray="10 6"
        strokeDashoffset={-frame * 3.5}
      />
      <text x={123} y={300} textAnchor="middle" fill={accentColor} fontFamily={FONTS.mono} fontSize={11.5} fontWeight={700}>
        170 GHZ • λ = 1.8 MM
      </text>

      {/* Deep Crustal Granite Block */}
      <rect x={250} y={84} width={492} height={302} fill="rgba(200,155,84,0.10)" stroke="rgba(244,241,234,0.28)" strokeWidth={1.8} />
      <text x={726} y={110} textAnchor="end" fill="rgba(244,241,234,0.68)" fontFamily={FONTS.mono} fontSize={11.5} fontWeight={700}>
        BASEMENT GRANITE (500°C)
      </text>

      {/* Borehole Shaft Lined with Vitrified Glass */}
      <rect x={250} y={beamY - 62} width={rockFaceX - 250} height={124} fill="#081322" stroke="#38BDF8" strokeWidth={3.5} />
      <text x={266} y={beamY - 72} fill="#38BDF8" fontFamily={FONTS.mono} fontSize={11} fontWeight={700}>
        VITRIFIED GLASS WALL (SELF-CASED)
      </text>

      {/* Hollow Corrugated Waveguide Pipe */}
      <rect x={216} y={beamY - 22} width={rockFaceX - 246} height={44} fill="rgba(244,241,234,0.12)" stroke="rgba(244,241,234,0.62)" strokeWidth={2} />
      {/* Millimeter-Wave Beam */}
      <line x1={216} y1={beamY} x2={rockFaceX} y2={beamY} stroke={EDITORIAL.signalCrimson} strokeWidth={12} strokeOpacity={0.38} />
      <line
        x1={216}
        y1={beamY}
        x2={rockFaceX}
        y2={beamY}
        stroke="#FDE68A"
        strokeWidth={4.5}
        strokeDasharray="18 10"
        strokeDashoffset={-frame * 5.6}
      />

      {/* Plasma Vaporization Front */}
      <ellipse cx={rockFaceX + 4} cy={beamY} rx={18} ry={56} fill="rgba(200,30,30,0.72)" stroke="#FDE68A" strokeWidth={2.5} />

      {/* Pressurized Purge Gas Sweeping Vaporized Rock Ash Back Out */}
      {[-42, 42].map((dy, i) => (
        <line
          key={i}
          x1={rockFaceX - 18}
          y1={beamY + dy}
          x2={258}
          y2={beamY + dy}
          stroke="#38BDF8"
          strokeWidth={2.8}
          strokeDasharray="10 10"
          strokeDashoffset={-frame * 4.2}
        />
      ))}
      <text x={266} y={beamY + 82} fill="#38BDF8" fontFamily={FONTS.mono} fontSize={11} fontWeight={700}>
        ← PRESSURIZED N₂/Ar PURGE GAS EVACUATES ROCK VAPOR
      </text>

      {/* Right Engineering Telemetry Panel */}
      <g transform="translate(766, 72)">
        <rect x={0} y={0} width={324} height={334} fill="rgba(14,42,77,0.82)" stroke="rgba(244,241,234,0.22)" strokeWidth={1.5} />
        <text x={20} y={32} fill={accentColor} fontFamily={FONTS.mono} fontSize={12.5} fontWeight={700} letterSpacing={1.4}>
          GYROTRON BORE TELEMETRY
        </text>
        <line x1={20} y1={46} x2={304} y2={46} stroke="rgba(244,241,234,0.2)" />
        <text x={20} y={80} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
          DEPTH REACHED: {drillDepthKm} KM
        </text>
        <text x={20} y={110} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
          ROCK FACE: {rockTempC.toLocaleString("en-US")}°C
        </text>
        <text x={20} y={140} fill="#38BDF8" fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
          WAVEGUIDE LOSS: &lt; 1% / KM
        </text>
        <text x={20} y={170} fill={accentColor} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
          MECHANICAL BIT WEAR: 0.0 MM
        </text>
        <line x1={20} y1={194} x2={304} y2={194} stroke="rgba(244,241,234,0.2)" />
        <text x={20} y={230} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={27} fontWeight={700}>
          BEATS LASERS IN DUST
        </text>
        <text x={20} y={256} fill="rgba(244,241,234,0.78)" fontFamily={FONTS.mono} fontSize={11.5}>
          1.8 MM WAVELENGTH PUNCHES
        </text>
        <text x={20} y={276} fill="rgba(244,241,234,0.78)" fontFamily={FONTS.mono} fontSize={11.5}>
          STRAIGHT THROUGH VAPOR ASH
        </text>
        <text x={20} y={310} fill="#38BDF8" fontFamily={FONTS.mono} fontSize={11.5} fontWeight={700}>
          ZERO PIPE TRIPS • 20 KM TARGET
        </text>
      </g>

      <text x={28} y={vbH - 22} fill="rgba(244,241,234,0.78)" fontFamily={FONTS.mono} fontSize={11.5} fontWeight={700}>
        REPURPOSED FUSION TOKAMAK HEATING HARDWARE • ZERO MOVING PARTS DOWNHOLE
      </text>
    </svg>
  );
};

/**
 * v8.3 SupercriticalEnthalpySim: Animated Water Phase Diagram crossing Critical Point (374°C / 221 bar)
 * into Supercritical Fluid (500°C / 400 bar) with live 10x single-well megawatt power-density jump.
 * Supports BOTH canonical 16:9 (`1120x460`) and native stacked `vertical` (`820x580`) mobile layouts.
 */
export const SupercriticalEnthalpySim: React.FC<{
  width?: number;
  height?: number;
  vertical?: boolean;
  mode?: "phase_shift" | "output_jump";
  accentColor?: string;
}> = ({ width = 1120, height = 460, vertical = false, mode = "phase_shift", accentColor = EDITORIAL.oxidizedBrass }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(52, durationInFrames - 10)], [0, 1], CLAMP);

  const tempC = Math.round(mode === "output_jump" ? 360 + p * 140 : 180 + p * 320); // 180->500 or 360->500°C
  const pressBar = Math.round(mode === "output_jump" ? 210 + p * 190 : 30 + p * 370);
  const isSupercritical = tempC >= 374 && pressBar >= 221;
  const mwPerWell = isSupercritical ? Math.round(mode === "output_jump" ? 18 + p * 32 : 5 + interpolate(p, [0.58, 1], [0, 45], CLAMP)) : 4;

  if (vertical) {
    const vbW = 820;
    const vbH = 580;
    const gx = 72;
    const gy = 84;
    const gw = 696;
    const gh = 228;
    const critX = gx + gw * 0.62;
    const critY = gy + gh * 0.48;
    const dotX = gx + 60 + p * (gw - 120);
    const dotY = gy + gh - 34 - p * (gh - 72);
    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${vbW} ${vbH}`}
        preserveAspectRatio="xMidYMid meet"
        style={{ display: "block", width: "100%", height: "auto", maxHeight: "100%" }}
      >
        <rect x={8} y={8} width={vbW - 16} height={vbH - 16} fill="rgba(10, 22, 38, 0.95)" stroke="rgba(244,241,234,0.22)" strokeWidth={1.6} />
        <text x={28} y={42} fill={isSupercritical ? accentColor : "#38BDF8"} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} letterSpacing={1.4}>
          {isSupercritical
            ? "SUPERCRITICAL THRESHOLD CROSSED → 10× ENERGY DENSITY"
            : "HEATING DEEP WATER TOWARD 374°C / 221 BAR CRITICAL POINT"}
        </text>

        {/* TOP: Large P-T Phase Diagram */}
        <rect x={gx} y={gy} width={gw} height={gh} fill="rgba(14,42,77,0.52)" stroke="rgba(244,241,234,0.34)" strokeWidth={1.8} />
        {/* Supercritical Zone Box (Upper-Right) */}
        <rect
          x={critX}
          y={gy}
          width={gx + gw - critX}
          height={critY - gy}
          fill={isSupercritical ? "rgba(200,155,84,0.28)" : "rgba(200,155,84,0.12)"}
          stroke={accentColor}
          strokeWidth={2}
          strokeDasharray="8 6"
        />
        <text x={critX + (gx + gw - critX) / 2} y={gy + 34} textAnchor="middle" fill={accentColor} fontFamily={FONTS.condensed} fontSize={26} fontWeight={700}>
          SUPERCRITICAL FLUID
        </text>
        <text x={critX + (gx + gw - critX) / 2} y={gy + 58} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
          &gt; 374°C • &gt; 221 BAR
        </text>

        {/* Liquid / Steam boundary curve terminating at Critical Point */}
        <path d={`M ${gx + 26} ${gy + gh - 18} Q ${gx + gw * 0.36} ${gy + gh * 0.78} ${critX} ${critY}`} fill="none" stroke="#38BDF8" strokeWidth={3.5} />
        <circle cx={critX} cy={critY} r={8} fill={accentColor} stroke={EDITORIAL.boneWhite} strokeWidth={2.5} />
        <text x={gx + 96} y={gy + 52} fill="#38BDF8" fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
          LIQUID WATER
        </text>
        <text x={gx + 210} y={gy + gh - 24} fill="rgba(244,241,234,0.72)" fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
          CONVENTIONAL STEAM
        </text>

        {/* Live Animated Operating State Marker */}
        <circle cx={dotX} cy={dotY} r={13} fill={isSupercritical ? EDITORIAL.signalCrimson : "#38BDF8"} stroke={EDITORIAL.boneWhite} strokeWidth={3} />
        <text x={gx + gw / 2} y={gy + gh + 28} textAnchor="middle" fill="rgba(244,241,234,0.76)" fontFamily={FONTS.mono} fontSize={13.5} fontWeight={700}>
          TEMPERATURE ({tempC}°C)  •  PRESSURE ({pressBar} BAR)
        </text>

        {/* BOTTOM: Stacked Single-Well Power Output Comparison (Massive Mobile Font!) */}
        <g transform="translate(36, 368)">
          <rect x={0} y={0} width={748} height={180} fill="rgba(14,42,77,0.82)" stroke="rgba(244,241,234,0.24)" strokeWidth={1.6} />
          <text x={24} y={36} fill="rgba(244,241,234,0.78)" fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
            SHALLOW GEOTHERMAL (200°C): 4 MW / WELL
          </text>
          <rect x={24} y={48} width={68} height={24} fill="#38BDF8" />

          <text x={24} y={110} fill={accentColor} fontFamily={FONTS.mono} fontSize={15} fontWeight={700}>
            20 KM SUPERCRITICAL WELL ({tempC}°C): {mwPerWell} MW / WELL
          </text>
          <rect
            x={24}
            y={124}
            width={Math.max(68, Math.round((mwPerWell / 50) * 692))}
            height={32}
            fill={isSupercritical ? accentColor : "#38BDF8"}
          />
        </g>
      </svg>
    );
  }

  // Canonical 16:9 wide layout (`1120x460`)
  const vbW = 1120;
  const vbH = 460;
  const gx = 78;
  const gy = 78;
  const gw = 560;
  const gh = 310;
  const critX = gx + gw * 0.62;
  const critY = gy + gh * 0.48;
  const dotX = gx + 54 + p * (gw - 108);
  const dotY = gy + gh - 34 - p * (gh - 82);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${vbW} ${vbH}`}
      preserveAspectRatio="xMidYMid meet"
      style={{ display: "block", width: "100%", height: "auto", maxHeight: "100%" }}
    >
      <rect x={10} y={10} width={vbW - 20} height={vbH - 20} fill="rgba(10, 22, 38, 0.94)" stroke="rgba(244,241,234,0.22)" strokeWidth={1.5} />
      <text x={28} y={40} fill={isSupercritical ? accentColor : "#38BDF8"} fontFamily={FONTS.mono} fontSize={13.5} fontWeight={700} letterSpacing={1.5}>
        {isSupercritical
          ? "SUPERCRITICAL FLUID PHASE (500°C / 400 BAR) → 10× ENTHALPY PER KILOGRAM"
          : "PRESSURIZED WATER PHASE DIAGRAM → APPROACHING 374°C / 221 BAR CRITICAL POINT"}
      </text>

      {/* LEFT: Pressure-Temperature Phase Diagram */}
      <rect x={gx} y={gy} width={gw} height={gh} fill="rgba(14,42,77,0.48)" stroke="rgba(244,241,234,0.34)" strokeWidth={1.8} />
      <rect
        x={critX}
        y={gy}
        width={gx + gw - critX}
        height={critY - gy}
        fill={isSupercritical ? "rgba(200,155,84,0.28)" : "rgba(200,155,84,0.12)"}
        stroke={accentColor}
        strokeWidth={2}
        strokeDasharray="8 6"
      />
      <text x={critX + (gx + gw - critX) / 2} y={gy + 34} textAnchor="middle" fill={accentColor} fontFamily={FONTS.condensed} fontSize={19.5} fontWeight={700}>
        SUPERCRITICAL ZONE
      </text>
      <text x={critX + (gx + gw - critX) / 2} y={gy + 56} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={11.5} fontWeight={700}>
        &gt; 374°C • &gt; 221 BAR
      </text>

      <path d={`M ${gx + 22} ${gy + gh - 20} Q ${gx + gw * 0.36} ${gy + gh * 0.78} ${critX} ${critY}`} fill="none" stroke="#38BDF8" strokeWidth={3.5} />
      <circle cx={critX} cy={critY} r={8} fill={accentColor} stroke={EDITORIAL.boneWhite} strokeWidth={2.5} />
      <text x={gx + 82} y={gy + 66} fill="#38BDF8" fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
        LIQUID WATER
      </text>
      <text x={gx + 220} y={gy + gh - 26} fill="rgba(244,241,234,0.72)" fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
        ORDINARY STEAM (WET)
      </text>

      {/* Operating State Trajectory + Live Marker */}
      <line x1={gx + 54} y1={gy + gh - 34} x2={dotX} y2={dotY} stroke={accentColor} strokeWidth={2.5} strokeDasharray="6 5" />
      <circle cx={dotX} cy={dotY} r={12} fill={isSupercritical ? EDITORIAL.signalCrimson : "#38BDF8"} stroke={EDITORIAL.boneWhite} strokeWidth={3} />

      <text x={gx + gw / 2} y={gy + gh + 28} textAnchor="middle" fill="rgba(244,241,234,0.78)" fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
        TEMPERATURE (°C) →
      </text>
      <text
        x={38}
        y={gy + gh / 2}
        textAnchor="middle"
        fill="rgba(244,241,234,0.78)"
        fontFamily={FONTS.mono}
        fontSize={12}
        fontWeight={700}
        transform={`rotate(-90 38 ${gy + gh / 2})`}
      >
        PRESSURE (BAR) →
      </text>

      {/* RIGHT: Single-Borehole Turbine Output Comparison */}
      <g transform="translate(672, 78)">
        <rect
          x={0}
          y={0}
          width={416}
          height={310}
          fill={mode === "output_jump" ? "rgba(14,42,77,0.96)" : "rgba(14,42,77,0.82)"}
          stroke={mode === "output_jump" ? accentColor : "rgba(244,241,234,0.22)"}
          strokeWidth={mode === "output_jump" ? 2.6 : 1.5}
        />
        <text x={22} y={34} fill={accentColor} fontFamily={FONTS.mono} fontSize={12.5} fontWeight={700} letterSpacing={1.4}>
          {mode === "output_jump" ? "10× POWER-DENSITY JUMP PER WELL" : "SINGLE-WELL TURBINE OUTPUT"}
        </text>
        <line x1={22} y1={48} x2={394} y2={48} stroke="rgba(244,241,234,0.2)" />

        <text x={22} y={84} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
          FLUID TEMP: {tempC}°C  |  {pressBar} BAR
        </text>
        <text x={22} y={114} fill="#38BDF8" fontFamily={FONTS.mono} fontSize={12.5} fontWeight={700}>
          ENTHALPY: {isSupercritical ? "3,200+ KJ/KG (SUPERCRITICAL)" : "900 KJ/KG (SHALLOW)"}
        </text>

        <text x={22} y={158} fill="rgba(244,241,234,0.76)" fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
          CONVENTIONAL GEOTHERMAL WELL: 4 MW
        </text>
        <rect x={22} y={168} width={36} height={22} fill="#38BDF8" />

        <text x={22} y={222} fill={accentColor} fontFamily={FONTS.mono} fontSize={12.5} fontWeight={700}>
          20 KM SUPERCRITICAL WELL: {mwPerWell} MW
        </text>
        <rect
          x={22}
          y={234}
          width={Math.max(36, Math.round((mwPerWell / 50) * 368))}
          height={28}
          fill={isSupercritical ? accentColor : "#38BDF8"}
        />

        <text x={22} y={292} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={24} fontWeight={700}>
          PLUGS INTO RETIRED COAL TURBINES
        </text>
      </g>

      <text x={28} y={vbH - 22} fill="rgba(244,241,234,0.78)" fontFamily={FONTS.mono} fontSize={11.5} fontWeight={700}>
        DENSE AS LIQUID • FLOWS LIKE GAS • 10× POWER PER DRILLED SHAFT
      </text>
    </svg>
  );
};



