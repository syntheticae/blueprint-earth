import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { LogScaleRuler } from "../../components/v9";
import {
  BlueprintCompareBeat,
  BlueprintMarkerAnnotate,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp18Chapter } from "./ep18Data";
import { NorthUnderExcavationCad3D } from "./Ep18Cad3D";
import { UnderExcavationAugerSim } from "./Ep18Sims";
import { EP18_SPECIMEN_STAGES, renderEp18SpecimenSvg } from "./Ep18Specimen";

const TRANS = 16;

export const Ep18Chapter04: React.FC = () => {
  const ch = getEp18Chapter("ch04");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  const b0 = buildShotGrid(seqDur[0], 2);
  const b1 = buildShotGrid(seqDur[1], 4);
  const b3 = buildShotGrid(seqDur[3], 5);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmFile={ch.bgmFile}
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/blueprint_unfold.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/breaker_snap.wav", startFrame: b0[1] + 20, durationFrames: 32, volume: 0.14 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + b3[2], durationFrames: 36, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Rule #1 — Never touch south clay / never jack or yank brittle marble */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_south_clay_broll",
                startFrame: b0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_16_crawler_excavator_hd.mp4"
                    imageSrc="media/ep18/broll_16_poster.jpg"
                    fieldStamp="BRUTAL RULE • TOUCH SOUTH SOIL AND WAKE A LANDSLIDE"
                  />
                ),
              },
              {
                id: "ch04_rejected_plans_compare",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="WHY BRUTE FORCE FAILS"
                    headline="PUSHING OR PULLING SNAPS MEDIEVAL MARBLE"
                    drawingNumber="CMP 18-07"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 60, width: "100%", justifyContent: "center" }}>
                      <div style={{ position: "relative", width: 640 }}>
                        <BlueprintSpecCard eyebrow="REJECTED IDEA 01" title="HYDRAULIC JACKS ON SOUTH" width={640} accent="crimson">
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 52, fontWeight: 700, color: V10_COLORS.crimsonText }}>
                            SHATTERS 800-YEAR MARBLE
                          </div>
                          <div style={{ marginTop: 12, fontFamily: V10_FONTS.mono, fontSize: 17, color: V10_COLORS.line }}>
                            POINT LOADS CRUSH MORTAR-RUBBLE MASONRY
                          </div>
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", inset: 0, opacity: 0.42, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="x-slash" width={640} height={240} startFrame={16} durationFrames={16} />
                        </div>
                      </div>

                      <div style={{ position: "relative", width: 640 }}>
                        <BlueprintSpecCard eyebrow="REJECTED IDEA 02" title="WINCH CABLES PULLING TOP" width={640} accent="crimson">
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 52, fontWeight: 700, color: V10_COLORS.crimsonText }}>
                            SNAPS SHAFT LIKE CHALK
                          </div>
                          <div style={{ marginTop: 12, fontFamily: V10_FONTS.mono, fontSize: 17, color: V10_COLORS.line }}>
                            UNREINFORCED STONE CANNOT TAKE TENSION
                          </div>
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", inset: 0, opacity: 0.42, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="x-slash" width={640} height={240} startFrame={28} durationFrames={16} />
                        </div>
                      </div>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: John Burland's Breakthrough — Gently Sink the High North Side */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_calm_north_clay_broll",
                startFrame: b1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_06_clay_mud_earth_4k.mp4"
                    imageSrc="media/ep18/broll_06_poster.jpg"
                    fieldStamp="JOHN BURLAND • SINK THE CALM HIGH NORTH SIDE"
                  />
                ),
              },
              {
                id: "ch04_north_augers_sim",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-13 // UNDER-EXCAVATION"
                    eyebrow="NORTH CLAY IS LIGHTLY LOADED & CALM"
                    headline="TINY VOIDS LET OVERBURDEN SETTLE SMOOTHLY"
                  >
                    <UnderExcavationAugerSim mode="north_augers" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_specimen_stage2",
                startFrame: b1[2],
                cutAccent: "flash",
                render: () => (
                  <SpecimenSpine
                    specimenCode="PISA-1173"
                    specimenName="14,500-TON MARBLE CAMPANILE"
                    stages={EP18_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.62}
                    renderSpecimenSvg={renderEp18SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch04_north_augers_cad3d",
                startFrame: b1[3],
                render: () => <NorthUnderExcavationCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: 7-Meter Trial Footing & Centrifuge Models */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_trial_dig_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_10_soil_digging_hd.mp4"
                    imageSrc="media/ep18/broll_10_poster.jpg"
                    fieldStamp="7 M CONCRETE TRIAL FOOTING • −0.25° CLEAN ROTATION"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 41 Inclined 168mm Auger Pipes — 15 to 20 Liters per Pass */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_auger_sticker_broll",
                startFrame: b3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_09_excavator_dump_4k.mp4"
                    imageSrc="media/ep18/broll_09_poster.jpg"
                    fieldStamp="1998–2001 • 41 INCLINED NORTH DRILL PIPES"
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep18/cutout_auger_drill_3d.png"
                      label="168 MM HELICAL AUGER"
                      sublabel="15–20 L CLAY PER PASS"
                      position="bottom-right"
                      startFrame={6}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_auger_site_loupe",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep18/plate_pisa_auger_drilling.jpg"
                    fieldStamp="NORTH LAWN • 0.5 M PIPE SPACING + SAFETY STAYS"
                    loupe={{
                      targetX: 0.44,
                      targetY: 0.65,
                      loupeX: 0.78,
                      loupeY: 0.34,
                      loupeRadius: 155,
                      zoom: 2.2,
                      label: "168 MM STEEL CASING",
                      accent: EDITORIAL.oxidizedBrass,
                    }}
                  />
                ),
              },
              {
                id: "ch04_augers_3d_closeup",
                startFrame: b3[2],
                cutAccent: "flash",
                render: () => <NorthUnderExcavationCad3D />,
              },
              {
                id: "ch04_augers_bucket_sim",
                startFrame: b3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-14 // 15-LITER PASSES"
                    eyebrow="ONE HOUSEHOLD BUCKET PER BITE"
                    headline="PRECISION EXTRACTION + 24-HOUR LASER WATCH"
                  >
                    <UnderExcavationAugerSim mode="north_augers" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_scale_ruler_compare",
                startFrame: b3[4],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="PRECISION GEOTECHNICAL SCALE"
                    headline="MILLIMETER CONTROL OVER A 58-METER MONUMENT"
                    drawingNumber="CMP 18-08"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 48, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <LogScaleRuler
                        title="ENGINEERING SCALE (MM)"
                        domainMin={1}
                        domainMax={100000}
                        activeValue={450}
                        accent={V10_COLORS.brass}
                        theme="dark"
                        markers={[
                          { value: 1.5, label: "1.5 MM / YR CREEP" },
                          { value: 168, label: "168 MM AUGER PIPE" },
                          { value: 450, label: "450 MM RECOVERY" },
                          { value: 3000, label: "3.0 M RING FOOTING" },
                          { value: 58360, label: "58.4 M TOWER HEIGHT" },
                        ]}
                      />
                      <BlueprintSpecCard eyebrow="DAILY PROTOCOL" title="ONE BUCKET, THEN WAIT 24 HOURS" width={600} accent="brass">
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 52, fontWeight: 700, color: V10_COLORS.brass }}>
                          15–20 LITERS PER PASS
                        </div>
                        <div style={{ marginTop: 12, fontFamily: V10_FONTS.mono, fontSize: 17, color: V10_COLORS.line }}>
                          41 TUBES SPACED EVERY 0.5 M ALONG NORTH ARC
                        </div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.mono, fontSize: 16, color: V10_COLORS.lineMuted }}>
                          LASER INCLINOMETERS VERIFIED EVERY MICRO-SETTLE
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

        {/* BEAT 05: Watching Laser Inclinometers Bridge */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_laser_watch_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_17_italy_piazza_4k.mp4"
                    imageSrc="media/ep18/broll_17_poster.jpg"
                    fieldStamp="LASER INCLINOMETERS • ZERO SUDDEN DROP"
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
