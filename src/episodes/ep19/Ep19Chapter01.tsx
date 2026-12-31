import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { EDITORIAL } from "../../design/tokens";
import {
  LiveFootageKineticSlam,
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
import { buildShotGrid, getEp19Chapter } from "./ep19Data";
import { EP19_SPECIMEN_STAGES, renderEp19SpecimenSvg } from "./Ep19Specimen";

const TRANS = 16;

const Ch01ThermalBridgeSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const dashShift = -(frame * 1.4);
  const shimmerX = 180 + ((frame * 7) % 880);
  const pulseOp = 0.65 + 0.35 * Math.sin(frame * 0.14);
  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      <rect x={160} y={130} width={920} height={130} fill="rgba(56,189,248,0.22)" stroke={V10_COLORS.line} strokeWidth={2.4} />
      <rect x={160} y={260} width={920} height={210} fill="rgba(10,45,96,0.78)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
      <DrawOnPath d="M 160 260 L 1080 260" startFrame={4} durFrames={24} weight="hero" color={V10_COLORS.brass} />
      <line x1={160} y1={260} x2={1080} y2={260} stroke="#FFFFFF" strokeWidth={2} strokeDasharray="14 10" strokeDashoffset={dashShift} opacity={0.72} />
      <circle cx={shimmerX} cy={260} r={7} fill={V10_COLORS.brass} opacity={pulseOp} />
      <text x={620} y={208} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={46} fontWeight={700} fill={V10_COLORS.line}>
        WARM 24°C SURFACE · LIGHTER
      </text>
      <text x={620} y={375} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={54} fontWeight={700} fill={V10_COLORS.brass}>
        4°C DENSE WATER WALL BELOW
      </text>
      <text x={620} y={425} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.lineMuted} opacity={pulseOp}>
        THERMOCLINE SEAL LOCKS DEEP OXYGEN AT 0 MG/L
      </text>
    </svg>
  );
};

const Ch01SnowmeltMythSvg: React.FC = () => {
  const frame = useCurrentFrame();
  const dashShift = -(frame * 1.2);
  const badgeScale = 1 + 0.018 * Math.sin(frame * 0.14);
  const waveY = 240 + Math.sin(frame * 0.15) * 3;
  return (
    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
      <path
        d="M 100 180 L 210 240 L 280 410 L 520 430 L 600 265 L 650 265 L 740 435 L 980 415 L 1060 220 L 1140 245"
        fill="rgba(20,86,166,0.52)"
        stroke={V10_COLORS.line}
        strokeWidth={3}
      />
      <DrawOnPath d="M 210 240 L 1060 240" startFrame={0} durFrames={18} weight="hero" color={V10_COLORS.line} />
      <line x1={220} y1={waveY} x2={1050} y2={waveY} stroke="#38BDF8" strokeWidth={2.5} strokeDasharray="16 12" strokeDashoffset={dashShift} opacity={0.75} />
      <ForceVector x1={180} y1={165} x2={370} y2={205} label="TINY HILLSIDE SPRINGS" startFrame={6} />
      <ForceVector x1={870} y1={210} x2={1060} y2={210} label="NARROW JEZERNICA" startFrame={10} />
      <g transform={`translate(620, 337) scale(${badgeScale.toFixed(4)}) translate(-620, -337)`}>
        <rect x={425} y={310} width={390} height={54} rx={6} fill={V10_COLORS.crimsonPillBg} />
        <text x={620} y={346} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill="#FFFFFF">
          STAGNANT GLACIAL BATHTUB
        </text>
      </g>
    </svg>
  );
};

