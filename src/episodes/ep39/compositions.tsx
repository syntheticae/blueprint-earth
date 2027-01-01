import React from "react";
import { Composition, Folder } from "remotion";
import { EP39_TIMELINE, getEp39Chapter, getEp39Short } from "./ep39Data";
import { Ep39Master16x9 } from "./Ep39Master16x9";
import { Ep39Chapter01 } from "./Ep39Chapter01";
import { Ep39Chapter02 } from "./Ep39Chapter02";
import { Ep39Chapter03 } from "./Ep39Chapter03";
import { Ep39Chapter04 } from "./Ep39Chapter04";
import { Ep39Chapter05 } from "./Ep39Chapter05";
import { Ep39Chapter06 } from "./Ep39Chapter06";
import { Ep39Short1Vertical } from "./Ep39Short1Vertical";
import { Ep39Short2Vertical } from "./Ep39Short2Vertical";

/**
 * Ep39 Compositions (v12.6): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 39/Ep39_Thumbnail_A_EditorialCollage.png — no legacy Ep39ThumbnailA.tsx.
 */
export const Ep39Compositions: React.FC = () => {
  const ch01 = getEp39Chapter("ch01");
  const ch02 = getEp39Chapter("ch02");
  const ch03 = getEp39Chapter("ch03");
  const ch04 = getEp39Chapter("ch04");
  const ch05 = getEp39Chapter("ch05");
  const ch06 = getEp39Chapter("ch06");
  const short1 = getEp39Short("short1");
  const short2 = getEp39Short("short2");

  return (
    <Folder name="Ep39-Chernobyl-Teflon-Arch">
      <Composition
        id="Ep39Master16x9"
        component={Ep39Master16x9}
        durationInFrames={EP39_TIMELINE.totalFrames}
        fps={EP39_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep39Ch01" component={Ep39Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep39Ch02" component={Ep39Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep39Ch03" component={Ep39Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep39Ch04" component={Ep39Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep39Ch05" component={Ep39Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep39Ch06" component={Ep39Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep39Short1Vertical"
        component={Ep39Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep39Short2Vertical"
        component={Ep39Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
