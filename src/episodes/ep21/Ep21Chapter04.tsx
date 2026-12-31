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
import { PrimarySourceProofCard } from "../../components/v9";
import {
  BlueprintBarChart,
  BlueprintCompareBeat,
  BlueprintMarkerAnnotate,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BrollFloatingChart,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp21Chapter } from "./ep21Data";
import { HyperboloidShellDraftSim, RuledStraightRebarSim } from "./Ep21Sims";

const TRANS = 16;

export const Ep21Chapter04: React.FC = () => {
  const ch = getEp21Chapter("ch04");
  // Split Beat 1 (26.4s) into 1A + 1B -> 5 Sequences = 4 zero-blur transitions
  const b0HalfA = Math.round(ch.beats[0].durationFrames * 0.5);
  const splitBeats = [
    { ...ch.beats[0], id: "b01a_incident", durationFrames: b0HalfA },
    { ...ch.beats[0], id: "b01b_incident", durationFrames: ch.beats[0].durationFrames - b0HalfA },
    ch.beats[1],
    ch.beats[2],
    ch.beats[3],
  ];
  const seqDur = computeTransitionDurations(splitBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  const g0 = buildShotGrid(seqDur[0], 2); // ~6.6s
  const g1 = buildShotGrid(seqDur[1], 2); // ~6.6s
  const g2 = buildShotGrid(seqDur[2], 3); // ~6.7s
  const g3 = buildShotGrid(seqDur[3], 3); // ~6.2s
  const g4 = buildShotGrid(seqDur[4], 4); // ~6.2s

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
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + g2[0], durationFrames: 38, volume: 0.15 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g4[1], durationFrames: 34, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: November 1, 1965 — Ferrybridge C Staggered 8-Tower Cluster in a 135 km/h Gale */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_cluster_rows_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_10_cluster_staggered_rows.mp4"
                    imageSrc="media/ep21/broll_10_poster.jpg"
                    fieldStamp="WEST YORKSHIRE, ENGLAND • NOV 1, 1965"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="FERRYBRIDGE C STATION"
                      value="8 × 114 M TOWERS"
                      sublabel="TWO STAGGERED ROWS OF FOUR · 135 KM/H GALE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={6}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_ferrybridge_storm_plate",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep21/plate_04_ferrybridge_storm.jpg"
                    fieldStamp="AUTUMN GALE SWEEPING THROUGH STAGGERED CONCRETE ROWS"
                    loopVideo={false}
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
                id: "ch04_gale_storm_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_12_gale_storm_clouds.mp4"
                    imageSrc="media/ep21/broll_12_poster.jpg"
                    fieldStamp="135 KM/H GUSTS • BELOW ASSUMED DESIGN LIMIT"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch04_collapse_splitflap",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="LOG 21-04A"
                    eyebrow="50-MINUTE CATASTROPHE · NOV 1, 1965"
                    headline="THREE GIANTS VANISHED IN 50 MINUTES"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 40, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="FERRYBRIDGE COLLAPSE CLOCK"
                        fromValue="10:30 1B"
                        toValue="11:20 2A"
                        flipFrame={18}
                        accent="crimson"
                        width={560}
                        fontSize={82}
                      />
                      <BlueprintSpecCard eyebrow="THE SHOCKING PATTERN" title="SHELTERED BACK ROW" accent="brass" width={460} revealStartFrame={22}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          All four front-row towers survived untouched. Every single collapsed tower stood downwind in the back row.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: Actual Tower Implosion Footage + Leeward Row Mystery */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_tower_collapse_broll1",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_11_cooling_tower_collapse.mp4"
                    imageSrc="media/ep21/broll_11_poster.jpg"
                    fieldStamp="HYPERBOLIC CONCRETE SHELL FOLDING INWARD INTO RUBBLE"
                    loopVideo={false}
                  >
                    <BrollFloatingChart
                      title="FERRYBRIDGE C SURVIVAL"
                      position="top-right"
                      startFrame={6}
                      durationFrames={120}
                      bars={[
                        { label: "FRONT ROW (UPWIND)", value: 100, displayValue: "4 / 4 INTACT" },
                        { label: "BACK ROW (LEEWARD)", value: 25, displayValue: "3 / 4 FELL!", accent: true },
                      ]}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_ferrybridge_wake_sim",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 21-04B"
                    eyebrow="AERODYNAMIC CLUSTER FORENSICS"
                    headline="ALL THREE COLLAPSED TOWERS STOOD IN BACK"
                  >
                    <HyperboloidShellDraftSim mode="ferrybridge_wake" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_cegb_primary_source",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    sourceName="CEGB COMMITTEE OF INQUIRY"
                    dateLabel="AUGUST 1966 · WEST YORKSHIRE"
                    headline="FERRYBRIDGE C COOLING TOWER COLLAPSE REPORT"
                    quoteLines={[
                      "Wind-tunnel tests proved upwind tower gaps shed amplified vortex wakes",
                      "onto leeward shells, driving dynamic wind loads roughly 25% above",
                      "single-tower calculations — triggering meridional uplift tension failure.",
                    ]}
                    highlightPhrase="25% above"
                    citation="Central Electricity Generating Board · Official Report (1966)"
                    pointerLabel="+25% WAKE LOAD"
                    theme="blueprint"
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

        {/* BEAT 03: Wind-Tunnel Forensics — Upwind Gaps Spin Twin Vortices (+25% Load) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_power_station_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_14_power_station_aerial.mp4"
                    imageSrc="media/ep21/broll_14_poster.jpg"
                    fieldStamp="CLUSTER SPACING • UPWIND TOWERS ACT AS NOZZLES"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WAKE BUFFETING SPIKE"
                      value="+25% WIND LOAD"
                      sublabel="TWIN VORTICES HAMMERED DOWNWIND SHELLS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={6}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_wake_load_barchart",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 21-04C"
                    eyebrow="CEGB 1966 WIND-TUNNEL FORENSICS"
                    headline="FRONT TOWERS AMPLIFIED THE STORM BY +25%"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="MEASURED WIND LOAD & VERTICAL STEEL RATIO (FERRYBRIDGE C)"
                      subtitle="UPWIND TOWER GAPS FUNNELED TWIN VORTEX WAKES DIRECTLY INTO THE BACK ROW"
                      width={1160}
                      height={530}
                      rows={[
                        { label: "ISOLATED SINGLE-TOWER CALC", value: 100, displayValue: "100%", tone: "cyan", unitNote: "1965 ORIGINAL ASSUMPTION" },
                        { label: "LEEWARD CLUSTER WAKE LOAD", value: 125, displayValue: "125% (+25%)", tone: "crimson", unitNote: "SHED BY UPWIND ROW GAPS" },
                        { label: "1965 SINGLE REBAR MESH", value: 42, displayValue: "0.15%", tone: "crimson", unitNote: "SNAPPED IN WINDWARD UPLIFT" },
                        { label: "POST-1965 ACI 334.2R MANDATE", value: 100, displayValue: "0.35%+", tone: "brass", unitNote: "TWIN INNER & OUTER CAGES" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_empty_cup_compare",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THE PAPER-CUP TIPPING EFFECT"
                    headline="WINDWARD WALL YANKED INTO VERTICAL TENSION"
                    drawingNumber="CMP 21-04D"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard eyebrow="1965 WALL DESIGN" title="12.7 CM · 1 REBAR LAYER" accent="crimson" width={470}>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                            One thin central mesh of vertical steel (~0.15%) couldn't hold once uplift beat gravity.
                          </div>
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", top: 52, left: 0, width: 470, height: 168, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="x-slash" width={470} height={168} startFrame={16} durationFrames={16} />
                        </div>
                      </div>
                      <Img
                        src={staticFile("media/ep21/cutout_03_rebar_rib.png")}
                        style={{ width: 220, height: 320, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="FAILURE MECHANISM" title="CLEAN STEEL PARTING" accent="brass" width={470} revealStartFrame={24}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          Windward steel snapped in pure vertical tension, triggering instant shell implosion.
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
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Single Central Mesh Snap vs Double Steel Mat Preview */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_uplift_snap_sim",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 21-04E"
                    eyebrow="MERIDIONAL UPLIFT FRACTURE"
                    headline="ONCE UPLIFT BEAT GRAVITY, STEEL SNAPPED"
                    tone="deep-lab"
                  >
                    <RuledStraightRebarSim mode="uplift_vs_double_mat" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_tower_collapse_broll2",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_11_cooling_tower_collapse.mp4"
                    imageSrc="media/ep21/broll_11_poster.jpg"
                    fieldStamp="TENSILE STEEL FAILURE • INSTANT INWARD BUCKLE"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch04_rebar_cutout_lesson",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 21-04F"
                    eyebrow="THE POST-1965 MANDATE"
                    headline="SINGLE MESH RETIRED FOREVER"
                  >
                    <RuledStraightRebarSim mode="uplift_vs_double_mat" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_bridge_to_ch05",
                startFrame: g4[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep21/plate_04_ferrybridge_storm.jpg"
                    fieldStamp="HOW MODERN 200 M SHELLS REWROTE STRUCTURAL CODES"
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
