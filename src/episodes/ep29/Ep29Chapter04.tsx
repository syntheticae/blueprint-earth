import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp29Chapter, splitBeatsToFive } from "./ep29Data";
import { CosineApertureRainSim } from "./Ep29Sims";
import { EP29_SPECIMEN_STAGES, renderEp29SpecimenSvg } from "./Ep29Specimen";

const TRANS = 16;

const cardBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.38,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep29Chapter04: React.FC = () => {
  const ch = getEp29Chapter("ch04");
  const fiveBeats = splitBeatsToFive(ch.beats);
  const seqDur = computeTransitionDurations(fiveBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 3+3+3+3+3 = 15 shots (6 B-roll: 11,12,13,14,17 first-use + 05 @ startFromSec=1.8; ZERO Ch03/Ch05 overlap!)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 3);
  const g3 = buildShotGrid(seqDur[3], 3);
  const g4 = buildShotGrid(seqDur[4], 2);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting={null}
        sceneFoleyCues={[
          { file: "audio/sfx/caliper_click.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + seqDur[1] + g2[0], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Why Flat Panels Hit a Geometry Brick Wall Toward the Horizon */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_cosine_loss_sim",
                startFrame: g0[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FLAT-APERTURE PROJECTION PHYSICS"
                    headline="WHY FLAT PANELS HATE LOOKING SIDEWAYS"
                    drawingNumber="BPE-29-17"
                    tone="deep-lab"
                  >
                    <CosineApertureRainSim mode="cosine_loss" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_jet_clouds_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_17_nasa_orbit_dellingr.mp4"
                    imageSrc="media/ep29/broll_17_nasa_orbit_dellingr_poster.jpg"
                    fieldStamp="LOW ELEVATION HORIZON · STEEP SLANT ANGLE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="60° OFF CENTER"
                      value="cos(60°) = 0.50"
                      sublabel="50 cm SLAB SHRINKS TO 25 cm WIDE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_aperture_flap",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="FORESHORTENED COLLECTING AREA"
                    headline="HALF YOUR ANTENNA VANISHES AT 60°"
                    drawingNumber="BPE-29-17B"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="50 cm"
                        toValue="25 cm"
                        label="APPARENT APERTURE WIDTH · -3 dB GEOMETRIC LOSS"
                        accent="crimson"
                        flipFrame={5}
                        flipDuration={16}
                        width={540}
                        fontSize={72}
                      />
                      <Img
                        src={staticFile("media/ep29/cutout_01_flat_dish.png")}
                        style={{ width: 280, height: 242, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch04_cosine_formula_cards",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="COSINE PROJECTION LAW"
                    headline="EFFECTIVE AREA SHRINKS BY cos(θ)"
                    drawingNumber="BPE-29-17C"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="OVERHEAD PASS"
                        title="cos(0°) = 1.00"
                        statBadge="50 cm FULL"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_01_flat_dish.png")} style={{ width: 145, height: 125, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Incoming wavefront strikes every hexagonal copper element square-on.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="LOW HORIZON"
                        title="cos(60°) = 0.50"
                        revealStartFrame={5}
                        statBadge="25 cm SLIT"
                        accent="crimson"
                        debunked
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_03_beamformer_asic.png")} style={{ width: 138, height: 122, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Viewed obliquely, the slab looks half as wide and loses 3 dB of gain.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: StagedBlueprintChart — Effective Aperture vs Scan Angle (0° -> 75°) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_cosine_curve_chart",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="COSINE SCAN-LOSS CURVE"
                    headline="EFFECTIVE AREA DROPS FAST PAST 53°"
                    drawingNumber="BPE-29-18"
                    tone="cyanotype"
                  >
                    <StagedBlueprintChart
                      title="PROJECTED FLAT-PANEL APERTURE VS BEAM SCAN ANGLE"
                      subtitle="NORMALIZED EFFECTIVE COLLECTING WIDTH (% OF FULL 50 cm BOARD)"
                      maxValue={110}
                      width={1320}
                      height={540}
                      calloutText="53° FCC CONE LIMIT · -3 dB AT 60°"
                      calloutFrame={22}
                      series={[
                        {
                          name: "PROJECTED APERTURE cos(θ)",
                          color: "#F5C84B",
                          revealStartFrame: 4,
                          revealDurationFrames: 24,
                          points: [
                            { label: "0°", value: 100, displayValue: "100%" },
                            { label: "20°", value: 94, displayValue: "94%" },
                            { label: "40°", value: 77, displayValue: "77%" },
                            { label: "53°", value: 60, displayValue: "60%" },
                            { label: "60°", value: 50, displayValue: "50%" },
                            { label: "75°", value: 26, displayValue: "26%" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_boresight_vs_60_versus",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="FLAT BOARD VIEWING ANGLE"
                    headline="STRAIGHT UP VS 60° HORIZON CLIFF"
                    drawingNumber="BPE-29-18B"
                    tone="lit-drafting"
                    cutoutSrc="media/ep29/cutout_01_flat_dish.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "0° BORESIGHT",
                      title: "FULL 50 cm APERTURE",
                      statBadge: "100% POWER",
                      accent: "brass",
                      body: "Incoming waves hit perpendicular across all 1,280 copper tiles.",
                    }}
                    rightCard={{
                      eyebrow: "60° OFF-AXIS",
                      title: "25 cm APPARENT WIDTH",
                      statBadge: "-3 dB · 2× WIDE",
                      accent: "crimson",
                      debunked: true,
                      body: "Foreshortening cuts area in half and blurs the focused beam.",
                    }}
                  />
                ),
              },
              {
                id: "ch04_pond_ripples_broll2",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_05_water_ripples_pond.mp4"
                    imageSrc="media/ep29/broll_05_water_ripples_pond_poster.jpg"
                    fieldStamp="BEAM SMEAR EFFECT · HALF APERTURE = 2× WIDER BEAM"
                    preset="dolly-out"
                    loopVideo={false}
                    startFromSec={2.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="GEOMETRIC SQUEEZE"
                      value="-3.0 dB"
                      sublabel="PLUS 2× WIDER BEAM SPREAD AT 60°"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={190}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_beamwidth_flap",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="DIFFRACTION SPREAD PENALTY"
                    headline="SHRINKING APERTURE DOUBLES BEAM BLUR"
                    drawingNumber="BPE-29-18C"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="1× TIGHT"
                        toValue="2× SMEAR"
                        label="MAIN LOBE WIDENS AT 60° SCAN — RISKING ADJACENT SATS"
                        accent="crimson"
                        flipFrame={5}
                        flipDuration={16}
                        width={580}
                        fontSize={64}
                      />
                      <Img
                        src={staticFile("media/ep29/cutout_01_flat_dish.png")}
                        style={{ width: 270, height: 235, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: SpecimenSpine Stage 2 + 40°-53° FCC Scan Cone & Fixed 20° Mechanical Tilt */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_specimen_stage2",
                startFrame: g2[0],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-29-ARRAY"
                    specimenName="1,280-ELEMENT PHASED-ARRAY FLAT DISH"
                    stages={EP29_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.76}
                    renderSpecimenSvg={renderEp29SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch04_rooftop_tilt_plate2",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep29/plate_01_rooftop_dish.jpg"
                    fieldStamp="FIXED 20° MECHANICAL TILT · AIMED AT 53° ORBITAL BAND"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep29/cutout_01_flat_dish.png"
                      position="bottom-right"
                      label="20° FIXED TILT"
                      sublabel="POINTS 40°–53° CONE AT PEAK ORBITS"
                      accent="brass"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_scan_cone_cards",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="REGULATORY & GEOMETRIC BOUNDARIES"
                    headline="ONE STEADY TILT, THEN PURE ELECTRONICS"
                    drawingNumber="BPE-29-19"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="SETUP ANGLE"
                        title="20° FIXED MOUNT"
                        statBadge="1× BOLT"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_01_flat_dish.png")} style={{ width: 145, height: 125, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Tilts boresight toward the densest 53° inclination orbital shell at installation.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="FCC SPECTRUM FENCE"
                        title="40°–53° SCAN CONE"
                        revealStartFrame={5}
                        statBadge="LOCKED"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep29/cutout_03_beamformer_asic.png")} style={{ width: 138, height: 122, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Prevents smeared low-horizon beams from leaking into adjacent satellites.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (Part A): Earth's Atmosphere Joins the Fight — 50 mm/h Ku-Band Rain Fade (-10 dB / 90% Lost) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_rain_clouds_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_11_heavy_rain_clouds.mp4"
                    imageSrc="media/ep29/broll_11_heavy_rain_clouds_poster.jpg"
                    fieldStamp="12 GHz ATMOSPHERIC PATH · 25 mm WAVELENGTH"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="50 mm/h STORM"
                      value="-10 dB FADE"
                      sublabel="90% OF SIGNAL LOST IN MIDAIR"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_rain_fade_sim",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="KU-BAND RAIN & SLUSH PHYSICS"
                    headline="BIG RAINDROPS SCATTER 25 mm WAVES"
                    drawingNumber="BPE-29-20"
                    tone="deep-lab"
                  >
                    <CosineApertureRainSim mode="rain_fade" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_rain_curtain_broll",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_12_rain_curtain_horizon.mp4"
                    imageSrc="media/ep29/broll_12_rain_curtain_horizon_poster.jpg"
                    fieldStamp="TROPICAL DOWNPOUR · MIE SCATTERING ATTENUATION"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="POWER REMAINING"
                      value="ONLY 10%"
                      sublabel="10 dB DROP = 90% SIGNAL ABSORBED"
                      position="bottom-right"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* PART B (Beat 04): Wet Melting Slush Mirror & Bridge to Cost/Thermal Breakthrough */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_alpine_snow_broll",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_13_alpine_snow_roofs.mp4"
                    imageSrc="media/ep29/broll_13_alpine_snow_roofs_poster.jpg"
                    fieldStamp="WET MELTING SLUSH · DIELECTRIC SURFACE MIRROR"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="RADOME BLOCKAGE"
                      value="RF MIRROR"
                      sublabel="THIN WATER FILM BOUNCES OWN BEAM BACK"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_snowfall_village_broll",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_14_snowfall_village.mp4"
                    imageSrc="media/ep29/broll_14_snowfall_village_poster.jpg"
                    fieldStamp="CHAPTER 05 NEXT · FROM $1M FIGHTER RADAR TO $350"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep29/cutout_03_beamformer_asic.png"
                      position="bottom-right"
                      label="COST & HEAT"
                      sublabel="HOW SILICON CRUSHED PRICE 2,500×"
                      accent="brass"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
