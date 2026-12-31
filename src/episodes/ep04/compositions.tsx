import React from "react";
import { Composition, Folder } from "remotion";
import timeline from "../../data/ep04_timeline.json";
import { Ep04Chapter01 } from "./Ep04Chapter01";
import { Ep04Chapter02 } from "./Ep04Chapter02";
import { Ep04Chapter03 } from "./Ep04Chapter03";
import { Ep04Chapter04 } from "./Ep04Chapter04";
import { Ep04Chapter05 } from "./Ep04Chapter05";
import { Ep04Chapter06 } from "./Ep04Chapter06";
import { Ep04Master16x9 } from "./Ep04Master16x9";
import { Ep04Teaser1Vertical } from "./Ep04Teaser1Vertical";
import { Ep04Teaser2Vertical } from "./Ep04Teaser2Vertical";
import { Ep04ThumbnailA_Collage } from "./Ep04ThumbnailA_Collage";

const CH_MAP = Object.fromEntries(timeline.chapters.map((c) => [c.id, c])) as Record<
  string,
  (typeof timeline.chapters)[number]
>;

export const Ep04Compositions: React.FC = () => {
  return (
    <Folder name="BlueprintEarth-EP04">
      <Composition
        id="Ep04Master16x9"
        component={Ep04Master16x9}
        durationInFrames={timeline.totalFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep04Ch01"
        component={Ep04Chapter01}
        durationInFrames={CH_MAP.ch01.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep04Ch02"
        component={Ep04Chapter02}
        durationInFrames={CH_MAP.ch02.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep04Ch03"
        component={Ep04Chapter03}
        durationInFrames={CH_MAP.ch03.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep04Ch04"
        component={Ep04Chapter04}
        durationInFrames={CH_MAP.ch04.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep04Ch05"
        component={Ep04Chapter05}
        durationInFrames={CH_MAP.ch05.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep04Ch06"
        component={Ep04Chapter06}
        durationInFrames={CH_MAP.ch06.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep04Teaser1Vertical"
        component={Ep04Teaser1Vertical}
        durationInFrames={timeline.teasers.teaser1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep04Teaser2Vertical"
        component={Ep04Teaser2Vertical}
        durationInFrames={timeline.teasers.teaser2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep04Thumbnail"
        component={Ep04ThumbnailA_Collage}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="Ep04ThumbnailA"
        component={Ep04ThumbnailA_Collage}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
    </Folder>
  );
};
