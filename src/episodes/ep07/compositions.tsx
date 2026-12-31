import React from "react";
import { Composition, Folder } from "remotion";
import timeline from "../../data/ep07_timeline.json";
import { Ep07Chapter01 } from "./Ep07Chapter01";
import { Ep07Chapter02 } from "./Ep07Chapter02";
import { Ep07Chapter03 } from "./Ep07Chapter03";
import { Ep07Chapter04 } from "./Ep07Chapter04";
import { Ep07Chapter05 } from "./Ep07Chapter05";
import { Ep07Chapter06 } from "./Ep07Chapter06";
import { Ep07Master16x9 } from "./Ep07Master16x9";
import { Ep07Teaser1Vertical } from "./Ep07Teaser1Vertical";
import { Ep07Teaser2Vertical } from "./Ep07Teaser2Vertical";
import { Ep07ThumbnailA_Collage } from "./Ep07ThumbnailA_Collage";

const CH_MAP = Object.fromEntries(timeline.chapters.map((c) => [c.id, c])) as Record<
  string,
  (typeof timeline.chapters)[number]
>;

export const Ep07Compositions: React.FC = () => {
  return (
    <Folder name="BlueprintEarth-EP07">
      <Composition
        id="Ep07Master16x9"
        component={Ep07Master16x9}
        durationInFrames={timeline.totalFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep07Ch01"
        component={Ep07Chapter01}
        durationInFrames={CH_MAP.ch01.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep07Ch02"
        component={Ep07Chapter02}
        durationInFrames={CH_MAP.ch02.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep07Ch03"
        component={Ep07Chapter03}
        durationInFrames={CH_MAP.ch03.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep07Ch04"
        component={Ep07Chapter04}
        durationInFrames={CH_MAP.ch04.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep07Ch05"
        component={Ep07Chapter05}
        durationInFrames={CH_MAP.ch05.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep07Ch06"
        component={Ep07Chapter06}
        durationInFrames={CH_MAP.ch06.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep07Teaser1Vertical"
        component={Ep07Teaser1Vertical}
        durationInFrames={timeline.teasers.teaser1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep07Teaser2Vertical"
        component={Ep07Teaser2Vertical}
        durationInFrames={timeline.teasers.teaser2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep07Thumbnail"
        component={Ep07ThumbnailA_Collage}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="Ep07ThumbnailA"
        component={Ep07ThumbnailA_Collage}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
    </Folder>
  );
};
