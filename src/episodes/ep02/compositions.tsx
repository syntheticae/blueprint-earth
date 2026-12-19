import React from "react";
import { Composition, Folder } from "remotion";
import timeline from "../../data/ep02_timeline.json";
import { Ep02Chapter01 } from "./Ep02Chapter01";
import { Ep02Chapter02 } from "./Ep02Chapter02";
import { Ep02Chapter03 } from "./Ep02Chapter03";
import { Ep02Chapter04 } from "./Ep02Chapter04";
import { Ep02Chapter05 } from "./Ep02Chapter05";
import { Ep02Chapter06 } from "./Ep02Chapter06";
import { Ep02Master16x9 } from "./Ep02Master16x9";
import { Ep02Teaser1Vertical } from "./Ep02Teaser1Vertical";
import { Ep02Teaser2Vertical } from "./Ep02Teaser2Vertical";
import { Ep02ThumbnailA_Collage } from "./Ep02ThumbnailA_Collage";
import { Ep02ThumbnailV2_FoldedDepth } from "./Ep02ThumbnailV2_FoldedDepth";

const CH_MAP = Object.fromEntries(timeline.chapters.map((c) => [c.id, c])) as Record<
  string,
  (typeof timeline.chapters)[number]
>;

export const Ep02Compositions: React.FC = () => {
  return (
    <Folder name="BlueprintEarth-EP02">
      <Composition
        id="Ep02Master16x9"
        component={Ep02Master16x9}
        durationInFrames={timeline.totalFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep02Ch01"
        component={Ep02Chapter01}
        durationInFrames={CH_MAP.ch01.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep02Ch02"
        component={Ep02Chapter02}
        durationInFrames={CH_MAP.ch02.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep02Ch03"
        component={Ep02Chapter03}
        durationInFrames={CH_MAP.ch03.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep02Ch04"
        component={Ep02Chapter04}
        durationInFrames={CH_MAP.ch04.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep02Ch05"
        component={Ep02Chapter05}
        durationInFrames={CH_MAP.ch05.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep02Ch06"
        component={Ep02Chapter06}
        durationInFrames={CH_MAP.ch06.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep02Teaser1Vertical"
        component={Ep02Teaser1Vertical}
        durationInFrames={timeline.teasers.teaser1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep02Teaser2Vertical"
        component={Ep02Teaser2Vertical}
        durationInFrames={timeline.teasers.teaser2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep02Thumbnail"
        component={Ep02ThumbnailV2_FoldedDepth}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="Ep02ThumbnailA"
        component={Ep02ThumbnailV2_FoldedDepth}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="Ep02ThumbnailLegacyCollage"
        component={Ep02ThumbnailA_Collage}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
    </Folder>
  );
};
