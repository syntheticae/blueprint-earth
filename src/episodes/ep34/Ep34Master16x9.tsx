import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { getEp34Chapter } from "./ep34Data";
import { Ep34Chapter01 } from "./Ep34Chapter01";
import { Ep34Chapter02 } from "./Ep34Chapter02";
import { Ep34Chapter03 } from "./Ep34Chapter03";
import { Ep34Chapter04 } from "./Ep34Chapter04";
import { Ep34Chapter05 } from "./Ep34Chapter05";
import { Ep34Chapter06 } from "./Ep34Chapter06";

export const Ep34Master16x9: React.FC = () => {
  const ch01 = getEp34Chapter("ch01");
  const ch02 = getEp34Chapter("ch02");
  const ch03 = getEp34Chapter("ch03");
  const ch04 = getEp34Chapter("ch04");
  const ch05 = getEp34Chapter("ch05");
  const ch06 = getEp34Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F3E7E" }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep34Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep34Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep34Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep34Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep34Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep34Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
