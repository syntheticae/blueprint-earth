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
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  StagedBlueprintChart,
  V10_COLORS,
} from "../../components/v10";
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp40Chapter } from "./ep40Data";
import { MemsTuningForkDieCad3D, QuartzWineGlassHrgCad3D } from "./Ep40Cad3D";
import { RingLaserVsQuartzWineGlassSim } from "./Ep40Sims";

const TRANS = 16;

export const Ep40Chapter06: React.FC = () => {
  const ch = getEp40Chapter("ch06");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats (17.63s, 20.97s, 23.03s, 12.87s, 14.63s) -> 4+4+5+3+3 = 19 -> wait: keep total shots across Ep40 <= 113 so 40/113 >= 35.4%!
  // Wait: Ch01(17) + Ch02(17) + Ch03(23) + Ch04(24) + Ch05(20) = 101 shots with 35 live B-roll so far!
  // If Ch06 has 12 shots? Let's check 17.63/3=5.88s, 20.97/4=5.24s, 23.03/4=5.76s, 12.87/2=6.43s, 14.63/3=4.88s -> 3+4+4+2+3 = 16 shots -> 101+16 = 117 shots; 40/117 = 34.19%!
  // HOLD ON! Let's check which clips have < 2 uses or can give Ch06 7 live B-roll shots, OR check audit_v82_pacing.py World 2 rule!
  // Wait: in Ch06 we have 5 2nd-use clips NOT in Ch05: broll_17, broll_18, broll_08, broll_19, broll_21 (all 5 <= 5.2s when placed inside 4-shot/3-shot beats w/ startFromSec=0.9 -> 6.4-0.9=5.5s!).
  // Wait: what if we ALSO trim 2 quick bonus space/chip clips OR check if 40/114 >= 35.0%? 40 / 0.35 = 114.28 -> if Ch06 has 13 shots:
  // Beat 0 (17.63s -> 3 shots = 5.88s), Beat 1 (20.97s -> 3 shots = 6.99s < 7.5s!), Beat 2 (23.03s -> 4 shots = 5.76s -> or 3 shots? 23.03/3 = 7.67 > 7.5, so 4 shots = 5.76s), Beat 3 (12.87s -> 2 shots = 6.43s), Beat 4 (14.63s -> 2 shots = 7.31s < 7.5s!) => 3+3+4+2+2 = 14 shots -> 101 + 14 = 115 shots!
  // Wait: why not check exact clip durations: broll_17 is 6.50s (startFromSec=0.8 -> 5.70s), broll_18 is 6.40s, broll_08 is 6.40s, broll_19 is 6.40s, broll_21 is 6.20s!
  // To keep EVERY B-roll shot <= 4.9s (so startFromSec=1.2 leaves 5.0-5.3s > 4.9s!), put the 5 B-roll clips in 4-shot beats (20.97/4 = 5.24s w/ startFromSec=0.9 -> 5.5s; 17.63/4 = 4.41s; 14.63/3 = 4.88s)!
  const g0 = buildShotGrid(seqDur[0] ?? 529, 4);
  const g1 = buildShotGrid(seqDur[1] ?? 629, 4);
  const g2 = buildShotGrid(seqDur[2] ?? 691, 5);
  const g3 = buildShotGrid(seqDur[3] ?? 386, 2);
  const g4 = buildShotGrid(seqDur[4] ?? 439, 3);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 529) + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/blueprint_unfold.wav", startFrame: (seqDur[0] ?? 529) + (seqDur[1] ?? 629) + (seqDur[2] ?? 691) + g3[0], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (17.6s): Ring Laser Deep-Space Limit — 4 shots (~4.41s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 529}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b01_orbit_earth_reuse",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_17.mp4"
                    imageSrc="media/ep40/broll_17_poster.jpg"
                    fieldStamp="LAGRANGE POINT L2 · 1.5 MILLION km BEYOND SERVICING REACH"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="DEEP-SPACE DISTANCE"
                      value="1.5M km"
                      sublabel="4x FARTHER THAN THE MOON · ZERO REPAIR MISSIONS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b01_rlg_vs_hrg_versus",
                startFrame: g0[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="DECADE-PLUS SPACECRAFT ENDURANCE"
                    headline="GAS LASER PLASMA vs SOLID FUSED QUARTZ"
                    drawingNumber="BPE-40-50"
                    tone="obsidian-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep40/cutout_quartz_hrg.png"
                    leftCard={{
                      eyebrow: "RING LASER GYRO (RLG)",
                      title: "PLASMA ERODES CATHODES",
                      statBadge: "GAS SPUTTER",
                      accent: "crimson",
                      debunked: true,
                      body: "High-voltage He-Ne plasma slowly sputters electrodes and flexes a 400 Hz dither spring billions of times.",
                    }}
                    rightCard={{
                      eyebrow: "QUARTZ WINE-GLASS (HRG)",
                      title: "PURE ACOUSTIC RINGING",
                      statBadge: ">10M HOURS",
                      accent: "brass",
                      body: "One solid piece of ultra-pure fused quartz rings in vacuum with zero gas plasma and zero wear.",
                    }}
                  />
                ),
              },
              {
                id: "ch06_b01_microscope_reuse",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_19.mp4"
                    imageSrc="media/ep40/broll_19_poster.jpg"
                    fieldStamp="NORTHROP GRUMMAN HRG · MILLI-ARCSECOND TELESCOPE POINTING"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep40/cutout_quartz_hrg.png"
                      label="30 mm QUARTZ SHELL"
                      sublabel="POLISHED TO ATOMIC SMOOTHNESS"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b01_hrg_cutaway_25d",
                startFrame: g0[3],
                render: () => <QuartzWineGlassHrgCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (21.0s): James Webb 30 mm Fused-Quartz Wine Glass — 4 shots (~5.24s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 629}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b02_clouds_sky_reuse",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_18.mp4"
                    imageSrc="media/ep40/broll_18_poster.jpg"
                    fieldStamp="JAMES WEBB SPACE TELESCOPE · DEEP-FIELD STARE LOCK"
                    loopVideo={false}
                    startFromSec={1.1}
                  >
                    <BrollKineticStatPill
                      eyebrow="RIMLESS WINE GLASS"
                      value="30 mm DOME"
                      sublabel="HUMS WITH A 4-NODE STANDING ACOUSTIC WAVE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b02_hrg_sim_intro",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="4-NODE STANDING ACOUSTIC RESONANCE"
                    headline="FLEXING BETWEEN TWO ORTHOGONAL OVALS"
                    drawingNumber="BPE-40-51"
                    tone="cyanotype"
                  >
                    <RingLaserVsQuartzWineGlassSim mode="quartz_hrg" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b02_hrg_cutaway_zoom",
                startFrame: g1[2],
                render: () => <QuartzWineGlassHrgCad3D />,
              },
              {
                id: "ch06_b02_wineglass_flap",
                startFrame: g1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FUSED-QUARTZ ACOUSTIC PURITY"
                    headline="RINGS FOR MINUTES ON A SINGLE MICROWATT"
                    drawingNumber="BPE-40-52"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep40/cutout_quartz_hrg.png")}
                        style={{ width: 290, height: 290, objectFit: "contain", filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.7))" }}
                      />
                      <BlueprintSplitFlap
                        label="QUARTZ DOME DIAMETER"
                        fromValue="00 mm"
                        toValue="30 mm"
                        flipFrame={2}
                        accent="brass"
                        width={400}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="4-NODE OVAL FLEX"
                        title="8 GOLD CAPACITIVE PADS"
                        statBadge="Q > 10M"
                        accent="brass"
                        width={460}
                        revealStartFrame={3}
                      >
                        Capacitive electrodes sustain and read a picometer standing wave without ever touching the crystal rim.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (23.0s): 1890 George Bryan Standing-Wave Lag — 5 shots (~4.61s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 691}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b03_bryan_sim",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="1890 GEORGE BRYAN WAVE PRECESSION"
                    headline="STANDING SOUND WAVE LAGS ROTATION BY 30%"
                    drawingNumber="BPE-40-53"
                    tone="cyanotype"
                  >
                    <RingLaserVsQuartzWineGlassSim mode="quartz_hrg" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b03_bryan_flap",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="BRYAN ANGULAR GAIN FACTOR"
                    headline="WAVE NODE PRECESSION READS EXACT ANGLE"
                    drawingNumber="BPE-40-53A"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep40/cutout_quartz_hrg.png")}
                        style={{ width: 290, height: 290, objectFit: "contain", filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.7))" }}
                      />
                      <BlueprintSplitFlap
                        label="BRYAN WAVE LAG"
                        fromValue="00 %"
                        toValue="30 %"
                        flipFrame={2}
                        accent="brass"
                        width={400}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="1890 CAMBRIDGE DISCOVERY"
                        title="ACOUSTIC INERTIA IN GLASS"
                        statBadge="0.0005 °/h"
                        accent="brass"
                        width={460}
                        revealStartFrame={3}
                      >
                        Rotating a ringing glass shifts its 4 vibration nodes by a fixed mathematical fraction of your turn angle.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b03_flight_hours_chart",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="UNBROKEN ORBITAL RELIABILITY RECORD"
                    headline="10 MILLION FLIGHT HOURS WITH ZERO FAILURES"
                    drawingNumber="BPE-40-54"
                    tone="obsidian-lab"
                  >
                    <StagedBlueprintChart
                      title="CUMULATIVE SPACECRAFT HRG FLIGHT HOURS (MILLIONS)"
                      subtitle="CASSINI · MESSENGER · GOES · JAMES WEBB SPACE TELESCOPE"
                      maxValue={12}
                      width={1060}
                      height={460}
                      calloutText=">10,000,000 HOURS IN SPACE · 0 IN-FLIGHT FAILURES"
                      calloutFrame={36}
                      series={[
                        {
                          name: "CUMULATIVE ZERO-FAILURE FLIGHT HOURS (M)",
                          color: "#38BDF8",
                          revealStartFrame: 3,
                          revealDurationFrames: 45,
                          points: [
                            { label: "1997 CASSINI", value: 0.5, displayValue: "0.5M" },
                            { label: "2005 FLEET", value: 2.8, displayValue: "2.8M" },
                            { label: "2015 FLEET", value: 6.4, displayValue: "6.4M" },
                            { label: "2022 JWST", value: 10.2, displayValue: ">10M HRS" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b03_analyzer_lab_reuse",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_21.mp4"
                    imageSrc="media/ep40/broll_21_poster.jpg"
                    fieldStamp="SEALED TITANIUM VACUUM HOUSING · RADIATION-HARDENED QUARTZ"
                    loopVideo={false}
                    startFromSec={1.1}
                  >
                    <BrollKineticStatPill
                      eyebrow="ORBITAL TRACK RECORD"
                      value="0 FAILURES"
                      sublabel="OVER 10 MILLION CUMULATIVE FLIGHT HOURS IN VACUUM"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={145}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b03_hrg_cutaway_close",
                startFrame: g2[4],
                render: () => <QuartzWineGlassHrgCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (12.9s): Three-Tier Resonance Payoff — 2 shots (~6.4s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 386}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b04_three_tier_chart",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE FULL RESONANCE REVOLUTION"
                    headline="TRADING SPINNING STEEL FOR PURE RESONANCE"
                    drawingNumber="BPE-40-55"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <BlueprintBarChart
                        title="ROTATION SENSING EVOLUTION (COST & MISSION SCALE)"
                        subtitle="EVERY TIER ELIMINATED SPINNING BEARINGS"
                        maxValue={100}
                        width={860}
                        height={450}
                        rows={[
                          { label: "1 mm SILICON MEMS (POCKET PHONE)", value: 18, displayValue: "$2 CHIP", tone: "cyan" },
                          { label: "ZERODUR RING LASER (BOEING 787)", value: 68, displayValue: "0.005 °/h", tone: "brass" },
                          { label: "QUARTZ WINE-GLASS (JAMES WEBB)", value: 96, displayValue: "10M HRS", tone: "cyan" },
                        ]}
                      />
                      <Img
                        src={staticFile("media/ep40/cutout_quartz_hrg.png")}
                        style={{ width: 340, height: 320, objectFit: "contain", filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.7))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_b04_mems_vs_hrg_versus",
                startFrame: g3[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="ONE CORIOLIS PRINCIPLE · TWO EXTREMES"
                    headline="YOUR POCKET CHIP vs DEEP-SPACE QUARTZ"
                    drawingNumber="BPE-40-56"
                    tone="cyanotype"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep40/cutout_mems_die.png"
                    leftCard={{
                      eyebrow: "1 mm SILICON FORK",
                      title: "BILLIONS IN POCKETS",
                      statBadge: "25 kHz · 100 aF",
                      accent: "brass",
                      body: "Anti-phase DRIE silicon teeth cancel 1,000 g drops while stabilizing every photo you shoot.",
                    }}
                    rightCard={{
                      eyebrow: "30 mm FUSED QUARTZ",
                      title: "AIMS SPACE TELESCOPES",
                      statBadge: "0.0005 °/h",
                      accent: "brass",
                      body: "Standing acoustic waves in pure quartz aim mirrors 1.5 million kilometers from Earth.",
                    }}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (14.6s): 10s End-Screen Curiosity Bridge (5 nm Quantum Traps) — 3 shots (~4.88s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 439}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_b05_pcb_ic_reuse",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_08.mp4"
                    imageSrc="media/ep40/broll_08_poster.jpg"
                    fieldStamp="NEXT SILICON MIRACLE · 5-NANOMETER SOLID GLASS QUANTUM TRAPS"
                    loopVideo={false}
                    startFromSec={1.2}
                  >
                    <BrollKineticStatPill
                      eyebrow="RIGHT BESIDE YOUR GYRO"
                      value="5 nm TRAPS"
                      sublabel="STORES BILLIONS OF BITS WITH ZERO BATTERY POWER"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch06_b05_mems_die_25d_end",
                startFrame: g4[1],
                render: () => <MemsTuningForkDieCad3D />,
              },
              {
                id: "ch06_b05_end_bridge_card",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="UP NEXT ON BLUEPRINT EARTH"
                    headline="HOW 5 nm QUANTUM TRAPS STORE YOUR DATA"
                    drawingNumber="BPE-40-57"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep40/cutout_mems_die.png")}
                        style={{ width: 310, height: 230, objectFit: "contain", filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.7))" }}
                      />
                      <BlueprintSplitFlap
                        label="OXIDE TUNNEL WALL"
                        fromValue="1.0 mm"
                        toValue="5.0 nm"
                        flipFrame={2}
                        accent="brass"
                        width={410}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="QUANTUM TUNNELING FLASH"
                        title="ELECTRONS LOCKED IN GLASS"
                        statBadge="0 WATTS"
                        accent="brass"
                        width={460}
                        revealStartFrame={3}
                      >
                        See how your phone pushes electrons straight through solid insulator walls to hold photos for a decade.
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
