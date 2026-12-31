import React from "react";
import { Composition, Folder } from "remotion";
import timeline from "../../data/ep08_timeline.json";
import { Ep08Chapter01 } from "./Ep08Chapter01";
import { Ep08Chapter02 } from "./Ep08Chapter02";
import { Ep08Chapter03 } from "./Ep08Chapter03";
import { Ep08Chapter04 } from "./Ep08Chapter04";
import { Ep08Chapter05 } from "./Ep08Chapter05";
import { Ep08Chapter06 } from "./Ep08Chapter06";
import { Ep08Master16x9 } from "./Ep08Master16x9";
import { Ep08Teaser1Vertical } from "./Ep08Teaser1Vertical";
import { Ep08Teaser2Vertical } from "./Ep08Teaser2Vertical";
import { Ep08ThumbnailA_Collage } from "./Ep08ThumbnailA_Collage";

const CH_MAP = Object.fromEntries(timeline.chapters.map((c) => [c.id, c])) as Record<
  string,
  (typeof timeline.chapters)[number]
>;

export const Ep08Compositions: React.FC = () => {
  return (
    <Folder name="BlueprintEarth-EP08">
      <Composition
        id="Ep08Master16x9"
        component={Ep08Master16x9}
        durationInFrames={timeline.totalFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep08Ch01"
        component={Ep08Chapter01}
        durationInFrames={CH_MAP.ch01.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep08Ch02"
        component={Ep08Chapter02}
        durationInFrames={CH_MAP.ch02.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep08Ch03"
        component={Ep08Chapter03}
        durationInFrames={CH_MAP.ch03.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep08Ch04"
        component={Ep08Chapter04}
        durationInFrames={CH_MAP.ch04.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep08Ch05"
        component={Ep08Chapter05}
        durationInFrames={CH_MAP.ch05.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep08Ch06"
        component={Ep08Chapter06}
        durationInFrames={CH_MAP.ch06.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep08Teaser1Vertical"
        component={Ep08Teaser1Vertical}
        durationInFrames={timeline.teasers.teaser1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep08Teaser2Vertical"
        component={Ep08Teaser2Vertical}
        durationInFrames={timeline.teasers.teaser2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep08Thumbnail"
        component={Ep08ThumbnailA_Collage}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="Ep08ThumbnailA"
        component={Ep08ThumbnailA_Collage}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
    </Folder>
  );
};
