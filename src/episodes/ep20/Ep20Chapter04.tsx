import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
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
  BlueprintMarkerAnnotate,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BrollFloatingChart,
  BrollKineticStatPill,
  BrollMarkerHighlight,
  CinemaAudioBedV10,
  DimensionLine,
  DrawOnPath,
  ForceVector,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp20Chapter } from "./ep20Data";
import { Jp7HeatSinkTebSim } from "./Ep20Sims";
import { EP20_SPECIMEN_STAGES, renderEp20SpecimenSvg } from "./Ep20Specimen";

const TRANS = 16;

const Ch04NitrogenBlanketSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const dashShift = -(frame * 1.8);
  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.16);
  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      {/* Sealed Titanium Wing Fuel Tank Cutaway */}
      <rect x={140} y={110} width={960} height={340} rx={12} fill="rgba(10,45,96,0.78)" stroke="#FFFFFF" strokeWidth={3.2} />
      {/* Upper ullage head-space flooded with Inert Nitrogen (N2) instead of Oxygen */}
      <rect x={146} y={116} width={948} height={146} rx={8} fill="rgba(56,189,248,0.22)" />
      {/* Lower JP-7 liquid fuel body */}
      <rect x={146} y={262} width={948} height={182} rx={8} fill="rgba(245,200,75,0.26)" />
      <line x1={146} y1={262} x2={1094} y2={262} stroke={V10_COLORS.brass} strokeWidth={3} strokeDasharray="16 10" strokeDashoffset={dashShift} />

      <text x={620} y={178} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={48} fontWeight={700} fill="#38BDF8">
        INERT NITROGEN GAS BLANKET (0% OXYGEN)
      </text>
      <text x={620} y={224} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF" opacity={pulse}>
        DISPLACES AIR AS FUEL BURNS — HOT VAPOR CAN NEVER IGNITE INSIDE TANK
      </text>
      <text x={620} y={356} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={54} fontWeight={700} fill={V10_COLORS.brass}>
        PREHEATED JP-7 LIQUID · APPROACHING 300°C
      </text>
      <text x={620} y={404} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.lineMuted}>
        ABSORBS ~700 KW WASTE HEAT BEFORE REACHING BURNERS
      </text>
      <ForceVector x1={260} y1={56} x2={380} y2={112} label="PRESSURIZED N₂ FEED" startFrame={6} />
      <DimensionLine x1={140} y1={490} x2={1100} y2={490} label="CLOSED NITROGEN-INERTED WET TANK" offset={22} side="below" startFrame={10} fontSize={18} />
    </svg>
  );
};

const Ch04TebSixteenShotsSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const firedCount = Math.min(16, Math.max(1, Math.floor(frame / 7) + 1));
  const flash = 0.6 + 0.4 * Math.sin(frame * 0.25);
  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      <rect x={84} y={76} width={1072} height={428} rx={12} fill="rgba(10,31,58,0.82)" stroke={V10_COLORS.line} strokeWidth={2.8} />
      <text x={620} y={138} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill="#22C55E">
        TRIETHYLBORANE (TEB) CHEMICAL IGNITER • 600 ML PER ENGINE
      </text>
      <text x={620} y={200} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={46} fontWeight={700} fill="#FFFFFF">
        STRICTLY 16 GREEN-FLASH SHOTS PER FLIGHT
      </text>

      {/* 16 discrete green-flame TEB injection cells */}
      {Array.from({ length: 16 }, (_, idx) => {
        const col = idx % 8;
        const row = Math.floor(idx / 8);
        const x = 158 + col * 116;
        const y = 248 + row * 94;
        const active = idx < firedCount;
        return (
          <g key={idx}>
            <rect
              x={x}
              y={y}
              width={96}
              height={72}
              rx={8}
              fill={active ? "rgba(34,197,94,0.42)" : "rgba(20,86,166,0.52)"}
              stroke={active ? "#4ADE80" : "rgba(248,250,253,0.45)"}
              strokeWidth={active ? 3 : 2}
              opacity={idx === firedCount - 1 ? 0.75 + flash * 0.25 : 1}
            />
            <text
              x={x + 48}
              y={y + 46}
              textAnchor="middle"
              fontFamily={V10_FONTS.condensed}
              fontSize={34}
              fontWeight={700}
              fill={active ? "#FFFFFF" : V10_COLORS.lineMuted}
            >
              #{idx + 1}
            </text>
          </g>
        );
      })}

      <DrawOnPath d="M 158 456 L 1082 456" startFrame={8} durFrames={24} color="#22C55E" />
      <text x={620} y={488} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
        IGNITES ENGINE START + EVERY AFTERBURNER LIGHT-OFF — RUN OUT AND NO RELIGHT
      </text>
    </svg>
  );
};

