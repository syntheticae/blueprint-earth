import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { EP12_TIMELINE } from "./ep12Data";
import { Ep12Chapter01 } from "./Ep12Chapter01";
import { Ep12Chapter02 } from "./Ep12Chapter02";
import { Ep12Chapter03 } from "./Ep12Chapter03";
import { Ep12Chapter04 } from "./Ep12Chapter04";
import { Ep12Chapter05 } from "./Ep12Chapter05";
import { Ep12Chapter06 } from "./Ep12Chapter06";

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01: Ep12Chapter01,
  ch02: Ep12Chapter02,
  ch03: Ep12Chapter03,
  ch04: Ep12Chapter04,
  ch05: Ep12Chapter05,
  ch06: Ep12Chapter06,
};

export const Ep12Master16x9: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#090D14" }}>
      <Series>
        {EP12_TIMELINE.chapters.map((ch) => {
          const Comp = CHAPTER_COMPONENTS[ch.id];
          return (
            <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames} name={ch.id}>
              <Comp />
            </Series.Sequence>
          );
        })}
      </Series>
    </AbsoluteFill>
  );
};
