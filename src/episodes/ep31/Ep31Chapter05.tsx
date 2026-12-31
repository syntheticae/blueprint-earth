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
import { PrimarySourceProofCard } from "../../components/v9/PrimarySourceProofCard";
import {
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp31Chapter } from "./ep31Data";
import { AzimuthThrusterCad3D } from "./Ep31Cad3D";
import { DpThrusterAcousticSim, TendonResonanceWallSim } from "./Ep31Sims";

const TRANS = 16;

export const Ep31Chapter05: React.FC = () => {
  const ch = getEp31Chapter("ch05");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 3+4+2+4+3 = 16 shots (all B-roll <= 5.5s < 6.20s; 0 overlap with Ch04!)
  const g0 = buildShotGrid(seqDur[0], 3);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 2);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4 = buildShotGrid(seqDur[4], 3);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        openingSting={null}
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[0], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Elastic Stretch Limit Past 1,800 m */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b01_weld_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_07_steel_weld_close.mp4"
                    imageSrc="media/ep31/broll_07_steel_weld_close_poster.jpg"
                    fieldStamp="ELASTIC STIFFNESS LIMIT · LONGER STEEL = SOFTER SPRING"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE ELASTIC WALL"
                      value="1,800 m"
                      sublabel="DOUBLE LENGTH = DOUBLE SPRING STRETCH"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b01_resonance_sim",
                startFrame: g0[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NATURAL HEAVE FREQUENCY"
                    headline="PAST 1,800 m STEEL HITS WAVE RESONANCE"
                    drawingNumber="BPE-31-25"
                  >
                    <TendonResonanceWallSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b01_storm_wall_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_04_storm_waves_wall.mp4"
                    imageSrc="media/ep31/broll_04_storm_waves_wall_poster.jpg"
                    fieldStamp="EVERYDAY OCEAN SWELLS · 5 TO 12 SECOND PERIOD BAND"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="WAVE ENERGY BAND"
                      value="5–12 s"
                      sublabel="RESONANCE HAMMERS TENDONS TO FATIGUE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 02: Wave Resonance Comparison (1,200 m Safe vs 3,000 m Danger) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b02_versus_resonance",
                startFrame: g1[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="WHY TENDONS STOP AT ~1,800 m"
                    headline="3.0 s SAFE vs > 5.0 s WAVE RESONANCE"
                    drawingNumber="BPE-31-26"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "1,200 m TLP TENDONS",
                      title: "T = 3.0 s BOUNCE",
                      statBadge: "SAFE ZONE",
                      accent: "brass",
                      body: "Short stiff steel pipes stay well below everyday 5–12 second ocean swell frequencies.",
                    }}
                    rightCard={{
                      eyebrow: "3,000 m STEEL TENDONS",
                      title: "T > 5.0 s RESONANCE",
                      statBadge: "WAVE LOCK",
                      debunked: true,
                      accent: "crimson",
                      body: "Elastic pipe stretch drops vertical stiffness straight into the storm wave energy peak.",
                    }}
                    cutoutSrc="media/ep31/cutout_azimuth_thruster.png"
                    cutoutWidth={320}
                    cutoutHeight={300}
                  />
                ),
              },
              {
                id: "ch05_b02_anchor_chain_broll",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_06_anchor_chain_water.mp4"
                    imageSrc="media/ep31/broll_06_anchor_chain_water_poster.jpg"
                    fieldStamp="3,000 m ULTRA-DEEPWATER · ZERO TENDONS, ZERO ANCHORS"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollStickerCallout
                      label="DITCH ALL TETHERS"
                      sublabel="ACTIVE THRUST REPLACES STEEL"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={180}
                      stickerSrc="media/ep31/cutout_azimuth_thruster.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b02_resonance_reprise",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FREQUENCY AVOIDANCE LAW"
                    headline="NEVER MATCH OCEAN WAVE FREQUENCY"
                    drawingNumber="BPE-31-27"
                  >
                    <TendonResonanceWallSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b02_cad_thruster_tease",
                startFrame: g1[3],
                render: () => <AzimuthThrusterCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 03: Handoff to 3,000 m Dynamic Positioning (DP3) Drillships */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b03_dp_drillship_plate",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep31/plate_03_dp_drillship.jpg"
                    fieldStamp="ULTRA-DEEPWATER DP3 DRILLSHIP · 3,000 m OPEN OCEAN"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ZERO PHYSICAL ANCHORS"
                      value="3,000 m"
                      sublabel="HOVERING OVER A 0.5 m SEABED WELLHEAD"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b03_vessel_calm_broll",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_13_offshore_vessel_calm.mp4"
                    imageSrc="media/ep31/broll_13_offshore_vessel_calm_poster.jpg"
                    fieldStamp="OPEN-OCEAN STATION KEEPING · CONTINUOUS MICRO-CORRECTION"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="SEABED TARGET"
                      value="0.5 m HOLE"
                      sublabel="3 KILOMETERS STRAIGHT DOWN IN DARKNESS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: 4.0 s Acoustic Transponder Physics & Live 3D Azimuth Thruster CAD */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b04_dp_sim_ping",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SUBSEA ACOUSTIC TRANSPONDER LOOP"
                    headline="6 km SOUND TRIP = 4.0 SECONDS"
                    drawingNumber="BPE-31-29"
                  >
                    <DpThrusterAcousticSim />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b04_cad_thruster",
                startFrame: g3[1],
                render: () => <AzimuthThrusterCad3D />,
              },
              {
                id: "ch05_b04_foam_wash_broll",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_12_ocean_foam_turbulence.mp4"
                    imageSrc="media/ep31/broll_12_ocean_foam_turbulence_poster.jpg"
                    fieldStamp="360° SHROUDED THRUSTER WASH · FIGHTING 3-KNOT CURRENTS"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="THRUSTER POWER DRAW"
                      value="40 MW"
                      sublabel="DIESEL-ELECTRIC · 6 TO 8 AZIMUTH PODS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b04_imo_dp3_proof",
                startFrame: g3[3],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="IMO MSC.1/CIRC.1580 · DP CLASS 3"
                    dateLabel="STATION-KEEPING CODE"
                    headline="ZERO SINGLE-POINT FAILURE OVER 3 km WELLS"
                    quoteLines={[
                      "Equipment Class 3 vessels maintain exact heading and position",
                      "even after fire or flooding disables an entire watertight engine room.",
                    ]}
                    highlightPhrase="fire or flooding disables"
                    citation="IMO DP3 · REDUNDANCY SPEC"
                    companionStickerSrc="media/ep31/cutout_azimuth_thruster.png"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: DP3 SplitFlap Telemetry & Bridge to Category 5 Hurricane Failsafes */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b05_dp_splitflaps",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ULTRA-DEEPWATER DP3 TELEMETRY"
                    headline="ACTIVE THRUST LOCKS 60,000 t AT 3 km"
                    drawingNumber="BPE-31-30"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36, width: "100%", height: "100%" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 44, padding: "18px 36px", border: "1.5px dashed rgba(248,250,253,0.34)", borderRadius: 6, background: "rgba(10,31,58,0.42)" }}>
                        <Img src={staticFile("media/ep31/cutout_azimuth_thruster.png")} style={{ width: 240, height: 240, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(6,11,21,0.48))" }} />
                        <div style={{ maxWidth: 680 }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.brass, letterSpacing: "0.1em", marginBottom: 8 }}>
                            360° AZIMUTH PROPULSION + ACOUSTIC POSITIONING
                          </div>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 42, fontWeight: 700, color: V10_COLORS.line, lineHeight: 1.05, marginBottom: 8 }}>
                            HOLDING WITHIN 1.5 METERS WITHOUT A SINGLE ANCHOR
                          </div>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: "#E2E8F0", lineHeight: 1.35 }}>
                            40 MW of vectored thrust fights 3-knot currents nonstop — next, what happens when a Category 5 storm hits?
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 30, justifyContent: "center", alignItems: "center" }}>
                        <BlueprintSplitFlap label="SOUND TRIP" fromValue="0.0 s" toValue="4.0 s" accent="brass" flipFrame={4} width={440} fontSize={56} />
                        <BlueprintSplitFlap label="DP3 POWER" fromValue="00 MW" toValue="40 MW" accent="brass" flipFrame={8} width={440} fontSize={56} />
                        <BlueprintSplitFlap label="HOLD RADIUS" fromValue="±25 m" toValue="±1.5 m" accent="crimson" flipFrame={12} width={440} fontSize={56} />
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b05_cad_thruster_reprise",
                startFrame: g4[1],
                render: () => <AzimuthThrusterCad3D focus="shaft" />,
              },
              {
                id: "ch05_b05_dp_sim_final",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT: CHAPTER 06 // CATEGORY 5 SURVIVAL"
                    headline="SLIP JOINTS, SPLIT ZONES & 45 s EDS"
                    drawingNumber="BPE-31-30B"
                  >
                    <DpThrusterAcousticSim />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
