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
  BlueprintMechanismBeat,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp31Chapter } from "./ep31Data";
import { TensionLegPlatformCad3D } from "./Ep31Cad3D";
import { SuctionCaissonSeabedSim } from "./Ep31Sims";
import { EP31_SPECIMEN_STAGES, renderEp31SpecimenSvg } from "./Ep31Specimen";

const TRANS = 16;

export const Ep31Chapter04: React.FC = () => {
  const ch = getEp31Chapter("ch04");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 native beats -> 4+3+2+4+4 = 17 shots (all B-roll <= 5.4s, b01=5.08s <= 5.13s, b05=4.51s <= 5.13s; 0 overlap with Ch03!)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 3);
  const g2 = buildShotGrid(seqDur[2], 2);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4 = buildShotGrid(seqDur[4], 4);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        openingSting={null}
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        sceneFoleyCues={[
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + seqDur[1] + g2[0], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + g3[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g4[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Soft Gulf Marine Clay Paradox */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b01_seabed_floor_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_10_seabed_ocean_floor.mp4"
                    imageSrc="media/ep31/broll_10_seabed_ocean_floor_poster.jpg"
                    fieldStamp="1,500 m GULF FLOOR · SOFT MARINE CLAY SEDIMENT"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE MUD PARADOX"
                      value="18,000 t UP"
                      sublabel="YANKING CONSTANTLY ON SOFT SEAFLOOR CLAY"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b01_versus_stakes",
                startFrame: g0[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="ANCHORING IN PEANUT-BUTTER CLAY"
                    headline="DRIVEN STAKES vs SUCTION BUCKETS"
                    drawingNumber="BPE-31-20"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "DRIVEN STEEL PILES",
                      title: "SLIP IN SOFT MUD",
                      statBadge: "HAMMER LOSS",
                      debunked: true,
                      accent: "crimson",
                      body: "Subsea pile hammers lose power at 1,500 m and thin stakes pull straight out of soft sediment.",
                    }}
                    rightCard={{
                      eyebrow: "SUCTION CAISSONS",
                      title: "6 m × 30 m BUCKET",
                      statBadge: "> 3,000 t HOLD",
                      accent: "brass",
                      body: "Deep ocean hydrostatic pressure jams the giant open-bottom cylinder into clay like an inverted syringe.",
                    }}
                    cutoutSrc="media/ep31/cutout_tlp_hull.png"
                    cutoutWidth={320}
                    cutoutHeight={300}
                  />
                ),
              },
              {
                id: "ch04_b01_suction_plate",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep31/plate_02_suction_pile.jpg"
                    fieldStamp="HEAVY-LIFT VESSEL · 200+ TON HOLLOW STEEL SUCTION CAISSON"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CAISSON GEOMETRY"
                      value="6 m × 30 m"
                      sublabel="> 200 t HOLLOW STEEL INVERTED BUCKET"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b01_caisson_intro_sim",
                startFrame: g0[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="GRAVITY SKIRT PENETRATION"
                    headline="HOLLOW CYLINDER SINKS INTO SOFT CLAY"
                    drawingNumber="BPE-31-20B"
                  >
                    <SuctionCaissonSeabedSim stage="pump_install" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 02: Suction Caisson Lowering & ROV Pump Evacuation */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b02_caisson_install_sim",
                startFrame: g1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HYDROSTATIC INSTALLATION"
                    headline="150 atm OCEAN HEAD DRIVES THE PILE"
                    drawingNumber="BPE-31-21"
                  >
                    <SuctionCaissonSeabedSim stage="pump_install" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b02_rov_deep_broll",
                startFrame: g1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_11_subsea_rov_deep.mp4"
                    imageSrc="media/ep31/broll_11_subsea_rov_deep_poster.jpg"
                    fieldStamp="REMOTE SUBSEA ROV · TOP-CAP SUCTION VALVE EVACUATION"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HYDROSTATIC HEAD"
                      value="150 atm"
                      sublabel="15 MPa CRUSHING DOWN ON TOP LID"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b02_crane_top_broll",
                startFrame: g1[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_09_gantry_crane_top.mp4"
                    imageSrc="media/ep31/broll_09_gantry_crane_top_poster.jpg"
                    fieldStamp="ZERO UNDERWATER PILE HAMMERS REQUIRED"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollStickerCallout
                      label="OCEAN DOES THE WORK"
                      sublabel="15 MPa PRESSES CAN INTO MUD"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={180}
                      stickerSrc="media/ep31/cutout_flex_joint.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "right" })} />

        {/* BEAT 03: SpecimenSpine Stage 2 & Storm Surge Sideways Tilt */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b03_specimen_s2",
                startFrame: g2[0],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-31"
                    specimenName="DEEPWATER TLP ARCHITECTURE"
                    stages={EP31_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.68}
                    renderSpecimenSvg={renderEp31SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch04_b03_swells_broll",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_05_churning_dark_swells.mp4"
                    imageSrc="media/ep31/broll_05_churning_dark_swells_poster.jpg"
                    fieldStamp="SIDEWAYS STORM SURGE · 10° TENDON PIVOT ANGLE"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="SIDEWAYS TILT ANGLE"
                      value="±10°"
                      sublabel="RIGID STEEL WELDS WOULD FATIGUE IN WEEKS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 04: Suction Telemetry & Elastomeric Flex-Joint Cutaway */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b04_flex_versus",
                startFrame: g3[0],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="SOLVING END-CONNECTION FATIGUE"
                    headline="SOLID WELD vs ELASTOMERIC FLEX-JOINT"
                    drawingNumber="BPE-31-23"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "RIGID WELDED COLLAR",
                      title: "SNAPS IN WEEKS",
                      statBadge: "BENDING FATIGUE",
                      debunked: true,
                      accent: "crimson",
                      body: "25 m sideways hull surge bends a locked pipe root back and forth until fatigue cracks sever steel.",
                    }}
                    rightCard={{
                      eyebrow: "ELASTOMERIC FLEX-JOINT",
                      title: "1,125 t AT ±10° TILT",
                      statBadge: "RUBBER + SHIMS",
                      accent: "brass",
                      body: "Alternating vulcanized rubber pads and curved steel shims carry immense tension while flexing freely.",
                    }}
                    cutoutSrc="media/ep31/cutout_flex_joint.png"
                    cutoutWidth={330}
                    cutoutHeight={320}
                  />
                ),
              },
              {
                id: "ch04_b04_cad_tendons_flex",
                startFrame: g3[1],
                render: () => <TensionLegPlatformCad3D focus="tendons" />,
              },
              {
                id: "ch04_b04_dock_aerial_broll",
                startFrame: g3[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_15_vessel_dock_aerial.mp4"
                    imageSrc="media/ep31/broll_15_vessel_dock_aerial_poster.jpg"
                    fieldStamp="UPPER & LOWER FLEX-JOINTS ON EVERY TENDON PIPE"
                    loopVideo={false}
                    startFromSec={1.6}
                  >
                    <BrollStickerCallout
                      label="LAMINATED BEARING"
                      sublabel="1,125 t LOAD · ±10° SWING"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={180}
                      stickerSrc="media/ep31/cutout_flex_joint.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b04_caisson_lock_reprise",
                startFrame: g3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="ZERO-SLIP CLAY FOUNDATION"
                    headline="REVERSE SUCTION LOCKS THE BUCKET"
                    drawingNumber="BPE-31-23B"
                  >
                    <SuctionCaissonSeabedSim stage="uplift_lock" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Flex-Joint SplitFlap Console & Bridge to 1,800 m Elastic Wall */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_b05_flex_splitflaps",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SEABED & FLEX-JOINT HARDWARE"
                    headline="LOCKED IN MUD, FREE TO TILT 10°"
                    drawingNumber="BPE-31-24"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36, width: "100%", height: "100%" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 44, padding: "18px 36px", border: "1.5px dashed rgba(248,250,253,0.34)", borderRadius: 6, background: "rgba(10,31,58,0.42)" }}>
                        <Img src={staticFile("media/ep31/cutout_flex_joint.png")} style={{ width: 240, height: 240, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(6,11,21,0.48))" }} />
                        <div style={{ maxWidth: 680 }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.brass, letterSpacing: "0.1em", marginBottom: 8 }}>
                            SPHERICAL ELASTOMERIC BEARING // TOP &amp; BOTTOM ENDS
                          </div>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 42, fontWeight: 700, color: V10_COLORS.line, lineHeight: 1.05, marginBottom: 8 }}>
                            LAMINATED RUBBER + CURVED STEEL SHIMS
                          </div>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: "#E2E8F0", lineHeight: 1.35 }}>
                            Compresses rubber strictly between curved steel plates so 1,125 tons of pull pivots smoothly without tearing steel.
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 30, justifyContent: "center", alignItems: "center" }}>
                        <BlueprintSplitFlap label="OCEAN PRESS" fromValue="000 atm" toValue="150 atm" accent="brass" flipFrame={4} width={440} fontSize={56} />
                        <BlueprintSplitFlap label="PILE HOLD" fromValue="0,000 t" toValue="> 3,000 t" accent="brass" flipFrame={8} width={440} fontSize={56} />
                        <BlueprintSplitFlap label="FLEX TILT" fromValue="0°" toValue="±10°" accent="crimson" flipFrame={12} width={440} fontSize={56} />
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b05_suction_reprise_plate",
                startFrame: g4[1],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep31/plate_02_suction_pile.jpg"
                    fieldStamp="SUCTION CAISSONS MASTER 1,500 m — BUT WHAT ABOUT 3,000 m?"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE NEXT BARRIER"
                      value="1,800 m"
                      sublabel="WHERE STEEL TENDONS HIT ELASTIC RESONANCE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_b05_caisson_sim_reprise",
                startFrame: g4[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT: CHAPTER 05 // THE 1,800 m WALL"
                    headline="WHY TENSION LEGS STOP AT 1,800 m"
                    drawingNumber="BPE-31-24B"
                  >
                    <SuctionCaissonSeabedSim stage="uplift_lock" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_b05_seabed_reprise_broll",
                startFrame: g4[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep31/broll_10_seabed_ocean_floor.mp4"
                    imageSrc="media/ep31/broll_10_seabed_ocean_floor_poster.jpg"
                    fieldStamp="CHAPTER 05 NEXT · ZERO-ANCHOR DYNAMIC POSITIONING"
                    loopVideo={false}
                    startFromSec={0.6}
                  >
                    <BrollKineticStatPill
                      eyebrow="3,000 m SOLUTION"
                      value="DP3 THRUST"
                      sublabel="40 MW AZIMUTH PODS + 4 s SOUND PINGS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
