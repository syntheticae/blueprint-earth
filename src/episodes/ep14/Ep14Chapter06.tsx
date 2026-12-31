import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  KineticMatchCutCard,
  KineticPhraseSlam,
  MultiAngleShotDirector,
  SplitScreenEvidence,
  architecturalSplitPush,
  blueprintFoldReveal,
  matchCutZoom,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp14Chapter, splitBeatAtSubMid } from "./ep14Data";
import { Ep14AudioBed } from "./Ep14AudioBed";

const TRANS = 16;

export const Ep14Chapter06: React.FC = () => {
  const ch = getEp14Chapter("ch06");
  const beats = splitBeatAtSubMid(ch.beats, 2, 0.48);
  const sequenceDurations = computeTransitionDurations(beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 3);
  const b1Grid = buildShotGrid(sequenceDurations[1], 4);
  const b2aGrid = buildShotGrid(sequenceDurations[2], 2);
  const b2bGrid = buildShotGrid(sequenceDurations[3], 3);
  const b3Grid = buildShotGrid(sequenceDurations[4], 3);

  return (
    <AbsoluteFill style={{ backgroundColor: "#142B47", overflow: "hidden" }}>
      <Ep14AudioBed
        narrationFile={ch.narrationFile}
        bgmFile={ch.bgmFile}
        sequenceDurations={sequenceDurations}
        transitionFrames={TRANS}
        transitionTriggers={transitionTriggers}
      />

      <TransitionSeries>
        {/* BEAT 01: The 2026 Masterstroke — We already built the power plants! (3 shots <= 5.9s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b0_towers",
                startFrame: b0Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep14/broll_06_cooling_towers_daylight.mp4"
                      imageSrc="media/ep14/plate_cooling_towers_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch06-b0a"
                    />
                    <KineticPhraseSlam
                      eyebrow="CHAPTER 06 • THE 2026 MASTERSTROKE"
                      phrase="WE ALREADY BUILT THEM"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch06_b0_hall",
                startFrame: b0Grid[1],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/tour_coal_turbine_hall.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="pan-right"
                      seed="ep14-ch06-b0b"
                    />
                    <KineticPhraseSlam
                      eyebrow="EVERY COAL & GAS STATION"
                      phrase="500°C STEAM TURBINE"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch06_b0_substation",
                startFrame: b0Grid[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/plate_cooling_towers_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-out"
                      seed="ep14-ch06-b0c"
                    />
                    <KineticPhraseSlam
                      eyebrow="HIGH-VOLTAGE GRID READY"
                      phrase="ALREADY WIRED IN"
                      accent="#38BDF8"
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={architecturalSplitPush()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Repowering Retired Coal Plants — Drill Right in the Parking Lot (4 shots <= 5.2s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b1_split_coal",
                startFrame: b1Grid[0],
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep14/plate_cooling_towers_daylight.jpg"
                    mediaVideoSrc="media/ep14/broll_06_cooling_towers_daylight.mp4"
                    mediaTag="RETIRED COAL STATION"
                    mediaMetric="SHUT DOWN BOILER"
                    evidenceTag="PARKING LOT RIG"
                    evidenceHeadline="PLUG IN EARTH"
                    evidenceTheme="paper"
                    lightingMode="daylight"
                    switchFrame={58}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep14/ep14_thumb_hero.jpg")}
                        style={{ width: "100%", height: "100%", objectFit: "cover", border: "2px solid rgba(14,42,77,0.28)" }}
                      />
                    }
                  />
                ),
              },
              {
                id: "ch06_b1_reuse_card",
                startFrame: b1Grid[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="BILLIONS IN INFRASTRUCTURE SAVED"
                    headline="ZERO NEW GRIDS"
                    subline="REUSE TURBINES • COOLING TOWERS • SUBSTATIONS"
                    accent={EDITORIAL.blueprintNavy}
                  />
                ),
              },
              {
                id: "ch06_b1_turbine_match",
                startFrame: b1Grid[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/tour_coal_turbine_hall.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch06-b1c"
                    />
                    <KineticPhraseSlam
                      eyebrow="EXACT THERMAL MATCH"
                      phrase="500°C DROP-IN STEAM"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch06_b1_clean_baseload",
                startFrame: b1Grid[3],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep14/broll_07_steam_plume_blue_sky.mp4"
                      imageSrc="media/ep14/plate_geothermal_plant_daylight.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="pan-left"
                      seed="ep14-ch06-b1d"
                    />
                    <KineticPhraseSlam
                      eyebrow="COAL TO ZERO-CARBON"
                      phrase="24/7 CLEAN BASELOAD"
                      accent="#38BDF8"
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03A: Honest 2026 Engineering Reality — 100 kW Texas/Oregon -> 1 MW Scale-Up (2 shots <= 5.5s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b2a_reality",
                startFrame: b2aGrid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/tour_gyrotron_cleanroom_lab.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch06-b2a"
                    />
                    <KineticPhraseSlam
                      eyebrow="2026 FIELD REALITY"
                      phrase="100 KW → 1 MW SCALE"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch06_b2a_split_field",
                startFrame: b2aGrid[1],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep14/tour_gyrotron_cleanroom_lab.jpg"
                    mediaVideoSrc="media/ep14/broll_05_science_optics_lab.mp4"
                    mediaTag="TEXAS & OREGON TESTS"
                    mediaMetric="100 KW RIGS"
                    evidenceTag="NEXT MILESTONE"
                    evidenceHeadline="1 MW FULL SCALE"
                    evidenceTheme="blueprint"
                    lightingMode="daylight"
                    switchFrame={58}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep14/plate_waveguide_corrugated_macro.jpg")}
                        style={{ width: "100%", height: "100%", objectFit: "cover", border: "2px solid rgba(244,241,234,0.28)" }}
                      />
                    }
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03B: Kilometer Waveguide Alignment & Commercial Cost Hurdles (2 shots <= 5.7s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b2b_arc",
                startFrame: b2bGrid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/plate_waveguide_corrugated_macro.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="pan-right"
                      seed="ep14-ch06-b2ba"
                    />
                    <KineticPhraseSlam
                      eyebrow="KM-SCALE PRECISION"
                      phrase="ZERO ARC BREAKDOWN"
                      accent={EDITORIAL.signalCrimson}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch06_b2b_cost_card",
                startFrame: b2bGrid[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="navy"
                    eyebrow="THE FINAL HURDLE"
                    headline="COMMERCIAL SCALE"
                    subline="DRIVING DEEP PER-WELL COST DOWN TO UTILITY PARITY"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch06_b2b_rig_scale",
                startFrame: b2bGrid[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/tour_drilling_rig_floor.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch06-b2bc"
                    />
                    <KineticPhraseSlam
                      eyebrow="COST PER KILOMETER"
                      phrase="UTILITY PARITY TARGET"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Grand Finale — NASA 4K ISS Earth Public Domain + Planetary Reactor (3 shots <= 5.4s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b3_beyond_weather",
                startFrame: b3Grid[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep14/broll_08_wind_turbines_daylight.mp4"
                      imageSrc="media/ep14/empty_iceland_geothermal_sky.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch06-b3a"
                    />
                    <KineticPhraseSlam
                      eyebrow="NO WIND OR SUN LIMIT"
                      phrase="POWER EVERYWHERE"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch06_b3_iss_earth",
                startFrame: b3Grid[1],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep14/broll_10_earth_crust_iss_pd.mp4"
                      imageSrc="media/ep14/empty_iceland_geothermal_sky.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep14-ch06-b3b"
                    />
                    <KineticPhraseSlam
                      eyebrow="20 KM UNDER EVERY CITY"
                      phrase="PLANETARY REACTOR"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch06_b3_outro_hero",
                startFrame: b3Grid[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep14/ep14_thumb_hero.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-out"
                      seed="ep14-ch06-b3c"
                    />
                    <KineticPhraseSlam
                      eyebrow="BLUEPRINT EARTH • EPISODE 14"
                      phrase="INFINITE HEAT BELOW"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={ch.words} mode="editorial16x9" />
    </AbsoluteFill>
  );
};
