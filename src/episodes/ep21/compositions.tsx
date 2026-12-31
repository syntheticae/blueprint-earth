import React from "react";
import { Composition, Folder } from "remotion";
import { EP21_TIMELINE, getEp21Chapter, getEp21Short } from "./ep21Data";
import { Ep21Master16x9 } from "./Ep21Master16x9";
import { Ep21Chapter01 } from "./Ep21Chapter01";
import { Ep21Chapter02 } from "./Ep21Chapter02";
import { Ep21Chapter03 } from "./Ep21Chapter03";
import { Ep21Chapter04 } from "./Ep21Chapter04";
import { Ep21Chapter05 } from "./Ep21Chapter05";
import { Ep21Chapter06 } from "./Ep21Chapter06";
import { Ep21Short1Vertical } from "./Ep21Short1Vertical";
import { Ep21Short2Vertical } from "./Ep21Short2Vertical";

/**
 * Ep21 Compositions (v12.3): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 21/Ep21_Thumbnail_A_EditorialCollage.png — no legacy Ep21ThumbnailA.tsx.
 */
export const Ep21Compositions: React.FC = () => {
  const ch01 = getEp21Chapter("ch01");
  const ch02 = getEp21Chapter("ch02");
  const ch03 = getEp21Chapter("ch03");
  const ch04 = getEp21Chapter("ch04");
  const ch05 = getEp21Chapter("ch05");
  const ch06 = getEp21Chapter("ch06");
  const short1 = getEp21Short("short1");
  const short2 = getEp21Short("short2");

  return (
    <Folder name="Ep21-Hyperboloid-Cooling-Tower-Engineering">
      <Composition
        id="Ep21Master16x9"
        component={Ep21Master16x9}
        durationInFrames={EP21_TIMELINE.totalFrames}
        fps={EP21_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep21Ch01" component={Ep21Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep21Ch02" component={Ep21Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep21Ch03" component={Ep21Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep21Ch04" component={Ep21Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep21Ch05" component={Ep21Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep21Ch06" component={Ep21Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep21Short1Vertical"
        component={Ep21Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep21Short2Vertical"
        component={Ep21Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
