import React, { useMemo } from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { evolvePath } from "@remotion/paths";
import { SAFE_9X16 } from "../../design/tokens";
import { formatBlueprintCaps } from "../v10/siText";
import { V10_COLORS, V10_FONTS, V10_STROKE } from "../v10/tokens";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export type OverlayCorner = "top-right" | "bottom-right" | "bottom-left" | "top-left";

export type BrollStickerCalloutProps = {
  stickerSrc: string;
  label: string;
  sublabel?: string;
  startFrame?: number;
  durationFrames?: number;
  position?: OverlayCorner;
  stickerSize?: number;
  accent?: "brass" | "crimson";
  vertical?: boolean;
  seed?: number;
};

function cornerPlacement(position: OverlayCorner, vertical: boolean): React.CSSProperties {
  const topY = vertical ? SAFE_9X16.top - 24 : 68;
  const botY = vertical ? SAFE_9X16.bottom + 140 : 88;
  const leftX = vertical ? SAFE_9X16.left : 76;
  const rightX = vertical ? SAFE_9X16.right : 76;
  switch (position) {
    case "top-left":
      return { top: topY, left: leftX };
    case "top-right":
      return { top: topY, right: rightX };
    case "bottom-left":
      return { bottom: botY, left: leftX };
    case "bottom-right":
    default:
      return { bottom: botY, right: rightX };
  }
}

/**
 * Transient 2-4s Nano Banana transparent 3D hardware sticker + hand-drawn roughjs pointer
 * mounted over live HD footage inside `RealWorldProofBeat`.
 */
