import React from "react";
import { AbsoluteFill, Series } from "remotion";
import timeline from "../../data/ep09_timeline.json";
import { Ep09Chapter01 } from "./Ep09Chapter01";
import { Ep09Chapter02 } from "./Ep09Chapter02";
import { Ep09Chapter03 } from "./Ep09Chapter03";
import { Ep09Chapter04 } from "./Ep09Chapter04";
import { Ep09Chapter05 } from "./Ep09Chapter05";
import { Ep09Chapter06 } from "./Ep09Chapter06";

const CHAPTER_COMPONENTS: Record<string, React.FC<{ standalone?: boolean }>> = {
  ch01: Ep09Chapter01,
  ch02: Ep09Chapter02,
  ch03: Ep09Chapter03,
  ch04: Ep09Chapter04,
  ch05: Ep09Chapter05,
  ch06: Ep09Chapter06,
};

export const Ep09Master16x9: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#090D14" }}>
      <Series>
        {timeline.chapters.map((ch) => {
          const Comp = CHAPTER_COMPONENTS[ch.id];
          return (
            <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}>
              <Comp standalone={true} />
            </Series.Sequence>
          );
        })}
      </Series>
    </AbsoluteFill>
  );
};
