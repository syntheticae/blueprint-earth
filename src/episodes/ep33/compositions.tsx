import React from "react";
import { Composition, Folder } from "remotion";
import { EP33_TIMELINE, getEp33Chapter, getEp33Short } from "./ep33Data";
import { Ep33Master16x9 } from "./Ep33Master16x9";
import { Ep33Chapter01 } from "./Ep33Chapter01";
import { Ep33Chapter02 } from "./Ep33Chapter02";
import { Ep33Chapter03 } from "./Ep33Chapter03";
import { Ep33Chapter04 } from "./Ep33Chapter04";
import { Ep33Chapter05 } from "./Ep33Chapter05";
import { Ep33Chapter06 } from "./Ep33Chapter06";
import { Ep33Short1Vertical } from "./Ep33Short1Vertical";
import { Ep33Short2Vertical } from "./Ep33Short2Vertical";

/**
 * Ep33 Compositions (v12.4): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 33/Ep33_Thumbnail_A_EditorialCollage.png — no legacy Ep33ThumbnailA.tsx.
 */
export const Ep33Compositions: React.FC = () => {
  const ch01 = getEp33Chapter("ch01");
  const ch02 = getEp33Chapter("ch02");
  const ch03 = getEp33Chapter("ch03");
  const ch04 = getEp33Chapter("ch04");
  const ch05 = getEp33Chapter("ch05");
  const ch06 = getEp33Chapter("ch06");
  const short1 = getEp33Short("short1");
  const short2 = getEp33Short("short2");

  return (
    <Folder name="Ep33-500kV-Earth-Grounding">
      <Composition
        id="Ep33Master16x9"
        component={Ep33Master16x9}
        durationInFrames={EP33_TIMELINE.totalFrames}
        fps={EP33_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep33Ch01" component={Ep33Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep33Ch02" component={Ep33Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep33Ch03" component={Ep33Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep33Ch04" component={Ep33Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep33Ch05" component={Ep33Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep33Ch06" component={Ep33Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep33Short1Vertical"
        component={Ep33Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep33Short2Vertical"
        component={Ep33Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
