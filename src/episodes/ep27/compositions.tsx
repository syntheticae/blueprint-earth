import React from "react";
import { Composition, Folder } from "remotion";
import { EP27_TIMELINE, getEp27Chapter, getEp27Short } from "./ep27Data";
import { Ep27Master16x9 } from "./Ep27Master16x9";
import { Ep27Chapter01 } from "./Ep27Chapter01";
import { Ep27Chapter02 } from "./Ep27Chapter02";
import { Ep27Chapter03 } from "./Ep27Chapter03";
import { Ep27Chapter04 } from "./Ep27Chapter04";
import { Ep27Chapter05 } from "./Ep27Chapter05";
import { Ep27Chapter06 } from "./Ep27Chapter06";
import { Ep27Short1Vertical } from "./Ep27Short1Vertical";
import { Ep27Short2Vertical } from "./Ep27Short2Vertical";

/**
 * Ep27 Compositions (v12.4): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 27/Ep27_Thumbnail_A_EditorialCollage.png — no legacy Ep27ThumbnailA.tsx.
 */
export const Ep27Compositions: React.FC = () => {
  const ch01 = getEp27Chapter("ch01");
  const ch02 = getEp27Chapter("ch02");
  const ch03 = getEp27Chapter("ch03");
  const ch04 = getEp27Chapter("ch04");
  const ch05 = getEp27Chapter("ch05");
  const ch06 = getEp27Chapter("ch06");
  const short1 = getEp27Short("short1");
  const short2 = getEp27Short("short2");

  return (
    <Folder name="Ep27-Modern-Landfill-Vault">
      <Composition
        id="Ep27Master16x9"
        component={Ep27Master16x9}
        durationInFrames={EP27_TIMELINE.totalFrames}
        fps={EP27_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep27Ch01" component={Ep27Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep27Ch02" component={Ep27Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep27Ch03" component={Ep27Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep27Ch04" component={Ep27Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep27Ch05" component={Ep27Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep27Ch06" component={Ep27Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep27Short1Vertical"
        component={Ep27Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep27Short2Vertical"
        component={Ep27Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
