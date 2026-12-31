import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { DocumentarySubtitles } from "../../components/BlueprintPrimitives";
import { EDITORIAL } from "../../design/tokens";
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
  BrollStickerCallout,
  CinemaAudioBedV10,
  DimensionLine,
  DrawOnPath,
  ForceVector,
  RealWorldProofBeat,
  ShortsParadoxHookV10,
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp18Short } from "./ep18Data";
import { NorthUnderExcavationCad3D } from "./Ep18Cad3D";
import { PanconeSoilStrataSim, UnderExcavationAugerSim } from "./Ep18Sims";

const TRANS = 10;

export const Ep18Short1Vertical: React.FC = () => {
  const short = getEp18Short("short1");
  const seqDur = computeTransitionDurations(short.beats, TRANS, short.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations ~[4.8s, 33.6s, 19.5s, 3.6s] -> shot grids keep every single hold <= 3.6s!
  const b0 = [0, Math.min(76, Math.round(seqDur[0] * 0.6))];
  const b1 = buildShotGrid(seqDur[1], 10);
  const b2 = buildShotGrid(seqDur[2], 6);
  const b3 = buildShotGrid(seqDur[3], 2);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={short.narrationFile}
        bgmFile={short.bgmFile}
        pauseWindowsSec={short.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/breaker_snap.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/sub_drop.wav", startFrame: seqDur[0] + b1[5], durationFrames: 40, volume: 0.14 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + b2[1], durationFrames: 34, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Hook — Why Dump 900 Tons of Lead on a Falling Tower? */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_paradox_hook",
                startFrame: b0[0],
                render: () => (
                  <ShortsParadoxHookV10
                    variant="xray-wipe"
                    videoSrc="media/ep18/broll_v01_pisa_tower_v.mp4"
                    imageSrc="media/ep18/broll_v01_poster.jpg"
                    eyebrow="COUNTERWEIGHT PARADOX"
                    headline="900 TONS ON A FALLING TOWER"
                    forceLabel="HIGH NORTH EDGE"
                    targetX={460}
                    targetY={980}
                    stickerSrc="media/ep18/cutout_lead_ingot_stack_3d.png"
                    metricBadge={{ from: "600 T", to: "900 T", label: "LEAD STACK" }}
                    vertical
                    blueprintOverlaySvg={
                      <svg viewBox="0 0 820 820" style={{ width: "88%", height: "88%" }}>
                        <g transform="translate(410, 680) rotate(6)">
                          <rect x={-110} y={-24} width={220} height={24} fill="rgba(31,108,194,0.85)" stroke={V10_COLORS.line} strokeWidth={3} />
                          <rect x={-76} y={-440} width={152} height={416} fill="rgba(20,86,166,0.58)" stroke={V10_COLORS.line} strokeWidth={3} />
                          <rect x={-215} y={-88} width={118} height={64} fill="rgba(245,200,75,0.36)" stroke={V10_COLORS.brass} strokeWidth={3.5} />
                        </g>
                        <line x1={120} y1={684} x2={700} y2={684} stroke={V10_COLORS.line} strokeWidth={3} />
                      </svg>
                    }
                  />
                ),
              },
              {
                id: "s1_lead_ingot_proof",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep18/plate_pisa_lead_counterweight.jpg"
                    fieldStamp="1995 EMERGENCY • 900 TONS CAST LEAD"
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

        {/* BEAT 02: 5.5° Redline -> Don't Push South -> 1995 Black September Freeze Disaster */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_stone_tilt_broll",
                startFrame: b1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_v03_italian_stone_v.mp4"
                    imageSrc="media/ep18/broll_v03_poster.jpg"
                    fieldStamp="1990 • 5.5° SOUTH TILT • CREEPING EVERY YEAR"
                    vertical
                  />
                ),
              },
              {
                id: "s1_instability_sim_v",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-S1A"
                    eyebrow="5.5° LEANING INSTABILITY"
                    headline="PUSHING LOW SIDE SHATTERS MARBLE"
                    vertical
                  >
                    <PanconeSoilStrataSim mode="instability" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_push_myth_compare_v",
                startFrame: b1[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="WHY JACKS WERE FORBIDDEN"
                    headline="BRITTLE 800-YEAR-OLD STONE"
                    drawingNumber="CMP 18-S1"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 24, width: "100%", alignItems: "center" }}>
                      <div style={{ position: "relative", width: 820 }}>
                        <BlueprintSpecCard eyebrow="NAIVE FIX · STRUCK OUT" title="PUSH UP THE LOW SOUTH WALL" width={820} accent="crimson">
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 54, fontWeight: 700, color: V10_COLORS.crimsonText }}>
                            CRUSHES HOLLOW RUBBLE CORE
                          </div>
                          <div style={{ marginTop: 10, fontFamily: V10_FONTS.mono, fontSize: 18, color: V10_COLORS.line }}>
                            ONLY 3.0 M RING FOOTING ON SOFT CLAY
                          </div>
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", inset: 0, opacity: 0.42, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="x-slash" width={820} height={225} startFrame={10} durationFrames={16} />
                        </div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 28, width: "100%" }}>
                        <Img
                          src={staticFile("media/ep18/cutout_pisa_tower_3d.png")}
                          style={{ width: 340, height: 430, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(6,24,52,0.58))" }}
                        />
                        <svg viewBox="0 0 360 360" style={{ width: 360, height: 360 }}>
                          <line x1={20} y1={280} x2={340} y2={280} stroke={V10_COLORS.line} strokeWidth={3} />
                          <rect x={30} y={280} width={300} height={58} fill="rgba(217,38,38,0.24)" stroke={V10_COLORS.crimsonText} strokeWidth={2.4} />
                          <text x={180} y={316} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.crimsonText}>
                            HYDRAULIC JACKS FORBIDDEN
                          </text>
                          <ForceVector x1={180} y1={250} x2={180} y2={115} label="SHATTERS MARBLE" fontSize={16} accent startFrame={6} />
                        </svg>
                      </div>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_freeze_idea_bp_v",
                startFrame: b1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-S1B"
                    eyebrow="SEPTEMBER 1995 PLAN"
                    headline="FREEZE WET CLAY WITH LIQUID NITROGEN"
                    tone="deep-lab"
                    vertical
                  >
                    <svg viewBox="0 0 820 820" style={{ width: "100%", height: "100%" }}>
                      <rect x={70} y={420} width={680} height={260} fill="rgba(10,45,96,0.62)" stroke={V10_COLORS.line} strokeWidth={2.5} />
                      <DrawOnPath d="M 70 420 L 750 420" startFrame={0} durFrames={18} weight="hero" color={V10_COLORS.line} />
                      <ellipse cx={290} cy={540} rx={155} ry={66} fill="rgba(217,38,38,0.34)" stroke={V10_COLORS.crimsonText} strokeWidth={3.5} strokeDasharray="10 7" />
                      <text x={290} y={548} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.crimsonText}>
                        ICE LENSES EXPAND
                      </text>
                      <ForceVector x1={290} y1={460} x2={290} y2={310} label="HEAVE & THAW" accent startFrame={6} />
                      <text x={410} y={220} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={48} fontWeight={700} fill={V10_COLORS.line}>
                        -196°C NITROGEN BACKFIRED
                      </text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_black_sept_sim_v",
                startFrame: b1[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-S1C"
                    eyebrow="BLACK SEPTEMBER 1995"
                    headline="PORE WATER FROZE THEN THAW-SOFTENED"
                    tone="deep-lab"
                    vertical
                  >
                    <UnderExcavationAugerSim mode="black_september" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_one_night_lurch_v",
                startFrame: b1[5],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ONE TERRIFYING NIGHT"
                    headline="1 FULL YEAR OF TILT OVERNIGHT"
                    drawingNumber="CMP 18-S2"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 36, alignItems: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="NIGHTTIME SOUTH LURCH"
                        fromValue="0.0&quot;"
                        toValue="4.0&quot;"
                        flipFrame={12}
                        flipDuration={14}
                        accent="crimson"
                        width={540}
                        fontSize={96}
                      />
                      <BlueprintSpecCard eyebrow="14,500-TON TOWER" title="SUDDEN SOUTHWARD JUMP" width={780} accent="crimson">
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 48, fontWeight: 700, color: V10_COLORS.crimsonText }}>
                          ENGINEERS CALLED IT BLACK SEPTEMBER
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_scramble_lead_split_v",
                startFrame: b1[6],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="EMERGENCY RESPONSE"
                    headline="SCRAMBLED +300 TONS OF LEAD"
                    drawingNumber="CMP 18-S3"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 28, alignItems: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="NORTH BASE COUNTERWEIGHT"
                        fromValue="600 T"
                        toValue="900 T"
                        flipFrame={12}
                        flipDuration={14}
                        accent="brass"
                        width={580}
                        fontSize={96}
                      />
                      <Img
                        src={staticFile("media/ep18/cutout_lead_ingot_stack_3d.png")}
                        style={{ width: 520, height: 290, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(6,24,52,0.58))" }}
                      />
                      <svg viewBox="0 0 820 190" style={{ width: 820, height: 190 }}>
                        <line x1={40} y1={130} x2={780} y2={130} stroke={V10_COLORS.line} strokeWidth={3} />
                        <rect x={60} y={54} width={340} height={76} fill="rgba(245,200,75,0.28)" stroke={V10_COLORS.brass} strokeWidth={3} />
                        <text x={230} y={102} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={32} fontWeight={700} fill={V10_COLORS.brass}>
                          +300 T EMERGENCY LEAD
                        </text>
                        <rect x={445} y={24} width={295} height={106} fill="rgba(31,108,194,0.68)" stroke={V10_COLORS.line} strokeWidth={3} />
                        <text x={592} y={88} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill={V10_COLORS.line}>
                          14,500 T TOWER BASE
                        </text>
                        <text x={410} y={172} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.brass}>
                          HELD THE MONUMENT STILL AFTER BLACK SEPTEMBER
                        </text>
                      </svg>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_drilling_site_loupe_v",
                startFrame: b1[7],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep18/plate_pisa_auger_drilling.jpg"
                    fieldStamp="ANCHORS CANCELLED • SEARCH FOR PERMANENT FIX"
                    vertical
                    loupe={{
                      targetX: 0.45,
                      targetY: 0.65,
                      loupeX: 0.55,
                      loupeY: 0.34,
                      loupeRadius: 145,
                      zoom: 2.2,
                      label: "NORTH PLINTH ZONE",
                      accent: EDITORIAL.oxidizedBrass,
                    }}
                  />
                ),
              },
              {
                id: "s1_burland_broll_bridge_v",
                startFrame: b1[8],
                cutAccent: "flash",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_v02_pisa_piazza_v.mp4"
                    imageSrc="media/ep18/broll_v02_poster.jpg"
                    fieldStamp="900 TONS HELD IT STILL • TIME FOR A NEW PLAN"
                    vertical
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep18/cutout_lead_ingot_stack_3d.png"
                      label="900 TONS EMERGENCY LEAD"
                      sublabel="BOUGHT TIME FOR SOIL EXTRACTION"
                      position="bottom-right"
                      accent="brass"
                      startFrame={8}
                      durationFrames={85}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_flip_plan_card_v",
                startFrame: b1[9],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-S1D"
                    eyebrow="JOHN BURLAND'S INSIGHT"
                    headline="FLIP THE PLAN UPSIDE DOWN"
                    vertical
                  >
                    <svg viewBox="0 0 820 820" style={{ width: "100%", height: "100%" }}>
                      <line x1={80} y1={520} x2={740} y2={520} stroke={V10_COLORS.line} strokeWidth={3} />
                      <g transform="translate(430, 520) rotate(5.5)">
                        <rect x={-110} y={-24} width={220} height={24} fill="rgba(31,108,194,0.85)" stroke={V10_COLORS.line} strokeWidth={3} />
                        <rect x={-76} y={-370} width={152} height={346} fill="rgba(31,108,194,0.58)" stroke={V10_COLORS.line} strokeWidth={3} />
                      </g>
                      <ForceVector x1={110} y1={670} x2={345} y2={540} label="DIG UNDER HIGH SIDE" startFrame={6} />
                      <DimensionLine x1={320} y1={580} x2={540} y2={580} label="19.58 M RING" offset={28} startFrame={8} />
                    </svg>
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

        {/* BEAT 03: Payoff — 41 Angled Pipes, 15L Scoops, 38 m³ (2 Dump Trucks), 45 cm Pullback */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_cad3d_auger_v",
                startFrame: b2[0],
                render: () => <NorthUnderExcavationCad3D vertical />,
              },
              {
                id: "s1_auger_sim_v",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-S1E"
                    eyebrow="41 INCLINED DRILL PIPES"
                    headline="15-LITER MICRO-SCOOPS UNDER NORTH EDGE"
                    vertical
                  >
                    <UnderExcavationAugerSim mode="north_augers" vertical />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_auger_cutout_compare_v",
                startFrame: b2[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="TINY CONTROLLED EXTRACTION"
                    headline="41 PIPES • 15–20 LITERS PER PASS"
                    drawingNumber="CMP 18-S4"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 30, alignItems: "center", width: "100%" }}>
                      <Img
                        src={staticFile("media/ep18/cutout_auger_drill_3d.png")}
                        style={{ width: 640, height: 220, objectFit: "contain", filter: "drop-shadow(0 16px 24px rgba(6,24,52,0.55))" }}
                      />
                      <BlueprintSpecCard eyebrow="TOTAL SOIL REMOVED" title="38 M³ = 2 DUMP TRUCKS" width={800} accent="brass">
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 56, fontWeight: 700, color: V10_COLORS.brass }}>
                          70 TONS OF CLAY • ZERO PUSHING
                        </div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.mono, fontSize: 18, color: V10_COLORS.line }}>
                          GRAVITY GENTLY SETTLED THE HIGH EDGE DOWN
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_pullback_chart_v",
                startFrame: b2[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-S1F"
                    eyebrow="1999–2001 RECOVERY"
                    headline="PULLED THE TOP BACK 45 CM"
                    vertical
                  >
                    <StagedBlueprintChart
                      title="TOWER TILT PULLBACK (1999–2001)"
                      subtitle="FOUNDATION ANGLE IN DEGREES"
                      width={820}
                      height={540}
                      maxValue={6.0}
                      calloutText="-45 CM SAFE"
                      calloutFrame={22}
                      series={[
                        {
                          name: "FOUNDATION TILT",
                          color: V10_COLORS.brass,
                          revealStartFrame: 4,
                          revealDurationFrames: 24,
                          points: [
                            { label: "1990", value: 5.5, displayValue: "5.5°" },
                            { label: "1999", value: 5.42, displayValue: "5.4°" },
                            { label: "2000", value: 5.21, displayValue: "5.2°" },
                            { label: "2001", value: 5.0, displayValue: "5.0°" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "s1_pullback_splitflap_v",
                startFrame: b2[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="MISSION ACCOMPLISHED"
                    headline="1838 ANGLE RESTORED"
                    drawingNumber="CMP 18-S5"
                    tone="lit-drafting"
                    vertical
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 30, alignItems: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="CORNICE RECOVERY"
                        fromValue="00 CM"
                        toValue="45 CM"
                        flipFrame={12}
                        flipDuration={14}
                        accent="brass"
                        width={560}
                        fontSize={96}
                      />
                      <svg viewBox="0 0 820 260" style={{ width: 820, height: 260 }}>
                        <line x1={80} y1={224} x2={740} y2={224} stroke={V10_COLORS.line} strokeWidth={3} />
                        {/* Ghosted 1990 5.5 deg redline tower vs recovered 3.97 deg axis */}
                        <g transform="translate(410, 224) rotate(11)" opacity={0.45}>
                          <rect x={-48} y={-190} width={96} height={190} fill="none" stroke={V10_COLORS.crimsonText} strokeWidth={3} strokeDasharray="8 6" />
                        </g>
                        <g transform="translate(410, 224) rotate(5)">
                          <rect x={-48} y={-190} width={96} height={190} fill="rgba(31,108,194,0.72)" stroke={V10_COLORS.line} strokeWidth={3} />
                        </g>
                        <path d="M 480 44 Q 445 20 412 36" fill="none" stroke={V10_COLORS.brass} strokeWidth={4} />
                        <text x={555} y={66} fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.brass}>
                          −45 CM BACK
                        </text>
                        <text x={200} y={145} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.line}>
                          5.50° → 5.00° BASE
                        </text>
                        <text x={200} y={175} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fill={V10_COLORS.brass}>
                          3.97° CURVED AXIS
                        </text>
                      </svg>
                      <BlueprintSpecCard eyebrow="STABILITY HORIZON" title="SAFE FOR 300+ YEARS" width={780} accent="brass">
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 42, fontWeight: 700, color: V10_COLORS.line }}>
                          NO STEEL JACKS • NO CONCRETE PLUG
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "s1_cad3d_finish_v",
                startFrame: b2[5],
                render: () => <NorthUnderExcavationCad3D vertical />,
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Seamless Loop Back Into Line 1 (Zero Promo Outro) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "s1_stable_300yr_v",
                startFrame: b3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_v02_pisa_piazza_v.mp4"
                    imageSrc="media/ep18/broll_v02_poster.jpg"
                    fieldStamp="STABLE FOR 300 YEARS • ZERO COLLAPSE"
                    vertical
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep18/cutout_auger_drill_3d.png"
                      label="41 NORTH AUGERS"
                      sublabel="−45 CM • STABLE 300+ YRS"
                      position="top-left"
                      startFrame={4}
                      durationFrames={44}
                      vertical
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "s1_seamless_loop_v",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep18/broll_v01_poster.jpg"
                    fieldStamp="WHICH STILL MAKES YOU WONDER..."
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

void matchCutZoom;
