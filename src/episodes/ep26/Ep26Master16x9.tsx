import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { V10_COLORS } from "../../components/v10";
import { getEp26Chapter } from "./ep26Data";
import { Ep26Chapter01 } from "./Ep26Chapter01";
import { Ep26Chapter02 } from "./Ep26Chapter02";
import { Ep26Chapter03 } from "./Ep26Chapter03";
import { Ep26Chapter04 } from "./Ep26Chapter04";
import { Ep26Chapter05 } from "./Ep26Chapter05";
import { Ep26Chapter06 } from "./Ep26Chapter06";

export const Ep26Master16x9: React.FC = () => {
  const ch01 = getEp26Chapter("ch01");
  const ch02 = getEp26Chapter("ch02");
  const ch03 = getEp26Chapter("ch03");
  const ch04 = getEp26Chapter("ch04");
  const ch05 = getEp26Chapter("ch05");
  const ch06 = getEp26Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep26Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep26Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep26Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep26Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep26Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep26Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
