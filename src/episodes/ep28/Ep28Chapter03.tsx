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
  BlueprintBarChart,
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
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp28Chapter } from "./ep28Data";
import { SubmarinePressureHullCad3D } from "./Ep28Cad3D";
import { DoubleRaftAcousticSim } from "./Ep28Sims";
import { EP28_SPECIMEN_STAGES, renderEp28SpecimenSvg } from "./Ep28Specimen";

const TRANS = 16;

const cardBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.38,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep28Chapter03: React.FC = () => {
  const ch = getEp28Chapter("ch03");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 4+3+3+5+3 = 18 shots (<= 6.11s each; 6 B-roll: 09/10 first-use + 01/02/04/18 2nd-use @ startFromSec=1.8; ZERO Ch02 overlap!)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 3);
  const g2 = buildShotGrid(seqDur[2], 3);
  const g3 = buildShotGrid(seqDur[3], 5);
  const g4 = buildShotGrid(seqDur[4], 3);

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
          { file: "audio/sfx/metal_clank.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/sonar_ping.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g4[1], durationFrames: 32, volume: 0.11 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: The 170 m Underwater Steel Drum (60 Hz Turbine -> 130 dB) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_machinery_gears_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_09_machinery_gears.mp4"
                    imageSrc="media/ep28/broll_09_machinery_gears_poster.jpg"
                    fieldStamp="REDUCTION GEARS & STEAM TURBINES · 60 Hz HUM"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="UNISOLATED MACHINERY"
                      value="130 dB"
                      sublabel="RADIATES STRAIGHT THROUGH RIGID STEEL"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_rigid_drum_sim",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="STRUCTURE-BORNE RADIATION"
                    headline="WHY STEEL HULLS RING LIKE UNDERWATER DRUMS"
                    drawingNumber="BPE-28-14"
                    tone="deep-lab"
                  >
                    <DoubleRaftAcousticSim mode="rigid_drum" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_drum_freq_flap",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="DIRECT ACOUSTIC SHORT CIRCUIT"
                    headline="60 Hz TURBINE HUM BECOMES A 130 dB BEACON"
                    drawingNumber="BPE-28-14B"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="60 Hz HUM"
                        toValue="130 dB"
                        label="UNISOLATED TURBINE RADIATION INTO SEAWATER"
                        accent="crimson"
                        flipFrame={5}
                        flipDuration={18}
                        width={560}
                        fontSize={68}
                      />
                      <Img
                        src={staticFile("media/ep28/cutout_01_elastomer_mount.png")}
                        style={{ width: 280, height: 230, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch03_ocean_listen_broll",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_01_deep_ocean_swells.mp4"
                    imageSrc="media/ep28/broll_01_deep_ocean_swells_poster.jpg"
                    fieldStamp="PASSIVE HYDROPHONES · MILES AWAY"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="DROPPED WRENCH CLANG"
                      value="DETECTED"
                      sublabel="BARE DECK PLATES BROADCAST INTO SEA"
                      position="bottom-right"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Naive Fix (Tighter Bolts Backfire!) vs Decoupled Engine Room */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_bolts_vs_raft_versus",
                startFrame: g1[0],
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="ACOUSTIC ISOLATION PARADOX"
                    headline="WHY TIGHTER BOLTS MAKE SUBS LOUDER"
                    drawingNumber="BPE-28-15"
                    tone="lit-drafting"
                    cutoutSrc="media/ep28/cutout_01_elastomer_mount.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "RIGID STEEL BOLTS",
                      title: "CLEAN VIBRATION HIGHWAY",
                      statBadge: "130 dB",
                      accent: "crimson",
                      debunked: true,
                      body: "Stiffer brackets couple 60 Hz turbine vibration straight into the outer shell.",
                    }}
                    rightCard={{
                      eyebrow: "FLOATING DOUBLE RAFT",
                      title: "ELASTOMER RUBBER GAP",
                      statBadge: "95 dB",
                      accent: "brass",
                      body: "100-ton propulsion deck floats detached on vulcanized rubber isolation mounts.",
                    }}
                  />
                ),
              },
              {
                id: "ch03_robotics_plant_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_10_industrial_robotics.mp4"
                    imageSrc="media/ep28/broll_10_industrial_robotics_poster.jpg"
                    fieldStamp="PRECISION ISOLATION ASSEMBLY · ZERO RIGID BRIDGE"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep28/cutout_01_elastomer_mount.png"
                      position="bottom-left"
                      label="ELASTOMER SPRINGS"
                      sublabel="SOAK VIBRATION BEFORE OUTER STEEL"
                      accent="brass"
                      startFrame={4}
                      durationFrames={98}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_specimen_stage1",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-28"
                    specimenName="170 m STEALTH SUBMARINE · DOUBLE-RAFT DECK"
                    stages={EP28_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.34}
                    renderSpecimenSvg={renderEp28SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Sculpted 3D CAD — Floating 100-Ton Double-Raft Cradle */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_raft_cad3d",
                startFrame: g2[0],
                render: () => <SubmarinePressureHullCad3D focus="raft" />,
              },
              {
                id: "ch03_sunrays_quiet_broll",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_02_underwater_sunrays.mp4"
                    imageSrc="media/ep28/broll_02_underwater_sunrays_poster.jpg"
                    fieldStamp="ZERO RIGID CONTACT · FULL ACOUSTIC BREAK"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="FLOATING ENGINE ROOM"
                      value="100 TONS"
                      sublabel="SUSPENDED ON VULCANIZED RUBBER SPRINGS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_bellows_cards",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="TWO-STAGE ISOLATION BRIDGE"
                    headline="SPRINGS PLUS FLEXIBLE PIPE BELLOWS"
                    drawingNumber="BPE-28-16"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="UNDERNEATH CRADLE"
                        title="VULCANIZED MOUNTS"
                        statBadge="-35 dB"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep28/cutout_01_elastomer_mount.png")} style={{ width: 145, height: 120, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Multi-stage rubber dampers isolate heavy turbines and gears from ring frames.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="ACROSS AIR GAP"
                        title="CORRUGATED BELLOWS"
                        statBadge="FLEXIBLE"
                        accent="brass"
                        revealStartFrame={6}
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep28/cutout_03_hull_ring.png")} style={{ width: 132, height: 132, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Flexible metal hoses carry steam and seawater without short-circuiting silence.</p>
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

        {/* BEAT 04: 130 dB -> 95 dB (-35 dB Cut Below 100 dB Ocean Floor) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_floating_raft_sim",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ACOUSTIC ATTENUATION PHYSICS"
                    headline="DROPPING 130 dB BELOW THE 100 dB SEA FLOOR"
                    drawingNumber="BPE-28-17"
                    tone="deep-lab"
                  >
                    <DoubleRaftAcousticSim mode="floating_raft" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_db_drop_flap",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="EXACT ATTENUATION BUDGET"
                    headline="35 dB CUT SLIPS UNDER AMBIENT OCEAN"
                    drawingNumber="BPE-28-18"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="130 dB"
                        toValue="95 dB"
                        label="130 dB − 35 dB = 95 dB (< 100 dB SEA)"
                        accent="brass"
                        flipFrame={5}
                        flipDuration={18}
                        width={560}
                        fontSize={72}
                      />
                      <Img
                        src={staticFile("media/ep28/cutout_01_elastomer_mount.png")}
                        style={{ width: 280, height: 230, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch03_ocean_floor_broll",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_18_ocean_surf_aerial.mp4"
                    imageSrc="media/ep28/broll_18_ocean_surf_aerial_poster.jpg"
                    fieldStamp="100 dB NATURAL OCEAN FLOOR · SURF & WAVES"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="ACOUSTIC MARGIN"
                      value="-35 dB"
                      sublabel="QUIETER THAN BREAKING SURFACE WAVES"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_mount_discipline_cards",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ZERO ACOUSTIC SHORT CIRCUITS"
                    headline="EVEN ONE DROPPED WRENCH CAN BRIDGE THE GAP"
                    drawingNumber="BPE-28-18B"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="ISOLATED FLOORS"
                        title="DECOUPLED DECKING"
                        statBadge="FLOAT GAP"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep28/cutout_01_elastomer_mount.png")} style={{ width: 140, height: 118, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Continuous inspection ensures zero stray tools wedge between raft and hull.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="PASSIVE STEALTH"
                        title="SUB-AMBIENT SILENCE"
                        statBadge="95 dB"
                        accent="brass"
                        revealStartFrame={5}
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep28/cutout_03_hull_ring.png")} style={{ width: 132, height: 132, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Acoustic energy falls 5 dB beneath normal wave hiss across listening bands.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch03_attenuation_bar",
                startFrame: g3[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="LAYERED SILENCING BUDGET"
                    headline="EVERY DECIBEL CUT SHRINKS DETECTION RANGE"
                    drawingNumber="BPE-28-19"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="STRUCTURE-BORNE & ACTIVE ECHO REDUCTION (dB)"
                      subtitle="DOUBLE-RAFT MOUNTS + 30,000 ANECHOIC TILES STACK TOGETHER"
                      maxValue={145}
                      width={1320}
                      height={540}
                      rows={[
                        { label: "DIRECT-BOLTED TURBINE HULL", value: 130, displayValue: "130 dB", tone: "crimson" },
                        { label: "NATURAL OCEAN NOISE FLOOR", value: 100, displayValue: "100 dB", tone: "cyan" },
                        { label: "DOUBLE-RAFT ISOLATED HULL", value: 95, displayValue: "95 dB (−35 dB)", tone: "brass" },
                        { label: "ACTIVE SONAR ECHO REDUCTION", value: 15, displayValue: "−15 dB TILES", tone: "cyan" },
                      ]}
                      startFrame={3}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: 30,000 Matte-Black 50 mm Anechoic Rubber Tiles (-15 dB Active Echo) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_anechoic_tiles_plate",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep28/plate_03_anechoic_tiles.jpg"
                    fieldStamp="30,000+ POLYURETHANE TILES · 50 mm THICK"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ACTIVE SONAR DEFENSE"
                      value="-15 dB"
                      sublabel="MICRO-CAVITIES FLEX SOUND INTO HEAT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_anechoic_sim",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ACOUSTIC ABSORPTION MECHANISM"
                    headline="TURNING ENEMY SONAR PINGS INTO TRACE HEAT"
                    drawingNumber="BPE-28-20"
                    tone="deep-lab"
                  >
                    <DoubleRaftAcousticSim mode="anechoic_tiles" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_sub_silent_broll",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_04_submarine_dusk.mp4"
                    imageSrc="media/ep28/broll_04_submarine_dusk_poster.jpg"
                    fieldStamp="HULL SILENCED · ONE SPINNING PART REMAINS"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="CHAPTER 04 NEXT"
                      value="THE BLADES"
                      sublabel="HOW COLD SEAWATER BOILS OFF PROPELLERS"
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
      </TransitionSeries>
    </AbsoluteFill>
  );
};
