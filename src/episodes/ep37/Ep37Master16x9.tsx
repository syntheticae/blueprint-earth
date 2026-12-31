import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { getEp37Chapter } from "./ep37Data";
import { Ep37Chapter01 } from "./Ep37Chapter01";
import { Ep37Chapter02 } from "./Ep37Chapter02";
import { Ep37Chapter03 } from "./Ep37Chapter03";
import { Ep37Chapter04 } from "./Ep37Chapter04";
import { Ep37Chapter05 } from "./Ep37Chapter05";
import { Ep37Chapter06 } from "./Ep37Chapter06";

export const Ep37Master16x9: React.FC = () => {
  const ch01 = getEp37Chapter("ch01");
  const ch02 = getEp37Chapter("ch02");
  const ch03 = getEp37Chapter("ch03");
  const ch04 = getEp37Chapter("ch04");
  const ch05 = getEp37Chapter("ch05");
  const ch06 = getEp37Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F3E7E" }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep37Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep37Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep37Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep37Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep37Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep37Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
