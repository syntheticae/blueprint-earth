import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { interpolateCameraKeyframes, type CameraKeyframe } from "../v6/cameraMath";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export type CameraTourStop = {
  /** Frame when camera begins gliding to this feature (every 3.5-5.0s!). */
  startFrame: number;
  /** Focal X in source plate coordinate space (0..worldWidth). */
  focusX: number;
  /** Focal Y in source plate coordinate space (0..worldHeight). */
  focusY: number;
  /** Camera zoom level (e.g. 1.04 wide -> 1.55 macro punch-in). */
  zoom: number;
  /** Short mono tag (<= 4 words). */
  eyebrow: string;
  /** Bold metric or 2-4 word callout (NO paragraphs!). */
  metric: string;
  /** Optional hardware feature pointer coordinates in plate space (defaults to focusX/focusY). */
  pointerX?: number;
  pointerY?: number;
  accent?: string;
};

/**
 * Blueprint Earth v8 — Guided Macro Camera Tour over Photoreal Cutaway / Blueprint.
 *
 * Kills static 20-second workbench slides by flying the camera smoothly across 3-4 physical
 * features on a single high-resolution plate (zooming 1.04x -> 1.55x -> 1.42x) while drawing
 * an optical reticle & minimal callout ONLY on the active feature being narrated.
 */
export const GuidedCameraTour: React.FC<{
  imageSrc: string;
  stops: CameraTourStop[];
  worldWidth?: number;
  worldHeight?: number;
  darken?: number;
  lightingMode?: "daylight" | "balanced" | "moody";
  vertical?: boolean;
}> = ({
  imageSrc,
  stops,
  worldWidth = 1920,
  worldHeight = 1080,
  darken,
  lightingMode = "moody",
  vertical = false,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  const keyframes: CameraKeyframe[] = stops.map((s) => ({
    frame: s.startFrame,
    fx: s.focusX,
    fy: s.focusY,
    zoom: s.zoom,
  }));
  const cam = interpolateCameraKeyframes(frame, keyframes);

  // Determine active stop index
  let activeIdx = 0;
  for (let i = 0; i < stops.length; i++) {
    if (frame >= stops[i].startFrame) {
      activeIdx = i;
    }
  }
  const active = stops[activeIdx];
  const localFrame = Math.max(0, frame - (active?.startFrame ?? 0));
  const calloutPop = spring({ frame: localFrame, fps, config: { damping: 18, stiffness: 190 } });
  const reticlePulse = 1 + Math.sin(frame * 0.14) * 0.08;

  // Keep plate strictly inside viewport bounds so no black edge seam appears at low zoom
  const baseScale = Math.max(width / worldWidth, height / worldHeight);
  const effScale = baseScale * cam.zoom;
  const maxTx = Math.max(0, (worldWidth * effScale - width) / 2);
  const maxTy = Math.max(0, (worldHeight * effScale - height) / 2);
  const rawTx = (worldWidth / 2 - cam.fx) * effScale;
  const rawTy = (worldHeight / 2 - cam.fy) * effScale;
  const tx = Math.max(-maxTx, Math.min(maxTx, rawTx));
  const ty = Math.max(-maxTy, Math.min(maxTy, rawTy));

  const px = active ? (active.pointerX ?? active.focusX) : worldWidth / 2;
  const py = active ? (active.pointerY ?? active.focusY) : worldHeight / 2;
  const accent = active?.accent ?? EDITORIAL.oxidizedBrass;

  const effDarken = darken ?? (lightingMode === "daylight" ? 0.06 : lightingMode === "balanced" ? 0.14 : 0.28);
  const radialAlpha = lightingMode === "daylight" ? 0.22 : lightingMode === "balanced" ? 0.36 : 0.78;
  const topGrad = lightingMode === "daylight" ? 0.14 : lightingMode === "balanced" ? 0.22 : 0.42;
  const botGrad = lightingMode === "daylight" ? 0.62 : lightingMode === "balanced" ? 0.74 : 0.88;

  return (
    <AbsoluteFill style={{ backgroundColor: lightingMode === "daylight" ? "#162436" : EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* Unified moving camera world (plate + hardware-pinned reticle move together in 1 GPU transform) */}
      <div
        style={{
          position: "absolute",
          left: (width - worldWidth) / 2,
          top: (height - worldHeight) / 2,
          width: worldWidth,
          height: worldHeight,
          transform: `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${effScale.toFixed(4)})`,
          transformOrigin: "50% 50%",
        }}
      >
        <Img
          src={staticFile(imageSrc)}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />

        {/* Optical target reticle pinned directly onto active hardware feature */}
        {active && (
          <svg
            width={worldWidth}
            height={worldHeight}
            viewBox={`0 0 ${worldWidth} ${worldHeight}`}
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <g transform={`translate(${px}, ${py})`} opacity={interpolate(localFrame, [0, 12], [0, 1], CLAMP)}>
              <circle r={34 * reticlePulse} fill="none" stroke={accent} strokeWidth={2.5} strokeOpacity={0.92} />
              <circle r={48} fill="none" stroke={EDITORIAL.boneWhite} strokeWidth={1.2} strokeDasharray="6 8" strokeOpacity={0.62} />
              <circle r={5.5} fill={accent} />
              <line x1={-60} y1={0} x2={-40} y2={0} stroke={accent} strokeWidth={2} />
              <line x1={40} y1={0} x2={60} y2={0} stroke={accent} strokeWidth={2} />
              <line x1={0} y1={-60} x2={0} y2={-40} stroke={accent} strokeWidth={2} />
              <line x1={0} y1={40} x2={0} y2={60} stroke={accent} strokeWidth={2} />
            </g>
          </svg>
        )}
      </div>

      {/* Subtle directional vignette keeping active callout crystal-clear without heavy UI chrome */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            `linear-gradient(rgba(6, 12, 22, ${effDarken}), rgba(6, 12, 22, ${effDarken}))`,
            `radial-gradient(ellipse at 50% 48%, transparent 44%, rgba(5, 10, 18, ${radialAlpha}) 100%)`,
            `linear-gradient(180deg, rgba(6,12,22,${topGrad}) 0%, transparent 22%, transparent 68%, rgba(6,12,22,${botGrad}) 100%)`,
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {/* Minimalist Active Focal Callout (ZERO paragraphs, ZERO multi-card clutter!) */}
      {active && (
        <div
          style={{
            position: "absolute",
            left: vertical ? SAFE_9X16.left : 88,
            right: vertical ? SAFE_9X16.right : undefined,
            ...(vertical ? { top: 196 } : { bottom: 158 }),
            opacity: calloutPop,
            transform: `translate3d(0, ${(1 - calloutPop) * 18}px, 0)`,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 8,
              backgroundColor: "rgba(14, 42, 77, 0.94)",
              borderLeft: `4px solid ${accent}`,
              padding: "6px 16px",
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.45)",
            }}
          >
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 13.5,
                fontWeight: 700,
                letterSpacing: 2.2,
                color: EDITORIAL.oxidizedBrass,
              }}
            >
              {`0${activeIdx + 1} / 0${stops.length}`}
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 14.5,
                fontWeight: 700,
                letterSpacing: 2.4,
                color: EDITORIAL.boneWhite,
              }}
            >
              {active.eyebrow}
            </span>
          </div>
          <div
            style={{
              fontFamily: FONTS.condensed,
              fontSize: vertical ? 64 : 88,
              fontWeight: 700,
              lineHeight: 0.94,
              color: EDITORIAL.boneWhite,
              textTransform: "uppercase",
              textShadow: "0 12px 36px rgba(0,0,0,0.96)",
            }}
          >
            {active.metric}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
