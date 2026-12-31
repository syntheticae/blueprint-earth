import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { EDITORIAL } from "../../design/tokens";
import { Ep11Chapter01 } from "./Ep11Chapter01";
import { Ep11Chapter02 } from "./Ep11Chapter02";
import { Ep11Chapter03 } from "./Ep11Chapter03";
import { Ep11Chapter04 } from "./Ep11Chapter04";
import { Ep11Chapter05 } from "./Ep11Chapter05";
import { Ep11Chapter06 } from "./Ep11Chapter06";
import timeline from "../../data/ep11_timeline.json";

const CHAPTER_COMPONENTS: Record<string, React.FC<{ standalone?: boolean }>> = {
  ch01: Ep11Chapter01,
  ch02: Ep11Chapter02,
  ch03: Ep11Chapter03,
  ch04: Ep11Chapter04,
  ch05: Ep11Chapter05,
  ch06: Ep11Chapter06,
};

export const Ep11Master16x9: React.FC = () => {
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
