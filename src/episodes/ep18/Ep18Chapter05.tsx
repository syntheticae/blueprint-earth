import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BrollKineticStatPill,
  BrollMarkerHighlight,
  BrollStickerCallout,
  CinemaAudioBedV10,
  DimensionLine,
  DrawOnPath,
  RealWorldProofBeat,
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp18Chapter } from "./ep18Data";
import { RainwaterRatchetSim } from "./Ep18Sims";

const TRANS = 16;

export const Ep18Chapter05: React.FC = () => {
  const ch = getEp18Chapter("ch05");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  const b0 = buildShotGrid(seqDur[0], 4);
  const b1 = buildShotGrid(seqDur[1], 2);
  const b3 = buildShotGrid(seqDur[3], 6);
  const b4 = buildShotGrid(seqDur[4], 2);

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
          { file: "audio/sfx/chalk_draw.wav", startFrame: b0[1] + 10, durationFrames: 40, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: b0[3] + 18, durationFrames: 32, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 38 Cubic Meters (2 Dump Trucks) Pulls 14,500 Tons Back 45 cm */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_tower_turning_broll",
                startFrame: b0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_01_pisa_tower_4k.mp4"
                    imageSrc="media/ep18/broll_01_poster.jpg"
                    fieldStamp="1999–2001 • 14,500 TONS TURNING BACK NORTH"
                  >
                    <BrollKineticStatPill
                      eyebrow="1999–2001 UNDER-EXCAVATION"
                      value="−45 CM PULLBACK"
                      sublabel="14,500-TON CAMPANILE ROTATED BACK TO 1838 ANGLE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={10}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_800yr_tilt_staged_chart",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="800-YEAR INCLINATION TELEMETRY"
                    headline="REVERSING TWO CENTURIES OF CREEP"
                    drawingNumber="CHT 18-01"
                    tone="cyanotype"
                  >
                    <StagedBlueprintChart
                      title="FOUNDATION TILT ANGLE (DEGREES SOUTH)"
                      subtitle="1173 LAUNCH → 1838 CATINO → 1990 CLIFF → 2001 BURLAND RECOVERY"
                      maxValue={6.2}
                      width={1420}
                      height={640}
                      calloutText="−0.50° = −45 CM AT TOP"
                      calloutFrame={78}
                      series={[
                        {
                          name: "Foundation Tilt (°)",
                          color: V10_COLORS.brass,
                          revealStartFrame: 6,
                          revealDurationFrames: 64,
                          points: [
                            { label: "1370", value: 1.6, displayValue: "1.6°" },
                            { label: "1817", value: 4.87, displayValue: "4.87°" },
                            { label: "1838", value: 5.05, displayValue: "5.05°" },
                            { label: "1990", value: 5.5, displayValue: "5.50°" },
                            { label: "2001", value: 5.0, displayValue: "5.00°" },
                          ],
                        },
                        {
                          name: "Curved Axis (°)",
                          color: V10_COLORS.line,
                          revealStartFrame: 34,
                          revealDurationFrames: 48,
                          points: [
                            { label: "1370", value: 1.1, displayValue: "1.1°" },
                            { label: "1817", value: 3.9, displayValue: "3.9°" },
                            { label: "1838", value: 4.05, displayValue: "4.05°" },
                            { label: "1990", value: 4.47, displayValue: "4.47°" },
                            { label: "2001", value: 3.97, displayValue: "3.97°" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch05_two_dump_trucks_broll",
                startFrame: b0[2],
                cutAccent: "flash",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_09_excavator_dump_4k.mp4"
                    imageSrc="media/ep18/broll_09_poster.jpg"
                    fieldStamp="ONLY 38 M³ (70 TONS) • TWO DUMP TRUCKS OF CLAY"
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep18/cutout_auger_drill_3d.png"
                      label="38 M³ = TWO DUMP TRUCKS"
                      sublabel="PULLED 14,500 TONS BACK 45 CM"
                      position="bottom-right"
                      accent="brass"
                      startFrame={10}
                      durationFrames={130}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_45cm_splitflap_compare",
                startFrame: b0[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="207-TO-1 GRAVITATIONAL LEVERAGE"
                    headline="70 TONS OF DIRT MOVED 14,500 TONS OF MARBLE"
                    drawingNumber="CMP 18-09"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 64, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="7TH CORNICE RECOVERY"
                        fromValue="0 CM"
                        toValue="−45 CM"
                        flipFrame={20}
                        flipDuration={16}
                        accent="brass"
                        width={420}
                        fontSize={84}
                      />
                      <BlueprintSpecCard eyebrow="EXACT EXTRACTION TOTAL" title="38 CUBIC METERS = 70 TONS" width={660} accent="brass">
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 54, fontWeight: 700, color: V10_COLORS.brass }}>
                          0.50° NORTH ROTATION (1,800 ARC-SEC)
                        </div>
                        <div style={{ marginTop: 12, fontFamily: V10_FONTS.mono, fontSize: 17, color: V10_COLORS.line }}>
                          51.5 M CORNICE × SIN(0.50°) = 45.0 CM PULLBACK
                        </div>
                        <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 16, color: V10_COLORS.lineMuted }}>
                          BARELY TWO STANDARD DUMP TRUCK LOADS REMOVED
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Banana Curve Geometry Proof (5.5° -> 5.0° Base vs 3.97° Overall Axis) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_banana_angle_proof",
                startFrame: b1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-15 // AXIS GEOMETRY"
                    eyebrow="WHY TWO DIFFERENT ANGLES APPEAR"
                    headline="5.0° AT THE BASE • 3.97° OVERALL CURVED AXIS"
                  >
                    <svg viewBox="0 0 1240 600" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 60 510 L 1180 510" startFrame={0} durFrames={18} weight="hero" color={V10_COLORS.line} />
                      {/* Plumb vertical */}
                      <line x1={320} y1={52} x2={320} y2={520} stroke="rgba(248,250,253,0.42)" strokeWidth={1.6} strokeDasharray="8 6" />
                      {/* Ghosted 1990 5.50 deg redline silhouette vs recovered 2001 5.00 deg solid */}
                      <path
                        d="M 272 510 Q 326 290 388 86 L 496 96 Q 444 298 424 510 Z"
                        fill="none"
                        stroke={V10_COLORS.crimsonText}
                        strokeWidth={2.2}
                        strokeDasharray="8 6"
                        opacity={0.72}
                      />
                      {/* Solid 2001 Banana curved tower outline (recovered -0.50 deg / -45 cm) */}
                      <path
                        d="M 252 510 Q 298 290 342 86 L 450 96 Q 406 298 398 510 Z"
                        fill="rgba(31,108,194,0.58)"
                        stroke={V10_COLORS.line}
                        strokeWidth={2.6}
                      />
                      {/* Base tangent vs curved axis chord */}
                      <DrawOnPath d="M 320 510 L 425 82" startFrame={6} durFrames={22} weight="standard" color={V10_COLORS.crimsonText} dasharray="9 5" />
                      <DrawOnPath d="M 320 510 L 392 86" startFrame={12} durFrames={22} weight="hero" color={V10_COLORS.brass} />
                      {/* Clean top pullback bar strictly between 1990 and 2001 crowns */}
                      <DimensionLine x1={392} y1={56} x2={446} y2={56} label="−45 CM" offset={-20} fontSize={18} startFrame={14} />
                      <text x={335} y={548} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
                        1990 (5.50° RED) → 2001 (5.00° BASE / 3.97° AXIS)
                      </text>
                      {/* Shifted left with generous >= 60px right margin inside 1240 viewBox */}
                      <g transform="translate(595, 114)">
                        <line x1={0} y1={0} x2={565} y2={0} stroke={V10_COLORS.brass} strokeWidth={2.4} />
                        <text x={0} y={32} fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
                          MATHEMATICAL CONSISTENCY CHECK
                        </text>
                        <text x={0} y={84} fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill={V10_COLORS.line}>
                          BASE: 5.50° → 5.00° (−0.50°)
                        </text>
                        <text x={0} y={136} fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill={V10_COLORS.brass}>
                          AXIS: 4.47° → 3.97° (−0.50°)
                        </text>
                        <text x={0} y={182} fontFamily={V10_FONTS.mono} fontSize={16} fill={V10_COLORS.lineMuted}>
                          1.03° BANANA KINK SEPARATES BASE &amp; AXIS
                        </text>
                        <text x={0} y={214} fontFamily={V10_FONTS.mono} fontSize={16} fill={V10_COLORS.line}>
                          RETURNED EXACTLY TO ITS SAFER 1838 LEAN
                        </text>
                      </g>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_1838_soil_broll",
                startFrame: b1[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_10_soil_digging_hd.mp4"
                    imageSrc="media/ep18/broll_10_poster.jpg"
                    fieldStamp="RETURNED TO 1838 POSITION • 3.97° CURVED AXIS"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: Why Stop at 3.97 Degrees? */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_why_stop_compare",
                startFrame: 0,
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THE DELIBERATE STOP"
                    headline="WHY ENGINEERS REFUSED TO MAKE IT STRAIGHT"
                    drawingNumber="CMP 18-10"
                    tone="lit-drafting"
                  >
                    <BlueprintSpecCard eyebrow="BANANA CENTER-OF-GRAVITY RULE" title="0.0° VERTICAL WOULD THROW WEIGHT OFF-CENTER" width={980} accent="brass">
                      <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 52, fontWeight: 700, color: V10_COLORS.line }}>
                        STOPPING AT 3.97° SLASHED STRESS &amp; KEPT PISA&apos;S SOUL
                      </div>
                      <div style={{ marginTop: 12, fontFamily: V10_FONTS.mono, fontSize: 17, color: V10_COLORS.brass }}>
                        SOUTH-WALL COMPRESSION DROPPED SAFELY BELOW BUCKLING LIMIT
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: The Sneaky Autumn Rainwater Ratchet & 3 Permanent North Drainage Wells */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_rainstorm_marker_broll",
                startFrame: b3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_11_rainstorm_water_4k.mp4"
                    imageSrc="media/ep18/broll_11_poster.jpg"
                    fieldStamp="AUTUMN STORMS • HIDDEN GROUNDWATER RATCHET"
                  >
                    <BrollMarkerHighlight
                      kind="bracket"
                      x={560}
                      y={320}
                      width={520}
                      height={260}
                      label="SEASONAL NORTH UPLIFT"
                      startFrame={8}
                      durationFrames={140}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_rain_ratchet_sim",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-16 // RAIN RATCHET"
                    eyebrow="THE HIDDEN SEASONAL ENEMY"
                    headline="AUTUMN RAIN LIFTS THE SANDY NORTH EDGE"
                    tone="deep-lab"
                  >
                    <RainwaterRatchetSim mode="ratchet" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_tuscany_watershed_broll",
                startFrame: b3[2],
                cutAccent: "flash",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_13_tuscany_watershed_4k.mp4"
                    imageSrc="media/ep18/broll_13_poster.jpg"
                    fieldStamp="TUSCAN RAINFALL • SUBSURFACE WATER-TABLE SURGE"
                  />
                ),
              },
              {
                id: "ch05_drain_wells_sim",
                startFrame: b3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-17 // RADIAL DRAINS"
                    eyebrow="PERMANENT HYDROSTATIC FIX"
                    headline="3 NORTH WELLS LOCK THE WATER TABLE FLAT"
                  >
                    <RainwaterRatchetSim mode="drain_wells" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_ratchet_vs_drains_compare",
                startFrame: b3[4],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="BREAKING THE RAIN RATCHET"
                    headline="BEFORE VS AFTER NORTH DRAINAGE WELLS"
                    drawingNumber="CMP 18-11"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 60, width: "100%", justifyContent: "center" }}>
                      <BlueprintSpecCard eyebrow="WITHOUT DRAINAGE" title="ONE-WAY GRAVITY RATCHET" width={620} accent="crimson">
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 52, fontWeight: 700, color: V10_COLORS.crimsonText }}>
                          +1.5 MM / YR PERMANENT CREEP
                        </div>
                        <div style={{ marginTop: 12, fontFamily: V10_FONTS.mono, fontSize: 17, color: V10_COLORS.line }}>
                          STORM SURGES LIFT NORTH • GRAVITY PREVENTS REBOUND
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard eyebrow="WITH 3 RADIAL WELLS" title="CONTROLLED OUTLET PIPES" width={620} accent="brass">
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 52, fontWeight: 700, color: V10_COLORS.brass }}>
                          0.0 MM / YR DRIFT LOCK
                        </div>
                        <div style={{ marginTop: 12, fontFamily: V10_FONTS.mono, fontSize: 17, color: V10_COLORS.line }}>
                          SUB-HORIZONTAL DRAINS CAP AUTUMN WATER PEAKS
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch05_drain_wells_close",
                startFrame: b3[5],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-18 // WATER LOCK"
                    eyebrow="PASSIVE GRAVITY OVERFLOW"
                    headline="NO PUMPS REQUIRED — GRAVITY DRAINS IT FLAT"
                  >
                    <RainwaterRatchetSim mode="drain_wells" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: 300-Year Stability Lock */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_300yr_curve_bp",
                startFrame: b4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-19 // 300-YEAR HORIZON"
                    eyebrow="2008 MONITORING MILESTONE"
                    headline="STOPPED MOVING AFTER 800 YEARS"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      {/* Shaded under-curve stability zone (direct on grid, zero boxes) */}
                      <path
                        d="M 120 355 Q 420 275 610 130 L 660 275 L 1120 275 L 1120 450 L 120 450 Z"
                        fill="rgba(245, 200, 75, 0.14)"
                      />
                      {/* Horizontal safe-equilibrium reference datum */}
                      <line x1={100} y1={275} x2={1140} y2={275} stroke="rgba(248,250,253,0.28)" strokeWidth={1.5} strokeDasharray="8 6" />
                      <DrawOnPath d="M 100 450 L 1140 450" startFrame={0} durFrames={18} weight="standard" color={V10_COLORS.line} />
                      <DrawOnPath d="M 100 92 L 100 450" startFrame={0} durFrames={18} weight="standard" color={V10_COLORS.line} />
                      {/* Rising danger curve -> drop -> flat 300-year horizon */}
                      <DrawOnPath d="M 120 355 Q 420 275 610 130 L 660 275 L 1120 275" startFrame={4} durFrames={32} weight="hero" color={V10_COLORS.brass} />
                      <circle cx={610} cy={130} r={10} fill={V10_COLORS.crimsonText} stroke={V10_COLORS.line} strokeWidth={2.5} />
                      <circle cx={660} cy={275} r={10} fill={V10_COLORS.brass} stroke={V10_COLORS.line} strokeWidth={2.5} />
                      <text x={505} y={102} fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.crimsonText}>
                        1990 PEAK: 5.50° (CLIFF)
                      </text>
                      <text x={690} y={244} fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill={V10_COLORS.brass}>
                        2001–2300+ STABLE EQUILIBRIUM (3.97° AXIS)
                      </text>
                      {/* Clean non-overlapping callout below curve */}
                      <text x={890} y={406} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.line}>
                        3 NORTH DRAINAGE WELLS HOLD FLAT
                      </text>
                      <line x1={890} y1={376} x2={890} y2={292} stroke={V10_COLORS.brass} strokeWidth={3} strokeDasharray="6 4" />
                      <polygon points="890,284 883,298 897,298" fill={V10_COLORS.brass} />
                      {/* Timeline X-axis ticks */}
                      {[
                        { x: 140, yr: "1173" },
                        { x: 390, yr: "1838" },
                        { x: 610, yr: "1990" },
                        { x: 685, yr: "2001" },
                        { x: 1100, yr: "2300+" },
                      ].map((tk) => (
                        <g key={tk.yr}>
                          <line x1={tk.x} y1={450} x2={tk.x} y2={464} stroke={V10_COLORS.line} strokeWidth={2} />
                          <text x={tk.x} y={492} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.lineMuted}>
                            {tk.yr}
                          </text>
                        </g>
                      ))}
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_rain_safe_broll",
                startFrame: b4[1],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_11_rainstorm_water_4k.mp4"
                    imageSrc="media/ep18/broll_11_poster.jpg"
                    fieldStamp="PROTECTED FOR 300 YEARS • ZERO SEASONAL CREEP"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
