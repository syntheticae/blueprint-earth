import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { V10_COLORS } from "../../components/v10";
import { getEp20Chapter } from "./ep20Data";
import { Ep20Chapter01 } from "./Ep20Chapter01";
import { Ep20Chapter02 } from "./Ep20Chapter02";
import { Ep20Chapter03 } from "./Ep20Chapter03";
import { Ep20Chapter04 } from "./Ep20Chapter04";
import { Ep20Chapter05 } from "./Ep20Chapter05";
import { Ep20Chapter06 } from "./Ep20Chapter06";

export const Ep20Master16x9: React.FC = () => {
  const ch01 = getEp20Chapter("ch01");
  const ch02 = getEp20Chapter("ch02");
  const ch03 = getEp20Chapter("ch03");
  const ch04 = getEp20Chapter("ch04");
  const ch05 = getEp20Chapter("ch05");
  const ch06 = getEp20Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep20Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep20Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep20Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep20Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep20Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep20Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
