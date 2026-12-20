import React from "react";
import { Composition, Folder } from "remotion";
import timeline from "../../data/ep10_timeline.json";
import { Ep10Chapter01 } from "./Ep10Chapter01";
import { Ep10Chapter02 } from "./Ep10Chapter02";
import { Ep10Chapter03 } from "./Ep10Chapter03";
import { Ep10Chapter04 } from "./Ep10Chapter04";
import { Ep10Chapter05 } from "./Ep10Chapter05";
import { Ep10Chapter06 } from "./Ep10Chapter06";
import { Ep10Master16x9 } from "./Ep10Master16x9";
import { Ep10Teaser1Vertical } from "./Ep10Teaser1Vertical";
import { Ep10Teaser2Vertical } from "./Ep10Teaser2Vertical";
import { Ep10ThumbnailA_Collage } from "./Ep10ThumbnailA_Collage";

const CH_MAP = Object.fromEntries(timeline.chapters.map((c) => [c.id, c])) as Record<
  string,
  (typeof timeline.chapters)[number]
>;

export const Ep10Compositions: React.FC = () => {
  return (
    <Folder name="BlueprintEarth-EP10">
      <Composition
        id="Ep10Master16x9"
        component={Ep10Master16x9}
        durationInFrames={timeline.totalFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep10Ch01"
        component={Ep10Chapter01}
        durationInFrames={CH_MAP.ch01.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep10Ch02"
        component={Ep10Chapter02}
        durationInFrames={CH_MAP.ch02.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep10Ch03"
        component={Ep10Chapter03}
        durationInFrames={CH_MAP.ch03.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep10Ch04"
        component={Ep10Chapter04}
        durationInFrames={CH_MAP.ch04.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep10Ch05"
        component={Ep10Chapter05}
        durationInFrames={CH_MAP.ch05.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep10Ch06"
        component={Ep10Chapter06}
        durationInFrames={CH_MAP.ch06.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep10Teaser1Vertical"
        component={Ep10Teaser1Vertical}
        durationInFrames={timeline.teasers.teaser1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep10Teaser2Vertical"
        component={Ep10Teaser2Vertical}
        durationInFrames={timeline.teasers.teaser2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep10Thumbnail"
        component={Ep10ThumbnailA_Collage}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
    </Folder>
  );
};
