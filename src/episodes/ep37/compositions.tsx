import React from "react";
import { Composition, Folder } from "remotion";
import { EP37_TIMELINE, getEp37Chapter, getEp37Short } from "./ep37Data";
import { Ep37Master16x9 } from "./Ep37Master16x9";
import { Ep37Chapter01 } from "./Ep37Chapter01";
import { Ep37Chapter02 } from "./Ep37Chapter02";
import { Ep37Chapter03 } from "./Ep37Chapter03";
import { Ep37Chapter04 } from "./Ep37Chapter04";
import { Ep37Chapter05 } from "./Ep37Chapter05";
import { Ep37Chapter06 } from "./Ep37Chapter06";
import { Ep37Short1Vertical } from "./Ep37Short1Vertical";
import { Ep37Short2Vertical } from "./Ep37Short2Vertical";

/**
 * Ep37 Compositions (v12.6): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 37/Ep37_Thumbnail_A_EditorialCollage.png — no legacy Ep37ThumbnailA.tsx.
 */
export const Ep37Compositions: React.FC = () => {
  const ch01 = getEp37Chapter("ch01");
  const ch02 = getEp37Chapter("ch02");
  const ch03 = getEp37Chapter("ch03");
  const ch04 = getEp37Chapter("ch04");
  const ch05 = getEp37Chapter("ch05");
  const ch06 = getEp37Chapter("ch06");
  const short1 = getEp37Short("short1");
  const short2 = getEp37Short("short2");

  return (
    <Folder name="Ep37-F1-Upside-Down-Venturi">
      <Composition
        id="Ep37Master16x9"
        component={Ep37Master16x9}
        durationInFrames={EP37_TIMELINE.totalFrames}
        fps={EP37_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep37Ch01" component={Ep37Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep37Ch02" component={Ep37Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep37Ch03" component={Ep37Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep37Ch04" component={Ep37Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep37Ch05" component={Ep37Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep37Ch06" component={Ep37Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep37Short1Vertical"
        component={Ep37Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep37Short2Vertical"
        component={Ep37Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
