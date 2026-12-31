import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { V10_COLORS } from "../../components/v10";
import { getEp21Chapter } from "./ep21Data";
import { Ep21Chapter01 } from "./Ep21Chapter01";
import { Ep21Chapter02 } from "./Ep21Chapter02";
import { Ep21Chapter03 } from "./Ep21Chapter03";
import { Ep21Chapter04 } from "./Ep21Chapter04";
import { Ep21Chapter05 } from "./Ep21Chapter05";
import { Ep21Chapter06 } from "./Ep21Chapter06";

export const Ep21Master16x9: React.FC = () => {
  const ch01 = getEp21Chapter("ch01");
  const ch02 = getEp21Chapter("ch02");
  const ch03 = getEp21Chapter("ch03");
  const ch04 = getEp21Chapter("ch04");
  const ch05 = getEp21Chapter("ch05");
  const ch06 = getEp21Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep21Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep21Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep21Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep21Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep21Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep21Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
