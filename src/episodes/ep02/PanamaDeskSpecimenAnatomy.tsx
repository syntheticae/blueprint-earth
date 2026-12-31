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
 * Ep02 Tactile Overhead Engineer's Desk Specimen Dissection.
 * Uses pre-baked static blurred plate (`ep02_desk_blueprint_panama_blur.jpg`) for ZERO live CSS blur,
 * pure GPU `CssPaperJitter`, early `f=10` specimen lift, and crisp single-accent Remocn arrows.
 */
export const PanamaDeskSpecimenAnatomy: React.FC<{
  specimenSrc: string;
  specimenWidthPx?: number;
  specimenPaddingRight?: number;
  callouts?: DeskAnatomyCallout[];
  scribbleRect?: { left: number; top: number; width: number; height: number; delay: number } | null;
  vertical?: boolean;
  seed?: string;
}> = ({
  specimenSrc,
  specimenWidthPx,
  specimenPaddingRight = 0,
  callouts = [],
  scribbleRect = null,
  vertical = false,
  seed = "ep02-specimen",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  const deskScale = interpolate(p, [0, 0.45, 1], [1.14, 1.05, 1.12], CLAMP);
  const deskX = interpolate(p, [0, 1], [36, -28], CLAMP);
  const deskY = interpolate(p, [0, 1], [16, -16], CLAMP);
  const deskDim = interpolate(frame, [10, 38], [0.14, 0.56], CLAMP);
  const blurOpacity = interpolate(frame, [10, 40], [0, 0.92], CLAMP);

  const lift = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 18, stiffness: 115 },
  });
  const specScale = interpolate(p, [0.08, 1], [0.97, 1.06], CLAMP);
  const specRotY = interpolate(p, [0.08, 1], [-7, 5], CLAMP);
  const specRotZ = interpolate(p, [0.08, 1], [-1.4, 0.6], CLAMP);

  return (
    <AbsoluteFill style={{ backgroundColor: "#14100D", overflow: "hidden", perspective: 1400 }}>
      {/* Tactile Overhead Walnut Drafting Workbench + Pre-Baked Blur Plate (ZERO live CSS blur!) */}
      <div
        style={{
          position: "absolute",
          inset: -40,
          transform: `translate(${deskX}px, ${deskY}px) scale(${deskScale})`,
        }}
      >
        <Img
          src={staticFile("media/ep02/ep02_desk_blueprint_panama.jpg")}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <Img
          src={staticFile("media/ep02/ep02_desk_blueprint_panama_blur.jpg")}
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

      {/* Warm dark editorial vignette focusing attention on the raised specimen */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            `linear-gradient(rgba(10, 12, 16, ${deskDim}), rgba(10, 12, 16, ${deskDim}))`,
            "radial-gradient(ellipse at 50% 48%, transparent 38%, rgba(6, 8, 12, 0.80) 100%)",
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
          paddingBottom: vertical ? 95 : 28,
          paddingRight: specimenPaddingRight,
          opacity: lift,
          transform: `translateY(${(1 - lift) * 62}px) scale(${specScale}) rotateY(${specRotY}deg) rotateZ(${specRotZ}deg)`,
        }}
      >
        <CssPaperJitter seed={seed} amp={1.2} rotAmp={0.22} step={5}>
          <Img
            src={staticFile(specimenSrc)}
            style={{
              width: specimenWidthPx ?? (vertical ? 900 : 1240),
              height: "auto",
              filter:
                "contrast(1.08) drop-shadow(0 38px 46px rgba(0, 0, 0, 0.86)) drop-shadow(0 10px 16px rgba(0, 0, 0, 0.65))",
            }}
          />
        </CssPaperJitter>
      </div>

      {/* Crisp Restrained Single-Ink Callout Annotations + Hand-Drawn Remocn InkArrows */}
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

      {!vertical && scribbleRect && (
        <div style={{ position: "absolute", left: scribbleRect.left, top: scribbleRect.top, pointerEvents: "none" }}>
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

/** World B Restrained Archival Field-Interview Quote Panel (Obsidian + Bone White + Single Accent) */
export const EditorialArchivalQuote: React.FC<{
  badge: string;
  quote: string;
  attribution: string;
  accent?: string;
}> = ({ badge, quote, attribution, accent = EDITORIAL.signalCrimson }) => {
  const frame = useCurrentFrame();
  const bars = Array.from({ length: 26 }, (_, idx) => 8 + Math.abs(Math.sin(frame * 0.24 + idx * 0.62)) * 28);

  return (
    <div
      style={{
        backgroundColor: "rgba(9, 13, 20, 0.90)",
        border: `1.5px solid rgba(244, 241, 234, 0.22)`,
        borderLeft: `6px solid ${accent}`,
        padding: "32px 40px",
        maxWidth: 1020,
        boxShadow: "0 28px 64px rgba(0,0,0,0.75)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: 2.5,
            color: EDITORIAL.paperWarm,
            backgroundColor: accent,
            padding: "6px 14px",
          }}
        >
          {badge}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4, height: 38 }}>
          {bars.map((h, i) => (
            <div
              key={i}
              style={{
                width: 4,
                height: h,
                backgroundColor: i % 4 === 0 ? accent : EDITORIAL.boneWhite,
                opacity: 0.85,
              }}
            />
          ))}
        </div>
      </div>
      <div
        style={{
          fontFamily: FONTS.serif,
          fontSize: 34,
          fontWeight: 700,
          fontStyle: "italic",
          color: EDITORIAL.boneWhite,
          lineHeight: 1.42,
          marginBottom: 18,
        }}
      >
        “{quote}”
      </div>
      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 16,
          letterSpacing: 1.8,
          color: EDITORIAL.mutedStone,
        }}
      >
        — {attribution}
      </div>
    </div>
  );
};
