import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { getEp15Chapter } from "./ep15Data";
import { Ep15Chapter01 } from "./Ep15Chapter01";
import { Ep15Chapter02 } from "./Ep15Chapter02";
import { Ep15Chapter03 } from "./Ep15Chapter03";
import { Ep15Chapter04 } from "./Ep15Chapter04";
import { Ep15Chapter05 } from "./Ep15Chapter05";
import { Ep15Chapter06 } from "./Ep15Chapter06";

export const Ep15Master16x9: React.FC = () => {
  const ch01 = getEp15Chapter("ch01");
  const ch02 = getEp15Chapter("ch02");
  const ch03 = getEp15Chapter("ch03");
  const ch04 = getEp15Chapter("ch04");
  const ch05 = getEp15Chapter("ch05");
  const ch06 = getEp15Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: "#0E2440" }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}><Ep15Chapter01 /></Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}><Ep15Chapter02 /></Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}><Ep15Chapter03 /></Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}><Ep15Chapter04 /></Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}><Ep15Chapter05 /></Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}><Ep15Chapter06 /></Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
