import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { PrimarySourceProofCard } from "../../components/v9/PrimarySourceProofCard";
import {
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  ShortsParadoxHookV10,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp29Short } from "./ep29Data";
import { PhasedArrayPcbCad3D } from "./Ep29Cad3D";
import { LeoOrbitHandoffSim, PhasedArrayBeamSteerSim } from "./Ep29Sims";

const TRANS = 10;

const vBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.35,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep29Short1Vertical: React.FC = () => {
  const short = getEp29Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 2+4+4+4+4 = 18 shots (ALL <= 3.4s <= 3.6s; 100% native 1080x1920 portrait B-roll; 0 adjacent repeats!)
  const g0 = buildShotGrid(seqDur[0], 2);
  const g1 = buildShotGrid(seqDur[1], 4);
  const g2 = buildShotGrid(seqDur[2], 4);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4 = buildShotGrid(seqDur[4], 4);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={short.narrationFile}
        bgmMode="master"
        pauseWindowsSec={short.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/breaker_snap.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, seqDur[0] - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] - TRANS * 4 + g4[0]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (s1_hook): Zero Motors Tracking 4-Minute Orbital Passes */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep29/broll_v01_alpine_roof_v.mp4"
                    imageSrc="media/ep29/broll_v01_alpine_roof_v_poster.jpg"
                    eyebrow="ZERO MOTORS · 550 km LEO"
                    headline="NO GEARS. 27,000 km/h LOCK."
                    forceLabel=""
                    targetX={480}
                    targetY={900}
                    counterFrom="0 rpm"
                    counterTo="20.8 ps"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <rect x={64} y={135} width={300} height={235} rx={12} fill="rgba(217,30,54,0.36)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={214} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
                          0 MOTORS
                        </text>
                        <text x={214} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          BOLTED COMPLETELY FLAT
                        </text>

                        <line x1={404} y1={115} x2={404} y2={392} stroke={V10_COLORS.brass} strokeWidth={3.5} strokeDasharray="10 8" />

                        <rect x={442} y={135} width={304} height={235} rx={12} fill="rgba(20,86,166,0.84)" stroke={V10_COLORS.brass} strokeWidth={4.5} />
                        <text x={594} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.brass}>
                          1,280 TILES
                        </text>
                        <text x={594} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          PICOSECOND WAVE STEER
                        </text>

                        <text x={404} y={462} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.brass}>
                          PURE TIMING REPLACES METAL
                        </text>
                        <text x={404} y={506} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill="#FFFFFF">
                          4-MINUTE PASSES · ZERO CALL DROPS
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_b1_orbit_v",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_v06_orbit_earth_v.mp4"
                    imageSrc="media/ep29/broll_v06_orbit_earth_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="LOW EARTH ORBIT"
                      value="4 MIN PASS"
                      sublabel="27,000 km/h SPACECRAFT OVERHEAD"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={72}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (s1_ripples): Calm Pond Ripple-Tank Analogy */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_water_ripples_v",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_v02_water_ripples_v.mp4"
                    imageSrc="media/ep29/broll_v02_water_ripples_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="RIPPLE-TANK SECRET"
                      value="STAGGERED"
                      sublabel="OFFSET PEBBLES TILT THE WAVEFRONT"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={72}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b2_boresight_sim_v",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WAVEFRONT INTERFERENCE"
                    headline="OFFSET CIRCLES BUILD A TILTED WALL"
                    drawingNumber="S1-01"
                    tone="cyanotype"
                    vertical
                  >
                    <PhasedArrayBeamSteerSim mode="boresight" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b2_versus_v",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="CONSTRUCTIVE VS DESTRUCTIVE"
                    headline="PEAKS STACK WHILE SIDE WAVES CANCEL"
                    drawingNumber="S1-02"
                    tone="lit-drafting"
                    cutoutSrc="media/ep29/cutout_03_beamformer_asic.png"
                    connectorLabel="VS"
                    vertical
                    leftCard={{
                      eyebrow: "OTHER ANGLES",
                      title: "CANCELS FLAT",
                      statBadge: "ZERO LEAK",
                      accent: "crimson",
                      debunked: true,
                      body: "Peaks meet troughs and erase off-axis radio waves.",
                    }}
                    rightCard={{
                      eyebrow: "TARGET ANGLE",
                      title: "TIGHT BEAM",
                      statBadge: ">1,000×",
                      accent: "brass",
                      body: "1,280 peaks lock together toward the satellite.",
                    }}
                  />
                ),
              },
              {
                id: "s1_b2_steered_sim_v",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ELECTRONIC BEAM TILT"
                    headline="AIMING 30° WITHOUT TURNING METAL"
                    drawingNumber="S1-03"
                    tone="deep-lab"
                    vertical
                  >
                    <PhasedArrayBeamSteerSim mode="steered_30" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (s1_picoseconds): Peel Open White Slab -> 1,280 Copper Hexagons */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_pcb_cad3d_v",
                startFrame: g2[0],
                render: () => <PhasedArrayPcbCad3D vertical focus="array" />,
              },
              {
                id: "s1_b3_pcb_macro_v",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_v03_pcb_macro_v.mp4"
                    imageSrc="media/ep29/broll_v03_pcb_macro_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="INSIDE THE SLAB"
                      value="1,280 HEX"
                      sublabel="COPPER PATCHES AT λ/2 = 12.5 mm"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={72}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b3_pcb_plate_v",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep29/plate_02_pcb_hexagons.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="12 GHz Ku-band"
                      value="25 mm WAVE"
                      sublabel="EXACT RIPPLE TANK IN COPPER"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={72}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b3_spec_cards_v",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="3 cm MULTILAYER SANDWICH"
                    headline="COPPER PATCHES ABOVE SILICON CHIPS"
                    drawingNumber="S1-04"
                    tone="cyanotype"
                    vertical
                  >
                    <BlueprintSpecCard
                      eyebrow="TOP LAYER"
                      title="1,280 COPPER TILES"
                      statBadge="12.5 mm"
                      accent="brass"
                      width={700}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                        <Img src={staticFile("media/ep29/cutout_01_flat_dish.png")} style={{ width: 124, height: 108, objectFit: "contain" }} />
                        <p style={vBodyStyle}>Half-wavelength grid stops false phantom beams cleanly.</p>
                      </div>
                    </BlueprintSpecCard>
                    <BlueprintSpecCard
                      eyebrow="UNDERSIDE"
                      title="640 SILICON ASICs"
                      statBadge="6-BIT"
                      accent="brass"
                      revealStartFrame={5}
                      width={700}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                        <Img src={staticFile("media/ep29/cutout_03_beamformer_asic.png")} style={{ width: 122, height: 108, objectFit: "contain" }} />
                        <p style={vBodyStyle}>Each chip shifts phase across 2 neighboring copper tiles.</p>
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (s1_chips): 20.8 Picosecond Delay Per Neighboring Tile */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b4_ps_flap_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="30° BEAM STEERING MATH"
                    headline="LIGHT CROSSES 6.25 mm IN 20.8 ps"
                    drawingNumber="S1-05"
                    tone="deep-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "100%" }}>
                      <BlueprintSplitFlap
                        fromValue="6.25 mm"
                        toValue="20.8 ps"
                        label="NEIGHBOR DELAY FOR 30° ELECTRONIC TILT"
                        accent="brass"
                        flipFrame={4}
                        flipDuration={16}
                        width={560}
                        fontSize={68}
                      />
                      <Img
                        src={staticFile("media/ep29/cutout_03_beamformer_asic.png")}
                        style={{ width: 255, height: 225, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b4_source_card_v",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="IEEE PHASED-ARRAY STEERING LAW"
                    dateLabel="12 GHz Ku-band · d = 12.5 mm"
                    headline="Δt = (d · sin(θ)) / c"
                    quoteLines={[
                      "At 30° tilt, sin(30°) = 0.50 adds 6.25 mm path;",
                      "silicon chips delay neighbors by exact 20.8 ps.",
                    ]}
                    highlightPhrase="exact 20.8 ps"
                    citation="CONSTRUCTIVE INTERFERENCE TIMING"
                    pointerLabel="20.8 ps STEP"
                    companionStickerSrc="media/ep29/cutout_03_beamformer_asic.png"
                    vertical
                  />
                ),
              },
              {
                id: "s1_b4_orbit_v2",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_v06_orbit_earth_v.mp4"
                    imageSrc="media/ep29/broll_v06_orbit_earth_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.5}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="TRILLIONTHS OF A SEC"
                      value="20.8 ps"
                      sublabel="ELECTRONIC TIMING STEERS AT LIGHT SPEED"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={72}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b4_steered_sim2_v",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="COHERENT WAVEFRONT LOCK"
                    headline="1,280 RIPPLES FUSE INTO ONE BEAM"
                    drawingNumber="S1-06"
                    tone="cyanotype"
                    vertical
                  >
                    <PhasedArrayBeamSteerSim mode="steered_30" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (s1_handoff): Sub-Millisecond 80° Sky Snap & Seamless Loop */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b5_handoff_sim_v",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT SATELLITE HANDOFF"
                    headline="SNAPS ACROSS SKY IN <1 ms"
                    drawingNumber="S1-07"
                    tone="deep-lab"
                    vertical
                  >
                    <LeoOrbitHandoffSim mode="handoff_snap" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b5_ripples_v2",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep29/broll_v02_water_ripples_v.mp4"
                    imageSrc="media/ep29/broll_v02_water_ripples_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.5}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="SWITCHOVER SPEED"
                      value="< 1.0 ms"
                      sublabel="640 CHIPS RELOAD PHASE CODES INSTANTLY"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={70}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b5_snap_flap_v",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="PURE TIMING VS STEEL GEARS"
                    headline="10,000× FASTER THAN MOTOR REWIND"
                    drawingNumber="S1-08"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "100%" }}>
                      <BlueprintSplitFlap
                        fromValue="10.0 s"
                        toValue="< 1.0 ms"
                        label="ELECTRONIC BEAM JUMP ACROSS 80° SKY"
                        accent="brass"
                        flipFrame={4}
                        flipDuration={16}
                        width={560}
                        fontSize={66}
                      />
                      <Img
                        src={staticFile("media/ep29/cutout_01_flat_dish.png")}
                        style={{ width: 260, height: 225, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b5_loop_plate_v",
                startFrame: g4[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep29/plate_01_rooftop_dish.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="SOLID-STATE TRACKING"
                      value="0 GEARS"
                      sublabel="PURE WAVE TIMING REPLACES METAL"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={70}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={short.words} mode="karaoke9x16" />
    </AbsoluteFill>
  );
};
