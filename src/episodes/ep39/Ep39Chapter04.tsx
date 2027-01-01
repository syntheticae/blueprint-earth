import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  PrimarySourceProofCard,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintBarChart,
  BlueprintMechanismBeat,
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
import { BlueprintMarkerAnnotate, BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp39Chapter } from "./ep39Data";
import { ChernobylPtfeSkidCad3D } from "./Ep39Cad3D";
import { ChernobylTeflonSkidSim } from "./Ep39Sims";
import { EP39_SPECIMEN_STAGES, renderEp39SpecimenSvg } from "./Ep39Specimen";

const TRANS = 16;

export const Ep39Chapter04: React.FC = () => {
  const ch = getEp39Chapter("ch04");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4 transitions (3+6+5+3+4 = 21 shots; ALL <= 5.7s; 7/21 live B-roll)
  // Staggered 2nd uses (all 6.56–6.80s): broll_16 (1.4s), broll_14 (1.4s), broll_17 (1.4s), broll_13 (1.4s), broll_04 (1.4s), broll_07 (1.4s), broll_01 (1.3s)
  const g0 = buildShotGrid(seqDur[0] ?? 509, 3);
  const g1 = buildShotGrid(seqDur[1] ?? 947, 6);
  const g2 = buildShotGrid(seqDur[2] ?? 819, 5);
  const g3 = buildShotGrid(seqDur[3] ?? 387, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 712, 4);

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
          { file: "audio/sfx/breaker_snap.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 509) + (seqDur[1] ?? 947) + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/hud_tick.wav", startFrame: (seqDur[0] ?? 509) + (seqDur[1] ?? 947) + (seqDur[2] ?? 819) + (seqDur[3] ?? 387) + g4[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (17.0s): Why Not Giant Wheels? — 3 shots (~5.65s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 509}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b01_wheels_versus",
                startFrame: g0[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="HERTZIAN CONTACT STRESS PHYSICS"
                    headline="WHY WHEELS CRUSH CHERNOBYL RAILS"
                    drawingNumber="BPE-39-25"
                    tone="obsidian-lab"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep39/cutout_ptfe_skid.png"
                    leftCard={{
                      eyebrow: "GIANT STEEL WHEELS",
                      title: "RAZOR-THIN LINE CONTACT",
                      statBadge: "CRUSHES RAIL",
                      accent: "crimson",
                      debunked: true,
                      body: "Curved wheels focus 36,000 tons onto millimeter-wide strips, flattening roller bearings and cracking concrete.",
                    }}
                    rightCard={{
                      eyebrow: "FLAT PTFE SKID SHOES",
                      title: "WIDE DISTRIBUTED FOOTPRINT",
                      statBadge: "116 SHOES",
                      accent: "brass",
                      body: "116 flat skid shoes spread vertical pressure smoothly across stainless-clad guide beams at 700 t capacity each.",
                    }}
                  />
                ),
              },
              {
                id: "ch04_b01_steel_factory_broll",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_08.mp4"
                    imageSrc="media/ep39/broll_08_poster.jpg"
                    fieldStamp="HEAVY INDUSTRIAL BEARINGS · DISTRIBUTING 36,000 TONS SAFELY"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="CONTACT STRESS LIMIT"
                      value="FLAT PADS WIN"
                      sublabel="ZERO ROLLER BEARINGS TO FLATTEN UNDER LOAD"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b01_specimen_s2",
                startFrame: g0[2],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-39"
                    specimenName="CHERNOBYL CONFINEMENT ANATOMY"
                    stages={EP39_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.35}
                    renderSpecimenSvg={renderEp39SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (31.6s): PTFE Teflon Pads & 116 Skid Shoes — 6 shots (~5.26s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 947}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b02_ptfe_cad_25d",
                startFrame: g1[0],
                render: () => <ChernobylPtfeSkidCad3D />,
              },
              {
                id: "ch04_b02_ptfe_chemistry_card",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="POLYTETRAFLUOROETHYLENE · PTFE"
                    headline="FLUORINE CHAINS REFUSE TO GRIP STEEL"
                    drawingNumber="BPE-39-26"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="HYDRAULIC SKID SHOES"
                        fromValue="000"
                        toValue="116"
                        flipFrame={4}
                        accent="brass"
                        width={440}
                        fontSize={74}
                      />
                      <BlueprintSpecCard
                        eyebrow="MAMMOET HEAVY-LIFT HARDWARE"
                        title="700-TON CAPACITY PER SKID SHOE"
                        statBadge="PURE PTFE"
                        accent="brass"
                        width={620}
                        revealStartFrame={6}
                      >
                        Replaceable white Teflon blocks slide directly across mirror-polished stainless steel plates bolted to the guide beams.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b02_engineers_broll",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_16.mp4"
                    imageSrc="media/ep39/broll_16_poster.jpg"
                    fieldStamp="MAMMOET SKIDDING CREW · SPOTLESS STAINLESS RAIL PREP"
                    loopVideo={false}
                    startFromSec={1.3}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep39/cutout_ptfe_skid.png"
                      label="SPOTLESS RAILS"
                      sublabel="GRIT MULTIPLIES FRICTION 10x"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b02_grit_warning_card",
                startFrame: g1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SURFACE CONTAMINATION SENSITIVITY"
                    headline="ONE SPECK OF GRIT SPIKES FRICTION 10x"
                    drawingNumber="BPE-39-27"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 42, width: "100%" }}>
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard
                          eyebrow="DIRTY TRACK HAZARD"
                          title="DUST SCRATCHES MIRROR STAINLESS"
                          statBadge="10x SPIKE"
                          accent="crimson"
                          width={580}
                          revealStartFrame={2}
                        >
                          Federal bearing tests prove light grit boosts PTFE friction tenfold; heavy debris stops sliding cold.
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="x-slash" placement="corner-badge" width={92} height={74} startFrame={8} />
                        </div>
                      </div>
                      <BlueprintSpecCard
                        eyebrow="FIELD PROTOCOL"
                        title="CONTINUOUS TRACK WIPING"
                        statBadge="CLEAN RAIL"
                        accent="brass"
                        width={540}
                        revealStartFrame={8}
                      >
                        Crews inspected and cleaned every meter of polished stainless track directly ahead of each skid shoe.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b02_foundation_broll",
                startFrame: g1[4],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_19.mp4"
                    imageSrc="media/ep39/broll_19_poster.jpg"
                    fieldStamp="CONCRETE GUIDE BEAM · STAINLESS TRACK PLATES BOLTED FLUSH"
                    loopVideo={false}
                    startFromSec={1.3}
                  >
                    <BrollKineticStatPill
                      eyebrow="PRESSURE PARADOX"
                      value="SLICKER LOADED"
                      sublabel="HIGH VERTICAL STRESS LOWERS PTFE FRICTION"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b02_blueprint_broll",
                startFrame: g1[5],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_02.mp4"
                    imageSrc="media/ep39/broll_02_poster.jpg"
                    fieldStamp="SLIDING PLAN · 58 SKID SHOES PER LONGITUDINAL RAIL"
                    loopVideo={false}
                    startFromSec={1.3}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep39/cutout_ptfe_skid.png"
                      label="58 SHOES / RAIL"
                      sublabel="116 TOTAL ACROSS BOTH FEET"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (27.3s): Friction Collapse 25,200 t -> 1,440 t — 5 shots (~5.46s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 819}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b03_teflon_sim_friction",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="AUTONOMOUS PHYSICS SIMULATOR · PTFE vs STEEL"
                    headline="FRICTION PLUNGES FROM 0.70 TO 0.04"
                    drawingNumber="BPE-39-28"
                    tone="obsidian-lab"
                  >
                    <ChernobylTeflonSkidSim mode="friction" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b03_drag_bar_chart",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="EXACT FORCE ARITHMETIC · 36,000 t ARCH"
                    headline="23,760 TONS OF DESTRUCTIVE DRAG ERASED"
                    drawingNumber="BPE-39-29"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <BlueprintBarChart
                        title="HORIZONTAL PUSH FORCE REQUIRED (METRIC TONS)"
                        subtitle="F = μ × 36,000 TONS · NEARLY 18x RESISTANCE DROP"
                        maxValue={28000}
                        width={880}
                        height={450}
                        rows={[
                          { label: "BARE STEEL ON STEEL (μ = 0.70)", value: 25200, displayValue: "25,200 t", tone: "crimson" },
                          { label: "LUBRICATED STEEL (μ = 0.16)", value: 5760, displayValue: "5,760 t", tone: "brass" },
                          { label: "PTFE ON MIRROR STAINLESS (μ = 0.04)", value: 1440, displayValue: "1,440 t", tone: "cyan" },
                        ]}
                      />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, width: 440 }}>
                        <Img
                          src={staticFile("media/ep39/cutout_ptfe_skid.png")}
                          style={{ width: 420, height: 300, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.68))" }}
                        />
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 18, fontWeight: 700, color: V10_COLORS.brass, textAlign: "center" }}>
                          25,200 t - 1,440 t = 23,760 t SAVED
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b03_flap_mu",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MATERIAL BREAKTHROUGH"
                    headline="17.5x REDUCTION IN SLIDING FRICTION"
                    drawingNumber="BPE-39-30"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="FRICTION COEFFICIENT μ"
                        fromValue="0.70"
                        toValue="0.04"
                        flipFrame={5}
                        accent="brass"
                        width={440}
                        fontSize={76}
                      />
                      <BlueprintSplitFlap
                        label="HORIZONTAL PUSH FORCE"
                        fromValue="25,200 t"
                        toValue="1,440 t"
                        flipFrame={9}
                        accent="brass"
                        width={520}
                        fontSize={64}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b03_ruin_broll",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_07.mp4"
                    imageSrc="media/ep39/broll_07_poster.jpg"
                    fieldStamp="SLIDING CORRIDOR · 257 m WIDE SPAN APPROACHING UNIT 4"
                    loopVideo={false}
                    startFromSec={1.3}
                  >
                    <BrollKineticStatPill
                      eyebrow="GEOMETRY DANGER"
                      value="ZERO SKEW"
                      sublabel="CENTIMETERS OF LEAD WOULD RACK THE 257 m SPAN"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b03_dresser_analogy",
                startFrame: g2[4],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="EBRD / NOVARKA · CHERNOBYL NSC SKIDDING LOG"
                    dateLabel="NOVEMBER 14–29, 2016"
                    headline="36,000-TON ARCH GLIDED 327 METERS ON PTFE"
                    quoteLines={[
                      "Mammoet's remote-controlled skidding system distributed 36,000 tonnes across 116 PTFE-faced hydraulic skid shoes (700-tonne capacity each) over polished stainless steel tracks.",
                      "224 synchronized hydraulic jacks pushed the 257-meter span 60 cm per stroke under continuous millimeter laser alignment across 33 hours of active travel.",
                    ]}
                    highlightPhrase="224 synchronized hydraulic jacks pushed the 257-meter span 60 cm per stroke"
                    citation="European Bank for Reconstruction and Development (EBRD) / Novarka Technical Dossier (2016)"
                    companionStickerSrc="media/ep39/cutout_ptfe_skid.png"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (12.9s): Synchronized Jacking Geometry — 3 shots (~4.3s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 387}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b04_sync_plan_sim",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TOP-DOWN SYNCHRONIZATION TELEMETRY"
                    headline="224 JACKS LOCKED TO THE MILLIMETER"
                    drawingNumber="BPE-39-32"
                    tone="obsidian-lab"
                  >
                    <ChernobylTeflonSkidSim mode="sync" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b04_control_broll",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_04.mp4"
                    imageSrc="media/ep39/broll_04_poster.jpg"
                    fieldStamp="SHIELDED REMOTE BUNKER · COMPUTERIZED HYDRAULIC COMMAND"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="REMOTE OPERATION"
                      value="224 JACKS"
                      sublabel="FIRED IN UNISON FROM SHIELDED CONTROL ROOM"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b04_stroke_flap",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MECHANICAL INCHWORM CYCLE"
                    headline="60 CENTIMETERS PER SYNCHRONIZED STROKE"
                    drawingNumber="BPE-39-33"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="DISTANCE PER PUSH"
                        fromValue="00 cm"
                        toValue="60 cm"
                        flipFrame={4}
                        accent="brass"
                        width={460}
                        fontSize={72}
                      />
                      <BlueprintSpecCard
                        eyebrow="GRIP · PUSH · RESET"
                        title="545 CYCLES ACROSS 327 METERS"
                        statBadge="±0.4 mm"
                        accent="brass"
                        width={600}
                        revealStartFrame={6}
                      >
                        Hydraulic grippers clamped both rails, extended 60 cm, released, pulled forward, and verified laser alignment.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (23.7s): Nov 14–29, 2016 Lock Over Unit 4 — 4 shots (~5.9s -> keep B-roll <= 5.2s!) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 712}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b05_panels_broll",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_01.mp4"
                    imageSrc="media/ep39/broll_01_poster.jpg"
                    fieldStamp="NOVEMBER 14–29, 2016 · 33 HOURS OF ACTIVE PUSHING"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="MISSION MILESTONE"
                      value="33 HOURS"
                      sublabel="ACTIVE SLIDING TIME OVER 15 CALENDAR DAYS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b05_site_locked_plate",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_20.mp4"
                    imageSrc="media/ep39/broll_20_poster.jpg"
                    fieldStamp="NOVEMBER 29, 2016 · 36,000-TON ARCH LOCKED OVER REACTOR 4"
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep39/cutout_ptfe_skid.png"
                      label="327 m COMPLETE"
                      sublabel="REACTOR 4 ENCLOSED INTACT"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b05_sync_sim_final",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FINAL POSITION LOCK"
                    headline="MILLIMETER SYNC ACROSS 327 METERS"
                    drawingNumber="BPE-39-34"
                    tone="obsidian-lab"
                  >
                    <ChernobylTeflonSkidSim mode="sync" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b05_rust_bridge_card",
                startFrame: g4[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="VICTORY — UNTIL WINTER ARRIVED"
                    headline="HOW TO STOP 25,000 t FROM RUSTING?"
                    drawingNumber="BPE-39-35"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep39/cutout_annulus_wall.png")}
                        style={{ width: 520, height: 360, objectFit: "contain", filter: "drop-shadow(0 22px 34px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="NEXT: CHAPTER 5"
                        title="100 YEARS WITH ZERO HUMAN PAINTERS"
                        statBadge="<40% RH"
                        accent="brass"
                        width={590}
                        revealStartFrame={4}
                      >
                        Radiation bans maintenance crews inside the vault — forcing engineers to invent a breathing dry-air skin.
                      </BlueprintSpecCard>
                    </div>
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
