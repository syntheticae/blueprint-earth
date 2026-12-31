import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type Ep14WorkbenchPin = {
  x: number;
  y: number;
  label: string;
  sublabel?: string;
  align?: "left" | "right";
  startFrame: number;
  accent?: string;
};

/**
 * Ep14 v8.3 Sunlit Drafting-Desk Hardware Dissection Stage (Capped strictly <= 2x/episode, <= 6.2s each!).
 * Uses sunlit Warm Archival Blueprint Desk (`desk_geothermal_blueprint.jpg`) with zero murky darkness
 * and crisp Blueprint Navy architectural leader callouts anchored clear of specimen silhouette.
 */
export const Ep14WorkbenchDissection: React.FC<{
  title: string;
  eyebrow: string;
  cutoutSrc: string;
  cutoutWidthPx?: number;
  cutoutCenterX?: number;
  cutoutCenterY?: number;
  pins: Ep14WorkbenchPin[];
}> = ({
  title,
  eyebrow,
  cutoutSrc,
  cutoutWidthPx = 780,
  cutoutCenterX = 960,
  cutoutCenterY = 560,
  pins,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const specimenPop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 18, stiffness: 155 } });
  const deskScale = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [1.0, 1.045], CLAMP);

  return (
    <AbsoluteFill style={{ backgroundColor: "#ECE6DA", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: -20,
          transform: `scale(${deskScale.toFixed(4)})`,
          transformOrigin: "50% 50%",
        }}
      >
        <Img
          src={staticFile("media/ep14/desk_geothermal_blueprint.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* Top-left editorial lockup (Blueprint Navy ink on warm archival paper) */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 84,
          display: "flex",
          flexDirection: "column",
          gap: 6,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignSelf: "flex-start",
            backgroundColor: EDITORIAL.blueprintNavy,
            borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`,
            padding: "5px 14px",
            fontFamily: FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: 2.6,
            color: EDITORIAL.boneWhite,
            textTransform: "uppercase",
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 0.94,
            color: EDITORIAL.blueprintNavy,
            textTransform: "uppercase",
            letterSpacing: -0.5,
          }}
        >
          {title}
        </div>
      </div>

      {/* Complete, zero-halo studio hardware specimen with natural floor contact shadow */}
      <div
        style={{
          position: "absolute",
          left: cutoutCenterX - cutoutWidthPx / 2,
          top: cutoutCenterY - 260,
          width: cutoutWidthPx,
          height: 520,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: specimenPop,
          transform: `translate3d(0, ${(1 - specimenPop) * 24}px, 0) scale(${interpolate(specimenPop, [0, 1], [0.95, 1], CLAMP)})`,
        }}
      >
        <Img
          src={staticFile(cutoutSrc)}
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain",
            filter: "drop-shadow(0 26px 32px rgba(14, 24, 38, 0.36))",
          }}
        />
      </div>

      {/* Architectural SVG leader callouts kept cleanly outside the specimen silhouette */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {pins.map((pin, idx) => {
          const p = spring({ frame: Math.max(0, frame - pin.startFrame), fps, config: { damping: 18, stiffness: 170 } });
          const isRight = (pin.align ?? (pin.x >= cutoutCenterX ? "right" : "left")) === "right";
          const elbowX = isRight ? Math.min(1480, pin.x + 150) : Math.max(440, pin.x - 150);
          const elbowY = pin.y - 44;
          const accent = pin.accent ?? EDITORIAL.blueprintNavy;
          return (
            <g key={idx} opacity={p}>
              <circle cx={pin.x} cy={pin.y} r={8} fill={accent} stroke={EDITORIAL.boneWhite} strokeWidth={3} />
              <polyline
                points={`${pin.x},${pin.y} ${elbowX},${elbowY} ${isRight ? elbowX + 185 : elbowX - 185},${elbowY}`}
                fill="none"
                stroke={EDITORIAL.blueprintNavy}
                strokeWidth={2.5}
              />
              <rect
                x={isRight ? elbowX + 6 : elbowX - 350}
                y={elbowY - 38}
                width={344}
                height={pin.sublabel ? 66 : 42}
                fill="rgba(14, 42, 77, 0.95)"
                stroke={EDITORIAL.oxidizedBrass}
                strokeWidth={2}
              />
              <text
                x={isRight ? elbowX + 20 : elbowX - 336}
                y={elbowY - 12}
                fill={EDITORIAL.boneWhite}
                fontFamily={FONTS.condensed}
                fontSize={24}
                fontWeight={700}
                letterSpacing={0.6}
              >
                {pin.label}
              </text>
              {pin.sublabel && (
                <text
                  x={isRight ? elbowX + 20 : elbowX - 336}
                  y={elbowY + 14}
                  fill={EDITORIAL.oxidizedBrass}
                  fontFamily={FONTS.mono}
                  fontSize={12.5}
                  fontWeight={700}
                >
                  {pin.sublabel}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
