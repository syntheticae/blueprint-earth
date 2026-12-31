import React from "react";
import { Composition, Folder, Still } from "remotion";
import { EP17_TIMELINE, getEp17Chapter, getEp17Short } from "./ep17Data";
import { Ep17Master16x9 } from "./Ep17Master16x9";
import { Ep17Chapter01 } from "./Ep17Chapter01";
import { Ep17Chapter02 } from "./Ep17Chapter02";
import { Ep17Chapter03 } from "./Ep17Chapter03";
import { Ep17Chapter04 } from "./Ep17Chapter04";
import { Ep17Chapter05 } from "./Ep17Chapter05";
import { Ep17Chapter06 } from "./Ep17Chapter06";
import { Ep17Short1Vertical } from "./Ep17Short1Vertical";
import { Ep17Short2Vertical } from "./Ep17Short2Vertical";
import { Ep17ThumbnailA_Collage } from "./Ep17ThumbnailA_Collage";

export const Ep17Compositions: React.FC = () => {
  const ch01 = getEp17Chapter("ch01");
  const ch02 = getEp17Chapter("ch02");
  const ch03 = getEp17Chapter("ch03");
  const ch04 = getEp17Chapter("ch04");
  const ch05 = getEp17Chapter("ch05");
  const ch06 = getEp17Chapter("ch06");
  const short1 = getEp17Short("short1");
  const short2 = getEp17Short("short2");

  return (
    <Folder name="Ep17-Runaway-Truck-Gravel-Physics">
      <Composition
        id="Ep17Master16x9"
        component={Ep17Master16x9}
        durationInFrames={EP17_TIMELINE.totalFrames}
        fps={EP17_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep17Ch01" component={Ep17Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep17Ch02" component={Ep17Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep17Ch03" component={Ep17Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep17Ch04" component={Ep17Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep17Ch05" component={Ep17Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep17Ch06" component={Ep17Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep17Short1Vertical"
        component={Ep17Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep17Short2Vertical"
        component={Ep17Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still id="Ep17ThumbnailA" component={Ep17ThumbnailA_Collage} width={1280} height={720} />
    </Folder>
  );
};
