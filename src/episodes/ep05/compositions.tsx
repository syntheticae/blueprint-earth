import React from "react";
import { Composition, Folder } from "remotion";
import timeline from "../../data/ep05_timeline.json";
import { Ep05Chapter01 } from "./Ep05Chapter01";
import { Ep05Chapter02 } from "./Ep05Chapter02";
import { Ep05Chapter03 } from "./Ep05Chapter03";
import { Ep05Chapter04 } from "./Ep05Chapter04";
import { Ep05Chapter05 } from "./Ep05Chapter05";
import { Ep05Chapter06 } from "./Ep05Chapter06";
import { Ep05Master16x9 } from "./Ep05Master16x9";
import { Ep05Teaser1Vertical } from "./Ep05Teaser1Vertical";
import { Ep05Teaser2Vertical } from "./Ep05Teaser2Vertical";
import { Ep05ThumbnailA_Collage } from "./Ep05ThumbnailA_Collage";

const CH_MAP = Object.fromEntries(timeline.chapters.map((c) => [c.id, c])) as Record<
  string,
  (typeof timeline.chapters)[number]
>;

export const Ep05Compositions: React.FC = () => {
  return (
    <Folder name="BlueprintEarth-EP05">
      <Composition
        id="Ep05Master16x9"
        component={Ep05Master16x9}
        durationInFrames={timeline.totalFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep05Ch01"
        component={Ep05Chapter01}
        durationInFrames={CH_MAP.ch01.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep05Ch02"
        component={Ep05Chapter02}
        durationInFrames={CH_MAP.ch02.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep05Ch03"
        component={Ep05Chapter03}
        durationInFrames={CH_MAP.ch03.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep05Ch04"
        component={Ep05Chapter04}
        durationInFrames={CH_MAP.ch04.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep05Ch05"
        component={Ep05Chapter05}
        durationInFrames={CH_MAP.ch05.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep05Ch06"
        component={Ep05Chapter06}
        durationInFrames={CH_MAP.ch06.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep05Teaser1Vertical"
        component={Ep05Teaser1Vertical}
        durationInFrames={timeline.teasers.teaser1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep05Teaser2Vertical"
        component={Ep05Teaser2Vertical}
        durationInFrames={timeline.teasers.teaser2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep05Thumbnail"
        component={Ep05ThumbnailA_Collage}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="Ep05ThumbnailA"
        component={Ep05ThumbnailA_Collage}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
    </Folder>
  );
};
