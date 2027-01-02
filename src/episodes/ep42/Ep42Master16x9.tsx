import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { getEp42Chapter } from "./ep42Data";
import { Ep42Chapter01 } from "./Ep42Chapter01";
import { Ep42Chapter02 } from "./Ep42Chapter02";
import { Ep42Chapter03 } from "./Ep42Chapter03";
import { Ep42Chapter04 } from "./Ep42Chapter04";
import { Ep42Chapter05 } from "./Ep42Chapter05";
import { Ep42Chapter06 } from "./Ep42Chapter06";

export const Ep42Master16x9: React.FC = () => {
  const ch01 = getEp42Chapter("ch01");
  const ch02 = getEp42Chapter("ch02");
  const ch03 = getEp42Chapter("ch03");
  const ch04 = getEp42Chapter("ch04");
  const ch05 = getEp42Chapter("ch05");
  const ch06 = getEp42Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F3E7E" }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep42Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep42Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep42Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep42Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep42Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep42Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
