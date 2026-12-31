import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { V10_COLORS } from "../../components/v10";
import { getEp18Chapter } from "./ep18Data";
import { Ep18Chapter01 } from "./Ep18Chapter01";
import { Ep18Chapter02 } from "./Ep18Chapter02";
import { Ep18Chapter03 } from "./Ep18Chapter03";
import { Ep18Chapter04 } from "./Ep18Chapter04";
import { Ep18Chapter05 } from "./Ep18Chapter05";
import { Ep18Chapter06 } from "./Ep18Chapter06";

export const Ep18Master16x9: React.FC = () => {
  const ch01 = getEp18Chapter("ch01");
  const ch02 = getEp18Chapter("ch02");
  const ch03 = getEp18Chapter("ch03");
  const ch04 = getEp18Chapter("ch04");
  const ch05 = getEp18Chapter("ch05");
  const ch06 = getEp18Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep18Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep18Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep18Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep18Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep18Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep18Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
