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
import { EDITORIAL, FONTS } from "../../design/tokens";
import { CssPaperJitter } from "../../components/CssPaperJitter";
import { InkArrow } from "../../components/remocn/ink-arrow";
import { ScribbleCircle } from "../../components/remocn/scribble-circle";
import type { DeskAnatomyCallout } from "../../components/TactilePrintEngine";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/**
 * EP03 Lithography Engineer's Walnut Workbench + Photoreal Studio Specimen Cutout.
 * Uses pre-baked static `desk_blueprint_euv_blur.jpg` cross-fade (ZERO live CSS blur!),
 * pure GPU `CssPaperJitter` (ZERO SVG PaperWobble), and early specimen lift (`f=10`).
 */
export const Ep03WorkbenchDissection: React.FC<{
  specimenSrc: string;
  specimenWidthPx?: number;
  callouts?: DeskAnatomyCallout[];
  scribbleRect?: { left: number; top: number; width: number; height: number; delay: number } | null;
  vertical?: boolean;
  seed?: string;
}> = ({
  specimenSrc,
  specimenWidthPx,
  callouts = [],
  scribbleRect = null,
  vertical = false,
  seed = "euv-specimen",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  const deskScale = interpolate(p, [0, 0.45, 1], [1.13, 1.05, 1.11], CLAMP);
  const deskX = interpolate(p, [0, 1], [32, -26], CLAMP);
  const deskY = interpolate(p, [0, 1], [16, -14], CLAMP);
  const deskDim = interpolate(frame, [10, 36], [0.12, 0.56], CLAMP);
  const blurOpacity = interpolate(frame, [10, 40], [0, 0.92], CLAMP);

  // Early specimen lift at f=10 (v5 standard)
  const lift = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 18, stiffness: 120 },
  });
  const specScale = interpolate(p, [0.1, 1], [0.98, 1.07], CLAMP);
  const specRotY = interpolate(p, [0.1, 1], [-7, 6], CLAMP);
  const specRotZ = interpolate(p, [0.1, 1], [-1.4, 0.7], CLAMP);

  return (
    <AbsoluteFill style={{ backgroundColor: "#14100D", overflow: "hidden", perspective: 1400 }}>
      {/* Tactile Overhead EUV Lithography Workbench + Pre-Baked Blur Crossfade */}
      <div
        style={{
          position: "absolute",
          inset: -40,
          transform: `translate(${deskX}px, ${deskY}px) scale(${deskScale})`,
        }}
      >
        <Img
          src={staticFile("media/ep03/desk_blueprint_euv.jpg")}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <Img
          src={staticFile("media/ep03/desk_blueprint_euv_blur.jpg")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: blurOpacity,
          }}
        />
      </div>

      {/* Warm dark editorial vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            `linear-gradient(rgba(10, 12, 16, ${deskDim}), rgba(10, 12, 16, ${deskDim}))`,
            "radial-gradient(ellipse at 50% 48%, transparent 38%, rgba(6, 8, 12, 0.78) 100%)",
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {/* Foreground Photorealistic Studio Specimen Cutout */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: vertical ? 95 : 26,
          opacity: lift,
          transform: `translateY(${(1 - lift) * 60}px) scale(${specScale}) rotateY(${specRotY}deg) rotateZ(${specRotZ}deg)`,
        }}
      >
        <CssPaperJitter seed={seed} amp={1.2} rotAmp={0.22} step={5}>
          <Img
            src={staticFile(specimenSrc)}
            style={{
              width: specimenWidthPx ?? (vertical ? 820 : 1040),
              height: "auto",
              filter:
                "contrast(1.08) drop-shadow(0 38px 46px rgba(0, 0, 0, 0.86)) drop-shadow(0 10px 16px rgba(0, 0, 0, 0.65))",
            }}
          />
        </CssPaperJitter>
      </div>

      {/* Crisp Single-Ink Engineering Callout Annotations + Hand-Drawn InkArrows */}
      {!vertical &&
        callouts.map((c, idx) => {
          const op = interpolate(frame, [c.delay, c.delay + 16], [0, 1], CLAMP);
          return (
            <div
              key={idx}
              style={{
                position: "absolute",
                left: c.x,
                top: c.y,
                opacity: op,
                transform: `translateY(${(1 - op) * 14}px)`,
                pointerEvents: "none",
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: 2,
                  color: EDITORIAL.boneWhite,
                  textShadow: "0 3px 16px rgba(0,0,0,0.95)",
                }}
              >
                {c.label}
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: 1.8,
                  color: EDITORIAL.oxidizedBrass,
                  marginTop: 4,
                  textShadow: "0 2px 12px rgba(0,0,0,0.95)",
                }}
              >
                {c.sub}
              </div>
              <div style={{ position: "absolute", left: 0, top: 14 }}>
                <InkArrow
                  from={c.arrowFrom}
                  to={c.arrowTo}
                  color={EDITORIAL.boneWhite}
                  strokeWidth={5}
                  delay={c.delay + 6}
                  seed={`${seed}-arr-${idx}`}
                />
              </div>
            </div>
          );
        })}

      {/* Focal ScribbleCircle */}
      {!vertical && scribbleRect && (
        <div
          style={{
            position: "absolute",
            left: scribbleRect.left,
            top: scribbleRect.top,
            pointerEvents: "none",
          }}
        >
          <ScribbleCircle
            width={scribbleRect.width}
            height={scribbleRect.height}
            color={EDITORIAL.signalCrimson}
            strokeWidth={8}
            delay={scribbleRect.delay}
            durationSteps={8}
            seed={`${seed}-ring`}
          />
        </div>
      )}
    </AbsoluteFill>
  );
};
