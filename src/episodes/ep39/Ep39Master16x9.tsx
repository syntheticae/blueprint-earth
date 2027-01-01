import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { getEp39Chapter } from "./ep39Data";
import { Ep39Chapter01 } from "./Ep39Chapter01";
import { Ep39Chapter02 } from "./Ep39Chapter02";
import { Ep39Chapter03 } from "./Ep39Chapter03";
import { Ep39Chapter04 } from "./Ep39Chapter04";
import { Ep39Chapter05 } from "./Ep39Chapter05";
import { Ep39Chapter06 } from "./Ep39Chapter06";

export const Ep39Master16x9: React.FC = () => {
  const ch01 = getEp39Chapter("ch01");
  const ch02 = getEp39Chapter("ch02");
  const ch03 = getEp39Chapter("ch03");
  const ch04 = getEp39Chapter("ch04");
  const ch05 = getEp39Chapter("ch05");
  const ch06 = getEp39Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F3E7E" }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep39Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep39Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep39Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep39Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep39Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep39Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
