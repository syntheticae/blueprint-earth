import React from "react";
import { Composition, Folder } from "remotion";
import timeline from "../../data/ep06_timeline.json";
import { Ep06Chapter01 } from "./Ep06Chapter01";
import { Ep06Chapter02 } from "./Ep06Chapter02";
import { Ep06Chapter03 } from "./Ep06Chapter03";
import { Ep06Chapter04 } from "./Ep06Chapter04";
import { Ep06Chapter05 } from "./Ep06Chapter05";
import { Ep06Chapter06 } from "./Ep06Chapter06";
import { Ep06Master16x9 } from "./Ep06Master16x9";
import { Ep06Teaser1Vertical } from "./Ep06Teaser1Vertical";
import { Ep06Teaser2Vertical } from "./Ep06Teaser2Vertical";
import { Ep06ThumbnailA_Collage } from "./Ep06ThumbnailA_Collage";

const CH_MAP = Object.fromEntries(timeline.chapters.map((c) => [c.id, c])) as Record<
  string,
  (typeof timeline.chapters)[number]
>;

export const Ep06Compositions: React.FC = () => {
  return (
    <Folder name="BlueprintEarth-EP06">
      <Composition
        id="Ep06Master16x9"
        component={Ep06Master16x9}
        durationInFrames={timeline.totalFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep06Ch01"
        component={Ep06Chapter01}
        durationInFrames={CH_MAP.ch01.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep06Ch02"
        component={Ep06Chapter02}
        durationInFrames={CH_MAP.ch02.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep06Ch03"
        component={Ep06Chapter03}
        durationInFrames={CH_MAP.ch03.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep06Ch04"
        component={Ep06Chapter04}
        durationInFrames={CH_MAP.ch04.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep06Ch05"
        component={Ep06Chapter05}
        durationInFrames={CH_MAP.ch05.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep06Ch06"
        component={Ep06Chapter06}
        durationInFrames={CH_MAP.ch06.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep06Teaser1Vertical"
        component={Ep06Teaser1Vertical}
        durationInFrames={timeline.teasers.teaser1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep06Teaser2Vertical"
        component={Ep06Teaser2Vertical}
        durationInFrames={timeline.teasers.teaser2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep06Thumbnail"
        component={Ep06ThumbnailA_Collage}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="Ep06ThumbnailA"
        component={Ep06ThumbnailA_Collage}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
    </Folder>
  );
};
