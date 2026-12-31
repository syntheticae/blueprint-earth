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
  BlueprintMarkerAnnotate,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BrollFloatingChart,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp21Chapter } from "./ep21Data";
import { CoolingSprayFillCad3D } from "./Ep21Cad3D";
import { EvaporativeLatentHeatSim, HyperboloidShellDraftSim } from "./Ep21Sims";
import { EP21_SPECIMEN_STAGES, renderEp21SpecimenSvg } from "./Ep21Specimen";

const TRANS = 16;

export const Ep21Chapter03: React.FC = () => {
  const ch = getEp21Chapter("ch03");
  // Split Beat 3 (26.23s) into 3A + 3B -> 5 Sequences = 4 crisp zero-blur transitions!
  const b2HalfA = Math.round(ch.beats[2].durationFrames * 0.5);
  const splitBeats = [
    ch.beats[0],
    ch.beats[1],
    { ...ch.beats[2], id: "b03a_thermo", durationFrames: b2HalfA },
    { ...ch.beats[2], id: "b03b_thermo", durationFrames: ch.beats[2].durationFrames - b2HalfA },
    ch.beats[3],
  ];
  const seqDur = computeTransitionDurations(splitBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  const g0 = buildShotGrid(seqDur[0], 4); // ~6.3s
  const g1 = buildShotGrid(seqDur[1], 3); // ~6.9s
  const g2 = buildShotGrid(seqDur[2], 2); // ~6.5s
  const g3 = buildShotGrid(seqDur[3], 2); // ~6.5s
  const g4 = buildShotGrid(seqDur[4], 4); // ~6.1s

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
          { file: "audio/sfx/whoosh.wav", startFrame: seqDur[0] + g1[1], durationFrames: 38, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g4[1], durationFrames: 34, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Debunking the Smoke/Radiation Myth — Isolated Water Loops */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_white_vapor_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_07_white_vapor_macro.mp4"
                    imageSrc="media/ep21/broll_07_poster.jpg"
                    fieldStamp="PURE CONDENSED WATER DROPLETS • NOT SMOKE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE WHITE CLOUD MYTH"
                      value="100% H2O MIST"
                      sublabel="ZERO SMOKE · ZERO RADIATION IN STANDARD TOWERS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={6}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_smokestack_contrast_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_13_industrial_smokestacks.mp4"
                    imageSrc="media/ep21/broll_13_poster.jpg"
                    fieldStamp="TALL FLUE STACKS HANDLE EXHAUST • SEPARATE FROM COOLING"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch03_closed_loops_sim",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 21-03A"
                    eyebrow="AT LEAST TWO ISOLATED CIRCUITS"
                    headline="SEALED TURBINE STEAM VS OPEN TOWER WATER"
                  >
                    <EvaporativeLatentHeatSim mode="closed_loops" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_myth_compare",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="HEAT TRANSFER WITHOUT MIXING"
                    headline="METAL CONDENSER WALL SEPARATES LOOPS"
                    drawingNumber="CMP 21-03"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard eyebrow="PUBLIC MYTH" title="SMOKESTACK OR REACTOR VENT" accent="crimson" width={460}>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                            People mistake billowing water vapor for combustion smoke or radioactive steam.
                          </div>
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", top: 52, left: 0, width: 460, height: 168, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="x-slash" width={460} height={168} startFrame={16} durationFrames={16} />
                        </div>
                      </div>
                      <Img
                        src={staticFile("media/ep21/cutout_02_filmfill.png")}
                        style={{ width: 240, height: 280, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="ENGINEERING TRUTH" title="CLOSED METAL CONDENSER" accent="brass" width={460} revealStartFrame={24}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          Only clean secondary cooling water reaches the 42°C spray headers inside the shell.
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
          presentation={whipPanSlide({ direction: "right" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: 42°C Condenser Water Spraying Across PVC Film-Fill Honeycombs */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_water_spray_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_08_water_spray_droplets.mp4"
                    imageSrc="media/ep21/broll_08_poster.jpg"
                    fieldStamp="42°C CONDENSER WATER • HIGH-PRESSURE EVAPORATIVE SPRAY"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep21/cutout_02_filmfill.png"
                      label="PVC FILM-FILL PACK"
                      sublabel="SPREADS HOT WATER INTO MICRO-THIN SHEETS"
                      position="bottom-right"
                      startFrame={6}
                      durationFrames={115}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_fill_spray_plate",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep21/plate_03_fill_spray.jpg"
                    fieldStamp="15 M SPRAY DECK • CORRUGATED CHEVRON HONEYCOMB"
                    loopVideo={false}
                  >
                    <BrollFloatingChart
                      title="WATER COOLING BUDGET"
                      position="top-right"
                      startFrame={6}
                      durationFrames={115}
                      bars={[
                        { label: "EVAPORATED TO VAPOR", value: 12, displayValue: "2%", accent: true },
                        { label: "COOLED & RECYCLED (-12°C)", value: 98, displayValue: "98%" },
                      ]}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_cad3d_spray_fill",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <CoolingSprayFillCad3D
                    drawingNumber="CAD 21-03B // SPRAY DECK"
                    eyebrow="3D HEAT-EXCHANGE CUTAWAY"
                    title="RISER PIPE · SPRAY DECK · PVC FILM FILL"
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

        {/* BEAT 03: Latent Heat (2,400 kJ/kg, >2,000 MW) + Zero-Fan Intake Wind */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_latent_heat_compare",
                startFrame: g2[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="LATENT HEAT OF VAPORIZATION (~40°C)"
                    headline="2,400 KJ/KG STRIPS 2,000+ MW OF HEAT"
                    drawingNumber="CMP 21-03D"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard eyebrow="PHASE-CHANGE LEVERAGE" title="2% EVAPORATION" accent="crimson" width={470}>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 40, fontWeight: 700, color: V10_COLORS.brass }}>
                          2,400 KJ PER KG VAPORIZED
                        </div>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, marginTop: 8 }}>
                          Evaporating 1 kg chills 50 kg of liquid water by ~12°C back to the cold basin.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep21/cutout_02_filmfill.png")}
                        style={{ width: 230, height: 270, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(0,0,0,0.45))" }}
                      />
                      <BlueprintSpecCard eyebrow="SUMMER PEAK CAPACITY" title="> 2,000 MW REJECTED" accent="brass" width={470} revealStartFrame={24}>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 40, fontWeight: 700, color: "#FFFFFF" }}>
                          ZERO SPINNING FANS
                        </div>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line, marginTop: 8 }}>
                          Roaring air rushes inward between open V-columns powered strictly by buoyancy.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch03_geothermal_steam_broll",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_15_geothermal_steam_field.mp4"
                    imageSrc="media/ep21/broll_15_poster.jpg"
                    fieldStamp="LATENT HEAT RELEASE • WARM VAPOR MEETS COOL AIR"
                    loopVideo={false}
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

        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_specimen_stage2",
                startFrame: g3[0],
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-21"
                    specimenName="200 M HYPERBOLOID SHELL"
                    stages={EP21_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.68}
                    renderSpecimenSvg={renderEp21SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch03_buoyant_plume_broll",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep21/broll_09_buoyant_plume_rise.mp4"
                    imageSrc="media/ep21/broll_09_poster.jpg"
                    fieldStamp="25,000 KG/S OF AIR ACCELERATING UP THE NECK"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ZERO-MOTOR DRAFT"
                      value="25 TONS / SEC"
                      sublabel="ROARING BREEZE THROUGH OPEN V-STRUTS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={6}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Why Humid Air Is Lighter Than Dry Air (H2O 18 vs N2 28 / O2 32) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_molar_buoyancy_sim",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 21-03E"
                    eyebrow="THE COUNTERINTUITIVE CHEMISTRY"
                    headline="HUMID AIR IS LIGHTER THAN DRY AIR"
                  >
                    <EvaporativeLatentHeatSim mode="molar_buoyancy" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_cad3d_updraft_reprise",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <CoolingSprayFillCad3D
                    drawingNumber="CAD 21-03F // BUOYANT THROAT"
                    eyebrow="PINCHED THROAT VENTURI ACCELERATION"
                    title="WARM MOISTURE BECOMES A RELENTLESS ENGINE"
                  />
                ),
              },
              {
                id: "ch03_molar_mass_barchart",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 21-03G"
                    eyebrow="MOLECULAR WEIGHT BUOYANCY (G/MOL)"
                    headline="WATER VAPOR IS 38% LIGHTER THAN DRY AIR"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="MOLAR MASS PER MOLECULE (LOWER = MORE BUOYANT LIFT)"
                      subtitle="EVAPORATED H2O DISPLACES HEAVIER NITROGEN & OXYGEN AT SAME PRESSURE"
                      width={1160}
                      height={530}
                      rows={[
                        { label: "OXYGEN MOLECULE (O2)", value: 32, displayValue: "32 G/MOL", tone: "crimson", unitNote: "21% OF DRY AMBIENT AIR" },
                        { label: "DRY AMBIENT AIR AVG", value: 29, displayValue: "29 G/MOL", tone: "cyan", unitNote: "HEAVIER OUTSIDE COLUMN" },
                        { label: "NITROGEN MOLECULE (N2)", value: 28, displayValue: "28 G/MOL", tone: "cyan", unitNote: "78% OF DRY AMBIENT AIR" },
                        { label: "WATER VAPOR (H2O)", value: 18, displayValue: "18 G/MOL", tone: "brass", unitNote: "38% LIGHTER · RISES FAST" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_natural_draft_recap",
                startFrame: g4[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 21-03H"
                    eyebrow="STACK-EFFECT ENGINE"
                    headline="25,000 KG/S WITH ZERO ELECTRICITY"
                  >
                    <HyperboloidShellDraftSim mode="natural_draft" />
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
