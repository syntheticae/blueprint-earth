import React from "react";
import { Composition, Folder } from "remotion";
import { EP35_TIMELINE, getEp35Chapter, getEp35Short } from "./ep35Data";
import { Ep35Master16x9 } from "./Ep35Master16x9";
import { Ep35Chapter01 } from "./Ep35Chapter01";
import { Ep35Chapter02 } from "./Ep35Chapter02";
import { Ep35Chapter03 } from "./Ep35Chapter03";
import { Ep35Chapter04 } from "./Ep35Chapter04";
import { Ep35Chapter05 } from "./Ep35Chapter05";
import { Ep35Chapter06 } from "./Ep35Chapter06";
import { Ep35Short1Vertical } from "./Ep35Short1Vertical";
import { Ep35Short2Vertical } from "./Ep35Short2Vertical";

/**
 * Ep35 Compositions (v12.5): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 35/Ep35_Thumbnail_A_EditorialCollage.png — no legacy Ep35ThumbnailA.tsx.
 */
export const Ep35Compositions: React.FC = () => {
  const ch01 = getEp35Chapter("ch01");
  const ch02 = getEp35Chapter("ch02");
  const ch03 = getEp35Chapter("ch03");
  const ch04 = getEp35Chapter("ch04");
  const ch05 = getEp35Chapter("ch05");
  const ch06 = getEp35Chapter("ch06");
  const short1 = getEp35Short("short1");
  const short2 = getEp35Short("short2");

  return (
    <Folder name="Ep35-Base-Isolated-Hospital">
      <Composition
        id="Ep35Master16x9"
        component={Ep35Master16x9}
        durationInFrames={EP35_TIMELINE.totalFrames}
        fps={EP35_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep35Ch01" component={Ep35Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep35Ch02" component={Ep35Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep35Ch03" component={Ep35Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep35Ch04" component={Ep35Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep35Ch05" component={Ep35Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep35Ch06" component={Ep35Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep35Short1Vertical"
        component={Ep35Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep35Short2Vertical"
        component={Ep35Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
