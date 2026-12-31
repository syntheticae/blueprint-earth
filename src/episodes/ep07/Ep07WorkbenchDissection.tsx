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
 * Ep07 Structural Engineer's Dark Slate & Walnut Blueprint Table Dissection (v7.1 GroundedCutout + Pre-Baked Blur BG).
 * - ZERO runtime CSS blur() (crossfades smoothly to pre-baked `desk_structural_blueprint_blur.jpg`).
 * - Physically grounded via `GroundedCutout` (directional floor contact shadow + environmental light-wrap + GPU CssPaperJitter).
 */
export const Ep07WorkbenchDissection: React.FC<{
  specimenSrc: string;
  specimenWidthPx?: number;
  specimenBottomPx?: number;
  eyebrow: string;
  title: string;
  callouts?: DeskAnatomyCallout[];
  vertical?: boolean;
  lightWrapTint?: string;
}> = ({
  specimenSrc,
  specimenWidthPx,
  specimenBottomPx,
  eyebrow,
  title,
  callouts = [],
  vertical = false,
  lightWrapTint = "rgba(200, 155, 84, 0.24)",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  const deskScale = interpolate(p, [0, 0.5, 1], [1.12, 1.05, 1.1], CLAMP);
  const deskX = interpolate(p, [0, 1], [24, -22], CLAMP);
  const deskY = interpolate(p, [0, 1], [12, -12], CLAMP);
  const blurOpacity = interpolate(frame, [8, 34], [0, 0.92], CLAMP);
  const deskDim = interpolate(frame, [8, 32], [0.16, 0.54], CLAMP);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B1018", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: -38,
          transform: `translate3d(${deskX}px, ${deskY}px, 0) scale(${deskScale})`,
        }}
      >
        <Img
          src={staticFile("media/ep07/desk_structural_blueprint.jpg")}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <Img
          src={staticFile("media/ep07/desk_structural_blueprint_blur.jpg")}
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

      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            `linear-gradient(rgba(9, 13, 20, ${deskDim}), rgba(9, 13, 20, ${deskDim}))`,
            "radial-gradient(ellipse at 50% 48%, transparent 38%, rgba(5, 8, 14, 0.82) 100%)",
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {!vertical && (
        <div style={{ position: "absolute", top: 68, left: 84, pointerEvents: "none" }}>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 3.5,
              color: EDITORIAL.oxidizedBrass,
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              fontFamily: FONTS.condensed,
              fontSize: 64,
              fontWeight: 700,
              color: EDITORIAL.boneWhite,
              textTransform: "uppercase",
              lineHeight: 0.95,
              marginTop: 4,
              textShadow: "0 8px 28px rgba(0,0,0,0.92)",
            }}
          >
            {title}
          </div>
        </div>
      )}

      <GroundedCutout
        baseSrc={specimenSrc}
        widthPx={specimenWidthPx ?? (vertical ? 700 : 780)}
        bottomPx={specimenBottomPx ?? (vertical ? 540 : 155)}
        enterFrame={6}
        lightWrapTint={lightWrapTint}
        contactShadowOpacity={0.78}
        jitter={true}
      />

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
                  strokeWidth={4.5}
                  delay={c.delay + 6}
                  seed={`ep07-bench-arr-${idx}`}
                />
              </div>
            </div>
          );
        })}
    </AbsoluteFill>
  );
};
