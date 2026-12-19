import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { FlowStream, ForceVectorOverlay, StepMechanismStage } from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type WaveSimMode = "benjamin-feir" | "agulhas-caustic";

const OceanSimBackdrop: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: EDITORIAL.obsidian,
      backgroundImage: [
        "radial-gradient(ellipse at 50% 48%, rgba(14, 42, 77, 0.56) 0%, rgba(9, 13, 20, 0.96) 76%)",
        "linear-gradient(rgba(244, 241, 234, 0.035) 1px, transparent 1px)",
        "linear-gradient(90deg, rgba(244, 241, 234, 0.035) 1px, transparent 1px)",
      ].join(", "),
      backgroundSize: "100% 100%, 64px 64px, 64px 64px",
      overflow: "hidden",
    }}
  >
    {children}
  </AbsoluteFill>
);

/**
 * Blueprint Earth EP06 Signature Physics Simulator #1:
 *   Mode A ("benjamin-feir"): Animated Nonlinear Wave-Focusing Simulator (Benjamin-Feir Modulational Instability
 *     turning 5 normal 12m swells into a 30m 100-ton/m² rogue wall while carving flanking "holes in the sea").
 *   Mode B ("agulhas-caustic"): Opposing Agulhas Current (2.5 m/s) Hydrodynamic Caustic Wave Focusing Lens.
 */
export const NonlinearWaveFocusSim: React.FC<{
  mode: WaveSimMode;
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  if (mode === "agulhas-caustic") {
    return <AgulhasCausticSim vertical={vertical} />;
  }
  return <BenjaminFeirSim vertical={vertical} />;
};

