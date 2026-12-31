import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { GroundedCutout } from "../../components/v6";
import { InkArrow } from "../../components/remocn/ink-arrow";
import type { DeskAnatomyCallout } from "../../components/TactilePrintEngine";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/**
 * EP04 Aerospace Drafting Workbench + Physically Grounded Studio Specimen Cutout.
 * Uses pre-baked static `desk_blueprint_stealth_blur.jpg` (zero runtime CSS blur)
 * and v6 `GroundedCutout` (directional floor contact shadow + environmental light-wrap + CssPaperJitter).
 */
export const StealthWorkbenchDissection: React.FC<{
  specimenSrc: string;
  specimenWidthPx?: number;
  callouts?: DeskAnatomyCallout[];
  vertical?: boolean;
}> = ({
  specimenSrc,
  specimenWidthPx,
  callouts = [],
  vertical = false,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  const deskScale = interpolate(p, [0, 0.5, 1], [1.12, 1.05, 1.10], CLAMP);
  const deskX = interpolate(p, [0, 1], [28, -24], CLAMP);
  const deskY = interpolate(p, [0, 1], [14, -12], CLAMP);
  const deskDim = interpolate(frame, [10, 34], [0.16, 0.54], CLAMP);
  const blurOpacity = interpolate(frame, [10, 38], [0, 0.90], CLAMP);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B111A", overflow: "hidden" }}>
      {/* Tactile Overhead Blueprint Navy Aerospace Workbench + Pre-Baked Blur Crossfade */}
      <div
        style={{
          position: "absolute",
          inset: -38,
          transform: `translate(${deskX}px, ${deskY}px) scale(${deskScale})`,
        }}
      >
        <Img
          src={staticFile("media/ep04/desk_blueprint_stealth.jpg")}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <Img
          src={staticFile("media/ep04/desk_blueprint_stealth_blur.jpg")}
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

      {/* Editorial Blueprint Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            `linear-gradient(rgba(9, 13, 20, ${deskDim}), rgba(9, 13, 20, ${deskDim}))`,
            "radial-gradient(ellipse at 50% 48%, transparent 36%, rgba(6, 9, 14, 0.80) 100%)",
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {/* Physically Grounded Studio Cutout with Directional Contact Shadow + Environmental Light-Wrap */}
      <GroundedCutout
        baseSrc={specimenSrc}
        widthPx={specimenWidthPx ?? (vertical ? 760 : 980)}
        bottomPx={vertical ? 640 : 255}
        enterFrame={8}
        lightWrapTint="rgba(200, 155, 84, 0.24)"
        contactShadowOpacity={0.78}
        shadowOffsetX={16}
        jitter
      />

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
                  curvature={c.arrowTo.x < c.arrowFrom.x ? -0.15 : 0.15}
                  color={EDITORIAL.boneWhite}
                  strokeWidth={4.5}
                  delay={c.delay + 6}
                  seed={`ep04-bench-arr-${idx}`}
                />
              </div>
            </div>
          );
        })}
    </AbsoluteFill>
  );
};
