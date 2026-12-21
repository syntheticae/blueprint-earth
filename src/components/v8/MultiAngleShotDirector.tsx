import React from "react";
import { AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL } from "../../design/tokens";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export type DirectedShotSpec = {
  id: string;
  /** Local start frame inside the beat (ideally anchored via findWordFrame() or computeSubShots()). */
  startFrame: number;
  /** Optional subtle visual accent on shot entry (zero CSS blur!). */
  cutAccent?: "flash" | "punch" | "none";
  /** Shot renderer (its internal useCurrentFrame() starts cleanly at 0!). */
  render: () => React.ReactNode;
};

const DirectedShotWrapper: React.FC<{
  accent: "flash" | "punch" | "none";
  isFirst: boolean;
  children: React.ReactNode;
}> = ({ accent, isFirst, children }) => {
  const frame = useCurrentFrame();
  const flashOp =
    !isFirst && accent === "flash" ? interpolate(frame, [0, 4], [0.34, 0], CLAMP) : 0;
  const punchScale =
    !isFirst && accent === "punch"
      ? interpolate(frame, [0, 8], [1.045, 1.0], { ...CLAMP, easing: Easing.out(Easing.cubic) })
      : 1.0;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: punchScale !== 1 ? `scale(${punchScale.toFixed(4)})` : undefined,
          transformOrigin: "50% 50%",
        }}
      >
        {children}
      </AbsoluteFill>
      {flashOp > 0.01 && (
        <AbsoluteFill
          style={{
            backgroundColor: `rgba(244, 241, 234, ${flashOp.toFixed(3)})`,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/**
 * Blueprint Earth v8.2 — Multi-Angle Shot Director.
 *
 * Guarantees ZERO >7.5s voiceover-only static holds by interleaving heterogeneous visual angles
 * (daylight 4K B-roll <-> SplitScreenEvidence <-> Simulator Zoom <-> KineticMatchCutCard <-> Tour)
 * inside a single macro beat, resetting child Sequences cleanly on exact word-synced boundaries.
 */
export const MultiAngleShotDirector: React.FC<{
  shots: DirectedShotSpec[];
}> = ({ shots }) => {
  const { durationInFrames } = useVideoConfig();
  if (!shots.length) {
    return <AbsoluteFill style={{ backgroundColor: EDITORIAL.blueprintNavy }} />;
  }

  const ordered = [...shots].sort((a, b) => a.startFrame - b.startFrame);
  const resolved: Array<{ from: number; dur: number; shot: DirectedShotSpec }> = [];

  for (let i = 0; i < ordered.length; i++) {
    const start = i === 0 ? 0 : Math.max(1, Math.min(durationInFrames - 1, Math.round(ordered[i].startFrame)));
    const nextStart =
      i + 1 < ordered.length
        ? Math.max(start + 1, Math.min(durationInFrames, Math.round(ordered[i + 1].startFrame)))
        : durationInFrames;
    const dur = Math.max(1, nextStart - start);
    if (start < durationInFrames) {
      resolved.push({ from: start, dur, shot: ordered[i] });
    }
  }

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {resolved.map((entry, idx) => (
        <Sequence key={`${entry.shot.id}-${idx}`} from={entry.from} durationInFrames={entry.dur}>
          <DirectedShotWrapper accent={entry.shot.cutAccent ?? "punch"} isFirst={idx === 0}>
            {entry.shot.render()}
          </DirectedShotWrapper>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
