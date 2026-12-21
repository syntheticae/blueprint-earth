import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { computeMicroSfxFrames } from "../../lib/autoBeatTimeline";

/**
 * Blueprint Earth v8.3 Audio Bed for Ep14 (Deep Geothermal Plasma Drilling — 1 MW Gyrotron):
 *   1. Continuous 256kbps Gemini Charon narration aligned via faster-whisper (1.0)
 *   2. v8 Multi-section dynamic BGM with pre-climax breath dip & beat-boundary accents (0.27)
 *   3. Opening sting + macro beat-transition SFX
 *   4. Rhythmic ~4s micro-SFX texture cues safely buffered from transitions
 */
export const Ep14AudioBed: React.FC<{
  narrationFile: string;
  bgmFile: string;
  sequenceDurations: number[];
  transitionFrames: number;
  transitionTriggers: number[];
  macroSfxFiles?: string[];
  microIntervalFrames?: number;
  bgmVolume?: number;
  openingSting?: string;
}> = ({
  narrationFile,
  bgmFile,
  sequenceDurations,
  transitionFrames,
  transitionTriggers,
  macroSfxFiles = [
    "audio/sfx/whip.wav",
    "audio/sfx/metal_clank.wav",
    "audio/sfx/sub_drop.wav",
    "audio/sfx/whoosh.wav",
    "audio/sfx/chapter_sting.wav",
  ],
  microIntervalFrames = 120,
  bgmVolume = 0.27,
  openingSting = "audio/sfx/chapter_sting.wav",
}) => {
  const microCues = computeMicroSfxFrames(sequenceDurations, transitionFrames, {
    targetIntervalFrames: microIntervalFrames,
    minGuardFrames: 36,
  });

  return (
    <>
      <Audio src={staticFile(narrationFile)} volume={1.0} />
      <Audio src={staticFile(bgmFile)} volume={bgmVolume} />
      <Sequence from={0} durationInFrames={46}>
        <Audio src={staticFile(openingSting)} volume={0.44} />
      </Sequence>
      {transitionTriggers.map((tr, i) => (
        <Sequence key={`macro-${i}`} from={tr} durationInFrames={36}>
          <Audio src={staticFile(macroSfxFiles[i % macroSfxFiles.length])} volume={0.4} />
        </Sequence>
      ))}
      {microCues.map((cue, idx) => (
        <Sequence key={`micro-${idx}`} from={cue.frame} durationInFrames={28}>
          <Audio src={staticFile(cue.file)} volume={Number((cue.volume * 0.44).toFixed(3))} />
        </Sequence>
      ))}
    </>
  );
};
