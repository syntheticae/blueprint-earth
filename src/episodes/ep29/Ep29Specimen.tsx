import React from "react";
import {
  DimensionLine,
  DrawOnPath,
  SpecimenStage,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
} from "../../components/v10";

export const EP29_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "patch_array", label: "RF PATCH LAYER", metric: "1,280 · λ/2 = 12.5 mm" },
  { id: "phase_asics", label: "6-BIT BEAMFORMERS", metric: "640 ASICs · 5.625°" },
  { id: "cosine_cone", label: "COSINE SCAN CONE", metric: "cos(60°) = 0.50 · -3 dB" },
  { id: "orbital_lock", label: "<1 ms ORBITAL LOCK", metric: "±270 kHz · 550 km" },
];

/**
 * Recurring 50 cm x 3 cm Solid-State Phased-Array Flat Dish Specimen Spine (1240x540 canonical viewBox).
 * Mounted across 4 chapters (Ch02, Ch03, Ch04, Ch06) with strictly increasing activeStageIndex [0,1,2,3].
 * Follows v12.4 N-1 Laws: ZERO diagonal/short ForceVector labels, ZERO DimensionLine/SvgHaloText
 * vertical overlap (<= 24px), every callout parked cleanly in open negative space.
 */
export const renderEp29SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const flowP = Math.min(1, progress * 1.35);
  const beamAngleDeg = -30 + Math.sin(progress * Math.PI * 1.5) * 18;
  const beamRad = (beamAngleDeg * Math.PI) / 180;
  const bx = 620 + Math.sin(beamRad) * 170;
  const by = 224 - Math.cos(beamRad) * 140;

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Upper Orbital Datum Line */}
      <line x1={76} y1={56} x2={1164} y2={56} stroke="rgba(125,211,252,0.42)" strokeWidth={1.5} strokeDasharray="10 6" />
      <SvgHaloText x={620} y={40} text="550 km LEO ORBIT · 27,000 km/h (7.5 km/s) · 12 GHz Ku-band DOWNLINK" fontSize={13} fill="#BAE6FD" />

      {/* Electronic Scan Cone (40°-53° off boresight) */}
      <path
        d="M 620 226 L 448 82 A 220 220 0 0 1 792 82 Z"
        fill={stageIndex === 2 ? "rgba(217,155,38,0.20)" : "rgba(56,189,248,0.12)"}
        stroke={stageIndex === 2 ? V10_COLORS.brass : "rgba(125,211,252,0.52)"}
        strokeWidth={stageIndex === 2 ? 2.6 : 1.6}
        strokeDasharray="8 5"
      />

      {/* Steered Electronic Beam Ray + Satellite Dot */}
      <line
        x1={620}
        y1={226}
        x2={bx}
        y2={by}
        stroke={stageIndex === 3 ? "#38BDF8" : V10_COLORS.brass}
        strokeWidth={3.5}
      />
      <circle cx={bx} cy={by} r={9} fill={stageIndex === 3 ? "#38BDF8" : V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2} />
      <rect x={bx - 22} y={by - 4} width={14} height={8} rx={2} fill="#7DD3FC" opacity={0.9} />
      <rect x={bx + 8} y={by - 4} width={14} height={8} rx={2} fill="#7DD3FC" opacity={0.9} />

      {/* Flat Dish Cross-Section Sandwich (Centered x=230..1010, y=224..340) */}
      {/* Layer 1: Polycarbonate Weatherproof Radome */}
      <rect
        x={230}
        y={224}
        width={780}
        height={20}
        rx={5}
        fill="rgba(241,245,249,0.88)"
        stroke="#FFFFFF"
        strokeWidth={1.8}
      />
      <SvgHaloText x={1088} y={239} text="RADOME" fontSize={11} fill="#F8FAFD" />

      {/* Layer 2: 1,280 Hexagonal Copper Patch Antenna Array (Stage 0) */}
      <rect
        x={244}
        y={248}
        width={752}
        height={24}
        rx={3}
        fill={stageIndex === 0 ? "rgba(217,155,38,0.34)" : "rgba(15,38,76,0.82)"}
        stroke={stageIndex === 0 ? V10_COLORS.brass : "rgba(245,200,75,0.58)"}
        strokeWidth={stageIndex === 0 ? 3 : 1.6}
      />
      {[276, 326, 376, 426, 476, 526, 576, 626, 676, 726, 776, 826, 876, 926, 964].map((px, i) => (
        <rect
          key={i}
          x={px - 15}
          y={253}
          width={30}
          height={14}
          rx={2}
          fill={stageIndex === 0 ? "#F5C84B" : "#D99B26"}
          opacity={stageIndex === 0 ? 0.96 : 0.72}
        />
      ))}
      <SvgHaloText x={1108} y={264} text="1,280 PATCHES" fontSize={11} fill="#F5C84B" />

      {/* Layer 3: Multilayer Dielectric PCB + 640 Silicon CMOS Beamforming ASICs (Stage 1) */}
      <rect
        x={244}
        y={276}
        width={752}
        height={32}
        rx={3}
        fill={stageIndex === 1 ? "rgba(56,189,248,0.32)" : "rgba(10,31,58,0.86)"}
        stroke={stageIndex === 1 ? "#38BDF8" : "rgba(125,211,252,0.56)"}
        strokeWidth={stageIndex === 1 ? 3 : 1.6}
      />
      {[296, 376, 456, 536, 616, 696, 776, 856, 936].map((cx, i) => (
        <g key={i}>
          <rect x={cx - 18} y={283} width={36} height={18} rx={3} fill="#0F172A" stroke={stageIndex === 1 ? "#38BDF8" : "#94A3B8"} strokeWidth={1.6} />
          <line x1={cx - 8} y1={272} x2={cx - 8} y2={283} stroke="#F5C84B" strokeWidth={2} />
          <line x1={cx + 8} y1={272} x2={cx + 8} y2={283} stroke="#F5C84B" strokeWidth={2} />
        </g>
      ))}
      <SvgHaloText x={1108} y={297} text="640 RF ASICs" fontSize={11} fill="#7DD3FC" />

      {/* Layer 4: Thermal Gap Pads + Cast Aluminum Heatsink Backplate */}
      <rect
        x={236}
        y={312}
        width={768}
        height={24}
        rx={4}
        fill="rgba(148,163,184,0.36)"
        stroke="rgba(226,232,240,0.82)"
        strokeWidth={2}
      />
      <SvgHaloText x={1108} y={328} text="Al HEATSINK" fontSize={11} fill="#E2E8F0" />

      {/* Fixed Mechanical Tilt Pedestal */}
      <path d="M 594 336 L 646 336 L 634 360 L 606 360 Z" fill="#64748B" stroke="#E2E8F0" strokeWidth={1.6} />

      {/* Horizontal Spine Axis Draw-On */}
      <DrawOnPath
        d="M 230 274 L 1010 274"
        startFrame={4}
        durFrames={26}
        weight="hairline"
        color={V10_COLORS.brass}
      />

      {/* Aperture Width Dimension Caliper (Strictly Clear of All Halo Text!) */}
      <DimensionLine x1={230} y1={378} x2={1010} y2={378} label="50 cm FLAT APERTURE · 3 cm THICK · ZERO MOTORS" side="below" offset={16} startFrame={6} />

      {/* Stage-Specific Clean SvgLabelPills Parked Strictly in Open Lower Negative Space */}
      {stageIndex === 0 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <SvgLabelPill x={240} y={462} text="12 GHz Ku-band" subtext="λ = 25 mm WAVE LENGTH" tone="cyan" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={620} y={462} text="λ/2 = 12.5 mm PITCH" subtext="STOPS PHANTOM GRATING LOBES" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1000} y={462} text="20.8 ps PER STEP" subtext="30° TILT · >1,000× GAIN" tone="navy" fontSize={15} subFontSize={12} />
        </g>
      )}
      {stageIndex === 1 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <SvgLabelPill x={240} y={462} text="640 SILICON ASICs" subtext="2 PATCHES PER BEAMFORMER" tone="cyan" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={620} y={462} text="6-BIT = 64 STEPS" subtext="5.625° PHASE RESOLUTION" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1000} y={462} text="$1M -> $350 LEAP" subtext=">2,500× CMOS COST DROP" tone="navy" fontSize={15} subFontSize={12} />
        </g>
      )}
      {stageIndex === 2 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <SvgLabelPill x={240} y={462} text="cos(60°) = 0.50" subtext="50 cm SHRINKS TO 25 cm" tone="crimson" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={620} y={462} text="40°–53° SCAN CONE" subtext="20° FIXED MOUNT TILT" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1000} y={462} text="50 mm/h RAIN: -10 dB" subtext="75 W HEAT MELTS 40 mm/h SNOW" tone="cyan" fontSize={15} subFontSize={12} />
        </g>
      )}
      {stageIndex === 3 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <SvgLabelPill x={240} y={462} text="±270 kHz DOPPLER" subtext="540 kHz SWEEP EVERY 4 MIN" tone="cyan" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={620} y={462} text="<1 ms BEAM SNAP" subtext="80° SKY JUMP · 0 DROPPED FRAMES" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1000} y={462} text="25 m² ORBITAL ARRAYS" subtext="DIRECT-TO-PHONE SPACE BEAMS" tone="navy" fontSize={15} subFontSize={12} />
        </g>
      )}
    </svg>
  );
};
