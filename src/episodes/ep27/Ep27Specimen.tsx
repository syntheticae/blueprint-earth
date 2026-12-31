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

export const EP27_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "clay_basin", label: "60 cm CLAY PIT", metric: "10⁻⁷ cm/s SEAL" },
  { id: "composite_vault", label: "2 mm HDPE VAULT", metric: "10,000× CUT" },
  { id: "bioreactor_core", label: "55°C BIOREACTOR", metric: "50% CH4 · -5 kPa" },
  { id: "parkland_cap", label: "1 mm LLDPE CAP", metric: "30-YEAR CARE" },
];

/**
 * Recurring 100-Meter Modern Landfill Geotechnical Vault Specimen Spine (1240x540 canonical viewBox).
 * Mounted across 4 chapters (Ch01, Ch02, Ch04, Ch06) with strictly increasing activeStageIndex [0,1,2,3].
 * Follows v12.4 N-1 Laws: ZERO diagonal/short ForceVector labels, ZERO DimensionLine/SvgHaloText
 * vertical overlap (<= 24px), every callout parked cleanly in left/right open negative space.
 */
export const renderEp27SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const flowP = Math.min(1, progress * 1.35);
  const stackX = 356;
  const stackW = 528;

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Subterranean Groundwater Aquifer Datum */}
      <rect
        x={stackX - 18}
        y={442}
        width={stackW + 36}
        height={42}
        rx={4}
        fill="rgba(47,183,255,0.24)"
        stroke="#38BDF8"
        strokeWidth={2}
      />
      <SvgHaloText x={620} y={468} text="CLEAN DRINKING WATER AQUIFER · ISOLATED BELOW BASIN" fontSize={13} fill="#FFFFFF" />

      {/* Stage 0: 60 cm Compacted Clay Floor (10^-7 cm/s) */}
      <rect
        x={stackX}
        y={386}
        width={stackW}
        height={52}
        rx={3}
        fill={stageIndex === 0 ? "rgba(217,155,38,0.34)" : "rgba(15,62,126,0.78)"}
        stroke={stageIndex === 0 ? V10_COLORS.brass : "rgba(248,250,253,0.76)"}
        strokeWidth={stageIndex === 0 ? 3 : 2}
      />
      {[396, 460, 524, 588, 652, 716, 780, 844].map((cx, i) => (
        <line
          key={i}
          x1={cx - 18}
          y1={402}
          x2={cx + 18}
          y2={402}
          stroke={stageIndex === 0 ? V10_COLORS.brass : "rgba(186,230,253,0.45)"}
          strokeWidth={2}
          strokeDasharray="6 4"
        />
      ))}
      <SvgHaloText x={620} y={424} text="60 cm COMPACTED CLAY BED · 10⁻⁷ cm/s PERMEABILITY" fontSize={13} fill="#FFFFFF" />

      {/* Stage 1: 2 mm Welded Textured HDPE Geomembrane + 30 cm Gravel Drain & Pipes */}
      <rect
        x={stackX}
        y={360}
        width={stackW}
        height={22}
        rx={2}
        fill={stageIndex === 1 ? "#0B1628" : "rgba(10,24,46,0.92)"}
        stroke={stageIndex === 1 ? V10_COLORS.brass : "#38BDF8"}
        strokeWidth={stageIndex === 1 ? 3.2 : 2}
      />
      <SvgHaloText x={620} y={376} text="2 mm TEXTURED HDPE GEOMEMBRANE · DOUBLE-WELDED SEAMS" fontSize={12} fill="#FFFFFF" />

      {/* 30 cm Washed Pea Gravel Blanket + Perforated Leachate Pipes */}
      <rect
        x={stackX}
        y={308}
        width={stackW}
        height={48}
        rx={3}
        fill={stageIndex === 1 ? "rgba(56,189,248,0.24)" : "rgba(15,62,126,0.68)"}
        stroke={stageIndex === 1 ? "#38BDF8" : "rgba(248,250,253,0.68)"}
        strokeWidth={2}
      />
      {[430, 556, 684, 810].map((px, i) => (
        <g key={i}>
          <circle
            cx={px}
            cy={332}
            r={13}
            fill="#0A1F3A"
            stroke={stageIndex === 1 ? V10_COLORS.brass : "#7DD3FC"}
            strokeWidth={2.2}
          />
          <circle cx={px} cy={332} r={4} fill="#38BDF8" />
        </g>
      ))}
      <SvgHaloText x={620} y={323} text="30 cm GRAVEL DRAIN & PIPES (HEAD <= 30 cm)" fontSize={12} fill="#FFFFFF" />

      {/* Stage 2: 100 m Compacted Waste Bioreactor Core (55°C, 900 kg/m³, Methane Wells) */}
      <path
        d={`M ${stackX} 304 L ${stackX + 54} 150 L ${stackX + stackW - 54} 150 L ${stackX + stackW} 304 Z`}
        fill={stageIndex === 2 ? "rgba(217,155,38,0.28)" : "rgba(15,62,126,0.72)"}
        stroke={stageIndex === 2 ? V10_COLORS.brass : "rgba(248,250,253,0.74)"}
        strokeWidth={stageIndex === 2 ? 3 : 2}
      />
      {/* Vertical Perforated Gas Extraction Wells */}
      {[490, 620, 750].map((wx, i) => (
        <g key={i}>
          <line
            x1={wx}
            y1={116}
            x2={wx}
            y2={288}
            stroke={stageIndex === 2 ? V10_COLORS.brass : "#BAE6FD"}
            strokeWidth={3.5}
            strokeDasharray="10 5"
          />
          <rect x={wx - 10} y={108} width={20} height={12} rx={2} fill={stageIndex === 2 ? V10_COLORS.brass : "#7DD3FC"} />
        </g>
      ))}
      <SvgHaloText x={620} y={232} text="100 m ANAEROBIC WASTE CORE · 55°C · 900 kg/m³" fontSize={14} fill="#FFFFFF" />

      {/* Stage 3: Flexible 1 mm LLDPE Umbrella Cap + 60 cm Shallow-Root Parkland Turf */}
      <path
        d={`M ${stackX + 40} 146 Q 620 72 ${stackX + stackW - 40} 146 L ${stackX + stackW - 52} 150 L ${stackX + 52} 150 Z`}
        fill={stageIndex === 3 ? "rgba(34,197,94,0.34)" : "rgba(34,197,94,0.16)"}
        stroke={stageIndex === 3 ? "#4ADE80" : "rgba(134,239,172,0.72)"}
        strokeWidth={stageIndex === 3 ? 3 : 2}
      />
      <SvgHaloText x={620} y={134} text="1 mm FLEXIBLE LLDPE CAP + SHALLOW-ROOT PARKLAND" fontSize={12} fill="#FFFFFF" />

      {/* Animated Vertical Engineering Spine */}
      <DrawOnPath
        d="M 620 434 L 620 84"
        startFrame={4}
        durFrames={28}
        weight="hairline"
        color={stageIndex === 3 ? "#4ADE80" : V10_COLORS.brass}
      />

      {/* Stage-Specific Clean SvgLabelPills Parked Strictly in Left & Right Negative Space */}
      {stageIndex === 0 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <DimensionLine x1={328} y1={150} x2={328} y2={386} label="100 m" side="left" offset={12} startFrame={6} />
          <SvgLabelPill x={176} y={210} text="1960s OPEN DUMPS" subtext="RAW LEACHATE TO WELLS" tone="crimson" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={176} y={348} text="60 cm CLAY FLOOR" subtext="10⁻⁷ cm/s COMPACTED" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1060} y={210} text="2 mm HDPE SHIELD" subtext="TWO STACKED CREDIT CARDS" tone="cyan" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1060} y={348} text="EPA SUBTITLE D" subtext="40 CFR 258 CONTAINMENT" tone="navy" fontSize={15} subFontSize={12} />
        </g>
      )}

      {stageIndex === 1 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <ForceVector x1={620} y1={260} x2={620} y2={346} label="" startFrame={6} />
          <SvgLabelPill x={176} y={206} text="HOT-WEDGE WELD" subtext="AIR-CHANNEL PRESSURE TEST" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={176} y={348} text="5 mm PUNCTURE" subtext="3,000 -> 0.3 L/day CUT" tone="cyan" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1060} y={206} text="10,000× SEEPAGE DROP" subtext="GIROUD & BONAPARTE 1989" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1060} y={348} text="<= 30 cm HEAD RULE" subtext="2% FLOOR SLOPE TO SUMPS" tone="navy" fontSize={15} subFontSize={12} />
        </g>
      )}

      {stageIndex === 2 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <ForceVector x1={490} y1={104} x2={490} y2={48} label="" accent startFrame={6} />
          <ForceVector x1={750} y1={104} x2={750} y2={48} label="" accent startFrame={10} />
          <SvgLabelPill x={176} y={196} text="55°C ANAEROBIC CORE" subtext="50% CH4 · 45% CO2 · 5% N2" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={176} y={340} text="TEXTURED 26° GRIP" subtext="VS 10° SMOOTH SLIDE RISK" tone="crimson" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1060} y={196} text="-5 kPa WELL VACUUM" subtext="30–60 m PERFORATED SHAFTS" tone="cyan" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1060} y={340} text="O2 FIRE GUARD" subtext="> 65°C RUNAWAY WARNING" tone="crimson" fontSize={15} subFontSize={12} />
        </g>
      )}

      {stageIndex === 3 && (
        <g opacity={Math.min(1, flowP * 1.4)}>
          <ForceVector x1={498} y1={96} x2={416} y2={136} label="" startFrame={6} />
          <ForceVector x1={742} y1={96} x2={824} y2={136} label="" startFrame={10} />
          <SvgLabelPill x={176} y={196} text="15–25% SETTLEMENT" subtext="STRETCHY 1 mm LLDPE CAP" tone="cyan" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={176} y={340} text="SHALLOW-ROOT GRASS" subtext="NO DEEP TAPROOT TREES" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1060} y={196} text="30-YEAR MONITORING" subtext="WELLS · PUMPS · GAS CARE" tone="brass" fontSize={15} subFontSize={12} />
          <SvgLabelPill x={1060} y={340} text="FRESHKILLS 890 ha" subtext="3× CENTRAL PARK SCALE" tone="navy" fontSize={15} subFontSize={12} />
        </g>
      )}
    </svg>
  );
};
