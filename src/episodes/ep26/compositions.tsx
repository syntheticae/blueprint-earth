import React from "react";
import { Composition, Folder } from "remotion";
import { EP26_TIMELINE, getEp26Chapter, getEp26Short } from "./ep26Data";
import { Ep26Master16x9 } from "./Ep26Master16x9";
import { Ep26Chapter01 } from "./Ep26Chapter01";
import { Ep26Chapter02 } from "./Ep26Chapter02";
import { Ep26Chapter03 } from "./Ep26Chapter03";
import { Ep26Chapter04 } from "./Ep26Chapter04";
import { Ep26Chapter05 } from "./Ep26Chapter05";
import { Ep26Chapter06 } from "./Ep26Chapter06";
import { Ep26Short1Vertical } from "./Ep26Short1Vertical";
import { Ep26Short2Vertical } from "./Ep26Short2Vertical";

/**
 * Ep26 Compositions (v12.4): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 26/Ep26_Thumbnail_A_EditorialCollage.png — no legacy Ep26ThumbnailA.tsx.
 */
export const Ep26Compositions: React.FC = () => {
  const ch01 = getEp26Chapter("ch01");
  const ch02 = getEp26Chapter("ch02");
  const ch03 = getEp26Chapter("ch03");
  const ch04 = getEp26Chapter("ch04");
  const ch05 = getEp26Chapter("ch05");
  const ch06 = getEp26Chapter("ch06");
  const short1 = getEp26Short("short1");
  const short2 = getEp26Short("short2");

  return (
    <Folder name="Ep26-Blue-LED-Crystal-Flaw">
      <Composition
        id="Ep26Master16x9"
        component={Ep26Master16x9}
        durationInFrames={EP26_TIMELINE.totalFrames}
        fps={EP26_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep26Ch01" component={Ep26Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep26Ch02" component={Ep26Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep26Ch03" component={Ep26Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep26Ch04" component={Ep26Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep26Ch05" component={Ep26Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep26Ch06" component={Ep26Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep26Short1Vertical"
        component={Ep26Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep26Short2Vertical"
        component={Ep26Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
