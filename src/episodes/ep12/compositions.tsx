import React from "react";
import { Composition, Folder } from "remotion";
import timeline from "../../data/ep12_timeline.json";
import { Ep12Chapter01 } from "./Ep12Chapter01";
import { Ep12Chapter02 } from "./Ep12Chapter02";
import { Ep12Chapter03 } from "./Ep12Chapter03";
import { Ep12Chapter04 } from "./Ep12Chapter04";
import { Ep12Chapter05 } from "./Ep12Chapter05";
import { Ep12Chapter06 } from "./Ep12Chapter06";
import { Ep12Master16x9 } from "./Ep12Master16x9";
import { Ep12Teaser1Vertical } from "./Ep12Teaser1Vertical";
import { Ep12Teaser2Vertical } from "./Ep12Teaser2Vertical";
import { Ep12ThumbnailA_Collage } from "./Ep12ThumbnailA_Collage";

const CH_MAP = Object.fromEntries(timeline.chapters.map((c) => [c.id, c])) as Record<
  string,
  (typeof timeline.chapters)[number]
>;

export const Ep12Compositions: React.FC = () => {
  return (
    <Folder name="BlueprintEarth-EP12">
      <Composition
        id="Ep12Master16x9"
        component={Ep12Master16x9}
        durationInFrames={timeline.totalFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep12Ch01"
        component={Ep12Chapter01}
        durationInFrames={CH_MAP.ch01.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep12Ch02"
        component={Ep12Chapter02}
        durationInFrames={CH_MAP.ch02.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep12Ch03"
        component={Ep12Chapter03}
        durationInFrames={CH_MAP.ch03.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep12Ch04"
        component={Ep12Chapter04}
        durationInFrames={CH_MAP.ch04.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep12Ch05"
        component={Ep12Chapter05}
        durationInFrames={CH_MAP.ch05.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep12Ch06"
        component={Ep12Chapter06}
        durationInFrames={CH_MAP.ch06.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep12Teaser1Vertical"
        component={Ep12Teaser1Vertical}
        durationInFrames={timeline.teasers.teaser1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep12Teaser2Vertical"
        component={Ep12Teaser2Vertical}
        durationInFrames={timeline.teasers.teaser2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep12Thumbnail"
        component={Ep12ThumbnailA_Collage}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
    </Folder>
  );
};
