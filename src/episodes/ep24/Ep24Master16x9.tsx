import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { V10_COLORS } from "../../components/v10";
import { getEp24Chapter } from "./ep24Data";
import { Ep24Chapter01 } from "./Ep24Chapter01";
import { Ep24Chapter02 } from "./Ep24Chapter02";
import { Ep24Chapter03 } from "./Ep24Chapter03";
import { Ep24Chapter04 } from "./Ep24Chapter04";
import { Ep24Chapter05 } from "./Ep24Chapter05";
import { Ep24Chapter06 } from "./Ep24Chapter06";

export const Ep24Master16x9: React.FC = () => {
  const ch01 = getEp24Chapter("ch01");
  const ch02 = getEp24Chapter("ch02");
  const ch03 = getEp24Chapter("ch03");
  const ch04 = getEp24Chapter("ch04");
  const ch05 = getEp24Chapter("ch05");
  const ch06 = getEp24Chapter("ch06");

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper }}>
      <Series>
        <Series.Sequence durationInFrames={ch01.durationFrames}>
          <Ep24Chapter01 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch02.durationFrames}>
          <Ep24Chapter02 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch03.durationFrames}>
          <Ep24Chapter03 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch04.durationFrames}>
          <Ep24Chapter04 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch05.durationFrames}>
          <Ep24Chapter05 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ch06.durationFrames}>
          <Ep24Chapter06 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
