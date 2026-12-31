import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { getEp31Chapter } from "./ep31Data";
import { Ep31Chapter01 } from "./Ep31Chapter01";
import { Ep31Chapter02 } from "./Ep31Chapter02";
import { Ep31Chapter03 } from "./Ep31Chapter03";
import { Ep31Chapter04 } from "./Ep31Chapter04";
import { Ep31Chapter05 } from "./Ep31Chapter05";
import { Ep31Chapter06 } from "./Ep31Chapter06";

export const Ep31Master16x9: React.FC = () => {
  const ch01 = getEp31Chapter("ch01");
  const ch02 = getEp31Chapter("ch02");
  const ch03 = getEp31Chapter("ch03");
  const ch04 = getEp31Chapter("ch04");
  const ch05 = getEp31Chapter("ch05");
  const ch06 = getEp31Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F3E7E" }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep31Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep31Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep31Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep31Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep31Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep31Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
