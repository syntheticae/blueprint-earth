import React from "react";
import { AbsoluteFill, Series } from "remotion";
import timeline from "../../data/ep03_timeline.json";
import { Ep03Chapter01 } from "./Ep03Chapter01";
import { Ep03Chapter02 } from "./Ep03Chapter02";
import { Ep03Chapter03 } from "./Ep03Chapter03";
import { Ep03Chapter04 } from "./Ep03Chapter04";
import { Ep03Chapter05 } from "./Ep03Chapter05";
import { Ep03Chapter06 } from "./Ep03Chapter06";

const CHAPTER_COMPONENTS: Record<string, React.FC<{ standalone?: boolean }>> = {
  ch01: Ep03Chapter01,
  ch02: Ep03Chapter02,
  ch03: Ep03Chapter03,
  ch04: Ep03Chapter04,
  ch05: Ep03Chapter05,
  ch06: Ep03Chapter06,
};

export const Ep03Master16x9: React.FC = () => {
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
