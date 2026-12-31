import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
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
  BlueprintBarChart,
  BlueprintCompareBeat,
  BlueprintMechanismBeat,
  BlueprintSpecCard,
  BlueprintSplitFlap,
  BlueprintVersusBeat,
  BrollFloatingChart,
  BrollKineticStatPill,
  BrollStickerCallout,
  CinemaAudioBedV10,
  RealWorldProofBeat,
  StagedBlueprintChart,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";
import { computeTransitionDurations, computeTransitionTriggerFrames } from "../../lib/autoBeatTimeline";
import { getEp23Chapter } from "./ep23Data";
import { GroundwaterSubsidenceMoseSim } from "./Ep23Sims";

const TRANS = 16;

function buildCappedGrid(totalFrames: number, count: number, caps: Record<number, number>): number[] {
  if (count <= 1) return [0];
  const durs = Array.from({ length: count }, () => totalFrames / count);
  let surplus = 0;
  let uncappedCount = 0;
  for (let i = 0; i < count; i++) {
    const cap = caps[i];
    if (cap !== undefined && durs[i] > cap) {
      surplus += durs[i] - cap;
      durs[i] = cap;
    } else if (cap === undefined) {
      uncappedCount++;
    }
  }
  if (surplus > 0 && uncappedCount > 0) {
    const add = surplus / uncappedCount;
    for (let i = 0; i < count; i++) {
      if (caps[i] === undefined) durs[i] += add;
    }
  }
  const starts: number[] = [0];
  let acc = 0;
  for (let i = 0; i < count - 1; i++) {
    acc += durs[i];
    starts.push(Math.round(acc));
  }
  return starts;
}

