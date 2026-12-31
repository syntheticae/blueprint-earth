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
import { PrimarySourceProofCard } from "../../components/v9";
import {
  BlueprintCompareBeat,
  BlueprintMarkerAnnotate,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BrollMarkerHighlight,
  BrollStickerCallout,
  CinemaAudioBedV10,
  DrawOnPath,
  ForceVector,
  RealWorldProofBeat,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp18Chapter } from "./ep18Data";
import { UnderExcavationAugerSim } from "./Ep18Sims";

const TRANS = 16;

export const Ep18Chapter03: React.FC = () => {
  const ch = getEp18Chapter("ch03");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  const b0 = buildShotGrid(seqDur[0], 3);
  const b1 = buildShotGrid(seqDur[1], 4);
  const b3 = buildShotGrid(seqDur[3], 6);
  const b4 = buildShotGrid(seqDur[4], 2);

  // Subtle 0.6s dramatic pre-twist silence right before Black September reveal
  const blackSeptSec = Number((ch.beats[3].startFrame / 30 + 18.0).toFixed(2));

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmFile={ch.bgmFile}
        pauseWindowsSec={ch.pauseWindowsSec}
        dramaticSilenceWindowsSec={[[blackSeptSec, Number((blackSeptSec + 0.65).toFixed(2))]]}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/breaker_snap.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/sub_drop.wav", startFrame: b0[0] + 10, durationFrames: 48, volume: 0.15 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + b1[1] + 18, durationFrames: 32, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: March 17, 1989 Pavia Civic Tower Collapse & Jan 1990 Pisa Closure */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_pavia_collapse_broll",
                startFrame: b0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_08_tower_collapse_4k.mp4"
                    imageSrc="media/ep18/broll_08_poster.jpg"
                    fieldStamp="MARCH 17, 1989 • PAVIA CIVIC TOWER COLLAPSE"
                  />
                ),
              },
              {
                id: "ch03_pavia_primary_proof",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    sourceName="ITALIAN CIVIL PROTECTION"
                    dateLabel="MAR 17, 1989 // PAVIA"
                    headline="900-YEAR-OLD BELL TOWER EXPLODES INTO DUST WITHOUT WARNING"
                    quoteLines={[
                      "Mortar-and-rubble core buckled under centuries of uneven load,",
                      "killing 4 people and forcing immediate closure of Pisa on Jan 7, 1990.",
                    ]}
                    highlightPhrase="buckled under centuries of uneven load"
                    citation="Burland, Jamiolkowski & Viggiani (2009) · Int. J. Geoengineering"
                    pointerLabel="SAME RUBBLE CORE AS PISA"
                    theme="blueprint"
                  />
                ),
              },
              {
                id: "ch03_pisa_closed_broll",
                startFrame: b0[2],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_05_marble_columns_4k.mp4"
                    imageSrc="media/ep18/broll_05_poster.jpg"
                    fieldStamp="JANUARY 7, 1990 • DOORS LOCKED • HOUSES EVACUATED"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Failed Naive Fixes (1838 Catino + 1934 80-Ton Grout) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_grout_pour_broll",
                startFrame: b1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_07_cement_grout_4k.mp4"
                    imageSrc="media/ep18/broll_07_poster.jpg"
                    fieldStamp="1934 INTERVENTION • 361 BOREHOLES • 80 TONS GROUT"
                  >
                    <BrollMarkerHighlight
                      kind="circle"
                      x={640}
                      y={360}
                      width={420}
                      height={260}
                      label="DISTURBED WATER TABLE"
                      startFrame={10}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_debunked_fixes_compare",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="TWO CENTURIES OF BACKFIRING RESCUES"
                    headline="EVERY 'OBVIOUS' FIX MADE THE LEAN WORSE"
                    drawingNumber="CMP 18-04"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 34, width: "100%", alignItems: "center" }}>
                      <div style={{ display: "flex", gap: 60, width: "100%", justifyContent: "center" }}>
                        <div style={{ position: "relative", width: 640 }}>
                          <BlueprintSpecCard eyebrow="1838 · CATINO WALKWAY TRENCH" title="DUG OUT BURIED COLUMNS" width={640} accent="crimson">
                            <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 52, fontWeight: 700, color: V10_COLORS.crimsonText }}>
                              +0.5° SUDDEN SOUTH LURCH
                            </div>
                            <div style={{ marginTop: 12, fontFamily: V10_FONTS.mono, fontSize: 17, color: V10_COLORS.line }}>
                              EXCAVATION PIERCED SHALLOW GROUNDWATER TABLE
                            </div>
                            <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 16, color: V10_COLORS.lineMuted }}>
                              WATER FLOODED THE PIT &amp; SOFTENED SOUTH SILT
                            </div>
                          </BlueprintSpecCard>
                          <div style={{ position: "absolute", inset: 0, opacity: 0.42, pointerEvents: "none" }}>
                            <BlueprintMarkerAnnotate kind="x-slash" width={640} height={240} startFrame={22} durationFrames={18} />
                          </div>
                        </div>

                        <div style={{ position: "relative", width: 640 }}>
                          <BlueprintSpecCard eyebrow="1934 · CEMENT GROUT INJECTION" title="361 HOLES + 80 TONS GROUT" width={640} accent="crimson">
                            <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 52, fontWeight: 700, color: V10_COLORS.crimsonText }}>
                              ACCELERATED SOUTH TILT
                            </div>
                            <div style={{ marginTop: 12, fontFamily: V10_FONTS.mono, fontSize: 17, color: V10_COLORS.line }}>
                              DRILLING VIBRATION + TEMPORARY DEWATERING
                            </div>
                            <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 16, color: V10_COLORS.lineMuted }}>
                              JOLTED THE MONUMENT CLOSER TO COLLAPSE
                            </div>
                          </BlueprintSpecCard>
                          <div style={{ position: "absolute", inset: 0, opacity: 0.42, pointerEvents: "none" }}>
                            <BlueprintMarkerAnnotate kind="x-slash" width={640} height={240} startFrame={34} durationFrames={18} />
                          </div>
                        </div>
                      </div>
                      {/* Direct-on-grid dual failure cross-section schematics */}
                      <svg viewBox="0 0 1340 210" style={{ width: 1340, height: 210 }}>
                        {/* Left: 1838 Catino Flooded Trench */}
                        <path d="M 40 120 L 200 120 L 220 176 L 440 176 L 460 120 L 620 120" fill="none" stroke={V10_COLORS.line} strokeWidth={2.8} />
                        <rect x={222} y={142} width={216} height={34} fill="rgba(217,38,38,0.34)" stroke={V10_COLORS.crimsonText} strokeWidth={2} />
                        <g transform="translate(330, 176) rotate(7)">
                          <rect x={-56} y={-146} width={112} height={146} fill="rgba(31,108,194,0.68)" stroke={V10_COLORS.line} strokeWidth={2.4} />
                        </g>
                        <text x={330} y={202} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.crimsonText}>
                          CATINO BASIN FLOODED → CLAY WEAKENED
                        </text>
                        {/* Right: 1934 361-Borehole Cement Grout */}
                        <line x1={720} y1={134} x2={1300} y2={134} stroke={V10_COLORS.line} strokeWidth={2.8} />
                        <g transform="translate(1010, 134) rotate(7)">
                          <rect x={-56} y={-118} width={112} height={118} fill="rgba(31,108,194,0.68)" stroke={V10_COLORS.line} strokeWidth={2.4} />
                        </g>
                        {[860, 910, 960, 1060, 1110, 1160].map((gx) => (
                          <line key={gx} x1={gx} y1={116} x2={gx + (gx < 1010 ? 22 : -22)} y2={176} stroke={V10_COLORS.crimsonText} strokeWidth={3} strokeDasharray="5 4" />
                        ))}
                        <text x={1010} y={202} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.crimsonText}>
                          361 DRILL BOREHOLES → VIBRATION JOLT
                        </text>
                      </svg>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch03_catino_hydro_schematic",
                startFrame: b1[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-08 // 1838 CATINO"
                    eyebrow="GROUNDWATER SENSITIVITY"
                    headline="DIGGING AROUND THE BASE FLOODED THE RING"
                  >
                    <svg viewBox="0 0 1240 600" style={{ width: "100%", height: "100%" }}>
                      <rect x={80} y={340} width={1080} height={210} fill="rgba(10,45,96,0.56)" stroke="rgba(248,250,253,0.35)" strokeWidth={1.6} />
                      <DrawOnPath d="M 80 340 L 390 340 L 410 412 L 830 412 L 850 340 L 1160 340" startFrame={0} durFrames={22} weight="hero" color={V10_COLORS.line} />
                      {/* Flooded Catino pit water */}
                      <rect x={412} y={376} width={416} height={36} fill="rgba(217,38,38,0.34)" stroke={V10_COLORS.crimsonText} strokeWidth={2.2} />
                      <text x={620} y={400} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.line}>
                        GROUNDWATER INFLOW INSIDE 1838 CATINO PIT
                      </text>
                      {/* Tower lower drum sitting in flooded basin */}
                      <g transform="translate(620, 412) rotate(5.5)">
                        <rect x={-110} y={-10} width={220} height={30} fill="rgba(31,108,194,0.86)" stroke={V10_COLORS.line} strokeWidth={2.6} />
                        <rect x={-78} y={-278} width={156} height={268} fill="rgba(31,108,194,0.62)" stroke={V10_COLORS.line} strokeWidth={2.6} />
                        {[0, 1, 2, 3].map((k) => (
                          <line key={k} x1={-78} y1={-56 - k * 54} x2={78} y2={-56 - k * 54} stroke={V10_COLORS.line} strokeWidth={1.8} />
                        ))}
                      </g>
                      <ForceVector x1={220} y1={435} x2={400} y2={394} label="WATER TABLE SEEPAGE" accent startFrame={8} />
                      <ForceVector x1={1020} y1={435} x2={840} y2={394} label="SOUTH CLAY WEAKENED" accent startFrame={12} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_1990_committee_freeze_preview",
                startFrame: b1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-09 // 1990 COMMITTEE"
                    eyebrow="REVERSIBLE FIRST-AID APPROACH"
                    headline="STOP THE CRUSH BEFORE TOUCHING THE SOIL"
                    tone="deep-lab"
                  >
                    <UnderExcavationAugerSim mode="black_september" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: 1993 Reversible Counterweight Photo */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_lead_photo_proof",
                startFrame: 0,
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep18/plate_pisa_lead_counterweight.jpg"
                    fieldStamp="1993 • 600 TONS OF CAST LEAD ON NORTH PLINTH"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Steel Tendons, 600T Lead, & September 1995 Black September Liquid Nitrogen Disaster */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_lead_sticker_broll",
                startFrame: b3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_15_marble_arches_4k.mp4"
                    imageSrc="media/ep18/broll_15_poster.jpg"
                    fieldStamp="1992–1994 • HOOP TENDONS + NORTH LEAD RING"
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep18/cutout_lead_ingot_stack_3d.png"
                      label="600 TONS LEAD INGOTS"
                      sublabel="REVERSIBLE NORTH COUNTERWEIGHT"
                      position="bottom-right"
                      startFrame={6}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_tendon_counterweight_bp",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-10 // HOOP TENDONS"
                    eyebrow="1992–1994 TEMPORARY STABILIZATION"
                    headline="STEEL CORSET + 600-TON COUNTERWEIGHT"
                  >
                    <svg viewBox="0 0 1240 600" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 100 450 L 1140 450" startFrame={0} durFrames={18} weight="hero" color={V10_COLORS.line} />
                      <g transform="translate(560, 450) rotate(5.2)">
                        <rect x={-110} y={-24} width={220} height={24} fill="rgba(31,108,194,0.84)" stroke={V10_COLORS.line} strokeWidth={2.6} />
                        <rect x={-76} y={-320} width={152} height={296} fill="rgba(31,108,194,0.62)" stroke={V10_COLORS.line} strokeWidth={2.6} />
                        {/* 18 lightly tensioned stainless steel hoop tendons on 2nd story */}
                        {[-124, -112, -100, -88].map((hy) => (
                          <line key={hy} x1={-84} y1={hy} x2={84} y2={hy} stroke={V10_COLORS.brass} strokeWidth={4} />
                        ))}
                        {/* 600T Lead ingots on North side */}
                        <rect x={-184} y={-68} width={96} height={44} fill="rgba(245,200,75,0.34)" stroke={V10_COLORS.brass} strokeWidth={2.6} />
                        <line x1={-184} y1={-46} x2={-88} y2={-46} stroke={V10_COLORS.brass} strokeWidth={1.6} />
                      </g>
                      <ForceVector x1={210} y1={285} x2={415} y2={375} label="600 T DOWNWARD NORTH TORQUE" startFrame={8} />
                      <ForceVector x1={890} y1={310} x2={668} y2={335} label="18 STEEL HOOP TENDONS" startFrame={12} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_freeze_crisis_broll",
                startFrame: b3[2],
                cutAccent: "flash",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep18/broll_16_crawler_excavator_hd.mp4"
                    imageSrc="media/ep18/broll_16_poster.jpg"
                    fieldStamp="SEPTEMBER 1995 • LIQUID NITROGEN GROUND FREEZE"
                  />
                ),
              },
              {
                id: "ch03_black_sept_sim",
                startFrame: b3[3],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-11 // BLACK SEPTEMBER"
                    eyebrow="ICE EXPANSION & THAW SOFTENING"
                    headline="ONE NIGHT OF FREEZING = ONE YEAR OF TILT"
                    tone="deep-lab"
                  >
                    <UnderExcavationAugerSim mode="black_september" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch03_black_sept_splitflap",
                startFrame: b3[4],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="SEPTEMBER 1995 EMERGENCY RESPONSE"
                    headline="SCRAMBLING +300 TONS OF LEAD OVERNIGHT"
                    drawingNumber="CMP 18-05"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 60, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="EMERGENCY LEAD STACK"
                        fromValue="600 T"
                        toValue="900 T"
                        flipFrame={22}
                        flipDuration={16}
                        accent="crimson"
                        width={420}
                        fontSize={86}
                      />
                      <div style={{ position: "relative", width: 640 }}>
                        <BlueprintSpecCard eyebrow="BLACK SEPTEMBER FREEZE" title="LIQUID NITROGEN ANCHORS" width={640} accent="crimson">
                          <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 50, fontWeight: 700, color: V10_COLORS.crimsonText }}>
                            4 ARC-SECONDS IN ONE NIGHT
                          </div>
                          <div style={{ marginTop: 12, fontFamily: V10_FONTS.mono, fontSize: 17, color: V10_COLORS.line }}>
                            ICE LENSES HEAVED CLAY THEN THAW-SOFTENED IT
                          </div>
                          <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 16, color: V10_COLORS.lineMuted }}>
                            ANCHOR DRILLING HALTED IMMEDIATELY
                          </div>
                        </BlueprintSpecCard>
                        <div style={{ position: "absolute", inset: 0, opacity: 0.42, pointerEvents: "none" }}>
                          <BlueprintMarkerAnnotate kind="x-slash" width={640} height={260} startFrame={28} durationFrames={16} />
                        </div>
                      </div>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch03_black_sept_telemetry",
                startFrame: b3[5],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 18-12 // NIGHT LURCH"
                    eyebrow="INCLINOMETER ALARM TRACE"
                    headline="900 TONS HELD THE TOWER STILL"
                    tone="deep-lab"
                  >
                    <UnderExcavationAugerSim mode="black_september" />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Black September Stakes Close */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch03_emergency_lead_plate",
                startFrame: b4[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep18/plate_pisa_lead_counterweight.jpg"
                    fieldStamp="900 TONS OF LEAD • BUYING TIME FOR A REAL FIX"
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep18/cutout_lead_ingot_stack_3d.png"
                      label="900 TONS COUNTERWEIGHT"
                      sublabel="600 T + 300 T EMERGENCY SCRAMBLE"
                      position="bottom-left"
                      startFrame={10}
                      durationFrames={150}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch03_lead_balance_summary",
                startFrame: b4[1],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="END OF TEMPORARY FIRST AID"
                    headline="900 TONS STOPPED THE SLIDE — NOT THE CAUSE"
                    drawingNumber="CMP 18-06"
                    tone="lit-drafting"
                  >
                    <BlueprintSpecCard eyebrow="GEOTECHNICAL LESSON" title="TOUCHING SOUTH SOIL WAKES A LANDSLIDE" width={920} accent="brass">
                      <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 54, fontWeight: 700, color: V10_COLORS.line }}>
                        THE PERMANENT FIX HAD TO COME FROM THE OPPOSITE SIDE
                      </div>
                      <div style={{ marginTop: 14, fontFamily: V10_FONTS.mono, fontSize: 18, color: V10_COLORS.brass }}>
                        NEXT: JOHN BURLAND&apos;S NORTH SOIL UNDER-EXCAVATION
                      </div>
                    </BlueprintSpecCard>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
