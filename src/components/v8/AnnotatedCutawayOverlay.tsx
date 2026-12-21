import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { CinemaMediaPlate, type CameraMotionPreset, type LightingMode } from "../CinemaCameraRig";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * Blueprint Earth v8.2 — Full-Bleed Annotated Physics Cutaway Overlay.
 *
 * Keeps background photography vivid and daylight-balanced (`lightingMode="daylight"|"balanced"`)
 * while optionally framing live physics simulators inside a crisp translucent Blueprint Navy
 * drafting backdrop rather than dimming the entire 1920x1080 screen to murky black.
 */
export const AnnotatedCutawayOverlay: React.FC<{
  imageSrc: string;
  videoSrc?: string;
  preset?: CameraMotionPreset;
  darken?: number;
  lightingMode?: LightingMode;
  /** Places a clean localized slate-navy drafting glass panel behind the cutaway children over bright plates */
  diagramBackdrop?: boolean;
  eyebrow?: string;
  headline: string;
  metricBadge?: string;
  accent?: string;
  vertical?: boolean;
  /** v8.3: enables taller backdrop box (top 430, height 630) for native stacked vertical 9:16 simulators */
  tallDiagram?: boolean;
  children: React.ReactNode;
}> = ({
  imageSrc,
  videoSrc,
  preset = "slow-dolly",
  darken,
  lightingMode = "moody",
  diagramBackdrop = false,
  eyebrow,
  headline,
  metricBadge,
  accent = EDITORIAL.oxidizedBrass,
  vertical = false,
  tallDiagram = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const titleOp = interpolate(frame, [4, 16], [0, 1], CLAMP);
  const textAccent = accent === EDITORIAL.signalCrimson ? EDITORIAL.crimsonText : accent;
  const effDarken = darken ?? (lightingMode === "daylight" ? 0.16 : lightingMode === "balanced" ? 0.26 : 0.42);

  return (
    <AbsoluteFill style={{ backgroundColor: lightingMode === "daylight" ? "#162436" : EDITORIAL.obsidian, overflow: "hidden" }}>
      <CinemaMediaPlate
        imageSrc={imageSrc}
        videoSrc={videoSrc}
        preset={preset}
        lightingMode={lightingMode}
        darken={effDarken}
        lightBeam="none"
        particles={false}
        seed="v8-cutaway-overlay"
      />

      {/* Optional localized slate-navy drafting backdrop so bright daylight backgrounds stay luminous around the edges */}
      {diagramBackdrop ? (
        <div
          style={{
            position: "absolute",
            left: vertical ? SAFE_9X16.left - 10 : 84,
            right: vertical ? SAFE_9X16.right - 10 : 84,
            top: vertical ? (tallDiagram ? 430 : 540) : 210,
            ...(vertical ? { height: tallDiagram ? 630 : 410 } : { bottom: 148 }),
            backgroundColor: "rgba(11, 24, 44, 0.90)",
            border: `1.5px solid rgba(244, 241, 234, 0.24)`,
            borderTop: `3.5px solid ${accent}`,
            boxShadow: "0 24px 60px rgba(4, 10, 22, 0.50)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: vertical ? 14 : 22,
            overflow: "hidden",
            pointerEvents: "none",
          }}
        >
          {children}
        </div>
      ) : (
        <AbsoluteFill style={{ pointerEvents: "none" }}>{children}</AbsoluteFill>
      )}

      {/* Clean Corner Editorial Title (NO heavy HUD bars, NO bottom card tray!) */}
      <div
        style={{
          position: "absolute",
          top: vertical ? 170 : 62,
          left: vertical ? SAFE_9X16.left : 84,
          right: vertical ? SAFE_9X16.right : 84,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          opacity: titleOp,
          pointerEvents: "none",
        }}
      >
        <div>
          {eyebrow && (
            <div
              style={{
                display: "inline-block",
                backgroundColor: lightingMode === "moody" ? "transparent" : "rgba(14, 42, 77, 0.92)",
                borderLeft: lightingMode === "moody" ? "none" : `3.5px solid ${accent}`,
                padding: lightingMode === "moody" ? 0 : "4px 12px",
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: 3.0,
                color: lightingMode === "moody" ? textAccent : EDITORIAL.boneWhite,
                textTransform: "uppercase",
                textShadow: lightingMode === "moody" ? "0 3px 14px rgba(0,0,0,0.96)" : "none",
              }}
            >
              {eyebrow}
            </div>
          )}
          <div
            style={{
              fontFamily: FONTS.condensed,
              fontSize: vertical ? 58 : 74,
              fontWeight: 700,
              lineHeight: 0.94,
              color: EDITORIAL.boneWhite,
              textTransform: "uppercase",
              marginTop: 6,
              textShadow: "0 10px 34px rgba(0,0,0,0.94), 0 2px 12px rgba(0,0,0,0.88)",
            }}
          >
            {headline}
          </div>
        </div>

        {metricBadge && !vertical && (
          <div
            style={{
              backgroundColor: "rgba(14, 42, 77, 0.94)",
              borderLeft: `4px solid ${accent}`,
              padding: "10px 18px",
              fontFamily: FONTS.condensed,
              fontSize: 38,
              fontWeight: 700,
              color: EDITORIAL.boneWhite,
              letterSpacing: 0.6,
              fontVariantNumeric: "tabular-nums",
              boxShadow: "0 12px 28px rgba(0,0,0,0.45)",
            }}
          >
            {metricBadge}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
