import React from "react";
import { Composition, Folder } from "remotion";
import { EP22_TIMELINE, getEp22Chapter, getEp22Short } from "./ep22Data";
import { Ep22Master16x9 } from "./Ep22Master16x9";
import { Ep22Chapter01 } from "./Ep22Chapter01";
import { Ep22Chapter02 } from "./Ep22Chapter02";
import { Ep22Chapter03 } from "./Ep22Chapter03";
import { Ep22Chapter04 } from "./Ep22Chapter04";
import { Ep22Chapter05 } from "./Ep22Chapter05";
import { Ep22Chapter06 } from "./Ep22Chapter06";
import { Ep22Short1Vertical } from "./Ep22Short1Vertical";
import { Ep22Short2Vertical } from "./Ep22Short2Vertical";

/**
 * Ep22 Compositions (v12.3): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 22/Ep22_Thumbnail_A_EditorialCollage.png — no legacy Ep22ThumbnailA.tsx.
 */
export const Ep22Compositions: React.FC = () => {
  const ch01 = getEp22Chapter("ch01");
  const ch02 = getEp22Chapter("ch02");
  const ch03 = getEp22Chapter("ch03");
  const ch04 = getEp22Chapter("ch04");
  const ch05 = getEp22Chapter("ch05");
  const ch06 = getEp22Chapter("ch06");
  const short1 = getEp22Short("short1");
  const short2 = getEp22Short("short2");

  return (
    <Folder name="Ep22-GPS-Relativity-Atomic-Clocks">
      <Composition
        id="Ep22Master16x9"
        component={Ep22Master16x9}
        durationInFrames={EP22_TIMELINE.totalFrames}
        fps={EP22_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep22Ch01" component={Ep22Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep22Ch02" component={Ep22Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep22Ch03" component={Ep22Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep22Ch04" component={Ep22Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep22Ch05" component={Ep22Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep22Ch06" component={Ep22Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep22Short1Vertical"
        component={Ep22Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep22Short2Vertical"
        component={Ep22Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
