import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { V10_COLORS } from "../../components/v10";
import { getEp25Chapter } from "./ep25Data";
import { Ep25Chapter01 } from "./Ep25Chapter01";
import { Ep25Chapter02 } from "./Ep25Chapter02";
import { Ep25Chapter03 } from "./Ep25Chapter03";
import { Ep25Chapter04 } from "./Ep25Chapter04";
import { Ep25Chapter05 } from "./Ep25Chapter05";
import { Ep25Chapter06 } from "./Ep25Chapter06";

export const Ep25Master16x9: React.FC = () => {
  const ch01 = getEp25Chapter("ch01");
  const ch02 = getEp25Chapter("ch02");
  const ch03 = getEp25Chapter("ch03");
  const ch04 = getEp25Chapter("ch04");
  const ch05 = getEp25Chapter("ch05");
  const ch06 = getEp25Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep25Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep25Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep25Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep25Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep25Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep25Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
