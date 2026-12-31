import React from "react";
import { Composition, Folder } from "remotion";
import { EP23_TIMELINE, getEp23Chapter, getEp23Short } from "./ep23Data";
import { Ep23Master16x9 } from "./Ep23Master16x9";
import { Ep23Chapter01 } from "./Ep23Chapter01";
import { Ep23Chapter02 } from "./Ep23Chapter02";
import { Ep23Chapter03 } from "./Ep23Chapter03";
import { Ep23Chapter04 } from "./Ep23Chapter04";
import { Ep23Chapter05 } from "./Ep23Chapter05";
import { Ep23Chapter06 } from "./Ep23Chapter06";
import { Ep23Short1Vertical } from "./Ep23Short1Vertical";
import { Ep23Short2Vertical } from "./Ep23Short2Vertical";

/**
 * Ep23 Compositions (v12.4): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 23/Ep23_Thumbnail_A_EditorialCollage.png — no legacy Ep23ThumbnailA.tsx.
 */
export const Ep23Compositions: React.FC = () => {
  const ch01 = getEp23Chapter("ch01");
  const ch02 = getEp23Chapter("ch02");
  const ch03 = getEp23Chapter("ch03");
  const ch04 = getEp23Chapter("ch04");
  const ch05 = getEp23Chapter("ch05");
  const ch06 = getEp23Chapter("ch06");
  const short1 = getEp23Short("short1");
  const short2 = getEp23Short("short2");

  return (
    <Folder name="Ep23-Venice-Wood-Pile-Foundations">
      <Composition
        id="Ep23Master16x9"
        component={Ep23Master16x9}
        durationInFrames={EP23_TIMELINE.totalFrames}
        fps={EP23_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep23Ch01" component={Ep23Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep23Ch02" component={Ep23Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep23Ch03" component={Ep23Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep23Ch04" component={Ep23Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep23Ch05" component={Ep23Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep23Ch06" component={Ep23Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep23Short1Vertical"
        component={Ep23Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep23Short2Vertical"
        component={Ep23Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
