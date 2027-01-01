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
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { BlueprintMarkerAnnotate, BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp39Chapter } from "./ep39Data";
import { ChernobylArchCutawayCad3D, ChernobylPtfeSkidCad3D } from "./Ep39Cad3D";
import { ChernobylTeflonSkidSim } from "./Ep39Sims";

const TRANS = 16;

export const Ep39Chapter01: React.FC = () => {
  const ch = getEp39Chapter("ch01");
  // 4 native beats -> split beat 1 (23.2s) cleanly via Math.round(dur * 0.5) for 4 transitions + stills alignment
  const b1HalfA = Math.round(ch.beats[1].durationFrames * 0.5);
  const splitBeats = [
    ch.beats[0],
    { ...ch.beats[1], id: `${ch.beats[1].id}_a`, durationFrames: b1HalfA },
    { ...ch.beats[1], id: `${ch.beats[1].id}_b`, startFrame: ch.beats[1].startFrame + b1HalfA, durationFrames: ch.beats[1].durationFrames - b1HalfA },
    ch.beats[2],
    ch.beats[3],
  ];
  const seqDur = computeTransitionDurations(splitBeats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 sequences -> 4 transitions (5+3+3+3+3 = 17 shots; 8 rapid cuts inside 0-29.5s!)
  // Every B-roll shot <= 4.3s (< 5.00s broll_05 min clip len; 8/17 live B-roll)
  const g0 = buildShotGrid(seqDur[0], 5);
  const g1a = buildShotGrid(seqDur[1], 3);
  const g1b = buildShotGrid(seqDur[2], 3);
  const g2 = buildShotGrid(seqDur[3], 3);
  const g3 = buildShotGrid(seqDur[4], 3);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1a[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g2[0], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (17.8s): 5 rapid cuts (~3.55s each) — LiveFootageKineticSlam rotated archetype! */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b01_kinetic_slam_open",
                startFrame: g0[0],
                render: () => (
                  <LiveFootageKineticSlam
                    videoSrc="media/ep39/broll_09.mp4"
                    imageSrc="media/ep39/broll_09_poster.jpg"
                    lightingMode="daylight"
                    eyebrow="CHERNOBYL EXCLUSION ZONE · NOVEMBER 2016"
                    lines={["36,000 TONS", "ON TEFLON"]}
                    subline="LARGEST MOVABLE LAND STRUCTURE EVER BUILT · 327 m SLIDE"
                  />
                ),
              },
              {
                id: "ch01_b01_site_plate",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep39/plate_01_nsc_sliding.jpg"
                    fieldStamp="PRYPIAT, UKRAINE · NEW SAFE CONFINEMENT POISED ON CONCRETE SKID RAILS"
                  >
                    <BrollKineticStatPill
                      eyebrow="RECORD HEAVY MOVE"
                      value="327 METERS"
                      sublabel="GLIDED INTACT OVER REACTOR 4 WITHOUT WHEELS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_arch_span_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_10.mp4"
                    imageSrc="media/ep39/broll_10_poster.jpg"
                    fieldStamp="TUBULAR STEEL ARCH · 108 m TALL · 257 m CLEAR SPAN"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep39/cutout_nsc_arch.png"
                      label="32 STORIES TALL"
                      sublabel="SWALLOWS STATUE OF LIBERTY"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_arch_cutaway_25d",
                startFrame: g0[3],
                render: () => <ChernobylArchCutawayCad3D focus="arch" />,
              },
              {
                id: "ch01_b01_control_room_broll",
                startFrame: g0[4],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_02.mp4"
                    imageSrc="media/ep39/broll_02_poster.jpg"
                    fieldStamp="CHERNOBYL UNIT 4 · LETHAL GAMMA RADIATION ZONE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="STILL INSIDE UNIT 4"
                      value="200 t CORIUM"
                      sublabel="MELTED FUEL + 30 TONS OF RADIOACTIVE DUST"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02A (11.6s): 3 shots (~3.87s each) -> 8+ cuts inside 0-30s! */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b02a_steel_truss_broll",
                startFrame: g1a[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_06.mp4"
                    imageSrc="media/ep39/broll_06_poster.jpg"
                    fieldStamp="ZERO WHEELS · ZERO RAILCARS · ZERO OVERHEAD CRANES"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="TOTAL MOVED MASS"
                      value="36,000 TONS"
                      sublabel="HEAVIER THAN A FLEET OF NAVAL DESTROYERS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b02a_mass_scale_chart",
                startFrame: g1a[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="MONUMENTAL MASS COMPARISON"
                    headline="HEAVIER THAN THREE EIFFEL TOWERS"
                    drawingNumber="BPE-39-01"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <BlueprintBarChart
                        title="STRUCTURAL STEEL MASS (METRIC TONS)"
                        subtitle="CHERNOBYL NSC vs WORLD LANDMARK STRUCTURES"
                        maxValue={40000}
                        width={880}
                        height={460}
                        rows={[
                          { label: "STATUE OF LIBERTY (STEEL + COPPER)", value: 204, displayValue: "204 t", tone: "cyan" },
                          { label: "EIFFEL TOWER (WROUGHT IRON)", value: 10100, displayValue: "10,100 t", tone: "brass" },
                          { label: "NSC ARCH FRAME ONLY", value: 25000, displayValue: "25,000 t", tone: "cyan" },
                          { label: "CHERNOBYL NSC FULLY EQUIPPED", value: 36000, displayValue: "36,000 t", tone: "crimson" },
                        ]}
                      />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, width: 440 }}>
                        <Img
                          src={staticFile("media/ep39/cutout_nsc_arch.png")}
                          style={{ width: 420, height: 300, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                        />
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 18, fontWeight: 700, color: V10_COLORS.brass, textAlign: "center" }}>
                          108 m HIGH · 257 m WIDE · 162 m LONG
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b02a_engineers_broll",
                startFrame: g1a[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_16.mp4"
                    imageSrc="media/ep39/broll_16_poster.jpg"
                    fieldStamp="NOVARKA CONSORTIUM · 45 INTERNATIONAL DONOR NATIONS"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep39/cutout_nsc_arch.png"
                      label="NOV 14–29, 2016"
                      sublabel="327 m HISTORIC LAND SLIDE"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02B (11.6s): 3 shots (~3.87s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b02b_flap_distance",
                startFrame: g1b[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NOVEMBER 2016 LAUNCH TELEMETRY"
                    headline="SLID 327 METERS ACROSS REINFORCED RAILS"
                    drawingNumber="BPE-39-02"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <BlueprintSplitFlap
                        label="TOTAL SLIDE DISTANCE"
                        fromValue="000 m"
                        toValue="327 m"
                        flipFrame={4}
                        accent="brass"
                        width={460}
                        fontSize={72}
                      />
                      <BlueprintSpecCard
                        eyebrow="WORLD RECORD"
                        title="HEAVIEST MOVED LAND STRUCTURE"
                        statBadge="36,000 t"
                        accent="brass"
                        width={620}
                        revealStartFrame={6}
                      >
                        Assembled off-site in clean terrain west of Unit 4, then pushed intact on PTFE Teflon bearings.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b02b_ptfe_skid_preview",
                startFrame: g1b[1],
                render: () => <ChernobylPtfeSkidCad3D />,
              },
              {
                id: "ch01_b02b_dosimeter_broll",
                startFrame: g1b[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_05.mp4"
                    imageSrc="media/ep39/broll_05_poster.jpg"
                    fieldStamp="EXCLUSION ZONE DOSIMETRY · GAMMA EXPOSURE LIMIT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="WHY NOT BUILD ON TOP?"
                      value="LETHAL DOSE"
                      sublabel="MINUTES NEAR THE OLD ROOF SHUT DOWN CREW SHIFTS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (12.8s): Radiation Barrier — 3 shots (~4.27s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b03_build_versus",
                startFrame: g2[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="THE RADIATION CONSTRUCTION PARADOX"
                    headline="WHY ENGINEERS REFUSED TO BUILD OVER UNIT 4"
                    drawingNumber="BPE-39-03"
                    tone="obsidian-lab"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep39/cutout_nsc_arch.png"
                    leftCard={{
                      eyebrow: "BUILD DIRECTLY ON TOP",
                      title: "GAMMA RADIATION SHUTDOWN",
                      statBadge: "LETHAL",
                      accent: "crimson",
                      debunked: true,
                      body: "200 t of corium and 30 t of contaminated dust cap worker shifts to minutes directly over the 1986 roof.",
                    }}
                    rightCard={{
                      eyebrow: "OFF-SITE ASSEMBLY",
                      title: "BUILD 327 m WEST & SLIDE",
                      statBadge: "SAFE ZONE",
                      accent: "brass",
                      body: "Clear topsoil 327 m away, pour a clean concrete shielding slab, then glide the finished arch straight home.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_b03_panels_broll",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_01.mp4"
                    imageSrc="media/ep39/broll_01_poster.jpg"
                    fieldStamp="CHERNOBYL REACTOR COMPLEX · SEALED RADIOACTIVE INVENTORY"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CONFINED HAZARD"
                      value="30 t HOT DUST"
                      sublabel="PLUS 200 TONS OF SOLIDIFIED CORIUM LAVA"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b03_corium_card",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE CENTURY-LONG MISSION"
                    headline="SEAL CHERNOBYL FOR 100 YEARS FROM AFAR"
                    drawingNumber="BPE-39-04"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44, width: "100%" }}>
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard
                          eyebrow="NAIVE CONCRETE POUR"
                          title="IMPOSSIBLE OVERHEAD WORK"
                          statBadge="BLOCKED"
                          accent="crimson"
                          width={580}
                          revealStartFrame={2}
                        >
                          Unbolted 1986 walls could not hold new concrete weight, and high gamma dose barred overhead welders.
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="x-slash" placement="corner-badge" width={92} height={74} startFrame={8} />
                        </div>
                      </div>
                      <BlueprintSplitFlap
                        label="CONTAINMENT TARGET"
                        fromValue="030 YR"
                        toValue="100 YR"
                        flipFrame={4}
                        accent="brass"
                        width={460}
                        fontSize={68}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (16.0s): Stakes Bridge — 3 shots (~5.34s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b04_friction_preview",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE HIDDEN RAIL TRAP"
                    headline="36,000 TONS vs BARE STEEL FRICTION"
                    drawingNumber="BPE-39-05"
                    tone="obsidian-lab"
                  >
                    <ChernobylTeflonSkidSim mode="friction" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b04_guide_rails_broll",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_12.mp4"
                    imageSrc="media/ep39/broll_12_poster.jpg"
                    fieldStamp="CONCRETE FOUNDATION BEAMS · 327 m SLIDING CORRIDOR"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep39/cutout_nsc_arch.png"
                      label="25,200 t DRAG"
                      sublabel="WOULD RIP CONCRETE RAILS APART"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b04_skid_teaser",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THREE FOOTBALL FIELDS TO GO"
                    headline="SOLVING THE FRICTION NIGHTMARE ON RAILS"
                    drawingNumber="BPE-39-06"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep39/cutout_ptfe_skid.png")}
                        style={{ width: 520, height: 370, objectFit: "contain", filter: "drop-shadow(0 22px 34px rgba(0,0,0,0.62))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="NEXT CHAPTER"
                        title="WHY THE 1986 TOMB WAS FAILING"
                        statBadge="20–30 YRS"
                        accent="brass"
                        width={600}
                        revealStartFrame={4}
                      >
                        Before sliding 36,000 tons, engineers faced a ticking structural clock inside the original 1986 shelter.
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
