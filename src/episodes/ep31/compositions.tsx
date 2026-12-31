import React from "react";
import { Composition, Folder } from "remotion";
import { EP31_TIMELINE, getEp31Chapter, getEp31Short } from "./ep31Data";
import { Ep31Master16x9 } from "./Ep31Master16x9";
import { Ep31Chapter01 } from "./Ep31Chapter01";
import { Ep31Chapter02 } from "./Ep31Chapter02";
import { Ep31Chapter03 } from "./Ep31Chapter03";
import { Ep31Chapter04 } from "./Ep31Chapter04";
import { Ep31Chapter05 } from "./Ep31Chapter05";
import { Ep31Chapter06 } from "./Ep31Chapter06";
import { Ep31Short1Vertical } from "./Ep31Short1Vertical";
import { Ep31Short2Vertical } from "./Ep31Short2Vertical";

/**
 * Ep31 Compositions (v12.4): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 31/Ep31_Thumbnail_A_EditorialCollage.png — no legacy Ep31ThumbnailA.tsx.
 */
export const Ep31Compositions: React.FC = () => {
  const ch01 = getEp31Chapter("ch01");
  const ch02 = getEp31Chapter("ch02");
  const ch03 = getEp31Chapter("ch03");
  const ch04 = getEp31Chapter("ch04");
  const ch05 = getEp31Chapter("ch05");
  const ch06 = getEp31Chapter("ch06");
  const short1 = getEp31Short("short1");
  const short2 = getEp31Short("short2");

  return (
    <Folder name="Ep31-Tension-Leg-Oil-Rigs">
      <Composition
        id="Ep31Master16x9"
        component={Ep31Master16x9}
        durationInFrames={EP31_TIMELINE.totalFrames}
        fps={EP31_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep31Ch01" component={Ep31Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep31Ch02" component={Ep31Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep31Ch03" component={Ep31Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep31Ch04" component={Ep31Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep31Ch05" component={Ep31Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep31Ch06" component={Ep31Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep31Short1Vertical"
        component={Ep31Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep31Short2Vertical"
        component={Ep31Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
