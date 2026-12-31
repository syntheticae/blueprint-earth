import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { EDITORIAL } from "../../design/tokens";
import { Ep10Chapter01 } from "./Ep10Chapter01";
import { Ep10Chapter02 } from "./Ep10Chapter02";
import { Ep10Chapter03 } from "./Ep10Chapter03";
import { Ep10Chapter04 } from "./Ep10Chapter04";
import { Ep10Chapter05 } from "./Ep10Chapter05";
import { Ep10Chapter06 } from "./Ep10Chapter06";
import timeline from "../../data/ep10_timeline.json";

const CHAPTER_COMPONENTS: Record<string, React.FC<{ standalone?: boolean }>> = {
  ch01: Ep10Chapter01,
  ch02: Ep10Chapter02,
  ch03: Ep10Chapter03,
  ch04: Ep10Chapter04,
  ch05: Ep10Chapter05,
  ch06: Ep10Chapter06,
};

export const Ep10Master16x9: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {timeline.chapters.map((ch) => {
        const Comp = CHAPTER_COMPONENTS[ch.id];
        return (
          <Sequence key={ch.id} from={ch.masterStartFrame} durationInFrames={ch.durationFrames}>
            <Comp standalone={false} />
            <Audio src={staticFile(ch.narrationFile)} volume={1.0} />
            <Audio src={staticFile(ch.bgmFile)} volume={0.28} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
