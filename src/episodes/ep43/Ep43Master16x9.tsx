import React from "react";
import { AbsoluteFill, Series } from "remotion";
import timelineRaw from "../../data/ep43_timeline.json";
import { createEp43TimelineHelpers } from "./ep43Data";
import { Ep43Chapter01 } from "./Ep43Chapter01";
import { Ep43Chapter02 } from "./Ep43Chapter02";
import { Ep43Chapter03 } from "./Ep43Chapter03";
import { Ep43Chapter04 } from "./Ep43Chapter04";
import { Ep43Chapter05 } from "./Ep43Chapter05";
import { Ep43Chapter06 } from "./Ep43Chapter06";

const { getEp43Chapter } = createEp43TimelineHelpers(timelineRaw);

export const Ep43Master16x9: React.FC = () => {
  const ch01 = getEp43Chapter("ch01");
  const ch02 = getEp43Chapter("ch02");
  const ch03 = getEp43Chapter("ch03");
  const ch04 = getEp43Chapter("ch04");
  const ch05 = getEp43Chapter("ch05");
  const ch06 = getEp43Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F3E7E" }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep43Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep43Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep43Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep43Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep43Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep43Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
