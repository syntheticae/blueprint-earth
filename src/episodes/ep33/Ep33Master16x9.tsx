import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { getEp33Chapter } from "./ep33Data";
import { Ep33Chapter01 } from "./Ep33Chapter01";
import { Ep33Chapter02 } from "./Ep33Chapter02";
import { Ep33Chapter03 } from "./Ep33Chapter03";
import { Ep33Chapter04 } from "./Ep33Chapter04";
import { Ep33Chapter05 } from "./Ep33Chapter05";
import { Ep33Chapter06 } from "./Ep33Chapter06";

export const Ep33Master16x9: React.FC = () => {
  const ch01 = getEp33Chapter("ch01");
  const ch02 = getEp33Chapter("ch02");
  const ch03 = getEp33Chapter("ch03");
  const ch04 = getEp33Chapter("ch04");
  const ch05 = getEp33Chapter("ch05");
  const ch06 = getEp33Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F3E7E" }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep33Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep33Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep33Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep33Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep33Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep33Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