/** Mode A: Benjamin-Feir Modulational Instability — 5 Normal Swells Siphon Energy into 1 Monster 30m Wall */
const BenjaminFeirSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  // Focusing envelope ramps from uniform 5-wave train (p=0.12) to peak 30m Peregrine rogue spike (p=0.78)
  const focus = interpolate(p, [0.14, 0.78], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const crestMeters = interpolate(focus, [0, 1], [12.0, 30.2], CLAMP);
  const troughMeters = interpolate(focus, [0, 1], [-5.5, -13.4], CLAMP);
  const energyRatio = interpolate(focus, [0, 1], [1.0, 3.8], CLAMP);
  const steepness = interpolate(focus, [0, 1], [0.08, 0.34], CLAMP);

  const xMin = vertical ? 64 : 110;
  const xMax = vertical ? 895 : 1240;
  const midX = (xMin + xMax) / 2;
  const waterY = vertical ? 1050 : 610;
  const botY = vertical ? 1270 : 815;
  const span = xMax - xMin;

  // Build smooth linear baseline wave (dashed muted reference) & live nonlinear Benjamin-Feir focused wave
  const samples = 140;
  const phaseShift = frame * 0.045;
  const linearPts: [number, number][] = [];
  const nonlinearPts: [number, number][] = [];

  for (let i = 0; i <= samples; i++) {
    const u = i / samples; // 0..1 across tank
    const x = xMin + u * span;
    const distCenter = (u - 0.5) * 2; // -1..1

    // 5 uniform background swells across tank (cos(5 * 2pi * (u - 0.5)))
    const baseAmp = vertical ? 48 : 58;
    const linY = waterY - Math.cos(distCenter * Math.PI * 5 - phaseShift * 0.35) * baseAmp;
    linearPts.push([x, linY]);

    // Nonlinear Peregrine-like modulational instability:
    // Center crest (|d| < 0.22) amplifies x3.4 upward; immediate neighbors (0.18 < |d| < 0.52) drain DOWN into deep troughs!
    const centerGauss = Math.exp(-Math.pow(distCenter / 0.14, 2));
    const sideDrain =
      Math.exp(-Math.pow((distCenter - 0.27) / 0.14, 2)) +
      Math.exp(-Math.pow((distCenter + 0.27) / 0.14, 2));
    const outerDamp = 1 - focus * 0.42 * (1 - centerGauss);

    const carrier = Math.cos(distCenter * Math.PI * 5 - phaseShift * (1 - focus * 0.72));
    const waveHeight =
      carrier * baseAmp * outerDamp +
      focus * (centerGauss * (vertical ? 265 : 295) - sideDrain * (vertical ? 95 : 108));

    nonlinearPts.push([x, waterY - waveHeight]);
  }

  const linPath = linearPts.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const nlLinePath = nonlinearPts
    .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ");
  const nlFillPath = `${nlLinePath} L ${xMax} ${botY} L ${xMin} ${botY} Z`;

  // Track exact peak point for crisp reticle callout
  let peakX = midX;
  let peakY = waterY;
  for (const [px, py] of nonlinearPts) {
    if (py < peakY) {
      peakY = py;
      peakX = px;
    }
  }

  return (
    <OceanSimBackdrop>
      <svg
        width="100%"
        height="100%"
        viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Tank Elevation Grid & Mean Sea Level Datum */}
        <line x1={xMin} y1={waterY} x2={xMax} y2={waterY} stroke="rgba(244,241,234,0.22)" strokeDasharray="8 6" strokeWidth={1.5} />

        {/* Reference +30M Ceiling Datum */}
        <line
          x1={xMin}
          y1={waterY - (vertical ? 300 : 335)}
          x2={xMax}
          y2={waterY - (vertical ? 300 : 335)}
          stroke="rgba(200, 30, 30, 0.36)"
          strokeDasharray="6 6"
          strokeWidth={1.5}
        />
        <text
          x={xMax - 8}
          y={waterY - (vertical ? 308 : 343)}
          fill={EDITORIAL.crimsonText}
          fontFamily={FONTS.mono}
          fontSize={13}
          fontWeight={700}
          textAnchor="end"
        >
          +30M ROGUE THRESHOLD (2.5× Hs)
        </text>

        {/* Ghost Linear Superposition Wave (fails to predict monster crest!) */}
        <path
          d={linPath}
          fill="none"
          stroke={EDITORIAL.mutedStone}
          strokeWidth={2}
          strokeDasharray="6 6"
          strokeOpacity={0.55}
        />

        {/* Nonlinear Ocean Volume Fill */}
        <path
          d={nlFillPath}
          fill={focus > 0.55 ? "rgba(14, 42, 77, 0.78)" : "rgba(14, 42, 77, 0.58)"}
        />

        {/* Animated Siphoning Energy FlowStreams (Neighboring Waves Draining into Central Spire!) */}
        {focus > 0.16 && (
          <g opacity={interpolate(focus, [0.16, 0.36], [0, 0.95], CLAMP)}>
            <FlowStream
              d={`M ${(midX - span * 0.28).toFixed(1)} ${(waterY + 35).toFixed(1)} Q ${(midX - span * 0.14).toFixed(1)} ${(waterY - 90).toFixed(1)} ${(peakX - 18).toFixed(1)} ${(peakY + 42).toFixed(1)}`}
              color={EDITORIAL.oxidizedBrass}
              width={5}
              speedPxPerFrame={5.2}
              dashArray="16 12"
            />
            <FlowStream
              d={`M ${(midX + span * 0.28).toFixed(1)} ${(waterY + 35).toFixed(1)} Q ${(midX + span * 0.14).toFixed(1)} ${(waterY - 90).toFixed(1)} ${(peakX + 18).toFixed(1)} ${(peakY + 42).toFixed(1)}`}
              color={EDITORIAL.oxidizedBrass}
              width={5}
              speedPxPerFrame={5.2}
              dashArray="16 12"
            />
          </g>
        )}

        {/* Razor-Crisp Nonlinear Ocean Surface Profile */}
        <path
          d={nlLinePath}
          fill="none"
          stroke={focus > 0.62 ? EDITORIAL.boneWhite : EDITORIAL.oxidizedBrass}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />

        {/* Crisp Backed Mean Sea Level Pill rendered ABOVE wave curve so strokes never cut through text */}
        <g>
          <rect
            x={xMin + 4}
            y={waterY - 25}
            width={162}
            height={22}
            rx={3}
            fill="rgba(9, 13, 20, 0.92)"
            stroke="rgba(244, 241, 234, 0.18)"
            strokeWidth={1}
          />
          <text x={xMin + 12} y={waterY - 10} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
            MEAN SEA LEVEL (0M)
          </text>
        </g>

        {/* Flanking "Holes in the Sea" Deep Trough Callouts */}
        {focus > 0.45 && (
          <g opacity={interpolate(focus, [0.45, 0.68], [0, 1], CLAMP)}>
            <ForceVectorOverlay
              x1={midX - span * 0.26}
              y1={waterY - 12}
              x2={midX - span * 0.26}
              y2={waterY + (vertical ? 92 : 102)}
              label=""
              color={EDITORIAL.oxidizedBrass}
              enterFrame={Math.round(durationInFrames * 0.44)}
            />
            <text
              x={midX - span * 0.26}
              y={waterY + (vertical ? 132 : 138)}
              fill={EDITORIAL.boneWhite}
              fontFamily={FONTS.mono}
              fontSize={vertical ? 14 : 15}
              fontWeight={700}
              textAnchor="middle"
            >
              HOLE IN SEA
            </text>
            <ForceVectorOverlay
              x1={midX + span * 0.26}
              y1={waterY - 12}
              x2={midX + span * 0.26}
              y2={waterY + (vertical ? 92 : 102)}
              label=""
              color={EDITORIAL.oxidizedBrass}
              enterFrame={Math.round(durationInFrames * 0.48)}
            />
            <text
              x={midX + span * 0.26}
              y={waterY + (vertical ? 132 : 138)}
              fill={EDITORIAL.boneWhite}
              fontFamily={FONTS.mono}
              fontSize={vertical ? 14 : 15}
              fontWeight={700}
              textAnchor="middle"
            >
              DRAINED TROUGH
            </text>
          </g>
        )}

        {/* Peak Rogue Spire Marker & Caliper */}
        <g opacity={interpolate(focus, [0.35, 0.62], [0, 1], CLAMP)}>
          <circle cx={peakX} cy={peakY} r={10} fill={EDITORIAL.signalCrimson} stroke={EDITORIAL.boneWhite} strokeWidth={2.5} />
          <line x1={peakX} y1={peakY + 12} x2={peakX} y2={waterY} stroke={EDITORIAL.signalCrimson} strokeWidth={2.2} strokeDasharray="5 5" />
          <text
            x={peakX}
            y={peakY - 20}
            fill={EDITORIAL.boneWhite}
            fontFamily={FONTS.condensed}
            fontSize={vertical ? 38 : 44}
            fontWeight={700}
            textAnchor="middle"
          >
            {crestMeters.toFixed(1)}M ROGUE WALL
          </text>
        </g>

        {/* Legend Strip at Top of Tank */}
        <text x={xMin} y={vertical ? 615 : 175} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2.2}>
          NONLINEAR SCHRÖDINGER // BENJAMIN-FEIR ENERGY FOCUSING
        </text>
      </svg>

      {/* Live Nonlinear Wave Telemetry Panel (strictly inside 9:16 safe rail [68..905]) */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 80,
          left: vertical ? 68 : undefined,
          top: vertical ? 372 : 165,
          width: vertical ? undefined : 540,
          backgroundColor: "rgba(9, 13, 20, 0.90)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderTop: `3px solid ${EDITORIAL.oxidizedBrass}`,
          padding: vertical ? "16px 20px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.8, color: EDITORIAL.oxidizedBrass, marginBottom: 10 }}>
          MODULATIONAL INSTABILITY // LIVE SOLVER
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "10px 18px" : "18px 24px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>PEAK WAVE HEIGHT</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 48 : 62, fontWeight: 700, color: focus > 0.65 ? EDITORIAL.crimsonText : EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {crestMeters.toFixed(1)} <span style={{ fontSize: 22, color: EDITORIAL.oxidizedBrass }}>M</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>FLANKING TROUGH</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 48 : 62, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {troughMeters.toFixed(1)} <span style={{ fontSize: 22, color: EDITORIAL.mutedStone }}>M</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>ENERGY FOCUS</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 44 : 56, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {energyRatio.toFixed(1)}<span style={{ fontSize: 24, color: EDITORIAL.oxidizedBrass }}>×</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>WALL STEEPNESS</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 44 : 56, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {steepness.toFixed(2)} <span style={{ fontSize: 20, color: EDITORIAL.mutedStone }}>H/λ</span>
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "PHASE 01", title: "UNIFORM SWELLS", detail: "Five ordinary 12m deep-water waves travel in a group" },
            { code: "PHASE 02", title: "MODULATION", detail: "Center crest slows slightly, destabilizing phase lock" },
            { code: "PHASE 03", title: "ENERGY VAMPIRE", detail: "Central wave drains momentum out of flanking neighbors" },
            { code: "PHASE 04", title: "30M ROGUE WALL", detail: "Flanking holes deepen as center spikes 2.5× higher" },
          ]}
        />
      )}
    </OceanSimBackdrop>
  );
};

