import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import {
  BlueprintUnfoldStage,
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintCompareBeat,
  BlueprintMapCanvas,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  DimensionLine,
  DrawOnPath,
  ForceVector,
  MechanismPanel,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp18Chapter } from "./ep18Data";
import { PisaHollowCylinderCad3D } from "./Ep18Cad3D";
import { PanconeSoilStrataSim } from "./Ep18Sims";
import { EP18_SPECIMEN_STAGES, renderEp18SpecimenSvg } from "./Ep18Specimen";

const TRANS = 16;

export const Ep18Chapter01: React.FC = () => {
  const ch = getEp18Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  const b0 = buildShotGrid(seqDur[0], 6);
  const b1 = buildShotGrid(seqDur[1], 4);
  const b3 = buildShotGrid(seqDur[3], 4);
  const b4 = buildShotGrid(seqDur[4], 2);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmFile={ch.bgmFile}
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/blueprint_unfold.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/caliper_click.wav", startFrame: b0[2], durationFrames: 34, volume: 0.14 },
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + b1[1], durationFrames: 42, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Signature BlueprintUnfoldStage daylight cold open + rapid 0-30s hook */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_blueprint_unfold_open",
                startFrame: b0[0],
                render: () => (
                  <BlueprintUnfoldStage
                    videoSrc="media/ep18/broll_01_pisa_tower_4k.mp4"
                    imageSrc="media/ep18/broll_01_poster.jpg"
                    lightingMode="daylight"
                    code="SPECIMEN PISA-1173 // 58.36 M CAMPANILE"
                    headline="14,500 TONS ON 3M OF MUD"
                    subline="PUSHING IT UP SHATTERS STONE • DIGGING UNDER SAVED IT"
                    schematicPath="M 1030 920 L 1285 920 L 1355 150 L 1100 150 Z"
                    schematicPaths={[
                      "M 1030 920 L 1285 920 L 1355 150 L 1100 150 Z",
                      "M 1065 740 L 1320 740 M 1082 540 L 1337 540 M 1098 340 L 1353 340",
                    ]}
                  />
                ),
              },
              {
                id: "ch01_piazza_sticker_broll",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_02_pisa_piazza_4k.mp4"
                    imageSrc="media/ep18/broll_02_poster.jpg"
                    fieldStamp="PIAZZA DEI MIRACOLI • 850 YEARS TILTING"
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep18/cutout_pisa_tower_3d.png"
                      label="14,500-TON HOLLOW TUBE"
                      sublabel="5.5° PEAK LEAN • 0 COLLAPSE"
                      position="bottom-right"
                      startFrame={6}
                      durationFrames={130}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_paradox_split_compare",
                startFrame: b0[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THE RESCUE PARADOX"
                    headline="PUSH LOW = SHATTER • DIG HIGH = SAVE"
                    drawingNumber="CMP 18-00"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 60, width: "100%", justifyContent: "center" }}>
                      <BlueprintSpecCard eyebrow="INSTINCTIVE FIX · FATAL" title="PUSH LOW SOUTH EDGE" width={620} accent="crimson">
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 56, fontWeight: 700, color: V10_COLORS.crimsonText }}>
                          CRUSHES BRITTLE MARBLE
                        </div>
                        <div style={{ marginTop: 12, fontFamily: V10_FONTS.mono, fontSize: 17, color: V10_COLORS.line }}>
                          800-YEAR MORTAR CORE CANNOT SURVIVE JACK LOADS
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard eyebrow="ENGINEERED FIX · PROVEN" title="SCOOP UNDER HIGH NORTH" width={620} accent="brass">
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 56, fontWeight: 700, color: V10_COLORS.brass }}>
                          GRAVITY SETTLES IT BACK
                        </div>
                        <div style={{ marginTop: 12, fontFamily: V10_FONTS.mono, fontSize: 17, color: V10_COLORS.line }}>
                          41 PIPES PULLED THE TOP BACK 45 CENTIMETERS
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_hollow_ring_blueprint",
                startFrame: b0[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-01 // HOLLOW SECTION"
                    eyebrow="COUNTERINTUITIVE RESCUE"
                    headline="THEY DUG UNDER THE HIGH SIDE, NOT THE LOW"
                    mechanismPanel={
                      <MechanismPanel
                        eyebrow="TOWER MASS SPEC"
                        title="CAMPANILE SHELL"
                        position="bottom-right"
                        metrics={[
                          { label: "TOTAL WEIGHT", value: "14,500 T" },
                          { label: "BASE WIDTH", value: "15.5 M" },
                          { label: "FOUNDATION DEPTH", value: "3.0 M", accent: true },
                        ]}
                      />
                    }
                  >
                    <svg viewBox="0 0 1240 600" style={{ width: "100%", height: "100%" }}>
                      {/* Full-width ground datum & foundation ring cutaway */}
                      <rect x={80} y={390} width={1080} height={160} fill="rgba(10,45,96,0.52)" stroke="rgba(248,250,253,0.34)" strokeWidth={1.6} />
                      <DrawOnPath d="M 80 390 L 1160 390" startFrame={0} durFrames={18} weight="hero" color={V10_COLORS.line} />
                      {/* Tilted hollow marble cylinder cutaway */}
                      <g transform="translate(560, 405) rotate(6)">
                        <rect x={-120} y={-8} width={240} height={32} fill="rgba(31,108,194,0.86)" stroke={V10_COLORS.line} strokeWidth={2.8} />
                        <rect x={-86} y={-330} width={172} height={322} fill="rgba(31,108,194,0.62)" stroke={V10_COLORS.line} strokeWidth={2.8} />
                        <rect x={-38} y={-324} width={76} height={316} fill="rgba(10,45,96,0.82)" stroke={V10_COLORS.brass} strokeWidth={2} strokeDasharray="7 5" />
                        {[0, 1, 2, 3, 4, 5].map((tier) => (
                          <line key={tier} x1={-86} y1={-54 - tier * 48} x2={86} y2={-54 - tier * 48} stroke={V10_COLORS.line} strokeWidth={1.8} />
                        ))}
                      </g>
                      {/* High north excavation target arrows */}
                      <ForceVector x1={230} y1={485} x2={455} y2={425} label="REMOVE CLAY HERE (HIGH SIDE)" startFrame={8} />
                      <ForceVector x1={880} y1={270} x2={710} y2={285} label="PUSHING LOW SIDE CRACKS STONE" accent startFrame={12} />
                      <DimensionLine x1={430} y1={450} x2={690} y2={450} label="19.58 M RING FOOTING" offset={32} startFrame={10} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_marble_macro_loupe",
                startFrame: b0[4],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep18/plate_pisa_marble_crack_macro.jpg"
                    fieldStamp="CARRARA MARBLE MASONRY • 2.44 M BASE WALL"
                    loupe={{
                      targetX: 0.68,
                      targetY: 0.72,
                      loupeX: 0.28,
                      loupeY: 0.42,
                      loupeRadius: 155,
                      zoom: 2.3,
                      label: "BRITTLE MORTAR CRACKS",
                      accent: EDITORIAL.signalCrimson,
                    }}
                  />
                ),
              },
              {
                id: "ch01_300yr_promise_blueprint",
                startFrame: b0[5],
                cutAccent: "flash",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-01B // STABILITY MARGIN"
                    eyebrow="TWO HIDDEN ENGINEERING TRUTHS"
                    headline="THE SAME SOFT CLAY NEARLY KILLED — AND SAVED IT"
                    tone="deep-lab"
                  >
                    <svg viewBox="0 0 1240 600" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 100 440 L 1140 440" startFrame={0} durFrames={16} weight="hero" color={V10_COLORS.line} />
                      <rect x={120} y={440} width={1000} height={110} fill="rgba(245,200,75,0.14)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
                      <text x={620} y={505} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.brass}>
                        30 METERS OF SOFT MARINE PANCONE CLAY
                      </text>
                      <g transform="translate(620, 440) rotate(5.0)">
                        <rect x={-78} y={-330} width={156} height={330} fill="rgba(31,108,194,0.62)" stroke={V10_COLORS.line} strokeWidth={2.8} />
                      </g>
                      <ForceVector x1={260} y1={240} x2={520} y2={265} label="5.5° PEAK COLLAPSE CLIFF" accent startFrame={6} />
                      <ForceVector x1={980} y1={240} x2={720} y2={265} label="4 EARTHQUAKES SURVIVED" startFrame={10} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Banana spine + SpecimenSpine Stage 0 + Tuscany Map + War Pause */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_cathedral_wide_broll",
                startFrame: b1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_03_pisa_cathedral_hd.mp4"
                    imageSrc="media/ep18/broll_03_poster.jpg"
                    fieldStamp="BANANA-SHAPED SPINE • CARVED IN MARBLE"
                  />
                ),
              },
              {
                id: "ch01_specimen_stage0",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="PISA-1173"
                    specimenName="14,500-TON MARBLE CAMPANILE"
                    stages={EP18_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.35}
                    renderSpecimenSvg={renderEp18SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch01_tuscany_quarry_map",
                startFrame: b1[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintMapCanvas
                    eyebrow="MEDIEVAL TUSCAN CORRIDOR • AUGUST 1173"
                    title="CARRARA MARBLE HAULED TO ARNO MARSHLAND"
                    center={[10.55, 43.75]}
                    scale={4800}
                    pins={[
                      { name: "Pisa Cathedral Sq.", lon: 10.3966, lat: 43.723, tag: "+3 M ESTUARY SILT", accent: true, revealFrame: 4 },
                      { name: "Carrara Quarries", lon: 10.102, lat: 44.08, tag: "WHITE MARBLE", revealFrame: 16 },
                      { name: "Florence Rival", lon: 11.2558, lat: 43.7696, tag: "100-YR WAR PAUSE", revealFrame: 28 },
                    ]}
                    arcs={[
                      { from: [10.102, 44.08], to: [10.3966, 43.723], label: "55 KM MARBLE ROUTE", startFrame: 18, durationFrames: 34 },
                    ]}
                  />
                ),
              },
              {
                id: "ch01_war_pause_compare",
                startFrame: b1[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ACCIDENTAL MEDIEVAL RESCUE"
                    headline="A 100-YEAR WAR PAUSE HARDENED THE CLAY"
                    drawingNumber="CMP 18-00B"
                    tone="lit-drafting"
                  >
                    <BlueprintSpecCard eyebrow="1178 TO 1272 CONSTRUCTION HALT" title="CLAY CONSOLIDATED UNDER HALF THE WEIGHT" width={1040} accent="brass">
                      <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 58, fontWeight: 700, color: V10_COLORS.brass }}>
                        FINISHED IN ONE SHOT = INSTANT COLLAPSE
                      </div>
                      <div style={{ marginTop: 14, fontFamily: V10_FONTS.mono, fontSize: 18, color: V10_COLORS.line }}>
                        A CENTURY OF WARS LET PORE WATER DRAIN &amp; STIFFEN THE MUD
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: August 1173 coastal plain launch */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_tuscany_plain_broll",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_04_tuscany_aerial_4k.mp4"
                    imageSrc="media/ep18/broll_04_poster.jpg"
                    fieldStamp="AUGUST 9, 1173 • TUSCAN COASTAL PLAIN"
                  >
                    <BrollKineticStatPill
                      eyebrow="CONSTRUCTION LAUNCH"
                      value="AUGUST 9, 1173"
                      sublabel="14,500-TON MARBLE SHELL ON SOFT ESTUARY SILT"
                      position="bottom-right"
                      accent="brass"
                      startFrame={14}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Hollow cylinder architecture + 3D CAD + 3m trench mismatch */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_marble_columns_broll",
                startFrame: b3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_05_marble_columns_4k.mp4"
                    imageSrc="media/ep18/broll_05_poster.jpg"
                    fieldStamp="OUTER MARBLE + MORTAR-RUBBLE CORE"
                  />
                ),
              },
              {
                id: "ch01_hollow_cad_3d",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => <PisaHollowCylinderCad3D />,
              },
              {
                id: "ch01_mass_vs_trench_compare",
                startFrame: b3[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="STRUCTURAL SCALE MISMATCH"
                    headline="70 FREIGHT CARS ON A 3-METER RING"
                    drawingNumber="CMP 18-01"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 64, alignItems: "stretch", width: "100%", justifyContent: "center" }}>
                      <BlueprintSpecCard eyebrow="SUPERSTRUCTURE LOAD" title="14,500 METRIC TONS" width={640} accent="brass">
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 66, fontWeight: 700, color: V10_COLORS.brass, lineHeight: 1.0 }}>
                          58.36 M TALL • 2.44 M WALLS
                        </div>
                        <div style={{ marginTop: 14, fontFamily: V10_FONTS.mono, fontSize: 18, color: V10_COLORS.line }}>
                          OUTER DIAMETER: 15.5 M • INNER SHAFT: 7.4 M
                        </div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.mono, fontSize: 17, color: V10_COLORS.lineMuted }}>
                          EQUIVALENT TO 70 FULLY LOADED RAIL FREIGHT CARS
                        </div>
                      </BlueprintSpecCard>

                      <BlueprintSpecCard eyebrow="SHALLOW RING FOOTING" title="ONLY 3.0 METERS DEEP" width={640} accent="crimson">
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 66, fontWeight: 700, color: V10_COLORS.crimsonText, lineHeight: 1.0 }}>
                          ZERO BEDROCK • SOFT ESTUARY MUD
                        </div>
                        <div style={{ marginTop: 14, fontFamily: V10_FONTS.mono, fontSize: 18, color: V10_COLORS.line }}>
                          RING FOOTING WIDTH: 19.58 M • DEPTH: 3.0 M
                        </div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.mono, fontSize: 17, color: V10_COLORS.lineMuted }}>
                          BEGAN TIPPING IN 1178 AT JUST THE 3RD GALLERY
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_strata_preview_sim",
                startFrame: b3[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-02 // CONSOLIDATION"
                    eyebrow="100-YEAR WAR PAUSE (1178–1272)"
                    headline="SQUEEZED WATER LET THE CLAY HARDEN"
                    tone="deep-lab"
                  >
                    <PanconeSoilStrataSim mode="strata" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: 1272 Return & Banana Curve Correction */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_medieval_war_broll",
                startFrame: b4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_14_tuscany_fortress_4k.mp4"
                    imageSrc="media/ep18/broll_14_poster.jpg"
                    fieldStamp="1272 RETURN • MEDIEVAL ARCHITECTS COMPENSATE"
                  />
                ),
              },
              {
                id: "ch01_banana_curve_blueprint",
                startFrame: b4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-03 // BANANA AXIS"
                    eyebrow="1272–1370 MASONRY CORRECTION"
                    headline="TALLER SOUTH ARCHES LOCKED IN A CURVE"
                  >
                    <svg viewBox="0 0 1240 600" style={{ width: "100%", height: "100%" }}>
                      {/* Straight vertical reference */}
                      <line x1={520} y1={40} x2={520} y2={530} stroke="rgba(248,250,253,0.4)" strokeWidth={1.6} strokeDasharray="8 6" />
                      {/* Curved banana centerline */}
                      <DrawOnPath d="M 520 520 Q 595 290 568 75" startFrame={4} durFrames={28} weight="hero" color={V10_COLORS.brass} />
                      {/* Lower stories tilted right, upper stories bent back left */}
                      <g transform="translate(520, 520)">
                        <rect x={-96} y={-10} width={192} height={24} fill="rgba(31,108,194,0.82)" stroke={V10_COLORS.line} strokeWidth={2.6} />
                        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
                          const ang = i < 3 ? 6.5 : 6.5 - (i - 2) * 1.1;
                          const y = -68 - i * 54;
                          const xOff = i < 3 ? i * 7 : 21 + (i - 3) * 3.5;
                          return (
                            <g key={i} transform={`translate(${xOff}, ${y}) rotate(${ang.toFixed(1)})`}>
                              <rect x={-72} y={0} width={144} height={48} fill="rgba(31,108,194,0.58)" stroke={V10_COLORS.line} strokeWidth={2.2} />
                              <line x1={-72} y1={24} x2={72} y2={24} stroke="rgba(248,250,253,0.4)" strokeWidth={1.2} />
                            </g>
                          );
                        })}
                      </g>
                      <ForceVector x1={740} y1={170} x2={615} y2={175} label="6 STEPS SOUTH VS 4 NORTH" startFrame={10} />
                      <g transform="translate(760, 290)">
                        <line x1={0} y1={0} x2={400} y2={0} stroke={V10_COLORS.brass} strokeWidth={2.2} />
                        <text x={0} y={34} fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
                          ASYMMETRIC FLOOR MASONRY
                        </text>
                        <text x={0} y={84} fontFamily={V10_FONTS.condensed} fontSize={48} fontWeight={700} fill={V10_COLORS.line}>
                          CURVED LIKE A BANANA
                        </text>
                        <text x={0} y={120} fontFamily={V10_FONTS.mono} fontSize={16} fill={V10_COLORS.lineMuted}>
                          ADDED EXTRA STONE WEIGHT ON LOW SIDE
                        </text>
                      </g>
                    </svg>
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
