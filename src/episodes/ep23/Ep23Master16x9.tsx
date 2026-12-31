import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { V10_COLORS } from "../../components/v10";
import { getEp23Chapter } from "./ep23Data";
import { Ep23Chapter01 } from "./Ep23Chapter01";
import { Ep23Chapter02 } from "./Ep23Chapter02";
import { Ep23Chapter03 } from "./Ep23Chapter03";
import { Ep23Chapter04 } from "./Ep23Chapter04";
import { Ep23Chapter05 } from "./Ep23Chapter05";
import { Ep23Chapter06 } from "./Ep23Chapter06";

export const Ep23Master16x9: React.FC = () => {
  const ch01 = getEp23Chapter("ch01");
  const ch02 = getEp23Chapter("ch02");
  const ch03 = getEp23Chapter("ch03");
  const ch04 = getEp23Chapter("ch04");
  const ch05 = getEp23Chapter("ch05");
  const ch06 = getEp23Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep23Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep23Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep23Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep23Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep23Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep23Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
