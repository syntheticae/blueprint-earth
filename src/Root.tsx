import React from "react";
import { Composition, Folder } from "remotion";
import timeline from "./data/ep01_timeline.json";
import { Ep01Chapter01 } from "./episodes/ep01/Ep01Chapter01";
import { Ep01Chapter02 } from "./episodes/ep01/Ep01Chapter02";
import { Ep01Chapter03 } from "./episodes/ep01/Ep01Chapter03";
import { Ep01Chapter04 } from "./episodes/ep01/Ep01Chapter04";
import { Ep01Chapter05 } from "./episodes/ep01/Ep01Chapter05";
import { Ep01Chapter06 } from "./episodes/ep01/Ep01Chapter06";
import { Ep01Master16x9 } from "./episodes/ep01/Ep01Master16x9";
import { Ep01Teaser1Vertical } from "./episodes/ep01/Ep01Teaser1Vertical";
import { Ep01Teaser2Vertical } from "./episodes/ep01/Ep01Teaser2Vertical";
import { Ep01ThumbnailA_Collage } from "./episodes/ep01/Ep01ThumbnailA_Collage";
import { Ep01ThumbnailB_Depth } from "./episodes/ep01/Ep01ThumbnailB_Depth";
import { Ep01ThumbV1_ZineCollage } from "./episodes/ep01/Ep01ThumbV1_ZineCollage";
import { Ep01ThumbV2_FoldedDepth } from "./episodes/ep01/Ep01ThumbV2_FoldedDepth";
import { Ep01ThumbV3_TornBlueprint } from "./episodes/ep01/Ep01ThumbV3_TornBlueprint";
import { Ep02Compositions } from "./episodes/ep02/compositions";
import { Ep03Compositions } from "./episodes/ep03/compositions";
import { Ep04Compositions } from "./episodes/ep04/compositions";
import { Ep05Compositions } from "./episodes/ep05/compositions";
import { Ep06Compositions } from "./episodes/ep06/compositions";
import { Ep07Compositions } from "./episodes/ep07/compositions";
import { Ep08Compositions } from "./episodes/ep08/compositions";
import { Ep09Compositions } from "./episodes/ep09/compositions";
import { Ep10Compositions } from "./episodes/ep10/compositions";
import { Ep11Compositions } from "./episodes/ep11/compositions";
import { Ep12Compositions } from "./episodes/ep12/compositions";
import { Ep13Compositions } from "./episodes/ep13/compositions";
import { Ep14Compositions } from "./episodes/ep14/compositions";
import { Ep15Compositions } from "./episodes/ep15/compositions";
import { Ep16Compositions } from "./episodes/ep16/compositions";
import { Ep17Compositions } from "./episodes/ep17/compositions";
import { Ep18Compositions } from "./episodes/ep18/compositions";
import { Ep19Compositions } from "./episodes/ep19/compositions";
import { Ep20Compositions } from "./episodes/ep20/compositions";
import { Ep21Compositions } from "./episodes/ep21/compositions";
import { Ep22Compositions } from "./episodes/ep22/compositions";
import { Ep23Compositions } from "./episodes/ep23/compositions";
import { Ep24Compositions } from "./episodes/ep24/compositions";
import { Ep25Compositions } from "./episodes/ep25/compositions";
import { Ep26Compositions } from "./episodes/ep26/compositions";
import { Ep27Compositions } from "./episodes/ep27/compositions";
import { Ep28Compositions } from "./episodes/ep28/compositions";
import { Ep29Compositions } from "./episodes/ep29/compositions";
import { Ep30Compositions } from "./episodes/ep30/compositions";
import { Ep31Compositions } from "./episodes/ep31/compositions";
import { Ep32Compositions } from "./episodes/ep32/compositions";
import { Ep33Compositions } from "./episodes/ep33/compositions";
import { Ep34Compositions } from "./episodes/ep34/compositions";
import { Ep35Compositions } from "./episodes/ep35/compositions";
import { Ep36Compositions } from "./episodes/ep36/compositions";
import { Ep37Compositions } from "./episodes/ep37/compositions";
import { Ep38Compositions } from "./episodes/ep38/compositions";
import { Ep39Compositions } from "./episodes/ep39/compositions";
import { Ep40Compositions } from "./episodes/ep40/compositions";
import { Ep41Compositions } from "./episodes/ep41/compositions";
import { Ep42Compositions } from "./episodes/ep42/compositions";
import { Ep43Compositions } from "./episodes/ep43/compositions";
import { Ep44Compositions } from "./episodes/ep44/compositions";
import { BpeV10Showcase16x9, BpeV10Showcase9x16 } from "./components/v10/BpeV10Showcase";
import {
  BlueprintBannerFacebook,
  BlueprintBannerYouTube,
  BlueprintLogo1x1,
  BlueprintLogo1x1Paper,
} from "./brand/BlueprintBrandKit";

