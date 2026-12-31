import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { CinemaMediaPlate, CinemaMinimalHud } from "../../components/CinemaCameraRig";
import {
  FlowStream,
  StepMechanismStage,
  ThermalGradientTube,
  VacuumRadiatorFinArray,
} from "../../components/v6";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * Ep10 Simulator #5 (Dual-Mode 16:9 + 9:16):
 *   - "sodium-stirling-core": NASA KRUSTY 2018 & 40kWe Fission Surface Power architecture — solid
 *     self-regulating uranium core + passive 800C liquid-sodium capillary heat pipes (ThermalGradientTube,
 *     zero mechanical pumps!) + oscillating helium free-piston Stirling convertors (25-30% efficiency).
 *   - "vacuum-t4-radiator": v7.4 VacuumRadiatorFinArray proving Stefan-Boltzmann P = e*sigma*A*T^4
 *     infrared heat rejection across 16m tall / 134 m^2 double-sided radiator wings in lunar vacuum.
 */
export const FissionStirlingRadiatorSim: React.FC<{
  mode: "sodium-stirling-core" | "vacuum-t4-radiator";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const pistonDx = Math.sin(frame * 0.42) * 18;
  const shiftY = vertical ? interpolate(frame, [0, durationInFrames], [12, -20], CLAMP) : 0;

  const phase2Mix = vertical
    ? interpolate(frame, [durationInFrames * 0.47, durationInFrames * 0.55], [0, 1], CLAMP)
    : 0;
  const barGrow = vertical
    ? interpolate(frame, [durationInFrames * 0.50, durationInFrames * 0.72], [0, 1], CLAMP)
    : 1;

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
        <CinemaMediaPlate
          imageSrc="media/ep10/lunar_fission_radiator_plate_blur.jpg"
          preset="dolly-in"
          darken={0.56}
          lightBeam="none"
          particles={false}
          seed={`ep10-sim5-v-${mode}`}
        />
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            right: SAFE_9X16.right,
            top: 405,
            transform: `translateY(${shiftY.toFixed(1)}px)`,
          }}
        >
          {mode === "sodium-stirling-core" ? (
            <div style={{ backgroundColor: "rgba(9,13,20,0.92)", border: "1px solid rgba(244,241,234,0.22)", padding: "18px 20px" }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 2.2, color: EDITORIAL.oxidizedBrass }}>
                NASA 40KW FISSION SURFACE POWER // ZERO PUMPS
              </div>
              <svg width="790" height="385" viewBox="0 0 800 390" style={{ display: "block", width: "100%", height: "auto", marginTop: 10 }}>
                {/* Solid uranium core left */}
                <rect x={28} y={96} width={174} height={198} rx={6} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.oxidizedBrass} strokeWidth={3} />
                <text x={115} y={148} textAnchor="middle" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>SOLID URANIUM</text>
                <text x={115} y={196} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={44} fontWeight={700}>800°C</text>
                <text x={115} y={232} textAnchor="middle" fill="rgba(244,241,234,0.8)" fontFamily={FONTS.mono} fontSize={11}>SELF-REGULATING</text>
                <text x={115} y={256} textAnchor="middle" fill="rgba(244,241,234,0.8)" fontFamily={FONTS.mono} fontSize={11}>PASSIVE WICK</text>

                {/* Passive sodium heat pipes */}
                <ThermalGradientTube id="ep10-v-na-1" d="M 204 148 L 418 148" coldColor="#F59E0B" hotColor={EDITORIAL.signalCrimson} pipeWidth={12} />
                <ThermalGradientTube id="ep10-v-na-2" d="M 418 242 L 204 242" coldColor="#3B82F6" hotColor="#F59E0B" pipeWidth={10} />
                <text x={312} y={122} textAnchor="middle" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>SODIUM VAPOR (800°C)</text>
                <text x={312} y={276} textAnchor="middle" fill="#60A5FA" fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>CAPILLARY LIQUID RETURN</text>

                {/* Free-piston Stirling convertor right */}
                <rect x={422} y={96} width={352} height={198} rx={6} fill="rgba(14,22,36,0.96)" stroke={EDITORIAL.boneWhite} strokeWidth={2.5} />
                <text x={598} y={128} textAnchor="middle" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>FREE-PISTON STIRLING (HELIUM)</text>
                <rect x={458} y={154} width={280} height={74} rx={36} fill="rgba(244,241,234,0.08)" stroke="rgba(244,241,234,0.34)" strokeWidth={2} />
                <rect x={(554 + pistonDx).toFixed(1)} y={164} width={72} height={54} rx={6} fill={EDITORIAL.oxidizedBrass} stroke={EDITORIAL.boneWhite} strokeWidth={2} />
                <text x={598} y={266} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={29} fontWeight={700}>
                  40 KW • 10 YEARS NONSTOP
                </text>
              </svg>
            </div>
          ) : (
            <div style={{ position: "relative" }}>
              {/* Phase 1 (0-50%): Live Stefan-Boltzmann T^4 Vacuum Radiator Wings Simulator */}
              <div
                style={{
                  backgroundColor: "rgba(9,13,20,0.92)",
                  border: "1px solid rgba(244,241,234,0.22)",
                  padding: 14,
                  opacity: 1 - phase2Mix,
                  transform: `scale(${interpolate(phase2Mix, [0, 1], [1, 0.96], CLAMP).toFixed(3)})`,
                }}
              >
                <VacuumRadiatorFinArray width={790} height={375} thermalInputKw={160} electricalOutputKw={40} />
                <div
                  style={{
                    marginTop: 10,
                    paddingTop: 10,
                    borderTop: "1px solid rgba(244,241,234,0.16)",
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: FONTS.mono,
                    fontSize: 13.5,
                    fontWeight: 700,
                  }}
                >
                  <span style={{ color: EDITORIAL.crimsonText }}>AIR CONVECTION: 0 W</span>
                  <span style={{ color: EDITORIAL.oxidizedBrass }}>PURE IR RADIATION: 120 KWT</span>
                </div>
              </div>

              {/* Phase 2 (50-100%): Zoomed Thermal Balance & 10x Radiator Scale Breakdown (eliminates static hold on 13.7s beat!) */}
              {phase2Mix > 0.01 && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundColor: "rgba(9,13,20,0.95)",
                    border: `1.5px solid ${EDITORIAL.signalCrimson}`,
                    padding: "22px 24px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    opacity: phase2Mix,
                    transform: `translateY(${interpolate(phase2Mix, [0, 1], [24, 0], CLAMP).toFixed(1)}px)`,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: FONTS.mono, fontSize: 13.5, fontWeight: 700, letterSpacing: 2.2, color: EDITORIAL.crimsonText }}>
                      VACUUM THERMOS BALANCE // 160 KWT NUCLEAR HEAT
                    </div>
                    <div style={{ fontFamily: FONTS.condensed, fontSize: 44, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.98, marginTop: 4 }}>
                      75% MUST GLOW AWAY AS INFRARED
                    </div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {[
                      { label: "40 KWe BASELOAD ELECTRICITY (25%)", val: "40 KWe", pct: 25, col: EDITORIAL.oxidizedBrass },
                      { label: "120 KWt VACUUM IR WASTE HEAT (75%)", val: "120 KWt", pct: 75, col: EDITORIAL.signalCrimson },
                      { label: "134 M² DOUBLE-SIDED RADIATOR SAILS", val: "10× CORE", pct: 100, col: EDITORIAL.boneWhite },
                    ].map((row) => (
                      <div key={row.label}>
                        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONTS.mono, fontSize: 13.5, fontWeight: 700, marginBottom: 6 }}>
                          <span style={{ color: "rgba(244,241,234,0.88)" }}>{row.label}</span>
                          <span style={{ color: row.col === EDITORIAL.signalCrimson ? EDITORIAL.crimsonText : row.col }}>{row.val}</span>
                        </div>
                        <div style={{ width: "100%", height: 14, backgroundColor: "rgba(244,241,234,0.12)" }}>
                          <div style={{ width: `${(row.pct * barGrow).toFixed(1)}%`, height: "100%", backgroundColor: row.col }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 14,
                      borderTop: "1px solid rgba(244,241,234,0.16)",
                      paddingTop: 14,
                    }}
                  >
                    <div style={{ backgroundColor: "rgba(14,42,77,0.88)", borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`, padding: "10px 14px" }}>
                      <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.oxidizedBrass, fontWeight: 700 }}>CORE FOOTPRINT</div>
                      <div style={{ fontFamily: FONTS.condensed, fontSize: 34, color: EDITORIAL.boneWhite, fontWeight: 700 }}>1.6 M TALL</div>
                    </div>
                    <div style={{ backgroundColor: "rgba(38,12,18,0.90)", borderLeft: `4px solid ${EDITORIAL.signalCrimson}`, padding: "10px 14px" }}>
                      <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.crimsonText, fontWeight: 700 }}>RADIATOR WINGS</div>
                      <div style={{ fontFamily: FONTS.condensed, fontSize: 34, color: EDITORIAL.boneWhite, fontWeight: 700 }}>16 M · 134 M²</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <CinemaMediaPlate
        imageSrc={mode === "sodium-stirling-core" ? "media/ep10/lunar_fission_radiator_plate_blur.jpg" : "media/ep10/empty_lunar_plains_night.jpg"}
        preset="slow-dolly"
        darken={0.60}
        lightBeam="bone"
        particles={false}
        seed={`ep10-sim5-h-${mode}`}
      />
      <CinemaMinimalHud
        leftText={mode === "sodium-stirling-core" ? "NASA KRUSTY 2018 → 40 KWe FISSION SURFACE POWER" : "VACUUM THERMAL PHYSICS // ZERO AIR CONVECTION"}
        rightText={mode === "sodium-stirling-core" ? "800°C PASSIVE SODIUM HEAT PIPES" : "16M × 134 M² STEFAN-BOLTZMANN RADIATOR"}
        accent={EDITORIAL.oxidizedBrass}
      />

      {mode === "sodium-stirling-core" ? (
        <div style={{ position: "absolute", left: 76, right: 76, top: 132 }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.oxidizedBrass }}>
            ZERO MECHANICAL PUMPS • 2,000,000× ENERGY DENSITY OF LI-ION
          </div>
          <div style={{ fontFamily: FONTS.condensed, fontSize: 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94, marginTop: 4 }}>
            PASSIVE SODIUM HEAT PIPES + STIRLING PISTONS
          </div>

          <div
            style={{
              marginTop: 18,
              backgroundColor: "rgba(9,13,20,0.90)",
              border: "1px solid rgba(244,241,234,0.22)",
              padding: "20px 26px",
            }}
          >
            <svg width="1710" height="400" viewBox="0 0 1710 400" style={{ display: "block" }}>
              {/* Stage 1: Compact Solid Uranium Core */}
              <rect x={24} y={66} width={330} height={268} rx={6} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.oxidizedBrass} strokeWidth={3} />
              <text x={189} y={108} textAnchor="middle" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2}>
                01 // URANIUM-MOLYBDENUM CORE
              </text>
              <text x={189} y={182} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={64} fontWeight={700}>
                800°C
              </text>
              <text x={189} y={222} textAnchor="middle" fill="rgba(244,241,234,0.88)" fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
                160 KWt THERMAL OUTPUT
              </text>
              <text x={189} y={266} textAnchor="middle" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12}>
                SELF-REGULATING EXPANSION
              </text>
              <text x={189} y={292} textAnchor="middle" fill="rgba(244,241,234,0.74)" fontFamily={FONTS.mono} fontSize={12}>
                CANNOT MELT DOWN IF RADIO LOST
              </text>

              {/* Stage 2: Passive Sodium Vapor Heat Pipes (userSpaceOnUse horizontal ThermalGradientTube) */}
              <ThermalGradientTube id="ep10-h-na-top" d="M 358 136 L 732 136" coldColor="#F59E0B" hotColor={EDITORIAL.signalCrimson} pipeWidth={14} speedPxPerFrame={4.5} />
              <ThermalGradientTube id="ep10-h-na-bot" d="M 732 264 L 358 264" coldColor="#3B82F6" hotColor="#F59E0B" pipeWidth={12} speedPxPerFrame={3.5} />
              <text x={545} y={108} textAnchor="middle" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
                SODIUM BOILS → VAPOR JETS TO HOT HEAD
              </text>
              <text x={545} y={208} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={32} fontWeight={700}>
                ZERO MOVING PUMPS
              </text>
              <text x={545} y={302} textAnchor="middle" fill="#60A5FA" fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
                CONDENSED LIQUID RETURNS VIA CAPILLARY WICK
              </text>

              {/* Stage 3: Free-Piston Helium Stirling Convertor */}
              <rect x={738} y={66} width={520} height={268} rx={6} fill="rgba(16,22,34,0.96)" stroke={EDITORIAL.boneWhite} strokeWidth={2.5} />
              <text x={998} y={108} textAnchor="middle" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2}>
                02 // FREE-PISTON STIRLING CONVERTOR
              </text>
              {/* Sealed cylinder + oscillating magnetic piston */}
              <rect x={788} y={142} width={420} height={106} rx={52} fill="rgba(244,241,234,0.08)" stroke="rgba(244,241,234,0.34)" strokeWidth={2.5} />
              <rect x={794} y={150} width={110} height={90} rx={44} fill="rgba(200,30,30,0.30)" />
              <rect x={1094} y={150} width={108} height={90} rx={44} fill="rgba(59,130,246,0.28)" />
              <rect
                x={(946 + pistonDx * 1.6).toFixed(1)}
                y={156}
                width={98}
                height={78}
                rx={8}
                fill={EDITORIAL.oxidizedBrass}
                stroke={EDITORIAL.boneWhite}
                strokeWidth={2.5}
              />
              <text x={998} y={288} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
                HELIUM SHUTTLING → MAGNETIC COIL ALTERNATOR (25–30% EFF.)
              </text>
              <text x={998} y={314} textAnchor="middle" fill="rgba(244,241,234,0.72)" fontFamily={FONTS.mono} fontSize={12}>
                5× HIGHER EFFICIENCY THAN 1965 SNAP THERMOCOUPLES
              </text>

              {/* Stage 4: Steady Electrical Output & Waste Heat Split */}
              <FlowStream d="M 1264 152 L 1368 152" color={EDITORIAL.oxidizedBrass} width={5} />
              <FlowStream d="M 1264 256 L 1368 256" color={EDITORIAL.signalCrimson} width={5} />

              <rect x={1376} y={92} width={310} height={110} fill="rgba(14,42,77,0.94)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
              <text x={1531} y={128} textAnchor="middle" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>STEADY BASELOAD POWER</text>
              <text x={1531} y={176} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={44} fontWeight={700}>40 KWe • 10 YRS</text>

              <rect x={1376} y={220} width={310} height={110} fill="rgba(34,12,18,0.94)" stroke={EDITORIAL.signalCrimson} strokeWidth={2.5} />
              <text x={1531} y={256} textAnchor="middle" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>MUST REJECT IN VACUUM</text>
              <text x={1531} y={304} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={44} fontWeight={700}>120 KWt HEAT</text>
            </svg>
          </div>
        </div>
      ) : (
        <div style={{ position: "absolute", left: 76, right: 76, top: 132, display: "flex", gap: 36, alignItems: "flex-start" }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.crimsonText }}>
              STEFAN-BOLTZMANN VACUUM RADIATION SIMULATOR
            </div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94, marginTop: 4 }}>
              WHY SPACE ACTS LIKE A THERMOS BOTTLE
            </div>
            <div style={{ marginTop: 18 }}>
              <VacuumRadiatorFinArray width={1120} height={415} thermalInputKw={160} electricalOutputKw={40} />
            </div>
          </div>

          <div style={{ width: 540, marginTop: 84, display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ backgroundColor: "rgba(14,42,77,0.92)", borderLeft: `4px solid ${EDITORIAL.signalCrimson}`, padding: "20px 22px" }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: EDITORIAL.crimsonText, letterSpacing: 2 }}>
                THE RADIATOR PARADOX
              </div>
              <div style={{ fontFamily: FONTS.condensed, fontSize: 48, fontWeight: 700, color: EDITORIAL.boneWhite, marginTop: 4 }}>
                134 M² DOUBLE-SIDED WINGS
              </div>
              <div style={{ fontFamily: FONTS.body, fontSize: 16, color: "rgba(244,241,234,0.88)", marginTop: 6, lineHeight: 1.45 }}>
                Without river water or cooling-tower air convection, every watt of rejected heat must glow away as infrared photons — making the radiator wings 10× taller than the uranium core.
              </div>
            </div>
            <div style={{ backgroundColor: "rgba(9,13,20,0.92)", borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`, padding: "20px 22px" }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: EDITORIAL.oxidizedBrass, letterSpacing: 2 }}>
                HYBRID LUNAR MICROGRID
              </div>
              <div style={{ fontFamily: FONTS.body, fontSize: 16, color: EDITORIAL.boneWhite, marginTop: 6, lineHeight: 1.45 }}>
                Parked 1 km behind a crater berm on pivoting outriggers, 40 kWe fission anchors life support through every 354-hour freeze while vertical solar towers harvest cheap daytime megawatts.
              </div>
            </div>
          </div>
        </div>
      )}

      <StepMechanismStage
        steps={
          mode === "sodium-stirling-core"
            ? [
                { code: "CORE 01", title: "800°C URANIUM", detail: "Self-regulating solid fuel" },
                { code: "CORE 02", title: "SODIUM PIPES", detail: "Zero mechanical pumps" },
                { code: "CORE 03", title: "STIRLING 40KW", detail: "10-year 24/7 baseload" },
              ]
            : [
                { code: "VAC 01", title: "0W CONVECTION", detail: "No air or river cooling" },
                { code: "VAC 02", title: "T⁴ IR RADIATION", detail: "Stefan-Boltzmann wings" },
                { code: "VAC 03", title: "HYBRID GRID", detail: "Fission + Polar Solar" },
              ]
        }
        accentColor={EDITORIAL.oxidizedBrass}
      />
    </AbsoluteFill>
  );
};
