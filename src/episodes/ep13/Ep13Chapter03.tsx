import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { CinemaMediaPlate } from "../../components/CinemaCameraRig";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  AnnotatedCutawayOverlay,
  GuidedCameraTour,
  KineticMatchCutCard,
  KineticPhraseSlam,
  MultiAngleShotDirector,
  NullFluxLevitationSim,
  SplitScreenEvidence,
  VisualMetaphorStage,
  blueprintFoldReveal,
  matchCutZoom,
  shutterIrisWipe,
  whipPanSlide,
} from "../../components/v6";
import { computeTransitionDurations, computeTransitionTriggerFrames, findWordFrame } from "../../lib/autoBeatTimeline";
import { buildShotGrid, clampShotStarts, getEp13Chapter, splitBeatAtSubMid, toLocalWordFrame } from "./ep13Data";
import { Ep13AudioBed } from "./Ep13AudioBed";

const TRANS = 16;

export const Ep13Chapter03: React.FC = () => {
  const ch = getEp13Chapter("ch03");
  const beats = splitBeatAtSubMid(ch.beats, 2, 0.49);
  const sequenceDurations = computeTransitionDurations(beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(sequenceDurations, TRANS);

  const b0Grid = buildShotGrid(sequenceDurations[0], 5);
  const b1Grid = buildShotGrid(sequenceDurations[1], 5);
  const b2Grid = buildShotGrid(sequenceDurations[2], 3);
  const b3Grid = buildShotGrid(sequenceDurations[3], 3);
  const b4Grid = buildShotGrid(sequenceDurations[4], 2);

  const b1StartSec = beats[1].startFrame / 30;
  const b1EndSec = beats[1].endFrame / 30;
  const rawBoeing = toLocalWordFrame(findWordFrame(ch.words, "Boeing", b1StartSec, 30, b1Grid[1], b1EndSec), 0, sequenceDurations[1], 0.20);
  const rawRetract = toLocalWordFrame(findWordFrame(ch.words, "one hundred fifty", b1StartSec, 30, b1Grid[2], b1EndSec), 0, sequenceDurations[1], 0.44);
  const b1Shots = clampShotStarts([0, rawBoeing, rawRetract, b1Grid[3], b1Grid[4]], sequenceDurations[1], 186, 105);

  return (
    <AbsoluteFill style={{ backgroundColor: "#142B47", overflow: "hidden" }}>
      <Ep13AudioBed
        narrationFile={ch.narrationFile}
        bgmFile={ch.bgmFile}
        sequenceDurations={sequenceDurations}
        transitionFrames={TRANS}
        transitionTriggers={transitionTriggers}
      />

      <TransitionSeries>
        {/* BEAT 01: Paradox — ZERO track electricity to levitate 400 tons! (5 crisp <= 5.0s angles!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b0_zero_watts",
                startFrame: b0Grid[0],
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="CHAPTER 03 • THE LEVITATION PARADOX"
                    headline="0 WATTS"
                    subline="TRACK ELECTRICITY USED TO HOLD 400 TONS ALOFT"
                    accent={EDITORIAL.blueprintNavy}
                  />
                ),
              },
              {
                id: "ch03_b0_fuji_hover",
                startFrame: b0Grid[1],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep13/broll_01_shinkansen_fuji.mp4"
                      imageSrc="media/ep13/ep13_thumb_hero.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep13-ch03-b0s1"
                    />
                    <KineticPhraseSlam
                      eyebrow="PASSIVE ELECTRODYNAMIC LIFT"
                      phrase="UNPOWERED GUIDEWAY"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch03_b0_wall_tour",
                startFrame: b0Grid[2],
                cutAccent: "punch",
                render: () => (
                  <GuidedCameraTour
                    imageSrc="media/ep13/tour_figure8_guideway_wall.jpg"
                    lightingMode="daylight"
                    stops={[
                      {
                        startFrame: 0,
                        focusX: 1080,
                        focusY: 540,
                        zoom: 1.15,
                        eyebrow: "CONCRETE U-CHANNEL SIDEWALLS",
                        metric: "ALUMINUM FIGURE-8 COILS",
                        accent: EDITORIAL.oxidizedBrass,
                      },
                      {
                        startFrame: 72,
                        focusX: 1520,
                        focusY: 560,
                        zoom: 1.56,
                        eyebrow: "DISCONNECTED FROM POWER GRID",
                        metric: "ZERO WIRING • PASSIVE LIFT",
                        accent: EDITORIAL.oxidizedBrass,
                      },
                    ]}
                  />
                ),
              },
              {
                id: "ch03_b0_split_coil",
                startFrame: b0Grid[3],
                cutAccent: "flash",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep13/tour_figure8_guideway_wall.jpg"
                    mediaTag="SIDEWALL ARRAY"
                    mediaMetric="THOUSANDS / KM"
                    evidenceTag="MOLDED SPECIMEN"
                    evidenceHeadline="0 V INPUT LOOP"
                    evidenceTheme="paper"
                    lightingMode="daylight"
                    switchFrame={64}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep13/figure8_coil_cutout.png")}
                        style={{ maxWidth: "84%", maxHeight: "84%", objectFit: "contain" }}
                      />
                    }
                  />
                ),
              },
              {
                id: "ch03_b0_coil_hero",
                startFrame: b0Grid[4],
                cutAccent: "punch",
                render: () => (
                  <DepthLayeredHero
                    bgImageSrc="media/ep13/empty_alpine_daylight_sky.jpg"
                    fgCutoutSrc="media/ep13/figure8_coil_cutout.png"
                    giantBackText="FIG-8"
                    giantFontSize={400}
                    giantTopPx={245}
                    topEyebrow="PASSIVE ALUMINUM WINDING"
                    topHeadline="NULL-FLUX GEOMETRY"
                    topHeadlineFontSize={56}
                    topAccentColor={EDITORIAL.oxidizedBrass}
                    lightingMode="daylight"
                    fgWidthPx={760}
                    fgBottomPx={125}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={shutterIrisWipe()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Boeing 737 Runway Takeoff & 150 km/h Retractable Landing Gear (5 shots <= 6.2s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b1_runway_broll",
                startFrame: b1Shots[0],
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep13/broll_06_jet_takeoff_runway.mp4"
                      imageSrc="media/ep13/empty_viaduct_blue_sky.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep13-ch03-jet"
                    />
                    <KineticPhraseSlam
                      eyebrow="SPEED CREATES INDUCTION"
                      phrase="TAKING OFF LIKE A JET"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch03_b1_metaphor",
                startFrame: b1Shots[1],
                cutAccent: "flash",
                render: () => (
                  <VisualMetaphorStage
                    bgImageSrc="media/ep13/empty_alpine_daylight_sky.jpg"
                    lightingMode="daylight"
                    eyebrow="AERODYNAMIC VS ELECTROMAGNETIC LIFTOFF"
                    headline="WHEELS UP AT 150 KM/H"
                    relationBadge="RETRACTABLE GEAR"
                    mode="balance-beam"
                    phase2Frame={72}
                    leftObject={{
                      cutoutSrc: "media/ep13/retractable_landing_wheel_cutout.png",
                      label: "L0 MAGLEV BOGIE WHEEL",
                      metric: "150 KM/H",
                      widthPx: 230,
                    }}
                    rightObject={{
                      cutoutSrc: "media/ep13/boeing_737_takeoff_cutout.png",
                      label: "BOEING 737 LIFTOFF",
                      metric: "260 KM/H",
                      widthPx: 430,
                    }}
                  />
                ),
              },
              {
                id: "ch03_b1_150_card",
                startFrame: b1Shots[2],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="navy"
                    eyebrow="TRANSITION THRESHOLD"
                    headline="150 KM/H"
                    subline="RUBBER LANDING WHEELS TUCK CLEANLY INSIDE HULL"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch03_b1_split_gear",
                startFrame: b1Shots[3],
                cutAccent: "punch",
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep13/tour_scmaglev_bogie_cryo.jpg"
                    mediaVideoSrc="media/ep13/broll_06_jet_takeoff_runway.mp4"
                    mediaTag="RUNWAY LIFTOFF"
                    mediaMetric="WHEELS UP"
                    evidenceTag="L0 BOGIE STRUT"
                    evidenceHeadline="FOLDED FLUSH"
                    evidenceTheme="paper"
                    lightingMode="daylight"
                    switchFrame={68}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep13/retractable_landing_wheel_cutout.png")}
                        style={{ maxWidth: "75%", maxHeight: "88%", objectFit: "contain" }}
                      />
                    }
                  />
                ),
              },
              {
                id: "ch03_b1_thumb_glide",
                startFrame: b1Shots[4],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/ep13_thumb_hero.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep13-ch03-glide"
                    />
                    <KineticPhraseSlam
                      eyebrow="ZERO ROLLING RESISTANCE"
                      phrase="10 CM PURE AIR"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03A: NullFluxLevitationSim — Equilibrium vs Downward Dip Restoring Lift (3 shots <= 5.4s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_sim_eq",
                startFrame: b2Grid[0],
                render: () => (
                  <AnnotatedCutawayOverlay
                    imageSrc="media/ep13/tour_figure8_guideway_wall.jpg"
                    eyebrow="CENTERLINE BALANCE"
                    headline="NULL-FLUX EQUILIBRIUM"
                    lightingMode="daylight"
                    diagramBackdrop
                    accent="#38BDF8"
                  >
                    <NullFluxLevitationSim width={1160} height={460} mode="equilibrium" />
                  </AnnotatedCutawayOverlay>
                ),
              },
              {
                id: "ch03_null_card",
                startFrame: b2Grid[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="UPPER LOOP − LOWER LOOP"
                    headline="NULL FLUX"
                    subline="EQUAL VOLTAGES CANCEL OUT → MINIMAL DRAG"
                    accent={EDITORIAL.blueprintNavy}
                  />
                ),
              },
              {
                id: "ch03_sim_dip",
                startFrame: b2Grid[2],
                cutAccent: "punch",
                render: () => (
                  <AnnotatedCutawayOverlay
                    imageSrc="media/ep13/tour_figure8_guideway_wall.jpg"
                    eyebrow="GRAVITY PULLS DOWN 1 MM"
                    headline="INSTANT RESTORING LIFT"
                    lightingMode="daylight"
                    diagramBackdrop
                    accent={EDITORIAL.oxidizedBrass}
                  >
                    <NullFluxLevitationSim width={1160} height={460} mode="restoring" />
                  </AnnotatedCutawayOverlay>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03B: Push Below + Pull Above + Live Dynamics (3 shots <= 5.5s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_split_live_sim",
                startFrame: b3Grid[0],
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep13/tour_figure8_guideway_wall.jpg"
                    mediaTag="REAL GUIDEWAY COILS"
                    mediaMetric="UNPOWERED"
                    evidenceTag="FARADAY + LENZ"
                    evidenceHeadline="PUSH BELOW • PULL ABOVE"
                    evidenceTheme="blueprint"
                    lightingMode="daylight"
                    switchFrame={72}
                    evidenceContent={<NullFluxLevitationSim width={780} height={360} mode="cycle" />}
                  />
                ),
              },
              {
                id: "ch03_b3_speed_broll",
                startFrame: b3Grid[1],
                cutAccent: "flash",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      videoSrc="media/ep13/broll_02_bullet_snow_alps.mp4"
                      imageSrc="media/ep13/empty_viaduct_blue_sky.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="dolly-in"
                      seed="ep13-ch03-b3b"
                    />
                    <KineticPhraseSlam
                      eyebrow="SELF-STABILIZING EQUILIBRIUM"
                      phrase="DOUBLE MAGNETIC LOCK"
                      accent={EDITORIAL.oxidizedBrass}
                    />
                  </AbsoluteFill>
                ),
              },
              {
                id: "ch03_b3_maglev_hover",
                startFrame: b3Grid[2],
                cutAccent: "punch",
                render: () => (
                  <AbsoluteFill>
                    <CinemaMediaPlate
                      imageSrc="media/ep13/empty_viaduct_blue_sky.jpg"
                      lightingMode="daylight"
                      leftScrim
                      preset="pan-left"
                      seed="ep13-ch03-b3c"
                    />
                    <KineticPhraseSlam
                      eyebrow="LATERAL GUIDANCE"
                      phrase="CROSS-WIRED WALLS"
                      accent="#38BDF8"
                    />
                  </AbsoluteFill>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Seismic self-centering bridge (2 shots <= 6.0s!) */}
        <TransitionSeries.Sequence durationInFrames={sequenceDurations[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b4_seismic",
                startFrame: b4Grid[0],
                render: () => (
                  <SplitScreenEvidence
                    mediaImageSrc="media/ep13/ep13_thumb_hero.jpg"
                    mediaVideoSrc="media/ep13/broll_07_mountain_rail_daylight.mp4"
                    mediaTag="MOUNTAIN CORRIDOR"
                    mediaMetric="SEISMIC SAFE"
                    evidenceTag="CROSSWIND & QUAKE LOCK"
                    evidenceHeadline="AUTO-CENTERED"
                    evidenceTheme="blueprint"
                    lightingMode="daylight"
                    switchFrame={72}
                    evidenceContent={
                      <Img
                        src={staticFile("media/ep13/ep13_thumb_hero.jpg")}
                        style={{ width: "100%", height: "100%", objectFit: "cover", border: "2px solid rgba(244,241,234,0.28)" }}
                      />
                    }
                  />
                ),
              },
              {
                id: "ch03_b4_zero_cpu",
                startFrame: b4Grid[1],
                cutAccent: "flash",
                render: () => (
                  <KineticMatchCutCard
                    theme="paper"
                    eyebrow="PASSIVE ELECTRODYNAMICS"
                    headline="ZERO COMPUTERS"
                    subline="PHYSICS ITSELF SLAMS IT BACK TO DEAD CENTER"
                    accent={EDITORIAL.blueprintNavy}
                  />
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
