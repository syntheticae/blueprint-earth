import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MacroPortalZoom,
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
  BlueprintMapCanvas,
  RealWorldProofBeat,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp30Chapter } from "./ep30Data";
import { GuyedMastPinPivotSim } from "./Ep30Sims";

const TRANS = 16;

export const Ep30Chapter01: React.FC = () => {
  const ch = getEp30Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 4+3+4+4+4 = 19 shots (all <= 6.01s, >= 8 cuts in 0-30s, 6 first-use B-roll: 01..06)
  const g0 = buildShotGrid(seqDur[0], 4);
  const g1 = buildShotGrid(seqDur[1], 3);
  const g2 = buildShotGrid(seqDur[2], 4);
  const g3 = buildShotGrid(seqDur[3], 4);
  const g4 = buildShotGrid(seqDur[4], 4);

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
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: MacroPortalZoom Daylight Cold Open (Cycle-6 Step 2) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_macro_portal_open",
                startFrame: g0[0],
                render: () => (
                  <MacroPortalZoom
                    videoSrc="media/ep30/broll_01_red_white_mast.mp4"
                    imageSrc="media/ep30/broll_01_red_white_mast_poster.jpg"
                    metricBadge="629 m · NORTH DAKOTA"
                    headline="ZERO ANCHOR BOLTS AT THE BASE"
                    subline="KVLY-TV MAST • 3.0 m FACE • BALANCED ON ONE PIN"
                    accent={V10_COLORS.brass}
                  />
                ),
              },
              {
                id: "ch01_prairie_mast_plate",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep30/plate_01_kvly_prairie.jpg"
                    fieldStamp="BLANCHARD, NORTH DAKOTA · 629 m KVLY-TV MAST"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BASE ANCHOR BOLTS"
                      value="ZERO"
                      sublabel="FREE-ROCKING TAPERED STEEL PIVOT"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_lattice_climb_broll",
                startFrame: g0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_02_lattice_interior.mp4"
                    imageSrc="media/ep30/broll_02_lattice_interior_poster.jpg"
                    fieldStamp="INTERIOR LATTICE SPINE · 3.0 m TRIANGULAR FACE"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="TALLER THAN ONE WTC"
                      sublabel="629 m SPIRE · 392 t STEEL"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={180}
                      stickerSrc="media/ep30/cutout_ceramic_pin.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_height_bars",
                startFrame: g0[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="SPECIMEN 30 // EXTREME REACH"
                    headline="TALLER THAN SKYSCRAPERS ON 3 m LEGS"
                    drawingNumber="BPE-30-01"
                  >
                    <BlueprintBarChart
                      title="HEIGHT COMPARISON (METERS)"
                      width={1480}
                      height={620}
                      startFrame={0}
                      rowStaggerFrames={4}
                      barDurationFrames={14}
                      rows={[
                        { label: "EIFFEL TOWER", value: 330, displayValue: "330 m", tone: "cyan" },
                        { label: "ONE WTC (NYC)", value: 541, displayValue: "541 m", tone: "cyan" },
                        { label: "KVLY-TV (ND)", value: 629, displayValue: "629 m", tone: "brass" },
                        { label: "WARSAW MAST", value: 646, displayValue: "646 m", tone: "crimson" },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={splitShutterReveal()} />

        {/* BEAT 02: 200:1 Drinking Straw Aspect Ratio + World Map */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_ridge_mast_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_03_ridge_broadcast_mast.mp4"
                    imageSrc="media/ep30/broll_03_ridge_broadcast_mast_poster.jpg"
                    fieldStamp="SLENDER BROADCAST MAST · OPEN-AIR LATTICE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="ASPECT RATIO"
                      value=">200 : 1"
                      sublabel="LIKE A DRINKING STRAW IN A GALE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_straw_compare",
                startFrame: g1[1],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="SLENDERNESS PARADOX"
                    headline="A 629 m DRINKING STRAW IN WIND"
                    drawingNumber="BPE-30-02A"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "KVLY-TV TRIANGLE",
                      title: "3.0 m WIDE · 629 m TALL",
                      statBadge: ">200 : 1 RATIO",
                      accent: "brass",
                      body: "Barely wide enough inside for a cramped two-person maintenance lift climbing half a kilometer skyward.",
                    }}
                    rightCard={{
                      eyebrow: "HUMAN SCALE ANALOG",
                      title: "STRAW IN A HURRICANE",
                      statBadge: "60 WINTERS",
                      accent: "crimson",
                      body: "Balancing a hollow plastic straw upright on your concrete driveway through 160 km/h gales with zero base bolts.",
                    }}
                    cutoutSrc="media/ep30/cutout_ceramic_pin.png"
                    cutoutWidth={330}
                    cutoutHeight={300}
                    connectorLabel="200:1"
                  />
                ),
              },
              {
                id: "ch01_global_masts_map",
                startFrame: g1[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="FIELD SITES // TWO RECORD GIANTS"
                    headline="NORTH DAKOTA & CENTRAL POLAND"
                    drawingNumber="BPE-30-02"
                  >
                    <BlueprintMapCanvas
                      center={[-38, 46]}
                      scale={360}
                      pins={[
                        {
                          name: "KVLY-TV · 629 m",
                          lon: -97.28,
                          lat: 47.34,
                          tag: "STEEL PIN · 1963",
                          accent: true,
                        },
                        {
                          name: "WARSAW · 646 m",
                          lon: 19.8,
                          lat: 52.37,
                          tag: "ALUMINA PIN · 2 MW",
                          accent: true,
                        },
                      ]}
                      arcs={[
                        {
                          from: [-97.28, 47.34],
                          to: [19.8, 52.37],
                          label: "SHARED ZERO-BOLT PHYSICS",
                          accent: true,
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={whipPanSlide({ direction: "left" })} />

        {/* BEAT 03: Base Tapered Cone + Ceramic Pivot Macro */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_aerial_spire_broll",
                startFrame: g2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_04_tall_tower_aerial.mp4"
                    imageSrc="media/ep30/broll_04_tall_tower_aerial_poster.jpg"
                    fieldStamp="SLENDER BROADCAST TOWER · OPEN HORIZON"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BUILT IN 1963"
                      value="30 DAYS"
                      sublabel="392 t STEEL STACKED SKYWARD"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_base_pivot_plate",
                startFrame: g2[1],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep30/plate_02_base_pivot_macro.jpg"
                    fieldStamp="TAPERED STEEL CONE · GLAZED CERAMIC BASE INSULATOR"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="LIVE AM RADIATORS"
                      value="CERAMIC PIN"
                      sublabel="STEEL CONE ON GLAZED PORCELAIN"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_splitflap_specs",
                startFrame: g2[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="GROUND-LEVEL ANATOMY"
                    headline="392 TONS ON ONE TAPERED POINT"
                    drawingNumber="BPE-30-03"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36, width: "100%", height: "100%" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 44, padding: "18px 36px", border: "1.5px dashed rgba(248,250,253,0.34)", borderRadius: 6, background: "rgba(10,31,58,0.42)" }}>
                        <Img src={staticFile("media/ep30/cutout_ceramic_pin.png")} style={{ width: 250, height: 250, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(6,11,21,0.48))" }} />
                        <div style={{ maxWidth: 680 }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.brass, letterSpacing: "0.1em", marginBottom: 8 }}>
                            TAPERED CONE BASE SPECIMEN // BLANCHARD, ND
                          </div>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 44, fontWeight: 700, color: V10_COLORS.line, lineHeight: 1.05, marginBottom: 10 }}>
                            ALL 3 TUBULAR LEGS CONVERGE TO ONE HINGED PIN
                          </div>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: "#E2E8F0", lineHeight: 1.35 }}>
                            Zero anchor bolts, zero welded flange plates — pure downward axial load transferred straight into concrete.
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 30, justifyContent: "center", alignItems: "center" }}>
                        <BlueprintSplitFlap label="MAST HEIGHT" fromValue="000 m" toValue="629 m" accent="brass" flipFrame={4} width={440} fontSize={58} />
                        <BlueprintSplitFlap label="STEEL MASS" fromValue="000 t" toValue="392 t" accent="brass" flipFrame={8} width={440} fontSize={58} />
                        <BlueprintSplitFlap label="BASE BOLTS" fromValue="24" toValue="ZERO" accent="crimson" flipFrame={12} width={440} fontSize={58} />
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_golden_plain_broll",
                startFrame: g2[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_05_golden_mast_plain.mp4"
                    imageSrc="media/ep30/broll_05_golden_mast_plain_poster.jpg"
                    fieldStamp="OPEN PRAIRIE BROADCAST SPIRE · WIND HUM"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      label="FEEL THE STEEL HUM"
                      sublabel="600 m WIND VIBRATION AT THE PIER"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={180}
                      stickerSrc="media/ep30/cutout_ceramic_pin.png"
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={blueprintFoldReveal()} />

        {/* BEAT 04: Why Engineers Never Bolt It Rigidly */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_pin_teaser_sim",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="STRUCTURAL PARADOX"
                    headline="WHY RIGID CONCRETE BOLTS FAIL"
                    drawingNumber="BPE-30-04"
                  >
                    <GuyedMastPinPivotSim mode="pinned_hinge" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_profile_sky_broll",
                startFrame: g3[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep30/broll_06_mast_profile_sky.mp4"
                    imageSrc="media/ep30/broll_06_mast_profile_sky_poster.jpg"
                    fieldStamp="DELIBERATE HINGE DESIGN · 30-DAY ERECTION"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="NOT A SHORTCUT"
                      value="BY DESIGN"
                      sublabel="LOCKING THE BASE SNAPS THE MAST"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={180}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_bolted_warning_sim",
                startFrame: g3[2],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="THE ANKLE-SNAP TRAP"
                    headline="RIGID BOLTS TRAP 180 MN·m TORQUE"
                    drawingNumber="BPE-30-05"
                  >
                    <GuyedMastPinPivotSim mode="bolted_cantilever" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_bridge_compare",
                startFrame: g3[3],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="TWO BASE ARCHITECTURES"
                    headline="BOLTED TRAP vs FREE-ROCKING PIN"
                    drawingNumber="BPE-30-05B"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "NAIVE RIGID BASE",
                      title: "WELDED TO BEDROCK",
                      statBadge: "SNAPS IN GALE",
                      debunked: true,
                      accent: "crimson",
                      body: "Forces 600 m of sideways wind drag straight into bottom anchor bolts and narrow 3 m steel tubes.",
                    }}
                    rightCard={{
                      eyebrow: "ENGINEERED HINGE",
                      title: "SINGLE TAPERED PIN",
                      statBadge: "ZERO MOMENT",
                      accent: "brass",
                      body: "Rocks smoothly through gusts so zero overturning torque ever enters the concrete pier below.",
                    }}
                    cutoutSrc="media/ep30/cutout_ceramic_pin.png"
                    cutoutWidth={330}
                    cutoutHeight={300}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition timing={linearTiming({ durationInFrames: TRANS })} presentation={matchCutZoom()} />

        {/* BEAT 05: Bridge Into Chapter 02 Cantilever Physics */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_bridge_specs",
                startFrame: g4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="NEXT: CHAPTER 02 // CANTILEVER FAILURE"
                    headline="180 MN·m WIND TORQUE AT GROUND LEVEL"
                    drawingNumber="BPE-30-06"
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36, width: "100%", height: "100%" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 44, padding: "18px 36px", border: "1.5px dashed rgba(248,250,253,0.34)", borderRadius: 6, background: "rgba(10,31,58,0.42)" }}>
                        <Img src={staticFile("media/ep30/cutout_johnny_ball.png")} style={{ width: 280, height: 170, objectFit: "contain", filter: "drop-shadow(0 14px 20px rgba(6,11,21,0.48))" }} />
                        <div style={{ maxWidth: 680 }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.brass, letterSpacing: "0.1em", marginBottom: 8 }}>
                            CANTILEVER BENDING vs ZERO-MOMENT PIVOT
                          </div>
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 42, fontWeight: 700, color: V10_COLORS.line, lineHeight: 1.05 }}>
                            WHY RIGID ANCHOR BOLTS MULTIPLY WIND DAMAGE
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 30, justifyContent: "center", alignItems: "center" }}>
                        <BlueprintSplitFlap label="BOLTED BASE" fromValue="0 MN·m" toValue="180 MN·m" accent="crimson" flipFrame={4} width={440} fontSize={58} />
                        <BlueprintSplitFlap label="PINNED BASE" fromValue="180 MN·m" toValue="0 MN·m" accent="brass" flipFrame={8} width={440} fontSize={58} />
                        <BlueprintSplitFlap label="MAST WIDTH" fromValue="629 m" toValue="3.0 m" accent="brass" flipFrame={12} width={440} fontSize={58} />
                      </div>
                    </div>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_bridge_plate",
                startFrame: g4[1],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="WIND EQUATIONS"
                    headline="WHY STIFFNESS BECOMES FATAL"
                    drawingNumber="BPE-30-07"
                  >
                    <GuyedMastPinPivotSim mode="bolted_cantilever" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_bridge_roadmap",
                startFrame: g4[2],
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="FOUR-PART PHYSICS BREAKDOWN"
                    headline="PIN, PORCELAIN, GUY WEB & TORQUE LOCK"
                    drawingNumber="BPE-30-07B"
                    rightRevealStartFrame={6}
                    leftCard={{
                      eyebrow: "GROUND ZERO",
                      title: "HINGE + 500 MPa CERAMIC",
                      statBadge: "ZERO MOMENT",
                      accent: "brass",
                      body: "Delete base bending torque, then squeeze glazed alumina porcelain strictly in pure vertical compression.",
                    }}
                    rightCard={{
                      eyebrow: "SKYWARD BRACING",
                      title: "64× EULER + STAR ARMS",
                      statBadge: "120° WEB",
                      accent: "brass",
                      body: "Pre-tensioned cable rings slice the column into 75 m spans while crown outriggers lock out spin.",
                    }}
                    cutoutSrc="media/ep30/cutout_johnny_ball.png"
                    cutoutWidth={330}
                    cutoutHeight={220}
                    connectorLabel="+"
                  />
                ),
              },
              {
                id: "ch01_bridge_hinge_final",
                startFrame: g4[3],
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="CHAPTER 02 // NEXT"
                    headline="INSIDE THE CANTILEVER SNAP ZONE"
                    drawingNumber="BPE-30-08"
                  >
                    <GuyedMastPinPivotSim mode="pinned_hinge" />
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
