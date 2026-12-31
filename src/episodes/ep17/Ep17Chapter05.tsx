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
import { LogScaleRuler } from "../../components/v9";
import {
  BlueprintMechanismBeat,
  CadModel3D,
  CinemaAudioBedV10,
  DimensionLine,
  DraftingDeskCompareBeat,
  DrawOnPath,
  ForceVector,
  MechanismPanel,
  RealWorldProofBeat,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp17Chapter } from "./ep17Data";
import { EP17_SPECIMEN_STAGES, renderEp17SpecimenSvg } from "./Ep17Specimen";
import { DragnetBenderMesh } from "./Ep17Cad3D";
import { SteelTapeBenderSim } from "./Ep17Sims";

const TRANS = 16;

export const Ep17Chapter05: React.FC = () => {
  const ch = getEp17Chapter("ch05");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  const b0 = buildShotGrid(seqDur[0], 5);
  const b1 = buildShotGrid(seqDur[1], 4);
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
        openingSting="audio/sfx/breaker_snap.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/metal_clank.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + b3[1], durationFrames: 38, volume: 0.14 },
          { file: "audio/sfx/seismic_impact.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + b4[0], durationFrames: 42, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: Winter freeze threat — dust + rain turns fluid pea gravel into an ice skating rink */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_snow_pass_broll",
                startFrame: b0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep17/broll_08_snow_mountain_road.mp4"
                    imageSrc="media/ep17/empty_alpine_pass_daylight.jpg"
                    fieldStamp="WINTER MOUNTAIN PASS • FREEZE RISK"
                  />
                ),
              },
              {
                id: "ch05_ice_crust_bp",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-05A // WINTER SABOTAGE"
                    eyebrow="FREEZE-THAW FAILURE MODE"
                    headline="FROZEN DUST TURNS PEBBLES INTO CONCRETE"
                  >
                    <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
                      <rect x={100} y={240} width={1040} height={46} fill={V10_COLORS.crimsonGlow} stroke={V10_COLORS.crimson} strokeWidth={3} />
                      <text x={620} y={271} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill={V10_COLORS.crimsonText}>FROZEN ICE + SILT CRUST (SUB-ZERO NIGHT)</text>
                      <ForceVector x1={180} y1={190} x2={1020} y2={190} label="" accent startFrame={8} />
                      <text x={600} y={155} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={20} fontWeight={700} fill={V10_COLORS.crimsonText}>RUNAWAY RIG SKATES STRAIGHT TO FAR WALL</text>
                      <DimensionLine x1={140} y1={370} x2={1100} y2={370} label="ICE BRIDGES LOCK ROUND PEBBLES SOLID" offset={22} startFrame={12} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_dry_vs_frozen_desk",
                startFrame: b0[2],
                cutAccent: "flash",
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="OVERNIGHT DEGRADATION" headline="DRY FLUID SPONGE VS FROZEN CRUST">
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, width: "100%", maxWidth: 1420 }}>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.26)", padding: "34px 38px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.paper }}>DRY SCREENED BED</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 86, fontWeight: 700, color: V10_COLORS.paper }}>25% DRAG</div>
                        <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>Open air gaps let tires sink 50 cm immediately.</div>
                      </div>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(200,30,30,0.5)", padding: "34px 38px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.crimson }}>FROZEN SILT CRUST</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 86, fontWeight: 700, color: V10_COLORS.crimson }}>SKATING RINK</div>
                        <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>Water + road dust freezes solid between stones.</div>
                      </div>
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "ch05_pore_ice_bp",
                startFrame: b0[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-05B // PORE FREEZING"
                    eyebrow="MICROSCOPIC CAUSE"
                    headline="WHY DRAINAGE IS AS CRITICAL AS THE STONE"
                  >
                    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
                      <rect x={140} y={135} width={440} height={260} fill="rgba(22,58,102,0.58)" stroke={V10_COLORS.brass} strokeWidth={2.6} />
                      <text x={360} y={182} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fill={V10_COLORS.brass}>DRAINED AIR VOIDS</text>
                      <text x={360} y={272} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={48} fontWeight={700} fill={V10_COLORS.line}>FREE TO FLOW</text>

                      <rect x={660} y={135} width={440} height={260} fill={V10_COLORS.crimsonGlow} stroke={V10_COLORS.crimson} strokeWidth={2.6} />
                      <text x={880} y={182} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={17} fill={V10_COLORS.crimsonText}>TRAPPED RAIN + SILT</text>
                      <text x={880} y={272} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={48} fontWeight={700} fill={V10_COLORS.line}>FROZEN RIGID</text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_specimen_stage3",
                startFrame: b0[4],
                render: () => (
                  <SpecimenSpine
                    specimenCode="RIG-40T"
                    specimenName="40-TON RUNAWAY ARREST PROFILE"
                    stages={EP17_SPECIMEN_STAGES}
                    activeStageIndex={3}
                    stressLevel={0.96}
                    renderSpecimenSvg={renderEp17SpecimenSvg}
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blueprintFoldReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 02: Hidden under-bed drainage, salt brine & bi-weekly scarifier rakes */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_loader_refluff_broll",
                startFrame: b1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep17/broll_07_gravel_quarry_loader.mp4"
                    imageSrc="media/ep17/plate_gravel_bed_trough_daylight.jpg"
                    fieldStamp="POST-CATCH RE-FLUFF & BED MAINTENANCE"
                  />
                ),
              },
              {
                id: "ch05_subbed_plumbing_bp",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-05C // UNDER-BED DRAINAGE"
                    eyebrow="HIDDEN PLUMBING SYSTEM"
                    headline="PERFORATED PIPES PULL WATER OUT THROUGH THE FLOOR"
                    mechanismPanel={
                      <MechanismPanel
                        eyebrow="WINTER DEFENSE"
                        title="SUB-SURFACE SPEC"
                        position="bottom-right"
                        metrics={[
                          { label: "DRAINAGE", value: "PERFORATED PIPE" },
                          { label: "DE-ICING", value: "SALT BRINE" },
                          { label: "RAKE CYCLE", value: "EVERY 14 DAYS", accent: true },
                        ]}
                      />
                    }
                  >
                    <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
                      <rect x={120} y={140} width={760} height={190} fill="rgba(22,58,102,0.55)" stroke={V10_COLORS.line} strokeWidth={2.6} />
                      <text x={500} y={240} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.line}>1.0 M PEA GRAVEL LAYER</text>
                      <line x1={120} y1={330} x2={880} y2={330} stroke={V10_COLORS.brass} strokeWidth={3} strokeDasharray="12 8" />
                      <rect x={140} y={358} width={720} height={52} rx={26} fill="rgba(200,155,84,0.22)" stroke={V10_COLORS.brass} strokeWidth={3} />
                      <text x={500} y={392} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.brass}>PERFORATED SUB-BED DRAIN PIPE</text>
                      <ForceVector x1={230} y1={264} x2={230} y2={342} label="" startFrame={8} />
                      <text x={252} y={306} fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.line}>RAIN DRAINS DOWN</text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_maintenance_desk",
                startFrame: b1[2],
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="3-LAYER WINTER PROTOCOL" headline="HOW CREWS KEEP THE BED FLUID ALL WINTER">
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 26, width: "100%", maxWidth: 1460 }}>
                      {[
                        { tag: "01 DRAIN", big: "PIPES", text: "Geotextile fabric + floor drains strip rainwater before it freezes." },
                        { tag: "02 BRINE", big: "SALT", text: "Highway sprayers coat the surface with anti-icing brine pre-storm." },
                        { tag: "03 SCARIFY", big: "14 DAYS", text: "Heavy rake teeth fluff the stone every two weeks & after every catch." },
                      ].map((item) => (
                        <div key={item.tag} style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.22)", padding: "30px 28px" }}>
                          <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, fontWeight: 700, color: V10_COLORS.crimson }}>{item.tag}</div>
                          <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 64, fontWeight: 700, color: V10_COLORS.paper }}>{item.big}</div>
                          <div style={{ marginTop: 10, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656", lineHeight: 1.4 }}>{item.text}</div>
                        </div>
                      ))}
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "ch05_refluff_cycle_bp",
                startFrame: b1[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-05D // POST-CATCH RESET"
                    eyebrow="SINGLE-USE TRENCH"
                    headline="LOADERS RE-FLUFF THE ENTIRE BED AFTER EVERY SAVE"
                  >
                    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 120 340 L 520 340 L 620 410 L 720 340 L 1120 340" startFrame={0} durFrames={22} weight="hero" color={V10_COLORS.crimson} />
                      <DrawOnPath d="M 120 260 L 1120 260" startFrame={12} durFrames={22} weight="standard" color={V10_COLORS.brass} dasharray="10 8" />
                      <text x={620} y={230} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fill={V10_COLORS.brass}>RESTORED LEVEL 1.0 M UNCOMPACTED SURFACE</text>
                      <text x={620} y={455} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fill={V10_COLORS.crimsonText}>DEEP AXLE RUTS MUST BE PULLED & SCARIFIED IMMEDIATELY</text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanSlide({ direction: "left" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: Narrow cliffs with zero land for a 550 m downhill gravel bed */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_cliff_pass_broll",
                startFrame: b2[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep17/broll_02_mountain_pass_highway.mp4"
                    imageSrc="media/ep17/empty_alpine_pass_daylight.jpg"
                    fieldStamp="TETON PASS WY • AVON MOUNTAIN CT"
                  />
                ),
              },
              {
                id: "ch05_downhill_penalty_bp",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-05E // CLIFF CONSTRAINT"
                    eyebrow="NO ROOM FOR GRAVEL"
                    headline="DOWNHILL GRAVEL NEEDS OVER 500 METERS"
                  >
                    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 100 180 L 1120 340" startFrame={0} durFrames={22} weight="hero" color={V10_COLORS.crimson} />
                      <DimensionLine x1={120} y1={410} x2={1100} y2={410} label="550 M REQUIRED WHEN GRAVITY FIGHTS THE BED" offset={22} startFrame={8} />
                      <text x={620} y={140} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fill={V10_COLORS.line}>SHEER MOUNTAIN CLIFFS HAVE ZERO EXTRA LAND</text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_log_ruler_desk",
                startFrame: b2[2],
                cutAccent: "flash",
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="STOPPING FOOTPRINT SCALE" headline="GRAVEL VS STEEL CATCH-NET DISTANCE">
                    <LogScaleRuler
                      title="STOPPING DISTANCE (METERS • LOG SCALE)"
                      domainMin={1}
                      domainMax={1000}
                      activeValue={150}
                      theme="light"
                      accent={EDITORIAL.signalCrimson}
                      markers={[
                        { value: 1.5, label: "1.5 M • CONCRETE WALL (44 G FATAL)" },
                        { value: 150, label: "150 M • DRAGNET STEEL CATCH-NET" },
                        { value: 190, label: "190 M • UPHILL PEA GRAVEL BED" },
                        { value: 550, label: "550 M • DOWNHILL PEA GRAVEL BED" },
                      ]}
                    />
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "ch05_narrow_lane_bp",
                startFrame: b2[3],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 17-05F // COMPACT ARREST"
                    eyebrow="THE MECHANICAL BACKUP"
                    headline="STOP 23 MJ INSIDE ONE NARROW PAVED LANE"
                  >
                    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
                      <rect x={140} y={180} width={960} height={180} fill="rgba(22,58,102,0.55)" stroke={V10_COLORS.line} strokeWidth={2.5} />
                      {[240, 350, 460, 570, 680, 790, 900, 1010].map((x) => (
                        <line key={x} x1={x} y1={180} x2={x} y2={360} stroke={V10_COLORS.crimson} strokeWidth={3} strokeDasharray="8 6" />
                      ))}
                      <text x={620} y={145} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={19} fill={V10_COLORS.brass}>8 TO 10 SEQUENTIAL STAINLESS-STEEL CATCH NETS</text>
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

        {/* BEAT 04: Dragnet stainless catch-nets + coiled alloy steel tape pin bender */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_dragnet_loupe",
                startFrame: b3[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep17/plate_dragnet_steel_catchnet.jpg"
                    fieldStamp="DRAGNET ARRESTOR • TETON PASS & AVON MTN"
                    loupe={{
                      targetX: 0.52,
                      targetY: 0.56,
                      loupeX: 0.76,
                      loupeY: 0.34,
                      loupeRadius: 155,
                      zoom: 2.3,
                      label: "STAINLESS CATCH NETS",
                      accent: EDITORIAL.signalCrimson,
                    }}
                  />
                ),
              },
              {
                id: "ch05_steel_tape_sim",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => <SteelTapeBenderSim />,
              },
              {
                id: "ch05_cad3d_dragnet",
                startFrame: b3[2],
                cutAccent: "flash",
                render: () => (
                  <CadModel3D
                    eyebrow="3D ENERGY ABSORBER"
                    title="STEEL TAPE PIN BENDER"
                    drawingNumber="CAD 17-03"
                    cameraFrom={[5.8, 3.4, 7.2]}
                    cameraTo={[4.8, 2.7, 6.0]}
                    target={[0, 0, 0]}
                  >
                    <DragnetBenderMesh />
                  </CadModel3D>
                ),
              },
              {
                id: "ch05_snow_pass_broll_2",
                startFrame: b3[3],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep17/broll_08_snow_mountain_road.mp4"
                    imageSrc="media/ep17/plate_dragnet_steel_catchnet.jpg"
                    fieldStamp="ZERO FREEZE RISK • ALL-WEATHER MECHANICAL ARREST"
                  />
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 05: Plastic metal deformation absorbs 23 MJ in 150 m (1/3 the distance) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_tape_sim_payoff",
                startFrame: b4[0],
                render: () => <SteelTapeBenderSim />,
              },
              {
                id: "ch05_one_third_desk",
                startFrame: b4[1],
                cutAccent: "punch",
                render: () => (
                  <DraftingDeskCompareBeat eyebrow="PLASTIC DEFORMATION" headline="23 MJ ABSORBED IN ONE-THIRD THE DISTANCE">
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, width: "100%", maxWidth: 1420 }}>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(14,42,77,0.22)", padding: "34px 38px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: "#4A5568" }}>DOWNHILL GRAVEL BED</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 90, fontWeight: 700, color: "#4A5568" }}>550 M</div>
                        <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>Too long for narrow mountain canyons.</div>
                      </div>
                      <div style={{ background: "#FFFFFF", border: "2px solid rgba(200,30,30,0.5)", padding: "34px 38px" }}>
                        <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, fontWeight: 700, color: V10_COLORS.crimson }}>DRAGNET STEEL TAPE</div>
                        <div style={{ marginTop: 10, fontFamily: V10_FONTS.condensed, fontSize: 90, fontWeight: 700, color: V10_COLORS.crimson }}>150 M</div>
                        <div style={{ marginTop: 8, fontFamily: V10_FONTS.mono, fontSize: 18, color: "#3A4656" }}>Bending solid steel turns kinetic energy directly into heat.</div>
                      </div>
                    </div>
                  </DraftingDeskCompareBeat>
                ),
              },
              {
                id: "ch05_cad3d_dragnet_2",
                startFrame: b4[2],
                render: () => (
                  <CadModel3D
                    eyebrow="3D PLASTIC BEND"
                    title="CONSTANT FORCE WITH ZERO REBOUND"
                    drawingNumber="CAD 17-03B"
                    cameraFrom={[4.8, 2.7, 6.0]}
                    cameraTo={[6.0, 3.6, 7.2]}
                    target={[0, 0, 0]}
                  >
                    <DragnetBenderMesh />
                  </CadModel3D>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
