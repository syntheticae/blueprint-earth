import React from "react";
import { Composition, Folder } from "remotion";
import { EP32_TIMELINE, getEp32Chapter, getEp32Short } from "./ep32Data";
import { Ep32Master16x9 } from "./Ep32Master16x9";
import { Ep32Chapter01 } from "./Ep32Chapter01";
import { Ep32Chapter02 } from "./Ep32Chapter02";
import { Ep32Chapter03 } from "./Ep32Chapter03";
import { Ep32Chapter04 } from "./Ep32Chapter04";
import { Ep32Chapter05 } from "./Ep32Chapter05";
import { Ep32Chapter06 } from "./Ep32Chapter06";
import { Ep32Short1Vertical } from "./Ep32Short1Vertical";
import { Ep32Short2Vertical } from "./Ep32Short2Vertical";

/**
 * Ep32 Compositions (v12.4): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 32/Ep32_Thumbnail_A_EditorialCollage.png — no legacy Ep32ThumbnailA.tsx.
 */
export const Ep32Compositions: React.FC = () => {
  const ch01 = getEp32Chapter("ch01");
  const ch02 = getEp32Chapter("ch02");
  const ch03 = getEp32Chapter("ch03");
  const ch04 = getEp32Chapter("ch04");
  const ch05 = getEp32Chapter("ch05");
  const ch06 = getEp32Chapter("ch06");
  const short1 = getEp32Short("short1");
  const short2 = getEp32Short("short2");

  return (
    <Folder name="Ep32-Square-Windows-Comet">
      <Composition
        id="Ep32Master16x9"
        component={Ep32Master16x9}
        durationInFrames={EP32_TIMELINE.totalFrames}
        fps={EP32_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep32Ch01" component={Ep32Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep32Ch02" component={Ep32Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep32Ch03" component={Ep32Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep32Ch04" component={Ep32Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep32Ch05" component={Ep32Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep32Ch06" component={Ep32Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep32Short1Vertical"
        component={Ep32Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep32Short2Vertical"
        component={Ep32Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
