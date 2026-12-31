import React from "react";
import {
  DimensionLine,
  DrawOnPath,
  ForceVector,
  SpecimenStage,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
} from "../../components/v10";

export const EP24_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "sealed_vault", label: "5 nm GLASS VAULT", metric: "20 ATOMS · 3.1 eV WALL" },
  { id: "fn_tunnel", label: "20 V TUNNEL GATE", metric: "40 MV/cm · WAVE SLIP" },
  { id: "vertical_tower", label: "232-LAYER PILLAR", metric: "80:1 ETCH · 3D NAND" },
  { id: "controller_rescue", label: "FLASH CONTROLLER", metric: "WEAR LEVEL + LDPC ECC" },
];

/**
 * Recurring 3D NAND Charge-Trap Cell & Vertical Stack Specimen Spine (1240x540 canonical viewBox).
 * Mounted across 4 chapters (Ch01, Ch02, Ch04, Ch06) with strictly increasing activeStageIndex [0,1,2,3].
 * Follows Ep23 N-1 Law: ZERO diagonal/short ForceVector labels — every label uses SvgLabelPill parked
 * >= 28px clear of shafts and geometry in open negative space.
 */
export const renderEp24SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const cx = 620;
  const pillarL = 470;
  const pillarR = 770;
  const pillarW = pillarR - pillarL;
  const layers = 8;

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Copper Bit-Line Bus Header */}
      <rect
        x={410}
        y={32}
        width={420}
        height={38}
        rx={4}
        fill={stageIndex === 3 ? "rgba(245,200,75,0.34)" : "rgba(217,155,38,0.22)"}
        stroke={V10_COLORS.brass}
        strokeWidth={2.4}
      />
      <SvgHaloText x={cx} y={56} text="COPPER BIT-LINE INTERCONNECT BUS" fontSize={14} fill="#FFFFFF" />

      {/* Outer Alternating Tungsten Word-Line Control Gates (Left & Right Banks) */}
      {Array.from({ length: layers }, (_, idx) => {
        const ly = 92 + idx * 44;
        const activeLayer = (stageIndex === 1 && idx === 3) || stageIndex === 2;
        return (
          <g key={idx}>
            {/* Left word-line metal wing */}
            <rect
              x={386}
              y={ly}
              width={84}
              height={26}
              rx={2}
              fill={activeLayer ? "rgba(245,200,75,0.44)" : "rgba(248,250,253,0.16)"}
              stroke={activeLayer ? V10_COLORS.brass : "rgba(248,250,253,0.68)"}
              strokeWidth={activeLayer ? 2.4 : 1.5}
            />
            {/* Right word-line metal wing */}
            <rect
              x={pillarR}
              y={ly}
              width={84}
              height={26}
              rx={2}
              fill={activeLayer ? "rgba(245,200,75,0.44)" : "rgba(248,250,253,0.16)"}
              stroke={activeLayer ? V10_COLORS.brass : "rgba(248,250,253,0.68)"}
              strokeWidth={activeLayer ? 2.4 : 1.5}
            />
          </g>
        );
      })}

      {/* Blocking Oxide Sleeve (Outer Ring) */}
      <rect
        x={pillarL}
        y={82}
        width={pillarW}
        height={372}
        rx={4}
        fill="rgba(10,31,58,0.62)"
        stroke="rgba(248,250,253,0.58)"
        strokeWidth={2}
      />

      {/* Silicon Nitride Charge-Trap Sleeves (Left & Right Vertical Vaults) */}
      <rect
        x={pillarL + 28}
        y={88}
        width={42}
        height={360}
        fill={stageIndex >= 1 ? "rgba(56,189,248,0.30)" : "rgba(56,189,248,0.18)"}
        stroke="#7DD3FC"
        strokeWidth={2}
      />
      <rect
        x={pillarR - 70}
        y={88}
        width={42}
        height={360}
        fill={stageIndex >= 1 ? "rgba(56,189,248,0.30)" : "rgba(56,189,248,0.18)"}
        stroke="#7DD3FC"
        strokeWidth={2}
      />

      {/* 5 nm Silicon Dioxide Tunnel Barrier Walls */}
      <rect
        x={pillarL + 70}
        y={88}
        width={18}
        height={360}
        fill={stageIndex === 0 || stageIndex === 1 ? "rgba(245,200,75,0.42)" : "rgba(248,250,253,0.28)"}
        stroke={V10_COLORS.brass}
        strokeWidth={2}
      />
      <rect
        x={pillarR - 88}
        y={88}
        width={18}
        height={360}
        fill={stageIndex === 0 || stageIndex === 1 ? "rgba(245,200,75,0.42)" : "rgba(248,250,253,0.28)"}
        stroke={V10_COLORS.brass}
        strokeWidth={2}
      />

      {/* Central Vertical Polysilicon Channel Core */}
      <rect
        x={pillarL + 88}
        y={88}
        width={pillarW - 176}
        height={360}
        fill="rgba(20,86,166,0.68)"
        stroke="#FFFFFF"
        strokeWidth={2.2}
      />
      <SvgHaloText x={cx} y={268} text="SILICON CHANNEL" fontSize={14} fill="#FFFFFF" />

      {/* Trapped Electron Clusters Inside Charge-Trap Nitride Sleeves */}
      {Array.from({ length: 6 }, (_, idx) => {
        const ey = 114 + idx * 54;
        const shift = stageIndex === 1 ? Math.round((1 - Math.min(1, progress * 1.4)) * 36) : 0;
        return (
          <g key={idx}>
            <circle cx={pillarL + 49 + shift} cy={ey} r={5.5} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={1.2} />
            <circle cx={pillarR - 49 - shift} cy={ey} r={5.5} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={1.2} />
          </g>
        );
      })}

      {/* Common Silicon Substrate Source Base */}
      <rect
        x={340}
        y={454}
        width={560}
        height={52}
        rx={4}
        fill="rgba(15,62,126,0.82)"
        stroke={stageIndex === 3 ? V10_COLORS.brass : "rgba(248,250,253,0.62)"}
        strokeWidth={2.2}
      />
      <SvgHaloText x={cx} y={485} text="CRYSTALLINE SILICON SUBSTRATE · COMMON ERASE WELL" fontSize={14} fill="#FFFFFF" />

      {/* Vertical Channel Signal Path */}
      <DrawOnPath
        d={`M ${cx} 70 L ${cx} 454`}
        startFrame={4}
        durFrames={24}
        weight="standard"
        color={stageIndex === 2 ? "#38BDF8" : V10_COLORS.brass}
      />

      {/* Stage-Specific Annotations cleanly parked in Left (x=54..332) and Right (x=908..1190) open channels */}
      {stageIndex === 0 && (
        <g opacity={Math.min(1, progress * 1.8)}>
          <SvgLabelPill
            x={194}
            y={162}
            text="5 nm SiO2 GLASS WALL"
            subtext="~20 SILICON ATOMS THICK"
            tone="brass"
            fontSize={15}
            subFontSize={12}
          />
          <SvgLabelPill
            x={194}
            y={292}
            text="0 V POWER OFF"
            subtext="FLAT 3.1 eV INSULATOR WALL"
            tone="navy"
            fontSize={15}
            subFontSize={12}
          />
          <SvgLabelPill
            x={1046}
            y={162}
            text="NITRIDE CHARGE VAULT"
            subtext="TRAPS RAW ELECTRONS"
            tone="cyan"
            fontSize={15}
            subFontSize={12}
          />
          <SvgLabelPill
            x={1046}
            y={292}
            text="10-YEAR RETENTION"
            subtext="ZERO BATTERY · ZERO MAGNETS"
            tone="brass"
            fontSize={15}
            subFontSize={12}
          />
        </g>
      )}

      {stageIndex === 1 && (
        <g opacity={Math.min(1, progress * 1.8)}>
          <ForceVector x1={322} y1={237} x2={382} y2={237} label="" startFrame={6} />
          <SvgLabelPill
            x={186}
            y={168}
            text="20 V GATE PULSE"
            subtext="40 MV/cm ELECTRIC FIELD"
            tone="crimson"
            fontSize={15}
            subFontSize={12}
          />
          <SvgLabelPill
            x={186}
            y={308}
            text="BARRIER TILTS THIN"
            subtext="WEDGE OPENS WAVE TUNNEL"
            tone="brass"
            fontSize={15}
            subFontSize={12}
          />
          <SvgLabelPill
            x={1046}
            y={202}
            text="FOWLER-NORDHEIM SLIP"
            subtext="ELECTRONS CROSS WITHOUT MELT"
            tone="cyan"
            fontSize={15}
            subFontSize={12}
          />
          <SvgLabelPill
            x={1046}
            y={324}
            text="SNAP BACK TO 0 V"
            subtext="GLASS RESEALS INSTANTLY"
            tone="navy"
            fontSize={15}
            subFontSize={12}
          />
        </g>
      )}

      {stageIndex === 2 && (
        <g opacity={Math.min(1, progress * 1.8)}>
          <DimensionLine x1={356} y1={92} x2={356} y2={426} label="232 LAYERS" side="left" offset={14} startFrame={6} />
          <SvgLabelPill
            x={180}
            y={192}
            text="80:1 ASPECT RATIO"
            subtext="100 nm WIDE × 8,000 nm DEEP"
            tone="cyan"
            fontSize={15}
            subFontSize={12}
          />
          <SvgLabelPill
            x={180}
            y={326}
            text="35 nm RELAXED CELL"
            subtext="ENDS 15 nm FLAT CROSSTALK"
            tone="brass"
            fontSize={15}
            subFontSize={12}
          />
          <SvgLabelPill
            x={1046}
            y={192}
            text="TUNGSTEN WORD LINES"
            subtext="STACKED VERTICAL SKYSCRAPER"
            tone="brass"
            fontSize={15}
            subFontSize={12}
          />
          <SvgLabelPill
            x={1046}
            y={326}
            text="3-BIT TLC · 8 LEVELS"
            subtext="~160 ELECTRONS PER CELL"
            tone="navy"
            fontSize={15}
            subFontSize={12}
          />
        </g>
      )}

      {stageIndex === 3 && (
        <g opacity={Math.min(1, progress * 1.8)}>
          <SvgLabelPill
            x={186}
            y={178}
            text="1,000–3,000 CYCLES"
            subtext="OXIDE BONDS SCAR OVER TIME"
            tone="crimson"
            fontSize={15}
            subFontSize={12}
          />
          <SvgLabelPill
            x={186}
            y={316}
            text="16 KB WRITE / 8 MB ERASE"
            subtext="512 PAGES PER ERASE BLOCK"
            tone="navy"
            fontSize={14}
            subFontSize={12}
          />
          <SvgLabelPill
            x={1046}
            y={178}
            text="WEAR LEVELING MAP"
            subtext="ROTATES HOT & COLD BLOCKS"
            tone="brass"
            fontSize={15}
            subFontSize={12}
          />
          <SvgLabelPill
            x={1046}
            y={316}
            text="LDPC SOFT-DECISION ECC"
            subtext="REBUILDS FLIPPED BITS LIVE"
            tone="cyan"
            fontSize={15}
            subFontSize={12}
          />
        </g>
      )}
    </svg>
  );
};
