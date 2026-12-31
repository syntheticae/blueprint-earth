import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SAFE_9X16 } from "../../design/tokens";
import { CinemaMediaPlate } from "../CinemaCameraRig";
import { BlueprintPaper } from "./BlueprintPaper";
import { CalloutTag } from "./CalloutTag";
import { ForceVector } from "./ForceVector";
import { formatBlueprintCaps } from "./siText";
import { V10_COLORS, V10_FONTS, V10_STROKE } from "./tokens";

export type ShortsParadoxHookV10Props = {
  videoSrc?: string;
  imageSrc: string;
  blueprintOverlaySvg: React.ReactNode;
  headline: string;
  eyebrow?: string;
  forceLabel?: string;
  targetX?: number;
  targetY?: number;
  variant?: "xray-wipe" | "split-tension";
  counterFrom?: string;
  counterTo?: string;
  /** Optional v11 Nano Banana transparent 3D object sticker anchored during Phase A (f0-48). */
  stickerSrc?: string;
  /** Optional v11 concrete physical number comparison badge anchored over bright footage before X-ray wipe. */
  metricBadge?: { from: string; to: string; label?: string };
  /** v12.4: Optional start offset in seconds for reused vertical B-roll. */
  startFromSec?: number;
  vertical?: true;
};

/**
 * Blueprint Earth v10 First-Class 9:16 Shorts Pattern-Interrupt Hook (0-4.5s / 0-135f).
 * Phase A (f0-54): Daylight HD footage + animated Living Blueprint X-ray scan-line wipe
 *                  OR split-tension counter slam inside SAFE_9X16.
 * Phase B (f54-108): Snap-zoom + crimson ForceVector & CalloutTag locking onto the paradox,
 *                    backed by crisp short micro-foley hits (breaker_snap.wav & sub_drop.wav).
 */