export const Ep19Chapter01: React.FC = () => {
  const ch = getEp19Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // Beat durations ~[20.3s, 21.8s, 15.1s, 15.4s, 14.5s] -> 18 directed shots, 8 cuts in first 30s
  const b0 = buildShotGrid(seqDur[0], 6);
  const b1 = buildShotGrid(seqDur[1], 4);
  const b2 = buildShotGrid(seqDur[2], 3);
  const b3 = buildShotGrid(seqDur[3], 3);
  const b4 = buildShotGrid(seqDur[4], 2);

  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paper, overflow: "hidden" }}>
      <CinemaAudioBedV10
        narrationFile={ch.narrationFile}
        bgmMode="master"
        pauseWindowsSec={ch.pauseWindowsSec}
        transitionTriggers={transitionTriggers}
        baseBgmVolume={0.42}
        openingSting="audio/sfx/breaker_snap.wav"
        sceneFoleyCues={[
          { file: "audio/sfx/metal_clank.wav", startFrame: b0[2], durationFrames: 36, volume: 0.14 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + b1[1], durationFrames: 34, volume: 0.13 },
          { file: "audio/sfx/chalk_draw.wav", startFrame: seqDur[0] + seqDur[1] + b2[0], durationFrames: 42, volume: 0.12 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: LiveFootageKineticSlam Cold Open + Rapid 0-30s Fairytale vs Siphon Hook */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_kinetic_slam_open",
                startFrame: b0[0],
                render: () => (
                  <LiveFootageKineticSlam
                    videoSrc="media/ep19/broll_01_lake_bled_aerial.mp4"
                    imageSrc="media/ep19/broll_01_poster.jpg"
                    lightingMode="daylight"
                    eyebrow="LAKE BLED, SLOVENIA // 1982 GRAVITY VALVE"
                    lines={["CLOSE ONE VALVE", "THE LAKE DIES"]}
                    subline="475 M JULIAN ALPS • 30.1 M GLACIAL BASIN • ZERO PUMPS"
                    accent={V10_COLORS.brass}
                  />
                ),
              },
              {
                id: "ch01_island_church_broll",
                startFrame: b0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_02_bled_island_church.mp4"
                    imageSrc="media/ep19/broll_02_poster.jpg"
                    fieldStamp="JULIAN ALPS • CASTLE CLIFF TO CHURCH ISLAND"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep19/cutout_pletna_boat.png"
                      label="WOODEN PLETNA FLEET"
                      sublabel="25.7M M³ GLACIAL BOWL BELOW"
                      position="bottom-right"
                      startFrame={6}
                      durationFrames={90}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_valve_paradox_compare",
                startFrame: b0[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="HIDDEN PLUMBING PARADOX"
                    headline="POSTCARD SURFACE • SUFFOCATING FLOOR"
                    drawingNumber="CMP 19-01"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 48, width: "100%", justifyContent: "center", alignItems: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="WHAT TOURISTS SEE"
                        title="TURQUOISE ALPINE MIRROR"
                        width={600}
                        accent="brass"
                        revealStartFrame={0}
                        staggerFrames={8}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img
                            src={staticFile("media/ep19/cutout_pletna_boat.png")}
                            style={{ width: 170, height: 120, objectFit: "contain", filter: "drop-shadow(0 12px 18px rgba(6,24,52,0.5))" }}
                          />
                          <div>
                            <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 54, fontWeight: 700, color: V10_COLORS.brass }}>
                              475 M ELEVATION
                            </div>
                            <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, color: V10_COLORS.line, marginTop: 6 }}>
                              PALE LIMESTONE PEAKS • WARM 24°C TOP
                            </div>
                          </div>
                        </div>
                      </BlueprintSpecCard>

                      <BlueprintSpecCard
                        eyebrow="SHUT THE 1982 VALVE"
                        title="ANOXIC DEEP TRAP"
                        width={600}
                        accent="crimson"
                        revealStartFrame={26}
                        staggerFrames={8}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <svg viewBox="0 0 150 120" style={{ width: 150, height: 120, flexShrink: 0 }}>
                            <rect x={10} y={12} width={130} height={36} fill="rgba(56,189,248,0.28)" stroke={V10_COLORS.line} strokeWidth={2} />
                            <rect x={10} y={48} width={130} height={60} fill="rgba(217,30,54,0.34)" stroke="#FFFFFF" strokeWidth={2} />
                            <line x1={10} y1={48} x2={140} y2={48} stroke={V10_COLORS.brass} strokeWidth={3} strokeDasharray="6 4" />
                            <text x={75} y={84} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill="#FFFFFF">
                              0 MG/L O₂
                            </text>
                          </svg>
                          <div>
                            <div
                              style={{
                                display: "inline-block",
                                backgroundColor: V10_COLORS.crimsonPillBg,
                                color: "#FFFFFF",
                                padding: "4px 12px",
                                borderRadius: 4,
                                fontFamily: V10_FONTS.condensed,
                                fontSize: 44,
                                fontWeight: 700,
                              }}
                            >
                              DEAD BY SUMMER
                            </div>
                            <div style={{ fontFamily: V10_FONTS.mono, fontSize: 16, color: V10_COLORS.line, marginTop: 8 }}>
                              NO RIVER FLUSH • STAGNANT 30 M BOWL
                            </div>
                          </div>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_rowboat_broll",
                startFrame: b0[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_10_alpine_rowboat.mp4"
                    imageSrc="media/ep19/broll_10_poster.jpg"
                    fieldStamp="SLOVENIA • HAND-BUILT OAR BOATS • ZERO MOTORS"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch01_snowmelt_myth_bp",
                startFrame: b0[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-01A // INFLOW MYTH"
                    eyebrow="WHAT YOU ASSUME"
                    headline="NO ALPINE RIVER FLUSHES THIS LAKE"
                    tone="deep-lab"
                  >
                    <Ch01SnowmeltMythSvg />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_hidden_pipe_tease_bp",
                startFrame: b0[5],
                cutAccent: "flash",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-01B // 1982 LIFELINE"
                    eyebrow="25.3 METERS DOWN"
                    headline="ONE HIDDEN STEEL SIPHON KEEPS IT ALIVE"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      <DrawOnPath d="M 120 200 L 940 200" startFrame={0} durFrames={16} weight="hero" color={V10_COLORS.line} />
                      <path
                        d="M 140 200 L 240 430 L 820 430 L 940 200 L 1010 192 L 1110 295 L 1160 295"
                        fill="none"
                        stroke={V10_COLORS.lineMuted}
                        strokeWidth={2.6}
                      />
                      <DrawOnPath
                        d="M 300 405 L 880 390 L 985 186 L 1120 285"
                        startFrame={6}
                        durFrames={26}
                        weight="hero"
                        color={V10_COLORS.brass}
                      />
                      <circle cx={300} cy={405} r={14} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2.5} />
                      <DimensionLine x1={260} y1={200} x2={260} y2={405} label="25.3 M DEPTH" offset={46} side="left" startFrame={10} />
                      <text x={650} y={362} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.brass}>
                        40 CM STEEL PIPE · ZERO PUMPS
                      </text>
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

        {/* BEAT 02: 1960s-1970s Burgundy Blood Algae Crisis */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_bloom_plate_loupe",
                startFrame: b1[0],
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep19/plate_02_bled_bloom.jpg"
                    fieldStamp="1960s-1970s CRISIS • BURGUNDY BLOOD ALGAE"
                    loopVideo={false}
                    loupe={{
                      targetX: 0.62,
                      targetY: 0.64,
                      loupeX: 0.24,
                      loupeY: 0.42,
                      loupeRadius: 152,
                      zoom: 2.2,
                      label: "PLANKTOTHRIX RUBESCENS MAT",
                      accent: EDITORIAL.signalCrimson,
                    }}
                  />
                ),
              },
              {
                id: "ch01_algae_slime_broll",
                startFrame: b1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_05_algae_moss_stream.mp4"
                    imageSrc="media/ep19/broll_05_poster.jpg"
                    fieldStamp="CYANOBACTERIA MATS • DOCKS COATED IN SLIME"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="1970s VISIBILITY COLLAPSE"
                      value="< 1.0 METER"
                      sublabel="DEAD FISH & EMPTY LAKESIDE HOTELS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={10}
                      durationFrames={130}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_specimen_stage0",
                startFrame: b1[2],
                cutAccent: "punch",
                render: () => (
                  <SpecimenSpine
                    specimenCode="BLED-1982"
                    specimenName="LAKE BLED GLACIAL BASIN"
                    stages={EP19_SPECIMEN_STAGES}
                    activeStageIndex={0}
                    stressLevel={0.62}
                    renderSpecimenSvg={renderEp19SpecimenSvg}
                  />
                ),
              },
              {
                id: "ch01_tourism_collapse_bp",
                startFrame: b1[3],
                cutAccent: "flash",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="ECOLOGICAL & ECONOMIC SHOCK"
                    headline="CLARITY COLLAPSED IN WAIST-DEEP WATER"
                    drawingNumber="CMP 19-02"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 48, width: "100%", justifyContent: "center", alignItems: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="1970s BLOOD BLOOM"
                        title="CYANOBACTERIA SURGE"
                        width={580}
                        accent="crimson"
                        revealStartFrame={0}
                        staggerFrames={8}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                          <svg viewBox="0 0 140 140" style={{ width: 140, height: 140, flexShrink: 0 }}>
                            <circle cx={70} cy={70} r={58} fill="rgba(217,30,54,0.28)" stroke="#FFFFFF" strokeWidth={2.4} />
                            <circle cx={48} cy={56} r={14} fill={V10_COLORS.crimsonPillBg} />
                            <circle cx={88} cy={62} r={18} fill={V10_COLORS.crimsonPillBg} />
                            <circle cx={68} cy={92} r={15} fill={V10_COLORS.crimsonPillBg} />
                          </svg>
                          <div>
                            <div
                              style={{
                                display: "inline-block",
                                backgroundColor: V10_COLORS.crimsonPillBg,
                                color: "#FFFFFF",
                                padding: "4px 12px",
                                borderRadius: 4,
                                fontFamily: V10_FONTS.condensed,
                                fontSize: 42,
                                fontWeight: 700,
                              }}
                            >
                              TOXIC RED SCUM
                            </div>
                            <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, color: V10_COLORS.line, marginTop: 8 }}>
                              SWIMMERS BANNED • FISH KILLS ON SHORE
                            </div>
                          </div>
                        </div>
                      </BlueprintSpecCard>

                      <BlueprintSpecCard
                        eyebrow="VISIBILITY METER"
                        title="SECCHI DISC DEPTH"
                        width={580}
                        accent="brass"
                        revealStartFrame={26}
                        staggerFrames={8}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                          <svg viewBox="0 0 140 140" style={{ width: 140, height: 140, flexShrink: 0 }}>
                            <line x1={70} y1={12} x2={70} y2={122} stroke={V10_COLORS.line} strokeWidth={2.5} strokeDasharray="6 4" />
                            <circle cx={70} cy={38} r={22} fill="#FFFFFF" stroke={V10_COLORS.paperEdge} strokeWidth={3} />
                            <path d="M 70 16 A 22 22 0 0 1 92 38 L 70 38 Z" fill={V10_COLORS.paperEdge} />
                            <path d="M 70 60 A 22 22 0 0 1 48 38 L 70 38 Z" fill={V10_COLORS.paperEdge} />
                            <text x={70} y={108} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.brass}>
                              BLIND AT 1 M
                            </text>
                          </svg>
                          <div>
                            <div style={{ fontFamily: V10_FONTS.condensed, fontSize: 48, fontWeight: 700, color: V10_COLORS.brass }}>
                              BOOKINGS VANISHED
                            </div>
                            <div style={{ fontFamily: V10_FONTS.mono, fontSize: 15, color: V10_COLORS.line, marginTop: 6 }}>
                              LAKESIDE HOTELS STUCK BESIDE STAGNANT SLIME
                            </div>
                          </div>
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
          presentation={whipPanSlide({ direction: "left" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: Glacial Stone Bowl Underneath (1.44 km², 30.1m deep, 25.7M m³) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_basin_bathymetry_bp",
                startFrame: b2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-02 // GLACIAL BATHYMETRY"
                    eyebrow="BENEATH THE MIRROR"
                    headline="TWIN GLACIAL POCKETS 30.1 METERS DEEP"
                    mechanismPanel={
                      <MechanismPanel
                        eyebrow="LAKE BLED GEOMETRY"
                        title="BOHINJ GLACIER BOWL"
                        position="bottom-right"
                        metrics={[
                          { label: "SURFACE AREA", value: "1.44 KM²" },
                          { label: "MAX DEPTH", value: "30.1 M", accent: true },
                          { label: "TOTAL VOLUME", value: "25.7M M³" },
                        ]}
                      />
                    }
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      <path
                        d="M 80 155 L 155 155 L 250 415 L 430 422 L 510 220 L 575 220 L 665 445 L 875 432 L 965 155 L 1060 155 L 1060 510 L 80 510 Z"
                        fill="rgba(10,45,96,0.68)"
                        stroke={V10_COLORS.line}
                        strokeWidth={2.8}
                      />
                      <DrawOnPath d="M 155 155 L 965 155" startFrame={0} durFrames={20} weight="hero" color={V10_COLORS.line} />
                      <text x={340} y={355} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill={V10_COLORS.line}>
                        WEST BASIN · 30.1 M
                      </text>
                      <text x={770} y={365} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={36} fontWeight={700} fill={V10_COLORS.brass}>
                        EAST BASIN · 24.8 M
                      </text>
                      <DimensionLine x1={155} y1={115} x2={965} y2={115} label="2,120 M LENGTH" offset={26} side="above" startFrame={8} />
                      <DimensionLine x1={185} y1={155} x2={185} y2={422} label="30.1 M DEEP" offset={48} side="left" startFrame={12} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_volume_scale_bp",
                startFrame: b2[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-02B // VOLUME SCALE"
                    eyebrow="STEEP ROCKY TUB"
                    headline="25.7 MILLION CUBIC METERS IN A TINY FOOTPRINT"
                    tone="deep-lab"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      {/* Isometric volume cube + Olympic pool equivalence */}
                      <polygon points="320,160 660,100 920,175 580,235" fill="rgba(56,189,248,0.24)" stroke={V10_COLORS.line} strokeWidth={2.8} />
                      <polygon points="320,160 580,235 580,455 320,380" fill="rgba(20,86,166,0.72)" stroke={V10_COLORS.line} strokeWidth={2.8} />
                      <polygon points="580,235 920,175 920,395 580,455" fill="rgba(10,45,96,0.82)" stroke={V10_COLORS.brass} strokeWidth={2.8} />
                      <text x={750} y={325} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={54} fontWeight={700} fill={V10_COLORS.brass}>
                        25.7M M³
                      </text>
                      <text x={750} y={365} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.line}>
                        10,280 OLYMPIC POOLS
                      </text>
                      <DimensionLine x1={320} y1={398} x2={580} y2={473} label="1.44 KM² AREA" offset={32} side="below" startFrame={8} />
                      <DimensionLine x1={945} y1={175} x2={945} y2={395} label="17.9 M AVG DEPTH" offset={42} side="right" startFrame={12} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_cliff_depth_compare_bp",
                startFrame: b2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-02C // SHELTERED WIND BOWL"
                    eyebrow="HIGH LIMESTONE RIM"
                    headline="STEEP WALLS BLOCK ALPINE MIXING"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      <path d="M 90 110 L 210 260 L 320 445 L 920 445 L 1030 260 L 1150 140 L 1150 510 L 90 510 Z" fill="rgba(10,45,96,0.68)" stroke={V10_COLORS.line} strokeWidth={2.8} />
                      <DrawOnPath d="M 210 260 L 1030 260" startFrame={0} durFrames={18} weight="hero" color={V10_COLORS.line} />
                      <ForceVector x1={180} y1={115} x2={460} y2={115} label="WIND SKIMS OVER RIM" startFrame={8} />
                      <ForceVector x1={760} y1={115} x2={1040} y2={115} label="DEEP FLOOR STAYS STILL" startFrame={14} />
                      <text x={620} y={375} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.brass}>
                        DEEP SHELTERED TROUGH · LOW CIRCULATION
                      </text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={splitShutterReveal({ axis: "horizontal" })}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 04: Natural Flow & 3.6-Year Water Retention Trap */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_springs_creek_broll",
                startFrame: b3[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_14_alpine_forest_creek.mp4"
                    imageSrc="media/ep19/broll_14_poster.jpg"
                    fieldStamp="NORTHERN HILLSIDE SPRINGS • TRICKLE INFLOW ONLY"
                    loopVideo={false}
                  />
                ),
              },
              {
                id: "ch01_jezernica_gorge_broll",
                startFrame: b3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep19/broll_11_alpine_gorge_stream.mp4"
                    imageSrc="media/ep19/broll_11_poster.jpg"
                    fieldStamp="SOUTHEAST OUTLET • NARROW JEZERNICA STREAM"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="NATURAL WATER RESIDENCE"
                      value="3.6 YEARS"
                      sublabel="PER SINGLE RAINDROP BEFORE ESCAPING"
                      position="bottom-right"
                      accent="brass"
                      startFrame={10}
                      durationFrames={125}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_retention_clock_bp",
                startFrame: b3[2],
                cutAccent: "flash",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-03 // RESIDENCE MATH"
                    eyebrow="THE BATHTUB BOTTLENECK"
                    headline="ONE RAINDROP LINGERS 3.6 YEARS"
                    tone="deep-lab"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      {/* Left: Fast mountain river lake vs Right: Lake Bled */}
                      <rect x={110} y={130} width={420} height={310} fill="rgba(20,86,166,0.34)" stroke={V10_COLORS.lineMuted} strokeWidth={2.2} strokeDasharray="8 6" />
                      <text x={320} y={185} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.lineMuted}>
                        TYPICAL RIVER-FED ALPINE LAKE
                      </text>
                      <text x={320} y={295} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={78} fontWeight={700} fill={V10_COLORS.line}>
                        WEEKS
                      </text>
                      <ForceVector x1={180} y1={375} x2={460} y2={375} label="RAPID SNOWMELT FLUSH" startFrame={6} />

                      <rect x={680} y={130} width={450} height={310} fill="rgba(10,45,96,0.72)" stroke={V10_COLORS.brass} strokeWidth={3} />
                      <text x={905} y={185} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.brass}>
                        LAKE BLED NATURAL TURNOVER
                      </text>
                      <text x={905} y={295} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={92} fontWeight={700} fill={V10_COLORS.brass}>
                        3.6 YEARS
                      </text>
                      <rect x={745} y={355} width={320} height={44} rx={4} fill={V10_COLORS.crimsonPillBg} />
                      <text x={905} y={384} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill="#FFFFFF">
                        NUTRIENTS ACCUMULATE FAST
                      </text>
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={matchCutZoom()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 05: Post-War Sewage + Bridge to Freshwater Physics */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_sewage_seep_bp",
                startFrame: b4[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-04 // POST-WAR RUNOFF"
                    eyebrow="SHORELINE NUTRIENT LOAD"
                    headline="SEWAGE WAS ONLY HALF THE TRAP"
                  >
                    <svg viewBox="0 0 1240 580" style={{ width: "100%", height: "100%" }}>
                      {/* Filled Glacial Basin Water Strata */}
                      <path d="M 290 250 L 1140 250 L 1110 315 L 332 315 Z" fill="rgba(56,189,248,0.24)" />
                      <path d="M 332 315 L 1110 315 L 1060 450 L 390 450 Z" fill="rgba(10,45,96,0.74)" />
                      <line x1={332} y1={315} x2={1110} y2={315} stroke={V10_COLORS.brass} strokeWidth={2.6} strokeDasharray="10 7" />
                      <path d="M 90 160 L 290 250 L 390 450 L 1060 450 L 1140 250" fill="none" stroke={V10_COLORS.line} strokeWidth={2.8} />
                      <DrawOnPath d="M 290 250 L 1140 250" startFrame={0} durFrames={18} weight="hero" color={V10_COLORS.line} />
                      {/* Shoreline hotels icon + hillside runoff streamlines */}
                      <rect x={110} y={108} width={56} height={54} fill="rgba(248,250,253,0.22)" stroke={V10_COLORS.line} strokeWidth={2} />
                      <rect x={176} y={122} width={52} height={40} fill="rgba(248,250,253,0.22)" stroke={V10_COLORS.line} strokeWidth={2} />
                      <text x={170} y={92} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.brass}>
                        POST-WAR HOTELS
                      </text>
                      <path d="M 210 166 Q 290 206 370 250" fill="none" stroke={V10_COLORS.crimsonPillBg} strokeWidth={3} strokeDasharray="8 5" />
                      <path d="M 192 166 Q 260 220 340 278" fill="none" stroke={V10_COLORS.crimsonPillBg} strokeWidth={2.4} strokeDasharray="8 5" />
                      <ForceVector x1={235} y1={178} x2={445} y2={236} label="LEAKY CESSPOOLS" accent startFrame={8} />
                      <text x={720} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
                        4°C THERMAL DENSITY BOUNDARY LOCKS RUNOFF INSIDE
                      </text>
                      <rect x={420} y={348} width={600} height={60} rx={6} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={1.6} />
                      <text x={720} y={389} textAnchor="middle" fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill="#FFFFFF">
                        REAL VILLAIN: FRESHWATER PHYSICS
                      </text>
                      <DimensionLine x1={390} y1={476} x2={1060} y2={476} label="3.6-YEAR RESIDENCE TRAPS NUTRIENTS" offset={20} side="below" startFrame={12} />
                    </svg>
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch01_thermal_bridge_bp",
                startFrame: b4[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="DWG 19-04B // CHAPTER 02 BRIDGE"
                    eyebrow="METERS BENEATH YOUR BOAT"
                    headline="THE 4°C DENSITY QUIRK THAT SEALED THE FLOOR"
                    tone="deep-lab"
                  >
                    <Ch01ThermalBridgeSvg />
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
