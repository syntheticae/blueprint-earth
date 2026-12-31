import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { getEp30Chapter } from "./ep30Data";
import { Ep30Chapter01 } from "./Ep30Chapter01";
import { Ep30Chapter02 } from "./Ep30Chapter02";
import { Ep30Chapter03 } from "./Ep30Chapter03";
import { Ep30Chapter04 } from "./Ep30Chapter04";
import { Ep30Chapter05 } from "./Ep30Chapter05";
import { Ep30Chapter06 } from "./Ep30Chapter06";

export const Ep30Master16x9: React.FC = () => {
  const ch01 = getEp30Chapter("ch01");
  const ch02 = getEp30Chapter("ch02");
  const ch03 = getEp30Chapter("ch03");
  const ch04 = getEp30Chapter("ch04");
  const ch05 = getEp30Chapter("ch05");
  const ch06 = getEp30Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F3E7E" }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep30Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep30Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep30Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep30Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep30Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep30Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
