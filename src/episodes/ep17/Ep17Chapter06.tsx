import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import { DepthLayeredHero } from "../../components/DepthLayeredHero";
import {
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import { Blueprint3DFieldStage, PrimarySourceProofCard } from "../../components/v9";
import {
  BlueprintMechanismBeat,
  CinemaAudioBedV10,
  DimensionLine,
  DraftingDeskCompareBeat,
  DrawOnPath,
  ForceVector,
  RealWorldProofBeat,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp17Chapter } from "./ep17Data";
import { EmasCellularCrushSim } from "./Ep17Sims";

const TRANS = 16;

export const Ep17Chapter06: React.FC = () => {
  const ch = getEp17Chapter("ch06");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  const b0 = buildShotGrid(seqDur[0], 4);
  const b1 = buildShotGrid(seqDur[1], 5);
  const b2 = buildShotGrid(seqDur[2], 4);
  const b3 = buildShotGrid(seqDur[3], 4);
  const b4 = buildShotGrid(seqDur[4], 3);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmFile={ch.bgmFile}
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        openingSting="audio/sfx/blueprint_unfold.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/seismic_impact.wav", startFrame: seqDur[0] + seqDur[1] + b2[2], durationFrames: 44, volume: 0.14 },
          { file: "audio/sfx/paper_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + b3[0], durationFrames: 32, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Crowded city runways (LaGuardia, JFK, Boston Logan) with zero 300 m overrun */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_jetliner_broll",
                startFrame: b0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep17/broll_09_jetliner_runway_daylight.mp4"
                    imageSrc="media/ep17/plate_airport_emas_runway_daylight.jpg"
                    fieldStamp="CITY AIRPORT RUNWAYS • SAME ARREST CRISIS"
                  />
                ),
              },
              {
                id: "ch06_runway_crisis_bp",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-06A // RUNWAY END"
                    eyebrow="LAGUARDIA • JFK • BOSTON LOGAN"
                    headline="ZERO ROOM FOR A 300-METER SAFETY OVERRUN"
                  >
                    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
                      <rect x={80} y={200} width={660} height={150} fill="rgba(22,58,102,0.72)" stroke={V10_COLORS.line} strokeWidth={2.8} />
                      <line x1={120} y1={275} x2={700} y2={275} stroke={V10_COLORS.lineMuted} strokeWidth={3} strokeDasharray="24 18" />
                      <rect x={740} y={200} width={170} height={150} fill={V10_COLORS.crimsonGlow} stroke={V10_COLORS.crimson} strokeWidth={3} />
                      <text x={825} y={282} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill={V10_COLORS.line}>EMAS</text>
                      <rect x={910} y={160} width={250} height={230} fill="rgba(10,31,58,0.88)" stroke={V10_COLORS.brass} strokeWidth={2} strokeDasharray="8 6" />
                      <text x={1035} y={282} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fill={V10_COLORS.brass}>DEEP BAY WATER</text>
                      <DimensionLine x1={740} y1={415} x2={910} y2={415} label="COMPACT CRUSH BED" offset={20} startFrame={8} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_truck_to_jet_desk",
                startFrame: b0[2],
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="CROSS-DOMAIN PHYSICS" headline="FROM MOUNTAIN PASSES TO RUNWAY ENDS">
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, width: "100%", maxWidth: 1420 }}>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.22)", padding: "34px 38px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.paper }}>40-TON SEMI-TRUCK</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 72, fontWeight: 700, color: V10_COLORS.deskInk }}>130 KM/H</div>
                        <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>Loose pea gravel trough beside steep mountain pass.</div>
                      </div>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(200,30,30,0.45)", padding: "34px 38px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.crimson }}>OVERRUNNING AIRLINER</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 72, fontWeight: 700, color: V10_COLORS.crimson }}>70 KNOTS</div>
                        <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>Same 130 km/h speed — zero space beside urban water.</div>
                      </div>
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "ch06_resa_spec_bp",
                startFrame: b0[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-06B // FAA RESA"
                    eyebrow="STANDARD VS CONSTRAINED"
                    headline="300 M STANDARD OVERRUN VS 120 M EMAS"
                  >
                    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
                      <rect x={120} y={160} width={960} height={68} fill="rgba(22,58,102,0.55)" stroke={V10_COLORS.lineMuted} strokeWidth={2.2} />
                      <text x={145} y={204} fontFamily={V10_FONTS.mono} fontSize={19} fill={V10_COLORS.line}>STANDARD FAA RUNWAY SAFETY AREA: 300 METERS (1,000 FT)</text>
                      <rect x={120} y={290} width={390} height={68} fill={V10_COLORS.crimsonGlow} stroke={V10_COLORS.crimson} strokeWidth={2.8} />
                      <text x={145} y={334} fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill={V10_COLORS.crimsonText}>EMAS CRUSH BED: ~120 M</text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "right" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: Why loose gravel fails for jets (FOD!) -> 3,000+ EMAS cellular cement blocks */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_fod_hazard_bp",
                startFrame: b1[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-06C // TURBINE FOD"
                    eyebrow="WHY AIRPORTS BAN LOOSE GRAVEL"
                    headline="JET BLAST WOULD SHRED TURBINE FAN BLADES"
                  >
                    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
                      <rect x={180} y={190} width={280} height={150} rx={24} fill="rgba(22,58,102,0.85)" stroke={V10_COLORS.line} strokeWidth={3} />
                      <text x={320} y={272} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.line}>TURBOFAN</text>
                      <ForceVector x1={470} y1={265} x2={980} y2={265} label="" accent startFrame={6} />
                      <text x={725} y={230} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill={V10_COLORS.crimsonText}>HIGH-VELOCITY EXHAUST LAUNCHES LOOSE STONES</text>
                      <text x={620} y={420} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fill={V10_COLORS.crimsonText}>SOLUTION: BIND THE ENERGY SPONGE INTO SOLID CRUSHABLE BLOCKS</text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_emas_plate_loupe",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep17/plate_airport_emas_runway_daylight.jpg"
                    fieldStamp="FAA EMAS • ENGINEERED MATERIAL ARRESTING SYSTEM"
                    loupe={{
                      targetX: 0.54,
                      targetY: 0.62,
                      loupeX: 0.76,
                      loupeY: 0.34,
                      loupeRadius: 155,
                      zoom: 2.3,
                      label: "3,000+ CELLULAR BLOCKS",
                      accent: EDITORIAL.oxidizedBrass,
                    }}
                  />
                ),
              },
              {
                id: "ch06_emas_sim",
                startFrame: b1[2],
                cutAccent: "flash",
                render: () => <EmasCellularCrushSim />,
              },
              {
                id: "ch06_cellular_anatomy_desk",
                startFrame: b1[3],
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="SOLID PEA-GRAVEL COUSIN" headline="CELLULAR CEMENT PACKED WITH AIR BUBBLES">
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 26, width: "100%", maxWidth: 1460 }}>
                      {[
                        { tag: "BLOCK COUNT", big: "3,000+", desc: "Interlocking pre-cast cellular concrete blocks per runway bed." },
                        { tag: "INTERIOR", big: "AIR FOAM", desc: "Microscopic air voids engineered to collapse at exact tire stress." },
                        { tag: "TOP SKIN", big: "SEALED", desc: "Weatherproof surface blocks jet blast & FOD completely." },
                      ].map((c) => (
                        <div key={c.tag} style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.22)", padding: "30px 28px" }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, fontWeight: 700, color: V10_COLORS.paper }}>{c.tag}</div>
                          <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 64, fontWeight: 700, color: V10_COLORS.crimson }}>{c.big}</div>
                          <div style={{ marginTop: 10, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656", lineHeight: 1.4 }}>{c.desc}</div>
                        </div>
                      ))}
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "ch06_crush_calibration_bp",
                startFrame: b1[4],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-06D // CRUSH CURVE"
                    eyebrow="CALIBRATED FAILURE STRESS"
                    headline="STRONG ENOUGH TO SEAL — WEAK ENOUGH TO CRUSH"
                  >
                    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 140 420 L 260 220 L 1060 220" startFrame={0} durFrames={26} weight="hero" color={V10_COLORS.brass} />
                      <text x={660} y={196} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill={V10_COLORS.brass}>FLAT CRUSHING PLATEAU — SMOOTH DECELERATION</text>
                      <DimensionLine x1={260} y1={450} x2={1060} y2={450} label="CONSTANT ENERGY DRAIN WITHOUT SPIKING GEAR LOAD" offset={20} startFrame={10} />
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

        {/* BEAT 03: Fire trucks drive across top vs airliners punch through & crush blocks to dust */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_jetliner_broll_2",
                startFrame: b2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep17/broll_09_jetliner_runway_daylight.mp4"
                    imageSrc="media/ep17/plate_airport_emas_runway_daylight.jpg"
                    fieldStamp="70 KNOTS (130 KM/H) OVERRUN ARREST"
                  />
                ),
              },
              {
                id: "ch06_dual_threshold_desk",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="CALIBRATED TOP CRUST" headline="SUPPORTS FIRE TRUCKS — CATCHES JETS">
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, width: "100%", maxWidth: 1420 }}>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.24)", padding: "34px 38px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.paper }}>RESCUE FIRE TRUCK</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 66, fontWeight: 700, color: V10_COLORS.paper }}>DRIVES ACROSS</div>
                        <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>Lower tire footprint pressure rides cleanly on top skin.</div>
                      </div>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(200,30,30,0.48)", padding: "34px 38px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.crimson }}>HEAVY JETLINER GEAR</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 66, fontWeight: 700, color: V10_COLORS.crimson }}>CRUSHES TO DUST</div>
                        <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>High-pressure tires punch straight down into airy cement.</div>
                      </div>
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "ch06_emas_sim_2",
                startFrame: b2[2],
                cutAccent: "flash",
                render: () => <EmasCellularCrushSim />,
              },
              {
                id: "ch06_gear_strut_bp",
                startFrame: b2[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-06E // GEAR PROTECTION"
                    eyebrow="STRUCTURAL SAFETY MARGIN"
                    headline="DRAINS MOMENTUM WITHOUT SNAPPING LANDING GEAR"
                  >
                    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 120 340 L 1120 340" startFrame={0} durFrames={20} weight="hero" color={V10_COLORS.line} />
                      <rect x={420} y={140} width={380} height={110} fill="rgba(22,58,102,0.72)" stroke={V10_COLORS.line} strokeWidth={2.6} />
                      <text x={610} y={205} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={40} fontWeight={700} fill={V10_COLORS.line}>AIRLINER FUSELAGE</text>
                      <line x1={610} y1={250} x2={610} y2={365} stroke={V10_COLORS.brass} strokeWidth={8} />
                      <circle cx={610} cy={380} r={34} fill={V10_COLORS.crimsonGlow} stroke={V10_COLORS.crimson} strokeWidth={3.5} />
                      <ForceVector x1={810} y1={380} x2={665} y2={380} label="" accent startFrame={8} />
                      <text x={820} y={342} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill={V10_COLORS.crimsonText}>PROGRESSIVE CRUSH DRAG</text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Verified FAA EMAS safety record — 121 runway ends, 70 airports, 26 aircraft, 497 people */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_faa_primary_source",
                startFrame: b3[0],
                render: () => (
                  <PrimarySourceProofCard
                    theme="paper"
                    sourceName="FEDERAL AVIATION ADMINISTRATION (FAA)"
                    dateLabel="EMAS ARRESTMENTS RECORD • DEC 2026"
                    headline="Crushable Cellular Concrete Beds Have Caught 26 Overrunning Aircraft"
                    quoteLines={[
                      "Installed on 121 U.S. runway ends across 70 airports,",
                      "Engineered Material Arresting Systems have safely stopped",
                      "26 overrunning aircraft carrying 497 crew and passengers.",
                    ]}
                    highlightPhrase="26 overrunning aircraft carrying 497 crew and passengers."
                    citation="FAA Office of Airports — EMAS Fact Sheet & Verified Incident Ledger"
                    pointerLabel="497 LIVES SAVED"
                  />
                ),
              },
              {
                id: "ch06_emas_runway_plate_2",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep17/plate_airport_emas_runway_daylight.jpg"
                    fieldStamp="121 U.S. RUNWAY ENDS • 70 AIRPORTS"
                  />
                ),
              },
              {
                id: "ch06_3d_emas_field",
                startFrame: b3[2],
                cutAccent: "flash",
                render: () => (
                  <Blueprint3DFieldStage
                    mode="stress-bend"
                    eyebrow="3D CELLULAR COLLAPSE FIELD"
                    title="70-KNOT CRUSH FIELD"
                    formula="E = STRESS × VOL"
                    metricTag="26 AIRCRAFT • 497 PEOPLE"
                    accent={EDITORIAL.oxidizedBrass}
                  />
                ),
              },
              {
                id: "ch06_faa_scorecard_desk",
                startFrame: b3[3],
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="VERIFIED AVIATION IMPACT" headline="FOUR HUNDRED NINETY-SEVEN LIVES PROTECTED">
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28, width: "100%", maxWidth: 1440 }}>
                      {[
                        { tag: "U.S. INSTALLATIONS", val: "121", sub: "Runway ends across 70 airports" },
                        { tag: "OVERRUNNING JETS", val: "26", sub: "Aircraft stopped safely on-airport" },
                        { tag: "CREW & PASSENGERS", val: "497", sub: "Carried aboard arrested flights" },
                      ].map((m) => (
                        <div key={m.tag} style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.24)", padding: "34px 30px" }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, fontWeight: 700, color: V10_COLORS.paper }}>{m.tag}</div>
                          <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 92, fontWeight: 700, color: V10_COLORS.crimson, lineHeight: 0.92 }}>{m.val}</div>
                          <div style={{ marginTop: 10, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>{m.sub}</div>
                        </div>
                      ))}
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 05: Resolution — The three sacrificial energy sponges & surfaces engineered to give way */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch06_three_sponges_desk",
                startFrame: b4[0],
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="UNIFIED ENGINEERING LESSON" headline="THREE SURFACES ENGINEERED TO GIVE WAY">
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28, width: "100%", maxWidth: 1460 }}>
                      {[
                        { tag: "01 MOUNTAIN PASS", title: "PEA GRAVEL", stat: "R = 0.25 • 188 M", body: "Smooth river pebbles part like a fluid, pinning 40-ton axles." },
                        { tag: "02 TIGHT CANYON", title: "STEEL TAPE", stat: "150 M • 1/3 LENGTH", body: "Coiled alloy ribbons bend through staggered pins to drain 23 MJ." },
                        { tag: "03 CITY RUNWAY", title: "EMAS CEMENT", stat: "26 JETS • 497 PEOPLE", body: "Airy cellular concrete crumbles under Boeing 737 landing gear." },
                      ].map((card) => (
                        <div key={card.tag} style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.26)", borderTop: `6px solid ${V10_COLORS.paper}`, padding: "30px 28px" }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, fontWeight: 700, color: V10_COLORS.crimson }}>{card.tag}</div>
                          <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 58, fontWeight: 700, color: V10_COLORS.paper }}>{card.title}</div>
                          <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 17, fontWeight: 700, color: V10_COLORS.brass }}>{card.stat}</div>
                          <div style={{ marginTop: 12, fontFamily: V10_FONTS.mono, fontSize: 17, color: "#3A4656", lineHeight: 1.4 }}>{card.body}</div>
                        </div>
                      ))}
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "ch06_final_blueprint_principle",
                startFrame: b4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-06F // FINAL LAW"
                    eyebrow="THE SMARTEST WAY TO BEAT MOMENTUM"
                    headline="NOT A STRONGER WALL — A SURFACE THAT YIELDS"
                  >
                    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 140 270 L 1100 270" startFrame={0} durFrames={24} weight="hero" color={V10_COLORS.line} />
                      <circle cx={300} cy={270} r={46} fill="rgba(22,58,102,0.85)" stroke={V10_COLORS.brass} strokeWidth={3} />
                      <text x={300} y={278} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.line}>PEBBLES</text>
                      <circle cx={620} cy={270} r={46} fill="rgba(22,58,102,0.85)" stroke={V10_COLORS.crimson} strokeWidth={3} />
                      <text x={620} y={278} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.line}>STEEL</text>
                      <circle cx={940} cy={270} r={46} fill="rgba(22,58,102,0.85)" stroke={V10_COLORS.brass} strokeWidth={3} />
                      <text x={940} y={278} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.line}>EMAS</text>
                      <text x={620} y={405} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.brass}>
                        CONTROLLED SACRIFICE SAVES LIVES
                      </text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch06_closing_hero",
                startFrame: b4[2],
                render: () => (
                  <DepthLayeredHero
                    bgImageSrc="media/ep17/empty_alpine_pass_daylight.jpg"
                    fgCutoutSrc="media/ep17/semi_tractor_cutout.png"
                    giantBackText="GIVE WAY"
                    giantBackColor={EDITORIAL.boneWhite}
                    giantBackOpacity={0.9}
                    giantFontSize={290}
                    giantTopPx={185}
                    topEyebrow="BLUEPRINT EARTH // EPISODE 17"
                    topHeadline="ENGINEERED TO YIELD"
                    topAccentColor={EDITORIAL.oxidizedBrass}
                    lightingMode="daylight"
                    fgWidthPx={1020}
                    fgBottomPx={-20}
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
