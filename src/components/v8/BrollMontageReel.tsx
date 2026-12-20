import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { CinemaMediaPlate, type CameraMotionPreset } from "../CinemaCameraRig";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export type MontageClipSpec = {
  videoSrc?: string;
  imageSrc: string;
  preset?: CameraMotionPreset;
  darken?: number;
  leftScrim?: boolean;
  /** Optional ultra-punchy 2-4 word display stamp (NO prose paragraphs!) */
  stamp?: string;
  /** Optional short mono eyebrow (<= 4 words) */
  eyebrow?: string;
  accent?: string;
  /** Relative weight for shot duration (default 1) */
  weight?: number;
  objectPosition?: string;
};

const DEFAULT_PRESETS: CameraMotionPreset[] = ["dolly-in", "pan-right", "dolly-out", "tension-push"];

const MontageShotTile: React.FC<{
  clip: MontageClipSpec;
  idx: number;
  vertical: boolean;
  cutFlash: boolean;
}> = ({ clip, idx, vertical, cutFlash }) => {
  const frame = useCurrentFrame();
  const flashOp = cutFlash && idx > 0 ? interpolate(frame, [0, 4], [0.42, 0], CLAMP) : 0;
  const stampOp = idx === 0 ? 1 : interpolate(frame, [4, 14], [0, 1], CLAMP);
  const stampY = idx === 0 ? 0 : interpolate(frame, [4, 14], [18, 0], CLAMP);
  const accent = clip.accent ?? EDITORIAL.oxidizedBrass;
  const textAccent = accent === EDITORIAL.signalCrimson ? EDITORIAL.crimsonText : accent;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <CinemaMediaPlate
        videoSrc={clip.videoSrc}
        imageSrc={clip.imageSrc}
        preset={clip.preset ?? DEFAULT_PRESETS[idx % DEFAULT_PRESETS.length]}
        darken={clip.darken ?? 0.34}
        leftScrim={clip.leftScrim ?? Boolean(clip.stamp)}
        lightBeam="bone"
        particles={false}
        objectPosition={clip.objectPosition ?? "center center"}
        seed={`v8-montage-${idx}`}
      />
      {clip.stamp && (
        <div
          style={{
            position: "absolute",
            left: vertical ? SAFE_9X16.left : 92,
            right: vertical ? SAFE_9X16.right : 420,
            ...(vertical ? { top: 205 } : { bottom: 168 }),
            opacity: stampOp,
            transform: `translate3d(0, ${stampY}px, 0)`,
            pointerEvents: "none",
          }}
        >
          {clip.eyebrow && (
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: vertical ? 16 : 17,
                fontWeight: 700,
                letterSpacing: 3.0,
                color: textAccent,
                textTransform: "uppercase",
                textShadow: "0 3px 16px rgba(0,0,0,0.95)",
                marginBottom: 8,
              }}
            >
              {clip.eyebrow}
            </div>
          )}
          <div
            style={{
              fontFamily: FONTS.condensed,
              fontSize: vertical ? 78 : 112,
              fontWeight: 700,
              lineHeight: 0.92,
              letterSpacing: -0.5,
              color: EDITORIAL.boneWhite,
              textTransform: "uppercase",
              textShadow: "0 12px 42px rgba(0,0,0,0.96)",
            }}
          >
            {clip.stamp}
          </div>
          <div style={{ width: 110, height: 4, backgroundColor: accent, marginTop: 12 }} />
        </div>
      )}
      {flashOp > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: `rgba(244, 241, 234, ${flashOp})`, pointerEvents: "none" }} />
      )}
    </AbsoluteFill>
  );
};

/**
 * Blueprint Earth v8 — Multi-Clip Documentary B-Roll Montage Reel.
 *
 * Eliminates 18-second single-clip looping by rapidly sequencing 2-4 distinct HD clips/plates
 * (3-5s each) inside a single narrative beat with punchy kinetic 2-4 word stamps and zero dashboard chrome.
 */
export const BrollMontageReel: React.FC<{
  clips: MontageClipSpec[];
  vertical?: boolean;
  cutFlash?: boolean;
}> = ({ clips, vertical = false, cutFlash = true }) => {
  const { durationInFrames } = useVideoConfig();
  if (!clips.length) {
    return <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian }} />;
  }

  const totalWeight = clips.reduce((acc, c) => acc + Math.max(0.25, c.weight ?? 1), 0);
  const spans: Array<{ from: number; dur: number; clip: MontageClipSpec }> = [];
  let cursor = 0;

  clips.forEach((clip, idx) => {
    const isLast = idx === clips.length - 1;
    const rawDur = isLast
      ? Math.max(1, durationInFrames - cursor)
      : Math.max(24, Math.round((Math.max(0.25, clip.weight ?? 1) / totalWeight) * durationInFrames));
    const clampedDur = Math.max(1, Math.min(rawDur, durationInFrames - cursor));
    spans.push({ from: cursor, dur: clampedDur, clip });
    cursor += clampedDur;
  });

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {spans.map((s, idx) => (
        <Sequence key={idx} from={s.from} durationInFrames={s.dur}>
          <MontageShotTile clip={s.clip} idx={idx} vertical={vertical} cutFlash={cutFlash} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
