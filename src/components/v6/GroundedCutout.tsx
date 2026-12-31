/**
 * Blueprint Earth v6 — Physically Grounded & Articulated Cutout Rig
 *
 * Replaces floating single-PNG stickers with:
 *  1) Directional floor contact shadow + ambient occlusion ellipse anchored under base edge
 *  2) Subtle environmental light-wrap halo matching the scene's ambient tint
 *  3) Optional articulated multi-part layers (crane arms, rising gates, spinning rotors)
 *  4) Optional pure-CSS GPU micro-jitter (CssPaperJitter — never CPU SVG PaperWobble)
 */

import React from "react";
import { Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CssPaperJitter } from "../CssPaperJitter";

export type ArticulatedPart = {
  src: string;
  leftPct: number;
  topPct: number;
  widthPct: number;
  pivotX?: string;
  pivotY?: string;
  rotateDeg?: number;
  dx?: number;
  dy?: number;
};

export type GroundedCutoutProps = {
  baseSrc: string;
  widthPx: number;
  bottomPx?: number;
  leftPx?: number;
  rightPx?: number;
  enterFrame?: number;
  lightWrapTint?: string;
  contactShadowOpacity?: number;
  shadowOffsetX?: number;
  jitter?: boolean;
  movingParts?: ArticulatedPart[];
};

export const GroundedCutout: React.FC<GroundedCutoutProps> = ({
  baseSrc,
  widthPx,
  bottomPx = 40,
  leftPx,
  rightPx,
  enterFrame = 4,
  lightWrapTint = "rgba(200, 155, 84, 0.22)",
  contactShadowOpacity = 0.72,
  shadowOffsetX = 14,
  jitter = true,
  movingParts = [],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame - enterFrame),
    fps,
    config: { damping: 18, stiffness: 135 },
  });

  const posStyle: React.CSSProperties =
    leftPx !== undefined
      ? { left: leftPx }
      : rightPx !== undefined
        ? { right: rightPx }
        : { left: "50%", marginLeft: -widthPx / 2 };

  const body = (
    <div style={{ position: "relative", width: widthPx }}>
      {/* Grounded directional floor contact shadow + ambient occlusion plane */}
      <div
        style={{
          position: "absolute",
          left: "10%",
          right: "10%",
          bottom: -14,
          height: 36,
          borderRadius: "50%",
          transform: `translateX(${shadowOffsetX}px) scaleX(${0.92 + enter * 0.1})`,
          backgroundImage: [
            `radial-gradient(ellipse at 50% 50%, rgba(2, 5, 10, ${contactShadowOpacity}) 0%, rgba(2, 5, 10, 0.34) 52%, transparent 78%)`,
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {/* Base photoreal specimen cutout with subtle environmental rim light-wrap */}
      <Img
        src={staticFile(baseSrc)}
        style={{
          width: "100%",
          height: "auto",
          display: "block",
          filter: `drop-shadow(0 18px 26px rgba(0, 0, 0, 0.65)) drop-shadow(0 -2px 6px ${lightWrapTint})`,
        }}
      />

      {/* Optional articulated mechanical sub-parts moving independently */}
      {movingParts.map((part, idx) => (
        <Img
          key={idx}
          src={staticFile(part.src)}
          style={{
            position: "absolute",
            left: `${part.leftPct}%`,
            top: `${part.topPct}%`,
            width: `${part.widthPct}%`,
            height: "auto",
            transformOrigin: `${part.pivotX ?? "50%"} ${part.pivotY ?? "50%"}`,
            transform: `translate3d(${part.dx ?? 0}px, ${part.dy ?? 0}px, 0) rotate(${part.rotateDeg ?? 0}deg)`,
            pointerEvents: "none",
          }}
        />
      ))}
    </div>
  );

  return (
    <div
      style={{
        position: "absolute",
        bottom: bottomPx,
        ...posStyle,
        opacity: enter,
        transform: `translate3d(0, ${(1 - enter) * 32}px, 0) scale(${0.96 + enter * 0.04})`,
        transformOrigin: "50% 100%",
      }}
    >
      {jitter ? <CssPaperJitter amp={0.9} rotAmp={0.12}>{body}</CssPaperJitter> : body}
    </div>
  );
};
