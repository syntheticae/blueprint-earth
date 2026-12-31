import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { getEp28Chapter } from "./ep28Data";
import { Ep28Chapter01 } from "./Ep28Chapter01";
import { Ep28Chapter02 } from "./Ep28Chapter02";
import { Ep28Chapter03 } from "./Ep28Chapter03";
import { Ep28Chapter04 } from "./Ep28Chapter04";
import { Ep28Chapter05 } from "./Ep28Chapter05";
import { Ep28Chapter06 } from "./Ep28Chapter06";

export const Ep28Master16x9: React.FC = () => {
  const ch01 = getEp28Chapter("ch01");
  const ch02 = getEp28Chapter("ch02");
  const ch03 = getEp28Chapter("ch03");
  const ch04 = getEp28Chapter("ch04");
  const ch05 = getEp28Chapter("ch05");
  const ch06 = getEp28Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F3E7E" }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep28Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep28Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep28Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep28Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep28Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep28Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