export const Ep23Chapter05: React.FC = () => {
  const ch = getEp23Chapter("ch05");
  // 5 native beats -> 5 Sequences = 4 zero-blur transitions
  const seqDur = computeTransitionDurations(ch.beats, TRANS, ch.durationFrames);
  const transitionTriggers = computeTransitionTriggerFrames(seqDur, TRANS);

  // 14 shots total (3+3+2+2+4): 5 live B-roll (all 2nd-use @1.8s <=120f: broll_02, broll_06, broll_05, broll_14, broll_16), 1 plate (plate_01), 8 W1/editorial
  const g0 = buildCappedGrid(seqDur[0], 3, { 0: 120, 2: 120 }); // pumping_betrayal (4.0s broll_02 + 7.0s W1 + 4.0s broll_06)
  const g1 = buildCappedGrid(seqDur[1], 3, { 0: 120 }); // aquitard_collapse (4.0s broll_05 + 6.4s × 2)
  const g2 = buildCappedGrid(seqDur[2], 2, { 1: 120 }); // subsidence_math (StagedBlueprintChart + 4.0s broll_14)
  const g3 = buildCappedGrid(seqDur[3], 2, {}); // acqua_granda_1966 (7.2s BarChart + 7.2s SplitFlap)
  const g4 = buildCappedGrid(seqDur[4], 4, { 0: 120 }); // salt_brick_attack (4.0s broll_16 + 7.6s × 3)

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
          { file: "audio/sfx/sub_drop.wav", startFrame: seqDur[0] + g1[1], durationFrames: 42, volume: 0.14 },
          { file: "audio/sfx/hud_tick.wav", startFrame: seqDur[0] + seqDur[1] + g2[0], durationFrames: 32, volume: 0.12 },
          { file: "audio/sfx/breaker_snap.wav", startFrame: seqDur[0] + seqDur[1] + seqDur[2] + seqDur[3] + g4[2], durationFrames: 34, volume: 0.14 },
        ]}
      />

      <TransitionSeries>
        {/* BEAT 01: 1930s–1950s Porto Marghera Artesian Wells Hit Venice From Underneath */}
        <TransitionSeries.Sequence durationInFrames={seqDur[0]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_grand_canal_broll",
                startFrame: g0[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_02.mp4"
                    imageSrc="media/ep23/broll_02_poster.jpg"
                    fieldStamp="GRAND CANAL • FIVE CENTURIES INTACT BEFORE 1930S PUMPING"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="PORTO MARGHERA · 1930S–1970"
                      value="ARTESIAN WELLS"
                      sublabel="DRILLED INTO SANDY AQUIFERS BELOW VENICE"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={102}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_marghera_wells_compare",
                startFrame: g0[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="TWENTIETH-CENTURY BETRAYAL"
                    headline="INDUSTRIAL WELLS HIT FROM UNDERNEATH"
                    drawingNumber="CMP 23-05A"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard
                        eyebrow="FIVE CENTURIES · 1400–1930"
                        title="TIMBER SURVIVED IT ALL"
                        statBadge="0 ROT · 0 COLLAPSE"
                        accent="brass"
                        width={450}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Buried wood piles outlasted shipworms, fungi, and cannon fire as long as the seabed stayed pressurized.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep23/cutout_02_shipworm_wood_specimen.png")}
                        style={{
                          width: 245,
                          height: 225,
                          objectFit: "contain",
                          filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.48))",
                        }}
                      />
                      <BlueprintSpecCard
                        eyebrow="PORTO MARGHERA · 1930S+"
                        title="DEEP AQUIFER EXTRACTION"
                        statBadge="BILLIONS OF LITERS"
                        accent="crimson"
                        width={450}
                        revealStartFrame={22}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Mainland factories bored deep wells straight into pressurized sand layers beneath the lagoon floor.
                        </div>
                      </BlueprintSpecCard>
                    </div>
                  </BlueprintCompareBeat>
                ),
              },
              {
                id: "ch05_marsh_wetland_broll",
                startFrame: g0[2],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_06.mp4"
                    imageSrc="media/ep23/broll_06_poster.jpg"
                    fieldStamp="SHALLOW LAGOON MARSH • DEEP AQUIFERS UNDER SOFT CLAY"
                    loopVideo={false}
                    startFromSec={1.8}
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

        {/* BEAT 02: Aquitard Clay Sponge Permanently Squeezed Flat (1950-1970) */}
        <TransitionSeries.Sequence durationInFrames={seqDur[1]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_lagoon_channels_broll",
                startFrame: g1[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_05.mp4"
                    imageSrc="media/ep23/broll_05_poster.jpg"
                    fieldStamp="VENICE LAGOON BASIN • SOFT CLAY AQUITARDS BENEATH THE FLOOR"
                    loopVideo={false}
                    startFromSec={1.8}
                  />
                ),
              },
              {
                id: "ch05_marghera_pumping_sim",
                startFrame: g1[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="SIM 23-05"
                    eyebrow="PORTO MARGHERA AQUIFER EXTRACTION · 1950–1970"
                    headline="CRUSHED CLAY NEVER SPRINGS BACK UP"
                    tone="deep-lab"
                  >
                    <GroundwaterSubsidenceMoseSim mode="marghera_pumping" />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_aquitard_compare",
                startFrame: g1[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="GEOTECHNICAL MECHANISM · PLASTIC DEFORMATION"
                    headline="DEPRESSURIZING VENICE'S CLAY SPONGE"
                    drawingNumber="CMP 23-05B"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 36, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSpecCard
                        eyebrow="BEFORE 1950 · PRESSURIZED"
                        title="WATER-FILLED SAND BEDS"
                        statBadge="HYDRAULIC PILLOW"
                        accent="brass"
                        width={450}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          High artesian pore pressure supported the fine clay layers sandwiched between deep sand beds.
                        </div>
                      </BlueprintSpecCard>
                      <Img
                        src={staticFile("media/ep23/cutout_02_shipworm_wood_specimen.png")}
                        style={{
                          width: 240,
                          height: 220,
                          objectFit: "contain",
                          filter: "drop-shadow(0 16px 24px rgba(6,11,21,0.48))",
                        }}
                      />
                      <BlueprintSpecCard
                        eyebrow="1950–1970 · DEPRESSURIZED"
                        title="CLAY COLLAPSED FLAT"
                        statBadge="PERMANENT −12 cm DROP"
                        accent="crimson"
                        width={450}
                        revealStartFrame={22}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Fine clay platelets slid permanently flat like crushed wet sponges; banning wells could not lift them back.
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
          presentation={splitShutterReveal()}
          timing={linearTiming({ durationInFrames: TRANS })}
        />

        {/* BEAT 03: Subsidence Math — 12 cm Pumping + 12 cm Natural/Sea Rise = 24 cm Total Loss */}
        <TransitionSeries.Sequence durationInFrames={seqDur[2]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_subsidence_staged_chart",
                startFrame: g2[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 23-05A"
                    eyebrow="VENICE RELATIVE ELEVATION LOSS · 1930–2000"
                    headline="TWENTIETH-CENTURY ELEVATION LOSS"
                    tone="cyanotype"
                  >
                    <StagedBlueprintChart
                      title="CUMULATIVE ELEVATION LOSS RELATIVE TO SEA (cm)"
                      subtitle="−12 cm INDUSTRIAL PUMPING (1950–1970) + −12 cm NATURAL SETTLING & SEA RISE = −24 cm"
                      width={1140}
                      height={520}
                      maxValue={28}
                      calloutText="TOTAL LOSS: −24 cm (1930–2000)"
                      calloutFrame={58}
                      series={[
                        {
                          name: "PUMPING SUBSIDENCE",
                          color: V10_COLORS.brass,
                          revealStartFrame: 6,
                          revealDurationFrames: 34,
                          points: [
                            { label: "1930", value: 0, displayValue: "0 cm" },
                            { label: "1950", value: 1, displayValue: "−1 cm" },
                            { label: "1970", value: 12, displayValue: "−12 cm" },
                            { label: "2000", value: 12, displayValue: "−12 cm" },
                          ],
                        },
                        {
                          name: "TOTAL RELATIVE LOSS",
                          color: V10_COLORS.crimsonPillBg,
                          revealStartFrame: 30,
                          revealDurationFrames: 36,
                          points: [
                            { label: "1930", value: 0, displayValue: "" },
                            { label: "1950", value: 5, displayValue: "−5 cm" },
                            { label: "1970", value: 19, displayValue: "−19 cm" },
                            { label: "2000", value: 24, displayValue: "−24 cm" },
                          ],
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_storm_surge_broll",
                startFrame: g2[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_14.mp4"
                    imageSrc="media/ep23/broll_14_poster.jpg"
                    fieldStamp="ADRIATIC STORM SURGE • 24 cm CLOSER TO EVERY HIGH TIDE"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollFloatingChart
                      title="VENICE FLOOD THRESHOLDS"
                      position="bottom-right"
                      startFrame={4}
                      durationFrames={102}
                      bars={[
                        { label: "LOWEST WALKWAYS", value: 70, displayValue: "70 cm" },
                        { label: "PIAZZA SAN MARCO", value: 80, displayValue: "80 cm" },
                        { label: "1966 ACQUA GRANDA", value: 194, displayValue: "194 cm", accent: true },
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

        {/* BEAT 04: 70 cm Sidewalks, 80 cm San Marco, 110 cm MOSE & 1966 194 cm Acqua Granda */}
        <TransitionSeries.Sequence durationInFrames={seqDur[3]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_flood_thresholds_barchart",
                startFrame: g3[0],
                render: () => (
                  <BlueprintMechanismBeat
                    drawingNumber="CHT 23-05B"
                    eyebrow="PUNTA DELLA SALUTE TIDE GAUGE DATUM"
                    headline="VENICE'S RAZOR-THIN FLOOD MARGIN"
                    tone="cyanotype"
                  >
                    <BlueprintBarChart
                      title="CRITICAL VENICE FLOOD ELEVATIONS (cm ABOVE MEAN SEA LEVEL)"
                      subtitle="AFTER −24 cm DROP, ORDINARY STORM SURGES CLIMB PAST ISTRIAN STONE"
                      width={1160}
                      height={520}
                      maxValue={210}
                      rows={[
                        {
                          label: "LOWEST SIDEWALKS",
                          value: 70,
                          displayValue: "70 cm",
                          tone: "cyan",
                          unitNote: "FIRST PEDESTRIAN FLOODING",
                        },
                        {
                          label: "PIAZZA SAN MARCO",
                          value: 80,
                          displayValue: "80 cm",
                          tone: "brass",
                          unitNote: "LOWEST MONUMENTAL SQUARE",
                        },
                        {
                          label: "MOSE TRIGGER LEVEL",
                          value: 110,
                          displayValue: "110 cm",
                          tone: "brass",
                          unitNote: "78 FLOODGATES DEPLOY",
                        },
                        {
                          label: "1966 ACQUA GRANDA",
                          value: 194,
                          displayValue: "194 cm",
                          tone: "crimson",
                          unitNote: "NOV 4, 1966 HISTORIC SURGE",
                        },
                      ]}
                    />
                  </BlueprintMechanismBeat>
                ),
              },
              {
                id: "ch05_24cm_splitflap",
                startFrame: g3[1],
                cutAccent: "punch",
                render: () => (
                  <BlueprintCompareBeat
                    eyebrow="COMBINED CENTURY SUBSIDENCE"
                    headline="24 cm LOST RELATIVE TO THE ADRIATIC"
                    drawingNumber="LOG 23-05"
                    tone="lit-drafting"
                  >
                    <div style={{ display: "flex", gap: 40, alignItems: "center", justifyContent: "center", width: "100%" }}>
                      <BlueprintSplitFlap
                        label="TOTAL ELEVATION DROP"
                        fromValue="−12 cm"
                        toValue="−24 cm"
                        flipFrame={18}
                        accent="crimson"
                        width={480}
                        fontSize={86}
                      />
                      <BlueprintSpecCard
                        eyebrow="WELLS BANNED EARLY 1970S"
                        title="CRUSHED CLAY STAYED FLAT"
                        statBadge="SAN MARCO FLOODS AT 80 cm"
                        accent="brass"
                        width={490}
                        revealStartFrame={22}
                      >
                        <div style={{ fontFamily: V10_FONTS.body, fontSize: 21, color: V10_COLORS.line }}>
                          Rapid sinking stopped, yet Venice's lowest walkways remained just 70 cm above mean sea level.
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

        {/* BEAT 05: Istrian Limestone Overtopped & Growing Salt Crystals Bursting Terracotta Brick */}
        <TransitionSeries.Sequence durationInFrames={seqDur[4]}>
          <MultiAngleShotDirector
            shots={[
              {
                id: "ch05_adriatic_swell_broll",
                startFrame: g4[0],
                render: () => (
                  <RealWorldProofBeat
                    videoSrc="media/ep23/broll_16.mp4"
                    imageSrc="media/ep23/broll_16_poster.jpg"
                    fieldStamp="ADRIATIC SEA SWELL • CLIMBING OVER VENICE'S STONE SHIELD"
                    loopVideo={false}
                    startFromSec={1.8}
                  >
                    <BrollKineticStatPill
                      eyebrow="NOV 4, 1966 · ACQUA GRANDA"
                      value="194 cm SURGE"
                      sublabel="OVERTOPPED EVERY ISTRIAN WATERLINE BELT"
                      position="bottom-left"
                      accent="crimson"
                      startFrame={4}
                      durationFrames={102}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_waterline_plate",
                startFrame: g4[1],
                cutAccent: "punch",
                render: () => (
                  <RealWorldProofBeat
                    imageSrc="media/ep23/plate_01_venice_waterline.jpg"
                    fieldStamp="VENICE WATERLINE • SALT CLIMBING ABOVE THE WHITE ISTRIAN BELT"
                    loopVideo={false}
                  >
                    <BrollStickerCallout
                      stickerSrc="media/ep23/cutout_02_shipworm_wood_specimen.png"
                      label="BRINY WATER ATTACK"
                      sublabel="SOAKS POROUS BRICK ABOVE STONE BELT"
                      position="bottom-right"
                      accent="crimson"
                      startFrame={6}
                      durationFrames={120}
                    />
                  </RealWorldProofBeat>
                ),
              },
              {
                id: "ch05_istrian_salt_versus",
                startFrame: g4[2],
                cutAccent: "punch",
                render: () => (
                  <BlueprintVersusBeat
                    eyebrow="HOW −24 cm DEFEATED A 600-YEAR SHIELD"
                    headline="WHEN STORMS OVERTOPPED ISTRIAN STONE"
                    drawingNumber="VS 23-05"
                    tone="lit-drafting"
                    cutoutSrc="media/ep23/cutout_02_shipworm_wood_specimen.png"
                    leftCard={{
                      eyebrow: "ORIGINAL WATERLINE DESIGN",
                      title: "BEFORE 1950: ISTRIAN BELT BLOCKS SALT",
                      statBadge: "DAMP-PROOF SHIELD",
                      accent: "brass",
                      debunked: true,
                      body: "Non-porous white Istrian limestone sat cleanly above normal high tides, sealing dry brick overhead.",
                    }}
                    rightCard={{
                      eyebrow: "POST-SUBSIDENCE REALITY",
                      title: "AFTER −24 cm DROP: SALT BURSTS BRICK",
                      statBadge: "CRYSTAL SPALLING",
                      accent: "crimson",
                      body: "Briny surges climb past the stone belt into terracotta; evaporating salt crystals shatter brick faces.",
                    }}
                  />
                ),
              },
              {
                id: "ch05_acqua_granda_source",
                startFrame: g4[3],
                cutAccent: "punch",
                render: () => (
                  <PrimarySourceProofCard
                    sourceName="ISTITUTO VENETO · HYDROGRAPHIC LOG"
                    dateLabel="NOVEMBER 4, 1966 · 194 cm PEAK"
                    headline="ACQUA GRANDA OVERTOPS THE STONE SHIELD"
                    quoteLines={[
                      "Driven by sustained Sirocco gales up the Adriatic, lagoon water",
                      "reached 194 centimeters above datum — saturating porous terracotta",
                      "masonry well above Venice's Istrian limestone damp-proof course.",
                    ]}
                    highlightPhrase="194 centimeters above datum"
                    citation="Centro Previsioni e Segnalazioni Maree · Venice Historical Tide Archive (1966)"
                    pointerLabel="194 cm PEAK"
                    theme="blueprint"
                    companionStickerSrc="media/ep23/cutout_02_shipworm_wood_specimen.png"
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
