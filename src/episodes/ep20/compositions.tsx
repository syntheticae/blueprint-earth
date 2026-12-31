import React from "react";
import { Composition, Folder, Still } from "remotion";
import { EP20_TIMELINE, getEp20Chapter, getEp20Short } from "./ep20Data";
import { Ep20Master16x9 } from "./Ep20Master16x9";
import { Ep20Chapter01 } from "./Ep20Chapter01";
import { Ep20Chapter02 } from "./Ep20Chapter02";
import { Ep20Chapter03 } from "./Ep20Chapter03";
import { Ep20Chapter04 } from "./Ep20Chapter04";
import { Ep20Chapter05 } from "./Ep20Chapter05";
import { Ep20Chapter06 } from "./Ep20Chapter06";
import { Ep20Short1Vertical } from "./Ep20Short1Vertical";
import { Ep20Short2Vertical } from "./Ep20Short2Vertical";
import { Ep20ThumbnailA_Collage } from "./Ep20ThumbnailA_Collage";

export const Ep20Compositions: React.FC = () => {
  const ch01 = getEp20Chapter("ch01");
  const ch02 = getEp20Chapter("ch02");
  const ch03 = getEp20Chapter("ch03");
  const ch04 = getEp20Chapter("ch04");
  const ch05 = getEp20Chapter("ch05");
  const ch06 = getEp20Chapter("ch06");
  const short1 = getEp20Short("short1");
  const short2 = getEp20Short("short2");

  return (
    <Folder name="Ep20-SR71-Blackbird-Thermal-Engineering">
      <Composition
        id="Ep20Master16x9"
        component={Ep20Master16x9}
        durationInFrames={EP20_TIMELINE.totalFrames}
        fps={EP20_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep20Ch01" component={Ep20Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep20Ch02" component={Ep20Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep20Ch03" component={Ep20Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep20Ch04" component={Ep20Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep20Ch05" component={Ep20Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep20Ch06" component={Ep20Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep20Short1Vertical"
        component={Ep20Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep20Short2Vertical"
        component={Ep20Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still id="Ep20ThumbnailA" component={Ep20ThumbnailA_Collage} width={1280} height={720} />
    </Folder>
  );
};
