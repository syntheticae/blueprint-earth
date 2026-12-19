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
import { CinemaMediaPlate } from "../CinemaCameraRig";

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

/** Archetype 1: Moving HD B-roll + punchy kinetic words slamming in on bass hit. */
export const LiveFootageKineticSlam: React.FC<{
  videoSrc?: string;
  imageSrc: string;
  eyebrow: string;
  lines: string[];
  accent?: string;
  vertical?: boolean;
}> = ({ videoSrc, imageSrc, eyebrow, lines, accent = EDITORIAL.oxidizedBrass, vertical = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <CinemaMediaPlate imageSrc={imageSrc} videoSrc={videoSrc} preset="tension-push" darken={0.38} lightBeam="none" particles={false} />
      <div
        style={{
          position: "absolute",
          left: vertical ? SAFE_9X16.left : 96,
          right: vertical ? SAFE_9X16.right : 120,
          top: vertical ? 210 : 190,
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: vertical ? 18 : 16, fontWeight: 700, letterSpacing: 4, color: accent, marginBottom: 14 }}>
          {eyebrow}
        </div>
        {lines.map((line, idx) => {
          const hit = spring({ frame: Math.max(0, frame - idx * 7), fps, config: { damping: 16, stiffness: 220 } });
          return (
            <div
              key={idx}
              style={{
                fontFamily: FONTS.condensed,
                fontSize: vertical ? 92 : 112,
                fontWeight: 700,
                lineHeight: 0.92,
                color: EDITORIAL.boneWhite,
                textTransform: "uppercase",
                opacity: hit,
                transform: `translate3d(0, ${(1 - hit) * 34}px, 0) scale(${0.94 + hit * 0.06})`,
                textShadow: "0 10px 34px rgba(0, 0, 0, 0.9)",
              }}
            >
              {line}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Archetype 2: Tight macro detail smoothly pulling back through an aperture ring into full scale. */
export const MacroPortalZoom: React.FC<{
  videoSrc?: string;
  imageSrc: string;
  metricBadge: string;
  headline: string;
  vertical?: boolean;
}> = ({ videoSrc, imageSrc, metricBadge, headline, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const radius = interpolate(frame, [0, 34], [26, 125], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const zoom = interpolate(frame, [0, durationInFrames], [1.32, 1.04], CLAMP);

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.blueprintNavy, overflow: "hidden" }}>
      <AbsoluteFill style={{ clipPath: `circle(${radius}% at 50% 50%)`, transform: `scale(${zoom})` }}>
        <CinemaMediaPlate imageSrc={imageSrc} videoSrc={videoSrc} preset="dolly-out" darken={0.34} lightBeam="bone" particles={false} />
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: vertical ? SAFE_9X16.left : 96,
          right: vertical ? SAFE_9X16.right : 96,
          ...(vertical ? { top: 168 } : { bottom: 152 }),
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: EDITORIAL.blueprintNavy,
            borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`,
            padding: "8px 16px",
            fontFamily: FONTS.mono,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: 3,
            color: EDITORIAL.boneWhite,
            marginBottom: 14,
          }}
        >
          {metricBadge}
        </div>
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: vertical ? 72 : 96,
            fontWeight: 700,
            lineHeight: 0.94,
            color: EDITORIAL.boneWhite,
            textTransform: "uppercase",
            textShadow: "0 8px 32px rgba(0,0,0,0.9)",
          }}
        >
          {headline}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Archetype 3: Architectural telemetry counter racing live toward the central paradox metric. */
export const TelemetryCountdownHook: React.FC<{
  videoSrc?: string;
  imageSrc: string;
  startValue: number;
  targetValue: number;
  unit: string;
  label: string;
  accent?: string;
  vertical?: boolean;
}> = ({ videoSrc, imageSrc, startValue, targetValue, unit, label, accent = EDITORIAL.signalCrimson, vertical = false }) => {
  const frame = useCurrentFrame();
  const current = Math.round(
    interpolate(frame, [6, 52], [startValue, targetValue], { ...CLAMP, easing: Easing.out(Easing.cubic) }),
  );

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <CinemaMediaPlate imageSrc={imageSrc} videoSrc={videoSrc} preset="dolly-in" darken={0.44} lightBeam="none" particles={false} />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 64px" }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 4, color: accent, marginBottom: 8 }}>
          {label}
        </div>
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: vertical ? 156 : 196,
            fontWeight: 700,
            lineHeight: 0.88,
            color: EDITORIAL.boneWhite,
            fontVariantNumeric: "tabular-nums",
            textShadow: "0 14px 48px rgba(0,0,0,0.92)",
          }}
        >
          {current.toLocaleString("en-US")}
          <span style={{ fontSize: vertical ? 64 : 78, color: accent, marginLeft: 10 }}>{unit}</span>
        </div>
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
}> = ({ leftImageSrc, leftVideoSrc, rightImageSrc, rightVideoSrc, leftTag, rightTag, headline, vertical = false }) => {
  const frame = useCurrentFrame();
  const split = interpolate(frame, [0, 38], [82, 50], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <AbsoluteFill>
        <CinemaMediaPlate imageSrc={rightImageSrc} videoSrc={rightVideoSrc} preset="dolly-in" darken={0.34} lightBeam="none" particles={false} />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          clipPath: vertical
            ? `polygon(0% 0%, 100% 0%, 100% ${split - 4}%, 0% ${split + 4}%)`
            : `polygon(0% 0%, ${split + 5}% 0%, ${split - 5}% 100%, 0% 100%)`,
        }}
      >
        <CinemaMediaPlate imageSrc={leftImageSrc} videoSrc={leftVideoSrc} preset="dolly-out" darken={0.34} lightBeam="none" particles={false} />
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
            {leftTag}
          </div>
          <div style={{ position: "absolute", top: 1030, left: SAFE_9X16.left, fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 2.8, color: EDITORIAL.boneWhite, backgroundColor: EDITORIAL.obsidian, border: `1px solid ${EDITORIAL.oxidizedBrass}`, padding: "8px 16px" }}>
            {rightTag}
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
              textTransform: "uppercase",
              textShadow: "0 10px 36px rgba(0,0,0,0.96)",
            }}
          >
            {headline}
          </div>
        </>
      ) : (
        <>
          <div style={{ position: "absolute", top: 96, left: 72, fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.boneWhite, backgroundColor: EDITORIAL.blueprintNavy, padding: "7px 16px" }}>
            {leftTag}
          </div>
          <div style={{ position: "absolute", top: 96, right: 72, fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.boneWhite, backgroundColor: EDITORIAL.obsidian, border: `1px solid ${EDITORIAL.oxidizedBrass}`, padding: "7px 16px" }}>
            {rightTag}
          </div>
          <div style={{ position: "absolute", left: 72, right: 72, bottom: 146, textAlign: "center", fontFamily: FONTS.condensed, fontSize: 88, fontWeight: 700, color: EDITORIAL.boneWhite, textTransform: "uppercase", textShadow: "0 10px 36px rgba(0,0,0,0.95)" }}>
            {headline}
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};

/** Archetype 5: Blueprint Navy schematic drawing itself via vector stroke then fading cleanly into moving footage. */
export const BlueprintUnfoldStage: React.FC<{
  videoSrc?: string;
  imageSrc: string;
  schematicPath: string;
  code: string;
  headline: string;
}> = ({ videoSrc, imageSrc, schematicPath, code, headline }) => {
  const frame = useCurrentFrame();
  const strokeOff = interpolate(frame, [0, 36], [1400, 0], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const footageReveal = interpolate(frame, [30, 56], [0, 0.88], CLAMP);

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.blueprintNavy, overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity: footageReveal }}>
        <CinemaMediaPlate imageSrc={imageSrc} videoSrc={videoSrc} preset="dolly-in" darken={0.42} lightBeam="none" particles={false} />
      </AbsoluteFill>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <path
          d={schematicPath}
          fill="none"
          stroke={EDITORIAL.boneWhite}
          strokeWidth={3.5}
          strokeDasharray={1400}
          strokeDashoffset={strokeOff}
          strokeOpacity={1 - footageReveal * 0.45}
        />
      </svg>
      <div style={{ position: "absolute", left: 96, top: 160 }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 4, color: EDITORIAL.oxidizedBrass, marginBottom: 10 }}>
          {code}
        </div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 94, fontWeight: 700, lineHeight: 0.94, color: EDITORIAL.boneWhite, textTransform: "uppercase", textShadow: "0 10px 34px rgba(0,0,0,0.88)" }}>
          {headline}
        </div>
      </div>
    </AbsoluteFill>
  );
};
