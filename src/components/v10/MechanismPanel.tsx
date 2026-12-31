import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { SAFE_9X16 } from "../../design/tokens";
import { formatBlueprintCaps } from "./siText";
import { V10_COLORS, V10_FONTS, V10_STROKE } from "./tokens";

export type MechanismMetric = {
  label: string;
  value: string;
  accent?: boolean;
};

export type MechanismPanelProps = {
  eyebrow: string;
  title: string;
  metrics?: MechanismMetric[];
  stages?: string[];
  activeStageIndex?: number;
  position?: "top-right" | "bottom-right" | "bottom-left" | "bottom-strip";
  accent?: boolean;
  vertical?: boolean;
  startFrame?: number;
};

/** Generic Living Blueprint telemetry / stage strip panel (zero hardcoded episode physics). */
export const MechanismPanel: React.FC<MechanismPanelProps> = ({
  eyebrow,
  title,
  metrics = [],
  stages = [],
  activeStageIndex = 0,
  position = "bottom-strip",
  accent = false,
  vertical = false,
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [startFrame, startFrame + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const borderCol = accent ? V10_COLORS.crimsonPillBg : V10_COLORS.lineMuted;

  if (position === "bottom-strip" && stages.length > 0) {
    return (
      <div
        style={{
          position: "absolute",
          left: vertical ? SAFE_9X16.left : 96,
          right: vertical ? SAFE_9X16.right : 96,
          bottom: vertical ? SAFE_9X16.bottom + 36 : 62,
          opacity: enter,
          transform: `translateY(${(1 - enter) * 14}px)`,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: 12,
          }}
        >
          <span
            style={{
              display: "inline-block",
              backgroundColor: accent ? V10_COLORS.crimsonPillBg : "transparent",
              padding: accent ? "3px 10px" : 0,
              borderRadius: accent ? 3 : 0,
              fontFamily: V10_FONTS.mono,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.10em",
              color: accent ? V10_COLORS.crimsonPillText : V10_COLORS.brass,
            }}
          >
            {formatBlueprintCaps(eyebrow)}
          </span>
          <span
            style={{
              fontFamily: V10_FONTS.mono,
              fontSize: 15,
              color: V10_COLORS.lineMuted,
            }}
          >
            {formatBlueprintCaps(title)}
          </span>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${stages.length}, 1fr)`,
            gap: 14,
          }}
        >
          {stages.map((label, idx) => {
            const active = idx === activeStageIndex;
            const past = idx < activeStageIndex;
            const isRisk = accent && active;
            return (
              <div
                key={`${idx}-${label}`}
                style={{
                  borderTop: `${active ? 3 : 1.5}px solid ${
                    isRisk ? V10_COLORS.crimsonPillBg : active ? V10_COLORS.line : past ? V10_COLORS.brass : V10_COLORS.lineMuted
                  }`,
                  paddingTop: 10,
                  fontFamily: V10_FONTS.mono,
                  fontSize: vertical ? 15 : 17,
                  letterSpacing: "0.05em",
                  color: active ? V10_COLORS.line : V10_COLORS.lineMuted,
                }}
              >
                <span
                  style={
                    isRisk
                      ? {
                          display: "inline-block",
                          backgroundColor: V10_COLORS.crimsonPillBg,
                          color: V10_COLORS.crimsonPillText,
                          padding: "2px 8px",
                          borderRadius: 3,
                          fontWeight: 700,
                        }
                      : undefined
                  }
                >
                  0{idx + 1} · {formatBlueprintCaps(label)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const posStyle: React.CSSProperties =
    position === "top-right"
      ? { top: vertical ? SAFE_9X16.top : 116, right: vertical ? SAFE_9X16.right : 76 }
      : position === "bottom-left"
        ? { bottom: vertical ? SAFE_9X16.bottom + 36 : 74, left: vertical ? SAFE_9X16.left : 76 }
        : { bottom: vertical ? SAFE_9X16.bottom + 36 : 74, right: vertical ? SAFE_9X16.right : 76 };

  return (
    <div
      style={{
        position: "absolute",
        ...posStyle,
        minWidth: vertical ? 320 : 340,
        maxWidth: vertical ? 460 : 420,
        background: V10_COLORS.boxBg,
        border: `${V10_STROKE.hairline}px solid ${borderCol}`,
        padding: "16px 20px",
        opacity: enter,
        transform: `translateY(${(1 - enter) * 12}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-block",
          backgroundColor: accent ? V10_COLORS.crimsonPillBg : "transparent",
          padding: accent ? "3px 9px" : 0,
          borderRadius: accent ? 3 : 0,
          fontFamily: V10_FONTS.mono,
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: "0.10em",
          color: accent ? V10_COLORS.crimsonPillText : V10_COLORS.brass,
        }}
      >
        {formatBlueprintCaps(eyebrow)}
      </div>
      <div style={{ marginTop: 6, fontFamily: V10_FONTS.display, fontSize: 24, fontWeight: 700, color: V10_COLORS.line, lineHeight: 1.15 }}>
        {title}
      </div>
      {metrics.length > 0 && (
        <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8, borderTop: `1px solid ${V10_COLORS.gridMajor}`, paddingTop: 10 }}>
          {metrics.map((m, i) => (
            <div key={`${i}-${m.label}`} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, fontFamily: V10_FONTS.mono, fontSize: 15 }}>
              <span style={{ color: V10_COLORS.lineMuted }}>{formatBlueprintCaps(m.label)}</span>
              <span
                style={
                  m.accent
                    ? {
                        backgroundColor: V10_COLORS.crimsonPillBg,
                        color: V10_COLORS.crimsonPillText,
                        padding: "1px 8px",
                        borderRadius: 3,
                        fontWeight: 700,
                      }
                    : { color: V10_COLORS.line, fontWeight: 700 }
                }
              >
                {m.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
