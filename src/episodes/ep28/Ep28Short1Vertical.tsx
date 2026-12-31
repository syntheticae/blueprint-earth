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
import { buildShotGrid, getEp28Short } from "./ep28Data";
import { PumpJetPropulsorCad3D } from "./Ep28Cad3D";
import { PumpJetCavitationSim } from "./Ep28Sims";

const TRANS = 10;

const vBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.35,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep28Short1Vertical: React.FC = () => {
  const short = getEp28Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats [6.73, 10.10, 18.73, 7.43, 8.43] -> 2+3+6+3+3 = 17 shots (ALL <= 3.37s <= 3.6s; 0 adjacent repeats; 100% portrait B-roll!)
  const g0 = buildShotGrid(seqDur[0], 2);
  const g1 = buildShotGrid(seqDur[1], 3);
  const g2 = buildShotGrid(seqDur[2], 6);
  const g3 = buildShotGrid(seqDur[3], 3);
  const g4 = buildShotGrid(seqDur[4], 3);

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
          { file: "audio/sfx/sonar_ping.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] - TRANS * 2 + g2[1]), durationFrames: 32, volume: 0.12 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, seqDur[0] + seqDur[1] + seqDur[2] - TRANS * 3 + g3[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (hook): 4°C Seawater Boiling Off a Navy Propeller */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep28/broll_v01_ocean_waves_v.mp4"
                    imageSrc="media/ep28/broll_v01_ocean_waves_v_poster.jpg"
                    eyebrow="4°C DEEP SEAWATER"
                    headline="COLD WATER BOILS AT 4°C"
                    forceLabel=""
                    targetX={480}
                    targetY={900}
                    counterFrom="100 kPa"
                    counterTo="0.8 kPa"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <rect x={64} y={135} width={300} height={235} rx={12} fill="rgba(217,30,54,0.36)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={214} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill="#FFFFFF">
                          0.8 kPa
                        </text>
                        <text x={214} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          4°C BOIL THRESHOLD
                        </text>

                        <line x1={404} y1={115} x2={404} y2={392} stroke={V10_COLORS.brass} strokeWidth={3.5} strokeDasharray="10 8" />

                        <rect x={442} y={135} width={304} height={235} rx={12} fill="rgba(20,86,166,0.84)" stroke={V10_COLORS.brass} strokeWidth={4.5} />
                        <text x={594} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill={V10_COLORS.brass}>
                          3,100 kPa
                        </text>
                        <text x={594} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          DEPTH + PUMP-JET
                        </text>

                        <text x={404} y={462} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.brass}>
                          ZERO HEAT NEEDED TO BOIL
                        </text>
                        <text x={404} y={506} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill="#FFFFFF">
                          PRESSURE DROP TRIGGERS SONAR CRACKLE
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_b1_bubbles_v",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_v02_underwater_bubbles_v.mp4"
                    imageSrc="media/ep28/broll_v02_underwater_bubbles_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="STEALTH KILLER"
                      value="4°C BOIL"
                      sublabel="VAPOR BUBBLES END SILENT PATROL"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={74}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (vapor_drop): Suction Face Pressure Drops Near Vacuum */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_pressure_drop_flap_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="CURVED SUCTION FACE"
                    headline="FAST BLADE FLOW DRAGS PRESSURE DOWN"
                    drawingNumber="S1-01"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "100%" }}>
                      <BlueprintSplitFlap
                        fromValue="100 kPa"
                        toValue="0.8 kPa"
                        label="4°C SEAWATER VAPOR PRESSURE THRESHOLD"
                        accent="crimson"
                        flipFrame={4}
                        flipDuration={16}
                        width={560}
                        fontSize={68}
                      />
                      <Img
                        src={staticFile("media/ep28/cutout_02_pumpjet_rotor.png")}
                        style={{ width: 270, height: 260, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b2_boiling_water_v",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_v05_boiling_water_v.mp4"
                    imageSrc="media/ep28/broll_v05_boiling_water_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="ZERO HEAT NEEDED"
                      value="< 0.8 kPa"
                      sublabel="ICY SEAWATER FLASHES TO VAPOR"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={74}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b2_open_cav_sim_v",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HYDROFOIL CAVITATION"
                    headline="LOW PRESSURE TEARS WATER APART"
                    drawingNumber="S1-02"
                    tone="deep-lab"
                    vertical
                  >
                    <PumpJetCavitationSim mode="open_cavitation" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (cavitation): Implosion Shockwaves Crackle Like Gravel Across Sonar */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_cav_cards_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="COLD-BOIL CHAIN REACTION"
                    headline="BUBBLES FORM THEN SLAM SHUT VIOLENTLY"
                    drawingNumber="S1-03"
                    tone="lit-drafting"
                    vertical
                  >
                    <BlueprintSpecCard
                      eyebrow="STAGE 1 · VAPOR FLASH"
                      title="SUCTION PRESSURE DROP"
                      statBadge="0.8 kPa"
                      accent="crimson"
                      width={700}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                        <Img src={staticFile("media/ep28/cutout_02_pumpjet_rotor.png")} style={{ width: 118, height: 114, objectFit: "contain" }} />
                        <p style={vBodyStyle}>Rapid blade tips pull icy water below its vapor threshold.</p>
                      </div>
                    </BlueprintSpecCard>
                    <BlueprintSpecCard
                      eyebrow="STAGE 2 · IMPLOSION"
                      title="SHARP SHOCKWAVES"
                      statBadge="50 km"
                      accent="crimson"
                      debunked
                      revealStartFrame={5}
                      width={700}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                        <Img src={staticFile("media/ep28/cutout_03_hull_ring.png")} style={{ width: 114, height: 114, objectFit: "contain" }} />
                        <p style={vBodyStyle}>Collapsing cavities crackle like gravel inside a steel pipe.</p>
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b3_bubbles_v2",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_v02_underwater_bubbles_v.mp4"
                    imageSrc="media/ep28/broll_v02_underwater_bubbles_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.5}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="OCEAN WEIGHT SLAMS SHUT"
                      value="SHOCKWAVE"
                      sublabel="CRACKLES LIKE GRAVEL IN STEEL"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={72}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b3_open_vs_shroud_v",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="PROPULSION STEALTH SPLIT"
                    headline="OPEN SCREW VS SHROUDED PUMP-JET"
                    drawingNumber="S1-04"
                    tone="cyanotype"
                    cutoutSrc="media/ep28/cutout_02_pumpjet_rotor.png"
                    connectorLabel="VS"
                    vertical
                    leftCard={{
                      eyebrow: "OPEN PROPELLER",
                      title: "CAVITATION TRAIL",
                      statBadge: "TRACKED",
                      accent: "crimson",
                      debunked: true,
                      body: "Tip vortices flash into screaming bubbles heard miles away.",
                    }}
                    rightCard={{
                      eyebrow: "SHROUDED DUCT",
                      title: "PRESSURIZED FLOW",
                      statBadge: "0 BUBBLES",
                      accent: "brass",
                      body: "Outer shroud boosts static pressure and tames blade tips.",
                    }}
                  />
                ),
              },
              {
                id: "s1_b3_sub_patrol_v",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_v03_sub_patrol_v.mp4"
                    imageSrc="media/ep28/broll_v03_sub_patrol_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="PASSIVE SONAR ALERT"
                      value="50 km RANGE"
                      sublabel="CAVITATION BETRAYS SUB LOCATION"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={72}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b3_source_card_v",
                startFrame: g2[4],
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="NAVAL HYDRODYNAMICS · ACOUSTIC STEALTH"
                    dateLabel="CAVITATION INCEPTION PHYSICS"
                    headline="PRESSURE THRESHOLD RULE"
                    quoteLines={[
                      "At 4°C, seawater flashes into vapor below 0.8 kPa;",
                      "diving deep and shrouding blades crush vapor pockets flat.",
                    ]}
                    highlightPhrase="below 0.8 kPa"
                    citation="HYDROSTATIC PRESSURE + DUCTED PROPULSOR"
                    pointerLabel="0.8 kPa LIMIT"
                    companionStickerSrc="media/ep28/cutout_02_pumpjet_rotor.png"
                    vertical
                  />
                ),
              },
              {
                id: "s1_b3_depth_boost_flap_v",
                startFrame: g2[5],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="HYDROSTATIC SUPPRESSION"
                    headline="DIVING TO 300 m MULTIPLIES PRESSURE 31×"
                    drawingNumber="S1-05"
                    tone="deep-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "100%" }}>
                      <BlueprintSplitFlap
                        fromValue="100 kPa"
                        toValue="3,100 kPa"
                        label="300 m DEPTH CRUSHES BUBBLES BEFORE GROWTH"
                        accent="brass"
                        flipFrame={4}
                        flipDuration={16}
                        width={560}
                        fontSize={64}
                      />
                      <Img
                        src={staticFile("media/ep28/cutout_03_hull_ring.png")}
                        style={{ width: 250, height: 250, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (pumpjet_fix): Dive Deep to Squeeze Vapor Flat */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b4_sub_dive_plate_v",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep28/plate_01_sub_surface.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="STEP 1 · DIVE DEEP"
                      value="3,100 kPa"
                      sublabel="OCEAN WEIGHT SQUEEZES VAPOR FLAT"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={60}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b4_shrouded_sim_v",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="STEP 2 · PUMP-JET SHROUD"
                    headline="DUCT PRESSURE STAYS ABOVE BOILING"
                    drawingNumber="S1-06"
                    tone="cyanotype"
                    vertical
                  >
                    <PumpJetCavitationSim mode="shrouded_pumpjet" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b4_boiling_suppressed_v2",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_v05_boiling_water_v.mp4"
                    imageSrc="media/ep28/broll_v05_boiling_water_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.5}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="CAVITATION MARGIN"
                      value="31× HEAD"
                      sublabel="NO BUBBLES FORM AT 300 m DEPTH"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={60}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (loop_close): Sculpted Pump-Jet CAD + Seamless Logical Loop */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b5_pumpjet_cad3d_v",
                startFrame: g4[0],
                render: () => <PumpJetPropulsorCad3D vertical focus="duct" />,
              },
              {
                id: "s1_b5_shroud_cards_v",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="SILENT STERN PROPULSOR"
                    headline="CALM VORTICES + PRESSURIZED DUCT"
                    drawingNumber="S1-07"
                    tone="lit-drafting"
                    vertical
                  >
                    <BlueprintSpecCard
                      eyebrow="OUTER RING SHROUD"
                      title="BOOSTS DUCT PRESSURE"
                      statBadge="> 0.8 kPa"
                      accent="brass"
                      width={700}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                        <Img src={staticFile("media/ep28/cutout_02_pumpjet_rotor.png")} style={{ width: 118, height: 114, objectFit: "contain" }} />
                        <p style={vBodyStyle}>Slows incoming water slightly to raise static pressure cleanly.</p>
                      </div>
                    </BlueprintSpecCard>
                    <BlueprintSpecCard
                      eyebrow="SKEWED BRONZE BLADES"
                      title="ZERO CAVITATION WAKE"
                      statBadge="SILENT"
                      accent="brass"
                      revealStartFrame={5}
                      width={700}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                        <Img src={staticFile("media/ep28/cutout_01_elastomer_mount.png")} style={{ width: 120, height: 100, objectFit: "contain" }} />
                        <p style={vBodyStyle}>Breaks the cold-boil chain so silent stealth stays intact.</p>
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b5_loop_drydock_v",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep28/plate_02_hull_drydock.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="COLD-BOIL BROKEN"
                      value="0 BUBBLES"
                      sublabel="SILENT PUMP-JET AT 300 m"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={68}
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
