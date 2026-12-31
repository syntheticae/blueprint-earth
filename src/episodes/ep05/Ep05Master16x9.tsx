import React from "react";
import { AbsoluteFill, Series } from "remotion";
import timeline from "../../data/ep05_timeline.json";
import { Ep05Chapter01 } from "./Ep05Chapter01";
import { Ep05Chapter02 } from "./Ep05Chapter02";
import { Ep05Chapter03 } from "./Ep05Chapter03";
import { Ep05Chapter04 } from "./Ep05Chapter04";
import { Ep05Chapter05 } from "./Ep05Chapter05";
import { Ep05Chapter06 } from "./Ep05Chapter06";

const CHAPTER_COMPONENTS: Record<string, React.FC<{ standalone?: boolean }>> = {
  ch01: Ep05Chapter01,
  ch02: Ep05Chapter02,
  ch03: Ep05Chapter03,
  ch04: Ep05Chapter04,
  ch05: Ep05Chapter05,
  ch06: Ep05Chapter06,
};

export const Ep05Master16x9: React.FC = () => {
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
