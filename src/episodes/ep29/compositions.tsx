import React from "react";
import { Composition, Folder } from "remotion";
import { EP29_TIMELINE, getEp29Chapter, getEp29Short } from "./ep29Data";
import { Ep29Master16x9 } from "./Ep29Master16x9";
import { Ep29Chapter01 } from "./Ep29Chapter01";
import { Ep29Chapter02 } from "./Ep29Chapter02";
import { Ep29Chapter03 } from "./Ep29Chapter03";
import { Ep29Chapter04 } from "./Ep29Chapter04";
import { Ep29Chapter05 } from "./Ep29Chapter05";
import { Ep29Chapter06 } from "./Ep29Chapter06";
import { Ep29Short1Vertical } from "./Ep29Short1Vertical";
import { Ep29Short2Vertical } from "./Ep29Short2Vertical";

/**
 * Ep29 Compositions (v12.4): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 29/Ep29_Thumbnail_A_EditorialCollage.png — no legacy Ep29ThumbnailA.tsx.
 */
export const Ep29Compositions: React.FC = () => {
  const ch01 = getEp29Chapter("ch01");
  const ch02 = getEp29Chapter("ch02");
  const ch03 = getEp29Chapter("ch03");
  const ch04 = getEp29Chapter("ch04");
  const ch05 = getEp29Chapter("ch05");
  const ch06 = getEp29Chapter("ch06");
  const short1 = getEp29Short("short1");
  const short2 = getEp29Short("short2");

  return (
    <Folder name="Ep29-Phased-Array-Flat-Dish">
      <Composition
        id="Ep29Master16x9"
        component={Ep29Master16x9}
        durationInFrames={EP29_TIMELINE.totalFrames}
        fps={EP29_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep29Ch01" component={Ep29Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep29Ch02" component={Ep29Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep29Ch03" component={Ep29Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep29Ch04" component={Ep29Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep29Ch05" component={Ep29Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep29Ch06" component={Ep29Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep29Short1Vertical"
        component={Ep29Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep29Short2Vertical"
        component={Ep29Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
