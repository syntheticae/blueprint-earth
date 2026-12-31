import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { CinemaMediaPlate, type LightingMode } from "../CinemaCameraRig";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export type MetaphorObjectSpec = {
  /** Cutout PNG relative to public/ (e.g. "media/ep12/specimen_cutout.png") */
  cutoutSrc?: string;
  /** Short bold label (e.g. "140G TURBINE BLADE" or "LOADED CITY BUS") */
  label: string;
  /** Key quantitative anchor (e.g. "0.14 KG" or "18.0 TONS") */
  metric: string;
  /** Relative scale weight (0.05..1.0) for visual tower/bar sizing */
  scaleRatio?: number;
  widthPx?: number;
};

/**
 * Blueprint Earth v8.2 — Visual Metaphor & Real-World Scale Stage ("Show, Don't Tell").
 *
 * Visually depicts physical analogies spoken by the narrator with optional Phase-2 camera zoom
 * punch (`phase2Frame`) and daylight-balanced studio lighting.
 */
export const VisualMetaphorStage: React.FC<{
  bgImageSrc: string;
  headline: string;
  eyebrow: string;
  relationBadge: string;
  leftObject: MetaphorObjectSpec;
  rightObject: MetaphorObjectSpec;
  mode?: "balance-beam" | "scale-tower" | "impact-clash";
  accent?: string;
  lightingMode?: LightingMode;
  /** Optional local frame triggering a smooth Phase-2 camera zoom punch (1.00 -> 1.09) onto the comparison! */
  phase2Frame?: number;
  vertical?: boolean;
}> = ({
  bgImageSrc,
  headline,
  eyebrow,
  relationBadge,
  leftObject,
  rightObject,
  mode = "balance-beam",
  accent = EDITORIAL.oxidizedBrass,
  lightingMode = "moody",
  phase2Frame,
  vertical = false,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const enterLeft = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 18, stiffness: 170 } });
  const enterRight = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 16, stiffness: 155 } });
  const badgePop = spring({ frame: Math.max(0, frame - 38), fps, config: { damping: 16, stiffness: 200 } });
  const p2Progress =
    phase2Frame !== undefined
      ? interpolate(frame, [phase2Frame, phase2Frame + 22], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) })
      : 0;
  const stageScale = 1 + p2Progress * 0.085;
  const stageShiftX = vertical ? 0 : -p2Progress * 22;

  const tensionOsc = Math.sin(frame * 0.16) * (mode === "impact-clash" ? 6 : 3.5);
  const clashSlide =
    mode === "impact-clash"
      ? interpolate(frame, [26, 48], [0, 1], { ...CLAMP, easing: Easing.in(Easing.cubic) })
      : 0;
  const barProg = interpolate(frame, [16, Math.min(72, durationInFrames - 16)], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const textAccent = accent === EDITORIAL.signalCrimson ? EDITORIAL.crimsonText : accent;

  const renderSpecimen = (obj: MetaphorObjectSpec, pop: number, highlight: boolean) => {
    const ratio = Math.max(0.12, Math.min(1, obj.scaleRatio ?? (highlight ? 1 : 0.35)));
    const phaseBoost = highlight ? 1 + p2Progress * 0.07 : 1 - p2Progress * 0.04;
    return (
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-end",
          opacity: pop * (highlight ? 1 : 1 - p2Progress * 0.12),
          transform: `translate3d(0, ${(1 - pop) * 28}px, 0) scale(${phaseBoost.toFixed(4)})`,
        }}
      >
        {obj.cutoutSrc ? (
          <Img
            src={staticFile(obj.cutoutSrc)}
            style={{
              width: obj.widthPx ?? (vertical ? 260 : 340),
              maxHeight: vertical ? 310 : 410,
              objectFit: "contain",
              filter: "drop-shadow(0 22px 34px rgba(0,0,0,0.72))",
              transform: `translateY(${highlight ? tensionOsc : -tensionOsc * 0.4}px)`,
            }}
          />
        ) : (
          <div
            style={{
              position: "relative",
              width: vertical ? 164 : 230,
              height: Math.round((vertical ? 230 : 330) * ratio * barProg),
              minHeight: 48,
              backgroundColor: highlight ? "rgba(14, 42, 77, 0.94)" : "rgba(15, 23, 42, 0.90)",
              border: `2px solid ${highlight ? accent : "rgba(244,241,234,0.55)"}`,
              borderTop: `5px solid ${highlight ? accent : EDITORIAL.boneWhite}`,
              boxShadow: "0 18px 40px rgba(0,0,0,0.55)",
              overflow: "hidden",
            }}
          >
            {/* Calibrated architectural blueprint tick marks & hairline grid */}
            <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
              <defs>
                <pattern id={`vms-hatch-${highlight ? "hi" : "lo"}`} width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 24 0 L 0 0 0 24" fill="none" stroke={highlight ? "rgba(200,155,84,0.22)" : "rgba(244,241,234,0.14)"} strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill={`url(#vms-hatch-${highlight ? "hi" : "lo"})`} />
              {Array.from({ length: 12 }).map((_, ti) => (
                <line
                  key={ti}
                  x1={0}
                  y1={ti * 28 + 14}
                  x2={ti % 2 === 0 ? 28 : 16}
                  y2={ti * 28 + 14}
                  stroke={highlight ? accent : EDITORIAL.boneWhite}
                  strokeWidth={ti % 2 === 0 ? 2.5 : 1.5}
                  strokeOpacity={0.85}
                />
              ))}
            </svg>
          </div>
        )}
        <div
          style={{
            marginTop: 14,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            backgroundColor: lightingMode === "moody" ? "transparent" : "rgba(14, 42, 77, 0.90)",
            borderBottom: lightingMode === "moody" ? "none" : `3px solid ${highlight ? accent : EDITORIAL.boneWhite}`,
            padding: lightingMode === "moody" ? 0 : "8px 22px",
            boxShadow: lightingMode === "moody" ? "none" : "0 10px 26px rgba(6, 12, 24, 0.45)",
          }}
        >
          <div
            style={{
              fontFamily: FONTS.condensed,
              fontSize: vertical ? 48 : 58,
              fontWeight: 700,
              lineHeight: 0.95,
              color: highlight ? textAccent : EDITORIAL.boneWhite,
              textShadow: "0 4px 16px rgba(0,0,0,0.85)",
              textAlign: "center",
            }}
          >
            {obj.metric}
          </div>
          <div
            style={{
              marginTop: 4,
              fontFamily: FONTS.mono,
              fontSize: vertical ? 13.5 : 14.5,
              fontWeight: 700,
              letterSpacing: 2.2,
              color: EDITORIAL.boneWhite,
              opacity: 0.95,
              textShadow: "0 2px 10px rgba(0,0,0,0.85)",
              textAlign: "center",
            }}
          >
            {obj.label}
          </div>
        </div>
      </div>
    );
  };

  return (
    <AbsoluteFill style={{ backgroundColor: lightingMode === "daylight" ? "#182B42" : EDITORIAL.obsidian, overflow: "hidden" }}>
      <CinemaMediaPlate
        imageSrc={bgImageSrc}
        preset="dolly-in"
        lightingMode={lightingMode}
        darken={lightingMode === "daylight" ? 0.16 : lightingMode === "balanced" ? 0.28 : 0.54}
        lightBeam="bone"
        particles={false}
        seed={`v8-metaphor-${mode}`}
      />

      {/* Minimalist Top Title */}
      <div
        style={{
          position: "absolute",
          top: vertical ? 175 : 74,
          left: vertical ? SAFE_9X16.left : 92,
          right: vertical ? SAFE_9X16.right : 92,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: lightingMode === "moody" ? "transparent" : "rgba(14, 42, 77, 0.92)",
            borderLeft: lightingMode === "moody" ? "none" : `3.5px solid ${accent}`,
            padding: lightingMode === "moody" ? 0 : "4px 12px",
            fontFamily: FONTS.mono,
            fontSize: vertical ? 16 : 16,
            fontWeight: 700,
            letterSpacing: 3.0,
            color: lightingMode === "moody" ? textAccent : EDITORIAL.boneWhite,
            textTransform: "uppercase",
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: vertical ? 60 : 78,
            fontWeight: 700,
            lineHeight: 0.94,
            color: EDITORIAL.boneWhite,
            textTransform: "uppercase",
            marginTop: 4,
            textShadow: "0 10px 32px rgba(0,0,0,0.95)",
          }}
        >
          {headline}
        </div>
      </div>

      {/* Physical Comparison Stage — in 9:16 vertical mode, keep strictly above y=1200 to clear karaoke9x16 subtitles! */}
      {vertical ? (
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            right: SAFE_9X16.right,
            top: 395,
            bottom: 690,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            transform: `translate3d(${stageShiftX.toFixed(1)}px, 0, 0) scale(${stageScale.toFixed(4)})`,
            transformOrigin: "50% 50%",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "flex-end",
              justifyContent: "space-between",
              width: "100%",
              gap: 22,
            }}
          >
            {renderSpecimen(leftObject, enterLeft, false)}
            {renderSpecimen(rightObject, enterRight, true)}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              opacity: badgePop,
              transform: `scale(${interpolate(badgePop, [0, 1], [0.85, 1], CLAMP)}) translateX(${clashSlide * 12}px)`,
            }}
          >
            <div
              style={{
                backgroundColor: EDITORIAL.blueprintNavy,
                border: `2.5px solid ${accent}`,
                padding: "12px 26px",
                fontFamily: FONTS.condensed,
                fontSize: 42,
                fontWeight: 700,
                letterSpacing: 1.2,
                color: EDITORIAL.boneWhite,
                textTransform: "uppercase",
                boxShadow: "0 14px 36px rgba(0,0,0,0.85)",
                whiteSpace: "nowrap",
              }}
            >
              {relationBadge}
            </div>
          </div>
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            left: 110,
            right: 110,
            top: 225,
            bottom: 155,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 44,
            transform: `translate3d(${stageShiftX.toFixed(1)}px, 0, 0) scale(${stageScale.toFixed(4)})`,
            transformOrigin: "55% 50%",
          }}
        >
          {renderSpecimen(leftObject, enterLeft, false)}

          {/* Center Physical Force / Equivalence Link */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              opacity: badgePop,
              transform: `scale(${interpolate(badgePop, [0, 1], [0.85, 1], CLAMP)}) translateX(${clashSlide * 14}px)`,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                backgroundColor: EDITORIAL.blueprintNavy,
                border: `2.5px solid ${accent}`,
                padding: "16px 28px",
                fontFamily: FONTS.condensed,
                fontSize: 48,
                fontWeight: 700,
                letterSpacing: 1.2,
                color: EDITORIAL.boneWhite,
                textTransform: "uppercase",
                boxShadow: "0 14px 36px rgba(0,0,0,0.85)",
                whiteSpace: "nowrap",
              }}
            >
              {relationBadge}
            </div>
            <div
              style={{
                width: 160,
                height: 3,
                backgroundColor: accent,
                marginTop: 10,
                opacity: 0.85,
              }}
            />
          </div>

          {renderSpecimen(rightObject, enterRight, true)}
        </div>
      )}
    </AbsoluteFill>
  );
};
