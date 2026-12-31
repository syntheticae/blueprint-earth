import React from "react";
import { AbsoluteFill, Series } from "remotion";
import timeline from "../../data/ep04_timeline.json";
import { Ep04Chapter01 } from "./Ep04Chapter01";
import { Ep04Chapter02 } from "./Ep04Chapter02";
import { Ep04Chapter03 } from "./Ep04Chapter03";
import { Ep04Chapter04 } from "./Ep04Chapter04";
import { Ep04Chapter05 } from "./Ep04Chapter05";
import { Ep04Chapter06 } from "./Ep04Chapter06";

const CHAPTER_COMPONENTS: Record<string, React.FC<{ standalone?: boolean }>> = {
  ch01: Ep04Chapter01,
  ch02: Ep04Chapter02,
  ch03: Ep04Chapter03,
  ch04: Ep04Chapter04,
  ch05: Ep04Chapter05,
  ch06: Ep04Chapter06,
};

export const Ep04Master16x9: React.FC = () => {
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
