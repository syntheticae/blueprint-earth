import React from "react";
import { Composition, Folder } from "remotion";
import timelineRaw from "../../data/ep43_timeline.json";
import { createEp43TimelineHelpers } from "./ep43Data";
import { Ep43Master16x9 } from "./Ep43Master16x9";
import { Ep43Chapter01 } from "./Ep43Chapter01";
import { Ep43Chapter02 } from "./Ep43Chapter02";
import { Ep43Chapter03 } from "./Ep43Chapter03";
import { Ep43Chapter04 } from "./Ep43Chapter04";
import { Ep43Chapter05 } from "./Ep43Chapter05";
import { Ep43Chapter06 } from "./Ep43Chapter06";
import { Ep43Short1Vertical } from "./Ep43Short1Vertical";
import { Ep43Short2Vertical } from "./Ep43Short2Vertical";

const { timeline, getEp43Chapter, getEp43Short } = createEp43TimelineHelpers(timelineRaw);

/**
 * Ep43 Compositions (v12.6): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 43/Ep43_Thumbnail_A_EditorialCollage.png — no legacy Ep43ThumbnailA.tsx.
 */
export const Ep43Compositions: React.FC = () => {
  const ch01 = getEp43Chapter("ch01");
  const ch02 = getEp43Chapter("ch02");
  const ch03 = getEp43Chapter("ch03");
  const ch04 = getEp43Chapter("ch04");
  const ch05 = getEp43Chapter("ch05");
  const ch06 = getEp43Chapter("ch06");
  const short1 = getEp43Short("short1");
  const short2 = getEp43Short("short2");

  return (
    <Folder name="Ep43-Self-Climbing-Cranes">
      <Composition
        id="Ep43Master16x9"
        component={Ep43Master16x9}
        durationInFrames={timeline.totalFrames}
        fps={timeline.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep43Ch01" component={Ep43Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep43Ch02" component={Ep43Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep43Ch03" component={Ep43Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep43Ch04" component={Ep43Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep43Ch05" component={Ep43Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep43Ch06" component={Ep43Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep43Short1Vertical"
        component={Ep43Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep43Short2Vertical"
        component={Ep43Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
