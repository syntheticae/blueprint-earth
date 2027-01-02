import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { getEp41Chapter } from "./ep41Data";
import { Ep41Chapter01 } from "./Ep41Chapter01";
import { Ep41Chapter02 } from "./Ep41Chapter02";
import { Ep41Chapter03 } from "./Ep41Chapter03";
import { Ep41Chapter04 } from "./Ep41Chapter04";
import { Ep41Chapter05 } from "./Ep41Chapter05";
import { Ep41Chapter06 } from "./Ep41Chapter06";

export const Ep41Master16x9: React.FC = () => {
  const ch01 = getEp41Chapter("ch01");
  const ch02 = getEp41Chapter("ch02");
  const ch03 = getEp41Chapter("ch03");
  const ch04 = getEp41Chapter("ch04");
  const ch05 = getEp41Chapter("ch05");
  const ch06 = getEp41Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F3E7E" }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep41Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep41Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep41Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep41Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep41Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep41Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
