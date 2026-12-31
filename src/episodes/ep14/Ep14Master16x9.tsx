import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { EP14_TIMELINE } from "./ep14Data";
import { Ep14Chapter01 } from "./Ep14Chapter01";
import { Ep14Chapter02 } from "./Ep14Chapter02";
import { Ep14Chapter03 } from "./Ep14Chapter03";
import { Ep14Chapter04 } from "./Ep14Chapter04";
import { Ep14Chapter05 } from "./Ep14Chapter05";
import { Ep14Chapter06 } from "./Ep14Chapter06";

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01: Ep14Chapter01,
  ch02: Ep14Chapter02,
  ch03: Ep14Chapter03,
  ch04: Ep14Chapter04,
  ch05: Ep14Chapter05,
  ch06: Ep14Chapter06,
};

export const Ep14Master16x9: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#142B47" }}>
      <Series>
        {EP14_TIMELINE.chapters.map((ch) => {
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
