import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  LiveFootageKineticSlam,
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
  BrollMarkerHighlight,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, buildWeightedGrid, getEp24Chapter } from "./ep24Data";
import { QuantumTunnelTrapSim } from "./Ep24Sims";
import { EP24_SPECIMEN_STAGES, renderEp24SpecimenSvg } from "./Ep24Specimen";

const TRANS = 16;

export const Ep24Chapter01: React.FC = () => {
  const ch = getEp24Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 15 shots total, 6 live B-roll (broll_01..05, broll_15 — all 1st use!), 1 static plate, 8 World 1; 7 cuts in 0-30s!
  const g0 = buildShotGrid(seqDur[0], 4); // ~3.8s each (broll_01, broll_02, versus, broll_04)
  const g1 = buildShotGrid(seqDur[1], 3); // ~5.6s each (broll_05, SpecimenSpine 0, SEM plate) -> 7 cuts inside 0-30s!
  const g2w = buildWeightedGrid(seqDur[2], [4.8, 6.2, 6.2]); // broll_03 (6.5s > 6.24s!), bar chart, split-flap
  const g3 = buildShotGrid(seqDur[3], 3); // ~5.3s each (broll_15 5.6s > 5.3s!, bar chart, sim)
  const g4 = buildShotGrid(seqDur[4], 4); // ~7.0s each

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/breaker_snap.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[2], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[1], durationFrames: 32, volume: 0.13 },
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + seqDur[1] + g2w[1], durationFrames: 38, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: LiveFootageKineticSlam Daylight Cold Open + Zero-Power Photo Paradox */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_kinetic_slam_open",
                startFrame: g0[0],
                render: () => (
                  <LiveFootageKineticSlam
                    videoSrc="media/ep24/broll_01.mp4"
                    imageSrc="media/ep24/broll_01_poster.jpg"
                    lightingMode="daylight"
                    eyebrow="SPECIMEN NND-0232 // SOLID-STATE MEMORY"
                    lines={["10,000 PHOTOS", "ZERO BATTERY", "2 YEARS DEAD"]}
                    subline="5 nm SILICON GLASS VAULTS • NO SPINNING PARTS • NO MAGNETS"
                    accent={V10_COLORS.brass}
                  />
                ),
              },
              {
                id: "ch01_phone_hands_broll",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_02.mp4"
                    imageSrc="media/ep24/broll_02_poster.jpg"
                    fieldStamp="UNPOWERED SMARTPHONE • ZERO BATTERY DRAW"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="POWER-OFF RETENTION"
                      value="10+ YEARS"
                      sublabel="PHOTOS SURVIVE WITH BATTERY REMOVED"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_hdd_vs_nand_versus",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="MECHANICAL DISK VS SILICON FLASH"
                    headline="ZERO PLATTERS · ZERO MOVING PARTS"
                    drawingNumber="CMP 24-01A"
                    tone="lit-drafting"
                    cutoutSrc="media/ep24/cutout_01_nand_chip.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "SPINNING HARD DRIVE",
                      title: "7,200 RPM PLATTER",
                      statBadge: "HEAD CRASH",
                      accent: "crimson",
                      debunked: true,
                      body: "Flying read heads slam into spinning platters the instant you drop a pocket drive.",
                    }}
                    rightCard={{
                      eyebrow: "3D NAND FLASH CHIP",
                      title: "SOLID SILICON VAULTS",
                      statBadge: "0 MOVING PARTS",
                      accent: "brass",
                      body: "Billions of microscopic glass charge traps hold your camera roll inside a fingernail chip.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_hdd_spinning_broll",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_04.mp4"
                    imageSrc="media/ep24/broll_04_poster.jpg"
                    fieldStamp="DESKTOP MAGNETIC PLATTER • 7,200 RPM ACTUATOR"
                    loopVideo={false}
                  >
                    <BrollMarkerHighlight
                      kind="bracket"
                      x={1080}
                      y={420}
                      width={460}
                      height={220}
                      label="FRAGILE FLYING READ HEAD"
                      color={V10_COLORS.crimsonPillBg}
                      startFrame={6}
                      durationFrames={88}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Thumbnail-Sized Epoxy Chip & Microscopic Charge Vaults */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_ic_macro_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_05.mp4"
                    imageSrc="media/ep24/broll_05_poster.jpg"
                    fieldStamp="MATTE BLACK FLASH PACKAGE • LOGIC BOARD MACRO"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep24/cutout_01_nand_chip.png"
                      position="top-left"
                      label="THUMBNAIL-SIZED CHIP"
                      sublabel="100+ BILLION CHARGE VAULTS"
                      accent="brass"
                      startFrame={6}
                      durationFrames={112}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_specimen_stage0",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-24"
                    specimenName="3D NAND QUANTUM CHARGE-TRAP STACK"
                    stages={EP24_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.18}
                    renderSpecimenSvg={renderEp24SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch01_sem_micrograph_plate",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep24/plate_01_sem_3dnand.jpg"
                    fieldStamp="SCANNING ELECTRON MICROGRAPH • 200+ LAYER 3D NAND"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ETCHED SILICON CRYSTAL"
                      value="ZERO INK"
                      sublabel="NO CARVED PITS · PURE TRAPPED CHARGE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={6}
                      durationFrames={112}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Why Volatile RAM & Mechanical Hard Drives Fail Inside Your Pocket */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_daylight_phone_broll",
                startFrame: g2w[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_03.mp4"
                    imageSrc="media/ep24/broll_03_poster.jpg"
                    fieldStamp="LOGIC BOARD STORAGE • SOLID-STATE ARCHITECTURE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="RAM VS FLASH"
                      value="0 V HOLD"
                      sublabel="DRAM WIPES INSTANTLY · FLASH STAYS LOCKED"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={105}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_shock_bar_chart",
                startFrame: g2w[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DAT 24-01A"
                    eyebrow="OPERATING SHOCK TOLERANCE (G-FORCE)"
                    headline="SOLID-STATE SURVIVES 20× HIGHER SHOCK"
                    tone="lit-drafting"
                  >
                    <BlueprintBarChart
                      title="DROP IMPACT SURVIVAL"
                      subtitle="OPERATING SHOCK LIMIT (G)"
                      rows={[
                        { label: "SPINNING HDD (ACTIVE)", value: 70, displayValue: "70 G MAX", tone: "crimson" },
                        { label: "SPINNING HDD (PARKED)", value: 300, displayValue: "300 G", tone: "cyan" },
                        { label: "SMARTPHONE UFS NAND", value: 1500, displayValue: "1,500 G", tone: "brass" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_splitflap_5nm",
                startFrame: g2w[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="MET 24-01"
                    eyebrow="TUNNEL OXIDE BARRIER THICKNESS"
                    headline="SEALED BEHIND 20 ATOMS OF GLASS"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 56, width: "100%", height: "100%" }}>
                      <Img src={staticFile("media/ep24/cutout_01_nand_chip.png")} style={{ width: 290, height: 240, objectFit: "contain" }} />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 22 }}>
                        <BlueprintSplitFlap label="SiO2 WALL" fromValue="75 μm" toValue="5 nm" flipFrame={12} fontSize={84} width={460} />
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 22, fontWeight: 700, color: V10_COLORS.brass }}>
                          ~20 SILICON ATOMS · 15,000× THINNER THAN HAIR
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal({ axis: "horizontal" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: 5 nm Silicon Dioxide Insulator Scale */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_thickness_scale_bars",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DAT 24-01B"
                    eyebrow="MICROSCOPIC SCALE COMPARISON"
                    headline="15,000× THINNER THAN HUMAN HAIR"
                    tone="deep-lab"
                  >
                    <BlueprintBarChart
                      title="PHYSICAL WIDTH COMPARISON"
                      subtitle="NANOMETERS (nm)"
                      rows={[
                        { label: "HUMAN HAIR DIAMETER", value: 75000, displayValue: "75,000 nm", tone: "cyan" },
                        { label: "RED BLOOD CELL", value: 7000, displayValue: "7,000 nm", tone: "cyan" },
                        { label: "INFLUENZA VIRUS", value: 100, displayValue: "100 nm", tone: "brass" },
                        { label: "FLASH SiO2 GLASS WALL", value: 5, displayValue: "5 nm (20 ATOMS)", tone: "crimson" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_sealed_vault_sim",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 24-01"
                    eyebrow="SILICON DIOXIDE INSULATOR"
                    headline="SEALED ROOM WITH ZERO DOORS"
                    tone="lit-drafting"
                  >
                    <QuantumTunnelTrapSim mode="zero_volt_vault" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_ic_macro_alt_broll",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep24/broll_15.mp4"
                    imageSrc="media/ep24/broll_15_poster.jpg"
                    fieldStamp="EVERY PHOTO CAPTURE • PUSHES CHARGE THROUGH GLASS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE INSULATOR PARADOX"
                      value="3.1 eV WALL"
                      sublabel="ORDINARY CURRENT CANNOT CROSS GLASS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={105}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Paradox Bridge to Quantum Loophole */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_insulator_compare",
                startFrame: g4[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THE CLASSICAL CONTRADICTION"
                    headline="HOW DO ELECTRONS CROSS SOLID GLASS?"
                    drawingNumber="CMP 24-01B"
                    tone="deep-lab"
                  >
                    <BlueprintSpecCard
                      eyebrow="WRITE PARADOX"
                      title="GLASS BLOCKS CURRENT"
                      statBadge="3.1 eV WALL"
                      accent="crimson"
                      revealStartFrame={4}
                      width={740}
                      height={430}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 18 }}>
                        <Img src={staticFile("media/ep24/cutout_02_silicon_wafer.png")} style={{ width: 186, height: 168, objectFit: "contain", flexShrink: 0 }} />
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 25, lineHeight: 1.45, color: V10_COLORS.line }}>
                          Silicon dioxide is one of Earth's toughest insulators — ordinary current bounces straight off.
                        </div>
                      </div>
                    </BlueprintSpecCard>
                    <BlueprintSpecCard
                      eyebrow="RETENTION PARADOX"
                      title="MUST SEAL FOR 10 YR"
                      statBadge="0 V LOCK"
                      accent="brass"
                      revealStartFrame={24}
                      width={740}
                      height={430}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 18 }}>
                        <Img src={staticFile("media/ep24/cutout_01_nand_chip.png")} style={{ width: 190, height: 168, objectFit: "contain", flexShrink: 0 }} />
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 25, lineHeight: 1.45, color: V10_COLORS.line }}>
                          Once inside, charge must stay locked behind that exact wall without draining overnight.
                        </div>
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_locked_room_sim",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 24-01B"
                    eyebrow="LOCKED VAULT PUZZLE"
                    headline="ONE BARRIER · TWO OPPOSITE JOBS"
                    tone="lit-drafting"
                  >
                    <QuantumTunnelTrapSim mode="zero_volt_vault" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_quantum_preview_sim",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 24-01C"
                    eyebrow="NEXT · CHAPTER 02"
                    headline="BENDING CLASSICAL RULES ON PURPOSE"
                    tone="deep-lab"
                  >
                    <QuantumTunnelTrapSim mode="band_bend" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_wafer_versus_bridge",
                startFrame: g4[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="CLASSICAL CIRCUIT VS QUANTUM WAVE"
                    headline="THE LOOPHOLE INSIDE YOUR POCKET"
                    drawingNumber="CMP 24-01C"
                    tone="lit-drafting"
                    cutoutSrc="media/ep24/cutout_02_silicon_wafer.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "CLASSICAL PHYSICS",
                      title: "PERMANENT INSULATOR",
                      statBadge: "BLOCKED",
                      accent: "crimson",
                      debunked: true,
                      body: "Treats electrons as solid marbles bouncing off a 3.1 eV glass wall.",
                    }}
                    rightCard={{
                      eyebrow: "QUANTUM MECHANICS",
                      title: "WAVE TUNNELING",
                      statBadge: "20 V FIELD",
                      accent: "brass",
                      body: "Tilts the barrier thin enough for electron waves to slip right through.",
                    }}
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
