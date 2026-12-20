import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { CinemaMediaPlate, CinemaMinimalHud } from "../../components/CinemaCameraRig";
import { FlowStream, ForceVectorOverlay, ScaleComparator, StepMechanismStage } from "../../components/v6";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * Ep10 Simulator #2 (Dual-Mode 16:9 + 9:16):
 *   - "storage-mass-math": Live equation animation 40 kW x 354 hrs = 14,160 kWh / 150 Wh/kg = 94.4 Metric Tons
 *     of flight-qualified lithium-ion battery packs (heavier than a fully loaded commercial airliner).
 *   - "launch-cost-cascade": Payload mass vs $1M/kg lunar surface delivery cost wall + daytime double-array overhead.
 */
export const BatteryMassWallSim: React.FC<{
  mode: "storage-mass-math" | "launch-cost-cascade";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const prog = interpolate(frame, [6, Math.max(48, durationInFrames - 22)], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const storedKwh = Math.round(prog * 14160);
  const batteryTons = (prog * 94.4).toFixed(1);
  const blockCount = Math.max(1, Math.round(prog * 18));

  if (vertical) {
    const shiftY = interpolate(frame, [0, durationInFrames], [12, -22], CLAMP);
    return (
      <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
        <CinemaMediaPlate
          imageSrc="media/ep10/battery_bank_cleanroom_plate.jpg"
          preset="dolly-out"
          darken={0.64}
          lightBeam="none"
          particles={false}
          seed={`ep10-sim2-v-${mode}`}
        />
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            right: SAFE_9X16.right,
            top: 400,
            transform: `translateY(${shiftY.toFixed(1)}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div style={{ backgroundColor: "rgba(9,13,20,0.90)", border: "1px solid rgba(244,241,234,0.22)", padding: "18px 20px" }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 2.2, color: EDITORIAL.oxidizedBrass }}>
              40 KW BASE × 354 HOURS OF NIGHT
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <div style={{ fontFamily: FONTS.condensed, fontSize: 66, fontWeight: 700, color: EDITORIAL.boneWhite }}>
                {storedKwh.toLocaleString("en-US")} <span style={{ fontSize: 30, color: EDITORIAL.oxidizedBrass }}>KWH</span>
              </div>
              <div style={{ fontFamily: FONTS.condensed, fontSize: 66, fontWeight: 700, color: EDITORIAL.crimsonText }}>
                {batteryTons} <span style={{ fontSize: 30 }}>TONS</span>
              </div>
            </div>
            <svg width="790" height="222" viewBox="0 0 790 222" style={{ display: "block", width: "100%", height: "auto", marginTop: 10 }}>
              {Array.from({ length: 18 }).map((_, idx) => {
                const col = idx % 6;
                const row = Math.floor(idx / 6);
                const lit = idx < blockCount;
                return (
                  <rect
                    key={idx}
                    x={10 + col * 128}
                    y={8 + row * 54}
                    width={114}
                    height={42}
                    rx={4}
                    fill={lit ? "rgba(14, 42, 77, 0.94)" : "rgba(30, 38, 52, 0.4)"}
                    stroke={lit ? EDITORIAL.oxidizedBrass : "rgba(244,241,234,0.16)"}
                    strokeWidth={2}
                  />
                );
              })}
              <ForceVectorOverlay x1={12} y1={208} x2={768} y2={208} label="150 WH/KG FLIGHT LI-ION PACKS" color={EDITORIAL.signalCrimson} enterFrame={16} labelDy={-10} />
            </svg>
          </div>
          <ScaleComparator
            title="MASS NEEDED FOR ONE 40KW LUNAR BASE"
            enterFrame={14}
            width="100%"
            items={[
              { label: "Space Li-Ion Night Batteries (354h)", metric: "94.4 tons", ratio: 1.0, highlight: true },
              { label: "Loaded Boeing 737-800 Airliner", metric: "79.0 tons", ratio: 0.84 },
              { label: "NASA 40kW Nuclear Fission Sled", metric: "6.0 tons", ratio: 0.08, highlight: true },
            ]}
          />
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <CinemaMediaPlate
        imageSrc={mode === "storage-mass-math" ? "media/ep10/battery_bank_cleanroom_plate_blur.jpg" : "media/ep10/empty_cislunar_orbit_dark.jpg"}
        preset="dolly-in"
        darken={0.60}
        lightBeam="bone"
        particles={false}
        seed={`ep10-sim2-h-${mode}`}
      />
      <CinemaMinimalHud
        leftText={mode === "storage-mass-math" ? "ENERGY STORAGE PHYSICS // 354-HOUR LUNAR NIGHT" : "LAUNCH MASS ECONOMICS // $1,000,000 PER KILOGRAM"}
        rightText={mode === "storage-mass-math" ? "40 KW OUTPOST = 14,160 KWH REQUIRED" : "1 FISSION LANDER VS FLEET OF HEAVY ROCKETS"}
        accent={EDITORIAL.signalCrimson}
      />

      <div style={{ position: "absolute", left: 76, top: 134, right: 76, display: "flex", gap: 38, alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.oxidizedBrass }}>
            {mode === "storage-mass-math" ? "THE 30X STORAGE MULTIPLIER" : "THE MULTI-BILLION-DOLLAR LAUNCH WALL"}
          </div>
          <div style={{ fontFamily: FONTS.condensed, fontSize: 62, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94, marginTop: 4 }}>
            {mode === "storage-mass-math" ? "95 METRIC TONS OF BATTERIES" : "15.7X HEAVIER THAN NUCLEAR"}
          </div>

          <div
            style={{
              marginTop: 22,
              backgroundColor: "rgba(9,13,20,0.90)",
              border: "1px solid rgba(244,241,234,0.22)",
              padding: "20px 24px",
            }}
          >
            {mode === "storage-mass-math" ? (
              <svg width="1060" height="370" viewBox="0 0 1060 370" style={{ display: "block" }}>
                {/* Equation flow pipeline */}
                <rect x={16} y={24} width={212} height={86} fill="rgba(14,42,77,0.92)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
                <text x={122} y={54} textAnchor="middle" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>4-CREW BASE LOAD</text>
                <text x={122} y={94} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={40} fontWeight={700}>40 KW</text>

                <FlowStream d="M 236 67 L 304 67" color={EDITORIAL.oxidizedBrass} width={4} />

                <rect x={312} y={24} width={236} height={86} fill="rgba(14,42,77,0.92)" stroke={EDITORIAL.signalCrimson} strokeWidth={2} />
                <text x={430} y={54} textAnchor="middle" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>LUNAR NIGHT DURATION</text>
                <text x={430} y={94} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={40} fontWeight={700}>× 354 HOURS</text>

                <FlowStream d="M 556 67 L 626 67" color={EDITORIAL.signalCrimson} width={4} />

                <rect x={634} y={24} width={412} height={86} fill="rgba(32,12,18,0.94)" stroke={EDITORIAL.signalCrimson} strokeWidth={2.5} />
                <text x={840} y={52} textAnchor="middle" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>STORED ENERGY REQUIRED (150 WH/KG)</text>
                <text x={840} y={92} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={31} fontWeight={700}>
                  {storedKwh.toLocaleString("en-US")} KWH = {batteryTons} TONS
                </text>

                {/* Stacked battery pallet wall */}
                <text x={18} y={146} fill="rgba(244,241,234,0.78)" fontFamily={FONTS.mono} fontSize={13} fontWeight={700} letterSpacing={1.8}>
                  FLIGHT-QUALIFIED LI-ION PACK STACK (5.25 TONS PER MODULE BLOCK)
                </text>
                {Array.from({ length: 18 }).map((_, idx) => {
                  const col = idx % 9;
                  const row = Math.floor(idx / 9);
                  const lit = idx < blockCount;
                  return (
                    <g key={idx}>
                      <rect
                        x={18 + col * 114}
                        y={162 + row * 72}
                        width={102}
                        height={58}
                        rx={4}
                        fill={lit ? "rgba(14,42,77,0.92)" : "rgba(24,30,42,0.4)"}
                        stroke={lit ? EDITORIAL.oxidizedBrass : "rgba(244,241,234,0.15)"}
                        strokeWidth={2}
                      />
                      <text
                        x={69 + col * 114}
                        y={196 + row * 72}
                        textAnchor="middle"
                        fill={lit ? EDITORIAL.boneWhite : "rgba(244,241,234,0.28)"}
                        fontFamily={FONTS.mono}
                        fontSize={12}
                        fontWeight={700}
                      >
                        LI-ION #{idx + 1}
                      </text>
                    </g>
                  );
                })}
                <ForceVectorOverlay
                  x1={18}
                  y1={336}
                  x2={1032}
                  y2={336}
                  label="PLUS 2X DAYTIME SOLAR ARRAYS NEEDED JUST TO RECHARGE BEFORE SUNSET"
                  color={EDITORIAL.signalCrimson}
                  enterFrame={22}
                  labelDy={-8}
                />
              </svg>
            ) : (
              <svg width="1060" height="370" viewBox="0 0 1060 370" style={{ display: "block" }}>
                {/* Cislunar transfer arc: Earth (left) -> Moon (right) */}
                <circle cx={96} cy={185} r={54} fill={EDITORIAL.blueprintNavy} stroke="#38BDF8" strokeWidth={2.5} />
                <text x={96} y={190} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>EARTH</text>

                <circle cx={964} cy={185} r={44} fill="rgba(42,48,58,0.95)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
                <text x={964} y={190} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>MOON</text>

                {/* Upper: 6+ Heavy-Lift Battery Landers (95 Tons + 2x Solar Arrays) */}
                {[0, 1, 2, 3, 4, 5].map((i) => {
                  const yCurve = 38 + i * 26;
                  return (
                    <FlowStream
                      key={i}
                      d={`M 156 ${152 - i * 6} Q 530 ${yCurve} 916 ${152 - i * 4}`}
                      color={EDITORIAL.signalCrimson}
                      width={3}
                      speedPxPerFrame={3.5 + i * 0.2}
                    />
                  );
                })}
                <text x={530} y={32} textAnchor="middle" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={1.8}>
                  PURE SOLAR + LI-ION: 6+ HEAVY LANDER MISSIONS (94.4 TONS · MULTI-$B)
                </text>

                {/* Lower: 1 Single Nuclear Fission Lander (6 Tons) */}
                <FlowStream d="M 156 226 Q 530 336 916 226" color={EDITORIAL.oxidizedBrass} width={6} speedPxPerFrame={4.2} />
                <rect x={370} y={266} width={320} height={64} fill="rgba(14,42,77,0.94)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
                <text x={530} y={294} textAnchor="middle" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
                  1 SINGLE 40KW FISSION LANDER
                </text>
                <text x={530} y={318} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12}>
                  6.0 TONS TOTAL • 10 YEARS CONTINUOUS
                </text>
              </svg>
            )}
          </div>
        </div>

        <div style={{ width: 540, marginTop: 92, display: "flex", flexDirection: "column", gap: 20 }}>
          <ScaleComparator
            title="SURFACE PAYLOAD MASS BENCHMARK"
            enterFrame={16}
            items={[
              { label: "354-Hr Lunar Battery Bank (40 kW)", metric: "94.4 tons", ratio: 1.0, highlight: true },
              { label: "Fully Loaded Boeing 737-800", metric: "79.0 tons", ratio: 0.84 },
              { label: "Earth 12-Hr Solar Battery (40 kW)", metric: "3.2 tons", ratio: 0.04 },
              { label: "NASA 40kW Lunar Fission Reactor", metric: "6.0 tons", ratio: 0.07, highlight: true },
            ]}
          />
          <div style={{ backgroundColor: "rgba(14,42,77,0.92)", borderLeft: `4px solid ${EDITORIAL.signalCrimson}`, padding: "18px 22px" }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.2, color: EDITORIAL.crimsonText }}>
              COMMERCIAL LANDER ECONOMICS
            </div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: 44, fontWeight: 700, color: EDITORIAL.boneWhite, marginTop: 4 }}>
              $1,000,000+ PER KILOGRAM
            </div>
            <div style={{ fontFamily: FONTS.body, fontSize: 16, color: "rgba(244,241,234,0.86)", marginTop: 4 }}>
              Landing 95 metric tons of space batteries on the Moon turns pure solar storage into a multi-billion-dollar rocket logistics nightmare.
            </div>
          </div>
        </div>
      </div>

      <StepMechanismStage
        steps={[
          { code: "STEP 01", title: "30X NIGHT SPAN", detail: "354 hrs vs Earth 12-hr night" },
          { code: "STEP 02", title: "95-TON BATTERY", detail: "14,160 kWh @ 150 Wh/kg" },
          { code: "STEP 03", title: "2X DAY ARRAY", detail: "Must recharge + run base" },
        ]}
        accentColor={EDITORIAL.signalCrimson}
      />
    </AbsoluteFill>
  );
};
