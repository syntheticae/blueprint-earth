import React from "react";
import { Composition, Folder, Still } from "remotion";
import { EP13_TIMELINE, getEp13Chapter, getEp13Teaser } from "./ep13Data";
import { Ep13Master16x9 } from "./Ep13Master16x9";
import { Ep13Chapter01 } from "./Ep13Chapter01";
import { Ep13Chapter02 } from "./Ep13Chapter02";
import { Ep13Chapter03 } from "./Ep13Chapter03";
import { Ep13Chapter04 } from "./Ep13Chapter04";
import { Ep13Chapter05 } from "./Ep13Chapter05";
import { Ep13Chapter06 } from "./Ep13Chapter06";
import { Ep13Teaser1Vertical } from "./Ep13Teaser1Vertical";
import { Ep13Teaser2Vertical } from "./Ep13Teaser2Vertical";
import { Ep13ThumbnailA_Collage } from "./Ep13ThumbnailA_Collage";

export const Ep13Compositions: React.FC = () => {
  const ch01 = getEp13Chapter("ch01");
  const ch02 = getEp13Chapter("ch02");
  const ch03 = getEp13Chapter("ch03");
  const ch04 = getEp13Chapter("ch04");
  const ch05 = getEp13Chapter("ch05");
  const ch06 = getEp13Chapter("ch06");
  const teaser1 = getEp13Teaser("teaser1");
  const teaser2 = getEp13Teaser("teaser2");

  return (
    <Folder name="Ep13-600kmh-Maglev">
      <Composition
        id="Ep13Master16x9"
        component={Ep13Master16x9}
        durationInFrames={EP13_TIMELINE.totalFrames}
        fps={EP13_TIMELINE.fps}
        width={1920}
        height={1080}
      />
      <Composition id="Ep13Ch01" component={Ep13Chapter01} durationInFrames={ch01.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep13Ch02" component={Ep13Chapter02} durationInFrames={ch02.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep13Ch03" component={Ep13Chapter03} durationInFrames={ch03.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep13Ch04" component={Ep13Chapter04} durationInFrames={ch04.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep13Ch05" component={Ep13Chapter05} durationInFrames={ch05.durationFrames} fps={30} width={1920} height={1080} />
      <Composition id="Ep13Ch06" component={Ep13Chapter06} durationInFrames={ch06.durationFrames} fps={30} width={1920} height={1080} />
      <Composition
        id="Ep13Teaser1Vertical"
        component={Ep13Teaser1Vertical}
        durationInFrames={teaser1.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep13Teaser2Vertical"
        component={Ep13Teaser2Vertical}
        durationInFrames={teaser2.durationFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still id="Ep13ThumbnailA" component={Ep13ThumbnailA_Collage} width={1280} height={720} />
    </Folder>
  );
};
