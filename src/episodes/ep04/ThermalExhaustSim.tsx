import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { FlowStream, ForceVectorOverlay, StepMechanismStage } from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/**
 * EP04 Custom Physics Simulator #2:
 * Dorsal Carbon-Ceramic Exhaust Trough Mixing & Infrared Plume Suppression Simulator.
 */
export const ThermalExhaustSim: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);
  const exitTemp = Math.round(interpolate(p, [0.15, 0.78], [910, 290], { ...CLAMP, easing: Easing.out(Easing.cubic) }));

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: [
              "linear-gradient(rgba(244,241,234,0.04) 1px, transparent 1px)",
              "linear-gradient(90deg, rgba(244,241,234,0.04) 1px, transparent 1px)",
            ].join(", "),
            backgroundSize: "64px 64px",
          }}
        />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <rect x={68} y={440} width={830} height={760} fill="rgba(14,42,77,0.34)" stroke="rgba(244,241,234,0.2)" strokeWidth={1.5} />
          <text x={94} y={484} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={18} fontWeight={700} letterSpacing={2.5}>
            DORSAL IR EXHAUST SUPPRESSION SIM
          </text>

          {/* Wing Composite Deck Shielding Ground IR Sensors Below */}
          <polygon points="120,880 860,825 845,910 140,945" fill="#182235" stroke={EDITORIAL.boneWhite} strokeWidth={2.5} />
          {/* Carbon-Ceramic Heat Tile Trough */}
          <rect x={360} y={810} width={360} height={24} fill={EDITORIAL.oxidizedBrass} fillOpacity={0.45} stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />

          {/* Hot 900°C Core Flow Mixing with Cold Bypass Air */}
          <FlowStream d="M 145 775 L 430 785 L 795 765" color={EDITORIAL.crimsonText} width={7} speedPxPerFrame={5.5} />
          <FlowStream d="M 145 715 C 330 715, 420 755, 795 748" color="#64829E" width={5} speedPxPerFrame={6.0} dashArray="18 14" />
          <FlowStream d="M 520 778 L 835 760" color={EDITORIAL.oxidizedBrass} width={5.5} speedPxPerFrame={5.2} opacity={0.85} />

          {/* Ground IRST Sensor Blocked by Composite Wing */}
          <circle cx={480} cy={1125} r={16} fill={EDITORIAL.crimsonText} />
          <line x1={480} y1={1108} x2={480} y2={935} stroke={EDITORIAL.crimsonText} strokeWidth={3} strokeDasharray="8 8" />
          <text x={480} y={1168} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} textAnchor="middle">
            GROUND IR SENSOR // BLOCKED BY WING DECK
          </text>

          <ForceVectorOverlay x1={260} y1={670} x2={480} y2={735} label="COLD BYPASS MIXING" color="#64829E" enterFrame={14} labelDx={115} labelDy={-24} />

          {/* Live Plume Cooling Readout */}
          <rect x={94} y={520} width={778} height={92} fill="rgba(9,13,20,0.9)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={1.5} />
          <text x={118} y={554} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={14} letterSpacing={2}>
            TRAILING-EDGE EXHAUST TEMPERATURE
          </text>
          <text x={118} y={596} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={42} fontWeight={700}>
            910°C CORE → {exitTemp}°C MIXED SLOT
          </text>
        </svg>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            "linear-gradient(rgba(244,241,234,0.04) 1px, transparent 1px)",
            "linear-gradient(90deg, rgba(244,241,234,0.04) 1px, transparent 1px)",
          ].join(", "),
          backgroundSize: "72px 72px",
        }}
      />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <rect x={72} y={110} width={1776} height={688} fill="rgba(14,42,77,0.34)" stroke="rgba(244,241,234,0.18)" strokeWidth={1.5} />
        <text x={106} y={154} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} letterSpacing={3}>
          MECHANISM SIM 03 // OVER-WING CERAMIC TROUGH & INFRARED PLUME SUPPRESSION
        </text>

        {/* Buried Turbofan Rear Exhaust Housing */}
        <rect x={210} y={345} width={285} height={150} rx={8} fill="#1E293B" stroke={EDITORIAL.boneWhite} strokeWidth={2.5} />
        <text x={352} y={415} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} textAnchor="middle">
          TURBOFAN CORE
        </text>
        <text x={352} y={442} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={15} fontWeight={700} textAnchor="middle">
          910°C EXHAUST
        </text>

        {/* Wide Composite Rear Wing Deck Blocking Ground Line-of-Sight */}
        <polygon points="480,505 1620,465 1580,565 440,580" fill="#111827" stroke={EDITORIAL.boneWhite} strokeWidth={3} />
        {/* Carbon-Ceramic Heat Shield Tiles */}
        <rect x={540} y={462} width={760} height={26} fill={EDITORIAL.oxidizedBrass} fillOpacity={0.48} stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
        <text x={920} y={536} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} textAnchor="middle" letterSpacing={2}>
          COMPOSITE WING BELLY // PHYSICAL THERMAL SHIELD
        </text>

        {/* Hot Core Exhaust Flattened Over Trough + Cold Bypass Air Mixing */}
        <FlowStream d="M 495 415 L 920 432 L 1710 402" color={EDITORIAL.crimsonText} width={8} speedPxPerFrame={6.0} opacity={0.92} />
        <FlowStream d="M 495 315 C 740 315, 860 398, 1710 382" color="#64829E" width={5.5} speedPxPerFrame={6.4} dashArray="22 14" />
        <FlowStream d="M 960 426 L 1765 398" color={EDITORIAL.oxidizedBrass} width={6} speedPxPerFrame={5.8} opacity={0.9} />

        <ForceVectorOverlay x1={635} y1={262} x2={835} y2={358} label="COLD BYPASS AIR MIXING" color="#64829E" enterFrame={14} labelDx={128} labelDy={-22} />
        <ForceVectorOverlay x1={1220} y1={355} x2={1560} y2={355} label="WIDE RIBBON COOLING (-68% IR)" color={EDITORIAL.oxidizedBrass} enterFrame={34} />

        {/* Ground-Based Infrared Search & Track (IRST) Blocked Below */}
        <g transform="translate(1060, 725)">
          <circle cx={0} cy={0} r={16} fill={EDITORIAL.crimsonText} />
          <line x1={0} y1={-18} x2={0} y2={-155} stroke={EDITORIAL.crimsonText} strokeWidth={3} strokeDasharray="8 8" />
          <line x1={-16} y1={-155} x2={16} y2={-155} stroke={EDITORIAL.crimsonText} strokeWidth={4} />
          <text x={28} y={5} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={16} fontWeight={700}>
            GROUND IRST SENSOR — ZERO DIRECT HOT-NOZZLE VIEW
          </text>
        </g>

        {/* Live Telemetry HUD (widened to 560px so DIFFUSED never touches right border) */}
        <rect x={1252} y={145} width={560} height={116} fill="rgba(9,13,20,0.92)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={1.5} />
        <text x={1278} y={178} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2}>
          INFRARED SIGNATURE SUPPRESSION
        </text>
        <text x={1278} y={230} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={40} fontWeight={700}>
          910°C → {exitTemp}°C DIFFUSED
        </text>
      </svg>

      <StepMechanismStage
        steps={[
          { code: "STAGE 01", title: "FLAT SLOT NOZZLE", detail: "Spreads round jet plume into wide thin ribbon" },
          { code: "STAGE 02", title: "BYPASS MIXING", detail: "Blends cold ambient air to slash peak heat" },
          { code: "STAGE 03", title: "CERAMIC TROUGH", detail: "Insulates hot exhaust along dorsal deck" },
          { code: "STAGE 04", title: "WING MASKING", detail: "Airframe blocks ground IRST line-of-sight" },
        ]}
      />
    </AbsoluteFill>
  );
};

