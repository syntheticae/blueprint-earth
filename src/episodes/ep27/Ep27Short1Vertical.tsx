import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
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
import { buildShotGrid, getEp27Short } from "./ep27Data";
import { CompositeLinerCellCad3D } from "./Ep27Cad3D";
import { CompositeLinerBarrierSim } from "./Ep27Sims";

const TRANS = 10;

const vBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.35,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep27Short1Vertical: React.FC = () => {
  const short = getEp27Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 4 beats [16.77, 16.8, 10.9, 5.27] -> 6+6+4+2 = 18 shots (~2.6-2.8s each, strictly <= 3.6s, 0 adjacent repeats!)
  const g0 = buildShotGrid(seqDur[0], 6);
  const g1 = buildShotGrid(seqDur[1], 6);
  const g2 = buildShotGrid(seqDur[2], 4);
  const g3 = buildShotGrid(seqDur[3], 2);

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
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (hook): 2 mm Plastic Under 30 Stories vs 3,000 L/day Bare Gravel Leak */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep27/broll_v01_landfill_compactor_v.mp4"
                    imageSrc="media/ep27/broll_v01_landfill_compactor_v_poster.jpg"
                    eyebrow="30 STORIES OF WET WASTE"
                    headline="THE 2 mm PLASTIC SHIELD"
                    forceLabel=""
                    targetX={480}
                    targetY={900}
                    counterFrom="3,000 L/d"
                    counterTo="0.3 L/d"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "86%", height: "86%" }}>
                        <rect x={68} y={135} width={296} height={235} rx={12} fill="rgba(217,30,54,0.36)" stroke="#FFFFFF" strokeWidth={4} />
                        <text x={216} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill="#FFFFFF">
                          3,000 L/d
                        </text>
                        <text x={216} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          BARE PLASTIC HOLE
                        </text>

                        <line x1={404} y1={115} x2={404} y2={392} stroke={V10_COLORS.brass} strokeWidth={3.5} strokeDasharray="10 8" />

                        <rect x={442} y={135} width={296} height={235} rx={12} fill="rgba(20,86,166,0.82)" stroke={V10_COLORS.brass} strokeWidth={4.5} />
                        <text x={590} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.brass}>
                          0.3 L/d
                        </text>
                        <text x={590} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
                          HDPE + 60 cm CLAY
                        </text>

                        <text x={404} y={462} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill={V10_COLORS.brass}>
                          10,000× SEEPAGE COLLAPSE
                        </text>
                        <text x={404} y={506} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill="#FFFFFF">
                          EVEN WITH A NAIL-SIZED PUNCTURE
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_b1_drain_leak_v",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_v03_drainage_pipe_v.mp4"
                    imageSrc="media/ep27/broll_v03_drainage_pipe_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="TOXIC RUNOFF RISK"
                      value="3,000 L/day"
                      sublabel="OVER BARE POROUS GRAVEL"
                      position="top-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={68}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b1_bare_leak_sim_v",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WITHOUT CLAY UNDERNEATH"
                    headline="BARE PLASTIC FLOODS GRAVEL"
                    drawingNumber="S1-01"
                    tone="deep-lab"
                    vertical
                  >
                    <CompositeLinerBarrierSim mode="standalone_leak" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b1_stream_aquifer_v",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_v02_clean_stream_v.mp4"
                    imageSrc="media/ep27/broll_v02_clean_stream_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="YOUR DRINKING AQUIFER"
                      value="CLEAN WATER"
                      sublabel="MUST STAY ZERO-PLUME SAFE"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={68}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b1_splitflap_3000_v",
                startFrame: g0[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="NAIL-SIZED PUNCTURE"
                    headline="3,000 LITERS PER DAY OVER GRAVEL"
                    drawingNumber="S1-02"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "100%" }}>
                      <BlueprintSplitFlap
                        fromValue="0 L/d"
                        toValue="3,000 L"
                        label="UNCHECKED DAILY SEEPAGE ON GRAVEL"
                        accent="crimson"
                        flipFrame={4}
                        flipDuration={16}
                        width={560}
                        fontSize={68}
                      />
                      <Img
                        src={staticFile("media/ep27/cutout_perforated_pipe.png")}
                        style={{ width: 290, height: 190, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b1_versus_v",
                startFrame: g0[5],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="THE COMPOSITE SECRET"
                    headline="NEVER RELY ON BARE PLASTIC"
                    drawingNumber="S1-03"
                    tone="cyanotype"
                    cutoutSrc="media/ep27/cutout_wedge_welder.png"
                    connectorLabel="VS"
                    vertical
                    leftCard={{
                      eyebrow: "BARE PLASTIC",
                      title: "3,000 L/day LEAK",
                      statBadge: "FAILS",
                      accent: "crimson",
                      debunked: true,
                      body: "Fluid spreads sideways freely across coarse gravel voids.",
                    }}
                    rightCard={{
                      eyebrow: "HDPE + CLAY",
                      title: "0.3 L/day BOND",
                      statBadge: "10,000× CUT",
                      accent: "brass",
                      body: "Compacted clay chokes lateral spreading beneath punctures.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (mechanism): 60 cm Compacted Clay + Hot-Wedge Welded HDPE + 3D CAD */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b2_plate_cell_v",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep27/plate_liner_cell.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="STEP 1 · FLOOR BASE"
                      value="60 cm CLAY"
                      sublabel="10⁻⁷ cm/s MICROSCOPIC CRAWL"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={68}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b2_cad3d_v",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => <CompositeLinerCellCad3D vertical />,
              },
              {
                id: "s1_b2_clay_hdpe_cards_v",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="TWO-LAYER COMPOSITE"
                    headline="60 cm CLAY + 2 mm WELDED HDPE"
                    drawingNumber="S1-04"
                    tone="lit-drafting"
                    vertical
                  >
                    <BlueprintSpecCard
                      eyebrow="STEP 1 · DENSE BED"
                      title="60 cm COMPACTED CLAY"
                      statBadge="10⁻⁷ cm/s"
                      accent="brass"
                      width={700}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                        <Img src={staticFile("media/ep27/cutout_perforated_pipe.png")} style={{ width: 120, height: 92, objectFit: "contain" }} />
                        <p style={vBodyStyle}>Rolled so dense water takes ~20 years to cross one bed.</p>
                      </div>
                    </BlueprintSpecCard>
                    <BlueprintSpecCard
                      eyebrow="STEP 2 · SEAM WELD"
                      title="AIR-TESTED HDPE"
                      statBadge="200 kPa"
                      accent="brass"
                      revealStartFrame={5}
                      width={700}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                        <Img src={staticFile("media/ep27/cutout_wedge_welder.png")} style={{ width: 120, height: 92, objectFit: "contain" }} />
                        <p style={vBodyStyle}>Hot-wedge double tracks verified with compressed air.</p>
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b2_welder_splitflap_v",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="DUAL-TRACK HOT-WEDGE WELD"
                    headline="EVERY SEAM PRESSURE-TESTED"
                    drawingNumber="S1-05"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "100%" }}>
                      <BlueprintSplitFlap
                        fromValue="UNWELDED"
                        toValue="200 kPa"
                        label="COMPRESSED AIR SEAM VERIFICATION"
                        accent="brass"
                        flipFrame={4}
                        flipDuration={16}
                        width={560}
                        fontSize={64}
                      />
                      <Img
                        src={staticFile("media/ep27/cutout_wedge_welder.png")}
                        style={{ width: 290, height: 220, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b2_compactor_v2",
                startFrame: g1[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_v01_landfill_compactor_v.mp4"
                    imageSrc="media/ep27/broll_v01_landfill_compactor_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.5}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="OVERBURDEN PRESS"
                      value="TIGHT BOND"
                      sublabel="WEIGHT PRESSES HDPE INTO CLAY"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={68}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b2_composite_sim_v",
                startFrame: g1[5],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="INTIMATE COMPOSITE CONTACT"
                    headline="LATERAL FLOW SHUTS DOWN"
                    drawingNumber="S1-06"
                    tone="deep-lab"
                    vertical
                  >
                    <CompositeLinerBarrierSim mode="composite_seal" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (proof): Giroud & Bonaparte 10,000x Cut -> Barely a Coffee Cup */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b3_composite_sim2_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="GIROUD & BONAPARTE PHYSICS"
                    headline="10,000× SEEPAGE REDUCTION"
                    drawingNumber="S1-07"
                    tone="deep-lab"
                    vertical
                  >
                    <CompositeLinerBarrierSim mode="composite_seal" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_b3_source_card_v",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="GEOTEXTILES & GEOMEMBRANES · VOL. 8"
                    dateLabel="GIROUD & BONAPARTE · 1989"
                    headline="COMPOSITE LINER CONTACT PROOF"
                    quoteLines={[
                      "Bonding HDPE tightly to compacted clay cuts pinhole seepage",
                      "by 10,000-fold down to barely a coffee cup per day.",
                    ]}
                    highlightPhrase="cuts pinhole seepage"
                    citation="EPA 40 CFR 258 SUBTITLE D STANDARD"
                    pointerLabel="10,000× CUT"
                    companionStickerSrc="media/ep27/cutout_wedge_welder.png"
                    vertical
                  />
                ),
              },
              {
                id: "s1_b3_cup_splitflap_v",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="DAILY SEEPAGE DROP"
                    headline="FROM 3,000 LITERS TO ONE COFFEE CUP"
                    drawingNumber="S1-08"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "100%" }}>
                      <BlueprintSplitFlap
                        fromValue="3,000 L"
                        toValue="0.3 L"
                        label="10,000× COMPOSITE LINER REDUCTION"
                        accent="brass"
                        flipFrame={4}
                        flipDuration={16}
                        width={560}
                        fontSize={68}
                      />
                      <Img
                        src={staticFile("media/ep27/cutout_perforated_pipe.png")}
                        style={{ width: 290, height: 190, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_b3_clean_stream_v2",
                startFrame: g2[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep27/broll_v02_clean_stream_v.mp4"
                    imageSrc="media/ep27/broll_v02_clean_stream_v_poster.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    startFromSec={1.5}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="SAFE AQUIFER"
                      value="0.3 L/day"
                      sublabel="BARELY ONE COFFEE CUP"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={66}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (loop): Seamless Loop Back to Buried Mountain */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_b4_loop_park_v",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep27/plate_freshkills_park.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="BONDED CLAY SEAL"
                      value="ZERO FLOOD"
                      sublabel="CHOKES LATERAL SEEPAGE BASIN-WIDE"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={66}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_b4_loop_cell_v",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep27/plate_liner_cell.jpg"
                    fieldStamp=""
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="30 STORIES ABOVE"
                      value="2 mm HDPE"
                      sublabel="GUARDED BY 60 cm CLAY"
                      position="top-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={66}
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
