import React from "react";
import { Composition, Folder } from "remotion";
import { EP38_TIMELINE, getEp38Chapter, getEp38Short } from "./ep38Data";
import { Ep38Master16x9 } from "./Ep38Master16x9";
import { Ep38Chapter01 } from "./Ep38Chapter01";
import { Ep38Chapter02 } from "./Ep38Chapter02";
import { Ep38Chapter03 } from "./Ep38Chapter03";
import { Ep38Chapter04 } from "./Ep38Chapter04";
import { Ep38Chapter05 } from "./Ep38Chapter05";
import { Ep38Chapter06 } from "./Ep38Chapter06";
import { Ep38Short1Vertical } from "./Ep38Short1Vertical";
import { Ep38Short2Vertical } from "./Ep38Short2Vertical";

/**
 * Ep38 Compositions (v12.6): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 38/Ep38_Thumbnail_A_EditorialCollage.png — no legacy Ep38ThumbnailA.tsx.
 */
export const Ep38Compositions: React.FC = () => {
  const ch01 = getEp38Chapter("ch01");
  const ch02 = getEp38Chapter("ch02");
  const ch03 = getEp38Chapter("ch03");
  const ch04 = getEp38Chapter("ch04");
  const ch05 = getEp38Chapter("ch05");
  const ch06 = getEp38Chapter("ch06");
  const short1 = getEp38Short("short1");
  const short2 = getEp38Short("short2");

  return (
    <Folder name="Ep38-Kansai-Sinking-Airport">
      <Composition
        id="Ep38Master16x9"
        component={Ep38Master16x9}
        durationInFrames={EP38_TIMELINE.totalFrames}
        fps={EP38_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep38Ch01" component={Ep38Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep38Ch02" component={Ep38Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep38Ch03" component={Ep38Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep38Ch04" component={Ep38Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep38Ch05" component={Ep38Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep38Ch06" component={Ep38Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep38Short1Vertical"
        component={Ep38Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep38Short2Vertical"
        component={Ep38Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