export const Ep20Chapter04: React.FC = () => {
  const ch = getEp20Chapter("ch04");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations [20.53s, 17.37s, 9.37s, 23.40s, 11.90s, 13.53s] -> 16 directed shots (6 live B-roll, 1 Plate, 9 World 1)
  const b0 = buildShotGrid(seqDur[0], 3); // 6.84s each (Plate + World 1)
  const b1 = buildShotGrid(seqDur[1], 3); // 5.79s each (<= 6.2s for broll_11)
  const b2 = buildShotGrid(seqDur[2], 2); // 4.68s each
  const b3 = buildShotGrid(seqDur[3], 4); // 5.85s each
  const b4 = buildShotGrid(seqDur[4], 2); // 5.95s each
  const b5 = buildShotGrid(seqDur[5], 2); // 6.77s? Wait: put broll_15 in B3 (5.85s) so B5 is pure World 1 (6.77s < 7.5s)!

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
          { file: "audio/sfx/caliper_click.wav", startFrame: b0[1], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + b1[1], durationFrames: 42, volume: 0.12 },
          { file: "audio/sfx/sub_drop.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + b4[1], durationFrames: 40, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Fuel Puddles Under Twin Afterburners & Emergency Mach 1.5 Jet-A Cap */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_puddle_match_plate",
                startFrame: b0[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep20/plate_05_jp7_match_puddle.jpg"
                    fieldStamp="RUNWAY FUEL PUDDLES • ZERO EXPLOSIVE VAPOR"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch04_kerosene_vs_mach15_compare",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ORDINARY AIRLINE KEROSENE LIMIT"
                    headline="NORMAL JET FUEL BOILS INSIDE 300°C WINGS"
                    drawingNumber="CMP 20-08"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 44, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard eyebrow="STANDARD JET-A / JP-4" title="EXPLOSIVE VAPOR CLOUD" accent="crimson" width={540}>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                            Stray tarmac sparks or 300°C wing walls boil ordinary kerosene into volatile fumes instantly.
                          </div>
                          <div
                            style={{
                              marginTop: 12,
                              display: "inline-block",
                              background: V10_COLORS.crimsonPillBg,
                              color: "#FFFFFF",
                              padding: "6px 14px",
                              borderRadius: 5,
                              fontFamily: V10_FONTS.mono,
                              fontSize: 15,
                              fontWeight: 700,
                            }}
                          >
                            EMERGENCY SPEED CAP: MACH 1.5
                          </div>
                        </BlueprintSpecCard>
                        <BlueprintMarkerAnnotate kind="x-slash" width={540} height={240} startFrame={16} durationFrames={18} />
                      </div>
                      <BlueprintSpecCard eyebrow="CUSTOM SHELL + LOCKHEED BLEND" title="JP-7 LOW-VOLATILITY FUEL" accent="brass" width={540} revealStartFrame={26}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          Light volatile hydrocarbons stripped out so tanks survive 300°C wing walls without vapor lock.
                        </div>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 40, fontWeight: 700, color: V10_COLORS.brass }}>
                          CLEARED FOR MACH 3.2 CRUISE
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch04_emergency_cap_splitflap",
                startFrame: b0[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="FLIGHT MANUAL HARD LIMIT"
                    headline="WRONG FUEL CUTS TOP SPEED IN HALF"
                    drawingNumber="CMP 20-09"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 56, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap label="EMERGENCY JP-4 / JET-A" fromValue="MACH 3.2" toValue="MACH 1.5" flipFrame={18} accent="crimson" width={420} fontSize={84} />
                      <BlueprintSplitFlap label="JP-7 FLASH POINT" fromValue="38°C" toValue="60°C" flipFrame={34} accent="brass" width={420} fontSize={84} />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "right" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: JP-7 Chemistry — 60°C Flash Point Drowns a Lit Match */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_lit_match_broll",
                startFrame: b1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_11_lit_match_flame.mp4"
                    imageSrc="media/ep20/broll_11_poster.jpg"
                    fieldStamp="JP-7 FLASH POINT: 60°C • NEAR-ZERO VAPOR"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="MATCH-PROOF CHEMISTRY"
                      value="60°C FLASH"
                      sublabel="DROP A LIT MATCH IN COLD JP-7 AND IT DROWNS"
                      position="bottom-left"
                      accent="brass"
                      startFrame={8}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_match_flashpoint_sim",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-15"
                    eyebrow="HYDROCARBON VOLATILITY LAB"
                    headline="WHY JP-7 DROWNS A LIT MATCH"
                  >
                    <Jp7HeatSinkTebSim mode="match_flashpoint" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_kc135_jp7_broll",
                startFrame: b1[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_03_kc135_refuel_pd.mp4"
                    imageSrc="media/ep20/broll_03_poster.jpg"
                    fieldStamp="DEDICATED KC-135Q FLEET • EXCLUSIVE JP-7 TANKS"
                    loopVideo={false}
                  >
                    <BrollFloatingChart
                      title="FLASH POINT COMPARISON (°C)"
                      unitLabel="MINIMUM VAPOR IGNITION"
                      position="bottom-right"
                      startFrame={8}
                      durationFrames={115}
                      bars={[
                        { label: "Standard Jet-A", value: 38, displayValue: "38°C VOLATILE", accent: true },
                        { label: "SR-71 Custom JP-7", value: 60, displayValue: "60°C STABLE" },
                      ]}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: Second Job — JP-7 Becomes the Aircraft's Liquid Radiator */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_cockpit_radiator_broll",
                startFrame: b2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_07_cockpit_clouds.mp4"
                    imageSrc="media/ep20/broll_07_poster.jpg"
                    fieldStamp="25 KM UP • OUTSIDE AIR TOO HOT & THIN TO COOL"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="LIQUID HEAT SINK"
                      value="700 KW"
                      sublabel="FUEL COOLS COCKPIT, AVIONICS & HYDRAULICS"
                      position="top-right"
                      accent="brass"
                      startFrame={6}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_heatsink_teb_sim",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-16"
                    eyebrow="THERMAL LOOP ARCHITECTURE"
                    headline="JP-7 SOAKS UP 700 KW BEFORE BURNING"
                  >
                    <Jp7HeatSinkTebSim mode="heatsink_teb" />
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

        {/* BEAT 04: 700 kW Heat Exchangers, 300°C Preheated Burn & Inert Nitrogen Tank Blanket */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_specimen_stage2",
                startFrame: b3[0],
                render: () => (
                  <SpecimenSpine
                    specimenCode="SPEC-20 // SR-71A"
                    specimenName="TITANIUM THERMAL AIRFRAME"
                    stages={EP20_SPECIMEN_STAGES}
                    activeStageIndex={2}
                    stressLevel={0.78}
                    renderSpecimenSvg={renderEp20SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch04_usaf_refuel_broll",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_17_usaf_f16_refuel_pd.mp4"
                    imageSrc="media/ep20/broll_17_poster.jpg"
                    fieldStamp="700 KW HEAT SINK • PREHEATED TO ~300°C"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch04_nitrogen_blanket_mech",
                startFrame: b3[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-17"
                    eyebrow="ULLAGE EXPLOSION PREVENTION"
                    headline="INERT NITROGEN REPLACED OXYGEN IN EVERY TANK"
                  >
                    <Ch04NitrogenBlanketSvg />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_contrails_sky_broll",
                startFrame: b3[3],
                cutAccent: "flash",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_15_contrails_blue_sky.mp4"
                    imageSrc="media/ep20/broll_15_poster.jpg"
                    fieldStamp="STRATOSPHERIC CRUISE • NITROGEN-INERTED TANKS"
                    loopVideo={false}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "left" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 05: Spark Plug Fails -> Pyrophoric Triethylborane (TEB) Bright Green Fire */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_turbine_blades_broll",
                startFrame: b4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep20/broll_12_jet_turbine_blades.mp4"
                    imageSrc="media/ep20/broll_12_poster.jpg"
                    fieldStamp="PRATT & WHITNEY J58 • PYROPHORIC IGNITION"
                    loopVideo={false}
                  >
                    <BrollMarkerHighlight
                      kind="circle"
                      x={710}
                      y={270}
                      width={420}
                      height={420}
                      label="CHEMICAL TEB IGNITION ZONE"
                      color="#22C55E"
                      startFrame={10}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch04_spark_vs_teb_compare",
                startFrame: b4[1],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="IGNITION PARADOX"
                    headline="ORDINARY SPARK PLUGS CAN'T LIGHT JP-7"
                    drawingNumber="CMP 20-10"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 44, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <div style={{ position: "relative" }}>
                        <BlueprintSpecCard eyebrow="STANDARD IGNITER" title="ELECTRIC SPARK PLUG" accent="crimson" width={540}>
                          <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                            Fuel stubborn enough to drown a lit match ignores a conventional high-voltage arc.
                          </div>
                          <div
                            style={{
                              marginTop: 12,
                              display: "inline-block",
                              background: V10_COLORS.crimsonPillBg,
                              color: "#FFFFFF",
                              padding: "6px 14px",
                              borderRadius: 5,
                              fontFamily: V10_FONTS.mono,
                              fontSize: 15,
                              fontWeight: 700,
                            }}
                          >
                            ZERO COMBUSTION START
                          </div>
                        </BlueprintSpecCard>
                        <BlueprintMarkerAnnotate kind="x-slash" width={540} height={240} startFrame={14} durationFrames={18} />
                      </div>
                      <BlueprintSpecCard eyebrow="PYROPHORIC LIQUID" title="TRIETHYLBORANE (TEB)" accent="brass" width={540} revealStartFrame={24}>
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 22, color: V10_COLORS.line }}>
                          Spontaneously erupts into bright green fire the millisecond it contacts oxygen in the chamber.
                        </div>
                        <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 40, fontWeight: 700, color: "#4ADE80" }}>
                          600 ML • 16 SHOTS PER ENGINE
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 06: Strictly 16 Green-Flash Shots & Transition to Inlet Shock Problem */}
        <TransitionSeries.Sequence durationInFrames={seqDur[5]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch04_teb_16_shots_mech",
                startFrame: b5[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-18"
                    eyebrow="FINITE IGNITION BUDGET"
                    headline="600 ML TEB = 16 GREEN FLASHES PER ENGINE"
                  >
                    <Ch04TebSixteenShotsSvg />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch04_inlet_bridge_mech",
                startFrame: b5[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 20-19"
                    eyebrow="NEXT BOTTLENECK: SUPERSONIC INFLOW"
                    headline="BURNERS LIT — NOW STOP MACH 3 AIR FROM SHREDDING THE ENGINE"
                  >
                    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
                      <polygon points="180,270 460,165 460,375" fill="rgba(245,200,75,0.28)" stroke={V10_COLORS.brass} strokeWidth={3.5} />
                      <rect x={460} y={145} width={580} height={250} rx={12} fill="rgba(10,45,96,0.78)" stroke="#FFFFFF" strokeWidth={3} />
                      <text x={750} y={248} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={54} fontWeight={700} fill="#FFFFFF">
                        MACH 3.2 → &lt; MACH 0.5
                      </text>
                      <text x={750} y={306} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.brass}>
                        AIR MUST SLOW SUBSONIC BEFORE TOUCHING BLADE #1
                      </text>
                      <ForceVector x1={60} y1={270} x2={176} y2={270} label="MACH 3.2" startFrame={6} />
                      <DimensionLine x1={180} y1={438} x2={1040} y2={438} label="J58 TRANSLATING SPIKE & BYPASS SYSTEM" offset={22} side="below" startFrame={12} fontSize={18} />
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
