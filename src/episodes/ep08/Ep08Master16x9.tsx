import React from "react";
import { AbsoluteFill, Series } from "remotion";
import timeline from "../../data/ep08_timeline.json";
import { Ep08Chapter01 } from "./Ep08Chapter01";
import { Ep08Chapter02 } from "./Ep08Chapter02";
import { Ep08Chapter03 } from "./Ep08Chapter03";
import { Ep08Chapter04 } from "./Ep08Chapter04";
import { Ep08Chapter05 } from "./Ep08Chapter05";
import { Ep08Chapter06 } from "./Ep08Chapter06";

const CHAPTER_COMPONENTS: Record<string, React.FC<{ standalone?: boolean }>> = {
  ch01: Ep08Chapter01,
  ch02: Ep08Chapter02,
  ch03: Ep08Chapter03,
  ch04: Ep08Chapter04,
  ch05: Ep08Chapter05,
  ch06: Ep08Chapter06,
};

export const Ep08Master16x9: React.FC = () => {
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
