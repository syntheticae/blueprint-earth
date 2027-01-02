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
  BlueprintMapCanvas,
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp42Chapter } from "./ep42Data";
import { AzipodIceMillingCad3D } from "./Ep42Cad3D";
import { DoubleActingAzipodSim } from "./Ep42Sims";
import { EP42_SPECIMEN_STAGES, renderEp42SpecimenSvg } from "./Ep42Specimen";

const TRANS = 16;

export const Ep42Chapter05: React.FC = () => {
  const ch = getEp42Chapter("ch05");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4+4+4+4+3 = 19 shots (all holds < 6.0s)
  // 7 live B-roll clips: ALL 2nd uses from Ch01 & Ch03 w/ startFromSec=1.2 (02, 03, 07, 08, 16, 17, 18)
  // ZERO overlap with Ch04 or Ch06!
  const g0 = buildShotGrid(seqDur[0] ?? 420, 4);
  const g1 = buildShotGrid(seqDur[1] ?? 500, 4);
  const g2 = buildShotGrid(seqDur[2] ?? 480, 4);
  const g3 = buildShotGrid(seqDur[3] ?? 480, 4);
  const g4 = buildShotGrid(seqDur[4] ?? 400, 3);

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
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 420) + (seqDur[1] ?? 500) + g2[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: (seqDur[0] ?? 420) + (seqDur[1] ?? 500) + (seqDur[2] ?? 480) + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Early 1990s Helsinki Kvaerner Masa-Yards Upside-Down Concept + SpecimenSpine Stage 3 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 420}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b01_bow_spray_reuse",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_02.mp4"
                    imageSrc="media/ep42/broll_02_poster.jpg"
                    fieldStamp="HELSINKI 1990s · SLEEK WAVE-SLICING BOW KEPT FOR OPEN SEAS"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="FINNISH HULL BREAKTHROUGH"
                      value="TWO-FACED HULL"
                      sublabel="FAST OCEAN BOW AHEAD · ICEBREAKER STERN ASTERN"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b01_specimen_s3",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-42"
                    specimenName="POLAR ICEBREAKER ARCHITECTURE"
                    stages={EP42_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.18}
                    renderSpecimenSvg={renderEp42SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch05_b01_azipod_cad",
                startFrame: g0[2],
                render: () => <AzipodIceMillingCad3D />,
              },
              {
                id: "ch05_b01_sym_bow_reuse",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_03.mp4"
                    imageSrc="media/ep42/broll_03_poster.jpg"
                    fieldStamp="OPEN-WATER CRUISE BOW · LOW WAVE RESISTANCE 9 MONTHS A YEAR"
                    loopVideo={false}
                    startFromSec={1.2}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: 1993-94 MT Uikku & MT Lunni Baltic Trials (-40 to -50% Resistance Astern) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 500}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b02_overhead_cargo_reuse",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_16.mp4"
                    imageSrc="media/ep42/broll_16_poster.jpg"
                    fieldStamp="MT UIKKU & MT LUNNI · 1993–1994 BALTIC REVERSE-ICE TRIALS"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="1993–94 REVERSE DISCOVERY"
                      value="-50% DRAG"
                      sublabel="STERN-FIRST RESISTANCE PLUNGED 40–50% IN PACK ICE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b02_uikku_versus",
                startFrame: g1[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="1993–94 BALTIC FULL-SCALE TRIALS"
                    headline="BOW-FIRST HEAD-ON vs STERN-FIRST ASTERN"
                    drawingNumber="BPE-42-40"
                    tone="obsidian-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep42/cutout_azipod_thruster.png"
                    leftCard={{
                      eyebrow: "BOW-FIRST INTO GROUNDED RIDGE",
                      title: "MT LUNNI STALLED HEAD-ON",
                      statBadge: "100% DRAG",
                      accent: "crimson",
                      debunked: true,
                      body: "Conventional forward icebreaking pushed crushed ice blocks underneath the hull where friction clamped speed.",
                    }}
                    rightCard={{
                      eyebrow: "STERN-FIRST AZIPOD THRUST",
                      title: "PUNCHED CLEAN THROUGH BACKWARDS",
                      statBadge: "-40 TO -50%",
                      accent: "brass",
                      body: "Steerable electric propeller wash flushed water and milled ridge rubble clear before the hull touched solid ice.",
                    }}
                  />
                ),
              },
              {
                id: "ch05_b02_tanker_reuse",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_17.mp4"
                    imageSrc="media/ep42/broll_17_poster.jpg"
                    fieldStamp="DOUBLE-ACTING SHIP PATENT · PROPELLERS BECOME HYDRO-MILLING TOOLS"
                    loopVideo={false}
                    startFromSec={1.2}
                  />
                ),
              },
              {
                id: "ch05_b02_resistance_flap",
                startFrame: g1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CONVENTIONAL LOGIC FLIPPED OVERNIGHT"
                    headline="BACKWARDS CUTS ICE DRAG IN HALF"
                    drawingNumber="BPE-42-41"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_azipod_thruster.png")}
                        style={{ width: 340, height: 340, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="ASTERN ICE DRAG"
                        fromValue="100%"
                        toValue="050%"
                        flipFrame={2}
                        accent="brass"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="MT UIKKU & MT LUNNI"
                        title="ZERO BLADE SHREDDING"
                        statBadge="1993–1994"
                        accent="brass"
                        width={450}
                        revealStartFrame={3}
                      >
                        Heavy ice-classed electric pods turned stern-first operation from a taboo into the benchmark for Arctic tankers.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Christophe de Margerie 299 m Yamalmax + Kara Sea Map */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 480}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b03_kara_sea_map",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMapCanvas
                    theme="blueprint"
                    title="NORTHERN SEA ROUTE · YAMALMAX ARC7 WINTER CORRIDOR"
                    center={[54, 70]}
                    scale={2300}
                    eyebrow="299 m CHRISTOPHE DE MARGERIE · BARENTS TO KARA SEA"
                    pins={[
                      { name: "MURMANSK", lon: 33.08, lat: 68.97, tag: "OPEN SEA · 19.5 kn", accent: false, labelSide: "left" },
                      { name: "KARA GATE", lon: 58.0, lat: 70.4, tag: "1.5 m ICE · 7.2 kn", accent: true, labelSide: "bottom" },
                      { name: "SABETTA LNG", lon: 72.07, lat: 71.27, tag: "YAMAL ARC7 PORT", accent: false, labelSide: "right" },
                    ]}
                    arcs={[
                      { from: [33.08, 68.97], to: [58.0, 70.4], label: "BOW-FIRST · 19.5 kn", accent: false },
                      { from: [58.0, 70.4], to: [72.07, 71.27], label: "180° SPIN · STERN-FIRST", accent: true },
                    ]}
                  />
                ),
              },
              {
                id: "ch05_b03_red_tanker_reuse",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_18.mp4"
                    imageSrc="media/ep42/broll_18_poster.jpg"
                    fieldStamp="299 m × 50 m YAMALMAX LNG CARRIER · 172,600 m³ CARGO"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="OPEN-WATER SPEED"
                      value="19.5 kn"
                      sublabel="ONE VOYAGE SUPPLIES SWEDEN FOR NEARLY A MONTH"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b03_aerial_greenland_reuse",
                startFrame: g2[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_07.mp4"
                    imageSrc="media/ep42/broll_07_poster.jpg"
                    fieldStamp="AFT ICE-NAVIGATION BRIDGE · FULL 180° HULL REVERSAL IN WINTER PACK"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep42/cutout_azipod_thruster.png"
                      label="180° SPIN"
                      sublabel="STERN-FIRST MODE"
                      position="bottom-right"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b03_yamal_proof_card",
                startFrame: g2[3],
                render: () => (
                  <PrimarySourceProofCard
                    theme="blueprint"
                    sourceName="YAMALMAX ARC7 FULL-SCALE ICE TRIALS · KARA SEA"
                    dateLabel="FEB–MAR 2017 · AKER ARCTIC & SOVCOMFLOT"
                    headline="CHRISTOPHE DE MARGERIE DOUBLE-ACTING TRIAL DATA"
                    citation="Christophe de Margerie (299 m × 50 m · 45 MW ABB Azipod VI · 1.5 m Level Ice)"
                    quoteLines={[
                      "Bow-first progress in 1.5 m solid Kara Sea ice averaged 2.5 knots.",
                      "Reversing stern-first surged speed to 7.2 knots (~3x faster astern),",
                      "with a 1,760 m ice turning circle beating the 3,000 m design spec.",
                    ]}
                    highlightPhrase="surged speed to 7.2 knots"
                    companionStickerSrc="media/ep42/cutout_azipod_thruster.png"
                    pointerLabel="3x 15 MW ABB AZIPOD VI"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 2.5 kn Bow-First vs 7.2 kn Stern-First (~3x Faster) + 1,760 m Turning Circle */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 480}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b04_bow_vs_stern_sim",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="2017 KARA SEA TRIAL TELEMETRY · 1.5 m SOLID ICE"
                    headline="2.5 kn BOW-FIRST vs 7.2 kn STERN-FIRST"
                    drawingNumber="BPE-42-42"
                    tone="obsidian-lab"
                  >
                    <DoubleActingAzipodSim mode="bow_vs_stern" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b04_speed_flap",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEARLY 3x FASTER IN REVERSE"
                    headline="SPEED JUMPED 2.5 kn -> 7.2 kn BACKWARDS"
                    drawingNumber="BPE-42-43"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_azipod_thruster.png")}
                        style={{ width: 340, height: 340, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="1.5 m ICE SPEED"
                        fromValue="2.5 kn"
                        toValue="7.2 kn"
                        flipFrame={2}
                        accent="brass"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="MANEUVERABILITY RECORD"
                        title="1,760 m TURNING CIRCLE IN ICE"
                        statBadge="vs 3,000 m SPEC"
                        accent="brass"
                        width={450}
                        revealStartFrame={3}
                      >
                        Steerable stern thrust tightens the ice turning radius to nearly half the original design requirement.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b04_aerial_floe_reuse",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep42/broll_08.mp4"
                    imageSrc="media/ep42/broll_08_poster.jpg"
                    fieldStamp="INDEPENDENT ARCTIC TRANSIT · ZERO ESCORT ICEBREAKER REQUIRED"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="2017 KARA SEA RECORD"
                      value="7.2 kn ASTERN"
                      sublabel="2.9x FASTER THAN DRIVING BOW-FIRST IN 1.5 m ICE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_b04_bow_vs_stern_encore",
                startFrame: g3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HYDRODYNAMIC FLUSHING + MILLING"
                    headline="AZIPOD WASH UNDERCUTS THE ICE RIDGE"
                    drawingNumber="BPE-42-44"
                    tone="obsidian-lab"
                  >
                    <DoubleActingAzipodSim mode="bow_vs_stern" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Three 15 MW ABB Azipods (45 MW) Stainless-Steel Blades Milling 2.1 m Ice */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 400}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_b05_azipod_cad_detail",
                startFrame: g4[0],
                render: () => <AzipodIceMillingCad3D />,
              },
              {
                id: "ch05_b05_45mw_flap",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="TRIPLE 360° ELECTRIC POD PROPULSION"
                    headline="3 × 15 MW = 45 MW STAINLESS-STEEL ICE MILL"
                    drawingNumber="BPE-42-45"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep42/cutout_azipod_thruster.png")}
                        style={{ width: 340, height: 340, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="TOTAL POD POWER"
                        fromValue="15 MW"
                        toValue="45 MW"
                        flipFrame={2}
                        accent="brass"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="INDEPENDENT ARC7 CLASS"
                        title="MILLS 2.1 m SOLID ICE ALONE"
                        statBadge="360° AZIMUTH"
                        accent="brass"
                        width={450}
                        revealStartFrame={3}
                      >
                        Heavy stainless-steel blades pull lubricating seawater underneath ridges and chop thick blocks without escort help.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_b05_cold_bridge_sim",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT · SUB-ZERO METALLURGY LIMIT"
                    headline="WHY CARBON STEEL SHATTERS AT -20 °C"
                    drawingNumber="BPE-42-46"
                    tone="obsidian-lab"
                  >
                    <DoubleActingAzipodSim mode="charpy_steel" />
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
