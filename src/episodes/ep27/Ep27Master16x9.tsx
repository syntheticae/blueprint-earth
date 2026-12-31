import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { V10_COLORS } from "../../components/v10";
import { getEp27Chapter } from "./ep27Data";
import { Ep27Chapter01 } from "./Ep27Chapter01";
import { Ep27Chapter02 } from "./Ep27Chapter02";
import { Ep27Chapter03 } from "./Ep27Chapter03";
import { Ep27Chapter04 } from "./Ep27Chapter04";
import { Ep27Chapter05 } from "./Ep27Chapter05";
import { Ep27Chapter06 } from "./Ep27Chapter06";

export const Ep27Master16x9: React.FC = () => {
  const ch01 = getEp27Chapter("ch01");
  const ch02 = getEp27Chapter("ch02");
  const ch03 = getEp27Chapter("ch03");
  const ch04 = getEp27Chapter("ch04");
  const ch05 = getEp27Chapter("ch05");
  const ch06 = getEp27Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep27Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep27Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep27Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep27Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep27Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep27Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
