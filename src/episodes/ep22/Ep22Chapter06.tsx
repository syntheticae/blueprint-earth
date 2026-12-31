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
  BlueprintMapCanvas,
  BlueprintSpecCard,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp22Chapter } from "./ep22Data";
import { GpsBlockIIISatelliteCad3D } from "./Ep22Cad3D";
import { EP22_SPECIMEN_STAGES, renderEp22SpecimenSvg } from "./Ep22Specimen";

const TRANS = 16;

export const Ep22Chapter06: React.FC = () => {
  const ch = getEp22Chapter("ch06");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations [17.6, 19.3, 21.4, 7.5, 8.6] -> 13 shots; 6 live video, 6 World 1, 1 static plate; every video <= clip.durationSec!
  const g0 = buildShotGrid(seqDur[0], 3); // ~5.94s each (broll_13 & broll_14=7.0s)
  const g1 = buildShotGrid(seqDur[1], 3); // ~6.61s each (broll_12=7.0s)
  const g2 = buildShotGrid(seqDur[2], 3); // ~7.32s each (all 3 W1)
  const g3 = buildShotGrid(seqDur[3], 2); // ~4.03s each (broll_15=4.9s fits!)
  const g4 = buildShotGrid(seqDur[4], 2); // ~4.42s each (broll_01 & broll_03=7.0s)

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
          { file: "audio/sfx/blueprint_unfold.wav", startFrame: seqDur[0] + g1[2], durationFrames: 40, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 34, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Civilization's Hidden Nanosecond Backbone (Power Grids, 5G, Finance) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_infra_compare",
                startFrame: g0[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="BEYOND TURN-BY-TURN MAPS"
                    headline="EARTH'S INVISIBLE TIMING BACKBONE"
                    drawingNumber="CMP 22-09"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="POWER & TELECOM" title="GRIDS + 5G TOWERS" accent="brass" width={450}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Synchrophasor monitors and 5G tower handoffs require microsecond GPS timestamps nonstop.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep22/gps_satellite_cutout.png")}
                        style={{ width: 270, height: 225, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="AVIATION & MARKETS" title="RUNWAYS + EXCHANGES" accent="crimson" width={450} revealStartFrame={24}>
                        <div style={{ display: "inline-block", backgroundColor: V10_COLORS.crimsonPillBg, color: "#FFFFFF", padding: "4px 14px", borderRadius: 4, fontFamily: V10_FONTS.condensed, fontSize: 34, fontWeight: 700, letterSpacing: "0.02em" }}>
                          ZERO-MARGIN TIMING
                        </div>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, marginTop: 10 }}>
                          Without Einstein's 1915 fix, global infrastructure loses timing lock before dinner.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch06_power_grid_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_13_power_grid_4k.mp4"
                    imageSrc="media/ep22/broll_13_power_grid_4k_poster.jpg"
                    fieldStamp="CONTINENTAL POWER GRIDS • SYNCHROPHASOR GPS TIMING"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HIDDEN INFRASTRUCTURE ROLE"
                      value="AC PHASE LOCK"
                      sublabel="CATCHES CASCADING BLACKOUT SWINGS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={6}
                      durationFrames={115}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_5g_tower_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_14_telecom_5g_4k.mp4"
                    imageSrc="media/ep22/broll_14_telecom_5g_4k_poster.jpg"
                    fieldStamp="5G CELL TOWERS • MICROSECOND RADIO HANDOFFS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="TELECOM & STOCK EXCHANGES"
                      value="±1.5 μs SYNC"
                      sublabel="MILLIONS OF TIMESTAMPED TRADES"
                      position="bottom-left"
                      accent="brass"
                      startFrame={6}
                      durationFrames={115}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "left" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: Schriever Space Force Base & Global Monitor Network Map */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_schriever_ops_plate",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep22/plate_04_schriever_ops.jpg"
                    fieldStamp="SCHRIEVER SPACE FORCE BASE • COLORADO MASTER CONTROL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="24/7 CONSTELLATION CONTROL"
                      value="31 SPACECRAFT"
                      sublabel="CONTINUOUS EPHEMERIS & CLOCK UPLOADS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={6}
                      durationFrames={115}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_monitor_dishes_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_12_radio_array_hd.mp4"
                    imageSrc="media/ep22/broll_12_radio_array_hd_poster.jpg"
                    fieldStamp="GLOBAL GROUND MONITOR ANTENNAS • CONTINUOUS TRIMS"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch06_global_gps_map",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMapCanvas
                    eyebrow="GLOBAL GPS CONTROL SEGMENT"
                    title="SCHRIEVER SFB & MONITOR STATIONS"
                    center={[-35, 14]}
                    scale={295}
                    pins={[
                      { name: "SCHRIEVER SFB", lon: -104.5, lat: 38.8, tag: "MASTER CONTROL · CO", accent: true, labelSide: "top" },
                      { name: "CAPE CANAVERAL", lon: -80.6, lat: 28.5, tag: "GROUND ANTENNA · FL", labelSide: "bottom" },
                      { name: "ASCENSION IS.", lon: -14.4, lat: -7.9, tag: "ATLANTIC UPLINK", labelSide: "bottom" },
                      { name: "HAWAII", lon: -157.8, lat: 21.3, tag: "PACIFIC MONITOR", labelSide: "left" },
                      { name: "DIEGO GARCIA", lon: 72.4, lat: -7.3, tag: "INDIAN OCEAN", labelSide: "right" },
                    ]}
                    arcs={[
                      { from: [-104.5, 38.8], to: [-80.6, 28.5] },
                      { from: [-104.5, 38.8], to: [-14.4, -7.9], accent: true },
                      { from: [-104.5, 38.8], to: [-157.8, 21.3] },
                      { from: [-14.4, -7.9], to: [72.4, -7.3], label: "24/7 EPHEMERIS UPLINK" },
                    ]}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: Complete 4-Layer Relativistic Stack (SpecimenSpine Stage 3) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_specimen_stage3",
                startFrame: g2[0],
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-22"
                    specimenName="GPS RELATIVITY ARCHITECTURE"
                    stages={EP22_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.95}
                    renderSpecimenSvg={renderEp22SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch06_sat_cad_finale",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <GpsBlockIIISatelliteCad3D
                    eyebrow="ORBITAL ARCHITECTURE COMPLETE"
                    title="DETUNED ATOMS SYNCED TO SPACETIME"
                    drawingNumber="CAD 22-01F"
                  />
                ),
              },
              {
                id: "ch06_stack_compare",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="FROM 1915 CHALKBOARD TO POCKET SILICON"
                    headline="FOUR CORRECTIONS EVERY SECOND"
                    drawingNumber="CMP 22-10"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="LAYERS 1 & 2 · ORBIT" title="DETUNE + 4-SAT LOCK" accent="brass" width={450}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Factory −4.57 mHz cut cancels 38.6 μs/day while a 4th satellite cures your penny quartz crystal.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep22/quartz_receiver_cutout.png")}
                        style={{ width: 245, height: 225, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="LAYERS 3 & 4 · POCKET" title="OVAL TIDE + SAGNAC" accent="crimson" width={450} revealStartFrame={24}>
                        <div style={{ display: "inline-block", backgroundColor: V10_COLORS.crimsonPillBg, color: "#FFFFFF", padding: "4px 14px", borderRadius: 4, fontFamily: V10_FONTS.condensed, fontSize: 34, fontWeight: 700, letterSpacing: "0.02em" }}>
                          ±14 m + 40 m STRIPPED
                        </div>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, marginTop: 10 }}>
                          Phone silicon strips the 12-hour elliptical wave and subtracts Earth's eastward spin live.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Strip Einstein Out and Everything Fails Before Dinner */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_jet_landing_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_15_jet_landing_4k.mp4"
                    imageSrc="media/ep22/broll_15_jet_landing_4k_poster.jpg"
                    fieldStamp="PRECISION LANDING GUIDANCE • NANOSECOND INTEGRITY"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch06_final_specimen_hold",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-22"
                    specimenName="CURVED SPACETIME LOCKED"
                    stages={EP22_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.98}
                    renderSpecimenSvg={renderEp22SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 05: Finale Payoff — Pocket Relativity Detector on the Bridge */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_finale_bridge_broll",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_01_coastal_bridge_4k.mp4"
                    imageSrc="media/ep22/broll_01_coastal_bridge_4k_poster.jpg"
                    fieldStamp="BLUE DOT LANE LOCK • SYNCED TO CURVED SPACETIME"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="RIGHT IN YOUR PALM"
                      value="RELATIVITY"
                      sublabel="EVERYDAY SPACETIME DETECTOR"
                      position="bottom-left"
                      accent="brass"
                      startFrame={6}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_finale_highway_broll",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep22/broll_03_port_highway_4k.mp4"
                    imageSrc="media/ep22/broll_03_port_highway_4k_poster.jpg"
                    fieldStamp="BLUEPRINT EARTH • 38 MICROSECONDS SOLVED"
                    loopVideo={false}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
