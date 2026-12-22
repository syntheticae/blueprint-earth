import React from "react";
import { Composition, Folder, Still } from "remotion";
import { EP15_TIMELINE, getEp15Chapter, getEp15Short, getEp15Teaser } from "./ep15Data";
import { Ep15Master16x9 } from "./Ep15Master16x9";
import { Ep15Chapter01 } from "./Ep15Chapter01";
import { Ep15Chapter02 } from "./Ep15Chapter02";
import { Ep15Chapter03 } from "./Ep15Chapter03";
import { Ep15Chapter04 } from "./Ep15Chapter04";
import { Ep15Chapter05 } from "./Ep15Chapter05";
import { Ep15Chapter06 } from "./Ep15Chapter06";
import { Ep15Teaser1Vertical } from "./Ep15Teaser1Vertical";
import { Ep15Short1Vertical } from "./Ep15Short1Vertical";
import { Ep15Short2Vertical } from "./Ep15Short2Vertical";
import { Ep15ThumbnailA_Collage } from "./Ep15ThumbnailA_Collage";

export const Ep15Compositions: React.FC = () => {
  const ch01 = getEp15Chapter("ch01");
  const ch02 = getEp15Chapter("ch02");
  const ch03 = getEp15Chapter("ch03");
  const ch04 = getEp15Chapter("ch04");
  const ch05 = getEp15Chapter("ch05");
  const ch06 = getEp15Chapter("ch06");
  const teaser1 = getEp15Teaser("teaser1");
  const short1 = getEp15Short("short1");
  const short2 = getEp15Short("short2");

  return (
    <Folder name="Ep15-Mega-Dam-Cavitation">
      <Composition
        id="Ep15Master16x9"
        component={Ep15Master16x9}
        durationInFrames={EP15_TIMELINE.totalFrames}
        fps={EP15_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep15Ch01" component={Ep15Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep15Ch02" component={Ep15Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep15Ch03" component={Ep15Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep15Ch04" component={Ep15Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep15Ch05" component={Ep15Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep15Ch06" component={Ep15Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep15Teaser1Vertical"
        component={Ep15Teaser1Vertical}
        durationInFrames={teaser1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep15Short1Vertical"
        component={Ep15Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep15Short2Vertical"
        component={Ep15Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still id="Ep15ThumbnailA" component={Ep15ThumbnailA_Collage} width={1280} height={720} />
    </Folder>
  );
};
