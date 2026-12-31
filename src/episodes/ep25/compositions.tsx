import React from "react";
import { Composition, Folder } from "remotion";
import { EP25_TIMELINE, getEp25Chapter, getEp25Short } from "./ep25Data";
import { Ep25Master16x9 } from "./Ep25Master16x9";
import { Ep25Chapter01 } from "./Ep25Chapter01";
import { Ep25Chapter02 } from "./Ep25Chapter02";
import { Ep25Chapter03 } from "./Ep25Chapter03";
import { Ep25Chapter04 } from "./Ep25Chapter04";
import { Ep25Chapter05 } from "./Ep25Chapter05";
import { Ep25Chapter06 } from "./Ep25Chapter06";
import { Ep25Short1Vertical } from "./Ep25Short1Vertical";
import { Ep25Short2Vertical } from "./Ep25Short2Vertical";

/**
 * Ep25 Compositions (v12.4): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 25/Ep25_Thumbnail_A_EditorialCollage.png — no legacy Ep25ThumbnailA.tsx.
 */
export const Ep25Compositions: React.FC = () => {
  const ch01 = getEp25Chapter("ch01");
  const ch02 = getEp25Chapter("ch02");
  const ch03 = getEp25Chapter("ch03");
  const ch04 = getEp25Chapter("ch04");
  const ch05 = getEp25Chapter("ch05");
  const ch06 = getEp25Chapter("ch06");
  const short1 = getEp25Short("short1");
  const short2 = getEp25Short("short2");

  return (
    <Folder name="Ep25-Tokyo-GCans-Flood-Temple">
      <Composition
        id="Ep25Master16x9"
        component={Ep25Master16x9}
        durationInFrames={EP25_TIMELINE.totalFrames}
        fps={EP25_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep25Ch01" component={Ep25Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep25Ch02" component={Ep25Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep25Ch03" component={Ep25Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep25Ch04" component={Ep25Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep25Ch05" component={Ep25Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep25Ch06" component={Ep25Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep25Short1Vertical"
        component={Ep25Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep25Short2Vertical"
        component={Ep25Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
