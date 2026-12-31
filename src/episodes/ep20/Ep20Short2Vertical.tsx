import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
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
  BlueprintCompareBeat,
  BlueprintMarkerAnnotate,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BrollKineticStatPill,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  ShortsParadoxHookV10,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp20Short } from "./ep20Data";
import { J58ShockConeInletCad3D } from "./Ep20Cad3D";
import { AerodynamicStagnationSim, Jp7HeatSinkTebSim } from "./Ep20Sims";

const TRANS = 10;

const Short2SixteenShotsVerticalSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const activeCount = Math.min(16, Math.max(1, Math.floor(frame / 5) + 1));
  return (
    <svg viewBox="0 0 900 840" style={{ width: "100%", height: "100%" }}>
      <text x={450} y={108} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill="#4ADE80">
        TRIETHYLBORANE (TEB) • PYROPHORIC IGNITER
      </text>
      <text x={450} y={190} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={68} fontWeight={700} fill="#FFFFFF">
        16 GREEN SHOTS PER FLIGHT
      </text>
      {Array.from({ length: 16 }, (_, idx) => {
        const col = idx % 4;
        const row = Math.floor(idx / 4);
        const x = 114 + col * 176;
        const y = 248 + row * 124;
        const fired = idx < activeCount;
        return (
          <g key={idx}>
            <rect
              x={x}
              y={y}
              width={146}
              height={96}
              rx={10}
              fill={fired ? "rgba(34,197,94,0.42)" : "rgba(10,45,96,0.78)"}
              stroke={fired ? "#4ADE80" : "rgba(248,250,253,0.45)"}
              strokeWidth={fired ? 3.5 : 2.2}
            />
            <text x={x + 73} y={y + 62} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
              #{idx + 1}
            </text>
          </g>
        );
      })}
      <text x={450} y={784} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill={V10_COLORS.brass}>
        IGNITES ON CONTACT WITH OXYGEN — ZERO SPARK PLUG
      </text>
    </svg>
  );
};

