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
  BrollMarkerHighlight,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  V10_COLORS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildWeightedGrid, getEp26Chapter } from "./ep26Data";
import { CrystalLatticeMismatchSim } from "./Ep26Sims";

const TRANS = 16;

export const Ep26Chapter02: React.FC = () => {
  const ch = getEp26Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beats: [20.9, 24.6, 15.6, 20.47, 10.6] -> 4+4+3+4+2 = 17 shots (all <= 6.2s < 6.8s, 6 first-use B-roll: 06, 07, 08, 10, 11, 12!)
  const g0 = buildWeightedGrid(seqDur[0], [5.2, 5.4, 5.0, 5.2]);
  const g1 = buildWeightedGrid(seqDur[1], [6.0, 6.2, 6.0, 6.0]);
  const g2 = buildWeightedGrid(seqDur[2], [5.2, 5.4, 5.0]);
  const g3 = buildWeightedGrid(seqDur[3], [5.0, 5.2, 5.2, 5.0]);
  const g4 = buildWeightedGrid(seqDur[4], [5.2, 5.4]);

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
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 36, volume: 0.12 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Why You Can't Melt GaN Like Silicon */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_silicon_chip_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_07.mp4"
                    imageSrc="media/ep26/broll_07_poster.jpg"
                    fieldStamp="SILICON WAFERS · PULLED FROM MOLTEN VATS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CZOCHRALSKI METHOD"
                      value="1,414°C"
                      sublabel="SILICON MELTS CLEANLY AT 1 atm"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_melt_vs_decompose_versus",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="THERMODYNAMIC DECOMPOSITION WALL"
                    headline="SILICON MELTS — GaN TEARS INTO GAS"
                    drawingNumber="BPE-26-10"
                    tone="cyanotype"
                    cutoutSrc="media/ep26/cutout_01_gan_wafer.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "SILICON INGOT",
                      title: "TIDY MOLTEN POOL",
                      statBadge: "1 atm VAT",
                      accent: "brass",
                      body: "Dip a seed crystal and pull giant defect-free boules out of liquid silicon like candle wax.",
                    }}
                    rightCard={{
                      eyebrow: "GALLIUM NITRIDE",
                      title: "DECOMPOSES > 1,000°C",
                      statBadge: "Ga + N2 GAS",
                      accent: "crimson",
                      debunked: true,
                      body: "At room pressure, hot GaN breaks straight into silvery gallium droplets and escaping nitrogen.",
                    }}
                  />
                ),
              },
              {
                id: "ch02_chemistry_lab_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_08.mp4"
                    imageSrc="media/ep26/broll_08_poster.jpg"
                    fieldStamp="VAPOR PHASE SYNTHESIS · NO LIQUID INGOT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DECOMPOSITION LIMIT"
                      value="> 1,000°C"
                      sublabel="NITROGEN BOILS OUT BEFORE MELTING"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_decomp_splitflap",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="AMBIENT PRESSURE LIMIT"
                    headline="NO MOLTEN POOL FOR GALLIUM NITRIDE"
                    drawingNumber="BPE-26-10B"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 44, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap fromValue="SOLID GaN" toValue="Ga + N2" label="ABOVE 1,000°C AT 1 atm" accent="crimson" flipFrame={6} flipDuration={18} width={460} />
                      <Img src={staticFile("media/ep26/cutout_01_gan_wafer.png")} style={{ width: 340, height: 248, objectFit: "contain" }} />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Anvil Pressure Impossible -> Vapor Growth on Foreign Sapphire */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_pressure_compare",
                startFrame: g1[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="BULK MELT IMPOSSIBILITY"
                    headline="MELTING GaN TAKES DIAMOND-ANVIL PRESSURE"
                    drawingNumber="BPE-26-11"
                    tone="lit-drafting"
                  >
                    <BlueprintSpecCard
                      eyebrow="HIGH-PRESSURE MELT"
                      title="> 40,000 atm ANVIL"
                      statBadge="NO MASS SCALE"
                      accent="crimson"
                      debunked
                      revealStartFrame={2}
                      width={460}
                    >
                      Holding nitrogen inside molten GaN takes crushing pressure impossible for cheap light-bulb fabs.
                    </BlueprintSpecCard>
                    <Img src={staticFile("media/ep26/cutout_01_gan_wafer.png")} style={{ width: 250, height: 185, objectFit: "contain", alignSelf: "center" }} />
                    <BlueprintSpecCard
                      eyebrow="THE VAPOR WORKAROUND"
                      title="GROW ON SAPPHIRE"
                      statBadge="Al2O3 SUBSTRATE"
                      accent="brass"
                      revealStartFrame={8}
                      width={460}
                    >
                      Engineers grew ultra-thin GaN films from hot chemical vapor atop clear synthetic sapphire disks.
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch02_sapphire_slide_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_06.mp4"
                    imageSrc="media/ep26/broll_06_poster.jpg"
                    fieldStamp="SYNTHETIC SAPPHIRE WAFER · Al2O3 BASE"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep26/cutout_01_gan_wafer.png"
                      position="bottom-right"
                      label="FOREIGN SUBSTRATE"
                      sublabel="CHEAP & HEAT-PROOF, BUT MISALIGNED"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_hardware_substrate_broll",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_11.mp4"
                    imageSrc="media/ep26/broll_11_poster.jpg"
                    fieldStamp="FOREIGN CRYSTAL TEMPLATE · ATOMIC ALIGNMENT"
                    loopVideo={false}
                  >
                    <BrollMarkerHighlight
                      kind="circle"
                      x={790}
                      y={370}
                      width={340}
                      height={240}
                      label="16% ATOMIC SPACING ERROR"
                      color="#D91E36"
                      startFrame={8}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_vapor_shortcut_bars",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BULK GROWTH PRESSURE COMPARISON"
                    headline="WHY FACTORIES CHOSE VAPOR ON SAPPHIRE"
                    drawingNumber="BPE-26-11B"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="CRYSTAL SYNTHESIS PRESSURE (LOG10 atm)"
                      subtitle="MOCVD VAPOR RUNS AT 1 atm VS EXTREME ANVIL MELTS"
                      maxValue={5.2}
                      rows={[
                        { label: "SILICON MELT (CZOCHRALSKI)", value: 0.2, displayValue: "1 atm · EASY", tone: "cyan" },
                        { label: "MOCVD VAPOR ON SAPPHIRE", value: 0.2, displayValue: "1 atm · SCALABLE", tone: "brass" },
                        { label: "LIQUID GaN ANVIL MELT", value: 4.6, displayValue: "> 40,000 atm · IMPOSSIBLE", tone: "crimson" },
                      ]}
                      startFrame={4}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: The 16% Atomic Mismatch — Lego Stud Analogy & CrystalLatticeMismatchSim */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_mismatch_bar_chart",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CRYSTAL LATTICE SPACING COMPARISON"
                    headline="SAPPHIRE STUDS SIT 16% TOO FAR APART"
                    drawingNumber="BPE-26-12"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="LATTICE MISMATCH AGAINST SUBSTRATE (%)"
                      subtitle="HIGHER ATOMIC OFFSET MULTIPLIES CRYSTAL SHEAR STRESS"
                      maxValue={20}
                      rows={[
                        { label: "ZnSe ON GaAs (RIVAL)", value: 0.27, displayValue: "0.27% · NEAR PERFECT", tone: "cyan" },
                        { label: "GaN ON SiC (COSTLY)", value: 3.5, displayValue: "3.5% · EXPENSIVE", tone: "brass" },
                        { label: "GaN ON SAPPHIRE Al2O3", value: 16.0, displayValue: "16.0% · SHEAR WALL", tone: "crimson" },
                      ]}
                      startFrame={4}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_mismatch_shatter_sim",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ATOMIC SHEAR SIMULATION · DIRECT 1,050°C GROWTH"
                    headline="BY ROW TEN, SHEAR TEARS THE FILM OPEN"
                    drawingNumber="BPE-26-13"
                    tone="deep-lab"
                  >
                    <CrystalLatticeMismatchSim mode="mismatch_shatter" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_splitflap_cracks",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THREADING DISLOCATION DENSITY"
                    headline="10 BILLION VERTICAL CRACKS PER cm²"
                    drawingNumber="BPE-26-14"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 44, width: "100%", justifyContent: "center" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <BlueprintSplitFlap fromValue="0%" toValue="16%" label="SAPPHIRE LATTICE MISMATCH" accent="crimson" flipFrame={6} flipDuration={18} width={480} />
                        <BlueprintSplitFlap fromValue="10³" toValue="10¹⁰ cm⁻²" label="VERTICAL CRACK DENSITY" accent="crimson" flipFrame={14} flipDuration={18} width={480} />
                      </div>
                      <Img
                        src={staticFile("media/ep26/cutout_01_gan_wafer.png")}
                        style={{ width: 380, height: 276, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Microscope View — Frosty Gray Rubble Where Electrons Die as Heat */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_microscope_lab_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_10.mp4"
                    imageSrc="media/ep26/broll_10_poster.jpg"
                    fieldStamp="OPTICAL MICROSCOPY · POLYCRYSTALLINE INSPECTION"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="DIRECT GROWTH RESULT"
                      value="GRAY RUBBLE"
                      sublabel="FROSTY PITTED SURFACE · ZERO LIGHT"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_rubble_vs_mirror",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="NON-RADIATIVE RECOMBINATION TRAP"
                    headline="CRACKS STEAL ELECTRONS BEFORE PHOTONS FIRE"
                    drawingNumber="BPE-26-15"
                    tone="lit-drafting"
                  >
                    <BlueprintSpecCard
                      eyebrow="DEFECT HIGHWAY"
                      title="PITTED POLYCRYSTAL"
                      statBadge="10¹⁰ cm⁻²"
                      accent="crimson"
                      debunked
                      revealStartFrame={2}
                      width={460}
                    >
                      Every vertical dislocation acts like an electrical short-circuit that turns current into pure heat.
                    </BlueprintSpecCard>
                    <Img src={staticFile("media/ep26/cutout_01_gan_wafer.png")} style={{ width: 250, height: 185, objectFit: "contain", alignSelf: "center" }} />
                    <BlueprintSpecCard
                      eyebrow="REQUIRED FOR DIODES"
                      title="SINGLE-CRYSTAL MIRROR"
                      statBadge="FLAT EPITAXY"
                      accent="brass"
                      revealStartFrame={8}
                      width={460}
                    >
                      Electrons need unbroken atomic corridors so drops across the 2.75 eV cliff fire photons.
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch02_mismatch_detail_sim",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DIRECT SAPPHIRE NUCLEATION FAILURE"
                    headline="HOT VAPOR SHREDS WITHOUT A BUFFER"
                    drawingNumber="BPE-26-16"
                    tone="cyanotype"
                  >
                    <CrystalLatticeMismatchSim mode="mismatch_shatter" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_pcb_ic_broll",
                startFrame: g3[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep26/broll_12.mp4"
                    imageSrc="media/ep26/broll_12_poster.jpg"
                    fieldStamp="1991 RIVAL RACE · ZnSe ON GaAs WAFERS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="RIVAL BET · ZnSe"
                      value="0.27% GAP"
                      sublabel="NEAT MATCH, FATALLY FRAGILE BONDS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={5}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: The ZnSe Rival Trap — Easy Lattice Match That Died in Hours */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_znse_vs_gan_versus",
                startFrame: g4[0],
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="BOND STRENGTH SHOWDOWN"
                    headline="ZnSe DIED IN HOURS — GaN ENDURED"
                    drawingNumber="BPE-26-17"
                    tone="lit-drafting"
                    cutoutSrc="media/ep26/cutout_02_blue_led_die.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "ZINC SELENIDE (ZnSe)",
                      title: "SOFT IONIC BONDS",
                      statBadge: "BURNED OUT FAST",
                      accent: "crimson",
                      debunked: true,
                      body: "Matched GaAs easily, yet weak bonds bred dark defect veins that killed blue diodes in hours.",
                    }}
                    rightCard={{
                      eyebrow: "GALLIUM NITRIDE (GaN)",
                      title: "ARMORED COVALENT BONDS",
                      statBadge: "50,000+ HR LIFE",
                      accent: "brass",
                      body: "Brutal to grow at 1,050°C, yet once tamed its crystal resists heat and runs for decades.",
                    }}
                  />
                ),
              },
              {
                id: "ch02_bridge_to_buffer",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="NEXT · SOLVING THE 16% SHEAR WALL"
                    headline="HOW TWO JAPANESE LABS CUSHIONED SAPPHIRE"
                    drawingNumber="BPE-26-18"
                    tone="cyanotype"
                  >
                    <BlueprintSpecCard
                      eyebrow="NAGOYA UNIVERSITY · 1986"
                      title="500°C AlN BUFFER"
                      statBadge="AKASAKI & AMANO"
                      accent="brass"
                      revealStartFrame={2}
                      width={460}
                    >
                      A chilly 20 nm aluminum nitride film landed soft before ramping to 1,050°C.
                    </BlueprintSpecCard>
                    <Img src={staticFile("media/ep26/cutout_01_gan_wafer.png")} style={{ width: 250, height: 185, objectFit: "contain", alignSelf: "center" }} />
                    <BlueprintSpecCard
                      eyebrow="NICHIA TOKUSHIMA · 1991"
                      title="TWO-FLOW REACTOR"
                      statBadge="SHUJI NAKAMURA"
                      accent="brass"
                      revealStartFrame={8}
                      width={460}
                    >
                      A handmade dual-jet quartz oven pinned vapors flat onto a 510°C GaN cushion.
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
