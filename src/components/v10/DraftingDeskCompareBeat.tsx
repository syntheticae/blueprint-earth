import React from "react";
import { AbsoluteFill } from "remotion";
import { SAFE_9X16 } from "../../design/tokens";
import { formatBlueprintCaps } from "./siText";
import { V10_COLORS, V10_FONTS } from "./tokens";

export type DraftingDeskCompareBeatProps = {
  eyebrow: string;
  headline: string;
  accent?: string;
  children: React.ReactNode;
  vertical?: boolean;
};

/**
 * World 2 Typed Wrapper — Bright #F4F1EA Drafting Desk canvas with millimeter ruler margin.
 * Breaks dark cyanotype eye fatigue every 60-90s for scale math, naive fixes, and proof cards.
 */
export const DraftingDeskCompareBeat: React.FC<DraftingDeskCompareBeatProps> = ({
  eyebrow,
  headline,
  accent = V10_COLORS.crimson,
  children,
  vertical = false,
}) => {
  const rulerCount = vertical ? 34 : 52;
  return (
    <AbsoluteFill
      data-world="drafting-desk"
      style={{
        background: `radial-gradient(ellipse 90% 84% at 50% 48%, ${V10_COLORS.deskPaper} 0%, ${V10_COLORS.deskPaper} 64%, ${V10_COLORS.deskPaperEdge} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Subtle architectural graph lines */}
      <AbsoluteFill
        style={{
          backgroundImage: [
            `linear-gradient(to right, ${V10_COLORS.deskGrid} 1px, transparent 1px)`,
            `linear-gradient(to bottom, ${V10_COLORS.deskGrid} 1px, transparent 1px)`,
          ].join(", "),
          backgroundSize: "64px 64px",
          pointerEvents: "none",
        }}
      />

      {/* Top millimeter ruler bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 20,
          borderBottom: `1.5px solid rgba(14,42,77,0.22)`,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          padding: "0 20px",
          pointerEvents: "none",
        }}
      >
        {Array.from({ length: rulerCount }, (_, i) => (
          <div
            key={i}
            style={{
              width: 1,
              height: i % 5 === 0 ? 12 : 6,
              backgroundColor: "rgba(14,42,77,0.28)",
            }}
          />
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          top: vertical ? SAFE_9X16.top - 96 : 58,
          left: vertical ? SAFE_9X16.left : 86,
          right: vertical ? SAFE_9X16.right : 86,
          pointerEvents: "none",
        }}
      >
        <div style={{ fontFamily: V10_FONTS.mono, fontSize: vertical ? 15 : 14, fontWeight: 700, letterSpacing: "0.12em", color: accent }}>
          {formatBlueprintCaps(eyebrow)}
        </div>
        <div style={{ marginTop: 6, fontFamily: V10_FONTS.condensed, fontSize: vertical ? 52 : 64, fontWeight: 700, lineHeight: 0.95, color: V10_COLORS.deskInk }}>
          {formatBlueprintCaps(headline)}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: vertical ? 310 : 196,
          bottom: vertical ? SAFE_9X16.bottom + 30 : 72,
          left: vertical ? SAFE_9X16.left : 86,
          right: vertical ? SAFE_9X16.right : 86,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
