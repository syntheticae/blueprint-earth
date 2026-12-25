import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { getEp16Chapter } from "./ep16Data";
import { Ep16Chapter01 } from "./Ep16Chapter01";
import { Ep16Chapter02 } from "./Ep16Chapter02";
import { Ep16Chapter03 } from "./Ep16Chapter03";
import { Ep16Chapter04 } from "./Ep16Chapter04";
import { Ep16Chapter05 } from "./Ep16Chapter05";
import { Ep16Chapter06 } from "./Ep16Chapter06";

export const Ep16Master16x9: React.FC = () => {
  const ch01 = getEp16Chapter("ch01");
  const ch02 = getEp16Chapter("ch02");
  const ch03 = getEp16Chapter("ch03");
  const ch04 = getEp16Chapter("ch04");
  const ch05 = getEp16Chapter("ch05");
  const ch06 = getEp16Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: "#0E2440" }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}><Ep16Chapter01 /></Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}><Ep16Chapter02 /></Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}><Ep16Chapter03 /></Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}><Ep16Chapter04 /></Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}><Ep16Chapter05 /></Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}><Ep16Chapter06 /></Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