/** Mode B: Opposing Agulhas Current (2.5 m/s) Hydrodynamic Caustic Wave Lens Simulator */
const AgulhasCausticSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const compress = interpolate(p, [0.15, 0.82], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const wavelengthM = Math.round(interpolate(compress, [0, 1], [240, 118], CLAMP));
  const amplifiedM = interpolate(compress, [0, 1], [12.5, 29.4], CLAMP);

  const leftX = vertical ? 80 : 120;
  const rightX = vertical ? 890 : 1220;
  const topY = vertical ? 640 : 210;
  const botY = vertical ? 1230 : 770;
  const midY = (topY + botY) / 2;
  const focalX = vertical ? 545 : 790;

  return (
    <OceanSimBackdrop>
      <svg
        width="100%"
        height="100%"
        viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
        style={{ position: "absolute", inset: 0 }}
      >
        {/* South African Continental Shelf & Agulhas Current Channel Band */}
        <rect
          x={leftX}
          y={topY}
          width={rightX - leftX}
          height={botY - topY}
          fill="rgba(14, 42, 77, 0.30)"
          stroke="rgba(244,241,234,0.16)"
          strokeWidth={1.5}
        />

        {/* Agulhas Fast Opposing Current Jet Core (2.5 m/s Flowing Right -> Left) */}
        <rect
          x={leftX}
          y={midY - 125}
          width={rightX - leftX}
          height={250}
          fill="rgba(200, 155, 84, 0.10)"
          stroke={EDITORIAL.oxidizedBrass}
          strokeOpacity={0.35}
          strokeDasharray="10 8"
        />

        {/* Fast Opposing Agulhas Current FlowStreams Moving Right -> Left */}
        {[-72, 0, 72].map((dy, idx) => (
          <FlowStream
            key={idx}
            d={`M ${rightX - 18} ${midY + dy} L ${leftX + 18} ${midY + dy}`}
            color={EDITORIAL.oxidizedBrass}
            width={4}
            speedPxPerFrame={5.5}
            dashArray="22 14"
            opacity={0.78}
          />
        ))}
        <text
          x={rightX - 24}
          y={midY - 140}
          fill={EDITORIAL.oxidizedBrass}
          fontFamily={FONTS.mono}
          fontSize={14}
          fontWeight={700}
          textAnchor="end"
        >
          ← AGULHAS CURRENT JET (2.5 M/S OPPOSING FLOW)
        </text>

        {/* Incoming Antarctic Swell Wave Rays Refracting Inward into Caustic Focal Zone (Left -> Right) */}
        {[-165, -95, -35, 35, 95, 165].map((dy, idx) => {
          const endY = midY + dy * (1 - compress * 0.78);
          return (
            <FlowStream
              key={idx}
              d={`M ${leftX + 16} ${midY + dy} Q ${(leftX + focalX) / 2} ${midY + dy * 0.88} ${focalX} ${endY.toFixed(1)}`}
              color={EDITORIAL.boneWhite}
              width={3.2}
              speedPxPerFrame={3.8}
              dashArray="14 14"
              opacity={0.84}
            />
          );
        })}

        {/* Compressing Wave Crests Stacking Tighter Inside the Opposing Jet */}
        {[0, 1, 2, 3, 4, 5].map((k) => {
          const progress = ((k / 6) + (frame * 0.0045)) % 1;
          // Crests bunch tightly as they approach the focal caustic
          const squeezed = Math.pow(progress, 0.72);
          const cxPos = leftX + 40 + squeezed * (focalX - leftX - 20);
          const halfH = interpolate(squeezed, [0, 1], [175, 68], CLAMP);
          return (
            <path
              key={k}
              d={`M ${cxPos.toFixed(1)} ${(midY - halfH).toFixed(1)} Q ${(cxPos + 28 * (1 - squeezed)).toFixed(1)} ${midY} ${cxPos.toFixed(1)} ${(midY + halfH).toFixed(1)}`}
              fill="none"
              stroke={squeezed > 0.72 ? EDITORIAL.signalCrimson : EDITORIAL.boneWhite}
              strokeWidth={2.5 + squeezed * 3}
              strokeOpacity={0.45 + squeezed * 0.5}
            />
          );
        })}

        {/* Glowing Caustic Focal Zone ("Wild Coast" Ship Graveyard Peak) */}
        <ellipse
          cx={focalX}
          cy={midY}
          rx={56 + compress * 32}
          ry={78 - compress * 14}
          fill="rgba(200, 30, 30, 0.28)"
          stroke={EDITORIAL.signalCrimson}
          strokeWidth={3}
          strokeDasharray="10 6"
        />
        <circle cx={focalX} cy={midY} r={12 + compress * 8} fill={EDITORIAL.signalCrimson} />
        <text
          x={focalX}
          y={midY - 98}
          fill={EDITORIAL.crimsonText}
          fontFamily={FONTS.mono}
          fontSize={15}
          fontWeight={700}
          textAnchor="middle"
        >
          CAUSTIC FOCAL BEAM
        </text>
        <text
          x={focalX}
          y={midY + 114}
          fill={EDITORIAL.boneWhite}
          fontFamily={FONTS.condensed}
          fontSize={36}
          fontWeight={700}
          textAnchor="middle"
        >
          {amplifiedM.toFixed(1)}M STEEP WALL
        </text>

        <text x={leftX + 18} y={topY - 18} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2}>
          SOUTH AFRICA WILD COAST // WAVE-CURRENT REFRACTION LENS
        </text>
      </svg>

      {/* Live Refraction HUD */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 80,
          left: vertical ? 68 : undefined,
          top: vertical ? 372 : 195,
          width: vertical ? undefined : 540,
          backgroundColor: "rgba(9, 13, 20, 0.90)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderLeft: `4px solid ${EDITORIAL.signalCrimson}`,
          padding: vertical ? "16px 20px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.8, color: EDITORIAL.crimsonText, marginBottom: 10 }}>
          AGULHAS CAUSTIC LENS // HYDRODYNAMICS
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "10px 18px" : "18px 24px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>OPPOSING CURRENT</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 46 : 60, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95 }}>
              2.5 <span style={{ fontSize: 22 }}>M/S</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>WAVELENGTH λ</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 46 : 60, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {wavelengthM} <span style={{ fontSize: 22, color: EDITORIAL.mutedStone }}>M</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>AMPLIFIED CREST</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 46 : 60, fontWeight: 700, color: EDITORIAL.crimsonText, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {amplifiedM.toFixed(1)} <span style={{ fontSize: 22 }}>M</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>LENS EFFECT</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 46 : 60, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              2.4<span style={{ fontSize: 24, color: EDITORIAL.oxidizedBrass }}>×</span>
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.signalCrimson}
          steps={[
            { code: "LENS 01", title: "SOUTHERN SWELLS", detail: "Long Antarctic storm waves race northeast at 18 m/s" },
            { code: "LENS 02", title: "HEAD-ON JET", detail: "Fast 2.5 m/s Agulhas Current collides directly against swells" },
            { code: "LENS 03", title: "RAY REFRACTION", detail: "Current shear bends wave energy inward like an optical lens" },
            { code: "LENS 04", title: "CAUSTIC SPIKE", detail: "Wavelength halves while crests double into vertical walls" },
          ]}
        />
      )}
    </OceanSimBackdrop>
  );
};
