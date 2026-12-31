import React from "react";
import { Composition, Folder } from "remotion";
import timeline from "../../data/ep03_timeline.json";
import { Ep03Chapter01 } from "./Ep03Chapter01";
import { Ep03Chapter02 } from "./Ep03Chapter02";
import { Ep03Chapter03 } from "./Ep03Chapter03";
import { Ep03Chapter04 } from "./Ep03Chapter04";
import { Ep03Chapter05 } from "./Ep03Chapter05";
import { Ep03Chapter06 } from "./Ep03Chapter06";
import { Ep03Master16x9 } from "./Ep03Master16x9";
import { Ep03Teaser1Vertical } from "./Ep03Teaser1Vertical";
import { Ep03Teaser2Vertical } from "./Ep03Teaser2Vertical";
import { Ep03ThumbnailA_Collage } from "./Ep03ThumbnailA_Collage";
import { Ep03ThumbnailV3_TornBlueprint } from "./Ep03ThumbnailV3_TornBlueprint";
import { Ep03Thumbnail_CleanroomMonolith } from "./Ep03Thumbnail_CleanroomMonolith";

const CH_MAP = Object.fromEntries(timeline.chapters.map((c) => [c.id, c])) as Record<
  string,
  (typeof timeline.chapters)[number]
>;

export const Ep03Compositions: React.FC = () => {
  return (
    <Folder name="BlueprintEarth-EP03">
      <Composition
        id="Ep03Master16x9"
        component={Ep03Master16x9}
        durationInFrames={timeline.totalFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep03Ch01"
        component={Ep03Chapter01}
        durationInFrames={CH_MAP.ch01.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep03Ch02"
        component={Ep03Chapter02}
        durationInFrames={CH_MAP.ch02.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep03Ch03"
        component={Ep03Chapter03}
        durationInFrames={CH_MAP.ch03.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep03Ch04"
        component={Ep03Chapter04}
        durationInFrames={CH_MAP.ch04.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep03Ch05"
        component={Ep03Chapter05}
        durationInFrames={CH_MAP.ch05.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep03Ch06"
        component={Ep03Chapter06}
        durationInFrames={CH_MAP.ch06.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep03Teaser1Vertical"
        component={Ep03Teaser1Vertical}
        durationInFrames={timeline.teasers.teaser1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep03Teaser2Vertical"
        component={Ep03Teaser2Vertical}
        durationInFrames={timeline.teasers.teaser2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep03Thumbnail"
        component={Ep03Thumbnail_CleanroomMonolith}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="Ep03ThumbnailA"
        component={Ep03Thumbnail_CleanroomMonolith}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="Ep03ThumbnailTornDraft"
        component={Ep03ThumbnailV3_TornBlueprint}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="Ep03ThumbnailLegacyCollage"
        component={Ep03ThumbnailA_Collage}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
    </Folder>
  );
};
