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
  fgWidthPx = 1280,
  fgBottomPx = -20,
  fgLeftPx,
  fgRightPx,
  fgFilter = "contrast(1.08) saturate(0.88)",
  bgDarken = 0.36,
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

  const fgAlignStyle: React.CSSProperties =
    fgLeftPx !== undefined
      ? { left: fgLeftPx }
      : fgRightPx !== undefined
        ? { right: fgRightPx }
        : { left: "50%", marginLeft: -fgWidthPx / 2 };

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* LAYER 1: Atmospheric Moody Background Plate */}
      <div
        style={{
          position: "absolute",
          inset: -24,
          transform: `scale(${bgScale})`,
          transformOrigin: "50% 50%",
          filter: "saturate(0.72) contrast(1.12)",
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
            `linear-gradient(rgba(9, 13, 20, ${bgDarken}), rgba(9, 13, 20, ${bgDarken}))`,
            "radial-gradient(ellipse at 50% 42%, transparent 32%, rgba(5, 8, 14, 0.84) 100%)",
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {/* LAYER 2: GIANT CONDENSED ARCHITECTURAL TYPOGRAPHY (BEHIND FOREGROUND SUBJECT!) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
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
            filter: `${fgFilter} drop-shadow(0 28px 46px rgba(0, 0, 0, 0.86))`,
          }}
        />
      </div>

      {/* Bottom cinema readability gradient for subtitles */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(180deg, rgba(6,9,14,0.48) 0%, transparent 22%, transparent 72%, rgba(6,9,14,0.88) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* LAYER 4: Restrained Single-Accent Top Editorial Lockup */}
      {(topEyebrow || topHeadline) && (
        <div
          style={{
            position: "absolute",
            top: topOffsetPx,
            left: topLeftPx,
            right: topRightPx,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            opacity: headReveal,
            transform: `translateY(${(1 - headReveal) * 16}px)`,
            pointerEvents: "none",
          }}
        >
          {topHeadline && (
            <div
              style={{
                fontFamily: FONTS.condensed,
                fontSize: topHeadlineFontSize,
                fontWeight: 700,
                letterSpacing: 3,
                lineHeight: 0.96,
                color:
                  topAccentColor.toUpperCase() === "#C81E1E" || topAccentColor.toUpperCase() === "#D91E36"
                    ? "#F05252"
                    : topAccentColor,
                textTransform: "uppercase",
                textShadow: "0 6px 26px rgba(0,0,0,0.88)",
              }}
            >
              {topHeadline}
            </div>
          )}
          {topEyebrow && (
            <div
              style={{
                marginTop: 6,
                fontFamily: FONTS.condensed,
                fontSize: topEyebrowFontSize,
                fontWeight: 600,
                letterSpacing: 5,
                color: EDITORIAL.boneWhite,
                textTransform: "uppercase",
                textShadow: "0 4px 18px rgba(0,0,0,0.92)",
              }}
            >
              {topEyebrow}
            </div>
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};
