import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { V10_COLORS } from "../../components/v10";
import { getEp19Chapter } from "./ep19Data";
import { Ep19Chapter01 } from "./Ep19Chapter01";
import { Ep19Chapter02 } from "./Ep19Chapter02";
import { Ep19Chapter03 } from "./Ep19Chapter03";
import { Ep19Chapter04 } from "./Ep19Chapter04";
import { Ep19Chapter05 } from "./Ep19Chapter05";
import { Ep19Chapter06 } from "./Ep19Chapter06";

export const Ep19Master16x9: React.FC = () => {
  const ch01 = getEp19Chapter("ch01");
  const ch02 = getEp19Chapter("ch02");
  const ch03 = getEp19Chapter("ch03");
  const ch04 = getEp19Chapter("ch04");
  const ch05 = getEp19Chapter("ch05");
  const ch06 = getEp19Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep19Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep19Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep19Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep19Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep19Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep19Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
