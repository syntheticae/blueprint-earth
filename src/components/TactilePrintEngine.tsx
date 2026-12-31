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
import { CssPaperJitter } from "./CssPaperJitter";
import { InkArrow } from "./remocn/ink-arrow";
import { ScribbleCircle } from "./remocn/scribble-circle";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/**
 * Live organic multiply-blended marker highlighter sweep across printed text.
 * Elevates Pinterest Ref 1 with tactile paper ink absorption.
 */
export const PrintHighlighterSpan: React.FC<{
  children: React.ReactNode;
  startFrame: number;
  durationFrames?: number;
  color?: string;
}> = ({
  children,
  startFrame,
  durationFrames = 22,
  color = EDITORIAL.markerAmber,
}) => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 100], {
    ...CLAMP,
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <span style={{ position: "relative", display: "inline-block", padding: "0 6px" }}>
      <span
        style={{
          position: "absolute",
          left: -2,
          right: -2,
          top: "10%",
          bottom: "4%",
          backgroundColor: color,
          clipPath: `inset(0 ${100 - sweep}% 0 0)`,
          transform: "skewX(-6deg) rotate(-0.4deg)",
          mixBlendMode: "multiply",
          borderRadius: 3,
          pointerEvents: "none",
        }}
      />
      <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
    </span>
  );
};

/**
 * World A — Macro 50mm Tilt-Shift Archival Broadsheet Spread (Elevating Pinterest Ref 1).
 * Real warm paper texture + 3D tilted camera glide + optical top/bottom tilt-shift DOF blur
 * + live highlighter sweep + optional monochrome cutout/stamp reveal.
 */
