import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { getEp40Chapter } from "./ep40Data";
import { Ep40Chapter01 } from "./Ep40Chapter01";
import { Ep40Chapter02 } from "./Ep40Chapter02";
import { Ep40Chapter03 } from "./Ep40Chapter03";
import { Ep40Chapter04 } from "./Ep40Chapter04";
import { Ep40Chapter05 } from "./Ep40Chapter05";
import { Ep40Chapter06 } from "./Ep40Chapter06";

export const Ep40Master16x9: React.FC = () => {
  const ch01 = getEp40Chapter("ch01");
  const ch02 = getEp40Chapter("ch02");
  const ch03 = getEp40Chapter("ch03");
  const ch04 = getEp40Chapter("ch04");
  const ch05 = getEp40Chapter("ch05");
  const ch06 = getEp40Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F3E7E" }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep40Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep40Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep40Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep40Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep40Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep40Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
