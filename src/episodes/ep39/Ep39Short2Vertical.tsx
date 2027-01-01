import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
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
import { buildShotGrid, getEp39Short } from "./ep39Data";
import { ChernobylAnnulusWallCad3D, ChernobylArchCutawayCad3D } from "./Ep39Cad3D";
import { AnnulusDryAirCorrosionSim } from "./Ep39Sims";

const TRANS = 10;

export const Ep39Short2Vertical: React.FC = () => {
  const short = getEp39Short("short2");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 4 native beats (10.63s, 6.70s, 11.80s, 7.10s) -> 4+3+4+3 = 14 shots, ALL <= 2.95s <= 3.6s!
  // 100% 1080x1920 vertical B-roll (broll_v3 6.50s, broll_v2 5.00s, broll_v1 6.50s) + staggered reuse!
  const g0 = buildShotGrid(seqDur[0] ?? 319, 4);
  const g1 = buildShotGrid(seqDur[1] ?? 201, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 354, 4);
  const g3 = buildShotGrid(seqDur[3] ?? 213, 3);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={short.narrationFile}
        bgmMode="master"
        pauseWindowsSec={short.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/hud_tick.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/breaker_snap.wav", startFrame: Math.max(0, (seqDur[0] ?? 319) - TRANS + g1[1]), durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: Math.max(0, (seqDur[0] ?? 319) + (seqDur[1] ?? 201) - TRANS * 2 + g2[1]), durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (10.6s): Unpainted 108 m Steel Arch Paradox — 4 shots (~2.66s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 319}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b1_paradox_hook_v",
                startFrame: g0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep39/broll_v3.mp4"
                    imageSrc="media/ep39/broll_v3_poster.jpg"
                    eyebrow="CHERNOBYL · 100-YEAR SHIELD"
                    headline={"ZERO\u00A0PAINT. ZERO\u00A0RUST."}
                    forceLabel=""
                    targetX={420}
                    targetY={860}
                    counterFrom="78% RH"
                    counterTo="36% RH"
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 760 820" style={{ width: "78%", height: "78%", marginRight: "auto", marginLeft: 44 }}>
                        <rect x={36} y={108} width={648} height={74} rx={10} fill="#D91E36" />
                        <text x={360} y={156} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill="#FFFFFF">
                          PAINTERS BANNED FOR 100 YRS
                        </text>
                        <rect x={36} y={214} width={648} height={240} rx={12} fill="#0A1A32" stroke="#38BDF8" strokeWidth={4.5} />
                        <text x={360} y={295} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill="#F5C84B">
                          12 m DRY-AIR JACKET
                        </text>
                        <text x={360} y={362} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={26} fontWeight={700} fill="#FFFFFF">
                          RELATIVE HUMIDITY &lt;40% RH
                        </text>
                        <text x={360} y={418} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={24} fontWeight={700} fill="#7DD3FC">
                          +50 Pa INWARD CLEAN SEAL
                        </text>
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s2_b1_dosimeter_broll_v",
                startFrame: g0[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_v2.mp4"
                    imageSrc="media/ep39/broll_v2_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="LETHAL GAMMA INTERIOR"
                      value="100 YEARS"
                      sublabel="NO HUMAN CREWS CAN REPAINT INSIDE"
                      position="top-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={85}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s2_b1_arch_cad_v",
                startFrame: g0[2],
                render: () => <ChernobylArchCutawayCad3D vertical focus="arch" />,
              },
              {
                id: "s2_b1_rust_stakes_v",
                startFrame: g0[3],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="25,000 TONS OF CARBON STEEL"
                    headline="WHY ORDINARY COATINGS FAIL"
                    drawingNumber="S2-01"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep39/cutout_annulus_wall.png")}
                        style={{ width: 620, height: 390, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.65))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="UKRAINIAN WINTER EXTREMES"
                        title="-43 °C FROST PEELS PAINT"
                        statBadge="10 YR CAP"
                        accent="crimson"
                        debunked
                        width={680}
                        revealStartFrame={2}
                      >
                        One rusted roof seam lets rain wash radioactive fuel straight down into groundwater.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (6.7s): Naive Paint Failure — 3 shots (~2.23s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 201}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b2_temp_flap_v",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SEASONAL THERMAL STRESS"
                    headline="88 °C ANNUAL TEMPERATURE SWING"
                    drawingNumber="S2-02"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, width: "86%", marginRight: "auto" }}>
                      <BlueprintSplitFlap
                        label="WINTER TO SUMMER SWING"
                        fromValue="-43 °C"
                        toValue="+45 °C"
                        flipFrame={2}
                        accent="crimson"
                        width={560}
                        fontSize={68}
                      />
                      <BlueprintSpecCard
                        eyebrow="COATING FAILURE"
                        title="RAIN -> RUST -> GROUNDWATER"
                        statBadge="ZERO PAINT"
                        accent="crimson"
                        width={660}
                        revealStartFrame={3}
                      >
                        Conventional bridges blast and recoat every decade — completely banned inside Chernobyl's core vault.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b2_annulus_cad_v",
                startFrame: g1[1],
                render: () => <ChernobylAnnulusWallCad3D vertical />,
              },
              {
                id: "s2_b2_control_v2",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_v3.mp4"
                    imageSrc="media/ep39/broll_v3_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="DOUBLE-SHELL DESIGN"
                      value="12 m GAP"
                      sublabel="HOLLOW AIR CAVITY WRAPS THE ENTIRE FRAME"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={75}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (11.8s): 12m Dry-Air Mechanism — 4 shots (~2.95s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 354}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b3_dry_air_sim_v",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ELECTROCHEMICAL RUST CUTOFF"
                    headline="DRY AIR LOCKED BELOW 40% RH"
                    drawingNumber="S2-03"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ width: 870, height: 870, marginRight: "auto" }}>
                      <AnnulusDryAirCorrosionSim vertical />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b3_rh_flap_v",
                startFrame: g2[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="DESICCANT DEHUMIDIFICATION"
                    headline="BARE STEEL CANNOT OXIDIZE BELOW 40%"
                    drawingNumber="S2-04"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, width: "86%", marginRight: "auto" }}>
                      <BlueprintSplitFlap
                        label="CAVITY HUMIDITY"
                        fromValue="78% RH"
                        toValue="36% RH"
                        flipFrame={3}
                        accent="brass"
                        width={560}
                        fontSize={68}
                      />
                      <BlueprintSpecCard
                        eyebrow="STARVING CORROSION"
                        title="NO WATER FILM ON STEEL"
                        statBadge="100 YRS DRY"
                        accent="brass"
                        width={660}
                        revealStartFrame={3}
                      >
                        Rotating desiccant wheels strip moisture and warm the annular air above the inner ceiling dew point.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b3_annulus_cad_v2",
                startFrame: g2[2],
                render: () => <ChernobylAnnulusWallCad3D vertical />,
              },
              {
                id: "s2_b3_arch_broll_v",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_v1.mp4"
                    imageSrc="media/ep39/broll_v1_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="PNEUMATIC SEAL"
                      value="+50 PASCALS"
                      sublabel="CLEAN AIR ALWAYS PUSHES INWARD"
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

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (7.1s): +50 Pa Payoff & Related Video Pointer — 3 shots (~2.37s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 213}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s2_b4_pressure_sim_v",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="INWARD CLEAN-AIR BARRIER"
                    headline="+50 Pa SEALS MICROSCOPIC LEAKS"
                    drawingNumber="S2-05"
                    tone="obsidian-lab"
                    vertical
                  >
                    <div style={{ width: 870, height: 870, marginRight: "auto" }}>
                      <AnnulusDryAirCorrosionSim vertical />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s2_b4_teflon_teaser_v",
                startFrame: g3[1],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="NEXT ENGINEERING MIRACLE"
                    headline="HOW DID 36,000 TONS SLIDE HERE?"
                    drawingNumber="S2-06"
                    tone="cyanotype"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: "86%", marginRight: "auto" }}>
                      <Img
                        src={staticFile("media/ep39/cutout_ptfe_skid.png")}
                        style={{ width: 620, height: 390, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="PTFE TEFLON SKIDS"
                        title="25,200 t DRAG -> 1,440 t"
                        statBadge="327 m SLIDE"
                        accent="brass"
                        width={680}
                        revealStartFrame={2}
                      >
                        116 Teflon skid shoes and 224 hydraulic jacks glided this 108 m steel arch smoothly over Unit 4.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s2_b4_related_pointer_v",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep39/broll_v1.mp4"
                    imageSrc="media/ep39/broll_v1_poster.jpg"
                    fieldStamp=""
                    vertical
                    loopVideo={false}
                    startFromSec={2.4}
                  >
                    <BrollKineticStatPill
                      eyebrow="FULL BREAKDOWN"
                      value="LINKED BELOW"
                      sublabel="HOW CREWS SLID 36,000 TONS ON TEFLON"
                      position="top-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={75}
                    />
                  </RealWorldProofBeat>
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
