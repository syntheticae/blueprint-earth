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
} from "../../components/v10";
import { BlueprintMarkerAnnotate, BlueprintSpecCard } from "../../components/v11";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import timelineRaw from "../../data/ep43_timeline.json";
import { buildShotGrid, createEp43TimelineHelpers } from "./ep43Data";
import { ClimbingCollarCad3D } from "./Ep43Cad3D";
import { ClimbingCageJackingSim } from "./Ep43Sims";
import { EP43_SPECIMEN_STAGES, renderEp43SpecimenSvg } from "./Ep43Specimen";

const TRANS = 16;
const { getEp43Chapter } = createEp43TimelineHelpers(timelineRaw);

export const Ep43Chapter03: React.FC = () => {
  const ch = getEp43Chapter("ch03");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 6 native beats -> 5 transitions (3+4+3+4+2+5 = 21 shots; max hold 6.87s <= 7.0s)
  // 7 live B-roll clips: 5 1st-use (startFromSec=0: b09, b10, b11, b12, b19) + 2 2nd-use from Ch01 (startFromSec=1.0, <=4.8s: b04, b01)
  // ZERO overlap with Ch02 or Ch04!
  const g0 = buildShotGrid(seqDur[0] ?? 449, 3);
  const g2 = buildShotGrid(seqDur[2] ?? 429, 3);
  const g3 = buildShotGrid(seqDur[3] ?? 625, 4);
  const g4 = buildShotGrid(seqDur[4] ?? 411, 2);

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
          { file: "audio/sfx/metal_clank.wav", startFrame: (seqDur[0] ?? 449) + (seqDur[1] ?? 648) + g2[1] - TRANS * 2, durationFrames: 30, volume: 0.13 },
          {
            file: "audio/sfx/breaker_snap.wav",
            startFrame: (seqDur[0] ?? 449) + (seqDur[1] ?? 648) + (seqDur[2] ?? 429) + (seqDur[3] ?? 625) + g4[0] - TRANS * 4,
            durationFrames: 30,
            volume: 0.13,
          },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Telescoping Hydraulic Climbing Collar Under the Glass Cab + SpecimenSpine Stage 1 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0] ?? 449}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b01_lattice_boom_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_09.mp4"
                    imageSrc="media/ep43/broll_09_poster.jpg"
                    fieldStamp="CLIMBING SLEEVE UNDER CAB · SLIGHTLY WIDER THAN THE 2 m MAST"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep43/cutout_climbing_collar.png"
                      label="CLIMBING ENGINE"
                      sublabel="SLEEVE BELOW CAB"
                      position="bottom-right"
                      startFrame={2}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b01_specimen_s1",
                startFrame: g0[1],
                render: () => (
                  <SpecimenSpine
                    specimenCode="BPE-43"
                    specimenName="SELF-CLIMBING TOWER CRANE"
                    stages={EP43_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.72}
                    renderSpecimenSvg={renderEp43SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch03_b01_collar_cad",
                startFrame: g0[2],
                render: () => <ClimbingCollarCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Zero-Moment Seesaw Balance — 4 t Block at 38 m Cancels 20 t Counter-Jib to 0.0 MN·m */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1] ?? 648}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b02_overhead_hoist_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_12.mp4"
                    imageSrc="media/ep43/broll_12_poster.jpg"
                    fieldStamp="STEP ONE · PARK ONE MAST ON SIDE RAIL · TROLLEY 4 t OUT TO 38 m"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="STEP 1 · ZERO-MOMENT TRIM"
                      value={"4\u00A0t @ 38\u00A0m"}
                      sublabel={"PULLS +1.5\u00A0MN·m FORWARD TO CANCEL REAR BALLAST"}
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b02_balance_unbolt_sim",
                startFrame: 174,
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="KNIFE-EDGE SEESAW TRIM"
                    headline={"4\u00A0t AT 38\u00A0m CANCELS −1.5\u00A0MN·m TO 0"}
                    drawingNumber="BPE-43-20"
                    tone="cyanotype"
                  >
                    <ClimbingCageJackingSim mode="balance_unbolt" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b02_balance_versus",
                startFrame: 348,
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="ZERO-MOMENT EQUILIBRIUM EQUATION"
                    headline={"4\u00A0t @ 38\u00A0m vs 20\u00A0t COUNTER-JIB"}
                    drawingNumber="BPE-43-21"
                    tone="obsidian-lab"
                    rightRevealStartFrame={5}
                    cutoutSrc="media/ep43/cutout_mast_section.png"
                    leftCard={{
                      eyebrow: "FRONT BALANCE LOAD (38\u00A0m OUT)",
                      title: "4-TON MAST SECTION ON HOOK",
                      statBadge: "+1.5\u00A0MN·m",
                      accent: "brass",
                      body: "Hanging a 4-ton steel lattice block 38 meters out along the boom creates an exact +1.5 MN·m forward moment.",
                    }}
                    rightCard={{
                      eyebrow: "REAR COUNTER-JIB BALLAST",
                      title: "20-TON CONCRETE SLABS = 0.0\u00A0MN·m",
                      statBadge: "NET 0.0\u00A0MN·m",
                      accent: "brass",
                      body: "Opposite torques cancel dead to zero so the 80-ton crane head floats level on its collar with zero backward pitch.",
                    }}
                  />
                ),
              },
              {
                id: "ch03_b02_twin_cranes_reuse",
                startFrame: 504,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_04.mp4"
                    imageSrc="media/ep43/broll_04_poster.jpg"
                    fieldStamp="PERFECT ZERO-MOMENT EQUILIBRIUM · READY FOR MID-AIR UNBOLTING"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="NET TOWER TORQUE"
                      value={"0.0\u00A0MN·m"}
                      sublabel="80-TON HEAD BALANCED ON A KNIFE EDGE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={2}
                      durationFrames={142}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Mid-Air Unbolting — 4 Corner Pins Knocked Out */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2] ?? 429}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b03_pin_knockout_sim",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="COLLAR CATWALK · ZERO-TORQUE WINDOW"
                    headline="KNOCK OUT ALL 4 CORNER MAST PINS"
                    drawingNumber="BPE-43-22"
                    tone="obsidian-lab"
                  >
                    <ClimbingCageJackingSim mode="balance_unbolt" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b03_ironworkers_broll",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_11.mp4"
                    imageSrc="media/ep43/broll_11_poster.jpg"
                    fieldStamp="IRONWORKERS AT ELEVATION · KNOCKING OUT ALL 4 CORNER PINS"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="STRUCTURAL DETACHMENT"
                      value="4 PINS OUT"
                      sublabel="SLEWING DECK COMPLETELY UNBOLTED FROM MAST"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b03_unbolted_warning_card",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HIGH-TENSION UNBOLTED STATE"
                    headline="UNBOLTED OFF ITS OWN STEEL TOWER"
                    drawingNumber="BPE-43-23"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep43/cutout_climbing_collar.png")}
                        style={{ width: 340, height: 320, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard
                          eyebrow="ZERO STRUCTURAL BOLTS"
                          title={"80\u00A0t FLOATING FREE IN MID-AIR"}
                          statBadge="0 PINS LOCKED"
                          accent="crimson"
                          width={580}
                          revealStartFrame={0}
                          staggerFrames={0}
                        >
                          With all four corner pins knocked free, the slewing deck is no longer bolted to its own tower — held upright strictly by balance and collar guides.
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", top: 14, right: 14, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="x-slash" placement="corner-badge" width={88} height={70} startFrame={4} />
                        </div>
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Single 300-bar / 20 cm Hydraulic Ram (96 Tons Thrust) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3] ?? 625}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b04_hydraulic_ram_broll",
                startFrame: g3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_10.mp4"
                    imageSrc="media/ep43/broll_10_poster.jpg"
                    fieldStamp="300 bar HYDRAULIC CIRCUIT · CHROME PISTON BARELY 20 cm WIDE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ONE VERTICAL CYLINDER"
                      value={"300\u00A0bar"}
                      sublabel={"20\u00A0cm DINNER-PLATE PISTON DELIVERS 96\u00A0t THRUST"}
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b04_pressure_thrust_flap",
                startFrame: g3[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="PASCAL HYDRAULIC MULTIPLICATION"
                    headline={"ONE 20\u00A0cm RAM LIFTS 96\u00A0TONS UP"}
                    drawingNumber="BPE-43-24"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep43/cutout_climbing_collar.png")}
                        style={{ width: 340, height: 320, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="HYDRAULIC THRUST"
                        fromValue={"300\u00A0bar"}
                        toValue={"96\u00A0TONS"}
                        flipFrame={2}
                        accent="brass"
                        width={430}
                        fontSize={60}
                      />
                      <BlueprintSpecCard
                        eyebrow="20-MINUTE LIFT WINDOW"
                        title="DINNER-PLATE PISTON BEATS 80 t"
                        statBadge={"20\u00A0cm BORE"}
                        accent="brass"
                        width={440}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Pressurized to 300 bar, a single chrome rod barely 20 centimeters across drives 96 tons of upward thrust — lifting the 80-ton cab cleanly.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b04_collar_cutaway_cad",
                startFrame: g3[2],
                render: () => <ClimbingCollarCad3D />,
              },
              {
                id: "ch03_b04_ram_jacking_sim",
                startFrame: g3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="HYDRAULIC HOIST PHASE"
                    headline={"300\u00A0bar OIL HOISTS THE 80\u00A0t CAB"}
                    drawingNumber="BPE-43-25"
                    tone="obsidian-lab"
                  >
                    <ClimbingCageJackingSim mode="jack_insert" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: The Unbolted 3.5 m Mid-Air Spine Void (Obsidian-Lab Climax Tension) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4] ?? 411}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b05_midair_void_sim",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CLIMBING LUGS LATCH LADDER RUNGS"
                    headline={"3.5\u00A0m EMPTY VOID IN THE SPINE"}
                    drawingNumber="BPE-43-26"
                    tone="obsidian-lab"
                  >
                    <ClimbingCageJackingSim mode="jack_insert" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b05_void_gap_flap",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="OPEN AIR THROUGH THE TOWER CORE"
                    headline={"3.5\u00A0m GAP BENEATH OPERATOR BOOTS"}
                    drawingNumber="BPE-43-27"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep43/cutout_mast_section.png")}
                        style={{ width: 350, height: 300, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="OPEN SPINE VOID"
                        fromValue={"0.0\u00A0m"}
                        toValue={"3.5\u00A0m GAP"}
                        flipFrame={2}
                        accent="crimson"
                        width={430}
                        fontSize={58}
                      />
                      <BlueprintSpecCard
                        eyebrow="STROKE BY STROKE"
                        title="STEEL LUGS CLIMB MAST RUNGS"
                        statBadge={"3.5\u00A0m LIFT"}
                        accent="crimson"
                        width={440}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        Climbing lugs step up ladder rungs on the tower as the hydraulic ram opens a 3.5-meter hollow gap straight through the spine.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 06: Slide Mast Section In, Lock 8 Tapered Pins, 5 Cycles = 17.5 m + Hurricane Bridge */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5] ?? 833}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_b06_hoist_climb_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_19.mp4"
                    imageSrc="media/ep43/broll_19_poster.jpg"
                    fieldStamp="SIDE MONORAIL INSERTION · FRESH LATTICE MAST SLIDES INTO VOID"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep43/cutout_mast_section.png"
                      label="8 TAPERED PINS"
                      sublabel="4 BOT + 4 TOP"
                      position="bottom-right"
                      startFrame={2}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_b06_slide_pin_sim",
                startFrame: 174,
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SIDE RAIL -> SPINE LOCK"
                    headline="SLIDE MAST IN · LOCK 8 TAPERED PINS"
                    drawingNumber="BPE-43-28"
                    tone="cyanotype"
                  >
                    <ClimbingCageJackingSim mode="jack_insert" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b06_five_cycles_flap",
                startFrame: 348,
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CALM AFTERNOON CLIMBING CADENCE"
                    headline={"5 CYCLES = 17.5\u00A0m IN ONE AFTERNOON"}
                    drawingNumber="BPE-43-29"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep43/cutout_mast_section.png")}
                        style={{ width: 350, height: 300, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSplitFlap
                        label="5 AFTERNOON CYCLES"
                        fromValue={"3.5\u00A0m"}
                        toValue={"17.5\u00A0m"}
                        flipFrame={2}
                        accent="brass"
                        width={420}
                        fontSize={64}
                      />
                      <BlueprintSpecCard
                        eyebrow="RE-PINNED SOLID"
                        title="4 BOTTOM + 4 TOP TAPERED PINS"
                        statBadge="8 PINS HOME"
                        accent="brass"
                        width={440}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        The ram eases the 80-ton deck onto fresh steel, ironworkers hammer eight tapered pins home, and five cycles raise the crane nearly 18 meters.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b06_hurricane_bridge_card",
                startFrame: 522,
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT · WHEN A HURRICANE STRIKES"
                    headline={"150\u00A0km/h GALE · THE BRAKE TRAP"}
                    drawingNumber="BPE-43-30"
                    tone="obsidian-lab"
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
                      <Img
                        src={staticFile("media/ep43/cutout_slewing_ring.png")}
                        style={{ width: 390, height: 270, objectFit: "contain", filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.68))" }}
                      />
                      <BlueprintSpecCard
                        eyebrow="STORM SURVIVAL PARADOX"
                        title="LOCKING BRAKES SNAPS THE LEVER"
                        statBadge={"150\u00A0km/h WIND"}
                        accent="crimson"
                        width={580}
                        revealStartFrame={0}
                        staggerFrames={0}
                      >
                        When a 150-kilometer-per-hour hurricane slams that exposed 70-meter steel lever, clamping the brakes turns into the fastest way to snap it.
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_b06_highrise_crane_reuse",
                startFrame: 690,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep43/broll_01.mp4"
                    imageSrc="media/ep43/broll_01_poster.jpg"
                    fieldStamp="EXPOSED 70 m BOOM AT 200 m · HOW IT SURVIVES 150 km/h GALES"
                    loopVideo={false}
                    startFromSec={1.0}
                  >
                    <BrollKineticStatPill
                      eyebrow="OPEN LOOP · STORM PHYSICS"
                      value={"150\u00A0km/h"}
                      sublabel="WHY OPERATORS MUST RELEASE THE SLEWING BRAKES"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={2}
                      durationFrames={142}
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
