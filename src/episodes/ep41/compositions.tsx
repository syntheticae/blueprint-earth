import React from "react";
import { Composition, Folder } from "remotion";
import { EP41_TIMELINE, getEp41Chapter, getEp41Short } from "./ep41Data";
import { Ep41Master16x9 } from "./Ep41Master16x9";
import { Ep41Chapter01 } from "./Ep41Chapter01";
import { Ep41Chapter02 } from "./Ep41Chapter02";
import { Ep41Chapter03 } from "./Ep41Chapter03";
import { Ep41Chapter04 } from "./Ep41Chapter04";
import { Ep41Chapter05 } from "./Ep41Chapter05";
import { Ep41Chapter06 } from "./Ep41Chapter06";
import { Ep41Short1Vertical } from "./Ep41Short1Vertical";
import { Ep41Short2Vertical } from "./Ep41Short2Vertical";

/**
 * Ep41 Compositions (v12.6): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 41/Ep41_Thumbnail_A_EditorialCollage.png — no legacy Ep41ThumbnailA.tsx.
 */
export const Ep41Compositions: React.FC = () => {
  const ch01 = getEp41Chapter("ch01");
  const ch02 = getEp41Chapter("ch02");
  const ch03 = getEp41Chapter("ch03");
  const ch04 = getEp41Chapter("ch04");
  const ch05 = getEp41Chapter("ch05");
  const ch06 = getEp41Chapter("ch06");
  const short1 = getEp41Short("short1");
  const short2 = getEp41Short("short2");

  return (
    <Folder name="Ep41-Mechanical-Pressure-Regulators">
      <Composition
        id="Ep41Master16x9"
        component={Ep41Master16x9}
        durationInFrames={EP41_TIMELINE.totalFrames}
        fps={EP41_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep41Ch01" component={Ep41Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep41Ch02" component={Ep41Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep41Ch03" component={Ep41Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep41Ch04" component={Ep41Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep41Ch05" component={Ep41Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep41Ch06" component={Ep41Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep41Short1Vertical"
        component={Ep41Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep41Short2Vertical"
        component={Ep41Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
