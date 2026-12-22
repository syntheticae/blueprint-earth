import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";

export type StudioLightCanvasProps = {
  eyebrow?: string;
  headline?: string;
  accent?: string;
  showGrid?: boolean;
  vertical?: boolean;
  children: React.ReactNode;
};

/**
 * Blueprint Earth v9.0 — Museum-Light Editorial Studio Canvas (`#F7F6F2`).
 *
 * Breaks up dark-navy / moody monotony with crisp archival white space,
 * ultra-fine drafting ticks, and high-contrast charcoal ink (adapted from
 * Uploaded Brain's clean white-canvas explainer sequences).
 */
export const StudioLightCanvas: React.FC<StudioLightCanvasProps> = ({
  eyebrow,
  headline,
  accent = EDITORIAL.blueprintNavy,
  showGrid = true,
  vertical = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 20, stiffness: 185 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#F7F6F2", overflow: "hidden" }}>
      {showGrid && (
        <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <defs>
            <pattern id="v9-studio-light-grid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(17, 19, 24, 0.06)" strokeWidth="1" />
              <line x1="0" y1="0" x2="8" y2="0" stroke="rgba(17, 19, 24, 0.14)" strokeWidth="1.2" />
              <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(17, 19, 24, 0.14)" strokeWidth="1.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#v9-studio-light-grid)" />
        </svg>
      )}

      {/* Subtle corner registration calipers */}
      <div
        style={{
          position: "absolute",
          top: vertical ? 140 : 48,
          left: vertical ? SAFE_9X16.left : 68,
          width: 30,
          height: 30,
          borderTop: `2.5px solid ${accent}`,
          borderLeft: `2.5px solid ${accent}`,
          opacity: 0.72,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: vertical ? 140 : 48,
          right: vertical ? SAFE_9X16.right : 68,
          width: 30,
          height: 30,
          borderTop: `2.5px solid ${accent}`,
          borderRight: `2.5px solid ${accent}`,
          opacity: 0.72,
          pointerEvents: "none",
        }}
      />

      {(eyebrow || headline) && (
        <div
          style={{
            position: "absolute",
            top: vertical ? 182 : 64,
            left: vertical ? SAFE_9X16.left : 92,
            right: vertical ? SAFE_9X16.right : 92,
            opacity: enter,
            transform: `translate3d(0, ${(1 - enter) * 14}px, 0)`,
            pointerEvents: "none",
          }}
        >
          {eyebrow && (
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: vertical ? 15 : 14,
                fontWeight: 700,
                letterSpacing: 3.2,
                color: accent,
                textTransform: "uppercase",
              }}
            >
              {eyebrow}
            </div>
          )}
          {headline && (
            <div
              style={{
                marginTop: 6,
                fontFamily: FONTS.condensed,
                fontSize: vertical ? 64 : 74,
                fontWeight: 700,
                lineHeight: 0.94,
                color: EDITORIAL.paperInk,
                textTransform: "uppercase",
              }}
            >
              {headline}
            </div>
          )}
        </div>
      )}

      {children}
    </AbsoluteFill>
  );
};
