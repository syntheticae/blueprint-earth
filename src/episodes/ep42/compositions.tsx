import React from "react";
import { Composition, Folder } from "remotion";
import { EP42_TIMELINE, getEp42Chapter, getEp42Short } from "./ep42Data";
import { Ep42Master16x9 } from "./Ep42Master16x9";
import { Ep42Chapter01 } from "./Ep42Chapter01";
import { Ep42Chapter02 } from "./Ep42Chapter02";
import { Ep42Chapter03 } from "./Ep42Chapter03";
import { Ep42Chapter04 } from "./Ep42Chapter04";
import { Ep42Chapter05 } from "./Ep42Chapter05";
import { Ep42Chapter06 } from "./Ep42Chapter06";
import { Ep42Short1Vertical } from "./Ep42Short1Vertical";
import { Ep42Short2Vertical } from "./Ep42Short2Vertical";

/**
 * Ep42 Compositions (v12.6): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 42/Ep42_Thumbnail_A_EditorialCollage.png — no legacy Ep42ThumbnailA.tsx.
 */
export const Ep42Compositions: React.FC = () => {
  const ch01 = getEp42Chapter("ch01");
  const ch02 = getEp42Chapter("ch02");
  const ch03 = getEp42Chapter("ch03");
  const ch04 = getEp42Chapter("ch04");
  const ch05 = getEp42Chapter("ch05");
  const ch06 = getEp42Chapter("ch06");
  const short1 = getEp42Short("short1");
  const short2 = getEp42Short("short2");

  return (
    <Folder name="Ep42-Polar-Icebreakers">
      <Composition
        id="Ep42Master16x9"
        component={Ep42Master16x9}
        durationInFrames={EP42_TIMELINE.totalFrames}
        fps={EP42_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep42Ch01" component={Ep42Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep42Ch02" component={Ep42Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep42Ch03" component={Ep42Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep42Ch04" component={Ep42Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep42Ch05" component={Ep42Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep42Ch06" component={Ep42Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep42Short1Vertical"
        component={Ep42Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep42Short2Vertical"
        component={Ep42Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
