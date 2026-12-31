import React from "react";
import { Composition, Folder } from "remotion";
import { EP34_TIMELINE, getEp34Chapter, getEp34Short } from "./ep34Data";
import { Ep34Master16x9 } from "./Ep34Master16x9";
import { Ep34Chapter01 } from "./Ep34Chapter01";
import { Ep34Chapter02 } from "./Ep34Chapter02";
import { Ep34Chapter03 } from "./Ep34Chapter03";
import { Ep34Chapter04 } from "./Ep34Chapter04";
import { Ep34Chapter05 } from "./Ep34Chapter05";
import { Ep34Chapter06 } from "./Ep34Chapter06";
import { Ep34Short1Vertical } from "./Ep34Short1Vertical";
import { Ep34Short2Vertical } from "./Ep34Short2Vertical";

/**
 * Ep34 Compositions (v12.4): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 34/Ep34_Thumbnail_A_EditorialCollage.png — no legacy Ep34ThumbnailA.tsx.
 */
export const Ep34Compositions: React.FC = () => {
  const ch01 = getEp34Chapter("ch01");
  const ch02 = getEp34Chapter("ch02");
  const ch03 = getEp34Chapter("ch03");
  const ch04 = getEp34Chapter("ch04");
  const ch05 = getEp34Chapter("ch05");
  const ch06 = getEp34Chapter("ch06");
  const short1 = getEp34Short("short1");
  const short2 = getEp34Short("short2");

  return (
    <Folder name="Ep34-EMALS-Carrier-Catapult">
      <Composition
        id="Ep34Master16x9"
        component={Ep34Master16x9}
        durationInFrames={EP34_TIMELINE.totalFrames}
        fps={EP34_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep34Ch01" component={Ep34Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep34Ch02" component={Ep34Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep34Ch03" component={Ep34Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep34Ch04" component={Ep34Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep34Ch05" component={Ep34Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep34Ch06" component={Ep34Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep34Short1Vertical"
        component={Ep34Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep34Short2Vertical"
        component={Ep34Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
