import React from "react";
import {
  DimensionLine,
  SpecimenStage,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
} from "../../components/v10";

export const EP34_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "steam_wall", label: "90 m STEAM CYLINDER", metric: "250°C · 4.5 g SPIKE · 5% EFF." },
  { id: "flywheel_bank", label: "4× 6,400 rpm FLYWHEELS", metric: "121 MJ · 45 s CHARGE · 100 MW" },
  { id: "travel_wave", label: "4 m MAGNETIC WAVE RAIL", metric: "1 cm GAP · 1 ms HALL · 3.0 g" },
  { id: "aag_arrest", label: "WATER-TWISTER AAG", metric: "51 MJ · 240 -> 0 km/h · 90 m" },
];

/**
 * Recurring CVN-78 Aircraft Carrier EMALS & AAG Flight-Deck Cross-Section Specimen Spine
 * (`1240×540` canonical viewBox). Mounted across 4 chapters (`Ch02`, `Ch03`, `Ch04`, `Ch06`)
 * with strictly increasing `activeStageIndex` [0, 1, 2, 3].
 *
 * Zero-defect v12.5 invariants: `label=""` on vertical DimensionLine gauges, parked open-space
 * `SvgLabelPill` annotations >= 28px clear of geometry, true SI units (`m`, `°C`, `g`, `rpm`,
 * `MJ`, `s`, `MW`, `cm`, `ms`, `km/h`, `mm`), zero overlap.
 */
