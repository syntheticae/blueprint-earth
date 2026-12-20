import React from "react";
import { Composition, Folder } from "remotion";
import timeline from "../../data/ep09_timeline.json";
import { Ep09Chapter01 } from "./Ep09Chapter01";
import { Ep09Chapter02 } from "./Ep09Chapter02";
import { Ep09Chapter03 } from "./Ep09Chapter03";
import { Ep09Chapter04 } from "./Ep09Chapter04";
import { Ep09Chapter05 } from "./Ep09Chapter05";
import { Ep09Chapter06 } from "./Ep09Chapter06";
import { Ep09Master16x9 } from "./Ep09Master16x9";
import { Ep09Teaser1Vertical } from "./Ep09Teaser1Vertical";
import { Ep09Teaser2Vertical } from "./Ep09Teaser2Vertical";
import { Ep09ThumbnailA_Collage } from "./Ep09ThumbnailA_Collage";

const CH_MAP = Object.fromEntries(timeline.chapters.map((c) => [c.id, c])) as Record<
  string,
  (typeof timeline.chapters)[number]
>;

export const Ep09Compositions: React.FC = () => {
  return (
    <Folder name="BlueprintEarth-EP09">
      <Composition
        id="Ep09Master16x9"
        component={Ep09Master16x9}
        durationInFrames={timeline.totalFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep09Ch01"
        component={Ep09Chapter01}
        durationInFrames={CH_MAP.ch01.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep09Ch02"
        component={Ep09Chapter02}
        durationInFrames={CH_MAP.ch02.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep09Ch03"
        component={Ep09Chapter03}
        durationInFrames={CH_MAP.ch03.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep09Ch04"
        component={Ep09Chapter04}
        durationInFrames={CH_MAP.ch04.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep09Ch05"
        component={Ep09Chapter05}
        durationInFrames={CH_MAP.ch05.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep09Ch06"
        component={Ep09Chapter06}
        durationInFrames={CH_MAP.ch06.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep09Teaser1Vertical"
        component={Ep09Teaser1Vertical}
        durationInFrames={timeline.teasers.teaser1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep09Teaser2Vertical"
        component={Ep09Teaser2Vertical}
        durationInFrames={timeline.teasers.teaser2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep09Thumbnail"
        component={Ep09ThumbnailA_Collage}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="Ep09ThumbnailA"
        component={Ep09ThumbnailA_Collage}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
    </Folder>
  );
};
