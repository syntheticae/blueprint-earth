import React from "react";
import { AbsoluteFill, Series } from "remotion";
import timeline from "../../data/ep02_timeline.json";
import { Ep02Chapter01 } from "./Ep02Chapter01";
import { Ep02Chapter02 } from "./Ep02Chapter02";
import { Ep02Chapter03 } from "./Ep02Chapter03";
import { Ep02Chapter04 } from "./Ep02Chapter04";
import { Ep02Chapter05 } from "./Ep02Chapter05";
import { Ep02Chapter06 } from "./Ep02Chapter06";

const CHAPTER_COMPONENTS: Record<string, React.FC<{ standalone?: boolean }>> = {
  ch01: Ep02Chapter01,
  ch02: Ep02Chapter02,
  ch03: Ep02Chapter03,
  ch04: Ep02Chapter04,
  ch05: Ep02Chapter05,
  ch06: Ep02Chapter06,
};

export const Ep02Master16x9: React.FC = () => {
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
