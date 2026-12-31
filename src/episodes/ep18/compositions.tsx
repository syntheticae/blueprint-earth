import React from "react";
import { Composition, Folder, Still } from "remotion";
import { EP18_TIMELINE, getEp18Chapter, getEp18Short } from "./ep18Data";
import { Ep18Master16x9 } from "./Ep18Master16x9";
import { Ep18Chapter01 } from "./Ep18Chapter01";
import { Ep18Chapter02 } from "./Ep18Chapter02";
import { Ep18Chapter03 } from "./Ep18Chapter03";
import { Ep18Chapter04 } from "./Ep18Chapter04";
import { Ep18Chapter05 } from "./Ep18Chapter05";
import { Ep18Chapter06 } from "./Ep18Chapter06";
import { Ep18Short1Vertical } from "./Ep18Short1Vertical";
import { Ep18Short2Vertical } from "./Ep18Short2Vertical";
import { Ep18ThumbnailA_Collage } from "./Ep18ThumbnailA_Collage";

export const Ep18Compositions: React.FC = () => {
  const ch01 = getEp18Chapter("ch01");
  const ch02 = getEp18Chapter("ch02");
  const ch03 = getEp18Chapter("ch03");
  const ch04 = getEp18Chapter("ch04");
  const ch05 = getEp18Chapter("ch05");
  const ch06 = getEp18Chapter("ch06");
  const short1 = getEp18Short("short1");
  const short2 = getEp18Short("short2");

  return (
    <Folder name="Ep18-Leaning-Tower-Pisa-Stabilization">
      <Composition
        id="Ep18Master16x9"
        component={Ep18Master16x9}
        durationInFrames={EP18_TIMELINE.totalFrames}
        fps={EP18_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep18Ch01" component={Ep18Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep18Ch02" component={Ep18Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep18Ch03" component={Ep18Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep18Ch04" component={Ep18Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep18Ch05" component={Ep18Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep18Ch06" component={Ep18Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep18Short1Vertical"
        component={Ep18Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep18Short2Vertical"
        component={Ep18Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still id="Ep18ThumbnailA" component={Ep18ThumbnailA_Collage} width={1280} height={720} />
    </Folder>
  );
};
