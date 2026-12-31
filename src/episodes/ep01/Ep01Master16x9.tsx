import React from "react";
import { AbsoluteFill, Series } from "remotion";
import timeline from "../../data/ep01_timeline.json";
import { Ep01Chapter01 } from "./Ep01Chapter01";
import { Ep01Chapter02 } from "./Ep01Chapter02";
import { Ep01Chapter03 } from "./Ep01Chapter03";
import { Ep01Chapter04 } from "./Ep01Chapter04";
import { Ep01Chapter05 } from "./Ep01Chapter05";
import { Ep01Chapter06 } from "./Ep01Chapter06";

const CHAPTER_COMPONENTS: Record<string, React.FC<{ standalone?: boolean }>> = {
  ch01: Ep01Chapter01,
  ch02: Ep01Chapter02,
  ch03: Ep01Chapter03,
  ch04: Ep01Chapter04,
  ch05: Ep01Chapter05,
  ch06: Ep01Chapter06,
};

export const Ep01Master16x9: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#060B15" }}>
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
