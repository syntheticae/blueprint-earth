import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { CinemaMediaPlate, CinemaMinimalHud } from "../../components/CinemaCameraRig";
import {
  GrainBoundaryCreepSim,
  ScaleComparator,
  StepMechanismStage,
} from "../../components/v6";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * Ep11 Simulator #2 (Dual-Mode 16:9 + 9:16):
 *   - "grain-boundary-creep": v7.5 GrainBoundaryCreepSim comparing polycrystalline intergranular creep fracture
 *     vs Bridgman spiral-helix [001] single-crystal nickel-rhenium CMSX-4 growth (0 grain boundaries).
 *   - "spiral-helix-cast": Vacuum investment casting withdrawal (1,450C -> 3-5 mm/min) + 70% gamma-prime blocks.
 */
export const SingleCrystalCreepSim: React.FC<{
  mode: "grain-boundary-creep" | "spiral-helix-cast";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [6, Math.max(48, durationInFrames - 18)], [0, 1], CLAMP);
  const phase2 = vertical ? interpolate(frame, [durationInFrames * 0.47, durationInFrames * 0.55], [0, 1], CLAMP) : 0;
  const shiftY = vertical ? interpolate(frame, [0, durationInFrames], [10, -18], CLAMP) : 0;

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
        <CinemaMediaPlate
          imageSrc="media/ep11/bridgman_vacuum_foundry_plate_blur.jpg"
          preset="dolly-in"
          darken={0.60}
          lightBeam="none"
          particles={false}
          seed={`ep11-sim2-v-${mode}`}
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
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ backgroundColor: "rgba(9,13,20,0.92)", border: "1px solid rgba(244,241,234,0.22)", padding: 12 }}>
              <GrainBoundaryCreepSim width={790} height={350} centrifugalTons={18} />
            </div>

            {phase2 < 0.5 ? (
              <div
                style={{
                  backgroundColor: "rgba(9,13,20,0.94)",
                  border: "1px solid rgba(244,241,234,0.22)",
                  padding: "16px 18px",
                  opacity: interpolate(frame, [10, 24], [0, 1], CLAMP),
                }}
              >
                <ScaleComparator
                  title="CREEP RUPTURE RESISTANCE AT 1,100°C"
                  width="100%"
                  enterFrame={14}
                  items={[
                    { label: "Single-Crystal CMSX-4 (3% Rhenium)", metric: "25,000+ hrs", ratio: 1.0, highlight: true },
                    { label: "Directionally Solidified Columnar", metric: "8,500 hrs", ratio: 0.36 },
                    { label: "Equiaxed Polycrystalline Cast", metric: "1,200 hrs", ratio: 0.12 },
                  ]}
                />
              </div>
            ) : (
              <div
                style={{
                  backgroundColor: "rgba(14,42,77,0.96)",
                  borderLeft: `5px solid ${EDITORIAL.oxidizedBrass}`,
                  borderTop: `1px solid ${EDITORIAL.oxidizedBrass}`,
                  padding: "18px 20px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 12.5, fontWeight: 700, letterSpacing: 2, color: EDITORIAL.oxidizedBrass }}>
                    BRIDGMAN SPIRAL GRAIN SELECTOR
                  </div>
                  <div style={{ fontFamily: FONTS.condensed, fontSize: 38, fontWeight: 700, color: EDITORIAL.boneWhite, marginTop: 2 }}>
                    0 GRAIN BOUNDARIES · 70% CUBIC LOCK
                  </div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 11.5, color: EDITORIAL.oxidizedBrass, fontWeight: 700 }}>CREEP LIFE</div>
                  <div style={{ fontFamily: FONTS.condensed, fontSize: 42, color: EDITORIAL.boneWhite, fontWeight: 700 }}>25K HRS</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <CinemaMediaPlate
        imageSrc="media/ep11/bridgman_vacuum_foundry_plate_blur.jpg"
        preset="slow-dolly"
        darken={0.60}
        lightBeam="bone"
        particles={false}
        seed={`ep11-sim2-h-${mode}`}
      />
      <CinemaMinimalHud
        leftText="SINGLE-CRYSTAL METALLURGY // CMSX-4 NICKEL-RHENIUM"
        rightText="1,450°C VACUUM CAST · 3–5 MM/MIN WITHDRAWAL"
        accent={EDITORIAL.oxidizedBrass}
      />

      {mode === "grain-boundary-creep" ? (
        <div style={{ position: "absolute", left: 76, right: 76, top: 132, display: "flex", gap: 36, alignItems: "flex-start" }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.oxidizedBrass }}>
              CRYSTAL LATTICE CREEP SIMULATOR
            </div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94, marginTop: 4 }}>
              ERASING EVERY ATOMIC SEAM IN THE BLADE
            </div>
            <div style={{ marginTop: 20 }}>
              <GrainBoundaryCreepSim width={1120} height={395} centrifugalTons={18} />
            </div>
          </div>

          <div style={{ width: 540, marginTop: 78, display: "flex", flexDirection: "column", gap: 18 }}>
            <ScaleComparator
              title="ALLOY ARCHITECTURE BENCHMARK"
              width="100%"
              enterFrame={14}
              items={[
                { label: "Single-Crystal CMSX-4 (0 Boundaries)", metric: "25,000+ hrs", ratio: 1.0, highlight: true },
                { label: "Gamma-Prime Ni3Al Cubic Precipitates", metric: "70% volume", ratio: 0.70, highlight: true },
                { label: "Conventional Polycrystalline Alloy", metric: "Fails ~1,000°C", ratio: 0.18 },
              ]}
            />
            <div style={{ backgroundColor: "rgba(14,42,77,0.92)", borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`, padding: "18px 22px" }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2, color: EDITORIAL.oxidizedBrass }}>
                WHY 3% RHENIUM MATTERS
              </div>
              <div style={{ fontFamily: FONTS.body, fontSize: 16.5, color: EDITORIAL.boneWhite, marginTop: 6, lineHeight: 1.45 }}>
                Heavy rhenium atoms diffuse excruciatingly slowly through nickel — jamming dislocations and locking 70% cubic gamma-prime blocks solid at 1,100°C.
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ position: "absolute", left: 76, right: 76, top: 132, display: "flex", gap: 36, alignItems: "flex-start" }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.oxidizedBrass }}>
              BRIDGMAN VACUUM FURNACE & SPIRAL PIGTAIL SELECTOR
            </div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94, marginTop: 4 }}>
              HOW A CORKSCREW FILTERS OUT RIVAL GRAINS
            </div>
            <div style={{ marginTop: 18, backgroundColor: "rgba(9,13,20,0.92)", border: "1px solid rgba(244,241,234,0.22)", padding: "18px 22px" }}>
              <svg width="1100" height="390" viewBox="0 0 1100 390" style={{ display: "block", width: "100%", height: "auto" }}>
                {/* Vacuum Furnace Zone Top vs Copper Chill Plate Bottom */}
                <rect x={24} y={18} width={520} height={160} fill="rgba(200,30,30,0.16)" stroke={EDITORIAL.signalCrimson} strokeWidth={1.6} />
                <text x={44} y={46} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
                  VACUUM HOT ZONE: 1,450°C MOLTEN CMSX-4 (&lt; 0.001 PA)
                </text>
                <rect x={24} y={194} width={520} height={176} fill="rgba(14,42,77,0.42)" stroke="#38BDF8" strokeWidth={1.6} />
                <text x={44} y={352} fill="#7DD3FC" fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
                  WATER-COOLED COPPER CHILL PLATE (3–5 MM/MIN PULL)
                </text>

                {/* Spiral Helix Selector Geometry */}
                <path
                  d="M 284 328 C 234 314, 234 282, 284 268 C 334 254, 334 222, 284 208 L 284 110"
                  fill="none"
                  stroke={EDITORIAL.oxidizedBrass}
                  strokeWidth={10}
                  strokeLinecap="round"
                />
                {/* Animated growing single crystal front */}
                <circle
                  cx={284}
                  cy={interpolate(progress, [0, 1], [322, 92], CLAMP)}
                  r={12}
                  fill={EDITORIAL.boneWhite}
                  stroke={EDITORIAL.oxidizedBrass}
                  strokeWidth={3}
                />
                <rect x={224} y={64} width={120} height={96} rx={6} fill="rgba(200,155,84,0.24)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
                <text x={284} y={118} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
                  [001] BLADE
                </text>

                {/* Right-hand 3-step selection callout */}
                <g transform="translate(572, 26)">
                  {[
                    { step: "STAGE 01 // STARTER BLOCK", title: "30+ Competing Grains", desc: "Molten nickel chills & nucleates random crystals.", col: "#38BDF8" },
                    { step: "STAGE 02 // HELIX CORKSCREW", title: "Geometric Chokepoint", desc: "Tight spiral walls block angled grains; 1 survives.", col: EDITORIAL.oxidizedBrass },
                    { step: "STAGE 03 // SOLUTION + AGE", title: "1,315°C Heat Cycle", desc: "Two-step aging locks 70% ordered Ni3Al cubes.", col: EDITORIAL.boneWhite },
                  ].map((b, i) => (
                    <g key={b.step} transform={`translate(0, ${i * 116})`}>
                      <rect width={504} height={98} fill="rgba(14,22,36,0.94)" stroke={b.col} strokeWidth={1.6} />
                      <text x={18} y={26} fill={b.col} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} letterSpacing={1.5}>{b.step}</text>
                      <text x={18} y={56} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={30} fontWeight={700}>{b.title}</text>
                      <text x={18} y={82} fill="rgba(244,241,234,0.84)" fontFamily={FONTS.mono} fontSize={12}>{b.desc}</text>
                    </g>
                  ))}
                </g>
              </svg>
            </div>
          </div>

          <div style={{ width: 540, marginTop: 78, display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ backgroundColor: "rgba(14,42,77,0.92)", borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`, padding: "20px 22px" }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: EDITORIAL.oxidizedBrass, letterSpacing: 2 }}>
                ZERO GRAIN BOUNDARIES
              </div>
              <div style={{ fontFamily: FONTS.condensed, fontSize: 44, fontWeight: 700, color: EDITORIAL.boneWhite, marginTop: 4 }}>
                1,035 MPA SINGLE CRYSTAL
              </div>
              <div style={{ fontFamily: FONTS.body, fontSize: 16, color: "rgba(244,241,234,0.86)", marginTop: 6, lineHeight: 1.45 }}>
                Eliminating intergranular seams removes the primary atomic highway for high-temperature creep fracture, pushing safe blade metal limits past 1,100°C.
              </div>
            </div>
          </div>
        </div>
      )}

      <StepMechanismStage
        steps={[
          { code: "CAST 01", title: "1,450°C VACUUM", detail: "Zero oxygen contamination" },
          { code: "CAST 02", title: "HELIX FILTER", detail: "1 unbroken [001] crystal" },
          { code: "CAST 03", title: "3% RHENIUM", detail: "70% gamma-prime cubes" },
        ]}
        accentColor={EDITORIAL.oxidizedBrass}
      />
    </AbsoluteFill>
  );
};
