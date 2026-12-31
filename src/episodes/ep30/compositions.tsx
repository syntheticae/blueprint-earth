import React from "react";
import { Composition, Folder } from "remotion";
import { EP30_TIMELINE, getEp30Chapter, getEp30Short } from "./ep30Data";
import { Ep30Master16x9 } from "./Ep30Master16x9";
import { Ep30Chapter01 } from "./Ep30Chapter01";
import { Ep30Chapter02 } from "./Ep30Chapter02";
import { Ep30Chapter03 } from "./Ep30Chapter03";
import { Ep30Chapter04 } from "./Ep30Chapter04";
import { Ep30Chapter05 } from "./Ep30Chapter05";
import { Ep30Chapter06 } from "./Ep30Chapter06";
import { Ep30Short1Vertical } from "./Ep30Short1Vertical";
import { Ep30Short2Vertical } from "./Ep30Short2Vertical";

/**
 * Ep30 Compositions (v12.4): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 30/Ep30_Thumbnail_A_EditorialCollage.png — no legacy Ep30ThumbnailA.tsx.
 */
export const Ep30Compositions: React.FC = () => {
  const ch01 = getEp30Chapter("ch01");
  const ch02 = getEp30Chapter("ch02");
  const ch03 = getEp30Chapter("ch03");
  const ch04 = getEp30Chapter("ch04");
  const ch05 = getEp30Chapter("ch05");
  const ch06 = getEp30Chapter("ch06");
  const short1 = getEp30Short("short1");
  const short2 = getEp30Short("short2");

  return (
    <Folder name="Ep30-Guyed-Mast-Ceramic-Pin">
      <Composition
        id="Ep30Master16x9"
        component={Ep30Master16x9}
        durationInFrames={EP30_TIMELINE.totalFrames}
        fps={EP30_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep30Ch01" component={Ep30Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep30Ch02" component={Ep30Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep30Ch03" component={Ep30Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep30Ch04" component={Ep30Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep30Ch05" component={Ep30Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep30Ch06" component={Ep30Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep30Short1Vertical"
        component={Ep30Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep30Short2Vertical"
        component={Ep30Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
