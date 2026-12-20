import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { CinemaMediaPlate, CinemaMinimalHud } from "../../components/CinemaCameraRig";
import {
  BoundaryLayerCoolingFlow,
  ForceVectorOverlay,
  StepMechanismStage,
  ThermalGradientTube,
} from "../../components/v6";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * Ep11 Simulator #3 (Dual-Mode 16:9 + 9:16):
 *   - "film-cooling-curtain": v7.5 BoundaryLayerCoolingFlow showing 600C compressor bleed air shooting out of
 *     300-400 laser-drilled 0.3mm micro-holes to form a 0.5mm cool laminar air curtain inside 1,700C flame.
 *   - "volcanic-ash-clog": Failure stakes simulator showing melted volcanic glass sealing 0.3mm cooling holes,
 *     tearing open the film blanket and spiking local alloy temperature past 1,350C liquidus.
 */
export const BladeFilmCoolingSim: React.FC<{
  mode: "film-cooling-curtain" | "volcanic-ash-clog";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [8, Math.max(48, durationInFrames - 18)], [0, 1], CLAMP);
  const phase2 = vertical ? interpolate(frame, [durationInFrames * 0.47, durationInFrames * 0.55], [0, 1], CLAMP) : 0;
  const shiftY = vertical ? interpolate(frame, [0, durationInFrames], [10, -18], CLAMP) : 0;
  const clogTemp = Math.round(interpolate(progress, [0.15, 0.85], [1080, 1490], CLAMP));

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
        <CinemaMediaPlate
          imageSrc="media/ep11/laser_cooling_drilling_plate.jpg"
          preset="dolly-in"
          darken={0.62}
          lightBeam="none"
          particles={false}
          seed={`ep11-sim3-v-${mode}`}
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
            <div style={{ backgroundColor: "rgba(9,13,20,0.94)", border: "1px solid rgba(244,241,234,0.22)", padding: 12 }}>
              <BoundaryLayerCoolingFlow width={790} height={340} gasTempC={1700} bleedTempC={600} metalTempC={1100} />
            </div>

            {phase2 < 0.5 ? (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 14,
                  opacity: interpolate(frame, [10, 24], [0, 1], CLAMP),
                }}
              >
                <div style={{ backgroundColor: "rgba(14,42,77,0.94)", borderLeft: "4px solid #38BDF8", padding: "16px 18px" }}>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 12.5, color: "#7DD3FC", fontWeight: 700 }}>BLEED COOLANT</div>
                  <div style={{ fontFamily: FONTS.condensed, fontSize: 42, color: EDITORIAL.boneWhite, fontWeight: 700 }}>600°C AIR</div>
                  <div style={{ fontFamily: FONTS.body, fontSize: 14, color: "rgba(244,241,234,0.82)" }}>1,100°C cooler than flame</div>
                </div>
                <div style={{ backgroundColor: "rgba(14,22,36,0.94)", borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`, padding: "16px 18px" }}>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 12.5, color: EDITORIAL.oxidizedBrass, fontWeight: 700 }}>LAMINAR SHIELD</div>
                  <div style={{ fontFamily: FONTS.condensed, fontSize: 42, color: EDITORIAL.boneWhite, fontWeight: 700 }}>0.5 MM FILM</div>
                  <div style={{ fontFamily: FONTS.body, fontSize: 14, color: "rgba(244,241,234,0.82)" }}>400 angled laser micro-jets</div>
                </div>
              </div>
            ) : (
              <div
                style={{
                  backgroundColor: "rgba(42,10,16,0.96)",
                  borderLeft: `5px solid ${EDITORIAL.signalCrimson}`,
                  borderTop: `1px solid ${EDITORIAL.signalCrimson}`,
                  padding: "16px 20px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 12.5, fontWeight: 700, letterSpacing: 2, color: EDITORIAL.crimsonText }}>
                    VOLCANIC ASH CLOG FAILURE STAKES
                  </div>
                  <div style={{ fontFamily: FONTS.condensed, fontSize: 38, fontWeight: 700, color: EDITORIAL.boneWhite, marginTop: 2 }}>
                    PLUGGED 0.3MM VENTS = MELT IN MINUTES
                  </div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 11.5, color: EDITORIAL.crimsonText, fontWeight: 700 }}>HOT SPOT</div>
                  <div style={{ fontFamily: FONTS.condensed, fontSize: 44, color: EDITORIAL.boneWhite, fontWeight: 700 }}>1,490°C</div>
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
        imageSrc="media/ep11/laser_cooling_drilling_plate.jpg"
        preset="slow-dolly"
        darken={0.62}
        lightBeam="bone"
        particles={false}
        seed={`ep11-sim3-h-${mode}`}
      />
      <CinemaMinimalHud
        leftText={
          mode === "film-cooling-curtain"
            ? "TRANSPIRATION & FILM COOLING // 0.3MM LASER MICRO-JETS"
            : "FAILURE STAKES // VOLCANIC ASH & DUST VITRIFICATION"
        }
        rightText={
          mode === "film-cooling-curtain"
            ? "600°C BLEED AIR → 0.5MM PROTECTIVE BOUNDARY LAYER"
            : "PLUGGED VENTS TEAR OPEN AIR BLANKET"
        }
        accent={mode === "film-cooling-curtain" ? "#38BDF8" : EDITORIAL.signalCrimson}
      />

      {mode === "film-cooling-curtain" ? (
        <div style={{ position: "absolute", left: 76, right: 76, top: 132, display: "flex", gap: 36, alignItems: "flex-start" }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 3, color: "#7DD3FC" }}>
              BOUNDARY-LAYER FILM COOLING SIMULATOR
            </div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: 56, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94, marginTop: 4 }}>
              EXHALING A 0.5MM INVISIBLE AIR SHIELD
            </div>
            <div style={{ marginTop: 18 }}>
              <BoundaryLayerCoolingFlow width={1120} height={400} gasTempC={1700} bleedTempC={600} metalTempC={1100} />
            </div>
          </div>

          <div style={{ width: 540, marginTop: 84, display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ backgroundColor: "rgba(14,42,77,0.92)", borderLeft: "4px solid #38BDF8", padding: "20px 22px" }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: "#7DD3FC", letterSpacing: 2 }}>
                INTERNAL SERPENTINE MAZE
              </div>
              <div style={{ fontFamily: FONTS.condensed, fontSize: 48, fontWeight: 700, color: EDITORIAL.boneWhite, marginTop: 4 }}>
                300–400 MICRO-HOLES
              </div>
              <div style={{ fontFamily: FONTS.body, fontSize: 16, color: "rgba(244,241,234,0.88)", marginTop: 6, lineHeight: 1.45 }}>
                Compressor air hot enough to melt lead is still 1,100°C cooler than the combustor — shooting out at sharp angles to lay down a continuous 0.5mm insulating air curtain.
              </div>
            </div>
            <div style={{ backgroundColor: "rgba(9,13,20,0.92)", borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`, padding: "18px 22px" }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: EDITORIAL.oxidizedBrass, letterSpacing: 2 }}>
                CAST AROUND CERAMIC CORES
              </div>
              <div style={{ fontFamily: FONTS.body, fontSize: 16, color: EDITORIAL.boneWhite, marginTop: 6, lineHeight: 1.45 }}>
                Foundries dissolve sacrificial ceramic cores with hot caustic baths after casting, leaving hollow 1mm single-crystal walls ready for EDM and laser drilling.
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ position: "absolute", left: 76, right: 76, top: 132, display: "flex", gap: 36, alignItems: "flex-start" }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.crimsonText }}>
              VOLCANIC ASH VITRIFICATION HAZARD
            </div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94, marginTop: 4 }}>
              WHAT HAPPENS WHEN 0.3MM VENTS CLOG
            </div>
            <div style={{ marginTop: 18, backgroundColor: "rgba(9,13,20,0.94)", border: `1.5px solid ${EDITORIAL.signalCrimson}`, padding: "20px 24px" }}>
              <svg width="1080" height="385" viewBox="0 0 1080 385" style={{ display: "block", width: "100%", height: "auto" }}>
                {/* External hot gas flow */}
                <ThermalGradientTube id="ep11-ash-gas" d="M 32 96 L 1040 96" coldColor="#F59E0B" hotColor={EDITORIAL.signalCrimson} pipeWidth={18} speedPxPerFrame={5.5} />
                <text x={540} y={56} textAnchor="middle" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
                  1,700°C SILICATE ASH MELTS INTO GLASS ON IMPACT
                </text>

                {/* Blade wall horizontal cross-section */}
                <rect x={48} y={168} width={984} height={92} fill="rgba(28,36,50,0.96)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
                {/* 5 micro-holes: left 2 open, right 3 plugged by glassy slag */}
                {[180, 340, 520, 700, 860].map((hx, idx) => {
                  const plugged = idx >= 2 && progress > 0.2;
                  return (
                    <g key={hx}>
                      <rect x={hx - 14} y={166} width={28} height={96} fill={plugged ? "#7F1D1D" : "#0C4A6E"} stroke={plugged ? EDITORIAL.signalCrimson : "#38BDF8"} strokeWidth={2} />
                      {plugged ? (
                        <circle cx={hx} cy={170} r={18} fill={EDITORIAL.signalCrimson} opacity={0.92} />
                      ) : (
                        <line x1={hx} y1={268} x2={hx + 40} y2={132} stroke="#38BDF8" strokeWidth={4} strokeDasharray="8 6" strokeDashoffset={-frame * 3.5} />
                      )}
                    </g>
                  );
                })}

                {/* Torn hot spot glow where right holes are clogged */}
                <rect x={485} y={144} width={455} height={24} fill="rgba(200,30,30,0.48)" />
                <ForceVectorOverlay
                  x1={710}
                  y1={116}
                  x2={710}
                  y2={192}
                  color={EDITORIAL.signalCrimson}
                  label="FLAME BREACHES WALL"
                  labelDx={165}
                  labelDy={-8}
                />

                <text x={260} y={320} textAnchor="middle" fill="#7DD3FC" fontFamily={FONTS.mono} fontSize={13.5} fontWeight={700}>
                  OPEN VENTS: 1,080°C SAFE
                </text>
                <text x={710} y={320} textAnchor="middle" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
                  CLOGGED CLUSTER: {clogTemp.toLocaleString("en-US")}°C (MELT BURN-THROUGH!)
                </text>
              </svg>
            </div>
          </div>

          <div style={{ width: 540, marginTop: 84, display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ backgroundColor: "rgba(34,12,18,0.92)", borderLeft: `4px solid ${EDITORIAL.signalCrimson}`, padding: "20px 22px" }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: EDITORIAL.crimsonText, letterSpacing: 2 }}>
                WHY AIRLINES GROUND FLIGHTS FOR VOLCANIC ASH
              </div>
              <div style={{ fontFamily: FONTS.condensed, fontSize: 48, fontWeight: 700, color: EDITORIAL.boneWhite, marginTop: 4 }}>
                {clogTemp.toLocaleString("en-US")}°C HOT SPOT
              </div>
              <div style={{ fontFamily: FONTS.body, fontSize: 16, color: "rgba(244,241,234,0.88)", marginTop: 6, lineHeight: 1.45 }}>
                Silicate ash melts at 1,100°C inside the combustor and solidifies inside 0.3mm cooling holes — ripping open the air curtain and melting bare superalloy in minutes.
              </div>
            </div>
          </div>
        </div>
      )}

      <StepMechanismStage
        steps={[
          { code: "FILM 01", title: "600°C BLEED", detail: "Tapped from HP compressor" },
          { code: "FILM 02", title: "400 MICRO-JETS", detail: "0.3mm laser boundary film" },
          { code: "FILM 03", title: "1,100°C CORE", detail: "-600°C thermal drop" },
        ]}
        accentColor="#38BDF8"
      />
    </AbsoluteFill>
  );
};
