import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { CinemaMediaPlate, type CameraMotionPreset, type LightingMode } from "../CinemaCameraRig";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * Blueprint Earth v8.2 — Synchronized Split-Screen Evidence Stage (Vox × Johnny Harris × Fern).
 *
 * Pairs luminous real-world 4K footage/photography on one side with a live animated physics
 * schematic, drafting blueprint, or hardware cutaway on the opposite panel, smoothly shifting
 * visual spotlight via `switchFrame` so every 3.5-5s brings fresh visual momentum.
 */
export const SplitScreenEvidence: React.FC<{
  /** Bright real-world plate / 4K footage on the media panel */
  mediaImageSrc: string;
  mediaVideoSrc?: string;
  mediaPreset?: CameraMotionPreset;
  mediaTag: string;
  mediaMetric?: string;
  /** Evidence / blueprint / simulator panel rendered on the opposite side */
  evidenceTag: string;
  evidenceHeadline: string;
  evidenceTheme?: "paper" | "blueprint" | "slate";
  evidenceContent: React.ReactNode;
  /** Panel split percentage for the media side in 16:9 (default 48%) */
  mediaSplitPct?: number;
  /** Which side starts spotlighted ("media" | "evidence" | "both") */
  initialFocus?: "media" | "evidence" | "both";
  /** Optional local frame to shift spotlight from media -> evidence (or vice versa) */
  switchFrame?: number;
  accent?: string;
  lightingMode?: LightingMode;
  vertical?: boolean;
}> = ({
  mediaImageSrc,
  mediaVideoSrc,
  mediaPreset = "dolly-in",
  mediaTag,
  mediaMetric,
  evidenceTag,
  evidenceHeadline,
  evidenceTheme = "blueprint",
  evidenceContent,
  mediaSplitPct = 47,
  initialFocus = "media",
  switchFrame,
  accent = EDITORIAL.oxidizedBrass,
  lightingMode = "daylight",
  vertical = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 20, stiffness: 170 } });
  const dividerSlide = interpolate(frame, [0, 18], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  const switched = switchFrame !== undefined && frame >= switchFrame;
  const focus: "media" | "evidence" | "both" =
    initialFocus === "both" ? "both" : switched ? (initialFocus === "media" ? "evidence" : "media") : initialFocus;

  const mediaDim = focus === "evidence" ? 0.24 : 0.0;
  const evidenceDim = focus === "media" ? 0.16 : 0.0;

  const isPaper = evidenceTheme === "paper";
  const evBg = isPaper ? EDITORIAL.paperWarm : evidenceTheme === "slate" ? "#162A42" : EDITORIAL.blueprintNavy;
  const evInk = isPaper ? EDITORIAL.paperInk : EDITORIAL.boneWhite;
  const evSubAccent = isPaper
    ? accent === EDITORIAL.oxidizedBrass
      ? EDITORIAL.blueprintNavy
      : accent
    : accent === EDITORIAL.signalCrimson
      ? EDITORIAL.crimsonText
      : accent;
  const gridStroke = isPaper ? "rgba(17, 19, 24, 0.09)" : "rgba(244, 241, 234, 0.10)";

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: evBg, overflow: "hidden" }}>
        {/* TOP 46%: Bright Live Footage Panel */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "46%",
            overflow: "hidden",
          }}
        >
          <CinemaMediaPlate
            imageSrc={mediaImageSrc}
            videoSrc={mediaVideoSrc}
            preset={mediaPreset}
            lightingMode={lightingMode}
            darken={lightingMode === "daylight" ? 0.06 : 0.14}
            lightBeam="none"
            particles={false}
            seed="v82-split-v-media"
          />
          {mediaDim > 0 && (
            <AbsoluteFill style={{ backgroundColor: `rgba(10, 18, 32, ${mediaDim})`, pointerEvents: "none" }} />
          )}
          <div
            style={{
              position: "absolute",
              top: 172,
              left: SAFE_9X16.left,
              right: SAFE_9X16.right,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                display: "inline-block",
                backgroundColor: EDITORIAL.blueprintNavy,
                borderLeft: `4px solid ${accent}`,
                padding: "6px 14px",
                fontFamily: FONTS.mono,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: 2.6,
                color: EDITORIAL.boneWhite,
              }}
            >
              {mediaTag}
            </div>
            {mediaMetric && (
              <div
                style={{
                  marginTop: 8,
                  fontFamily: FONTS.condensed,
                  fontSize: 58,
                  fontWeight: 700,
                  lineHeight: 0.94,
                  color: EDITORIAL.boneWhite,
                  textShadow: "0 8px 26px rgba(0,0,0,0.9)",
                }}
              >
                {mediaMetric}
              </div>
            )}
          </div>
        </div>

        {/* Oxidized Brass Horizontal Seam */}
        <div
          style={{
            position: "absolute",
            top: "46%",
            left: 0,
            width: `${(dividerSlide * 100).toFixed(1)}%`,
            height: 4,
            backgroundColor: accent,
            zIndex: 4,
          }}
        />

        {/* BOTTOM 54%: Crisp Evidence / Blueprint Panel (content sits above y=1260 karaoke subtitles!) */}
        <div
          style={{
            position: "absolute",
            top: "46%",
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: evBg,
            overflow: "hidden",
          }}
        >
          <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <defs>
              <pattern id="split-v-grid" width="56" height="56" patternUnits="userSpaceOnUse">
                <path d="M 56 0 L 0 0 0 56" fill="none" stroke={gridStroke} strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#split-v-grid)" />
          </svg>
          <div
            style={{
              position: "absolute",
              top: 24,
              left: SAFE_9X16.left,
              right: SAFE_9X16.right,
              opacity: enter,
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 2.6, color: evSubAccent }}>
              {evidenceTag}
            </div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: 50, fontWeight: 700, lineHeight: 0.96, color: evInk, marginTop: 4 }}>
              {evidenceHeadline}
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              top: 124,
              left: SAFE_9X16.left,
              right: SAFE_9X16.right,
              height: 410,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {evidenceContent}
          </div>
          {evidenceDim > 0 && (
            <AbsoluteFill style={{ backgroundColor: `rgba(10, 18, 32, ${evidenceDim})`, pointerEvents: "none" }} />
          )}
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: evBg, overflow: "hidden" }}>
      {/* LEFT PANEL: Bright Live Daylight Footage (full 1920x1080 inner canvas clipped to panel -> 0px letterboxing!) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: `${mediaSplitPct}%`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            width: 1920,
            height: 1080,
            transform: "translateX(-50%)",
          }}
        >
          <CinemaMediaPlate
            imageSrc={mediaImageSrc}
            videoSrc={mediaVideoSrc}
            preset={mediaPreset}
            lightingMode={lightingMode}
            darken={lightingMode === "daylight" ? 0.06 : 0.14}
            lightBeam="none"
            particles={false}
            seed="v82-split-h-media"
          />
        </div>
        {mediaDim > 0 && (
          <AbsoluteFill style={{ backgroundColor: `rgba(8, 16, 30, ${mediaDim})`, pointerEvents: "none" }} />
        )}
        <div
          style={{
            position: "absolute",
            top: 64,
            left: 64,
            right: 48,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              display: "inline-block",
              backgroundColor: "rgba(14, 42, 77, 0.92)",
              borderLeft: `4px solid ${accent}`,
              padding: "7px 14px",
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 2.8,
              color: EDITORIAL.boneWhite,
            }}
          >
            {mediaTag}
          </div>
          {mediaMetric && (
            <div
              style={{
                marginTop: 12,
                fontFamily: FONTS.condensed,
                fontSize: 74,
                fontWeight: 700,
                lineHeight: 0.92,
                color: EDITORIAL.boneWhite,
                textTransform: "uppercase",
                textShadow: "0 10px 30px rgba(0,0,0,0.86)",
              }}
            >
              {mediaMetric}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT PANEL: Crisp Blueprint / Warm Drafting Paper Evidence Panel */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: `${mediaSplitPct}%`,
          right: 0,
          backgroundColor: evBg,
          overflow: "hidden",
          transform: `translate3d(${(1 - enter) * 32}px, 0, 0)`,
        }}
      >
        <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <defs>
            <pattern id="split-h-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke={gridStroke} strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#split-h-grid)" />
        </svg>

        <div style={{ position: "absolute", top: 64, left: 56, right: 64, pointerEvents: "none" }}>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 3.0,
              color: evSubAccent,
              textTransform: "uppercase",
            }}
          >
            {evidenceTag}
          </div>
          <div
            style={{
              fontFamily: FONTS.condensed,
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 0.94,
              color: evInk,
              textTransform: "uppercase",
              marginTop: 6,
            }}
          >
            {evidenceHeadline}
          </div>
          <div style={{ width: 96, height: 4, backgroundColor: accent, marginTop: 12 }} />
        </div>

        <div
          style={{
            position: "absolute",
            top: 235,
            left: 44,
            right: 48,
            bottom: 130,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {evidenceContent}
        </div>

        {evidenceDim > 0 && (
          <AbsoluteFill style={{ backgroundColor: `rgba(8, 16, 30, ${evidenceDim})`, pointerEvents: "none" }} />
        )}
      </div>

      {/* Animated Brass Architectural Divider */}
      <div
        style={{
          position: "absolute",
          left: `${mediaSplitPct}%`,
          top: 0,
          width: 4,
          height: `${(dividerSlide * 100).toFixed(1)}%`,
          backgroundColor: accent,
          zIndex: 5,
        }}
      />
    </AbsoluteFill>
  );
};