export const BrollStickerCallout: React.FC<BrollStickerCalloutProps> = ({
  stickerSrc,
  label,
  sublabel,
  startFrame = 12,
  durationFrames = 96,
  position = "bottom-right",
  stickerSize,
  accent = "brass",
  vertical = false,
  seed = 17,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const endFrame = startFrame + durationFrames;
  const size = stickerSize ?? (vertical ? 190 : 220);
  const isCrimson = accent === "crimson";
  const accentHex = isCrimson ? V10_COLORS.crimsonPillBg : V10_COLORS.brass;
  const arrowStroke = isCrimson ? "#FFFFFF" : V10_COLORS.brass;
  const isRight = position.endsWith("right");

  const { arrowPath, arrowHead } = useMemo(() => {
    const gen = rough.generator();
    const curve = isRight
      ? gen.curve(
          [
            [82, 48],
            [42, 16],
            [10, 22],
          ],
          { roughness: 1.5, bowing: 1.2, seed },
        )
      : gen.curve(
          [
            [10, 48],
            [50, 16],
            [82, 22],
          ],
          { roughness: 1.5, bowing: 1.2, seed },
        );
    const tip = isRight
      ? gen.linearPath(
          [
            [22, 14],
            [10, 22],
            [21, 32],
          ],
          { roughness: 1.2, seed: seed + 3 },
        )
      : gen.linearPath(
          [
            [70, 14],
            [82, 22],
            [71, 32],
          ],
          { roughness: 1.2, seed: seed + 3 },
        );
    return {
      arrowPath: gen.toPaths(curve)[0]?.d ?? "",
      arrowHead: gen.toPaths(tip)[0]?.d ?? "",
    };
  }, [isRight, seed]);

  if (frame < startFrame || frame > endFrame) return null;

  const local = frame - startFrame;
  const enter = spring({ frame: local, fps, config: { damping: 14, stiffness: 190, mass: 0.72 } });
  const exitOp = interpolate(frame, [endFrame - 12, endFrame], [1, 0], CLAMP);
  const floatY = Math.sin(local * 0.11 + seed) * 5;

  const drawP = interpolate(local, [6, 22], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const evArrow = arrowPath ? evolvePath(drawP, arrowPath) : null;

  return (
    <div
      style={{
        position: "absolute",
        ...cornerPlacement(position, vertical),
        display: "flex",
        flexDirection: isRight ? "row-reverse" : "row",
        alignItems: "center",
        gap: 12,
        opacity: Math.min(1, enter * 1.4) * exitOp,
        transform: `translate3d(0, ${((1 - enter) * 24).toFixed(1)}px, 0) scale(${(0.86 + enter * 0.14).toFixed(4)})`,
        pointerEvents: "none",
        zIndex: 24,
      }}
    >
      <Img
        src={staticFile(stickerSrc)}
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          transform: `translate3d(0, ${floatY.toFixed(1)}px, 0)`,
          filter: "drop-shadow(0 16px 22px rgba(6,11,21,0.52))",
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", alignItems: isRight ? "flex-end" : "flex-start", gap: 4 }}>
        <svg width={92} height={58} viewBox="0 0 92 58" style={{ overflow: "visible" }}>
          {evArrow && (
            <path
              d={arrowPath}
              fill="none"
              stroke={arrowStroke}
              strokeWidth={3.5}
              strokeLinecap="round"
              strokeDasharray={evArrow.strokeDasharray}
              strokeDashoffset={evArrow.strokeDashoffset}
            />
          )}
          {drawP > 0.78 && arrowHead && (
            <path d={arrowHead} fill="none" stroke={arrowStroke} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
          )}
        </svg>
        <div
          style={{
            background: "rgba(10, 31, 58, 0.94)",
            border: `2px solid ${V10_COLORS.line}`,
            borderLeft: `6px solid ${accentHex}`,
            padding: "12px 18px",
            maxWidth: vertical ? 360 : 360,
            boxShadow: "0 16px 32px rgba(6, 11, 21, 0.56)",
          }}
        >
          <div
            style={{
              fontFamily: V10_FONTS.mono,
              fontSize: vertical ? 15 : 16,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: V10_COLORS.line,
              lineHeight: 1.2,
            }}
          >
            {formatBlueprintCaps(label)}
          </div>
          {sublabel && (
            <div
              style={
                isCrimson
                  ? {
                      display: "inline-block",
                      marginTop: 6,
                      backgroundColor: V10_COLORS.crimsonPillBg,
                      color: V10_COLORS.crimsonPillText,
                      padding: "2px 8px",
                      borderRadius: 3,
                      fontFamily: V10_FONTS.mono,
                      fontSize: vertical ? 12 : 13,
                      fontWeight: 700,
                      lineHeight: 1.25,
                    }
                  : {
                      marginTop: 4,
                      fontFamily: V10_FONTS.body,
                      fontSize: vertical ? 13 : 14,
                      fontWeight: 600,
                      color: V10_COLORS.brass,
                      lineHeight: 1.25,
                    }
              }
            >
              {sublabel}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export type BrollChartBar = {
  label: string;
  value: number;
  displayValue: string;
  accent?: boolean;
};

export type BrollFloatingChartProps = {
  title: string;
  unitLabel?: string;
  bars: BrollChartBar[];
  startFrame?: number;
  durationFrames?: number;
  position?: "bottom-right" | "bottom-left" | "top-right";
  vertical?: boolean;
};

/**
 * Compact translucent-navy mini comparison bar chart sweeping cleanly over live B-roll for 3-4s.
 */
export const BrollFloatingChart: React.FC<BrollFloatingChartProps> = ({
  title,
  unitLabel,
  bars,
  startFrame = 10,
  durationFrames = 105,
  position = "bottom-right",
  vertical = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const endFrame = startFrame + durationFrames;
  if (frame < startFrame || frame > endFrame || bars.length === 0) return null;

  const local = frame - startFrame;
  const enter = spring({ frame: local, fps, config: { damping: 16, stiffness: 180, mass: 0.8 } });
  const exitOp = interpolate(frame, [endFrame - 12, endFrame], [1, 0], CLAMP);
  const maxVal = Math.max(1, ...bars.map((b) => Math.abs(b.value)));
  const cardW = vertical ? SAFE_9X16.cardWidth - 80 : 440;

  return (
    <div
      style={{
        position: "absolute",
        ...cornerPlacement(position, vertical),
        width: cardW,
        background: "rgba(10, 31, 58, 0.90)",
        border: `${V10_STROKE.hairline}px solid ${V10_COLORS.lineMuted}`,
        borderTop: `4px solid ${V10_COLORS.brass}`,
        padding: "16px 20px",
        boxSizing: "border-box",
        opacity: Math.min(1, enter * 1.4) * exitOp,
        transform: `translate3d(${((1 - enter) * (position.endsWith("right") ? 36 : -36)).toFixed(1)}px, 0, 0)`,
        pointerEvents: "none",
        zIndex: 22,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
        <div
          style={{
            fontFamily: V10_FONTS.mono,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.09em",
            color: V10_COLORS.line,
          }}
        >
          {formatBlueprintCaps(title)}
        </div>
        {unitLabel && (
          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 11, fontWeight: 600, color: V10_COLORS.lineMuted }}>
            {unitLabel}
          </div>
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {bars.map((bar, idx) => {
          const barP = interpolate(local, [8 + idx * 8, 28 + idx * 8], [0, 1], {
            ...CLAMP,
            easing: Easing.out(Easing.cubic),
          });
          const pct = Math.max(4, Math.min(100, (Math.abs(bar.value) / maxVal) * 100 * barP));
          const fill = bar.accent ? V10_COLORS.crimsonPillBg : V10_COLORS.brass;
          return (
            <div key={bar.label}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                <span style={{ fontFamily: V10_FONTS.body, fontSize: 14, fontWeight: 600, color: V10_COLORS.line }}>
                  {bar.label}
                </span>
                <span
                  style={
                    bar.accent
                      ? {
                          fontFamily: V10_FONTS.mono,
                          fontSize: 13,
                          fontWeight: 700,
                          backgroundColor: V10_COLORS.crimsonPillBg,
                          color: V10_COLORS.crimsonPillText,
                          padding: "1px 8px",
                          borderRadius: 3,
                        }
                      : {
                          fontFamily: V10_FONTS.mono,
                          fontSize: 14,
                          fontWeight: 700,
                          color: V10_COLORS.brass,
                        }
                  }
                >
                  {bar.displayValue}
                </span>
              </div>
              <div style={{ height: 10, width: "100%", background: "rgba(244,241,234,0.12)" }}>
                <div style={{ height: "100%", width: `${pct.toFixed(1)}%`, background: fill }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export type BrollMarkerHighlightProps = {
  kind?: "circle" | "bracket" | "underline";
  x: number;
  y: number;
  width: number;
  height: number;
  label?: string;
  color?: string;
  startFrame?: number;
  durationFrames?: number;
  strokeWidth?: number;
  seed?: number;
};

/**
 * Hand-drawn roughjs chalk-white or Signal Crimson highlight drawn directly over live footage.
 */
export const BrollMarkerHighlight: React.FC<BrollMarkerHighlightProps> = ({
  kind = "circle",
  x,
  y,
  width,
  height,
  label,
  color = V10_COLORS.crimsonPillBg,
  startFrame = 8,
  durationFrames = 90,
  strokeWidth = 5,
  seed = 41,
}) => {
  const frame = useCurrentFrame();
  const endFrame = startFrame + durationFrames;

  const paths = useMemo(() => {
    const gen = rough.generator();
    if (kind === "underline") {
      const l = gen.line(4, height - 6, width - 4, height - 6, { roughness: 1.8, bowing: 1.3, seed });
      return gen.toPaths(l).map((p) => p.d);
    }
    if (kind === "bracket") {
      const leftB = gen.linearPath(
        [
          [24, 6],
          [6, 6],
          [6, height - 6],
          [24, height - 6],
        ],
        { roughness: 1.4, seed },
      );
      const rightB = gen.linearPath(
        [
          [width - 24, 6],
          [width - 6, 6],
          [width - 6, height - 6],
          [width - 24, height - 6],
        ],
        { roughness: 1.4, seed: seed + 5 },
      );
      return [...gen.toPaths(leftB).map((p) => p.d), ...gen.toPaths(rightB).map((p) => p.d)];
    }
    const el = gen.ellipse(width / 2, height / 2, Math.max(24, width - 10), Math.max(24, height - 10), {
      roughness: 2.0,
      bowing: 1.5,
      seed,
    });
    return gen.toPaths(el).map((p) => p.d);
  }, [kind, width, height, seed]);

  if (frame < startFrame || frame > endFrame) return null;

  const local = frame - startFrame;
  const drawP = interpolate(local, [0, 20], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const exitOp = interpolate(frame, [endFrame - 10, endFrame], [1, 0], CLAMP);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        opacity: exitOp,
        pointerEvents: "none",
        zIndex: 23,
      }}
    >
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ overflow: "visible" }}>
        {paths.map((d, idx) => {
          const ev = evolvePath(drawP, d);
          return (
            <path
              key={idx}
              d={d}
              fill="none"
              stroke={color}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={ev.strokeDasharray}
              strokeDashoffset={ev.strokeDashoffset}
            />
          );
        })}
      </svg>
      {label && drawP > 0.55 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: -42,
            background: color.toUpperCase() === "#D91E36" ? "#D91E36" : "rgba(10, 31, 58, 0.94)",
            borderLeft: color.toUpperCase() === "#D91E36" ? "4px solid #FFFFFF" : `4px solid ${color}`,
            padding: "6px 14px",
            borderRadius: 4,
            fontFamily: V10_FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: "#FFFFFF",
            whiteSpace: "nowrap",
            opacity: interpolate(drawP, [0.55, 0.9], [0, 1], CLAMP),
          }}
        >
          {formatBlueprintCaps(label)}
        </div>
      )}
    </div>
  );
};

export type BrollKineticStatPillProps = {
  eyebrow: string;
  value: string;
  sublabel?: string;
  position?: OverlayCorner;
  accent?: "brass" | "crimson";
  startFrame?: number;
  durationFrames?: number;
  vertical?: boolean;
};

/**
 * v11.3/v12.4 Transient kinetic stat & architectural spec stamp over live daylight footage.
 * Gives single-pass 6-8s B-roll crisp visual punctuation with SI-unit-safe caps & crimson pill contrast.
 */
export const BrollKineticStatPill: React.FC<BrollKineticStatPillProps> = ({
  eyebrow,
  value,
  sublabel,
  position = "bottom-left",
  accent = "brass",
  startFrame = 10,
  durationFrames = 105,
  vertical = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const endFrame = startFrame + durationFrames;
  if (frame < startFrame || frame > endFrame) return null;

  const local = frame - startFrame;
  const enter = spring({ frame: local, fps, config: { damping: 16, stiffness: 195, mass: 0.72 } });
  const exitOp = interpolate(frame, [endFrame - 12, endFrame], [1, 0], CLAMP);
  const isCrimson = accent === "crimson";
  const accentHex = isCrimson ? V10_COLORS.crimsonPillBg : V10_COLORS.brass;
  const slideX = position.endsWith("right") ? 30 : -30;

  return (
    <div
      style={{
        position: "absolute",
        ...cornerPlacement(position, vertical),
        background: "rgba(10, 31, 58, 0.94)",
        border: `2px solid rgba(248, 250, 253, 0.75)`,
        borderLeft: `7px solid ${accentHex}`,
        padding: vertical ? "14px 18px" : "16px 22px",
        maxWidth: vertical ? 440 : 460,
        boxShadow: "0 18px 34px rgba(6, 11, 21, 0.56)",
        opacity: Math.min(1, 0.72 + enter * 0.45) * exitOp,
        transform: `translate3d(${((1 - enter) * slideX).toFixed(1)}px, 0, 0)`,
        pointerEvents: "none",
        zIndex: 25,
      }}
    >
      <div
        style={{
          display: "inline-block",
          background: isCrimson ? V10_COLORS.crimsonPillBg : "transparent",
          padding: isCrimson ? "3px 8px" : 0,
          borderRadius: isCrimson ? 3 : 0,
          fontFamily: V10_FONTS.mono,
          fontSize: vertical ? 13 : 14,
          fontWeight: 700,
          letterSpacing: "0.09em",
          color: isCrimson ? V10_COLORS.crimsonPillText : V10_COLORS.brass,
        }}
      >
        {formatBlueprintCaps(eyebrow)}
      </div>
      <div
        style={{
          marginTop: 6,
          fontFamily: V10_FONTS.condensed,
          fontSize: vertical ? 44 : 50,
          fontWeight: 700,
          lineHeight: 1.12,
          color: V10_COLORS.line,
        }}
      >
        {value}
      </div>
      {sublabel && (
        <div
          style={{
            marginTop: 8,
            fontFamily: V10_FONTS.mono,
            fontSize: vertical ? 13 : 14,
            fontWeight: 600,
            color: V10_COLORS.lineMuted,
            lineHeight: 1.25,
          }}
        >
          {sublabel}
        </div>
      )}
    </div>
  );
};
