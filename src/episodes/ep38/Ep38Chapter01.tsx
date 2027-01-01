import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  BlueprintUnfoldStage,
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
import { BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp38Chapter } from "./ep38Data";
import { KansaiJackColumnCad3D, KansaiSandDrainCad3D } from "./Ep38Cad3D";

const TRANS = 16;

export const Ep38Chapter01: React.FC = () => {
  const ch = getEp38Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4 transitions (7+4+3+2+3 = 19 shots; 7 rapid cuts in Ch01 0-27.3s!)
  // Every B-roll shot <= 5.3s (< 6.1s clip len; broll_01 <= 3.9s < 4.97s)
  const g0 = buildShotGrid(seqDur[0] ?? 818, 7);
  const g1 = buildShotGrid(seqDur[1] ?? 639, 4);
  const g2 = buildShotGrid(seqDur[2] ?? 343, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 233, 2);
  const g4 = buildShotGrid(seqDur[4] ?? 509, 3);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/blueprint_unfold.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: g0[2], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: g0[5], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: (seqDur[0] ?? 818) + g1[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01 (27.3s): 7 rapid cuts (~3.9s each) -> >= 7 cuts inside 0-30s! */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 818}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b01_unfold_open",
                startFrame: g0[0],
                render: () => (
                  <BlueprintUnfoldStage
                    videoSrc="media/ep38/broll_01.mp4"
                    imageSrc="media/ep38/plate_01_kansai_aerial.jpg"
                    lightingMode="daylight"
                    code="KANSAI INTERNATIONAL · OSAKA BAY · 34.43°N"
                    headline="THE $20B SINKING AIRPORT"
                    subline="-11.5 m SETTLEMENT · 5 km OFFSHORE OVER 18 m WATER"
                    schematicPath="M 180 620 L 420 500 L 1500 500 L 1740 620 L 1740 760 L 180 760 Z"
                    schematicPaths={[
                      "M 180 620 L 420 500 L 1500 500 L 1740 620",
                      "M 420 500 L 420 740 M 960 500 L 960 740 M 1500 500 L 1500 740",
                    ]}
                  />
                ),
              },
              {
                id: "ch01_b01_kansai_aerial_plate",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep38/plate_01_kansai_aerial.jpg"
                    fieldStamp="OSAKA BAY · TWO ARTIFICIAL ISLANDS BUILT 5 km FROM SHORE"
                  >
                    <BrollKineticStatPill
                      eyebrow="ZERO NATURAL LAND"
                      value="11.5 m DOWN"
                      sublabel="CRUSHED MOUNTAIN ROCK SINKING INTO SOFT BAY CLAY"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_jet_liftoff_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_02.mp4"
                    imageSrc="media/ep38/broll_02_poster.jpg"
                    fieldStamp="RUNWAY A · WIDE-BODY JETS LANDING ABOVE 400 m OF BAY CLAY"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="900 JACKS BELOW"
                      sublabel="KEEPING THE TERMINAL LEVEL"
                      position="bottom-right"
                      startFrame={3}
                      durationFrames={150}
                      stickerSrc="media/ep38/cutout_jack_column.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_coastal_apron_broll",
                startFrame: g0[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_03.mp4"
                    imageSrc="media/ep38/broll_03_poster.jpg"
                    fieldStamp="PERIMETER SEAWALL · OPEN OCEAN SHIPPING LANES ON EVERY EDGE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ARTIFICIAL ISLAND"
                      value="$20 BILLION"
                      sublabel="BUILT TO ESCAPE MAINLAND NIGHT CURFEWS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b01_jack_preview_cad",
                startFrame: g0[4],
                render: () => <KansaiJackColumnCad3D focus="jacks" />,
              },
              {
                id: "ch01_b01_quick_flap",
                startFrame: g0[5],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="OFFSHORE ENGINEERING PARADOX"
                    headline="BUILT OVER 18 m WATER AND 420 m CLAY"
                    drawingNumber="BPE-38-00"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSplitFlap
                        label="DISTANCE OFFSHORE"
                        fromValue="0 km"
                        toValue="5.0 km"
                        flipFrame={2}
                        accent="brass"
                        width={460}
                        fontSize={68}
                      />
                      <BlueprintSpecCard
                        eyebrow="CRUSHED MOUNTAIN SHELF"
                        title="ZERO NATURAL DRY LAND NEAR TARMAC"
                        statBadge="18 m DEEP"
                        accent="brass"
                        width={680}
                        revealStartFrame={4}
                      >
                        Every runway strip, taxiway, and silver terminal gate rests on an artificial rock island surrounded on all four sides by Osaka Bay shipping lanes.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b01_seawall_armor_card",
                startFrame: g0[6],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PERIMETER ARMOR LINE"
                    headline="GRAY SEAWALLS & TETRAPODS HOLD THE BAY"
                    drawingNumber="BPE-38-00B"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSpecCard
                        eyebrow="OPEN BAY EXPOSURE"
                        title="CONTINUOUS OCEAN WAVE ATTACK"
                        statBadge="511 ha"
                        accent="brass"
                        width={660}
                        revealStartFrame={4}
                      >
                        Surrounded by deep saltwater and heavy coastal swells, Island One relies on armored concrete parapets and interlocked tetrapod blocks to keep runways dry.
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep38/cutout_tetrapod_wall.png")}
                        style={{ width: 540, height: 390, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(4,12,26,0.62))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02 (21.3s): 4 shots (~5.3s each < 6.1s) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 639}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b02_flap_115m",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ISLAND ONE CUMULATIVE SETTLEMENT (1987–2026)"
                    headline="FOUR STORIES SWALLOWED BY OCEAN CLAY"
                    drawingNumber="BPE-38-01"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSplitFlap
                        label="TOTAL ISLAND 1 DROP"
                        fromValue="0.0 m"
                        toValue="-11.5 m"
                        flipFrame={2}
                        accent="crimson"
                        width={460}
                        fontSize={68}
                      />
                      <BlueprintSpecCard
                        eyebrow="5 km OFFSHORE · 18 m BAY DEPTH"
                        title="NEVER STOPPED SINKING SINCE 1987"
                        statBadge="OVER 11.5 m"
                        accent="brass"
                        width={680}
                        revealStartFrame={6}
                      >
                        Built on 511 hectares of dumped mountain rock in Osaka Bay, Kansai Island One has already dropped almost the full height of a four-story office building.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b02_tarmac_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_04.mp4"
                    imageSrc="media/ep38/broll_04_poster.jpg"
                    fieldStamp="ACTIVE 24-HOUR INTERNATIONAL GATEWAY · ZERO NATURAL BEDROCK"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="OPENED SEPT 1994"
                      value="511 HECTARES"
                      sublabel="ARTIFICIAL ROCK SHELF FLOATING OVER DEEP MUD"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b02_depth_bars",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SCALE OF THE DROP"
                    headline="PREDICTED SETTLEMENT vs ACTUAL SINKING"
                    drawingNumber="BPE-38-02"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "94%", gap: 36 }}>
                      <BlueprintBarChart
                        title="CUMULATIVE ISLAND SETTLEMENT (METERS)"
                        subtitle="ORIGINAL 50-YEAR FORECAST vs MEASURED GEOTECHNICAL DROP"
                        maxValue={20}
                        width={900}
                        height={480}
                        rows={[
                          { label: "50-YEAR FORECAST LOW", value: 5.7, displayValue: "5.7 m", tone: "cyan" },
                          { label: "50-YEAR FORECAST HIGH", value: 7.5, displayValue: "7.5 m", tone: "cyan" },
                          { label: "ISLAND 1 ACTUAL DROP", value: 11.5, displayValue: "11.5 m", tone: "brass" },
                          { label: "ISLAND 2 ACTUAL DROP", value: 17.5, displayValue: "17.5 m", tone: "crimson" },
                        ]}
                      />
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, width: 460 }}>
                        <Img
                          src={staticFile("media/ep38/cutout_sand_drain_rig.png")}
                          style={{ width: 420, height: 340, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.65))" }}
                        />
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 18, fontWeight: 700, color: V10_COLORS.brass, textAlign: "center" }}>
                          400 m DEEP PLEISTOCENE CLAY STACK
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b02_story_drop_card",
                startFrame: g1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HUMAN-SCALE COMPARISON"
                    headline="FOUR FULL STORIES SWALLOWED BY SEA MUD"
                    drawingNumber="BPE-38-02B"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSpecCard
                        eyebrow="CUMULATIVE SUBSIDENCE"
                        title="11.5 m ON ISLAND 1 · 17.5 m ON ISLAND 2"
                        statBadge="4 STORIES"
                        accent="crimson"
                        width={660}
                        revealStartFrame={4}
                      >
                        Landfill began in 1987, and Island One has been descending ever since — losing more elevation than a four-story commercial block directly into saturated marine clay.
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep38/cutout_jack_column.png")}
                        style={{ width: 460, height: 400, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(4,12,26,0.62))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "left" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03 (11.4s): 3 shots (~3.8s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 343}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b03_curfew_vs_offshore",
                startFrame: g2[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="WHY BUILD AN AIRPORT ON SEA MUD?"
                    headline="INLAND CURFEWS vs 24-HOUR BAY HUB"
                    drawingNumber="BPE-38-03"
                    tone="obsidian-lab"
                    rightRevealStartFrame={6}
                    cutoutSrc="media/ep38/cutout_tetrapod_wall.png"
                    leftCard={{
                      eyebrow: "1960s INLAND ITAMI",
                      title: "STRICT 9:00 PM CURFEW",
                      statBadge: "BOXED IN",
                      accent: "crimson",
                      debunked: true,
                      body: "Dense residential neighborhoods surrounded the runway and halted every night jet over noise.",
                    }}
                    rightCard={{
                      eyebrow: "OFFSHORE KANSAI HUB",
                      title: "5 km OUT IN OSAKA BAY",
                      statBadge: "24/7 OPS",
                      accent: "brass",
                      body: "Open ocean airspace unlocked round-the-clock cargo and wide-body international flights.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_b03_jet_stagger_broll",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_01.mp4"
                    imageSrc="media/ep38/broll_01_poster.jpg"
                    fieldStamp="24-HOUR INTERNATIONAL OPERATIONS · ZERO RESIDENTIAL NOISE WALLS"
                    loopVideo={false}
                    startFromSec={0.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="NOISE ESCAPE"
                      value="ZERO CURFEW"
                      sublabel="ONLY OPEN SPACE LEFT WAS 5 km OUT AT SEA"
                      position="bottom-left"
                      accent="brass"
                      startFrame={3}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b03_island_card",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE $20 BILLION TRADE-OFF"
                    headline="NO NEIGHBORS — ONLY 420 METERS OF CLAY"
                    drawingNumber="BPE-38-04"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSpecCard
                        eyebrow="GEOTECHNICAL REALITY"
                        title="ZERO BEDROCK WITHIN REACH"
                        statBadge="20 m + 400 m"
                        accent="brass"
                        width={660}
                        revealStartFrame={4}
                      >
                        Moving five kilometers offshore solved Osaka's jet noise battle instantly — but placed a 360-million-ton island directly over 20 m of wet mud and 400 m of deep clay.
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep38/cutout_sand_drain_rig.png")}
                        style={{ width: 520, height: 420, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(4,12,26,0.62))" }}
                      />
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04 (7.8s): 2 shots (~3.9s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 233}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b04_sand_rig_cutaway",
                startFrame: g3[0],
                render: () => <KansaiSandDrainCad3D />,
              },
              {
                id: "ch01_b04_gateway_flap",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="24-HOUR INTERNATIONAL GATEWAY"
                    headline="OPEN OCEAN AIRSPACE ZERO NOISE LIMITS"
                    drawingNumber="BPE-38-04B"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSplitFlap
                        label="NIGHT OPERATIONS"
                        fromValue="9:00 PM"
                        toValue="24 / 7"
                        flipFrame={2}
                        accent="brass"
                        width={460}
                        fontSize={68}
                      />
                      <BlueprintSpecCard
                        eyebrow="OSAKA BAY EXPANSION"
                        title="PRE-SQUEEZING SOFT SEAFLOOR CLAY"
                        statBadge="1M PIPES"
                        accent="brass"
                        width={680}
                        revealStartFrame={4}
                      >
                        Geotechnical engineers knew Osaka Bay's floor was brutally soft, so they engineered a massive vertical sand-drain program to squeeze out seawater before paving.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05 (17.0s): 3 shots (~5.66s each) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 509}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_b05_shattered_flap",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FORECAST COLLAPSE · YEAR 6"
                    headline="50-YEAR SINKING LIMIT SHATTERED IN 6 YRS"
                    drawingNumber="BPE-38-05"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSplitFlap
                        label="FORECAST vs REALITY"
                        fromValue="50 YRS"
                        toValue="6 YRS"
                        flipFrame={2}
                        accent="crimson"
                        width={460}
                        fontSize={68}
                      />
                      <BlueprintSpecCard
                        eyebrow="HIDDEN CULPRIT · 150 m DOWN"
                        title="SOMETHING DEEPER WAS STILL GIVING WAY"
                        statBadge="150 m DEEP"
                        accent="crimson"
                        width={680}
                        revealStartFrame={6}
                      >
                        Draining the top 20 meters of soft bay mud wasn't enough. Deep beneath the sand pipes, ancient geological layers were buckling under 360 million tons of rock.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_b05_seawall_waves_broll",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep38/broll_18.mp4"
                    imageSrc="media/ep38/broll_18_poster.jpg"
                    fieldStamp="OSAKA BAY SEA WALLS · SINKING STEALS FLOOD FREEBOARD YEAR BY YEAR"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="COMPOUNDING THREAT"
                      value="-11.5 METERS"
                      sublabel="EVERY METER LOST BRINGS TYPHOON SURGES CLOSER"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_b05_deep_mystery_card",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT · STAGE ONE DRAINAGE"
                    headline="HOW ONE MILLION PIPES SQUEEZED THE MUD"
                    drawingNumber="BPE-38-05B"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "92%", gap: 36 }}>
                      <BlueprintSpecCard
                        eyebrow="CHAPTER 2 PREVIEW"
                        title="SHAVING THREE COASTAL MOUNTAINS"
                        statBadge="180M m³"
                        accent="brass"
                        width={660}
                        revealStartFrame={6}
                      >
                        Before discovering the 400-meter deep clay trap, crews first had to solve 20 meters of wet-mayonnaise silt at the top of Osaka Bay.
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep38/cutout_sand_drain_rig.png")}
                        style={{ width: 520, height: 420, objectFit: "contain", filter: "drop-shadow(0 20px 30px rgba(4,12,26,0.62))" }}
                      />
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