export const Ep20Short2Vertical: React.FC = () => {
  const short = getEp20Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations [9.73s, 6.23s, 14.43s, 12.37s, 3.80s] -> every shot strictly <= 3.24s <= 3.6s!
  const b0 = buildShotGrid(seqDur[0], 3); // 3.24s
  const b1 = buildShotGrid(seqDur[1], 2); // 3.12s
  const b2 = buildShotGrid(seqDur[2], 5); // 2.89s
  const b3 = buildShotGrid(seqDur[3], 4); // 3.09s
  const b4 = buildShotGrid(seqDur[4], 2); // 1.90s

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
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + b2[0], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/sub_drop.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + b3[1], durationFrames: 38, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Paradox Hook — Lit Match Dies Inside SR-71 JP-7 Puddle */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_paradox_hook_v",
                startFrame: b0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    imageSrc="media/ep20/plate_05_jp7_match_puddle.jpg"
                    eyebrow="SR-71 JP-7 FUEL PARADOX"
                    headline="DROWNS A LIT MATCH"
                    forceLabel=""
                    targetX={540}
                    targetY={940}
                    counterFrom="38°C JET-A"
                    counterTo="60°C JP-7"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "88%", height: "88%" }}>
                        <rect x={80} y={190} width={660} height={240} rx={12} fill="rgba(10,45,96,0.86)" stroke={V10_COLORS.brass} strokeWidth={4} />
                        <text x={410} y={294} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={64} fontWeight={700} fill={V10_COLORS.brass}>
                          60°C FLASH POINT
                        </text>
                        <text x={410} y={366} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill="#FFFFFF">
                          ZERO EXPLOSIVE FUMES ON RUNWAY
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_macro_drip_v",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep20/plate_02_macro_wing_drip.jpg"
                    fieldStamp="COOL RUNWAY • SEEPING INTO METAL DRIP PANS"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s2_supersonic_delta_broll_v",
                startFrame: b0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_v01_supersonic_delta_v.mp4"
                    imageSrc="media/ep20/broll_v01_poster.jpg"
                    fieldStamp="ZERO FEAR OF RUNWAY SPARKS"
                    loopVideo={false}
                    vertical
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

        {/* BEAT 02: Normal Airline Kerosene Boils Into Explosive Vapor at 300°C */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_kerosene_boil_compare_v",
                startFrame: b1[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ORDINARY JET FUEL DANGER"
                    headline="KEROSENE BOILS AT 300°C"
                    drawingNumber="CMP 20-S2"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 32, alignItems: "center", width: "100%" }}>
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard eyebrow="AIRLINE JET-A" title="EXPLOSIVE WING VAPOR" accent="crimson" width={820}>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 24, color: V10_COLORS.line }}>
                            Standard airline kerosene turns into explosive gas inside Mach 3 titanium wings.
                          </div>
                          <div
                            style={{
                              marginTop: 12,
                              display: "inline-block",
                              background: V10_COLORS.crimsonPillBg,
                              color: "#FFFFFF",
                              padding: "6px 14px",
                              borderRadius: 5,
                              fontFamily: V10_FONTS.mono,
                              fontSize: 16,
                              fontWeight: 700,
                            }}
                          >
                            UNSAFE PAST MACH 1.5
                          </div>
                        </BlueprintSpecCard>
                        <BlueprintMarkerAnnotate kind="x-slash" width={820} height={240} startFrame={12} durationFrames={16} />
                      </div>
                      {/* Visual companion: 300°C boiling fuel tank cross-section */}
                      <svg viewBox="0 0 820 360" style={{ width: 820, height: 360 }}>
                        <rect x={40} y={40} width={740} height={280} rx={12} fill="rgba(10,45,96,0.82)" stroke={V10_COLORS.brass} strokeWidth={3.5} />
                        <rect x={48} y={48} width={724} height={140} rx={8} fill="rgba(217,30,54,0.34)" />
                        <rect x={48} y={188} width={724} height={124} rx={8} fill="rgba(245,200,75,0.28)" />
                        {[160, 290, 410, 540, 660].map((bx, i) => (
                          <circle key={bx} cx={bx} cy={135 + (i % 2) * 32} r={14 + (i % 3) * 4} fill="none" stroke="#FFFFFF" strokeWidth={2.5} />
                        ))}
                        <text x={410} y={118} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#FFFFFF">
                          VOLATILE VAPOR CLOUD AT 300°C
                        </text>
                        <text x={410} y={266} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.brass}>
                          BOILING JET-A INSIDE TITANIUM WINGS
                        </text>
                      </svg>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_ram_heat_sim_v",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-S2A"
                    eyebrow="MACH 3.2 WING WALLS"
                    headline="300°C SKIN DEMANDS CUSTOM FUEL"
                    vertical
                  >
                    <AerodynamicStagnationSim mode="ram_compression" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: JP-7 Chemistry (60°C Flash Point) + Liquid Radiator Cooling System */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_flashpoint_sim_v",
                startFrame: b2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-S2B"
                    eyebrow="CUSTOM JP-7 CHEMISTRY"
                    headline="VOLATILE MOLECULES STRIPPED OUT"
                    vertical
                  >
                    <Jp7HeatSinkTebSim mode="match_flashpoint" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_flashpoint_splitflap_v",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="LOW-VAPOR SAFETY MARGIN"
                    headline="BARELY ANY FUMES ON THE GROUND"
                    drawingNumber="CMP 20-S2B"
                    tone="deep-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 36, alignItems: "center", width: "100%" }}>
                      <BlueprintSplitFlap label="FUEL FLASH POINT" fromValue="38°C" toValue="60°C" flipFrame={12} accent="brass" width={620} fontSize={92} />
                      {/* Visual companion: vapor bar comparison */}
                      <svg viewBox="0 0 820 340" style={{ width: 820, height: 340 }}>
                        <rect x={40} y={32} width={740} height={276} rx={10} fill="rgba(10,31,58,0.84)" stroke={V10_COLORS.line} strokeWidth={2.5} />
                        <text x={80} y={96} fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">AIRLINE JET-A VAPOR</text>
                        <rect x={80} y={114} width={640} height={36} rx={5} fill={V10_COLORS.crimsonPillBg} />
                        <text x={80} y={206} fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill={V10_COLORS.brass}>SR-71 JP-7 VAPOR</text>
                        <rect x={80} y={224} width={110} height={36} rx={5} fill="#38BDF8" />
                        <text x={212} y={252} fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill="#38BDF8">NEAR-ZERO AT 20°C</text>
                      </svg>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_metal_heat_broll_v",
                startFrame: b2[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_v03_metal_welding_v.mp4"
                    imageSrc="media/ep20/broll_v03_poster.jpg"
                    fieldStamp="THERMAL LOAD • COCKPIT, HYDRAULICS & AVIONICS"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s2_heatsink_sim_v",
                startFrame: b2[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-S2C"
                    eyebrow="SECOND JOB IN FLIGHT"
                    headline="THE AIRCRAFT'S LIQUID RADIATOR"
                    vertical
                  >
                    <Jp7HeatSinkTebSim mode="heatsink_teb" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_stratosphere_plate_v",
                startFrame: b2[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep20/plate_03_mach3_stratosphere.jpg"
                    fieldStamp="COOLS JET BEFORE REACHING BURNERS"
                    loopVideo={false}
                    vertical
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

        {/* BEAT 04: Spark Plugs Fail -> Pyrophoric Green Triethylborane (16 Shots) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_spark_fail_compare_v",
                startFrame: b3[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THE IGNITION CATCH"
                    headline="SPARK PLUGS CAN'T LIGHT JP-7"
                    drawingNumber="CMP 20-S2C"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 32, alignItems: "center", width: "100%" }}>
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard eyebrow="STANDARD IGNITER" title="ELECTRIC SPARK PLUG" accent="crimson" width={820}>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 24, color: V10_COLORS.line }}>
                            Fuel stubborn enough to drown a match refuses to light from an ordinary spark.
                          </div>
                        </BlueprintSpecCard>
                        <BlueprintMarkerAnnotate kind="x-slash" width={820} height={200} startFrame={10} durationFrames={16} />
                      </div>
                      {/* Visual companion: Pyrophoric TEB green ignition chamber schematic */}
                      <svg viewBox="0 0 820 340" style={{ width: 820, height: 340 }}>
                        <rect x={40} y={36} width={740} height={268} rx={12} fill="rgba(10,31,58,0.88)" stroke="#4ADE80" strokeWidth={3.5} />
                        <circle cx={210} cy={170} r={82} fill="rgba(34,197,94,0.34)" stroke="#4ADE80" strokeWidth={4} />
                        <text x={210} y={182} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={46} fontWeight={700} fill="#FFFFFF">TEB + O₂</text>
                        <text x={525} y={136} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#4ADE80">PYROPHORIC IGNITER</text>
                        <text x={525} y={192} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill="#FFFFFF">BRIGHT GREEN CHEMICAL FIRE</text>
                        <text x={525} y={240} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.brass}>600 ML • 16 SHOTS PER ENGINE</text>
                      </svg>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_green_flame_broll_v",
                startFrame: b3[1],
                cutAccent: "flash",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_v02_green_lab_flame_v.mp4"
                    imageSrc="media/ep20/broll_v02_poster.jpg"
                    fieldStamp="PYROPHORIC GREEN CHEMICAL REACTION • TEB"
                    loopVideo={false}
                    vertical
                  >
                    <BrollKineticStatPill
                      eyebrow="CHEMICAL IGNITER"
                      value="GREEN TEB"
                      sublabel="BURSTS INTO FIRE ON CONTACT WITH OXYGEN"
                      position="top-right"
                      accent="brass"
                      startFrame={6}
                      durationFrames={74}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_sixteen_shots_mech_v",
                startFrame: b3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-S2D"
                    eyebrow="STRICT FLIGHT BUDGET"
                    headline="16 GREEN SHOTS PER ENGINE"
                    vertical
                  >
                    <Short2SixteenShotsVerticalSvg />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_j58_cad3d_v",
                startFrame: b3[3],
                cutAccent: "punch",
                render: () => <J58ShockConeInletCad3D vertical />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 05: Seamless Loop Back to Cool Runway & Lit Match */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_runway_return_v",
                startFrame: b4[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep20/plate_01_sr71_runway.jpg"
                    fieldStamp="BACK ON A COOL RUNWAY"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
              {
                id: "s2_loop_match_puddle_v",
                startFrame: b4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep20/plate_05_jp7_match_puddle.jpg"
                    fieldStamp="WALK STRAIGHT OVER TO THE PUDDLE"
                    loopVideo={false}
                    vertical
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <DocumentarySubtitles words={short.words} mode="karaoke9x16" />
    </AbsoluteFill>
  );
};
