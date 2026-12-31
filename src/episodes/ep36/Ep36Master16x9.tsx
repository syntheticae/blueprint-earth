import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { getEp36Chapter } from "./ep36Data";
import { Ep36Chapter01 } from "./Ep36Chapter01";
import { Ep36Chapter02 } from "./Ep36Chapter02";
import { Ep36Chapter03 } from "./Ep36Chapter03";
import { Ep36Chapter04 } from "./Ep36Chapter04";
import { Ep36Chapter05 } from "./Ep36Chapter05";
import { Ep36Chapter06 } from "./Ep36Chapter06";

export const Ep36Master16x9: React.FC = () => {
  const ch01 = getEp36Chapter("ch01");
  const ch02 = getEp36Chapter("ch02");
  const ch03 = getEp36Chapter("ch03");
  const ch04 = getEp36Chapter("ch04");
  const ch05 = getEp36Chapter("ch05");
  const ch06 = getEp36Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F3E7E" }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep36Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep36Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep36Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep36Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep36Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep36Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
