import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { getEp38Chapter } from "./ep38Data";
import { Ep38Chapter01 } from "./Ep38Chapter01";
import { Ep38Chapter02 } from "./Ep38Chapter02";
import { Ep38Chapter03 } from "./Ep38Chapter03";
import { Ep38Chapter04 } from "./Ep38Chapter04";
import { Ep38Chapter05 } from "./Ep38Chapter05";
import { Ep38Chapter06 } from "./Ep38Chapter06";

export const Ep38Master16x9: React.FC = () => {
  const ch01 = getEp38Chapter("ch01");
  const ch02 = getEp38Chapter("ch02");
  const ch03 = getEp38Chapter("ch03");
  const ch04 = getEp38Chapter("ch04");
  const ch05 = getEp38Chapter("ch05");
  const ch06 = getEp38Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F3E7E" }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep38Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep38Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep38Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep38Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep38Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep38Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
