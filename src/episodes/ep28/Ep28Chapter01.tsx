import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import {
  BlueprintUnfoldStage,
  MultiAngleShotDirector,
  blueprintFoldReveal,
  matchCutZoom,
  splitShutterReveal,
  whipPanSlide,
} from "../../components/v6";
import {
  BlueprintBarChart,
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { buildShotGrid, getEp28Chapter } from "./ep28Data";

const TRANS = 16;

const cardBodyStyle: React.CSSProperties = {
  fontFamily: V10_FONTS.body,
  fontSize: 22,
  lineHeight: 1.38,
  color: V10_COLORS.line,
  margin: 0,
};

export const Ep28Chapter01: React.FC = () => {
  const ch = getEp28Chapter("ch01");
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 5 beats -> 6+5+3+3+2 = 19 shots (<= 6.34s each; 8 cuts in Ch01 0-30s; 6 first-use B-roll!)
  const g0 = buildShotGrid(seqDur[0], 6);
  const g1 = buildShotGrid(seqDur[1], 5);
  const g2 = buildShotGrid(seqDur[2], 3);
  const g3 = buildShotGrid(seqDur[3], 3);
  const g4 = buildShotGrid(seqDur[4], 2);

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
          { file: "audio/sfx/sonar_ping.wav", startFrame: g0[3], durationFrames: 34, volume: 0.11 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + g1[1], durationFrames: 30, volume: 0.13 },
          { file: "audio/sfx/caliper_click.wav", startFrame: seqDur[0] + seqDur[1] + g2[1], durationFrames: 30, volume: 0.13 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: BlueprintUnfoldStage Cold Open (Cycle-5 Step 5) — 18,750-Ton Ghost */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_blueprint_unfold_open",
                startFrame: g0[0],
                render: () => (
                  <BlueprintUnfoldStage
                    videoSrc="media/ep28/broll_01_deep_ocean_swells.mp4"
                    imageSrc="media/ep28/broll_01_deep_ocean_swells_poster.jpg"
                    lightingMode="daylight"
                    code="SPECIMEN SUB-28 // 18,750 t OHIO-CLASS"
                    headline="18,750 TONS VANISH 300 m DOWN"
                    subline="170 m STEEL HULL • 95 dB QUIETER THAN OCEAN WAVES"
                    schematicPath="M 940 430 C 940 330 1050 320 1160 320 L 1600 320 C 1660 320 1720 370 1750 430 C 1720 490 1660 540 1600 540 L 1160 540 C 1050 540 940 530 940 430 Z"
                    schematicPaths={[
                      "M 940 430 C 940 330 1050 320 1160 320 L 1600 320 C 1660 320 1720 370 1750 430 C 1720 490 1660 540 1600 540 L 1160 540 C 1050 540 940 530 940 430 Z",
                      "M 1180 320 L 1198 220 L 1280 220 L 1295 320 M 1120 324 L 1120 536 M 1260 324 L 1260 536 M 1400 324 L 1400 536 M 1540 324 L 1540 536",
                    ]}
                  />
                ),
              },
              {
                id: "ch01_sub_surface_plate",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep28/plate_01_sub_surface.jpg"
                    fieldStamp="170 m STEEL HULL · 155 SAILORS ON BOARD"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SUBMERGED MASS"
                      value="18,750 t"
                      sublabel="LONGER THAN A SKYSCRAPER LAID FLAT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={92}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_hull_scale_flap",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="BALLISTIC SUBMARINE SCALE"
                    headline="A 50-STORY BUILDING LAID UNDERWATER"
                    drawingNumber="BPE-28-00A"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="170 m"
                        toValue="18,750 t"
                        label="SUBMERGED DISPLACEMENT AT 300 m PATROL DEPTH"
                        accent="brass"
                        flipFrame={5}
                        flipDuration={16}
                        width={540}
                        fontSize={72}
                      />
                      <Img
                        src={staticFile("media/ep28/cutout_03_hull_ring.png")}
                        style={{ width: 268, height: 268, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_underwater_sunrays_broll",
                startFrame: g0[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_02_underwater_sunrays.mp4"
                    imageSrc="media/ep28/broll_02_underwater_sunrays_poster.jpg"
                    fieldStamp="DEEP PATROL COLUMN · 300 m BELOW SURFACE"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep28/cutout_03_hull_ring.png"
                      position="bottom-right"
                      label="SEALED STEEL TUBE"
                      sublabel="STEAM TURBINES + PUMPS RUNNING 24/7"
                      accent="brass"
                      startFrame={4}
                      durationFrames={92}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_crew_plant_cards",
                startFrame: g0[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="SEALED FLOATING POWER PLANT"
                    headline="155 SAILORS LIVING BESIDE NUCLEAR TURBINES"
                    drawingNumber="BPE-28-00B"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="PROPULSION CORE"
                        title="NONSTOP STEAM PLANT"
                        statBadge="24/7 RUN"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep28/cutout_01_elastomer_mount.png")} style={{ width: 140, height: 118, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Pressurized coolant pumps, reduction gears, and turbines spin constantly inside steel.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="STEALTH REQUIREMENT"
                        title="VANISH IN COLD SEA"
                        statBadge="300 m"
                        accent="brass"
                        revealStartFrame={5}
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep28/cutout_02_pumpjet_rotor.png")} style={{ width: 132, height: 132, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Submerged patrols stay completely undetected for 90 consecutive days without surfacing.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_sub_dusk_broll",
                startFrame: g0[5],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_04_submarine_dusk.mp4"
                    imageSrc="media/ep28/broll_04_submarine_dusk_poster.jpg"
                    fieldStamp="NAVAL PATROL DEPARTURE · BEFORE SUBMERGING"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="THE STEALTH PARADOX"
                      value="155 CREW"
                      sublabel="LIVING INSIDE A FLOATING POWER PLANT"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={92}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={whipPanSlide({ direction: "right" })} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 02: Acoustic Ocean Physics (1,500 m/s Sound Speed, 180 dB Cargo vs 100 dB Waves) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_sound_speed_splitflap",
                startFrame: g1[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="UNDERWATER ACOUSTIC CHANNEL"
                    headline="SOUND RACES 4.4× FASTER THROUGH SEAWATER"
                    drawingNumber="BPE-28-01"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="343 m/s"
                        toValue="1,500 m/s"
                        label="SEAWATER SOUND SPEED · BASIN-WIDE TRAVEL"
                        accent="brass"
                        flipFrame={5}
                        flipDuration={18}
                        width={560}
                        fontSize={68}
                      />
                      <Img
                        src={staticFile("media/ep28/cutout_02_pumpjet_rotor.png")}
                        style={{ width: 280, height: 280, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_cargo_ship_broll",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_14_cargo_ship_wake.mp4"
                    imageSrc="media/ep28/broll_14_cargo_ship_wake_poster.jpg"
                    fieldStamp="MERCHANT SHIPPING LANE · OPEN OCEAN"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="SURFACE CARGO SHIP"
                      value="180 dB"
                      sublabel="LOW-FREQUENCY RUMBLE CARRIES ACROSS BASINS"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={92}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_sound_channel_cards",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="OCEAN WAVEGUIDE PHYSICS"
                    headline="WHY RADAR FAILS AND SOUND RULES THE DEEP"
                    drawingNumber="BPE-28-01B"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="SURFACE RADIO & LIGHT"
                        title="BLOCKED IN METERS"
                        statBadge="BLIND"
                        accent="crimson"
                        debunked
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep28/cutout_03_hull_ring.png")} style={{ width: 132, height: 132, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Conductive seawater kills radar and dims sunlight to blackness well above patrol depth.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="ACOUSTIC PRESSURE WAVE"
                        title="TRAVELS 1,500 m/s"
                        statBadge="4.4× AIR"
                        accent="brass"
                        revealStartFrame={5}
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep28/cutout_02_pumpjet_rotor.png")} style={{ width: 132, height: 132, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Dense cold water carries low-frequency machinery hum hundreds of kilometers with ease.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_ocean_surf_broll",
                startFrame: g1[3],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_18_ocean_surf_aerial.mp4"
                    imageSrc="media/ep28/broll_18_ocean_surf_aerial_poster.jpg"
                    fieldStamp="AMBIENT SEA STATE · WAVES, RAIN & SHRIMP"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="NATURAL SEA FLOOR"
                      value="100 dB"
                      sublabel="CONSTANT OCEAN BACKGROUND HISS"
                      position="bottom-right"
                      accent="brass"
                      startFrame={4}
                      durationFrames={92}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_decibel_bar_chart",
                startFrame: g1[4],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    eyebrow="UNDERWATER ACOUSTIC SPECTRUM"
                    headline="95 dB SUBS HIDE BELOW OCEAN NOISE"
                    drawingNumber="BPE-28-02"
                    tone="deep-lab"
                  >
                    <BlueprintBarChart
                      title="RADIATED UNDERWATER SOUND PRESSURE LEVEL (dB re 1 μPa)"
                      subtitle="MODERN SSBN SUBMARINES DROP BELOW THE 100 dB NATURAL AMBIENT SEA FLOOR"
                      maxValue={190}
                      width={1320}
                      height={540}
                      rows={[
                        { label: "MODERN BALLISTIC SUBMARINE", value: 95, displayValue: "95 dB (HIDDEN)", tone: "brass" },
                        { label: "NATURAL OCEAN AMBIENT FLOOR", value: 100, displayValue: "100 dB SEA", tone: "cyan" },
                        { label: "RIGID-BOLTED ENGINE HULL", value: 130, displayValue: "130 dB DRUM", tone: "crimson" },
                        { label: "MERCHANT CARGO FREIGHTER", value: 180, displayValue: "180 dB ROAR", tone: "crimson" },
                      ]}
                      startFrame={3}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={splitShutterReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 03: The 95 dB Acoustic Shadow — Quieter Than Ocean Water */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_cargo_vs_sub_versus",
                startFrame: g2[0],
                render: () => (
                  <BlueprintVersusBeat
                    rightRevealStartFrame={6}
                    eyebrow="PASSIVE SONAR PARADOX"
                    headline="HUNTING A MOVING ACOUSTIC HOLE"
                    drawingNumber="BPE-28-03"
                    tone="lit-drafting"
                    cutoutSrc="media/ep28/cutout_01_elastomer_mount.png"
                    connectorLabel="VS"
                    leftCard={{
                      eyebrow: "SURFACE FREIGHTER",
                      title: "180 dB ACOUSTIC BEACON",
                      statBadge: "DETECTED",
                      accent: "crimson",
                      debunked: true,
                      body: "Rigid diesel mounts and open screws broadcast loud rumble across ocean basins.",
                    }}
                    rightCard={{
                      eyebrow: "STEALTH SUBMARINE",
                      title: "95 dB ACOUSTIC SHADOW",
                      statBadge: "-5 dB SEA",
                      accent: "brass",
                      body: "Quieter than ambient surf, forcing sonar crews to search for missing noise.",
                    }}
                  />
                ),
              },
              {
                id: "ch01_deep_light_broll",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_03_underwater_light.mp4"
                    imageSrc="media/ep28/broll_03_underwater_light_poster.jpg"
                    fieldStamp="THE ACOUSTIC HOLE · MISSING SEA NOISE"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="BALLISTIC SUB SIGNATURE"
                      value="95 dB"
                      sublabel="QUIETER THAN BREAKING OCEAN WAVES"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={100}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_noise_floor_flap",
                startFrame: g2[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="PASSIVE HYDROPHONE DISPLAY"
                    headline="BELOW THE NATURAL SEA NOISE FLOOR"
                    drawingNumber="BPE-28-04"
                    tone="cyanotype"
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 48, width: "100%", justifyContent: "center" }}>
                      <BlueprintSplitFlap
                        fromValue="180 dB"
                        toValue="95 dB"
                        label="SUBMARINE SIGNATURE VS 100 dB OCEAN FLOOR"
                        accent="brass"
                        flipFrame={5}
                        flipDuration={18}
                        width={540}
                        fontSize={74}
                      />
                      <Img
                        src={staticFile("media/ep28/cutout_03_hull_ring.png")}
                        style={{ width: 270, height: 270, objectFit: "contain" }}
                      />
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={matchCutZoom()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 04: Why Thicker Steel Fails Alone (Submerged Bronze Bell Trap) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_thick_steel_cards",
                startFrame: g3[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="THE NAIVE ARMOR TRAP"
                    headline="THICK STEEL RINGS LIKE A SUBMERGED BELL"
                    drawingNumber="BPE-28-05"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="NAIVE FIX"
                        title="THICKER SOLID STEEL"
                        statBadge="BACKFIRES"
                        accent="crimson"
                        debunked
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep28/cutout_03_hull_ring.png")} style={{ width: 138, height: 138, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Heavy steel transmits turbine hum straight into dense seawater with zero damping.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="SYSTEM SOLUTION"
                        title="4 INTERLOCKING TRAPS"
                        statBadge="ENGINEERED"
                        accent="brass"
                        revealStartFrame={6}
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep28/cutout_01_elastomer_mount.png")} style={{ width: 145, height: 120, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Hull geometry, rubber isolation, shrouded blades, and closed life support act together.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_drydock_plate",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep28/plate_02_hull_drydock.jpg"
                    fieldStamp="NAVAL SHIPYARD DRYDOCK · 170 m WELDED CYLINDER"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="HULL GEOMETRY"
                      value="170 m"
                      sublabel="PRECISION RING-STIFFENED PRESSURE TUBE"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch01_tiles_plate",
                startFrame: g3[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep28/plate_03_anechoic_tiles.jpg"
                    fieldStamp="OUTER ACOUSTIC CLADDING · 50 mm RUBBER TILES"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep28/cutout_02_pumpjet_rotor.png"
                      position="bottom-right"
                      label="4 PHYSICS TRAPS"
                      sublabel="PRESSURE · NOISE · BOILING · AIR"
                      accent="brass"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={blueprintFoldReveal()} timing={linearTiming({ durationInFrames: TRANS })} />

        {/* BEAT 05: Bridge — Four Interlocking Physics Traps at 300 m */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch01_four_traps_cards",
                startFrame: g4[0],
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="DEEP STEALTH ARCHITECTURE"
                    headline="FOUR PHYSICS TRAPS AT 300 m DEPTH"
                    drawingNumber="BPE-28-06"
                    tone="deep-lab"
                  >
                    <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch", justifyContent: "center" }}>
                      <BlueprintSpecCard
                        eyebrow="TRAPS 1 & 2"
                        title="CRUSH & HULL DRUM"
                        statBadge="3.0 MPa"
                        accent="brass"
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep28/cutout_03_hull_ring.png")} style={{ width: 132, height: 132, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>300 t/m² external squeeze plus 130 dB vibrating steel frames.</p>
                        </div>
                      </BlueprintSpecCard>
                      <BlueprintSpecCard
                        eyebrow="TRAPS 3 & 4"
                        title="COLD BOIL & 90-DAY AIR"
                        statBadge="0 BUBBLES"
                        accent="brass"
                        revealStartFrame={6}
                        width={620}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                          <Img src={staticFile("media/ep28/cutout_02_pumpjet_rotor.png")} style={{ width: 132, height: 132, objectFit: "contain" }} />
                          <p style={cardBodyStyle}>Cavitating blade tips plus 155 sailors sealed shut for 90 days.</p>
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch01_bridge_pressure_broll",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep28/broll_16_water_pipe_stream.mp4"
                    imageSrc="media/ep28/broll_16_water_pipe_stream_poster.jpg"
                    fieldStamp="FIRST TRAP: 300 METRIC TONS PER SQUARE METER"
                    loopVideo={false}
                  >
                    <BrollKineticStatPill
                      eyebrow="CHAPTER 02 NEXT"
                      value="300 t/m²"
                      sublabel="WHY THICK PIPES BUCKLE BEFORE YIELDING"
                      position="bottom-left"
                      accent="brass"
                      startFrame={4}
                      durationFrames={95}
                    />
                  </RealWorldProofBeat>
                ),
              },
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
