import React from "react";
import { AbsoluteFill, Series } from "remotion";
import timeline from "../../data/ep07_timeline.json";
import { Ep07Chapter01 } from "./Ep07Chapter01";
import { Ep07Chapter02 } from "./Ep07Chapter02";
import { Ep07Chapter03 } from "./Ep07Chapter03";
import { Ep07Chapter04 } from "./Ep07Chapter04";
import { Ep07Chapter05 } from "./Ep07Chapter05";
import { Ep07Chapter06 } from "./Ep07Chapter06";

const CHAPTER_COMPONENTS: Record<string, React.FC<{ standalone?: boolean }>> = {
  ch01: Ep07Chapter01,
  ch02: Ep07Chapter02,
  ch03: Ep07Chapter03,
  ch04: Ep07Chapter04,
  ch05: Ep07Chapter05,
  ch06: Ep07Chapter06,
};

export const Ep07Master16x9: React.FC = () => {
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
