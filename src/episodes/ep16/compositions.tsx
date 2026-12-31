import React from "react";
import { Composition, Folder, Still } from "remotion";
import { EP16_TIMELINE, getEp16Chapter, getEp16Short, getEp16Teaser } from "./ep16Data";
import { Ep16Master16x9 } from "./Ep16Master16x9";
import { Ep16Chapter01 } from "./Ep16Chapter01";
import { Ep16Chapter02 } from "./Ep16Chapter02";
import { Ep16Chapter03 } from "./Ep16Chapter03";
import { Ep16Chapter04 } from "./Ep16Chapter04";
import { Ep16Chapter05 } from "./Ep16Chapter05";
import { Ep16Chapter06 } from "./Ep16Chapter06";
import { Ep16Teaser1Vertical } from "./Ep16Teaser1Vertical";
import { Ep16Short1Vertical } from "./Ep16Short1Vertical";
import { Ep16Short2Vertical } from "./Ep16Short2Vertical";
import { Ep16ThumbnailA_Collage } from "./Ep16ThumbnailA_Collage";

export const Ep16Compositions: React.FC = () => {
  const ch01 = getEp16Chapter("ch01");
  const ch02 = getEp16Chapter("ch02");
  const ch03 = getEp16Chapter("ch03");
  const ch04 = getEp16Chapter("ch04");
  const ch05 = getEp16Chapter("ch05");
  const ch06 = getEp16Chapter("ch06");
  const teaser1 = getEp16Teaser("teaser1");
  const short1 = getEp16Short("short1");
  const short2 = getEp16Short("short2");

  return (
    <Folder name="Ep16-Black-Start-Power-Grid">
      <Composition
        id="Ep16Master16x9"
        component={Ep16Master16x9}
        durationInFrames={EP16_TIMELINE.totalFrames}
        fps={EP16_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep16Ch01" component={Ep16Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep16Ch02" component={Ep16Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep16Ch03" component={Ep16Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep16Ch04" component={Ep16Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep16Ch05" component={Ep16Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep16Ch06" component={Ep16Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep16Teaser1Vertical"
        component={Ep16Teaser1Vertical}
        durationInFrames={teaser1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep16Short1Vertical"
        component={Ep16Short1Vertical}
        durationInFrames={short1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep16Short2Vertical"
        component={Ep16Short2Vertical}
        durationInFrames={short2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still id="Ep16ThumbnailA" component={Ep16ThumbnailA_Collage} width={1280} height={720} />
    </Folder>
  );
};
