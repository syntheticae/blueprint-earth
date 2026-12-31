import React from "react";
import { Composition, Folder, Still } from "remotion";
import { EP19_TIMELINE, getEp19Chapter, getEp19Short } from "./ep19Data";
import { Ep19Master16x9 } from "./Ep19Master16x9";
import { Ep19Chapter01 } from "./Ep19Chapter01";
import { Ep19Chapter02 } from "./Ep19Chapter02";
import { Ep19Chapter03 } from "./Ep19Chapter03";
import { Ep19Chapter04 } from "./Ep19Chapter04";
import { Ep19Chapter05 } from "./Ep19Chapter05";
import { Ep19Chapter06 } from "./Ep19Chapter06";
import { Ep19Short1Vertical } from "./Ep19Short1Vertical";
import { Ep19Short2Vertical } from "./Ep19Short2Vertical";
import { Ep19ThumbnailA_Collage } from "./Ep19ThumbnailA_Collage";

export const Ep19Compositions: React.FC = () => {
  const ch01 = getEp19Chapter("ch01");
  const ch02 = getEp19Chapter("ch02");
  const ch03 = getEp19Chapter("ch03");
  const ch04 = getEp19Chapter("ch04");
  const ch05 = getEp19Chapter("ch05");
  const ch06 = getEp19Chapter("ch06");
  const short1 = getEp19Short("short1");
  const short2 = getEp19Short("short2");

  return (
    <Folder name="Ep19-Lake-Bled-Olszewski-Siphon">
      <Composition
        id="Ep19Master16x9"
        component={Ep19Master16x9}
        durationInFrames={EP19_TIMELINE.totalFrames}
        fps={EP19_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep19Ch01" component={Ep19Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep19Ch02" component={Ep19Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep19Ch03" component={Ep19Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep19Ch04" component={Ep19Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep19Ch05" component={Ep19Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep19Ch06" component={Ep19Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep19Short1Vertical"
        component={Ep19Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep19Short2Vertical"
        component={Ep19Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still id="Ep19ThumbnailA" component={Ep19ThumbnailA_Collage} width={1280} height={720} />
    </Folder>
  );
};
