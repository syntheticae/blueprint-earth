import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { evolvePath } from "@remotion/paths";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export type ProgressMilestone = {
  id: string;
  label: string;
  value: string;
  /** Position along the journey spine (0..100). */
  positionPct: number;
  detail?: string;
};

export type SpatialProgressAnchorProps = {
  title: string;
  axis: "depth" | "altitude" | "scale" | "stages";
  milestones: ProgressMilestone[];
  activeIndex: number;
  theme?: "navy" | "obsidian" | "paper";
  accent?: string;
  vertical?: boolean;
};

const AXIS_LABEL: Record<SpatialProgressAnchorProps["axis"], string> = {
  depth: "DEPTH PROFILE",
  altitude: "ALTITUDE PROFILE",
  scale: "SCALE SPECTRUM",
  stages: "ENGINEERING SEQUENCE",
};

/**
 * Blueprint Earth v9.0 — Recurring Spatial Progress Anchor.
 *
 * Gives viewers a persistent mental map across chapters (inspired by MIT AI Iceberg,
 * Whales Depth Descent, and Cosmic Scale zooms). Starts wide on the entire spine, then
 * smoothly glides & zooms onto `milestones[activeIndex]` with zero boxy HUD clutter.
 */
export const SpatialProgressAnchor: React.FC<SpatialProgressAnchorProps> = ({
  title,
  axis,
  milestones,
  activeIndex,
  theme = "obsidian",
  accent = EDITORIAL.oxidizedBrass,
  vertical = false,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const isPaper = theme === "paper";
  const bg = isPaper ? "#F7F6F2" : theme === "navy" ? EDITORIAL.blueprintNavy : "#070C16";
  const ink = isPaper ? EDITORIAL.paperInk : EDITORIAL.boneWhite;
  const muted = isPaper ? "rgba(17,19,24,0.48)" : "rgba(244,241,234,0.48)";
  const trackStroke = isPaper ? "rgba(17,19,24,0.18)" : "rgba(244,241,234,0.20)";

  const safeIdx = Math.max(0, Math.min(Math.max(0, milestones.length - 1), activeIndex));
  const active = milestones[safeIdx];
  const isVertAxis = axis === "depth" || axis === "altitude" || vertical;

  // Overview frames 0..22 -> smooth camera glide onto active node over 22..54
  const focusT = interpolate(frame, [20, 52], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const spineDraw = interpolate(frame, [4, 34], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const activePop = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: { damping: 18, stiffness: 190 },
  });

  const padL = vertical ? SAFE_9X16.left : 140;
  const padR = vertical ? SAFE_9X16.right : 140;
  const padT = vertical ? 310 : 210;
  const padB = vertical ? 510 : 170;

  const usableW = width - padL - padR;
  const usableH = height - padT - padB;
  const spineX = vertical ? padL + 78 : width * 0.34;
  const spineY = height * 0.56;

  const nodeCoords = milestones.map((m) => {
    const pct = Math.max(0, Math.min(100, m.positionPct)) / 100;
    if (isVertAxis) {
      const y = axis === "altitude" ? padT + (1 - pct) * usableH : padT + pct * usableH;
      return { x: spineX, y, m };
    }
    return { x: padL + pct * usableW, y: spineY, m };
  });

  const activePt = nodeCoords[safeIdx] ?? { x: spineX, y: spineY, m: active };
  const targetZoom = vertical ? 1.12 : 1.18;
  const camZoom = interpolate(focusT, [0, 1], [1.0, targetZoom], CLAMP);
  const camShiftX = isVertAxis
    ? 0
    : interpolate(focusT, [0, 1], [0, (width * 0.5 - activePt.x) * 0.28], CLAMP);
  const camShiftY = isVertAxis
    ? interpolate(focusT, [0, 1], [0, (height * 0.50 - activePt.y) * 0.26], CLAMP)
    : 0;

  const spineD = isVertAxis
    ? `M ${spineX} ${padT} L ${spineX} ${height - padB}`
    : `M ${padL} ${spineY} L ${width - padR} ${spineY}`;
  const evolvedSpine = evolvePath(spineDraw, spineD);

  const activeLineD = isVertAxis
    ? `M ${spineX} ${axis === "altitude" ? height - padB : padT} L ${spineX} ${activePt.y}`
    : `M ${padL} ${spineY} L ${activePt.x} ${spineY}`;
  const evolvedActive = evolvePath(interpolate(frame, [16, 48], [0, 1], CLAMP), activeLineD);

  const pulseR = 16 + Math.sin(frame * 0.16) * 5;
  const accentText =
    !isPaper && accent === EDITORIAL.signalCrimson ? EDITORIAL.crimsonText : accent;

  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden" }}>
      {/* Subtle hairline drafting ticks */}
      <svg width={width} height={height} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {Array.from({ length: 18 }).map((_, i) => {
          const tPos = i / 17;
          if (isVertAxis) {
            const y = padT + tPos * usableH;
            return (
              <line
                key={i}
                x1={spineX - 18}
                y1={y}
                x2={spineX + 18}
                y2={y}
                stroke={trackStroke}
                strokeWidth={i % 3 === 0 ? 1.8 : 1}
              />
            );
          }
          const x = padL + tPos * usableW;
          return (
            <line
              key={i}
              x1={x}
              y1={spineY - 16}
              x2={x}
              y2={spineY + 16}
              stroke={trackStroke}
              strokeWidth={i % 3 === 0 ? 1.8 : 1}
            />
          );
        })}
      </svg>

      {/* Camera-transformed vector map */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate3d(${camShiftX.toFixed(1)}px, ${camShiftY.toFixed(1)}px, 0) scale(${camZoom.toFixed(4)})`,
          transformOrigin: "50% 50%",
        }}
      >
        <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
          <path d={spineD} fill="none" stroke={trackStroke} strokeWidth={3} {...evolvedSpine} />
          <path d={activeLineD} fill="none" stroke={accent} strokeWidth={4.5} {...evolvedActive} />

          {nodeCoords.map(({ x, y, m }, idx) => {
            const isAct = idx === safeIdx;
            const isPast = idx < safeIdx;
            const r = isAct ? 10 : 6;
            const labelOp = isAct ? 1 : isPast ? 0.72 : 0.44;
            return (
              <g key={m.id} opacity={labelOp}>
                {isAct && (
                  <circle
                    cx={x}
                    cy={y}
                    r={pulseR + 8}
                    fill="none"
                    stroke={accent}
                    strokeWidth={2}
                    strokeOpacity={0.55}
                  />
                )}
                <circle
                  cx={x}
                  cy={y}
                  r={r}
                  fill={isAct || isPast ? accent : bg}
                  stroke={isAct ? ink : isPast ? accent : trackStroke}
                  strokeWidth={isAct ? 3 : 2}
                />
                {isVertAxis ? (
                  <>
                    <text
                      x={x + 38}
                      y={y - (isAct ? 22 : 16)}
                      fill={isAct ? accentText : muted}
                      fontFamily={FONTS.mono}
                      fontSize={isAct ? (vertical ? 18 : 16) : 13}
                      fontWeight={700}
                      letterSpacing={2}
                    >
                      {m.value}
                    </text>
                    <text
                      x={x + 38}
                      y={y + (isAct ? 26 : 16)}
                      fill={isAct ? ink : muted}
                      fontFamily={FONTS.condensed}
                      fontSize={isAct ? (vertical ? 44 : 46) : vertical ? 26 : 28}
                      fontWeight={700}
                    >
                      {m.label}
                    </text>
                  </>
                ) : (
                  <>
                    <text
                      x={x}
                      y={y - 34}
                      fill={isAct ? accentText : muted}
                      fontFamily={FONTS.mono}
                      fontSize={isAct ? 18 : 14}
                      fontWeight={700}
                      textAnchor="middle"
                      letterSpacing={1.8}
                    >
                      {m.value}
                    </text>
                    <text
                      x={x}
                      y={y + 46}
                      fill={isAct ? ink : muted}
                      fontFamily={FONTS.condensed}
                      fontSize={isAct ? 38 : 26}
                      fontWeight={700}
                      textAnchor="middle"
                    >
                      {m.label}
                    </text>
                  </>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Minimalist Top Header */}
      <div
        style={{
          position: "absolute",
          top: vertical ? 168 : 64,
          left: vertical ? SAFE_9X16.left : 92,
          right: vertical ? SAFE_9X16.right : 92,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: vertical ? 15 : 14,
            fontWeight: 700,
            letterSpacing: 3.4,
            color: accentText,
          }}
        >
          {AXIS_LABEL[axis]} // {`${safeIdx + 1} OF ${milestones.length}`}
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: FONTS.condensed,
            fontSize: vertical ? 62 : 74,
            fontWeight: 700,
            lineHeight: 0.94,
            color: ink,
            textTransform: "uppercase",
          }}
        >
          {title}
        </div>
      </div>

      {/* Focused Right-Side / Bottom Detail Readout (no boxy card walls!) */}
      {active && active.detail && (
        <div
          style={{
            position: "absolute",
            ...(vertical
              ? { left: SAFE_9X16.left, right: SAFE_9X16.right, bottom: 605 }
              : isVertAxis
                ? { left: "60%", right: 100, top: "40%" }
                : { left: 92, right: 92, bottom: 110, textAlign: "center" }),
            opacity: activePop,
            transform: `translate3d(0, ${(1 - activePop) * 18}px, 0)`,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              fontFamily: FONTS.condensed,
              fontSize: vertical ? 64 : 88,
              fontWeight: 700,
              lineHeight: 0.92,
              color: accentText,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {active.value}
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: FONTS.body,
              fontSize: vertical ? 24 : 28,
              fontWeight: 600,
              color: ink,
              lineHeight: 1.28,
            }}
          >
            {active.detail}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
