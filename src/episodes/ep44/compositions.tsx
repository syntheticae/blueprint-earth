import React from "react";
import { Composition, Folder } from "remotion";
import timelineRaw from "../../data/ep44_timeline.json";
import { createEp44TimelineHelpers } from "./ep44Data";
import { Ep44Master16x9 } from "./Ep44Master16x9";
import { Ep44Chapter01 } from "./Ep44Chapter01";
import { Ep44Chapter02 } from "./Ep44Chapter02";
import { Ep44Chapter03 } from "./Ep44Chapter03";
import { Ep44Chapter04 } from "./Ep44Chapter04";
import { Ep44Chapter05 } from "./Ep44Chapter05";
import { Ep44Chapter06 } from "./Ep44Chapter06";
import { Ep44Short1Vertical } from "./Ep44Short1Vertical";
import { Ep44Short2Vertical } from "./Ep44Short2Vertical";

const { timeline, getEp44Chapter, getEp44Short } = createEp44TimelineHelpers(timelineRaw);

/**
 * Ep44 Compositions (v12.6): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 44/Ep44_Thumbnail_A_EditorialCollage.png — no legacy Ep44ThumbnailA.tsx.
 */
export const Ep44Compositions: React.FC = () => {
  const ch01 = getEp44Chapter("ch01");
  const ch02 = getEp44Chapter("ch02");
  const ch03 = getEp44Chapter("ch03");
  const ch04 = getEp44Chapter("ch04");
  const ch05 = getEp44Chapter("ch05");
  const ch06 = getEp44Chapter("ch06");
  const short1 = getEp44Short("short1");
  const short2 = getEp44Short("short2");

  return (
    <Folder name="Ep44-Conical-Train-Wheels">
      <Composition
        id="Ep44Master16x9"
        component={Ep44Master16x9}
        durationInFrames={timeline.totalFrames}
        fps={timeline.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep44Ch01" component={Ep44Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep44Ch02" component={Ep44Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep44Ch03" component={Ep44Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep44Ch04" component={Ep44Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep44Ch05" component={Ep44Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep44Ch06" component={Ep44Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep44Short1Vertical"
        component={Ep44Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep44Short2Vertical"
        component={Ep44Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
