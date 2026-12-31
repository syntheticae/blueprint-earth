import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { getEp32Chapter } from "./ep32Data";
import { Ep32Chapter01 } from "./Ep32Chapter01";
import { Ep32Chapter02 } from "./Ep32Chapter02";
import { Ep32Chapter03 } from "./Ep32Chapter03";
import { Ep32Chapter04 } from "./Ep32Chapter04";
import { Ep32Chapter05 } from "./Ep32Chapter05";
import { Ep32Chapter06 } from "./Ep32Chapter06";

export const Ep32Master16x9: React.FC = () => {
  const ch01 = getEp32Chapter("ch01");
  const ch02 = getEp32Chapter("ch02");
  const ch03 = getEp32Chapter("ch03");
  const ch04 = getEp32Chapter("ch04");
  const ch05 = getEp32Chapter("ch05");
  const ch06 = getEp32Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F3E7E" }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep32Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep32Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep32Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep32Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep32Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep32Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
