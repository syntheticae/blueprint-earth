import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { getEp17Chapter } from "./ep17Data";
import { Ep17Chapter01 } from "./Ep17Chapter01";
import { Ep17Chapter02 } from "./Ep17Chapter02";
import { Ep17Chapter03 } from "./Ep17Chapter03";
import { Ep17Chapter04 } from "./Ep17Chapter04";
import { Ep17Chapter05 } from "./Ep17Chapter05";
import { Ep17Chapter06 } from "./Ep17Chapter06";

export const Ep17Master16x9: React.FC = () => {
  const ch01 = getEp17Chapter("ch01");
  const ch02 = getEp17Chapter("ch02");
  const ch03 = getEp17Chapter("ch03");
  const ch04 = getEp17Chapter("ch04");
  const ch05 = getEp17Chapter("ch05");
  const ch06 = getEp17Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: "#0E2A4D" }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep17Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep17Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep17Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep17Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep17Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep17Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
