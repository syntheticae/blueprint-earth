import React from "react";
import { Composition, Folder } from "remotion";
import { EP40_TIMELINE, getEp40Chapter, getEp40Short } from "./ep40Data";
import { Ep40Master16x9 } from "./Ep40Master16x9";
import { Ep40Chapter01 } from "./Ep40Chapter01";
import { Ep40Chapter02 } from "./Ep40Chapter02";
import { Ep40Chapter03 } from "./Ep40Chapter03";
import { Ep40Chapter04 } from "./Ep40Chapter04";
import { Ep40Chapter05 } from "./Ep40Chapter05";
import { Ep40Chapter06 } from "./Ep40Chapter06";
import { Ep40Short1Vertical } from "./Ep40Short1Vertical";
import { Ep40Short2Vertical } from "./Ep40Short2Vertical";

/**
 * Ep40 Compositions (v12.6): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 40/Ep40_Thumbnail_A_EditorialCollage.png — no legacy Ep40ThumbnailA.tsx.
 */
export const Ep40Compositions: React.FC = () => {
  const ch01 = getEp40Chapter("ch01");
  const ch02 = getEp40Chapter("ch02");
  const ch03 = getEp40Chapter("ch03");
  const ch04 = getEp40Chapter("ch04");
  const ch05 = getEp40Chapter("ch05");
  const ch06 = getEp40Chapter("ch06");
  const short1 = getEp40Short("short1");
  const short2 = getEp40Short("short2");

  return (
    <Folder name="Ep40-MEMS-Silicon-Gyroscopes">
      <Composition
        id="Ep40Master16x9"
        component={Ep40Master16x9}
        durationInFrames={EP40_TIMELINE.totalFrames}
        fps={EP40_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep40Ch01" component={Ep40Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep40Ch02" component={Ep40Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep40Ch03" component={Ep40Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep40Ch04" component={Ep40Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep40Ch05" component={Ep40Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep40Ch06" component={Ep40Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep40Short1Vertical"
        component={Ep40Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep40Short2Vertical"
        component={Ep40Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