const CH_MAP = Object.fromEntries(timeline.chapters.map((c) => [c.id, c])) as Record<
  string,
  (typeof timeline.chapters)[number]
>;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="BlueprintEarth-EP01">
      <Composition
        id="Ep01Master16x9"
        component={Ep01Master16x9}
        durationInFrames={timeline.totalFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep01Ch01"
        component={Ep01Chapter01}
        durationInFrames={CH_MAP.ch01.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep01Ch02"
        component={Ep01Chapter02}
        durationInFrames={CH_MAP.ch02.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep01Ch03"
        component={Ep01Chapter03}
        durationInFrames={CH_MAP.ch03.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep01Ch04"
        component={Ep01Chapter04}
        durationInFrames={CH_MAP.ch04.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep01Ch05"
        component={Ep01Chapter05}
        durationInFrames={CH_MAP.ch05.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep01Ch06"
        component={Ep01Chapter06}
        durationInFrames={CH_MAP.ch06.durationFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep01Teaser1Vertical"
        component={Ep01Teaser1Vertical}
        durationInFrames={timeline.teasers.teaser1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep01Teaser2Vertical"
        component={Ep01Teaser2Vertical}
        durationInFrames={timeline.teasers.teaser2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep01Thumbnail"
        component={Ep01ThumbV3_TornBlueprint}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="Ep01ThumbnailA"
        component={Ep01ThumbV3_TornBlueprint}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="Ep01ThumbnailLegacyCollage"
        component={Ep01ThumbnailA_Collage}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="Ep01ThumbnailB"
        component={Ep01ThumbnailB_Depth}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="Ep01ThumbV1"
        component={Ep01ThumbV1_ZineCollage}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="Ep01ThumbV2"
        component={Ep01ThumbV2_FoldedDepth}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="Ep01ThumbV3"
        component={Ep01ThumbV3_TornBlueprint}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />
      </Folder>
      <Ep02Compositions />
      <Ep03Compositions />
      <Ep04Compositions />
      <Ep05Compositions />
      <Ep06Compositions />
      <Ep07Compositions />
      <Ep08Compositions />
      <Ep09Compositions />
      <Ep10Compositions />
      <Ep11Compositions />
      <Ep12Compositions />
      <Ep13Compositions />
      <Ep14Compositions />
      <Ep15Compositions />
      <Ep16Compositions />
      <Ep17Compositions />
      <Ep18Compositions />
      <Ep19Compositions />
      <Ep20Compositions />
      <Ep21Compositions />
      <Ep22Compositions />
      <Ep23Compositions />
      <Ep24Compositions />
      <Ep25Compositions />
      <Ep26Compositions />
      <Ep27Compositions />
      <Ep28Compositions />
      <Ep29Compositions />
      <Ep30Compositions />
      <Ep31Compositions />
      <Ep32Compositions />
      <Ep33Compositions />
      <Ep34Compositions />
      <Ep35Compositions />
      <Ep36Compositions />
      <Ep37Compositions />
      <Ep38Compositions />
      <Ep39Compositions />
      <Ep40Compositions />
      <Ep41Compositions />
      <Ep42Compositions />
      <Ep43Compositions />
      <Ep44Compositions />
      <Folder name="BlueprintEarth-v10-Showcase">
        <Composition
          id="BpeV10Showcase16x9"
          component={BpeV10Showcase16x9}
          durationInFrames={300}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="BpeV10Showcase9x16"
          component={BpeV10Showcase9x16}
          durationInFrames={150}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
      <Folder name="BlueprintEarth-Brand">
        <Composition
          id="BlueprintLogo1x1"
          component={BlueprintLogo1x1}
          durationInFrames={1}
          fps={30}
          width={1024}
          height={1024}
        />
        <Composition
          id="BlueprintLogo1x1Paper"
          component={BlueprintLogo1x1Paper}
          durationInFrames={1}
          fps={30}
          width={1024}
          height={1024}
        />
        <Composition
          id="BlueprintBannerYouTube"
          component={BlueprintBannerYouTube}
          durationInFrames={1}
          fps={30}
          width={2560}
          height={1440}
        />
        <Composition
          id="BlueprintBannerFacebook"
          component={BlueprintBannerFacebook}
          durationInFrames={1}
          fps={30}
          width={1640}
          height={624}
        />
      </Folder>
    </>
  );
};
