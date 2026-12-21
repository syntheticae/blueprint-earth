import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { EP13_TIMELINE } from "./ep13Data";
import { Ep13Chapter01 } from "./Ep13Chapter01";
import { Ep13Chapter02 } from "./Ep13Chapter02";
import { Ep13Chapter03 } from "./Ep13Chapter03";
import { Ep13Chapter04 } from "./Ep13Chapter04";
import { Ep13Chapter05 } from "./Ep13Chapter05";
import { Ep13Chapter06 } from "./Ep13Chapter06";

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01: Ep13Chapter01,
  ch02: Ep13Chapter02,
  ch03: Ep13Chapter03,
  ch04: Ep13Chapter04,
  ch05: Ep13Chapter05,
  ch06: Ep13Chapter06,
};

export const Ep13Master16x9: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#142B47" }}>
      <Series>
        {EP13_TIMELINE.chapters.map((ch) => {
          const Comp = CHAPTER_COMPONENTS[ch.id];
          return (
            <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}>
              <Comp />
            </Series.Sequence>
          );
        })}
      </Series>
    </AbsoluteFill>
  );
};
