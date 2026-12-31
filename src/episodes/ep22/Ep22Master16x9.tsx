import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { V10_COLORS } from "../../components/v10";
import { getEp22Chapter } from "./ep22Data";
import { Ep22Chapter01 } from "./Ep22Chapter01";
import { Ep22Chapter02 } from "./Ep22Chapter02";
import { Ep22Chapter03 } from "./Ep22Chapter03";
import { Ep22Chapter04 } from "./Ep22Chapter04";
import { Ep22Chapter05 } from "./Ep22Chapter05";
import { Ep22Chapter06 } from "./Ep22Chapter06";

export const Ep22Master16x9: React.FC = () => {
  const ch01 = getEp22Chapter("ch01");
  const ch02 = getEp22Chapter("ch02");
  const ch03 = getEp22Chapter("ch03");
  const ch04 = getEp22Chapter("ch04");
  const ch05 = getEp22Chapter("ch05");
  const ch06 = getEp22Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep22Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep22Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep22Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep22Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep22Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep22Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
