import React from "react";
import { Composition, Folder, Still } from "remotion";
import { EP14_TIMELINE, getEp14Chapter, getEp14Teaser } from "./ep14Data";
import { Ep14Master16x9 } from "./Ep14Master16x9";
import { Ep14Chapter01 } from "./Ep14Chapter01";
import { Ep14Chapter02 } from "./Ep14Chapter02";
import { Ep14Chapter03 } from "./Ep14Chapter03";
import { Ep14Chapter04 } from "./Ep14Chapter04";
import { Ep14Chapter05 } from "./Ep14Chapter05";
import { Ep14Chapter06 } from "./Ep14Chapter06";
import { Ep14Teaser1Vertical } from "./Ep14Teaser1Vertical";
import { Ep14Teaser2Vertical } from "./Ep14Teaser2Vertical";
import { Ep14ThumbnailA_Collage } from "./Ep14ThumbnailA_Collage";

export const Ep14Compositions: React.FC = () => {
  const ch01 = getEp14Chapter("ch01");
  const ch02 = getEp14Chapter("ch02");
  const ch03 = getEp14Chapter("ch03");
  const ch04 = getEp14Chapter("ch04");
  const ch05 = getEp14Chapter("ch05");
  const ch06 = getEp14Chapter("ch06");
  const teaser1 = getEp14Teaser("teaser1");
  const teaser2 = getEp14Teaser("teaser2");

  return (
    <Folder name="Ep14-Deep-Geothermal-Gyrotron">
      <Composition
        id="Ep14Master16x9"
        component={Ep14Master16x9}
        durationInFrames={EP14_TIMELINE.totalFrames}
        fps={EP14_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep14Ch01" component={Ep14Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep14Ch02" component={Ep14Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep14Ch03" component={Ep14Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep14Ch04" component={Ep14Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep14Ch05" component={Ep14Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep14Ch06" component={Ep14Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep14Teaser1Vertical"
        component={Ep14Teaser1Vertical}
        durationInFrames={teaser1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep14Teaser2Vertical"
        component={Ep14Teaser2Vertical}
        durationInFrames={teaser2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still id="Ep14ThumbnailA" component={Ep14ThumbnailA_Collage} width={1280} height={720} />
    </Folder>
  );
};