export const TiltShiftNewspaperSpread: React.FC<{
  masthead: string;
  issueCode: string;
  headline: string;
  leadBefore: string;
  leadHighlight: string;
  leadAfter: string;
  highlightStartFrame?: number;
  stampText?: string;
  stampFrame?: number;
  photoSrc?: string;
  figureCaption?: string;
  fillerTop?: string;
  fillerBottom?: string;
  cutoutSrc?: string;
  vertical?: boolean;
}> = ({
  masthead,
  issueCode,
  headline,
  leadBefore,
  leadHighlight,
  leadAfter,
  highlightStartFrame = 36,
  stampText,
  stampFrame = 135,
  photoSrc,
  figureCaption = "FIG 1.1 // ORBITAL TELECOM RELAY ARCHIVE",
  fillerTop = "Global communications infrastructure underwent a silent physical shift over three decades while consumer imagination remained fixed on low-Earth orbital relays.",
  fillerBottom = "Submarine fiber-optic systems carry sovereign settlements, cloud replication, and real-time telemetry across abyssal ocean basins at near-freezing temperatures.",
  cutoutSrc,
  vertical = false,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  // Smooth restrained 3D macro camera glide — strictly keeps broadsheet headlines inside safe frame margins
  const camScale = interpolate(p, [0, 0.65, 1], vertical ? [1.0, 1.03, 1.05] : [1.0, 1.04, 1.07], CLAMP);
  const camX = interpolate(p, [0, 1], vertical ? [8, -8] : [16, -16], CLAMP);
  const camY = interpolate(p, [0, 1], vertical ? [14, -14] : [14, -12], CLAMP);
  const rotZ = interpolate(p, [0, 1], [-1.2, 0.4], CLAMP);
  const rotX = interpolate(p, [0, 1], [8, 4], CLAMP);

  const stampPop = stampText
    ? spring({
        frame: Math.max(0, frame - stampFrame),
        fps,
        config: { damping: 14, stiffness: 220 },
      })
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#E5DEC9", overflow: "hidden", perspective: 1500 }}>
      {/* Tilted 3D Physical Print Sheet */}
      <div
        style={{
          position: "absolute",
          inset: -110,
          transform: `translate(${camX}px, ${camY}px) scale(${camScale}) rotateX(${rotX}deg) rotateZ(${rotZ}deg)`,
          transformOrigin: "50% 48%",
        }}
      >
        <Img
          src={staticFile("media/ep01_v3/paper_texture_warm.jpg")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "contrast(1.04)",
          }}
        />

        {/* Print Broadsheet Content (+30px right Reels icon rail clearance on vertical) */}
        <div
          style={{
            position: "absolute",
            inset: vertical ? "315px 245px 460px 180px" : "210px 275px 200px 275px",
            display: "flex",
            flexDirection: "column",
            color: EDITORIAL.paperInk,
          }}
        >
          {/* Newspaper Masthead Rule */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              borderTop: `4px solid ${EDITORIAL.paperInk}`,
              borderBottom: `1.5px solid ${EDITORIAL.paperInk}`,
              padding: "10px 0",
              marginBottom: vertical ? 24 : 26,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: vertical ? 15 : 16,
                fontWeight: 700,
                letterSpacing: 3,
              }}
            >
              {masthead}
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: vertical ? 14 : 15,
                color: EDITORIAL.paperMuted,
                letterSpacing: 2,
              }}
            >
              {issueCode}
            </span>
          </div>

          {/* Serif Broadsheet Headline */}
          <div
            style={{
              fontFamily: FONTS.serif,
              fontSize: vertical ? 64 : 84,
              fontWeight: 900,
              lineHeight: 0.98,
              letterSpacing: -1.5,
              color: EDITORIAL.paperInk,
              marginBottom: vertical ? 26 : 30,
              borderBottom: `2px solid ${EDITORIAL.signalCrimson}`,
              paddingBottom: 18,
            }}
          >
            {headline}
          </div>

          {/* Multi-column Broadsheet Body + Halftone Evidence Photo */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: vertical ? "1fr" : "1.28fr 0.92fr",
              gap: vertical ? 28 : 48,
              alignItems: "start",
            }}
          >
            <div>
              {/* Blurred background lead-in column filler for authentic broadsheet density */}
              <div
                style={{
                  fontFamily: FONTS.serif,
                  fontSize: vertical ? 20 : 19,
                  lineHeight: 1.55,
                  color: "rgba(17, 19, 24, 0.36)",
                  marginBottom: 18,
                }}
              >
                {fillerTop}
              </div>

              {/* Hero Focal Paragraph with Live Organic Highlighter Sweep */}
              <div
                style={{
                  fontFamily: FONTS.serif,
                  fontSize: vertical ? 35 : 37,
                  fontWeight: 700,
                  lineHeight: 1.38,
                  color: EDITORIAL.paperInk,
                  marginBottom: 22,
                }}
              >
                {leadBefore}{" "}
                <PrintHighlighterSpan startFrame={highlightStartFrame} durationFrames={26}>
                  {leadHighlight}
                </PrintHighlighterSpan>{" "}
                {leadAfter}
              </div>

              <div
                style={{
                  fontFamily: FONTS.serif,
                  fontSize: vertical ? 19 : 18,
                  lineHeight: 1.55,
                  color: "rgba(17, 19, 24, 0.36)",
                }}
              >
                {fillerBottom}
              </div>
            </div>

            {/* Embedded Halftone Editorial Photo Box + Optional Floating Cutout */}
            <div style={{ position: "relative" }}>
              {photoSrc && (
                <div
                  style={{
                    border: `2px solid ${EDITORIAL.paperInk}`,
                    padding: 8,
                    backgroundColor: "rgba(255,255,255,0.45)",
                  }}
                >
                  <Img
                    src={staticFile(photoSrc)}
                    style={{
                      width: "100%",
                      height: vertical ? 320 : 340,
                      objectFit: "cover",
                      filter: "grayscale(100%) contrast(1.28) brightness(0.95)",
                    }}
                  />
                  {(!vertical || !stampText) && (
                    <div
                      style={{
                        marginTop: 8,
                        fontFamily: FONTS.mono,
                        fontSize: 13,
                        color: EDITORIAL.paperMuted,
                        letterSpacing: 1.2,
                      }}
                    >
                      {figureCaption}
                    </div>
                  )}
                </div>
              )}

              {cutoutSrc && (
                <div
                  style={{
                    position: "absolute",
                    right: vertical ? 18 : -45,
                    top: vertical ? -28 : -55,
                    width: vertical ? 360 : 480,
                    pointerEvents: "none",
                  }}
                >
                  <CssPaperJitter seed="sat-wobble" amp={2.0} rotAmp={0.6} step={4}>
                    <Img
                      src={staticFile(cutoutSrc)}
                      style={{
                        width: "100%",
                        height: "auto",
                        filter:
                          "grayscale(88%) contrast(1.18) drop-shadow(0 22px 26px rgba(17,19,24,0.42))",
                      }}
                    />
                  </CssPaperJitter>
                </div>
              )}

              {/* Crisp Crimson Ink Rejection Stamp + Remocn ScribbleCircle */}
              {stampText && frame >= stampFrame - 6 && (
                <div
                  style={{
                    position: "absolute",
                    left: vertical ? 0 : -24,
                    bottom: vertical ? -24 : -34,
                    transform: `rotate(-5deg) scale(${interpolate(stampPop, [0, 1], [1.45, 1], CLAMP)})`,
                    opacity: stampPop,
                    backgroundColor: EDITORIAL.signalCrimson,
                    color: EDITORIAL.paperWarm,
                    fontFamily: FONTS.condensed,
                    fontSize: vertical ? 44 : 48,
                    fontWeight: 700,
                    letterSpacing: 2.5,
                    padding: "10px 26px",
                    boxShadow: "0 12px 28px rgba(17,19,24,0.34)",
                  }}
                >
                  {stampText}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* v4 Zero-Live-Blur Optical Edge Falloff (GPU-only gradients replacing expensive CSS backdropFilter) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            "linear-gradient(180deg, rgba(229, 222, 201, 0.56) 0%, transparent 14%, transparent 78%, rgba(229, 222, 201, 0.42) 100%)",
            "radial-gradient(ellipse at 50% 48%, transparent 56%, rgba(17, 15, 12, 0.34) 100%)",
            vertical
              ? "linear-gradient(180deg, transparent 58%, rgba(10, 12, 16, 0.84) 100%)"
              : "linear-gradient(180deg, transparent 74%, rgba(10, 12, 16, 0.72) 100%)",
          ].join(", "),
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Tactile Archival Polaroid / Print Evidence Card with masking tape, cast shadow & PaperWobble.
 * Elevates Pinterest Ref 2 (Akio Morita / Masaru Ibuka Polaroid drops!).
 */
export const ArchivalPolaroidCard: React.FC<{
  imageSrc: string;
  caption: string;
  tag?: string;
  enterFrame: number;
  rotateDeg?: number;
  width?: number;
  height?: number;
  monochrome?: boolean;
  seed?: string;
  style?: React.CSSProperties;
}> = ({
  imageSrc,
  caption,
  tag,
  enterFrame,
  rotateDeg = -3,
  width = 430,
  height = 310,
  monochrome = true,
  seed = "polaroid",
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - enterFrame;
  if (local < 0) return null;

  const drop = spring({
    frame: local,
    fps,
    config: { damping: 15, stiffness: 150, mass: 0.9 },
  });
  const yOff = interpolate(drop, [0, 1], [-120, 0], CLAMP);
  const scale = interpolate(drop, [0, 1], [1.14, 1], CLAMP);

  return (
    <div
      style={{
        position: "absolute",
        opacity: drop,
        transform: `translateY(${yOff}px) scale(${scale}) rotate(${rotateDeg}deg)`,
        ...style,
      }}
    >
      <CssPaperJitter seed={seed} amp={1.6} rotAmp={0.45} step={4}>
        <div
          style={{
            position: "relative",
            width,
            backgroundColor: EDITORIAL.paperWarm,
            padding: "16px 16px 22px 16px",
            boxShadow: "0 28px 55px rgba(0, 0, 0, 0.62), 0 6px 16px rgba(0, 0, 0, 0.45)",
            border: "1px solid rgba(17,19,24,0.16)",
          }}
        >
          {/* Semi-translucent cream masking tape strip across top center */}
          <div
            style={{
              position: "absolute",
              top: -14,
              left: "50%",
              marginLeft: -54,
              width: 108,
              height: 28,
              backgroundColor: "rgba(232, 222, 196, 0.84)",
              borderLeft: "1px dashed rgba(17,19,24,0.18)",
              borderRight: "1px dashed rgba(17,19,24,0.18)",
              transform: "rotate(-2deg)",
              boxShadow: "0 2px 6px rgba(0,0,0,0.18)",
            }}
          />

          <Img
            src={staticFile(imageSrc)}
            style={{
              width: "100%",
              height,
              objectFit: "cover",
              display: "block",
              filter: monochrome ? "grayscale(92%) contrast(1.22)" : "contrast(1.08) saturate(0.82)",
            }}
          />

          <div
            style={{
              marginTop: 14,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: 1.4,
                color: EDITORIAL.paperInk,
              }}
            >
              {caption}
            </span>
            {tag && (
              <span
                style={{
                  backgroundColor: EDITORIAL.signalCrimson,
                  color: EDITORIAL.paperWarm,
                  fontFamily: FONTS.mono,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  padding: "4px 10px",
                }}
              >
                {tag}
              </span>
            )}
          </div>
        </div>
      </CssPaperJitter>
    </div>
  );
};

/**
 * REPLACES PLASTIC THREE.JS CYLINDERS!
 * Tactile Overhead Engineer's Desk Blueprint + Floating Photoreal Layered Cable Cutout Specimen.
 * Continuous camera glide across desk_blueprint_cable.jpg -> macro specimen rises forward with
 * real studio shadow, 2.5D parallax, and crisp minimal single-accent engineering callouts.
 */
export type DeskAnatomyCallout = {
  label: string;
  sub: string;
  x: number;
  y: number;
  arrowFrom: { x: number; y: number };
  arrowTo: { x: number; y: number };
  delay: number;
};

const DEFAULT_CABLE_CALLOUTS: DeskAnatomyCallout[] = [
  {
    label: "HELICAL STEEL ARMOR",
    sub: "HIGH-TENSILE GALVANIZED",
    x: 590,
    y: 250,
    arrowFrom: { x: 80, y: 50 },
    arrowTo: { x: 115, y: 175 },
    delay: 24,
  },
  {
    label: "15,000V COPPER CORE",
    sub: "POWER + 800 ATM VAULT",
    x: 1125,
    y: 715,
    arrowFrom: { x: 85, y: 0 },
    arrowTo: { x: 100, y: -125 },
    delay: 46,
  },
  {
    label: "SILICA GLASS FIBERS",
    sub: "HAIR-THIN · 250+ TBPS",
    x: 1365,
    y: 250,
    arrowFrom: { x: 95, y: 50 },
    arrowTo: { x: 155, y: 180 },
    delay: 68,
  },
];

export const TapedDeskCableAnatomy: React.FC<{
  vertical?: boolean;
  specimenSrc?: string;
  specimenWidthPx?: number;
  customCallouts?: DeskAnatomyCallout[];
  scribbleRect?: { left: number; top: number; width: number; height: number; delay: number } | null;
}> = ({
  vertical = false,
  specimenSrc = "media/ep01_v3/cable_specimen_cutout.png",
  specimenWidthPx,
  customCallouts,
  scribbleRect = { left: 1380, top: 430, width: 240, height: 175, delay: 80 },
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  // Oversized desk camera gently glides & settles before photoreal specimen lifts into macro focus
  const deskScale = interpolate(p, [0, 0.45, 1], [1.14, 1.05, 1.12], CLAMP);
  const deskX = interpolate(p, [0, 1], [38, -28], CLAMP);
  const deskY = interpolate(p, [0, 1], [18, -16], CLAMP);
  const deskDim = interpolate(frame, [10, 38], [0.12, 0.56], CLAMP);
  // v4 Zero-Live-Blur: cross-fade opacity to pre-baked static blurred desk plate!
  const blurOpacity = interpolate(frame, [10, 42], [0, 0.92], CLAMP);

  // Photoreal specimen cutout lifts early (f=10) into foreground 2.5D depth
  const lift = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 18, stiffness: 115 },
  });
  const specScale = interpolate(p, [0.1, 1], [0.98, 1.07], CLAMP);
  const specRotY = interpolate(p, [0.1, 1], [-8, 6], CLAMP);
  const specRotZ = interpolate(p, [0.1, 1], [-1.6, 0.6], CLAMP);

  const callouts = customCallouts ?? DEFAULT_CABLE_CALLOUTS;

  return (
    <AbsoluteFill style={{ backgroundColor: "#14100D", overflow: "hidden", perspective: 1400 }}>
      {/* Tactile Overhead Walnut Workbench + Pre-Baked Blur Crossfade (ZERO live CSS blur!) */}
      <div
        style={{
          position: "absolute",
          inset: -40,
          transform: `translate(${deskX}px, ${deskY}px) scale(${deskScale})`,
        }}
      >
        <Img
          src={staticFile("media/ep01_v3/desk_blueprint_cable.jpg")}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <Img
          src={staticFile("media/ep01_v3/desk_blueprint_cable_blur.jpg")}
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

      {/* Warm dark editorial vignette focusing attention on the raised real specimen */}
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

      {/* Foreground Real Photorealistic Studio Specimen Cutout */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: vertical ? 80 : 30,
          opacity: lift,
          transform: `translateY(${(1 - lift) * 65}px) scale(${specScale}) rotateY(${specRotY}deg) rotateZ(${specRotZ}deg)`,
        }}
      >
        <CssPaperJitter seed="cable-specimen" amp={1.2} rotAmp={0.22} step={5}>
          <Img
            src={staticFile(specimenSrc)}
            style={{
              width: specimenWidthPx ?? (vertical ? 960 : 1380),
              height: "auto",
              filter:
                "contrast(1.08) drop-shadow(0 38px 46px rgba(0, 0, 0, 0.85)) drop-shadow(0 10px 16px rgba(0, 0, 0, 0.65))",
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
                  seed={`anatomy-arr-${idx}`}
                />
              </div>
            </div>
          );
        })}

      {/* Subtle Remocn ScribbleCircle highlighting focal specimen zone */}
      {!vertical && scribbleRect && (
        <div style={{ position: "absolute", left: scribbleRect.left, top: scribbleRect.top, pointerEvents: "none" }}>
          <ScribbleCircle
            width={scribbleRect.width}
            height={scribbleRect.height}
            color={EDITORIAL.signalCrimson}
            strokeWidth={8}
            delay={scribbleRect.delay}
            durationSteps={8}
            seed="fiber-tip-ring"
          />
        </div>
      )}
    </AbsoluteFill>
  );
};
