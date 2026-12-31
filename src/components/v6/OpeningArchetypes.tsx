/**
 * Blueprint Earth v6 — 5 Rotating Non-Cream Signature Cold-Open Archetypes
 *
 * Strictly bans repetitive beige/cream TiltShiftNewspaperSpread openings on Frame 0 teasers
 * and the first 25s of 16:9 episodes. Tracked in `data/episode_registry.json` so consecutive
 * episodes NEVER repeat an opening archetype.
 */

import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { CinemaMediaPlate, type LightingMode } from "../CinemaCameraRig";
import { formatBlueprintCaps } from "../v10/siText";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export const OPENING_ARCHETYPES = [
  "LiveFootageKineticSlam",
  "MacroPortalZoom",
  "TelemetryCountdownHook",
  "SplitCompareReveal",
  "BlueprintUnfoldStage",
] as const;

export type OpeningArchetypeName = (typeof OPENING_ARCHETYPES)[number];

/** Archetype 1 (v7.3 Elevated): Moving HD/4K B-roll + punchy kinetic words slamming in on bass hit with architectural hairline rule & bottom-safe readability gradient. */
export const LiveFootageKineticSlam: React.FC<{
  videoSrc?: string;
  imageSrc: string;
  eyebrow: string;
  lines: string[];
  subline?: string;
  accent?: string;
  vertical?: boolean;
  lightingMode?: LightingMode;
  startFromSec?: number;
}> = ({
  videoSrc,
  imageSrc,
  eyebrow,
  lines,
  subline,
  accent = EDITORIAL.oxidizedBrass,
  vertical = false,
  lightingMode,
  startFromSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ruleGrow = interpolate(frame, [0, 20], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const isDaylight = lightingMode === "daylight";

  return (
    <AbsoluteFill style={{ backgroundColor: isDaylight ? "#163456" : EDITORIAL.obsidian, overflow: "hidden" }}>
      <CinemaMediaPlate
        imageSrc={imageSrc}
        videoSrc={videoSrc}
        preset="tension-push"
        lightingMode={lightingMode}
        darken={isDaylight ? 0.1 : 0.32}
        lightBeam="none"
        particles={false}
        startFromSec={startFromSec}
      />
      {/* Directional contrast gradient guarantees high Frame-0 luma spread and razor-sharp text legibility without washing out 4K footage */}
      <AbsoluteFill
        style={{
          background: isDaylight
            ? vertical
              ? "linear-gradient(180deg, rgba(14,34,62,0.52) 0%, rgba(14,34,62,0.06) 44%, rgba(14,34,62,0.44) 100%)"
              : "linear-gradient(90deg, rgba(14,34,62,0.58) 0%, rgba(14,34,62,0.16) 52%, rgba(14,34,62,0.04) 100%)"
            : vertical
              ? "linear-gradient(180deg, rgba(9,13,20,0.68) 0%, rgba(9,13,20,0.18) 46%, rgba(9,13,20,0.74) 100%)"
              : "linear-gradient(90deg, rgba(9,13,20,0.74) 0%, rgba(9,13,20,0.22) 58%, rgba(9,13,20,0.34) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: vertical ? SAFE_9X16.left : 96,
          right: vertical ? SAFE_9X16.right : 120,
          top: vertical ? 200 : 184,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: "rgba(14, 42, 77, 0.90)",
            borderLeft: `4px solid ${accent}`,
            padding: "6px 14px",
            fontFamily: FONTS.mono,
            fontSize: vertical ? 17 : 15,
            fontWeight: 700,
            letterSpacing: 3.6,
            color: EDITORIAL.boneWhite,
            marginBottom: 14,
          }}
        >
          {formatBlueprintCaps(eyebrow)}
        </div>
        <div
          style={{
            width: `${Math.round(ruleGrow * (vertical ? 240 : 340))}px`,
            height: 2,
            backgroundColor: accent,
            marginBottom: 14,
            opacity: 0.9,
          }}
        />
        {lines.map((line, idx) => {
          const hit = spring({ frame: Math.max(0, frame - idx * 6), fps, config: { damping: 16, stiffness: 220 } });
          return (
            <div
              key={idx}
              style={{
                fontFamily: FONTS.condensed,
                fontSize: vertical ? 90 : 114,
                fontWeight: 700,
                lineHeight: 0.92,
                color: EDITORIAL.boneWhite,
                opacity: Math.max(idx === 0 ? 0.92 : 0, hit),
                transform: `translate3d(0, ${(1 - hit) * 30}px, 0) scale(${0.95 + hit * 0.05})`,
                textShadow: "0 10px 34px rgba(0, 0, 0, 0.92)",
              }}
            >
              {formatBlueprintCaps(line)}
            </div>
          );
        })}
        {subline && (
          <div
            style={{
              display: "inline-block",
              marginTop: 16,
              padding: "6px 14px",
              backgroundColor: "rgba(9, 13, 20, 0.78)",
              borderLeft: `3px solid ${accent}`,
              fontFamily: FONTS.mono,
              fontSize: vertical ? 17 : 18,
              fontWeight: 700,
              letterSpacing: 1.8,
              color: accent,
            }}
          >
            {subline}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/** Archetype 2 (v7.4 Elevated): Tight macro detail pulling back through an optical aperture iris ring with calibration ticks, directional legibility gradient, and high Frame-0 spread. */
export const MacroPortalZoom: React.FC<{
  videoSrc?: string;
  imageSrc: string;
  metricBadge: string;
  headline: string;
  subline?: string;
  accent?: string;
  vertical?: boolean;
  startFromSec?: number;
}> = ({
  videoSrc,
  imageSrc,
  metricBadge,
  headline,
  subline,
  accent = EDITORIAL.oxidizedBrass,
  vertical = false,
  startFromSec,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const radius = interpolate(frame, [0, 36], [34, 128], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const zoom = interpolate(frame, [0, durationInFrames], [1.28, 1.04], CLAMP);
  const ringOpacity = interpolate(frame, [0, 26, 44], [0.92, 0.72, 0.0], CLAMP);
  const reticleRot = interpolate(frame, [0, 44], [0, 22], CLAMP);
  const titlePop = spring({ frame: Math.max(0, frame - 2), fps, config: { damping: 18, stiffness: 200 } });
  const vw = vertical ? 1080 : 1920;
  const vh = vertical ? 1920 : 1080;
  const cx = vw / 2;
  const cy = vertical ? 960 : 540;
  const ringR = Math.min(vw, vh) * (radius / 100);

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.blueprintNavy, overflow: "hidden" }}>
      <AbsoluteFill style={{ clipPath: `circle(${radius}% at 50% 50%)`, transform: `scale(${zoom})` }}>
        <CinemaMediaPlate imageSrc={imageSrc} videoSrc={videoSrc} preset="dolly-out" darken={0.30} lightBeam="bone" particles={false} startFromSec={startFromSec} />
      </AbsoluteFill>
      {/* Directional contrast gradient ensures crisp typography readability and >=12 Frame-0 luma spread */}
      <AbsoluteFill
        style={{
          background: vertical
            ? "linear-gradient(180deg, rgba(9,13,20,0.72) 0%, rgba(9,13,20,0.12) 45%, rgba(9,13,20,0.72) 100%)"
            : "linear-gradient(180deg, rgba(9,13,20,0.22) 0%, rgba(9,13,20,0.16) 52%, rgba(9,13,20,0.82) 100%)",
          pointerEvents: "none",
        }}
      />
      {/* Optical calibration aperture ring expanding smoothly during the opening reveal */}
      {ringOpacity > 0.01 && (
        <svg width="100%" height="100%" viewBox={`0 0 ${vw} ${vh}`} style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: ringOpacity }}>
          <g transform={`translate(${cx}, ${cy}) rotate(${reticleRot.toFixed(1)})`}>
            <circle r={ringR} fill="none" stroke={accent} strokeWidth={2.5} strokeOpacity={0.85} />
            <circle r={ringR + 14} fill="none" stroke={EDITORIAL.boneWhite} strokeWidth={1.2} strokeDasharray="8 16" strokeOpacity={0.5} />
            {[0, 90, 180, 270].map((deg) => (
              <line
                key={deg}
                x1={Math.cos((deg * Math.PI) / 180) * (ringR - 14)}
                y1={Math.sin((deg * Math.PI) / 180) * (ringR - 14)}
                x2={Math.cos((deg * Math.PI) / 180) * (ringR + 22)}
                y2={Math.sin((deg * Math.PI) / 180) * (ringR + 22)}
                stroke={accent}
                strokeWidth={2.5}
              />
            ))}
          </g>
        </svg>
      )}
      <div
        style={{
          position: "absolute",
          left: vertical ? SAFE_9X16.left : 96,
          right: vertical ? SAFE_9X16.right : 96,
          ...(vertical ? { top: 168 } : { bottom: 138 }),
          opacity: Math.max(0.9, titlePop),
          transform: `translate3d(0, ${(1 - titlePop) * 20}px, 0)`,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: "rgba(14, 42, 77, 0.94)",
            borderLeft: `4px solid ${accent}`,
            padding: "8px 16px",
            fontFamily: FONTS.mono,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: 3,
            color: EDITORIAL.boneWhite,
            marginBottom: 14,
          }}
        >
          {formatBlueprintCaps(metricBadge)}
        </div>
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: vertical ? 72 : 96,
            fontWeight: 700,
            lineHeight: 0.94,
            color: EDITORIAL.boneWhite,
            textShadow: "0 10px 36px rgba(0,0,0,0.94)",
          }}
        >
          {formatBlueprintCaps(headline)}
        </div>
        {subline && (
          <div
            style={{
              display: "inline-block",
              marginTop: 14,
              padding: "6px 14px",
              backgroundColor: "rgba(9, 13, 20, 0.80)",
              borderLeft: `3px solid ${accent}`,
              fontFamily: FONTS.mono,
              fontSize: vertical ? 17 : 18,
              fontWeight: 700,
              letterSpacing: 1.8,
              color: accent,
            }}
          >
            {subline}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/** Archetype 3 (v7.5 Elevated): Architectural telemetry counter racing live toward the central paradox metric with live instrumentation gauge & SAFE_9X16 vertical layout. */
export const TelemetryCountdownHook: React.FC<{
  videoSrc?: string;
  imageSrc: string;
  startValue: number;
  targetValue: number;
  unit: string;
  label: string;
  subline?: string;
  thresholdBadge?: string;
  decimals?: number;
  accent?: string;
  vertical?: boolean;
  startFromSec?: number;
}> = ({
  videoSrc,
  imageSrc,
  startValue,
  targetValue,
  unit,
  label,
  subline,
  thresholdBadge,
  decimals = 0,
  accent = EDITORIAL.signalCrimson,
  vertical = false,
  startFromSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = interpolate(frame, [4, 52], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const rawCurrent = interpolate(progress, [0, 1], [startValue, targetValue], CLAMP);
  const formattedCurrent =
    decimals > 0
      ? rawCurrent.toFixed(decimals)
      : Math.round(rawCurrent).toLocaleString("en-US");
  const pop = spring({ frame, fps, config: { damping: 20, stiffness: 180 } });
  const isCrimsonAccent = accent === EDITORIAL.signalCrimson || accent.toUpperCase() === "#D91E36";
  const textAccent = isCrimsonAccent ? "#FFFFFF" : accent;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <CinemaMediaPlate imageSrc={imageSrc} videoSrc={videoSrc} preset="dolly-in" darken={0.16} lightBeam="bone" particles={false} startFromSec={startFromSec} />
      {/* Directional editorial vignette guarantees crisp telemetry legibility and high Frame-0 luma spread */}
      <AbsoluteFill
        style={{
          background: vertical
            ? "linear-gradient(180deg, rgba(9,13,20,0.62) 0%, rgba(9,13,20,0.14) 44%, rgba(9,13,20,0.66) 100%)"
            : "radial-gradient(ellipse at 50% 48%, rgba(9,13,20,0.16) 0%, rgba(9,13,20,0.66) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: vertical ? SAFE_9X16.left : 96,
          right: vertical ? SAFE_9X16.right : 96,
          top: vertical ? 205 : 0,
          bottom: vertical ? undefined : 0,
          display: "flex",
          flexDirection: "column",
          alignItems: vertical ? "flex-start" : "center",
          justifyContent: vertical ? "flex-start" : "center",
          opacity: Math.max(0.92, pop),
          transform: `translate3d(0, ${(1 - pop) * 16}px, 0)`,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: "rgba(14, 42, 77, 0.94)",
            borderLeft: `4px solid ${accent}`,
            padding: "8px 16px",
            fontFamily: FONTS.mono,
            fontSize: vertical ? 15 : 16,
            fontWeight: 700,
            letterSpacing: 3,
            color: EDITORIAL.boneWhite,
            marginBottom: 14,
          }}
        >
          {formatBlueprintCaps(label)}
        </div>
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: vertical ? 138 : 196,
            fontWeight: 700,
            lineHeight: 0.88,
            color: EDITORIAL.boneWhite,
            fontVariantNumeric: "tabular-nums",
            textShadow: "0 14px 48px rgba(0,0,0,0.96)",
            whiteSpace: "nowrap",
          }}
        >
          {formattedCurrent}
          <span style={{ fontSize: vertical ? 58 : 78, color: isCrimsonAccent ? EDITORIAL.collageRed : textAccent, marginLeft: 10 }}>{unit}</span>
        </div>

        {/* Live telemetry thermal/load threshold bar */}
        <div
          style={{
            width: vertical ? "100%" : 720,
            maxWidth: "100%",
            marginTop: 18,
          }}
        >
          <div style={{ width: "100%", height: 10, backgroundColor: "rgba(244,241,234,0.22)", overflow: "hidden" }}>
            <div style={{ width: `${Math.max(12, Math.round(progress * 100))}%`, height: "100%", backgroundColor: isCrimsonAccent ? EDITORIAL.collageRed : accent }} />
          </div>
          {thresholdBadge && (
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 10,
                padding: "6px 14px",
                backgroundColor: isCrimsonAccent ? EDITORIAL.collageRed : "rgba(14, 42, 77, 0.88)",
                borderLeft: `3px solid ${isCrimsonAccent ? "#FFFFFF" : accent}`,
                fontFamily: FONTS.mono,
                fontSize: vertical ? 14 : 15,
                fontWeight: 700,
                letterSpacing: 1.8,
                color: textAccent,
                textShadow: isCrimsonAccent ? "none" : "0 2px 8px rgba(0,0,0,0.85)",
              }}
            >
              <span>{formatBlueprintCaps(thresholdBadge)}</span>
              <span style={{ color: EDITORIAL.boneWhite }}>{Math.round(progress * 100)}% REDLINE</span>
            </div>
          )}
        </div>

        {subline && (
          <div
            style={{
              display: "inline-block",
              marginTop: 16,
              padding: "8px 16px",
              backgroundColor: "rgba(9, 13, 20, 0.84)",
              borderLeft: `3px solid ${EDITORIAL.oxidizedBrass}`,
              fontFamily: FONTS.mono,
              fontSize: vertical ? 16 : 18,
              fontWeight: 700,
              letterSpacing: 1.8,
              color: EDITORIAL.oxidizedBrass,
              textAlign: vertical ? "left" : "center",
            }}
          >
            {subline}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/** Archetype 4: High-contrast diagonal split comparing two worlds (surface vs subterranean / myth vs reality). */
export const SplitCompareReveal: React.FC<{
  leftImageSrc: string;
  leftVideoSrc?: string;
  rightImageSrc: string;
  rightVideoSrc?: string;
  leftTag: string;
  rightTag: string;
  headline: string;
  vertical?: boolean;
  leftStartFromSec?: number;
  rightStartFromSec?: number;
}> = ({
  leftImageSrc,
  leftVideoSrc,
  rightImageSrc,
  rightVideoSrc,
  leftTag,
  rightTag,
  headline,
  vertical = false,
  leftStartFromSec,
  rightStartFromSec,
}) => {
  const frame = useCurrentFrame();
  const split = interpolate(frame, [0, 38], [82, 50], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <AbsoluteFill>
        <CinemaMediaPlate imageSrc={rightImageSrc} videoSrc={rightVideoSrc} preset="dolly-in" darken={0.34} lightBeam="none" particles={false} startFromSec={rightStartFromSec} />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          clipPath: vertical
            ? `polygon(0% 0%, 100% 0%, 100% ${split - 4}%, 0% ${split + 4}%)`
            : `polygon(0% 0%, ${split + 5}% 0%, ${split - 5}% 100%, 0% 100%)`,
        }}
      >
        <CinemaMediaPlate imageSrc={leftImageSrc} videoSrc={leftVideoSrc} preset="dolly-out" darken={0.34} lightBeam="none" particles={false} startFromSec={leftStartFromSec} />
      </AbsoluteFill>
      {/* Crisp oxidized-brass diagonal split seam */}
      <svg
        width="100%"
        height="100%"
        viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {vertical ? (
          <line
            x1={0}
            y1={(1920 * (split + 4)) / 100}
            x2={1080}
            y2={(1920 * (split - 4)) / 100}
            stroke={EDITORIAL.oxidizedBrass}
            strokeWidth={4}
            strokeOpacity={0.92}
          />
        ) : (
          <line
            x1={(1920 * (split + 5)) / 100}
            y1={0}
            x2={(1920 * (split - 5)) / 100}
            y2={1080}
            stroke={EDITORIAL.oxidizedBrass}
            strokeWidth={4}
            strokeOpacity={0.92}
          />
        )}
      </svg>
      {vertical ? (
        <>
          <div style={{ position: "absolute", top: 186, left: SAFE_9X16.left, fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 2.8, color: EDITORIAL.boneWhite, backgroundColor: EDITORIAL.blueprintNavy, padding: "8px 16px" }}>
            {formatBlueprintCaps(leftTag)}
          </div>
          <div style={{ position: "absolute", top: 1030, left: SAFE_9X16.left, opacity: interpolate(frame, [24, 34], [0, 1], CLAMP), fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 2.8, color: EDITORIAL.boneWhite, backgroundColor: EDITORIAL.obsidian, border: `1px solid ${EDITORIAL.oxidizedBrass}`, padding: "8px 16px" }}>
            {formatBlueprintCaps(rightTag)}
          </div>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              right: SAFE_9X16.right,
              top: 264,
              textAlign: "left",
              fontFamily: FONTS.condensed,
              fontSize: 72,
              lineHeight: 0.94,
              fontWeight: 700,
              color: EDITORIAL.boneWhite,
              textShadow: "0 10px 36px rgba(0,0,0,0.96)",
            }}
          >
            {formatBlueprintCaps(headline)}
          </div>
        </>
      ) : (
        <>
          <div style={{ position: "absolute", top: 96, left: 72, fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.boneWhite, backgroundColor: EDITORIAL.blueprintNavy, padding: "7px 16px" }}>
            {formatBlueprintCaps(leftTag)}
          </div>
          <div style={{ position: "absolute", top: 96, right: 72, fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.boneWhite, backgroundColor: EDITORIAL.obsidian, border: `1px solid ${EDITORIAL.oxidizedBrass}`, padding: "7px 16px" }}>
            {formatBlueprintCaps(rightTag)}
          </div>
          <div style={{ position: "absolute", left: 72, right: 72, bottom: 146, textAlign: "center", fontFamily: FONTS.condensed, fontSize: 88, fontWeight: 700, color: EDITORIAL.boneWhite, textShadow: "0 10px 36px rgba(0,0,0,0.95)" }}>
            {formatBlueprintCaps(headline)}
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};

/** Archetype 5 (v7.2 Elevated): Live 4K footage visible from Frame 0 inside a Blueprint Cyanotype CAD drafting unfold with animated brass scanline, vector stroke schematic, and full 9:16 SAFE_9X16 support. */
export const BlueprintUnfoldStage: React.FC<{
  videoSrc?: string;
  imageSrc: string;
  schematicPath: string;
  schematicPaths?: string[];
  code: string;
  headline: string;
  subline?: string;
  accent?: string;
  vertical?: boolean;
  lightingMode?: "daylight" | "balanced" | "moody";
  startFromSec?: number;
}> = ({
  videoSrc,
  imageSrc,
  schematicPath,
  schematicPaths,
  code,
  headline,
  subline,
  accent = EDITORIAL.oxidizedBrass,
  vertical = false,
  lightingMode = "moody",
  startFromSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const vw = vertical ? 1080 : 1920;
  const vh = vertical ? 1920 : 1080;
  const paths = schematicPaths && schematicPaths.length > 0 ? schematicPaths : [schematicPath];

  // Frame 0 ALREADY shows living 4K B-roll under blueprint tint (0.64 -> 0.94) for instant scroll-stop retention & high luma spread (>= 6)
  const unfold = interpolate(frame, [0, 44], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const footageOpacity = interpolate(unfold, [0, 1], [0.64, 0.94], CLAMP);
  const blueprintTintOpacity =
    lightingMode === "daylight"
      ? interpolate(unfold, [0, 0.65, 1], [0.28, 0.14, 0.04], CLAMP)
      : interpolate(unfold, [0, 0.65, 1], [0.42, 0.24, 0.10], CLAMP);
  const scanX = interpolate(frame, [4, 42], [-6, 106], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const strokeOff = interpolate(frame, [0, 34], [1400, 0], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const titlePop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 18, stiffness: 190 } });

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.blueprintNavy, overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity: footageOpacity }}>
        <CinemaMediaPlate
          imageSrc={imageSrc}
          videoSrc={videoSrc}
          preset="dolly-in"
          lightingMode={lightingMode}
          darken={lightingMode === "daylight" ? 0.10 : lightingMode === "balanced" ? 0.18 : 0.34}
          leftScrim={lightingMode !== "moody"}
          lightBeam="none"
          particles={false}
          startFromSec={startFromSec}
        />
      </AbsoluteFill>
      {/* Blueprint cyanotype drafting veil that pulls back smoothly as the schematic unfolds */}
      <AbsoluteFill
        style={{
          backgroundColor: EDITORIAL.blueprintNavy,
          opacity: blueprintTintOpacity,
          clipPath: `polygon(${Math.max(0, Math.min(100, scanX))}% 0%, 100% 0%, 100% 100%, ${Math.max(0, Math.min(100, scanX - 8))}% 100%)`,
          pointerEvents: "none",
        }}
      />
      {/* Crisp CAD architectural grid, registration calipers, laser scanline, and animated vector schematic */}
      <svg width="100%" height="100%" viewBox={`0 0 ${vw} ${vh}`} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <defs>
          <pattern id={`bp-grid-${vertical ? "v" : "h"}`} width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke={EDITORIAL.boneWhite} strokeWidth="0.7" strokeOpacity="0.16" />
          </pattern>
        </defs>
        <rect
          width={vw}
          height={vh}
          fill={`url(#bp-grid-${vertical ? "v" : "h"})`}
          opacity={interpolate(unfold, [0, 1], [0.95, 0.32], CLAMP)}
        />
        {/* Corner precision vernier registration brackets (strictly respecting 16:9 HUD clearance & 9:16 SAFE_9X16 right rail) */}
        <g stroke={accent} strokeWidth={2.5} strokeOpacity={0.78} fill="none">
          <path d={`M ${vertical ? SAFE_9X16.left : 64} ${vertical ? 148 : 132} L ${vertical ? SAFE_9X16.left : 64} ${vertical ? 112 : 96} L ${vertical ? SAFE_9X16.left + 36 : 100} ${vertical ? 112 : 96}`} />
          <path d={`M ${vw - (vertical ? SAFE_9X16.right + 36 : 100)} ${vertical ? 112 : 96} L ${vw - (vertical ? SAFE_9X16.right : 64)} ${vertical ? 112 : 96} L ${vw - (vertical ? SAFE_9X16.right : 64)} ${vertical ? 148 : 132}`} />
          <path d={`M ${vertical ? SAFE_9X16.left : 64} ${vh - (vertical ? 340 : 124)} L ${vertical ? SAFE_9X16.left : 64} ${vh - (vertical ? 304 : 88)} L ${vertical ? SAFE_9X16.left + 36 : 100} ${vh - (vertical ? 304 : 88)}`} />
        </g>
        {/* Animated drafting scanline */}
        {scanX > 0 && scanX < 102 && (
          <line
            x1={(vw * scanX) / 100}
            y1={0}
            x2={(vw * (scanX - 8)) / 100}
            y2={vh}
            stroke={accent}
            strokeWidth={3}
            strokeOpacity={0.85}
          />
        )}
        {/* Animated CAD vector schematic paths */}
        {paths.map((d, idx) => (
          <path
            key={idx}
            d={d}
            fill="none"
            stroke={idx === 0 ? EDITORIAL.boneWhite : accent}
            strokeWidth={idx === 0 ? 3.5 : 2.2}
            strokeDasharray={1400}
            strokeDashoffset={Math.max(0, strokeOff + idx * 140)}
            strokeOpacity={interpolate(unfold, [0, 1], [0.96, 0.52], CLAMP)}
          />
        ))}
      </svg>
      <div
        style={{
          position: "absolute",
          left: vertical ? SAFE_9X16.left : 96,
          right: vertical ? SAFE_9X16.right : 120,
          top: vertical ? 186 : 154,
          opacity: titlePop,
          transform: `translate3d(0, ${(1 - titlePop) * 24}px, 0)`,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: EDITORIAL.blueprintNavy,
            borderLeft: `4px solid ${accent}`,
            padding: "6px 14px",
            fontFamily: FONTS.mono,
            fontSize: vertical ? 16 : 15,
            fontWeight: 700,
            letterSpacing: 3.5,
            color: EDITORIAL.boneWhite,
            marginBottom: 14,
          }}
        >
          {formatBlueprintCaps(code)}
        </div>
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: vertical ? 80 : 98,
            fontWeight: 700,
            lineHeight: 0.92,
            color: EDITORIAL.boneWhite,
            textShadow: "0 12px 38px rgba(0,0,0,0.94)",
          }}
        >
          {formatBlueprintCaps(headline)}
        </div>
        {subline && (
          <div
            style={{
              display: "inline-block",
              marginTop: 14,
              padding: "6px 14px",
              backgroundColor: "rgba(14, 42, 77, 0.90)",
              borderLeft: `4px solid ${accent}`,
              fontFamily: FONTS.mono,
              fontSize: vertical ? 18 : 19,
              fontWeight: 700,
              letterSpacing: 1.6,
              color: EDITORIAL.boneWhite,
              textShadow: "0 2px 10px rgba(0,0,0,0.85)",
            }}
          >
            {subline}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
