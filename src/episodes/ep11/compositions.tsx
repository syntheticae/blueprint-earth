import React from "react";
import { Composition, Folder } from "remotion";
import timeline from "../../data/ep11_timeline.json";
import { Ep11Chapter01 } from "./Ep11Chapter01";
import { Ep11Chapter02 } from "./Ep11Chapter02";
import { Ep11Chapter03 } from "./Ep11Chapter03";
import { Ep11Chapter04 } from "./Ep11Chapter04";
import { Ep11Chapter05 } from "./Ep11Chapter05";
import { Ep11Chapter06 } from "./Ep11Chapter06";
import { Ep11Master16x9 } from "./Ep11Master16x9";
import { Ep11Teaser1Vertical } from "./Ep11Teaser1Vertical";
import { Ep11Teaser2Vertical } from "./Ep11Teaser2Vertical";
import { Ep11ThumbnailA_Collage } from "./Ep11ThumbnailA_Collage";

const CH_MAP = Object.fromEntries(timeline.chapters.map((c) => [c.id, c])) as Record<
  string,
  (typeof timeline.chapters)[number]
>;

export const Ep11Compositions: React.FC = () => {
  return (
    <Folder name="BlueprintEarth-EP11">
      <Composition
        id="Ep11Master16x9"
        component={Ep11Master16x9}
        durationInFrames={timeline.totalFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep11Ch01"
        component={Ep11Chapter01}
        durationInFrames={CH_MAP.ch01.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep11Ch02"
        component={Ep11Chapter02}
        durationInFrames={CH_MAP.ch02.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep11Ch03"
        component={Ep11Chapter03}
        durationInFrames={CH_MAP.ch03.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep11Ch04"
        component={Ep11Chapter04}
        durationInFrames={CH_MAP.ch04.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep11Ch05"
        component={Ep11Chapter05}
        durationInFrames={CH_MAP.ch05.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep11Ch06"
        component={Ep11Chapter06}
        durationInFrames={CH_MAP.ch06.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep11Teaser1Vertical"
        component={Ep11Teaser1Vertical}
        durationInFrames={timeline.teasers.teaser1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep11Teaser2Vertical"
        component={Ep11Teaser2Vertical}
        durationInFrames={timeline.teasers.teaser2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep11Thumbnail"
        component={Ep11ThumbnailA_Collage}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
    </Folder>
  );
};
