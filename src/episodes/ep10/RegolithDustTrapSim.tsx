import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { CinemaMediaPlate, CinemaMinimalHud } from "../../components/CinemaCameraRig";
import { FlowStream, ForceVectorOverlay, StepMechanismStage } from "../../components/v6";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * Ep10 Simulator #3 (Dual-Mode 16:9 + 9:16):
 *   - "electrostatic-levitation": Unfiltered solar UV strips electrons off sunlit 20-micron volcanic glass
 *     dust (+ charge) vs shadowed terrain (- charge), causing regolith grains to levitate across the
 *     terminator and adhere stubbornly to photovoltaic glass cells.
 *   - "plume-sandblast-eds": Apollo 12 / Surveyor 3 1,000 m/s descent plume blast at 163m vs
 *     Electrodynamic Dust Shield (EDS) traveling-wave alternating electrode repulsion.
 */
export const RegolithDustTrapSim: React.FC<{
  mode: "electrostatic-levitation" | "plume-sandblast-eds";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const prog = interpolate(frame, [6, Math.max(48, durationInFrames - 18)], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const solarEfficiency = Math.round(interpolate(prog, [0, 1], [100, mode === "electrostatic-levitation" ? 58 : 94], CLAMP));

  if (vertical) {
    const shiftY = interpolate(frame, [0, durationInFrames], [10, -24], CLAMP);
    return (
      <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
        <CinemaMediaPlate
          imageSrc="media/ep10/surveyor_dust_sandblast_plate.jpg"
          preset="dolly-in"
          darken={0.62}
          lightBeam="none"
          particles={false}
          seed={`ep10-sim3-v-${mode}`}
        />
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            right: SAFE_9X16.right,
            top: 410,
            transform: `translateY(${shiftY.toFixed(1)}px)`,
          }}
        >
          <div style={{ backgroundColor: "rgba(9,13,20,0.92)", border: "1px solid rgba(244,241,234,0.22)", padding: "18px 20px" }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 2.4, color: EDITORIAL.crimsonText }}>
              ELECTROSTATIC LUNAR DUST LEVITATION (20-MICRON GLASS)
            </div>
            <svg width="790" height="390" viewBox="0 0 800 390" style={{ display: "block", width: "100%", height: "auto", marginTop: 10 }}>
              {/* UV rays from top-left */}
              {[60, 150, 240, 330].map((x, idx) => (
                <line
                  key={idx}
                  x1={x}
                  y1={20}
                  x2={x + 65}
                  y2={132}
                  stroke={EDITORIAL.oxidizedBrass}
                  strokeWidth={2.5}
                  strokeDasharray="10 8"
                  strokeDashoffset={-frame * 3}
                />
              ))}
              {/* Tilted solar panel in upper right */}
              <polygon points="480,104 756,64 764,86 488,126" fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.boneWhite} strokeWidth={2.5} />
              <text x="615" y="48" textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
                PHOTOVOLTAIC GLASS (- CHARGE)
              </text>
              {/* Lunar regolith surface */}
              <rect x="0" y="308" width="800" height="82" fill="rgba(34, 38, 46, 0.96)" stroke="rgba(244,241,234,0.28)" strokeWidth={2} />
              <text x="24" y="346" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
                SUNLIT REGOLITH (+ UV PHOTOIONIZED)
              </text>
              {/* Levitating charged glass shards curving cleanly from regolith directly onto the tilted solar panel */}
              {[0, 1, 2, 3, 4, 5].map((idx) => {
                const ph = (frame * 0.018 + idx * 0.165) % 1;
                const sx = 95 + idx * 44;
                const ex = 515 + idx * 38;
                const ey = 114 - idx * 5;
                const px = sx + (ex - sx) * ph;
                const py = 296 * (1 - ph) + ey * ph - Math.sin(ph * Math.PI) * 58;
                return (
                  <g key={idx} transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)})`}>
                    <polygon points="-7,4 0,-8 8,3 1,7" fill={EDITORIAL.boneWhite} stroke={EDITORIAL.signalCrimson} strokeWidth={1.5} />
                    <text x={11} y={2} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>+</text>
                  </g>
                );
              })}
              <ForceVectorOverlay x1={230} y1={288} x2={505} y2={132} label="ELECTROSTATIC LIFT & ADHESION" color={EDITORIAL.signalCrimson} enterFrame={12} labelDy={48} labelDx={88} />
            </svg>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700 }}>
              <span style={{ color: EDITORIAL.boneWhite }}>ABRASIVE SHARDS: 20 MICRONS</span>
              <span style={{ color: EDITORIAL.crimsonText }}>SOLAR OUTPUT: {solarEfficiency}%</span>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <CinemaMediaPlate
        imageSrc="media/ep10/surveyor_dust_sandblast_plate.jpg"
        preset="dolly-in"
        darken={0.62}
        lightBeam="bone"
        particles={false}
        seed={`ep10-sim3-h-${mode}`}
      />
      <CinemaMinimalHud
        leftText={mode === "electrostatic-levitation" ? "LUNAR REGOLITH PHYSICS // UV PHOTOIONIZATION" : "APOLLO 12 / SURVEYOR 3 // 1,000 M/S PLUME BLAST"}
        rightText={mode === "electrostatic-levitation" ? "20-MICRON VOLCANIC GLASS SHARDS" : "ELECTRODYNAMIC DUST SHIELD (EDS)"}
        accent={EDITORIAL.signalCrimson}
      />

      <div style={{ position: "absolute", left: 76, right: 76, top: 132 }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.oxidizedBrass }}>
          {mode === "electrostatic-levitation" ? "WHY YOU CANNOT EVEN WIPE MOON DUST OFF" : "SUPERSONIC LANDER SANDBLAST VS TRAVELING-WAVE EDS"}
        </div>
        <div style={{ fontFamily: FONTS.condensed, fontSize: 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94, marginTop: 4 }}>
          {mode === "electrostatic-levitation" ? "CHARGED GLASS THAT LEVITATES ONTO PANELS" : "1,000 M/S GRIT BLAST AT 163 METERS"}
        </div>

        <div
          style={{
            marginTop: 20,
            backgroundColor: "rgba(9,13,20,0.90)",
            border: "1px solid rgba(244,241,234,0.22)",
            padding: "20px 26px",
          }}
        >
          <svg width="1710" height="400" viewBox="0 0 1710 400" style={{ display: "block" }}>
            {mode === "electrostatic-levitation" ? (
              <>
                {/* Sunlit UV Zone Left -> Shadow Terminator -> Panel Right */}
                <rect x="0" y="320" width="960" height="80" fill="rgba(48, 52, 60, 0.94)" />
                <rect x="960" y="320" width="750" height="80" fill="rgba(16, 20, 28, 0.98)" />
                <line x1="960" y1="30" x2="960" y2="395" stroke={EDITORIAL.signalCrimson} strokeWidth={2} strokeDasharray="8 8" />
                <text x="976" y="42" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
                  SHADOW BOUNDARY (ELECTRON EXCESS -)
                </text>

                {/* Unfiltered UV photons striking regolith — cleanly starting BELOW headline text! */}
                {[120, 260, 400, 540, 680, 820].map((x, i) => (
                  <line
                    key={i}
                    x1={x - 35}
                    y1={64}
                    x2={x + 40}
                    y2={316}
                    stroke={EDITORIAL.oxidizedBrass}
                    strokeWidth={2.2}
                    strokeDasharray="12 10"
                    strokeDashoffset={-frame * 3.2}
                    strokeOpacity={0.72}
                  />
                ))}
                <text x="28" y="42" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={1.8}>
                  UNFILTERED SOLAR UV STRIPS ELECTRONS → POSITIVE (+) DUST CHARGE
                </text>

                {/* Solar array right */}
                <polygon points="1080,152 1580,96 1592,126 1092,182" fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.boneWhite} strokeWidth={3} />
                <line x1="1336" y1="154" x2="1336" y2="320" stroke={EDITORIAL.boneWhite} strokeWidth={6} />
                <text x="1340" y="76" textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
                  SOLAR ARRAY GLASS • EFFICIENCY DROPPING TO {solarEfficiency}%
                </text>

                {/* Levitating jagged glass shards curving cleanly onto the solar panel (zero overshoot past panel!) */}
                <FlowStream d="M 320 310 Q 740 120 1210 156" color={EDITORIAL.signalCrimson} width={4} />
                <FlowStream d="M 560 310 Q 910 140 1380 132" color={EDITORIAL.oxidizedBrass} width={4} />
                {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
                  const ph = (frame * 0.017 + idx * 0.142) % 1;
                  const sx = 240 + idx * 62;
                  const ex = 1135 + idx * 62;
                  const ey = 160 - idx * 6;
                  const gx = sx + (ex - sx) * ph;
                  const gy = 308 * (1 - ph) + ey * ph - Math.sin(ph * Math.PI) * 98;
                  return (
                    <g key={idx} transform={`translate(${gx.toFixed(1)}, ${gy.toFixed(1)})`}>
                      <polygon points="-8,5 0,-9 9,3 2,8" fill={EDITORIAL.boneWhite} stroke={EDITORIAL.signalCrimson} strokeWidth={1.6} />
                      <text x={12} y={2} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>+</text>
                    </g>
                  );
                })}
                <ForceVectorOverlay x1={420} y1={280} x2={820} y2={150} label="ELECTROSTATIC LEVITATION" color={EDITORIAL.signalCrimson} enterFrame={14} labelDy={54} labelDx={88} />
                <text x="28" y="366" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
                  JAGGED VOLCANIC GLASS • ZERO WIND EROSION • HOOKS SCRATCH ANTI-REFLECTIVE COATINGS
                </text>
              </>
            ) : (
              <>
                {/* Left: Apollo 12 rocket exhaust blasting regolith 163m at 1,000 m/s */}
                <rect x="0" y="330" width="1710" height="70" fill="rgba(36,40,48,0.96)" />
                <g transform="translate(150, 96)">
                  <polygon points="0,0 100,0 124,72 -24,72" fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
                  <polygon points="28,72 72,72 90,118 10,118" fill={EDITORIAL.oxidizedBrass} opacity={0.85} />
                  <text x="50" y="-14" textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
                    LANDER THRUSTER (1969 APOLLO 12)
                  </text>
                </g>
                <FlowStream d="M 200 215 Q 230 318 680 282" color={EDITORIAL.signalCrimson} width={5} speedPxPerFrame={6.5} />
                <FlowStream d="M 200 215 Q 245 304 680 226" color={EDITORIAL.oxidizedBrass} width={4} speedPxPerFrame={5.5} />
                <ForceVectorOverlay x1={270} y1={276} x2={645} y2={250} label="1,000 M/S GRIT BLAST (163M)" color={EDITORIAL.signalCrimson} enterFrame={10} labelDy={-38} labelDx={-34} />

                {/* Middle target: Surveyor 3 pitted glass */}
                <rect x="690" y="182" width="225" height="148" fill="rgba(14,42,77,0.92)" stroke={EDITORIAL.signalCrimson} strokeWidth={2.5} />
                <text x="802" y="216" textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>SURVEYOR 3</text>
                <text x="802" y="252" textAnchor="middle" fill={EDITORIAL.crimsonText} fontFamily={FONTS.condensed} fontSize={30} fontWeight={700}>SANDBLASTED</text>
                <text x="802" y="284" textAnchor="middle" fill="rgba(244,241,234,0.78)" fontFamily={FONTS.mono} fontSize={11}>PITTED OPTICS & PAINT</text>

                {/* Right: Electrodynamic Dust Shield (EDS) traveling wave */}
                <g transform="translate(960, 56)">
                  <rect width="725" height="264" fill="rgba(14,42,77,0.88)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
                  <text x="24" y="34" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2}>
                    COUNTERMEASURE: ELECTRODYNAMIC DUST SHIELD (EDS)
                  </text>
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
                    const active = (Math.floor(frame / 6) % 3) === (i % 3);
                    const ex = 44 + i * 74;
                    return (
                      <g key={i}>
                        <rect x={ex} y={138} width={34} height={18} fill={active ? EDITORIAL.oxidizedBrass : "rgba(244,241,234,0.22)"} />
                        <text x={ex + 17} y={174} textAnchor="middle" fill={active ? EDITORIAL.oxidizedBrass : "rgba(244,241,234,0.5)"} fontFamily={FONTS.mono} fontSize={11}>
                          Φ{(i % 3) + 1}
                        </text>
                        {active && (
                          <path d={`M ${ex + 17} 130 Q ${ex + 38} 88 ${ex + 56} 68`} fill="none" stroke={EDITORIAL.boneWhite} strokeWidth={2.5} strokeDasharray="6 4" />
                        )}
                      </g>
                    );
                  })}
                  <text x="24" y="214" fill={EDITORIAL.boneWhite} fontFamily={FONTS.body} fontSize={16}>
                    3-phase AC pulses embedded in coverglass bounce 20-micron dust sideways —
                  </text>
                  <text x="24" y="238" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
                    YET EVEN SPOTLESS PANELS DROP TO 0 WATTS AT SUNSET.
                  </text>
                </g>
              </>
            )}
          </svg>
        </div>
      </div>

      <StepMechanismStage
        steps={[
          { code: "TRAP 01", title: "SHARP GLASS", detail: "Zero wind/water erosion" },
          { code: "TRAP 02", title: "1,000 M/S BLAST", detail: "Lander plumes scour glass" },
          { code: "TRAP 03", title: "UV LEVITATION", detail: "Static charge glues dust" },
        ]}
        accentColor={EDITORIAL.signalCrimson}
      />
    </AbsoluteFill>
  );
};
