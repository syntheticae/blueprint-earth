import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { CinemaMediaPlate } from "../CinemaCameraRig";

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
 * Blueprint Earth v8 — Visual Metaphor & Real-World Scale Stage ("Show, Don't Tell").
 *
 * Visually depicts physical analogies spoken by the narrator (city bus on a butter knife,
 * car impact energy, tower height comparison) instead of burying analogies inside text boxes.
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
  vertical = false,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const enterLeft = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 18, stiffness: 170 } });
  const enterRight = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 16, stiffness: 155 } });
  const badgePop = spring({ frame: Math.max(0, frame - 38), fps, config: { damping: 16, stiffness: 200 } });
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
    return (
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-end",
          opacity: pop,
          transform: `translate3d(0, ${(1 - pop) * 28}px, 0)`,
        }}
      >
        {obj.cutoutSrc ? (
          <Img
            src={staticFile(obj.cutoutSrc)}
            style={{
              width: obj.widthPx ?? (vertical ? 260 : 340),
              maxHeight: vertical ? 310 : 410,
              objectFit: "contain",
              filter: "drop-shadow(0 22px 34px rgba(0,0,0,0.88))",
              transform: `translateY(${highlight ? tensionOsc : -tensionOsc * 0.4}px)`,
            }}
          />
        ) : (
          <div
            style={{
              width: vertical ? 150 : 210,
              height: Math.round((vertical ? 220 : 320) * ratio * barProg),
              minHeight: 36,
              backgroundColor: highlight ? accent : EDITORIAL.blueprintNavy,
              borderTop: `4px solid ${EDITORIAL.boneWhite}`,
              boxShadow: "0 18px 40px rgba(0,0,0,0.75)",
            }}
          />
        )}
        <div
          style={{
            marginTop: 18,
            fontFamily: FONTS.condensed,
            fontSize: vertical ? 50 : 62,
            fontWeight: 700,
            lineHeight: 0.95,
            color: highlight ? textAccent : EDITORIAL.boneWhite,
            textShadow: "0 8px 26px rgba(0,0,0,0.95)",
            textAlign: "center",
          }}
        >
          {obj.metric}
        </div>
        <div
          style={{
            marginTop: 4,
            fontFamily: FONTS.mono,
            fontSize: vertical ? 14 : 15,
            fontWeight: 700,
            letterSpacing: 2.2,
            color: EDITORIAL.boneWhite,
            opacity: 0.9,
            textAlign: "center",
          }}
        >
          {obj.label}
        </div>
      </div>
    );
  };

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <CinemaMediaPlate
        imageSrc={bgImageSrc}
        preset="dolly-in"
        darken={0.54}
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
            fontFamily: FONTS.mono,
            fontSize: vertical ? 16 : 16,
            fontWeight: 700,
            letterSpacing: 3.0,
            color: textAccent,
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