export const ShortsParadoxHookV10: React.FC<ShortsParadoxHookV10Props> = ({
  videoSrc,
  imageSrc,
  blueprintOverlaySvg,
  headline,
  eyebrow = "ENGINEERING PARADOX",
  forceLabel = "FAILURE POINT",
  targetX = 560,
  targetY = 880,
  variant = "xray-wipe",
  counterFrom = "100%",
  counterTo = "0.0%",
  stickerSrc,
  metricBadge,
  startFromSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stickerPop = spring({ frame, fps, config: { damping: 14, stiffness: 190, mass: 0.72 } });
  const badgeFlip = frame >= 30;

  // Phase A (f0-36): brisk scan wipe or split tension reveal (finishes cleanly before midpoint still)
  const wipePct = interpolate(frame, [4, 34], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const headEnter = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Phase B (f42-135): snap zoom onto the contradiction with gentle continuing drift
  const snapZoom = interpolate(frame, [42, 64, 135], [1.0, 1.1, 1.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const originX = `${Math.round((targetX / 1080) * 100)}%`;
  const originY = `${Math.round((targetY / 1920) * 100)}%`;
  const showPhaseB = frame >= 40;
  const counterFlip = frame >= 32;

  return (
    <AbsoluteFill data-world="shorts-paradox-hook" style={{ backgroundColor: V10_COLORS.paperEdge, overflow: "hidden" }}>
      {/* Frame-0 punch + Phase-B contradiction lock micro-foley */}
      <Sequence from={0} durationInFrames={24}>
        <Audio src={staticFile("audio/sfx/breaker_snap.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={52} durationInFrames={36}>
        <Audio src={staticFile("audio/sfx/sub_drop.wav")} volume={0.16} />
      </Sequence>

      <AbsoluteFill style={{ transform: `scale(${snapZoom})`, transformOrigin: `${originX} ${originY}` }}>
        {/* Base Layer: Real-world HD proof */}
        <CinemaMediaPlate
          videoSrc={videoSrc}
          imageSrc={imageSrc}
          lightingMode="daylight"
          preset="dolly-in"
          seed="v10-short-hook"
          startFromSec={startFromSec}
        />

        {/* Subtle contrast scrim strictly in top header band so white headline pops */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 540,
            background: "linear-gradient(to bottom, rgba(10,31,58,0.82) 0%, rgba(10,31,58,0.38) 65%, rgba(10,31,58,0) 100%)",
            pointerEvents: "none",
          }}
        />

        {/* Pattern-Interrupt X-Ray CAD Overlay */}
        <AbsoluteFill
          style={{
            clipPath:
              wipePct >= 99.5
                ? "none"
                : variant === "xray-wipe"
                  ? `inset(0 ${Math.max(0, 100 - wipePct)}% 0 0)`
                  : `inset(${Math.max(0, 50 - wipePct * 0.5)}% 0 ${Math.max(0, 50 - wipePct * 0.5)}% 0)`,
            opacity: variant === "xray-wipe" ? 0.8 : 0.86,
            pointerEvents: "none",
          }}
        >
          <BlueprintPaper vertical showFrame={false}>
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {blueprintOverlaySvg}
            </div>
          </BlueprintPaper>
        </AbsoluteFill>

        {/* Bright laser scan-line during Phase A X-ray wipe */}
        {variant === "xray-wipe" && frame >= 4 && frame < 34 && (
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: `${wipePct}%`,
              width: 4,
              backgroundColor: V10_COLORS.line,
              boxShadow: `0 0 18px ${V10_COLORS.line}`,
              pointerEvents: "none",
            }}
          />
        )}
      </AbsoluteFill>

      {/* Top headline inside SAFE_9X16 (never touches bottom karaoke9x16 subtitle band) */}
      <div
        style={{
          position: "absolute",
          top: SAFE_9X16.top - 96,
          left: SAFE_9X16.left,
          right: SAFE_9X16.right,
          opacity: headEnter,
          transform: `translateY(${(1 - headEnter) * 20}px)`,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: V10_COLORS.crimsonPillBg,
            color: V10_COLORS.crimsonPillText,
            fontFamily: V10_FONTS.mono,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: "0.10em",
            padding: "6px 12px",
          }}
        >
          {formatBlueprintCaps(eyebrow)}
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: V10_FONTS.condensed,
            fontSize: 82,
            fontWeight: 700,
            lineHeight: 0.92,
            color: V10_COLORS.line,
            textShadow: "0 4px 18px rgba(6,11,21,0.72)",
          }}
        >
          {formatBlueprintCaps(headline)}
        </div>
      </div>

      {/* Optional v11 Concrete Object Sticker + Physical Number Badge (Phase A anchor before X-ray wipe locks; suppressed on split-tension to prevent collision) */}
      {variant !== "split-tension" && (stickerSrc || metricBadge) && (
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            right: SAFE_9X16.right,
            bottom: SAFE_9X16.bottom + 210,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            opacity: Math.min(1, stickerPop * 1.4),
            transform: `translate3d(0, ${((1 - stickerPop) * 20).toFixed(1)}px, 0)`,
            pointerEvents: "none",
          }}
        >
          {stickerSrc && (
            <Img
              src={staticFile(stickerSrc)}
              style={{
                width: 210,
                height: 210,
                objectFit: "contain",
                filter: "drop-shadow(0 14px 20px rgba(6,11,21,0.58))",
              }}
            />
          )}
          {metricBadge && (
            <div
              style={{
                flex: 1,
                background: "rgba(10,31,58,0.92)",
                border: `2px solid ${badgeFlip ? V10_COLORS.crimsonPillBg : V10_COLORS.brass}`,
                padding: "14px 18px",
              }}
            >
              <div style={{ fontFamily: V10_FONTS.mono, fontSize: 13, fontWeight: 700, color: V10_COLORS.lineMuted, letterSpacing: "0.08em" }}>
                {formatBlueprintCaps(metricBadge.label ?? "MEASURED SHIFT")}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 6 }}>
                <span style={{ fontFamily: V10_FONTS.condensed, fontSize: 44, fontWeight: 700, color: V10_COLORS.lineMuted }}>
                  {metricBadge.from}
                </span>
                <span style={{ fontFamily: V10_FONTS.mono, fontSize: 24, fontWeight: 700, color: V10_COLORS.brass }}>→</span>
                <span
                  style={
                    badgeFlip
                      ? {
                          fontFamily: V10_FONTS.condensed,
                          fontSize: 48,
                          fontWeight: 700,
                          lineHeight: 1.08,
                          backgroundColor: V10_COLORS.crimsonPillBg,
                          color: V10_COLORS.crimsonPillText,
                          padding: "2px 12px",
                          borderRadius: 4,
                        }
                      : { fontFamily: V10_FONTS.condensed, fontSize: 52, fontWeight: 700, color: V10_COLORS.line }
                  }
                >
                  {metricBadge.to}
                </span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Optional Split-Tension counter slam card (kept well above karaoke9x16 bottom band) */}
      {variant === "split-tension" && (
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            right: SAFE_9X16.right,
            bottom: SAFE_9X16.bottom + 215,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
            pointerEvents: "none",
          }}
        >
          <div style={{ background: "rgba(10,31,58,0.88)", border: `${V10_STROKE.hairline}px solid ${V10_COLORS.lineMuted}`, padding: "14px 18px" }}>
            <div style={{ fontFamily: V10_FONTS.mono, fontSize: 13, color: V10_COLORS.lineMuted }}>EXPECTED</div>
            <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 54, fontWeight: 700, color: V10_COLORS.line }}>{counterFrom}</div>
          </div>
          <div style={{ background: counterFlip ? V10_COLORS.crimsonPillBg : "rgba(10,31,58,0.92)", border: `2px solid ${counterFlip ? "#FFFFFF" : V10_COLORS.lineMuted}`, padding: "14px 18px" }}>
            <div style={{ fontFamily: V10_FONTS.mono, fontSize: 13, fontWeight: 700, color: counterFlip ? "#FFFFFF" : V10_COLORS.lineMuted }}>REALITY</div>
            <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 54, fontWeight: 700, color: "#FFFFFF" }}>{counterTo}</div>
          </div>
        </div>
      )}

      {/* Phase B (f54-108): crimson ForceVector & safe-side CalloutTag (never clips Shorts right rail; skipped when forceLabel is empty) */}
      {showPhaseB && Boolean(forceLabel && forceLabel.trim()) && (() => {
        const boxOnLeft = targetX > 500;
        const safeBoxX = boxOnLeft
          ? Math.max(SAFE_9X16.left + 260, targetX - 180)
          : Math.min(1080 - SAFE_9X16.right - 260, targetX + 180);
        return (
          <>
            <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
              <ForceVector
                x1={Math.max(SAFE_9X16.left + 40, targetX - 220)}
                y1={Math.max(420, targetY - 190)}
                x2={targetX}
                y2={targetY}
                accent
                startFrame={50}
                durFrames={16}
                fontSize={22}
              />
            </svg>
            <CalloutTag
              anchorX={targetX}
              anchorY={targetY}
              boxX={safeBoxX}
              boxY={Math.min(1920 - SAFE_9X16.bottom - 120, targetY + 120)}
              text={forceLabel}
              accent
              startFrame={56}
              durFrames={14}
            />
          </>
        );
      })()}
    </AbsoluteFill>
  );
};
