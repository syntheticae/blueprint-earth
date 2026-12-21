import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type Ep13WorkbenchPin = {
  x: number;
  y: number;
  label: string;
  sublabel?: string;
  align?: "left" | "right";
  startFrame: number;
  accent?: string;
};

/**
 * Ep13 v8.2 Bright Drafting-Desk Hardware Dissection Stage (Capped <= 2x/episode, <= 6.8s each!).
 * Uses sunlit Warm Archival Paper + brushed-steel workbench (`desk_maglev_blueprint.jpg`)
 * with zero dark murk and crisp ink/navy editorial leader callouts.
 */
export const Ep13WorkbenchDissection: React.FC<{
  title: string;
  eyebrow: string;
  cutoutSrc: string;
  cutoutWidthPx?: number;
  cutoutCenterX?: number;
  cutoutCenterY?: number;
  pins: Ep13WorkbenchPin[];
}> = ({
  title,
  eyebrow,
  cutoutSrc,
  cutoutWidthPx = 820,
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
      {/* Bright sunlit brushed-steel & warm archival blueprint paper drafting desk */}
      <div
        style={{
          position: "absolute",
          inset: -20,
          transform: `scale(${deskScale.toFixed(4)})`,
          transformOrigin: "50% 50%",
        }}
      >
        <Img
          src={staticFile("media/ep13/desk_maglev_blueprint.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* Subtle top-left editorial lockup (Blueprint Navy ink on warm archival paper!) */}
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

      {/* Tactile studio hardware specimen resting on drafting paper with natural contact shadow */}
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

      {/* Architectural SVG pin callouts anchored strictly to specimen geometry */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {pins.map((pin, idx) => {
          const p = spring({ frame: Math.max(0, frame - pin.startFrame), fps, config: { damping: 18, stiffness: 170 } });
          const isRight = (pin.align ?? (pin.x >= cutoutCenterX ? "right" : "left")) === "right";
          const elbowX = isRight ? Math.min(1490, pin.x + 150) : Math.max(430, pin.x - 150);
          const elbowY = pin.y - 46;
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
                x={isRight ? elbowX + 6 : elbowX - 314}
                y={elbowY - 38}
                width={308}
                height={pin.sublabel ? 66 : 42}
                fill="rgba(14, 42, 77, 0.94)"
                stroke={EDITORIAL.oxidizedBrass}
                strokeWidth={2}
              />
              <text
                x={isRight ? elbowX + 20 : elbowX - 300}
                y={elbowY - 12}
                fill={EDITORIAL.boneWhite}
                fontFamily={FONTS.condensed}
                fontSize={25}
                fontWeight={700}
                letterSpacing={0.6}
              >
                {pin.label}
              </text>
              {pin.sublabel && (
                <text
                  x={isRight ? elbowX + 20 : elbowX - 300}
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
