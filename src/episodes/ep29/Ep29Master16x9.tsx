import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { getEp29Chapter } from "./ep29Data";
import { Ep29Chapter01 } from "./Ep29Chapter01";
import { Ep29Chapter02 } from "./Ep29Chapter02";
import { Ep29Chapter03 } from "./Ep29Chapter03";
import { Ep29Chapter04 } from "./Ep29Chapter04";
import { Ep29Chapter05 } from "./Ep29Chapter05";
import { Ep29Chapter06 } from "./Ep29Chapter06";

export const Ep29Master16x9: React.FC = () => {
  const ch01 = getEp29Chapter("ch01");
  const ch02 = getEp29Chapter("ch02");
  const ch03 = getEp29Chapter("ch03");
  const ch04 = getEp29Chapter("ch04");
  const ch05 = getEp29Chapter("ch05");
  const ch06 = getEp29Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F3E7E" }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep29Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep29Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep29Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep29Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep29Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep29Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
