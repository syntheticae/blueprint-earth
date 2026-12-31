import React from "react";
import { Composition, Folder } from "remotion";
import { EP28_TIMELINE, getEp28Chapter, getEp28Short } from "./ep28Data";
import { Ep28Master16x9 } from "./Ep28Master16x9";
import { Ep28Chapter01 } from "./Ep28Chapter01";
import { Ep28Chapter02 } from "./Ep28Chapter02";
import { Ep28Chapter03 } from "./Ep28Chapter03";
import { Ep28Chapter04 } from "./Ep28Chapter04";
import { Ep28Chapter05 } from "./Ep28Chapter05";
import { Ep28Chapter06 } from "./Ep28Chapter06";
import { Ep28Short1Vertical } from "./Ep28Short1Vertical";
import { Ep28Short2Vertical } from "./Ep28Short2Vertical";

/**
 * Ep28 Compositions (v12.4): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 28/Ep28_Thumbnail_A_EditorialCollage.png — no legacy Ep28ThumbnailA.tsx.
 */
export const Ep28Compositions: React.FC = () => {
  const ch01 = getEp28Chapter("ch01");
  const ch02 = getEp28Chapter("ch02");
  const ch03 = getEp28Chapter("ch03");
  const ch04 = getEp28Chapter("ch04");
  const ch05 = getEp28Chapter("ch05");
  const ch06 = getEp28Chapter("ch06");
  const short1 = getEp28Short("short1");
  const short2 = getEp28Short("short2");

  return (
    <Folder name="Ep28-Silent-Submarine-Hull">
      <Composition
        id="Ep28Master16x9"
        component={Ep28Master16x9}
        durationInFrames={EP28_TIMELINE.totalFrames}
        fps={EP28_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep28Ch01" component={Ep28Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep28Ch02" component={Ep28Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep28Ch03" component={Ep28Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep28Ch04" component={Ep28Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep28Ch05" component={Ep28Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep28Ch06" component={Ep28Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep28Short1Vertical"
        component={Ep28Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep28Short2Vertical"
        component={Ep28Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