/**
 * EP04 Custom Physics Simulator #3:
 * Quarter-Wavelength Carbonyl-Iron Dielectric RAM Stack & Destructive Phase Cancellation.
 */
export const RamAbsorptionSim: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);
  const phase = frame * 0.18;

  // Build two out-of-phase sine waveforms demonstrating destructive cancellation
  const makeWave = (offsetPhase: number, amp: number, yBase: number) => {
    const pts: string[] = [];
    for (let x = 220; x <= 840; x += 14) {
      const y = yBase + Math.sin((x - 220) * 0.032 - phase + offsetPhase) * amp;
      pts.push(`${x},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            "linear-gradient(rgba(244,241,234,0.04) 1px, transparent 1px)",
            "linear-gradient(90deg, rgba(244,241,234,0.04) 1px, transparent 1px)",
          ].join(", "),
          backgroundSize: "72px 72px",
        }}
      />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <rect x={72} y={110} width={1776} height={688} fill="rgba(14,42,77,0.34)" stroke="rgba(244,241,234,0.18)" strokeWidth={1.5} />
        <text x={106} y={154} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} letterSpacing={3}>
          MECHANISM SIM 04 // QUARTER-WAVELENGTH RAM & CARBONYL-IRON HYSTERESIS
        </text>

        {/* Left: Destructive Phase Cancellation Waves */}
        <polyline points={makeWave(0, 46, 355)} fill="none" stroke={EDITORIAL.oxidizedBrass} strokeWidth={4} />
        <text x={225} y={288} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={15} fontWeight={700}>
          WAVE A // FRONT-SURFACE REFLECTION (0°)
        </text>

        <polyline points={makeWave(Math.PI, 46, 515)} fill="none" stroke={EDITORIAL.crimsonText} strokeWidth={4} strokeDasharray="10 6" />
        <text x={225} y={448} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={15} fontWeight={700}>
          WAVE B // BACK-PLATE REFLECTION (180° OUT OF PHASE)
        </text>

        {/* Cancelled Flatline Sum */}
        <line x1={220} y1={650} x2={840} y2={650} stroke={EDITORIAL.boneWhite} strokeWidth={4} />
        <text x={225} y={626} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={16} fontWeight={700}>
          NET RETURN = WAVE A + WAVE B → DESTRUCTIVE CANCELLATION
        </text>

        {/* Right: Multi-Layer RAM Composite Cross-Section Stack */}
        {/* Layer 1: Resistive Outer Skin */}
        <rect x={960} y={240} width={110} height={470} fill="#263248" stroke={EDITORIAL.boneWhite} strokeWidth={2} />
        <text x={1015} y={218} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} textAnchor="middle">
          OUTER SKIN
        </text>

        {/* Layer 2: Dielectric Matrix with Oscillating Carbonyl-Iron Microspheres */}
        <rect x={1070} y={240} width={360} height={470} fill="rgba(14,42,77,0.75)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
        <text x={1250} y={218} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} textAnchor="middle">
          λ/4 DIELECTRIC + IRON MICROSPHERES
        </text>
        {Array.from({ length: 24 }, (_, idx) => {
          const col = idx % 4;
          const row = Math.floor(idx / 4);
          const jitterX = Math.sin(frame * 0.55 + idx * 1.3) * 5;
          const jitterY = Math.cos(frame * 0.48 + idx * 0.9) * 4;
          return (
            <g key={idx} transform={`translate(${1125 + col * 82 + jitterX}, ${280 + row * 62 + jitterY})`}>
              <circle cx={0} cy={0} r={15} fill="rgba(200,155,84,0.22)" />
              <circle cx={0} cy={0} r={7.5} fill={EDITORIAL.oxidizedBrass} stroke={EDITORIAL.boneWhite} strokeWidth={1.5} />
            </g>
          );
        })}

        {/* Layer 3: Carbon-Epoxy Honeycomb & Conductive Ground Plane */}
        <rect x={1430} y={240} width={140} height={470} fill="#1E293B" stroke="rgba(244,241,234,0.45)" strokeWidth={2} />
        <text x={1500} y={218} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} textAnchor="middle">
          HONEYCOMB
        </text>
        <rect x={1570} y={240} width={44} height={470} fill={EDITORIAL.boneWhite} fillOpacity={0.85} />
        <text x={1652} y={475} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
          GROUND PLANE
        </text>

        {/* Heat Dissipation Readout placed cleanly BELOW the y=710 dielectric box border (zero border/shaft collisions!) */}
        <ForceVectorOverlay
          x1={1055}
          y1={756}
          x2={1125}
          y2={756}
          label={`MAGNETIC HYSTERESIS → +${(0.001 + p * 0.002).toFixed(3)}°C HEAT`}
          color={EDITORIAL.oxidizedBrass}
          enterFrame={18}
          labelDx={52}
          labelDy={19}
          textAnchor="start"
        />
      </svg>

      <StepMechanismStage
        steps={[
          { code: "LAYER 01", title: "IMPEDANCE MATCH", detail: "Wave enters skin without bouncing off" },
          { code: "LAYER 02", title: "IRON HYSTERESIS", detail: "Carbonyl-iron spheres vibrate energy into heat" },
          { code: "LAYER 03", title: "λ/4 PHASE SHIFT", detail: "Back-plate echo returns 180° inverted" },
          { code: "RESULT", title: "ZERO BACKSCATTER", detail: "Surface & inner waves cancel each other out" },
        ]}
      />
    </AbsoluteFill>
  );
};
