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
import {
  BlueprintCompareBeat,
  BlueprintMarkerAnnotate,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  ShortsParadoxHookV10,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp21Short } from "./ep21Data";
import { CoolingSprayFillCad3D } from "./Ep21Cad3D";
import { EvaporativeLatentHeatSim } from "./Ep21Sims";

const TRANS = 10;

export const Ep21Short2Vertical: React.FC = () => {
  const short = getEp21Short("short2");
  // Beats: [19.5s, 13.63s, 20.13s] -> split into 5 Sequences = 4 transitions, EVERY shot <= 3.4s <= 3.6s!
  const b0Half = Math.round(short.beats[0].durationFrames * 0.5);
  const b2Half = Math.round(short.beats[2].durationFrames * 0.5);
  const splitBeats = [
    { ...short.beats[0], id: "b01a_hook", durationFrames: b0Half },
    { ...short.beats[0], id: "b01b_hook", durationFrames: short.beats[0].durationFrames - b0Half },
    short.beats[1],
    { ...short.beats[2], id: "b03a_twist", durationFrames: b2Half },
    { ...short.beats[2], id: "b03b_twist", durationFrames: short.beats[2].durationFrames - b2Half },
  ];
  const seqDur = computeTransitionDurations(splitBeats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  const g0 = buildShotGrid(seqDur[0], 3); // ~3.2s
  const g1 = buildShotGrid(seqDur[1], 3); // ~3.2s
  const g2 = buildShotGrid(seqDur[2], 4); // ~3.4s
  const g3 = buildShotGrid(seqDur[3], 3); // ~3.3s
  const g4 = buildShotGrid(seqDur[4], 3); // ~3.3s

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
          { file: "audio/sfx/whoosh.wav", startFrame: seqDur[0] + seqDur[1] + g2[0], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[0], durationFrames: 34, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Paradox Hook — 25 Tons/Sec of Air With Zero Fans */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="split-tension"
                    videoSrc="media/ep21/broll_v02_vapor_plume_v.mp4"
                    imageSrc="media/ep21/broll_v02_poster.jpg"
                    eyebrow="ZERO-FAN CHIMNEY PARADOX"
                    headline="25 TONS/SEC • ZERO FANS"
                    forceLabel=""
                    targetX={540}
                    targetY={920}
                    counterFrom="SMOKE MYTH"
                    counterTo="PURE WATER"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <path d="M 270 110 Q 315 260 218 468 L 602 468 Q 505 260 550 110 Z" fill="rgba(20,86,166,0.58)" stroke="#FFFFFF" strokeWidth={4} />
                        <rect x={140} y={244} width={540} height={126} rx={8} fill="#0F3E7E" opacity={0.94} stroke={V10_COLORS.brass} strokeWidth={2.5} />
                        <text x={410} y={298} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
                          NOT SMOKE · PURE H2O
                        </text>
                        <text x={410} y={346} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill={V10_COLORS.brass}>
                          25,000 KG/S · 0 MOTORS
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_inside_stilts_plate_v",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep21/plate_01_tower_inside.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="OPEN CONCRETE V-STILTS"
                      value="ZERO MOTORS"
                      sublabel="NO SPINNING FAN BLADES OVERHEAD"
                      position="top-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={74}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_tower_sky_broll_v",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_v01_twin_towers_v.mp4"
                    imageSrc="media/ep21/broll_v01_poster.jpg"
                    fieldStamp="NEITHER REACTOR WATER NOR SMOKE ENTERS"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "right" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_myth_compare_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ISOLATED WATER CIRCUITS"
                    headline="ZERO SMOKE · ZERO REACTOR WATER"
                    drawingNumber="CMP 21-S2"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 24, alignItems: "center", width: "100%" }}>
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard eyebrow="COMMON MYTH" title="COAL SMOKE OR RADIATION" accent="crimson" width={820}>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 23, color: V10_COLORS.line }}>
                            Furnace exhaust and reactor loops stay sealed behind metal condenser tubes.
                          </div>
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", top: 58, left: 0, width: 820, height: 142, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="x-slash" width={820} height={142} startFrame={6} durationFrames={12} />
                        </div>
                      </div>
                      <Img
                        src={staticFile("media/ep21/cutout_02_filmfill.png")}
                        style={{ width: 290, height: 300, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="REAL ENGINE" title="PURE EVAPORATIVE MIST" accent="brass" width={820} revealStartFrame={8}>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 40, fontWeight: 700, color: "#FFFFFF" }}>
                          CLEAN CONDENSER WATER ONLY
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_fill_spray_plate_v",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep21/plate_03_fill_spray.jpg"
                    fieldStamp="HOT WATER SPRAYS OVER PLASTIC HONEYCOMBS"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s2_vapor_broll_v2",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_v02_vapor_plume_v.mp4"
                    imageSrc="media/ep21/broll_v02_poster.jpg"
                    fieldStamp="PURE WHITE WATER CLOUD CONDENSING"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: 2% Evaporation Chills 98% via Latent Heat */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_cad3d_spray_fill_v",
                startFrame: g2[0],
                render: () => (
                  <CoolingSprayFillCad3D
                    drawingNumber="CAD 21-S2A // FILM FILL"
                    eyebrow="INSIDE THE COOLING BASE"
                    title="SPRAY DECK & PVC FILM FILL"
                    vertical
                  />
                ),
              },
              {
                id: "s2_splitflap_evap_v",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CAL 21-S2B"
                    eyebrow="LATENT HEAT LEVERAGE"
                    headline="2% VAPOR CHILLS 98% WATER"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 34, alignItems: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="EVAPORATIVE LEVERAGE"
                        fromValue="2% EVAP"
                        toValue="98% COLD"
                        flipFrame={14}
                        accent="brass"
                        width={720}
                        fontSize={84}
                      />
                      <Img
                        src={staticFile("media/ep21/cutout_02_filmfill.png")}
                        style={{ width: 290, height: 300, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_fill_plate_reprise_v",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep21/plate_03_fill_spray.jpg"
                    fieldStamp="CORRUGATED PVC SHEETS MAXIMIZE EVAPORATION"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s2_towers_broll_v2",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_v01_twin_towers_v.mp4"
                    imageSrc="media/ep21/broll_v01_poster.jpg"
                    fieldStamp="WARM VAPOR RISES UP THE PINCHED NECK"
                    loopVideo={false}
                    vertical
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

        {/* BEAT 03: Why Humid Air Is Lighter Than Dry Air (H2O 18 vs N2 28 / O2 32) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_molar_buoyancy_sim_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 21-S2C"
                    eyebrow="THE INVISIBLE BUOYANCY ENGINE"
                    headline="HUMID AIR IS LIGHTER THAN DRY AIR"
                    vertical
                  >
                    <EvaporativeLatentHeatSim mode="molar_buoyancy" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_vapor_plume_broll_v3",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_v02_vapor_plume_v.mp4"
                    imageSrc="media/ep21/broll_v02_poster.jpg"
                    fieldStamp="H2O (18) IS 38% LIGHTER THAN DRY AIR (29)"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s2_cad3d_updraft_v2",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <CoolingSprayFillCad3D
                    drawingNumber="CAD 21-S2D // BUOYANT LIFT"
                    eyebrow="SILENT HOT-AIR BALLOON EFFECT"
                    title="PINCHED WAIST SPEEDS PLUME SKYWARD"
                    vertical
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

        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_buoyancy_payoff_compare_v",
                startFrame: g4[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="PURE EVAPORATION ENGINE"
                    headline="CONDENSES INTO PURE CLOUD DROPLETS"
                    drawingNumber="CMP 21-S2E"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 26, alignItems: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="ZERO ELECTRICITY" title="25 TONS OF AIR / SEC" accent="brass" width={820}>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 42, fontWeight: 700, color: "#FFFFFF" }}>
                          NO FANS · NO MOTORS · PURE WATER
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep21/cutout_02_filmfill.png")}
                        style={{ width: 320, height: 320, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="MOLECULAR BUOYANCY" title="H2O (18) < DRY AIR (29)" accent="crimson" width={820} revealStartFrame={8}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 23, color: V10_COLORS.line }}>
                          2% evaporation cools 98% of the water and powers a silent 200 m updraft.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_loop_inside_plate_v",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep21/plate_01_tower_inside.jpg"
                    fieldStamp="PURE EVAPORATION DRIVES THE WHOLE DRAFT..."
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s2_loop_plume_broll_v",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_v02_vapor_plume_v.mp4"
                    imageSrc="media/ep21/broll_v02_poster.jpg"
                    fieldStamp="PURE WHITE WATER VAPOR • ZERO SMOKE"
                    loopVideo={false}
                    vertical
                  />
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
