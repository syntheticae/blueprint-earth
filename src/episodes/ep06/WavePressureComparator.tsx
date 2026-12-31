import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { ForceVectorOverlay, ScaleComparator } from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/**
 * Ep06 Human-Scale Wave & Slamming-Pressure Comparator.
 * Translates abstract marine numbers into visceral physical scale:
 *   - mode "height": 12m background swells vs 25.6m Draupner / 30m Rogue Wall vs 10-Story Apartment Building.
 *   - mode "pressure": 15 t/m² commercial ship design standard vs 100 t/m² rogue wall slam (60 SUVs on a dining table!).
 */
export const WavePressureComparator: React.FC<{
  mode: "height" | "pressure";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const rise = interpolate(p, [0.06, 0.58], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  if (mode === "pressure") {
    const slam = interpolate(p, [0.18, 0.65], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
    const pBaseY = vertical ? 1315 : 800;
    const redMaxH = vertical ? 445 : 495;
    return (
      <AbsoluteFill
        style={{
          backgroundColor: EDITORIAL.obsidian,
          backgroundImage: [
            "radial-gradient(ellipse at 50% 45%, rgba(14, 42, 77, 0.56) 0%, rgba(9, 13, 20, 0.96) 76%)",
            "linear-gradient(rgba(244, 241, 234, 0.035) 1px, transparent 1px)",
            "linear-gradient(90deg, rgba(244, 241, 234, 0.035) 1px, transparent 1px)",
          ].join(", "),
          backgroundSize: "100% 100%, 64px 64px, 64px 64px",
          overflow: "hidden",
        }}
      >
        <svg
          width="100%"
          height="100%"
          viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Baseline Deck Datum */}
          <line
            x1={vertical ? 80 : 120}
            y1={pBaseY}
            x2={vertical ? 880 : 1120}
            y2={pBaseY}
            stroke={EDITORIAL.mutedStone}
            strokeWidth={2}
          />

          {/* Left Column: 15 t/m² Standard Ship Hull Design Load */}
          <g>
            <rect
              x={vertical ? 130 : 210}
              y={pBaseY - 92 * rise}
              width={vertical ? 220 : 280}
              height={92 * rise}
              fill="rgba(14, 42, 77, 0.72)"
              stroke={EDITORIAL.boneWhite}
              strokeWidth={2.5}
            />
            <text
              x={vertical ? 240 : 350}
              y={pBaseY - 92 * rise - 66}
              fill={EDITORIAL.mutedStone}
              fontFamily={FONTS.mono}
              fontSize={14}
              fontWeight={700}
              textAnchor="middle"
            >
              SHIP DESIGN LIMIT
            </text>
            <text
              x={vertical ? 240 : 350}
              y={pBaseY - 92 * rise - 16}
              fill={EDITORIAL.boneWhite}
              fontFamily={FONTS.condensed}
              fontSize={42}
              fontWeight={700}
              textAnchor="middle"
            >
              15 T / M²
            </text>
          </g>

          {/* Right Column: 100 t/m² Rogue Wall Slam (Nearly 7-10x Design Limit!) */}
          <g>
            <rect
              x={vertical ? 455 : 610}
              y={pBaseY - redMaxH * slam}
              width={vertical ? 260 : 310}
              height={redMaxH * slam}
              fill="rgba(200, 30, 30, 0.34)"
              stroke={EDITORIAL.signalCrimson}
              strokeWidth={3.5}
            />
            {/* Stacked load grid lines representing 60 SUVs on a 1 m² steel plate */}
            {Array.from({ length: 9 }, (_, idx) => {
              const frac = (idx + 1) / 10;
              const yLine = pBaseY - redMaxH * slam * frac;
              return (
                <line
                  key={idx}
                  x1={vertical ? 459 : 614}
                  y1={yLine}
                  x2={vertical ? 711 : 916}
                  y2={yLine}
                  stroke="rgba(244, 241, 234, 0.16)"
                  strokeWidth={1.2}
                />
              );
            })}
            <text
              x={vertical ? 585 : 765}
              y={pBaseY - redMaxH * slam - 78}
              fill={EDITORIAL.crimsonText}
              fontFamily={FONTS.mono}
              fontSize={15}
              fontWeight={700}
              textAnchor="middle"
            >
              ROGUE WALL IMPACT
            </text>
            <text
              x={vertical ? 585 : 765}
              y={pBaseY - redMaxH * slam - 16}
              fill={EDITORIAL.boneWhite}
              fontFamily={FONTS.condensed}
              fontSize={52}
              fontWeight={700}
              textAnchor="middle"
            >
              100 T / M²
            </text>

            {/* Yield Failure Threshold Line across the Rogue Bar */}
            <line
              x1={vertical ? 115 : 165}
              y1={pBaseY - 92}
              x2={vertical ? 890 : 1015}
              y2={pBaseY - 92}
              stroke={EDITORIAL.oxidizedBrass}
              strokeWidth={2}
              strokeDasharray="10 6"
            />
            <text
              x={vertical ? 888 : 1020}
              y={pBaseY - 102}
              fill={EDITORIAL.oxidizedBrass}
              fontFamily={FONTS.mono}
              fontSize={13}
              fontWeight={700}
              textAnchor={vertical ? "end" : "start"}
            >
              HULL DESIGN CEILING
            </text>

            {!vertical && (
              <ForceVectorOverlay
                x1={965}
                y1={pBaseY - 115}
                x2={965}
                y2={pBaseY - redMaxH + 15}
                label="7×–10× OVERLOAD"
                color={EDITORIAL.signalCrimson}
                enterFrame={28}
              />
            )}
          </g>
        </svg>

        {/* Right Side ScaleComparator Panel (16:9) or Upper-Mid Safe Strip (9:16) */}
        <div
          style={{
            position: "absolute",
            right: vertical ? 175 : 88,
            left: vertical ? 68 : undefined,
            top: vertical ? 360 : 225,
            width: vertical ? undefined : 560,
          }}
        >
          <ScaleComparator
            title="SLAMMING PRESSURE // HUMAN SCALE"
            enterFrame={14}
            items={[
              { label: "Standard Storm Breaking Wave", metric: "15 t/m²", ratio: 0.15 },
              { label: "Commercial Bulk Carrier Design Spec", metric: "15–20 t/m²", ratio: 0.20 },
              { label: "30m Steep Rogue Wave Wall", metric: "100 t/m²", ratio: 1.0, highlight: true },
              { label: "Equivalent Load on 1 Dining Table", metric: "60 SUVs", ratio: 1.0, highlight: true },
            ]}
          />
        </div>
      </AbsoluteFill>
    );
  }

  // Height comparison mode: 12m background seas vs 25.6m Draupner vs 30m Rogue Wall vs 10-story building
  const baseY = vertical ? 1240 : 815;
  const pxPerMeter = vertical ? 17.5 : 18.0;
  const wave12H = 12 * pxPerMeter * rise;
  const wave25H = 25.6 * pxPerMeter * rise;
  const wave30H = 30 * pxPerMeter * rise;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: EDITORIAL.obsidian,
        backgroundImage: [
          "radial-gradient(ellipse at 45% 48%, rgba(14, 42, 77, 0.56) 0%, rgba(9, 13, 20, 0.96) 76%)",
          "linear-gradient(rgba(244, 241, 234, 0.035) 1px, transparent 1px)",
          "linear-gradient(90deg, rgba(244, 241, 234, 0.035) 1px, transparent 1px)",
        ].join(", "),
        backgroundSize: "100% 100%, 64px 64px, 64px 64px",
        overflow: "hidden",
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Horizontal Altitude Grid Lines (0m, 10m, 20m, 30m) */}
        {[0, 10, 20, 30].map((m) => {
          const y = baseY - m * pxPerMeter;
          return (
            <g key={m}>
              <line
                x1={vertical ? 80 : 120}
                y1={y}
                x2={vertical ? 880 : 1140}
                y2={y}
                stroke={m === 0 ? EDITORIAL.boneWhite : "rgba(244, 241, 234, 0.16)"}
                strokeWidth={m === 0 ? 2.5 : 1.2}
                strokeDasharray={m === 0 ? undefined : "6 6"}
              />
              <text
                x={vertical ? 72 : 108}
                y={y + 5}
                fill={m === 30 ? EDITORIAL.oxidizedBrass : EDITORIAL.mutedStone}
                fontFamily={FONTS.mono}
                fontSize={13}
                fontWeight={700}
                textAnchor="end"
              >
                {m}M
              </text>
            </g>
          );
        })}

        {/* Architectural 10-Story Apartment Building Silhouette (30m reference scale!) */}
        <g opacity={0.86}>
          <rect
            x={vertical ? 120 : 190}
            y={baseY - 30 * pxPerMeter}
            width={vertical ? 145 : 175}
            height={30 * pxPerMeter}
            fill="rgba(14, 42, 77, 0.42)"
            stroke={EDITORIAL.mutedStone}
            strokeWidth={2}
          />
          {Array.from({ length: 10 }, (_, fl) => {
            const fy = baseY - (fl + 1) * 3 * pxPerMeter + 8;
            return (
              <g key={fl}>
                {[0, 1, 2, 3].map((win) => (
                  <rect
                    key={win}
                    x={(vertical ? 136 : 210) + win * (vertical ? 30 : 36)}
                    y={fy}
                    width={vertical ? 16 : 20}
                    height={vertical ? 20 : 22}
                    fill="rgba(242, 237, 228, 0.24)"
                  />
                ))}
              </g>
            );
          })}
          <text
            x={vertical ? 192 : 277}
            y={baseY + 32}
            fill={EDITORIAL.mutedStone}
            fontFamily={FONTS.mono}
            fontSize={13}
            fontWeight={700}
            textAnchor="middle"
          >
            10-STORY BUILDING
          </text>
        </g>

        {/* 12m Background North Sea Storm Swell */}
        <path
          d={`M ${vertical ? 300 : 420} ${baseY} Q ${vertical ? 380 : 515} ${baseY - wave12H * 1.15} ${vertical ? 460 : 610} ${baseY} Z`}
          fill="rgba(100, 130, 158, 0.35)"
          stroke={EDITORIAL.steelBlue}
          strokeWidth={2.5}
        />
        <text
          x={vertical ? 380 : 515}
          y={baseY - wave12H - 18}
          fill={EDITORIAL.boneWhite}
          fontFamily={FONTS.mono}
          fontSize={14}
          fontWeight={700}
          textAnchor="middle"
        >
          12M SEA
        </text>
        <text
          x={vertical ? 380 : 515}
          y={baseY + 32}
          fill={EDITORIAL.mutedStone}
          fontFamily={FONTS.mono}
          fontSize={13}
          textAnchor="middle"
        >
          NORMAL GALE
        </text>

        {/* 25.6m Draupner Wave (1995 North Sea Laser Verified) */}
        <path
          d={`M ${vertical ? 485 : 645} ${baseY} C ${vertical ? 535 : 700} ${baseY - wave25H * 0.25}, ${vertical ? 550 : 730} ${baseY - wave25H}, ${vertical ? 585 : 775} ${baseY - wave25H} C ${vertical ? 610 : 815} ${baseY - wave25H}, ${vertical ? 635 : 855} ${baseY - wave25H * 0.15}, ${vertical ? 665 : 890} ${baseY} Z`}
          fill="rgba(200, 155, 84, 0.26)"
          stroke={EDITORIAL.oxidizedBrass}
          strokeWidth={3}
        />
        <text
          x={vertical ? 580 : 775}
          y={baseY - wave25H - 18}
          fill={EDITORIAL.oxidizedBrass}
          fontFamily={FONTS.condensed}
          fontSize={34}
          fontWeight={700}
          textAnchor="middle"
        >
          25.6M
        </text>
        <text
          x={vertical ? 580 : 775}
          y={baseY + 32}
          fill={EDITORIAL.oxidizedBrass}
          fontFamily={FONTS.mono}
          fontSize={13}
          fontWeight={700}
          textAnchor="middle"
        >
          DRAUPNER 1995
        </text>

        {/* 30m Open-Ocean Monster Rogue Wall */}
        <path
          d={`M ${vertical ? 685 : 915} ${baseY} C ${vertical ? 725 : 965} ${baseY - wave30H * 0.25}, ${vertical ? 745 : 995} ${baseY - wave30H}, ${vertical ? 775 : 1030} ${baseY - wave30H} C ${vertical ? 805 : 1065} ${baseY - wave30H}, ${vertical ? 825 : 1095} ${baseY - wave30H * 0.12}, ${vertical ? 855 : 1130} ${baseY} Z`}
          fill="rgba(200, 30, 30, 0.34)"
          stroke={EDITORIAL.signalCrimson}
          strokeWidth={3.5}
        />
        <text
          x={vertical ? 775 : 1030}
          y={baseY - wave30H - 18}
          fill={EDITORIAL.boneWhite}
          fontFamily={FONTS.condensed}
          fontSize={40}
          fontWeight={700}
          textAnchor="middle"
        >
          30.0M
        </text>
        <text
          x={vertical ? 775 : 1030}
          y={baseY + 32}
          fill={EDITORIAL.crimsonText}
          fontFamily={FONTS.mono}
          fontSize={13}
          fontWeight={700}
          textAnchor="middle"
        >
          OPEN-OCEAN WALL
        </text>
      </svg>

      {!vertical && (
        <div style={{ position: "absolute", right: 84, top: 210, width: 560 }}>
          <ScaleComparator
            title="WAVE HEIGHT PARADOX // DRAUPNER 1995"
            enterFrame={14}
            items={[
              { label: "Surrounding North Sea Gale (Hs)", metric: "12.0 m", ratio: 0.4 },
              { label: "Draupner Laser Peak (Jan 1, 1995)", metric: "25.6 m", ratio: 0.85, highlight: true },
              { label: "Open-Ocean Extreme Rogue Crest", metric: "30.0 m", ratio: 1.0, highlight: true },
              { label: "Linear Math Prediction Interval", metric: "1 / 10,000 YR", ratio: 0.96 },
            ]}
          />
        </div>
      )}
    </AbsoluteFill>
  );
};
