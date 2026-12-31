import React from "react";
import { Composition, Folder } from "remotion";
import { EP24_TIMELINE, getEp24Chapter, getEp24Short } from "./ep24Data";
import { Ep24Master16x9 } from "./Ep24Master16x9";
import { Ep24Chapter01 } from "./Ep24Chapter01";
import { Ep24Chapter02 } from "./Ep24Chapter02";
import { Ep24Chapter03 } from "./Ep24Chapter03";
import { Ep24Chapter04 } from "./Ep24Chapter04";
import { Ep24Chapter05 } from "./Ep24Chapter05";
import { Ep24Chapter06 } from "./Ep24Chapter06";
import { Ep24Short1Vertical } from "./Ep24Short1Vertical";
import { Ep24Short2Vertical } from "./Ep24Short2Vertical";

/**
 * Ep24 Compositions (v12.4): Direct Gate-A Nano Banana thumbnail installed straight to
 * Final/Episode 24/Ep24_Thumbnail_A_EditorialCollage.png — no legacy Ep24ThumbnailA.tsx.
 */
export const Ep24Compositions: React.FC = () => {
  const ch01 = getEp24Chapter("ch01");
  const ch02 = getEp24Chapter("ch02");
  const ch03 = getEp24Chapter("ch03");
  const ch04 = getEp24Chapter("ch04");
  const ch05 = getEp24Chapter("ch05");
  const ch06 = getEp24Chapter("ch06");
  const short1 = getEp24Short("short1");
  const short2 = getEp24Short("short2");

  return (
    <Folder name="Ep24-3D-NAND-Quantum-Traps">
      <Composition
        id="Ep24Master16x9"
        component={Ep24Master16x9}
        durationInFrames={EP24_TIMELINE.totalFrames}
        fps={EP24_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep24Ch01" component={Ep24Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep24Ch02" component={Ep24Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep24Ch03" component={Ep24Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep24Ch04" component={Ep24Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep24Ch05" component={Ep24Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep24Ch06" component={Ep24Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep24Short1Vertical"
        component={Ep24Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep24Short2Vertical"
        component={Ep24Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
