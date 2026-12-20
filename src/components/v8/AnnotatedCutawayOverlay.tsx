import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { CinemaMediaPlate, type CameraMotionPreset } from "../CinemaCameraRig";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * Blueprint Earth v8 — Full-Bleed Annotated Physics Cutaway Overlay.
 *
 * Renders live animated physics graphics (FlowStream, ForceVectorOverlay, ThermalGradientTube,
 * custom cutaway vectors) DIRECTLY over full-bleed photoreal hardware photography — eliminating
 * rigid dark SCADA boxes, redundant HUD bars, and bottom 3-card clutter.
 */
export const AnnotatedCutawayOverlay: React.FC<{
  imageSrc: string;
  videoSrc?: string;
  preset?: CameraMotionPreset;
  darken?: number;
  eyebrow?: string;
  headline: string;
  metricBadge?: string;
  accent?: string;
  vertical?: boolean;
  children: React.ReactNode;
}> = ({
  imageSrc,
  videoSrc,
  preset = "slow-dolly",
  darken = 0.42,
  eyebrow,
  headline,
  metricBadge,
  accent = EDITORIAL.oxidizedBrass,
  vertical = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const titleOp = interpolate(frame, [4, 16], [0, 1], CLAMP);
  const textAccent = accent === EDITORIAL.signalCrimson ? EDITORIAL.crimsonText : accent;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <CinemaMediaPlate
        imageSrc={imageSrc}
        videoSrc={videoSrc}
        preset={preset}
        darken={darken}
        lightBeam="none"
        particles={false}
        seed="v8-cutaway-overlay"
      />

      {/* Full-bleed direct-on-hardware SVG / physics overlay layer */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>{children}</AbsoluteFill>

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
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: 3.0,
                color: textAccent,
                textTransform: "uppercase",
                textShadow: "0 3px 14px rgba(0,0,0,0.96)",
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
              marginTop: 4,
              textShadow: "0 10px 34px rgba(0,0,0,0.96)",
            }}
          >
            {headline}
          </div>
        </div>

        {metricBadge && !vertical && (
          <div
            style={{
              backgroundColor: "rgba(14, 42, 77, 0.92)",
              borderLeft: `4px solid ${accent}`,
              padding: "10px 18px",
              fontFamily: FONTS.condensed,
              fontSize: 38,
              fontWeight: 700,
              color: EDITORIAL.boneWhite,
              letterSpacing: 0.6,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {metricBadge}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
