import React from "react";
import { Composition, Folder } from "remotion";
import { EP36_TIMELINE, getEp36Chapter, getEp36Short } from "./ep36Data";
import { Ep36Master16x9 } from "./Ep36Master16x9";
import { Ep36Chapter01 } from "./Ep36Chapter01";
import { Ep36Chapter02 } from "./Ep36Chapter02";
import { Ep36Chapter03 } from "./Ep36Chapter03";
import { Ep36Chapter04 } from "./Ep36Chapter04";
import { Ep36Chapter05 } from "./Ep36Chapter05";
import { Ep36Chapter06 } from "./Ep36Chapter06";
import { Ep36Short1Vertical } from "./Ep36Short1Vertical";
import { Ep36Short2Vertical } from "./Ep36Short2Vertical";

/**
 * Ep36 Compositions (v12.5): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 36/Ep36_Thumbnail_A_EditorialCollage.png — no legacy Ep36ThumbnailA.tsx.
 */
export const Ep36Compositions: React.FC = () => {
  const ch01 = getEp36Chapter("ch01");
  const ch02 = getEp36Chapter("ch02");
  const ch03 = getEp36Chapter("ch03");
  const ch04 = getEp36Chapter("ch04");
  const ch05 = getEp36Chapter("ch05");
  const ch06 = getEp36Chapter("ch06");
  const short1 = getEp36Short("short1");
  const short2 = getEp36Short("short2");

  return (
    <Folder name="Ep36-Bluetooth-Adaptive-Hopping">
      <Composition
        id="Ep36Master16x9"
        component={Ep36Master16x9}
        durationInFrames={EP36_TIMELINE.totalFrames}
        fps={EP36_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep36Ch01" component={Ep36Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep36Ch02" component={Ep36Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep36Ch03" component={Ep36Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep36Ch04" component={Ep36Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep36Ch05" component={Ep36Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep36Ch06" component={Ep36Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep36Short1Vertical"
        component={Ep36Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep36Short2Vertical"
        component={Ep36Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