export const renderEp34SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const pulse = 0.5 + 0.5 * Math.sin(progress * Math.PI * 4);
  const deckY = 178;
  const troughY = 216;
  const subDeckY = 336;
  const shuttleX = 280 + ((progress * 1.15) % 1) * 580;

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Upper Technical Datum Line */}
      <line x1={72} y1={40} x2={1168} y2={40} stroke="rgba(125,211,252,0.42)" strokeWidth={1.5} strokeDasharray="10 6" />
      <SvgHaloText
        x={620}
        y={26}
        text="CVN-78 FLIGHT-DECK ARCHITECTURE · 90 m EMALS LINEAR RAIL + 4× FLYWHEEL BANK + AAG"
        fontSize={13}
        fill="#BAE6FD"
      />

      {/* Carrier Steel Flight Deck Slab (90 m stroke datum) */}
      <rect
        x={150}
        y={deckY}
        width={940}
        height={24}
        rx={3}
        fill="#334155"
        stroke="#E2E8F0"
        strokeWidth={2.2}
      />
      {/* Recessed Deck Launch Slot */}
      <rect x={210} y={deckY + 6} width={760} height={10} rx={2} fill="#0A1F3A" stroke="#7DD3FC" strokeWidth={1.3} />

      {/* Below-Deck Hull Framing Compartment */}
      <rect
        x={150}
        y={deckY + 24}
        width={940}
        height={246}
        rx={5}
        fill="rgba(11, 37, 78, 0.72)"
        stroke="rgba(186,230,253,0.42)"
        strokeWidth={2}
      />
      {/* Structural Bulkhead Divider */}
      <line
        x1={156}
        y1={subDeckY}
        x2={1084}
        y2={subDeckY}
        stroke="rgba(186,230,253,0.28)"
        strokeWidth={1.6}
        strokeDasharray="10 7"
      />

      {/* Fighter Silhouette on Launch Rail (scales smoothly forward along 90 m deck) */}
      <g transform={`translate(${Math.min(820, shuttleX).toFixed(1)}, ${deckY - 4})`}>
        {/* Fuselage + Swept Delta Profile */}
        <path
          d="M -68 -24 L 44 -20 L 72 -12 L 44 -7 L -64 -6 Z"
          fill="rgba(226,232,240,0.88)"
          stroke="#FFFFFF"
          strokeWidth={1.8}
        />
        {/* Canopy */}
        <path d="M 8 -22 Q 26 -36 44 -20 Z" fill="#38BDF8" stroke="#FFFFFF" strokeWidth={1.4} />
        {/* Twin Cant Tail Fins */}
        <path d="M -54 -22 L -66 -54 L -40 -54 L -32 -22 Z" fill="rgba(148,163,184,0.86)" stroke="#FFFFFF" strokeWidth={1.5} />
        {/* Afterburner Plume */}
        <path
          d={`M -68 -18 L ${(-98 - pulse * 18).toFixed(1)} -14 L -68 -10 Z`}
          fill="#F59E0B"
          opacity={0.9}
        />
        {/* Nose Gear + Launch Bar into Deck Slot */}
        <line x1={32} y1={-7} x2={32} y2={8} stroke="#F5C84B" strokeWidth={3.2} />
        <line x1={32} y1={2} x2={44} y2={14} stroke="#F5C84B" strokeWidth={3} />
        {/* Tailhook (highlighted at Stage 3) */}
        <line
          x1={-56}
          y1={-6}
          x2={-78}
          y2={stageIndex >= 3 ? 8 : -2}
          stroke={stageIndex >= 3 ? "#D91E36" : "#CBD5E1"}
          strokeWidth={stageIndex >= 3 ? 3.5 : 2}
        />
      </g>

      {/* STAGE 0: Legacy 90 m Slotted Steam Cylinder vs STAGE 2+: Segmented Copper Linear Motor */}
      {stageIndex === 0 ? (
        <g>
          <rect
            x={210}
            y={troughY + 12}
            width={760}
            height={52}
            rx={14}
            fill="rgba(217, 30, 54, 0.24)"
            stroke="#D91E36"
            strokeWidth={2.6}
          />
          {/* High-pressure steam billow escaping deck slot */}
          {[0, 1, 2, 3, 4].map((i) => (
            <circle
              key={`stm_${i}`}
              cx={260 + i * 74 + pulse * 12}
              cy={deckY - 12 - (i % 2) * 10}
              r={12 + (i % 3) * 4}
              fill="rgba(241, 245, 249, 0.36)"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth={1.2}
            />
          ))}
          <SvgLabelPill tone="crimson"
            x={590}
            y={troughY + 38}
            text="BLIND 250°C · 40 bar STEAM CYLINDER (4.5 g SHOCK · 95% HEAT LOSS)"
            fontSize={14}
          />
        </g>
      ) : (
        <g>
          {/* Dual Segmented Copper Stator Trough */}
          <rect
            x={210}
            y={troughY + 12}
            width={760}
            height={52}
            rx={6}
            fill="rgba(14, 58, 118, 0.85)"
            stroke="#7DD3FC"
            strokeWidth={2.2}
          />
          {Array.from({ length: 19 }, (_, i) => {
            const cx = 224 + i * 39;
            const active = stageIndex >= 2 && Math.abs(cx - Math.min(820, shuttleX)) < 75;
            return (
              <rect
                key={`coil_${i}`}
                x={cx}
                y={troughY + 20}
                width={26}
                height={36}
                rx={3}
                fill={active ? "#F5C84B" : "rgba(217, 155, 38, 0.38)"}
                stroke={active ? "#FFFFFF" : "rgba(245, 200, 75, 0.65)"}
                strokeWidth={active ? 2.2 : 1.2}
              />
            );
          })}
          {stageIndex >= 2 && (
            <SvgLabelPill tone="brass"
              x={590}
              y={troughY + 90}
              text="ACTIVE 4 m TRAVELING WAVE · 1 cm AIR GAP · 1 ms HALL FEEDBACK"
              fontSize={14}
            />
          )}
        </g>
      )}

      {/* STAGE 1+: 4× Below-Deck 6,400 rpm Vacuum Flywheel Alternators */}
      {stageIndex >= 1 && (
        <g>
          {[280, 410, 540, 670].map((fx, idx) => {
            const ang = (progress * 360 * 3 + idx * 45) % 360;
            return (
              <g key={`fw_${idx}`} transform={`translate(${fx}, ${subDeckY + 56})`}>
                <circle r={34} fill="rgba(15, 43, 88, 0.94)" stroke="#F5C84B" strokeWidth={2.6} />
                <circle r={22} fill="none" stroke="#7DD3FC" strokeWidth={1.8} strokeDasharray="8 5" transform={`rotate(${ang.toFixed(1)})`} />
                <circle r={8} fill="#E2E8F0" />
                <SvgHaloText x={0} y={50} text={`FW-${idx + 1}`} fontSize={12} fill="#BAE6FD" />
              </g>
            );
          })}
          <SvgLabelPill
            tone="navy"
            x={475}
            y={subDeckY + 114}
            text="4× 6,400 -> 4,300 rpm VACUUM FLYWHEELS · 121 MJ BUFFER"
            fontSize={13}
          />
        </g>
      )}

      {/* STAGE 3: Water-Twister AAG Arresting Drum Module */}
      {stageIndex >= 3 && (
        <g>
          <rect
            x={790}
            y={subDeckY + 16}
            width={240}
            height={78}
            rx={6}
            fill="rgba(217, 30, 54, 0.22)"
            stroke="#D91E36"
            strokeWidth={2.4}
          />
          <circle cx={854} cy={subDeckY + 55} r={24} fill="#0A1F3A" stroke="#38BDF8" strokeWidth={2.4} />
          <circle cx={964} cy={subDeckY + 55} r={24} fill="#0A1F3A" stroke="#F5C84B" strokeWidth={2.4} />
          <line x1={878} y1={subDeckY + 55} x2={940} y2={subDeckY + 55} stroke="#FFFFFF" strokeWidth={3} />
          <SvgLabelPill tone="crimson"
            x={910}
            y={subDeckY + 114}
            text="WATER-TWISTER AAG · 51 MJ STOP"
            fontSize={13}
          />
        </g>
      )}

      {/* Horizontal 90 m Flight Deck Caliper */}
      <DimensionLine x1={210} y1={82} x2={970} y2={82} label="90 m STROKE · 0 -> 260 km/h IN 2.5 s" color={V10_COLORS.brass} />

      {/* Vertical Hull Depth Bracket (label="" per Ep31/Ep33 law, parked pill beside) */}
      <DimensionLine x1={1126} y1={deckY} x2={1126} y2={deckY + 270} label="" color="#7DD3FC" />
      <SvgLabelPill tone="cyan"
        x={1138}
        y={deckY + 135}
        text="3 DECKS"
        fontSize={13}
        anchor="start"
      />
    </svg>
  );
};
