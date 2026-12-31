import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { Blueprint3DFieldStage } from "../../components/v9";
import {
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BrollFloatingChart,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  DimensionLine,
  ForceVector,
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

export const Ep18Chapter02: React.FC = () => {
  const ch = getEp18Chapter("ch02");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  const b0 = buildShotGrid(seqDur[0], 2);
  const b1 = buildShotGrid(seqDur[1], 4);
  const b3 = buildShotGrid(seqDur[3], 5);
  const b4 = buildShotGrid(seqDur[4], 3);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmFile={ch.bgmFile}
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/caliper_click.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/chalk_draw.wav", startFrame: b0[1], durationFrames: 38, volume: 0.13 },
          { file: "audio/sfx/sub_drop.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + b3[3], durationFrames: 48, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Pisa = Marshy Land + 3 Stacked Lagoon Horizons */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_marsh_plain_broll",
                startFrame: b0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_04_tuscany_aerial_4k.mp4"
                    imageSrc="media/ep18/broll_04_poster.jpg"
                    fieldStamp="ANCIENT GREEK 'PISA' = MARSHY LAND • +3 M ASL"
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep18/cutout_pisa_tower_3d.png"
                      label="ELEVATION: ONLY +3 METERS"
                      sublabel="ZERO BEDROCK • 30M OF SOFT PANCONE CLAY"
                      position="bottom-right"
                      accent="brass"
                      startFrame={12}
                      durationFrames={155}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_three_horizons_sim",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-04 // SUBSOIL PROFILE"
                    eyebrow="ZERO BEDROCK BELOW THE PLINTH"
                    headline="THREE STACKED HORIZONS OF LAGOON MUD"
                  >
                    <PanconeSoilStrataSim mode="strata" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Horizon A/B/C + Pancone Core Loupe + 3D Stress Field */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_clay_broll_chart",
                startFrame: b1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_06_clay_mud_earth_4k.mp4"
                    imageSrc="media/ep18/broll_06_poster.jpg"
                    fieldStamp="SUBSURFACE GEOLOGY • 0 TO 70 METERS"
                  >
                    <BrollFloatingChart
                      title="PISA SUBSOIL HORIZONS"
                      unitLabel="DEPTH (M)"
                      position="bottom-right"
                      startFrame={6}
                      durationFrames={150}
                      bars={[
                        { label: "Horizon A · Estuarine Silt", value: 10, displayValue: "10 M" },
                        { label: "Horizon B · Soft Pancone Clay", value: 30, displayValue: "30 M", accent: true },
                        { label: "Horizon C · Deep Dense Sand", value: 40, displayValue: "40 M+" },
                      ]}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_pancone_core_loupe",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep18/plate_pisa_pancone_clay_core.jpg"
                    fieldStamp="GEOTECHNICAL CORE TRAY • MARINE PANCONE CLAY"
                    loupe={{
                      targetX: 0.49,
                      targetY: 0.44,
                      loupeX: 0.77,
                      loupeY: 0.34,
                      loupeRadius: 155,
                      zoom: 2.3,
                      label: "SOFT MARINE CLAY",
                      accent: EDITORIAL.oxidizedBrass,
                    }}
                  />
                ),
              },
              {
                id: "ch02_north_vs_south_compare",
                startFrame: b1[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THE HIDDEN ASYMMETRY"
                    headline="SOUTH SAND THINS OUT OVER SOFT CLAY"
                    drawingNumber="CMP 18-02"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 64, width: "100%", justifyContent: "center" }}>
                      <BlueprintSpecCard eyebrow="NORTH RIM SUBSOIL" title="THICKER ESTUARINE SAND" width={620} accent="brass">
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 58, fontWeight: 700, color: V10_COLORS.brass }}>
                          FIRMER • FASTER DRAINAGE
                        </div>
                        <div style={{ marginTop: 14, fontFamily: V10_FONTS.mono, fontSize: 17, color: V10_COLORS.line }}>
                          HIGHER COARSE-SAND FRACTION UNDER NORTH EDGE
                        </div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.mono, fontSize: 16, color: V10_COLORS.lineMuted }}>
                          LIGHTLY LOADED CLAY REMAINS CALM & STABLE
                        </div>
                      </BlueprintSpecCard>

                      <BlueprintSpecCard eyebrow="SOUTH RIM SUBSOIL" title="SOFT SILT & THIN SAND" width={620} accent="crimson">
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 58, fontWeight: 700, color: V10_COLORS.crimsonText }}>
                          COMPRESSED FASTER
                        </div>
                        <div style={{ marginTop: 14, fontFamily: V10_FONTS.mono, fontSize: 17, color: V10_COLORS.line }}>
                          MORE COMPRESSIBLE CLAY RIGHT BELOW SOUTH RIM
                        </div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.mono, fontSize: 16, color: V10_COLORS.lineMuted }}>
                          BY 1370 COMPLETION: ALREADY ~2.0° SOUTH TILT
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch02_3d_clay_bowl_field",
                startFrame: b1[3],
                render: () => (
                  <Blueprint3DFieldStage
                    mode="stress-bend"
                    bgColor="#0F3E7E"
                    eyebrow="3D FOUNDATION SETTLEMENT MESH"
                    title="3-METER CLAY CONSOLIDATION BOWL"
                    formula="DELTA-H = 3.0 M"
                    metricTag="PANCONE CLAY"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Leaning Instability Trap */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_instability_intro",
                startFrame: 0,
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-05 // INSTABILITY"
                    eyebrow="GEOMETRIC FEEDBACK LOOP"
                    headline="LEANING INSTABILITY TAKES OVER"
                    tone="deep-lab"
                  >
                    <PanconeSoilStrataSim mode="instability" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Broomstick on Memory Foam Analogy + 5.44° Tipping Cliff */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_piazza_context_broll",
                startFrame: b3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_17_italy_piazza_4k.mp4"
                    imageSrc="media/ep18/broll_17_poster.jpg"
                    fieldStamp="ROTATIONAL STIFFNESS VS OVERTURNING TORQUE"
                  >
                    <BrollKineticStatPill
                      eyebrow="CRITICAL TIPPING CLIFF"
                      value="5.44° LIMIT"
                      sublabel="1990 TILT HIT 5.5° • CREEPING +1.5 MM/YEAR"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={10}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch02_memory_foam_analogy",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-06 // STIFFNESS CLIFF"
                    eyebrow="THE MEMORY-FOAM ANALOGY"
                    headline="SOIL STIFFNESS DROPS FASTER THAN TORQUE"
                  >
                    <svg viewBox="0 0 1240 600" style={{ width: "100%", height: "100%" }}>
                      {/* Left: Rigid stone floor resisting tilt */}
                      <rect x={70} y={422} width={470} height={96} fill="rgba(31,108,194,0.68)" stroke={V10_COLORS.line} strokeWidth={2.6} />
                      {[110, 175, 240, 305, 370, 435, 500].map((hx) => (
                        <line key={hx} x1={hx} y1={422} x2={hx - 24} y2={518} stroke="rgba(248,250,253,0.22)" strokeWidth={1.6} />
                      ))}
                      <text x={305} y={476} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700} fill={V10_COLORS.line}>
                        STIFF FLOOR · HIGH RESTORING FORCE
                      </text>
                      <line x1={305} y1={110} x2={305} y2={422} stroke="rgba(248,250,253,0.34)" strokeWidth={1.6} strokeDasharray="7 6" />
                      <g transform="translate(305, 422) rotate(5)">
                        <rect x={-38} y={-286} width={76} height={286} fill="rgba(245,200,75,0.24)" stroke={V10_COLORS.brass} strokeWidth={2.8} />
                        {[-240, -185, -130, -75].map((y) => (
                          <line key={y} x1={-38} y1={y} x2={38} y2={y} stroke={V10_COLORS.brass} strokeWidth={1.6} />
                        ))}
                        <circle cx={0} cy={-145} r={10} fill={V10_COLORS.brass} />
                      </g>
                      <text x={305} y={76} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill={V10_COLORS.brass}>
                        HIGH STIFFNESS = STABLE
                      </text>
                      <text x={305} y={554} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fill={V10_COLORS.brass}>
                        SOIL PUSHES BACK HARDER THAN GRAVITY
                      </text>

                      {/* Divider */}
                      <line x1={620} y1={46} x2={620} y2={550} stroke="rgba(248,250,253,0.34)" strokeWidth={1.6} strokeDasharray="8 6" />

                      {/* Right: Soft memory-foam clay depressing under tilt */}
                      <path
                        d="M 690 422 Q 875 422 925 462 Q 975 502 1170 422 L 1170 518 L 690 518 Z"
                        fill={V10_COLORS.crimsonGlow}
                        stroke={V10_COLORS.crimsonText}
                        strokeWidth={2.8}
                      />
                      {/* Compressed foam spring ribs */}
                      {[760, 835, 910, 985, 1060, 1125].map((sx) => (
                        <line key={sx} x1={sx} y1={454} x2={sx} y2={514} stroke="rgba(255,92,92,0.38)" strokeWidth={2} strokeDasharray="4 4" />
                      ))}
                      <text x={930} y={494} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fontWeight={700} fill={V10_COLORS.crimsonText}>
                        SOFT CLAY · RUNAWAY FEEDBACK
                      </text>
                      <line x1={870} y1={110} x2={870} y2={448} stroke="rgba(248,250,253,0.34)" strokeWidth={1.6} strokeDasharray="7 6" />
                      <g transform="translate(870, 448) rotate(17)">
                        <rect x={-38} y={-286} width={76} height={286} fill={V10_COLORS.crimsonGlow} stroke={V10_COLORS.crimsonText} strokeWidth={2.8} />
                        {[-240, -185, -130, -75].map((y) => (
                          <line key={y} x1={-38} y1={y} x2={38} y2={y} stroke={V10_COLORS.crimsonText} strokeWidth={1.6} />
                        ))}
                        <circle cx={0} cy={-145} r={10} fill={V10_COLORS.crimsonText} />
                      </g>
                      {/* Cleanly positioned force vector completely right of tilted tower */}
                      <ForceVector x1={988} y1={222} x2={1145} y2={256} label="GRAVITY TORQUE" accent startFrame={8} />
                      <text x={930} y={76} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill={V10_COLORS.crimsonText}>
                        LOW STIFFNESS = COLLAPSE
                      </text>
                      <DimensionLine x1={870} y1={134} x2={955} y2={134} label="OFFSET e" offset={-20} fontSize={17} startFrame={10} />
                      <text x={930} y={554} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fill={V10_COLORS.crimsonText}>
                        M = W × e EXCEEDS CLAY RESISTANCE
                      </text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch02_tuscany_watershed_broll",
                startFrame: b3[2],
                cutAccent: "flash",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_13_tuscany_watershed_4k.mp4"
                    imageSrc="media/ep18/broll_13_poster.jpg"
                    fieldStamp="TUSCAN COASTAL PLAIN • WATER-SATURATED SUBSOIL"
                  />
                ),
              },
              {
                id: "ch02_cliff_splitflap_compare",
                startFrame: b3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THEORETICAL COLLAPSE THRESHOLD"
                    headline="RIGHT ON THE 5.44° TIPPING CLIFF"
                    drawingNumber="CMP 18-03"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 64, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="1990 FOUNDATION TILT"
                        fromValue="5.44°"
                        toValue="5.50°"
                        flipFrame={20}
                        flipDuration={16}
                        accent="crimson"
                        width={420}
                        fontSize={86}
                      />
                      <BlueprintSpecCard eyebrow="CRITICAL GEOMETRY" title="58 M HEIGHT / 19.6 M RING" width={640} accent="crimson">
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 52, fontWeight: 700, color: V10_COLORS.crimsonText }}>
                          4.7 M OVERHANG AT CORNICE
                        </div>
                        <div style={{ marginTop: 12, fontFamily: V10_FONTS.mono, fontSize: 18, color: V10_COLORS.line }}>
                          CREEPING +1.5 MM SOUTH EVERY SINGLE YEAR
                        </div>
                        <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 16, color: V10_COLORS.lineMuted }}>
                          ZERO STRENGTH MARGIN LEFT IN SOFT CLAY
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch02_instability_climax",
                startFrame: b3[4],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-07 // 1990 REDLINE"
                    eyebrow="OVERTURNING MOMENT VS SOIL"
                    headline="5.5 DEGREES AT THE EDGE OF FAILURE"
                    tone="deep-lab"
                  >
                    <PanconeSoilStrataSim mode="instability" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: South Spiral Stairwell Masonry Buckling Stakes + SpecimenSpine Stage 1 */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch02_arches_stress_broll",
                startFrame: b4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_15_marble_arches_4k.mp4"
                    imageSrc="media/ep18/broll_15_poster.jpg"
                    fieldStamp="COMPRESSED SOUTH WALL • SPIRAL STAIR CUTOUT"
                  />
                ),
              },
              {
                id: "ch02_specimen_stage1",
                startFrame: b4[1],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="PISA-1173"
                    specimenName="14,500-TON MARBLE CAMPANILE"
                    stages={EP18_SPECIMEN_STAGES}
                    activeStageIndex={1}
                    stressLevel={0.86}
                    renderSpecimenSvg={renderEp18SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch02_hollow_cad_stress",
                startFrame: b4[2],
                render: () => <PisaHollowCylinderCad3D />,
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
