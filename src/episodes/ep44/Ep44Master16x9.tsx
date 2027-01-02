import React from "react";
import { AbsoluteFill, Series } from "remotion";
import timelineRaw from "../../data/ep44_timeline.json";
import { createEp44TimelineHelpers } from "./ep44Data";
import { Ep44Chapter01 } from "./Ep44Chapter01";
import { Ep44Chapter02 } from "./Ep44Chapter02";
import { Ep44Chapter03 } from "./Ep44Chapter03";
import { Ep44Chapter04 } from "./Ep44Chapter04";
import { Ep44Chapter05 } from "./Ep44Chapter05";
import { Ep44Chapter06 } from "./Ep44Chapter06";

const { getEp44Chapter } = createEp44TimelineHelpers(timelineRaw);

export const Ep44Master16x9: React.FC = () => {
  const ch01 = getEp44Chapter("ch01");
  const ch02 = getEp44Chapter("ch02");
  const ch03 = getEp44Chapter("ch03");
  const ch04 = getEp44Chapter("ch04");
  const ch05 = getEp44Chapter("ch05");
  const ch06 = getEp44Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F3E7E" }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep44Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep44Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep44Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep44Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep44Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep44Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
