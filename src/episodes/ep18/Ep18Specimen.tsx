import React from "react";
import {
  DimensionLine,
  DrawOnPath,
  ForceVector,
  SpecimenSpine,
  V10_COLORS,
  V10_FONTS,
  type SpecimenStage,
} from "../../components/v10";

export const EP18_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "banana", label: "1173–1370 CURVE", metric: "58.4 M • 14,500 T" },
  { id: "cliff", label: "1990 TIPPING CLIFF", metric: "5.5° • 4.7 M OVERHANG" },
  { id: "augers", label: "1999–2001 AUGERS", metric: "41 PIPES • −38 M³ CLAY" },
  { id: "dssi", label: "SEISMIC CUSHION", metric: "T = 1.04 S • 300+ YRS" },
];

export const renderEp18SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  // Architectural cross-section of Leaning Tower of Pisa + 3-horizon coastal subsoil
  const tiltDeg =
    stageIndex === 0
      ? 2.2 + progress * 1.4
      : stageIndex === 1
        ? 5.5 + progress * 0.45
        : stageIndex === 2
          ? 5.5 - progress * 1.5
          : 3.97 + Math.sin(progress * Math.PI * 3) * 0.55;

  const isCritical = stageIndex === 1;
  const isAuger = stageIndex === 2;
  const isSeismic = stageIndex >= 3;

  // Center pivot at base of foundation ring (x=540, y=338)
  const pivotX = 540;
  const pivotY = 338;

  return (
    <svg viewBox="0 0 1200 500" style={{ width: "100%", height: "100%" }}>
      <defs>
        <pattern id="ep18ClayHatch" width="18" height="10" patternUnits="userSpaceOnUse">
          <line x1="0" y1="5" x2="10" y2="5" stroke="rgba(248,250,253,0.22)" strokeWidth="1.2" />
          <line x1="12" y1="9" x2="18" y2="9" stroke="rgba(248,250,253,0.14)" strokeWidth="1" />
        </pattern>
        <pattern id="ep18SandDots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="4" r="1.1" fill="rgba(245,200,75,0.28)" />
          <circle cx="10" cy="10" r="1.0" fill="rgba(248,250,253,0.22)" />
        </pattern>
      </defs>

      {/* Horizon A: Estuarine Silty Sand (0–10m, thinner on south right side!) */}
      <path
        d="M 60 326 L 1140 326 L 1140 388 C 860 384 720 374 540 382 C 360 390 200 398 60 396 Z"
        fill="rgba(245, 200, 75, 0.14)"
        stroke="rgba(245, 200, 75, 0.45)"
        strokeWidth={1.6}
      />
      <path
        d="M 60 326 L 1140 326 L 1140 388 C 860 384 720 374 540 382 C 360 390 200 398 60 396 Z"
        fill="url(#ep18SandDots)"
      />

      {/* Horizon B: 30m Soft Marine Pancone Clay */}
      <path
        d="M 60 396 C 200 398 360 390 540 382 C 720 374 860 384 1140 388 L 1140 462 L 60 462 Z"
        fill="rgba(10, 45, 96, 0.56)"
        stroke="rgba(248, 250, 253, 0.36)"
        strokeWidth={1.5}
      />
      <path
        d="M 60 396 C 200 398 360 390 540 382 C 720 374 860 384 1140 388 L 1140 462 L 60 462 Z"
        fill="url(#ep18ClayHatch)"
      />

      {/* Horizon C: 40m Deep Dense Sand */}
      <rect
        x={60}
        y={462}
        width={1080}
        height={32}
        fill="rgba(31, 108, 194, 0.45)"
        stroke="rgba(248, 250, 253, 0.32)"
        strokeWidth={1.3}
      />

      {/* Piazza Ground Datum Line */}
      <DrawOnPath d="M 60 326 L 1140 326" startFrame={0} durFrames={18} weight="hero" color={V10_COLORS.line} />

      {/* Left Stratum Elevation Tags (direct on blueprint grid, zero boxes) */}
      <text x={82} y={366} fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.brass}>
        HORIZON A · 0–10M SILTY SAND
      </text>
      <text x={82} y={432} fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.line}>
        HORIZON B · 30M SOFT PANCONE CLAY
      </text>
      <text x={82} y={483} fontFamily={V10_FONTS.mono} fontSize={13} fontWeight={600} fill={V10_COLORS.lineMuted}>
        HORIZON C · 40M+ DENSE SAND AQUIFER
      </text>

      {/* North vs South Compass Axis */}
      <text x={320} y={312} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
        ◀ NORTH (HIGH SIDE)
      </text>
      <text x={780} y={312} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={isCritical ? V10_COLORS.crimsonText : V10_COLORS.lineMuted}>
        SOUTH (LOW SIDE) ▶
      </text>

      {/* Vertical Reference Plumb Line */}
      <line
        x1={pivotX}
        y1={42}
        x2={pivotX}
        y2={350}
        stroke="rgba(248,250,253,0.42)"
        strokeWidth={1.6}
        strokeDasharray="7 7"
      />

      {/* Tilted Architectural Cutaway of the 8-Story Hollow Marble Campanile */}
      <g transform={`translate(${pivotX}, ${pivotY}) rotate(${tiltDeg.toFixed(2)})`}>
        {/* Shallow 3m Foundation Ring (19.58m wide) */}
        <rect
          x={-78}
          y={-6}
          width={156}
          height={24}
          fill="rgba(31, 108, 194, 0.82)"
          stroke={V10_COLORS.line}
          strokeWidth={2.6}
        />
        <line x1={-34} y1={-6} x2={-34} y2={18} stroke={V10_COLORS.lineMuted} strokeWidth={1.4} strokeDasharray="4 3" />
        <line x1={34} y1={-6} x2={34} y2={18} stroke={V10_COLORS.lineMuted} strokeWidth={1.4} strokeDasharray="4 3" />

        {/* Ground Floor Blind Arcade (Story 1) */}
        <rect
          x={-58}
          y={-64}
          width={116}
          height={58}
          fill="rgba(31, 108, 194, 0.70)"
          stroke={V10_COLORS.line}
          strokeWidth={2.6}
        />
        {/* Hollow Inner Cylinder Shaft Cutaway */}
        <rect
          x={-26}
          y={-258}
          width={52}
          height={252}
          fill="rgba(10, 45, 96, 0.72)"
          stroke="rgba(248, 250, 253, 0.45)"
          strokeWidth={1.4}
          strokeDasharray="5 4"
        />

        {/* Stories 2–7 Open Marble Loggia Galleries with subtle banana curve correction */}
        {[0, 1, 2, 3, 4, 5].map((tier) => {
          const yTop = -98 - tier * 30;
          const bananaShift = tier >= 2 ? -(tier - 1) * 1.4 : 0;
          return (
            <g key={tier} transform={`translate(${bananaShift.toFixed(1)}, 0)`}>
              <rect
                x={-54}
                y={yTop}
                width={108}
                height={30}
                fill="rgba(31, 108, 194, 0.56)"
                stroke={V10_COLORS.line}
                strokeWidth={2.1}
              />
              {/* Arched loggia columns */}
              {[-40, -24, -8, 8, 24, 40].map((cx) => (
                <line key={cx} x1={cx} y1={yTop + 4} x2={cx} y2={yTop + 28} stroke={V10_COLORS.line} strokeWidth={1.5} />
              ))}
            </g>
          );
        })}

        {/* Story 8 Bell Chamber */}
        <g transform="translate(-7, 0)">
          <rect
            x={-40}
            y={-286}
            width={80}
            height={38}
            fill="rgba(31, 108, 194, 0.74)"
            stroke={V10_COLORS.line}
            strokeWidth={2.4}
          />
          {[-22, 0, 22].map((bx) => (
            <path key={bx} d={`M ${bx - 8} -248 L ${bx - 8} -272 A 8 8 0 0 1 ${bx + 8} -272 L ${bx + 8} -248`} fill="none" stroke={V10_COLORS.brass} strokeWidth={1.8} />
          ))}
        </g>

        {/* Critical Stage 1: South-wall spiral stair crushing zone highlight */}
        {isCritical && (
          <rect
            x={26}
            y={-124}
            width={30}
            height={118}
            fill={V10_COLORS.crimsonGlow}
            stroke={V10_COLORS.crimsonText}
            strokeWidth={2.6}
          />
        )}

        {/* Stage 2: 900-ton lead ingot counterweight stack on NORTH plinth */}
        {isAuger && (
          <g>
            <rect x={-114} y={-28} width={52} height={22} fill="rgba(245, 200, 75, 0.34)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
            <line x1={-114} y1={-17} x2={-62} y2={-17} stroke={V10_COLORS.brass} strokeWidth={1.4} />
          </g>
        )}
      </g>

      {/* Stage 2: Inclined North Extraction Augers under high foundation side */}
      {isAuger && (
        <g>
          {[0, 1, 2, 3].map((k) => {
            const xStart = 305 + k * 28;
            const yStart = 326;
            const xEnd = 452 + k * 20;
            const yEnd = 368 + k * 10;
            return (
              <g key={k}>
                <line
                  x1={xStart}
                  y1={yStart}
                  x2={xStart + (xEnd - xStart) * Math.min(1, progress * 1.3)}
                  y2={yStart + (yEnd - yStart) * Math.min(1, progress * 1.3)}
                  stroke={V10_COLORS.brass}
                  strokeWidth={3.6}
                  strokeLinecap="round"
                />
                <circle cx={xEnd} cy={yEnd} r={5} fill={V10_COLORS.crimsonGlow} stroke={V10_COLORS.brass} strokeWidth={1.8} />
              </g>
            );
          })}
        </g>
      )}

      {/* Stage 3: Incoming Seismic Shear Waves deflected through soft Pancone clay */}
      {isSeismic && (
        <g>
          {[0, 1, 2].map((wIdx) => {
            const phase = progress * 140 + wIdx * 70;
            const yBase = 412 + wIdx * 18;
            const pts = Array.from({ length: 28 }, (_, i) => {
              const px = 110 + i * 36;
              const py = yBase + Math.sin((px - phase) * 0.045) * 8;
              return `${i === 0 ? "M" : "L"} ${px} ${py.toFixed(1)}`;
            }).join(" ");
            return (
              <path
                key={wIdx}
                d={pts}
                fill="none"
                stroke={wIdx === 1 ? V10_COLORS.brass : "rgba(248, 250, 253, 0.55)"}
                strokeWidth={wIdx === 1 ? 3.2 : 2}
              />
            );
          })}
        </g>
      )}

      {/* Left-Side Height Dimension (dy > 0 -> nx = -1, so positive offset shifts cleanly LEFT of line) */}
      <DimensionLine x1={334} y1={52} x2={334} y2={338} label="58.36 M HEIGHT" offset={96} fontSize={17} startFrame={6} />

      <g transform="translate(736, 56)">
        <line x1={0} y1={0} x2={360} y2={0} stroke={V10_COLORS.brass} strokeWidth={2.2} />
        <text x={0} y={28} fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.brass} letterSpacing="0.1em">
          {stageIndex === 0
            ? "PHASE 01 · MEDIEVAL CONSOLIDATION"
            : stageIndex === 1
              ? "PHASE 02 · CRITICAL STABILITY LIMIT"
              : stageIndex === 2
                ? "PHASE 03 · UNDER-EXCAVATION RECOVERY"
                : "PHASE 04 · SEISMIC BASE ISOLATION"}
        </text>
        <text x={0} y={76} fontFamily={V10_FONTS.condensed} fontSize={42} fontWeight={700} fill={isCritical ? V10_COLORS.crimsonText : V10_COLORS.line}>
          {stageIndex === 0
            ? "100-YEAR WAR PAUSE"
            : stageIndex === 1
              ? "5.50° FOUNDATION TILT"
              : stageIndex === 2
                ? "−45 CM PULLBACK"
                : "T = 1.04 SEC PERIOD"}
        </text>
        <text x={0} y={110} fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={600} fill={V10_COLORS.lineMuted}>
          {stageIndex === 0
            ? "3.0 M SHALLOW RING • 19.6 M WIDTH"
            : stageIndex === 1
              ? "CLIFF: 5.44° • CREEP: +1.5 MM / YR"
              : stageIndex === 2
                ? "41 AUGERS • 15–20 L / PASS • 38 M³"
                : "3× LONGER THAN 0.35 S BEDROCK"}
        </text>
        <line x1={0} y1={128} x2={340} y2={128} stroke="rgba(248,250,253,0.28)" strokeWidth={1.3} strokeDasharray="6 5" />
      </g>

      {/* Active Stage Vector Annotation (Zero overlap with left DimensionLine or right Telemetry) */}
      {stageIndex === 0 && (
        <ForceVector x1={825} y1={250} x2={604} y2={236} label="BANANA CURVE" startFrame={10} />
      )}
      {stageIndex === 1 && (
        <ForceVector x1={835} y1={258} x2={610} y2={258} label="SOUTH WALL CRUSH" accent startFrame={8} />
      )}
      {stageIndex === 2 && (
        <ForceVector x1={875} y1={250} x2={624} y2={236} label="NORTH PULLBACK" startFrame={8} />
      )}
      {stageIndex >= 3 && (
        <ForceVector x1={845} y1={250} x2={608} y2={236} label="DETUNED SLOW ROCKING" startFrame={8} />
      )}
    </svg>
  );
};

export const Ep18SpecimenBeat: React.FC<{
  activeStageIndex: number;
  stressLevel: number;
  vertical?: boolean;
}> = ({ activeStageIndex, stressLevel, vertical = false }) => (
  <SpecimenSpine
    specimenCode="PISA-1173"
    specimenName="14,500-TON MARBLE CAMPANILE"
    stages={EP18_SPECIMEN_STAGES}
    activeStageIndex={activeStageIndex}
    stressLevel={stressLevel}
    renderSpecimenSvg={renderEp18SpecimenSvg}
    vertical={vertical}
  />
);
