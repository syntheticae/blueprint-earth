import React from "react";
import { AbsoluteFill, Series } from "remotion";
import timeline from "../../data/ep06_timeline.json";
import { Ep06Chapter01 } from "./Ep06Chapter01";
import { Ep06Chapter02 } from "./Ep06Chapter02";
import { Ep06Chapter03 } from "./Ep06Chapter03";
import { Ep06Chapter04 } from "./Ep06Chapter04";
import { Ep06Chapter05 } from "./Ep06Chapter05";
import { Ep06Chapter06 } from "./Ep06Chapter06";

const CHAPTER_COMPONENTS: Record<string, React.FC<{ standalone?: boolean }>> = {
  ch01: Ep06Chapter01,
  ch02: Ep06Chapter02,
  ch03: Ep06Chapter03,
  ch04: Ep06Chapter04,
  ch05: Ep06Chapter05,
  ch06: Ep06Chapter06,
};

export const Ep06Master16x9: React.FC = () => {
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
