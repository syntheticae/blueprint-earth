import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EDITORIAL, FONTS } from "../design/tokens";
import type { LightingMode } from "./CinemaCameraRig";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/**
 * 3-Plane Depth-Layered Cinema Composition ("Text Behind Subject" — elevating Alexander 1917 & WORSE!).
 *
 * Layer 1 (Back, 1.0x speed):  Desaturated atmospheric environment plate
 * Layer 2 (Mid,  1.12x speed): Giant condensed architectural numerals/title partially occluded
 * Layer 3 (Front, 1.24x speed): Razor-sharp transparent PNG hero subject cutout with cast depth shadow
 * Layer 4 (Top):               Restrained minimal single-accent editorial subtitle/eyebrow
 */
export const DepthLayeredHero: React.FC<{
  bgImageSrc: string;
  fgCutoutSrc: string;
  giantBackText: string;
  giantBackColor?: string;
  giantBackOpacity?: number;
  giantFontSize?: number;
  giantTopPx?: number;
  topEyebrow?: string;
  topHeadline?: string;
  topAccentColor?: string;
  topOffsetPx?: number;
  topLeftPx?: number;
  topRightPx?: number;
  topHeadlineFontSize?: number;
  topEyebrowFontSize?: number;
  /** v8.2 vertical safe-zone axis symmetry: centers top lockup, giant text, and cutout cleanly on one shared axis inside SAFE_9X16 */
  vertical?: boolean;
  /** v8.2 daylight-balanced background lighting */
  lightingMode?: LightingMode;
  fgWidthPx?: number;
  fgBottomPx?: number;
  fgLeftPx?: number;
  fgRightPx?: number;
  fgFilter?: string;
  bgDarken?: number;
  cameraDirection?: "push-in" | "pull-out";
  staticFrame?: boolean;
}> = ({
  bgImageSrc,
  fgCutoutSrc,
  giantBackText,
  giantBackColor = EDITORIAL.boneWhite,
  giantBackOpacity = 0.86,
  giantFontSize = 360,
  giantTopPx = 115,
  topEyebrow,
  topHeadline,
  topAccentColor = EDITORIAL.signalCrimson,
  topOffsetPx = 46,
  topLeftPx = 0,
  topRightPx = 0,
  topHeadlineFontSize = 72,
  topEyebrowFontSize = 32,
  vertical = false,
  lightingMode = "moody",
  fgWidthPx = 1280,
  fgBottomPx = -20,
  fgLeftPx,
  fgRightPx,
  fgFilter = "contrast(1.06) saturate(0.95)",
  bgDarken,
  cameraDirection = "push-in",
  staticFrame = false,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  const p = staticFrame
    ? 0.5
    : interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
        ...CLAMP,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });

  const bgScale =
    cameraDirection === "push-in"
      ? interpolate(p, [0, 1], [1.04, 1.13], CLAMP)
      : interpolate(p, [0, 1], [1.14, 1.04], CLAMP);
  const textScale =
    cameraDirection === "push-in"
      ? interpolate(p, [0, 1], [0.98, 1.09], CLAMP)
      : interpolate(p, [0, 1], [1.1, 0.99], CLAMP);
  const fgScale =
    cameraDirection === "push-in"
      ? interpolate(p, [0, 1], [1.0, 1.14], CLAMP)
      : interpolate(p, [0, 1], [1.15, 1.02], CLAMP);

  const textReveal = staticFrame
    ? 1
    : spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 22, stiffness: 120 } });
  const headReveal = staticFrame
    ? 1
    : spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 20, stiffness: 130 } });

  // Shared vertical axis inside SAFE_9X16 (68..905 => center = 486.5) when vertical=true
  const effTopOffset = vertical && topOffsetPx === 46 ? 182 : topOffsetPx;
  const effTopLeft = vertical && topLeftPx === 0 ? 68 : topLeftPx;
  const effTopRight = vertical && topRightPx === 0 ? 175 : topRightPx;
  const vAxisCenterPx = Math.round((68 + (1080 - 175)) / 2); // 487px

  const fgAlignStyle: React.CSSProperties =
    fgLeftPx !== undefined
      ? { left: fgLeftPx }
      : fgRightPx !== undefined
        ? { right: fgRightPx }
        : vertical
          ? { left: vAxisCenterPx - fgWidthPx / 2 }
          : { left: "50%", marginLeft: -fgWidthPx / 2 };

  const effBgDarken = bgDarken ?? (lightingMode === "daylight" ? 0.10 : lightingMode === "balanced" ? 0.20 : 0.36);
  const vignetteAlpha = lightingMode === "daylight" ? 0.24 : lightingMode === "balanced" ? 0.42 : 0.84;
  const topScrimAlpha = lightingMode === "daylight" ? 0.18 : lightingMode === "balanced" ? 0.28 : 0.48;
  const botScrimAlpha = lightingMode === "daylight" ? 0.56 : lightingMode === "balanced" ? 0.72 : 0.88;
  const plateFilter = lightingMode === "daylight" ? "saturate(0.96) contrast(1.04)" : lightingMode === "balanced" ? "saturate(0.88) contrast(1.07)" : "saturate(0.72) contrast(1.12)";

  return (
    <AbsoluteFill style={{ backgroundColor: lightingMode === "daylight" ? "#1C324B" : EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* LAYER 1: Atmospheric Background Plate */}
      <div
        style={{
          position: "absolute",
          inset: -24,
          transform: `scale(${bgScale})`,
          transformOrigin: "50% 50%",
          filter: plateFilter,
        }}
      >
        <Img
          src={staticFile(bgImageSrc)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* Atmospheric Depth Haze separating BG from giant typography */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            `linear-gradient(rgba(9, 15, 26, ${effBgDarken}), rgba(9, 15, 26, ${effBgDarken}))`,
            `radial-gradient(ellipse at 50% 42%, transparent 38%, rgba(5, 10, 20, ${vignetteAlpha}) 100%)`,
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {/* LAYER 2: GIANT CONDENSED ARCHITECTURAL TYPOGRAPHY (BEHIND FOREGROUND SUBJECT!) */}
      <div
        style={{
          position: "absolute",
          left: vertical ? effTopLeft : 0,
          right: vertical ? effTopRight : 0,
          top: giantTopPx,
          display: "flex",
          justifyContent: "center",
          opacity: textReveal * giantBackOpacity,
          transform: `translateY(${(1 - textReveal) * 32}px) scale(${textScale})`,
          transformOrigin: "50% 50%",
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            fontFamily: FONTS.condensed,
            fontSize: giantFontSize,
            fontWeight: 700,
            lineHeight: 0.88,
            letterSpacing: -4,
            color: giantBackColor,
            textTransform: "uppercase",
            fontVariantNumeric: "tabular-nums",
            textShadow: "0 20px 60px rgba(0,0,0,0.65)",
            whiteSpace: "nowrap",
          }}
        >
          {giantBackText}
        </span>
      </div>

      {/* LAYER 3: RAZOR-SHARP FOREGROUND PHOTOREAL CUTOUT (OCCLUDES THE GIANT TEXT!) */}
      <div
        style={{
          position: "absolute",
          bottom: fgBottomPx,
          width: fgWidthPx,
          ...fgAlignStyle,
          transform: `scale(${fgScale})`,
          transformOrigin: "50% 80%",
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile(fgCutoutSrc)}
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            filter: `${fgFilter} drop-shadow(0 28px 46px rgba(0, 0, 0, 0.72))`,
          }}
        />
      </div>

      {/* Bottom cinema readability gradient for subtitles */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            `linear-gradient(180deg, rgba(6,11,20,${topScrimAlpha}) 0%, transparent 22%, transparent 74%, rgba(6,11,20,${botScrimAlpha}) 100%)`,
          pointerEvents: "none",
        }}
      />

      {/* LAYER 4: Restrained Single-Accent Top Editorial Lockup */}
      {(topEyebrow || topHeadline) && (
        <div
          style={{
            position: "absolute",
            top: effTopOffset,
            left: effTopLeft,
            right: effTopRight,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            opacity: headReveal,
            transform: `translateY(${(1 - headReveal) * 16}px)`,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              flexDirection: "column",
              alignItems: "center",
              backgroundColor: lightingMode === "moody" ? "transparent" : "rgba(14, 42, 77, 0.90)",
              borderTop: lightingMode === "moody" ? "none" : `3.5px solid ${topAccentColor}`,
              padding: lightingMode === "moody" ? 0 : "10px 26px",
              boxShadow: lightingMode === "moody" ? "none" : "0 12px 32px rgba(6, 12, 24, 0.45)",
            }}
          >
            {topHeadline && (
              <div
                style={{
                  fontFamily: FONTS.condensed,
                  fontSize: topHeadlineFontSize,
                  fontWeight: 700,
                  letterSpacing: 2.8,
                  lineHeight: 0.96,
                  color:
                    lightingMode !== "moody"
                      ? EDITORIAL.boneWhite
                      : topAccentColor.toUpperCase() === "#C81E1E" || topAccentColor.toUpperCase() === "#D91E36"
                        ? "#F05252"
                        : topAccentColor,
                  textTransform: "uppercase",
                  textShadow: "0 4px 18px rgba(0,0,0,0.85)",
                }}
              >
                {topHeadline}
              </div>
            )}
            {topEyebrow && (
              <div
                style={{
                  marginTop: 5,
                  fontFamily: FONTS.mono,
                  fontSize: lightingMode === "moody" ? topEyebrowFontSize : Math.min(20, Math.max(15, Math.round(topEyebrowFontSize * 0.65))),
                  fontWeight: 700,
                  letterSpacing: 3.4,
                  color: lightingMode === "moody" ? EDITORIAL.boneWhite : EDITORIAL.oxidizedBrass,
                  textTransform: "uppercase",
                  textShadow: "0 3px 12px rgba(0,0,0,0.88)",
                }}
              >
                {topEyebrow}
              </div>
            )}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
