import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  ShortsParadoxHookV10,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { BlueprintCompareBeat, BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp40Short } from "./ep40Data";
import { MemsTuningForkDieCad3D, QuartzWineGlassHrgCad3D, RingLaserZerodurCad3D } from "./Ep40Cad3D";
import { RingLaserVsQuartzWineGlassSim } from "./Ep40Sims";

const TRANS = 10;

export const Ep40Short2Vertical: React.FC = () => {
  const short = getEp40Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats (4.47s, 9.0s, 4.37s, 8.7s, 8.57s) -> 2+4+2+3+3 = 14 shots (ALL 2.1s-2.9s <= 3.6s!)
  const g0 = buildShotGrid(seqDur[0] ?? 134, 2);
  const g1 = buildShotGrid(seqDur[1] ?? 270, 4);
  const g2 = buildShotGrid(seqDur[2] ?? 131, 2);
  const g3 = buildShotGrid(seqDur[3] ?? 261, 3);
  const g4 = buildShotGrid(seqDur[4] ?? 257, 3);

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
          { file: "audio/sfx/hud_tick.wav", startFrame: Math.max(0, (seqDur[0] ?? 134) - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, (seqDur[0] ?? 134) + (seqDur[1] ?? 270) + (seqDur[2] ?? 131) - TRANS * 3 + g3[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (4.5s): 2,500 km Atlantic Miss Hook — 2 shots (~2.2s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 134}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep40/broll_v02.mp4"
                    imageSrc="media/ep40/broll_v02_poster.jpg"
                    eyebrow="TRANSATLANTIC NAVIGATION"
                    headline={"2,500\u00A0km OFF\u00A0COURSE."}
                    forceLabel=""
                    targetX={420}
                    targetY={860}
                    counterFrom="10 °/h"
                    counterTo="0.005 °/h"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 760 820" style={{ width: "78%", height: "78%", marginRight: "auto", marginLeft: 44 }}>
                        <rect x={36} y={108} width={648} height={74} rx={10} fill="#D91E36" />
                        <text x={360} y={156} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={35} fontWeight={700} fill="#FFFFFF">
                          PHONE GYRO DRIFTS 10 °/h
                        </text>
                        <rect x={36} y={214} width={648} height={240} rx={12} fill="#0A1A32" stroke="#F5C84B" strokeWidth={4.5} />
                        <text x={360} y={295} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill="#F5C84B">
                          JETS SPIN PURE LIGHT
                        </text>
                        <text x={360} y={362} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={25} fontWeight={700} fill="#FFFFFF">
                          ZERODUR 632.8 nm LASER LOOP
                        </text>
                        <text x={360} y={418} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={24} fontWeight={700} fill="#7DD3FC">
                          400 Hz PIEZO DITHER SPRING
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_b1_rlg_cad_v",
                startFrame: g0[1],
                render: () => <RingLaserZerodurCad3D vertical />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (9.0s): Thermal 10 deg/h Drift — 4 shots (~2.25s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 270}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_phone_hand_v",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_v03.mp4"
                    imageSrc="media/ep40/broll_v03_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THERMAL SPRING SHIFT"
                      value="10 °/h"
                      sublabel="60° HEADING ERROR OVER 6 HOURS"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b2_drift_flap_v",
                startFrame: g1[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="6-HOUR ATLANTIC DEAD-RECKONING"
                    headline="MISSES LONDON BY 2,500 km"
                    drawingNumber="S2-01"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "83%", marginRight: "auto" }}>
                      <div
                        style={{
                          padding: "16px 26px",
                          borderRadius: 14,
                          background: "radial-gradient(circle, rgba(245,200,75,0.22) 0%, rgba(16,35,62,0.88) 72%)",
                          border: "2px solid rgba(245,200,75,0.65)",
                        }}
                      >
                        <Img
                          src={staticFile("media/ep40/cutout_mems_die.png")}
                          style={{ width: 510, height: 320, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.72))" }}
                        />
                      </div>
                      <BlueprintSplitFlap
                        label="6-HOUR DRIFT ERROR"
                        fromValue="0,000 km"
                        toValue="2,500 km"
                        flipFrame={2}
                        accent="crimson"
                        width={560}
                        fontSize={62}
                      />
                      <BlueprintSpecCard
                        eyebrow="NANOMETER THERMAL WARP"
                        title="10 °/h HEADING SNOWBALL"
                        statBadge="60° WIDE"
                        accent="crimson"
                        debunked
                        width={650}
                        revealStartFrame={2}
                      >
                        A few degrees of heat shifts silicon spring stiffness enough to swing an aircraft nose 60 degrees off track.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_mems_cad_v",
                startFrame: g1[2],
                render: () => <MemsTuningForkDieCad3D vertical />,
              },
              {
                id: "s2_b2_drone_v",
                startFrame: g1[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_v01.mp4"
                    imageSrc="media/ep40/broll_v01_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="INTEGRATION TRAP"
                      value="RATE ONLY"
                      sublabel="TINY BIAS ADDS UP EVERY SECOND"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (4.4s): Kalman Gravity Cheat — 2 shots (~2.2s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 131}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_kalman_card_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="9-AXIS PHONE SENSOR FUSION"
                    headline="RESETS AGAINST GRAVITY & NORTH"
                    drawingNumber="S2-02"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "83%", marginRight: "auto" }}>
                      <div
                        style={{
                          padding: "16px 26px",
                          borderRadius: 14,
                          background: "radial-gradient(circle, rgba(245,200,75,0.24) 0%, rgba(16,35,62,0.88) 72%)",
                          border: "2px solid rgba(245,200,75,0.65)",
                        }}
                      >
                        <Img
                          src={staticFile("media/ep40/cutout_ring_laser.png")}
                          style={{ width: 500, height: 320, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.72))" }}
                        />
                      </div>
                      <BlueprintSplitFlap
                        label="BANKED TURN LOAD"
                        fromValue="1.0 g"
                        toValue="2.0 g"
                        flipFrame={2}
                        accent="crimson"
                        width={540}
                        fontSize={62}
                      />
                      <BlueprintSpecCard
                        eyebrow="KALMAN TRUTH ANCHORS"
                        title="FAILS IN 2 g BANKED JET TURNS"
                        statBadge="FAKE GRAVITY"
                        accent="crimson"
                        debunked
                        width={650}
                        revealStartFrame={2}
                      >
                        Accelerometers feel cabin-floor turn G-forces rather than true Earth down when banking inside storm clouds.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_b3_phone_v_reuse",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_v03.mp4"
                    imageSrc="media/ep40/broll_v03_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="AIRLINER REQUIREMENT"
                      value="PURE LIGHT"
                      sublabel="ZERO VIBRATING MASS · ZERO THERMAL WARP"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (8.7s): Zerodur Ring Laser Triangle — 3 shots (~2.9s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 261}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b4_rlg_cutaway_v",
                startFrame: g3[0],
                render: () => <RingLaserZerodurCad3D vertical />,
              },
              {
                id: "s2_b4_sagnac_sim_v",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ZERODUR SAGNAC LASER"
                    headline="TWIN COUNTER-ROTATING BEAMS"
                    drawingNumber="S2-03"
                    tone="obsidian-lab"
                    vertical
                  >
                    <RingLaserVsQuartzWineGlassSim vertical mode="sagnac_laser" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b4_rlg_spec_v",
                startFrame: g3[2],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ZERO-EXPANSION GLASS-CERAMIC"
                    headline="2,000x TIGHTER THAN PHONE MEMS"
                    drawingNumber="S2-04"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep40/cutout_ring_laser.png")}
                        style={{ width: 460, height: 320, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="632.8 nm He-Ne INTERFEROMETER"
                        title="COUNTS PICOMETER FRINGE SHIFTS"
                        statBadge="<0.005 °/h"
                        accent="brass"
                        width={660}
                        revealStartFrame={2}
                      >
                        Turning the jet shortens one laser path and stretches the opposite loop across three corner mirrors.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (8.6s): 400 Hz Piezo Dither & Related-Video Pointer — 3 shots (~2.85s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 257}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b5_dither_flap_v",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ANTI-LOCK-IN PIEZO SPRING"
                    headline="SHAKES MIRRORS 400x A SECOND"
                    drawingNumber="S2-05"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep40/cutout_ring_laser.png")}
                        style={{ width: 440, height: 290, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="PIEZO DITHER HUB"
                        fromValue="000 Hz"
                        toValue="400 Hz"
                        flipFrame={2}
                        accent="brass"
                        width={540}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="SPOKED SPRING WHEEL"
                        title="STOPS LOW-RATE LASER LOCK-IN"
                        statBadge="<1.5 km / 6h"
                        accent="brass"
                        width={660}
                        revealStartFrame={2}
                      >
                        Mechanical dithering keeps both beams unlocked so airliners hit runways pinpoint-true across oceans.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b5_jwst_broll_v_reuse",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep40/broll_v02.mp4"
                    imageSrc="media/ep40/broll_v02_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="DEEP-SPACE NEXT STEP"
                      value="QUARTZ DOME"
                      sublabel="SINGING WINE GLASS ON JAMES WEBB"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b5_hrg_bridge_v",
                startFrame: g4[2],
                render: () => <QuartzWineGlassHrgCad3D vertical />,
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={short.words} mode="karaoke9x16" />
    </AbsoluteFill>
  );
};
