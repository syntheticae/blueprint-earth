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
