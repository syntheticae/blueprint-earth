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

export const EP23_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "waterline_shield", label: "ISTRIAN STONE BELT", metric: "BLOCKS SALT CAPILLARY" },
  { id: "zatterone_raft", label: "ZATTERONE RAFT", metric: "20–60 cm LARCH PLANKS" },
  { id: "anoxic_piles", label: "ANOXIC ALDER PILES", metric: "9 LOGS/m² · <0.2 mg/L O2" },
  { id: "caranto_mose", label: "CARANTO & MOSE SHIELD", metric: "78 GATES · 3 m SURGE" },
];

/**
 * Recurring Venice Geotechnical Foundation Specimen Spine (1240x540 canonical viewBox).
 * Mounted across 4 chapters (Ch01, Ch02, Ch03, Ch06) with strictly increasing activeStageIndex [0,1,2,3].
 * Uses v12.4 SvgLabelPill + SvgHaloText for guaranteed zero overflow and zero line-over-text clashes.
 */
export const renderEp23SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const colL = 428;
  const colR = 812;
  const colW = colR - colL;
  const pileCount = 11;
  const pileSpacing = (colW - 44) / (pileCount - 1);

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Soft canal water band left and right of the palazzo plinth */}
      <rect x={44} y={136} width={384} height={84} fill="rgba(56,189,248,0.18)" />
      <rect x={812} y={136} width={384} height={84} fill="rgba(56,189,248,0.18)" />
      <line x1={44} y1={136} x2={428} y2={136} stroke="#7DD3FC" strokeWidth={2.4} strokeDasharray="8 6" />
      <line x1={812} y1={136} x2={1196} y2={136} stroke="#7DD3FC" strokeWidth={2.4} strokeDasharray="8 6" />

      {/* Holocene anoxic lagoon silt zone */}
      <rect x={44} y={220} width={1152} height={192} fill="rgba(10,31,58,0.58)" stroke="rgba(248,250,253,0.22)" strokeWidth={1.5} />
      {/* Ice-Age overconsolidated Caranto clay horizon */}
      <rect
        x={44}
        y={412}
        width={1152}
        height={88}
        fill={stageIndex === 3 ? "rgba(245,200,75,0.20)" : "rgba(15,62,126,0.72)"}
        stroke={stageIndex === 3 ? V10_COLORS.brass : "rgba(248,250,253,0.45)"}
        strokeWidth={stageIndex === 3 ? 2.8 : 1.8}
      />
      <SvgHaloText
        x={1010}
        y={456}
        text="PLEISTOCENE CARANTO CLAY (1–2 m)"
        fontSize={14}
        fill={stageIndex === 3 ? V10_COLORS.brass : "rgba(248,250,253,0.88)"}
      />

      {/* Open-canal mooring post (bricola) on left showing shipworm contrast */}
      <g>
        <rect x={324} y={88} width={22} height={198} rx={3} fill="rgba(217,155,38,0.28)" stroke={V10_COLORS.line} strokeWidth={2} />
        {/* Shipworm bore cavities strictly in open oxygenated water (y=138..216) */}
        {[152, 168, 184, 200].map((cy, idx) => (
          <circle key={idx} cx={335 + (idx % 2 === 0 ? -4 : 4)} cy={cy} r={4.2} fill={V10_COLORS.crimsonPillBg} />
        ))}
        <SvgHaloText x={335} y={72} text="CANAL POST" fontSize={12} fill="rgba(248,250,253,0.85)" />
      </g>

      {/* Layer 1: Venetian Brick Wall + Non-Porous Istrian Limestone Plinth */}
      <g>
        <rect x={446} y={32} width={348} height={82} rx={3} fill="rgba(26,103,184,0.52)" stroke="#FFFFFF" strokeWidth={2.4} />
        {/* 3 Venetian Gothic arch openings */}
        {[494, 600, 706].map((ax, i) => (
          <path
            key={i}
            d={`M ${ax} 98 L ${ax} 64 Q ${ax + 20} 42 ${ax + 40} 64 L ${ax + 40} 98 Z`}
            fill="rgba(10,31,58,0.82)"
            stroke="rgba(248,250,253,0.75)"
            strokeWidth={1.8}
          />
        ))}
        {/* Dense White Istrian Limestone Damp-Proof Course */}
        <rect
          x={colL}
          y={114}
          width={colW}
          height={50}
          rx={3}
          fill={stageIndex === 0 ? "rgba(248,250,253,0.34)" : "rgba(248,250,253,0.18)"}
          stroke={stageIndex === 0 ? V10_COLORS.brass : "#FFFFFF"}
          strokeWidth={stageIndex === 0 ? 3.2 : 2.2}
        />
        {[504, 580, 656, 732].map((bx) => (
          <line key={bx} x1={bx} y1={114} x2={bx} y2={164} stroke="rgba(248,250,253,0.45)" strokeWidth={1.5} />
        ))}
        <SvgHaloText x={620} y={140} text="ISTRIAN LIMESTONE PLINTH" fontSize={14} fill="#FFFFFF" />
      </g>

      {/* Layer 2: Double Cross-Planked Larch Zatterone Raft */}
      <g>
        <rect
          x={colL - 10}
          y={164}
          width={colW + 20}
          height={22}
          rx={2}
          fill={stageIndex === 1 ? "rgba(245,200,75,0.42)" : "rgba(245,200,75,0.22)"}
          stroke={V10_COLORS.brass}
          strokeWidth={stageIndex === 1 ? 3 : 2}
        />
        <rect
          x={colL - 10}
          y={186}
          width={colW + 20}
          height={22}
          rx={2}
          fill={stageIndex === 1 ? "rgba(217,155,38,0.38)" : "rgba(217,155,38,0.18)"}
          stroke={V10_COLORS.brass}
          strokeWidth={stageIndex === 1 ? 3 : 2}
        />
        {Array.from({ length: 10 }, (_, idx) => (
          <line
            key={idx}
            x1={colL + 12 + idx * 38}
            y1={186}
            x2={colL + 12 + idx * 38}
            y2={208}
            stroke="rgba(248,250,253,0.55)"
            strokeWidth={1.4}
          />
        ))}
      </g>

      {/* Layer 3: Packed Concentric Alder/Oak Timber Piles */}
      <g>
        {Array.from({ length: pileCount }, (_, idx) => {
          const px = colL + 16 + idx * pileSpacing;
          const depth = idx % 3 === 0 ? 222 : 186;
          const isHighlight = stageIndex === 2;
          return (
            <g key={idx}>
              <path
                d={`M ${px} 208 L ${px + 14} 208 L ${px + 14} ${208 + depth - 14} L ${px + 7} ${208 + depth} L ${px} ${208 + depth - 14} Z`}
                fill={isHighlight ? "rgba(56,189,248,0.32)" : "rgba(245,200,75,0.22)"}
                stroke={isHighlight ? "#7DD3FC" : "rgba(248,250,253,0.78)"}
                strokeWidth={isHighlight ? 2.2 : 1.6}
              />
            </g>
          );
        })}
      </g>

      {/* Central load-path highlight line */}
      <DrawOnPath
        d="M 620 112 L 620 426"
        startFrame={4}
        durFrames={22}
        weight="standard"
        color={stageIndex === 2 ? "#38BDF8" : V10_COLORS.brass}
      />

      {/* Stage-Specific Annotations cleanly parked in Left (x=54..300) and Right (x=868..1190) channels */}
      {stageIndex === 0 && (
        <g opacity={Math.min(1, progress * 1.8)}>
          <SvgLabelPill
            x={178}
            y={178}
            text="OPEN CANAL: 18–24 MO"
            subtext="O2 > 6 mg/L · SHIPWORMS"
            tone="crimson"
            fontSize={14}
            subFontSize={12}
          />
          <SvgLabelPill
            x={1010}
            y={146}
            text="ISTRIAN STONE BARRIER"
            subtext="NON-POROUS WATERLINE SEAL"
            tone="brass"
            fontSize={15}
            subFontSize={12}
          />
          <SvgLabelPill
            x={1010}
            y={292}
            text="118 LAGOON ISLANDS"
            subtext="~10 MILLION TIMBER PILES"
            tone="navy"
            fontSize={16}
            subFontSize={13}
          />
        </g>
      )}

      {stageIndex === 1 && (
        <g opacity={Math.min(1, progress * 1.8)}>
          <DimensionLine x1={392} y1={208} x2={392} y2={402} label="1.5–3.5 m" side="left" offset={16} startFrame={6} />
          <SvgLabelPill
            x={178}
            y={286}
            text="9 LOGS / m² PACKING"
            subtext="COMPACTS SOFT HOLOCENE SILT"
            tone="cyan"
            fontSize={15}
            subFontSize={12}
          />
          <ForceVector
            x1={858}
            y1={186}
            x2={1142}
            y2={186}
            label="ZATTERONE 20–60 cm RAFT"
            startFrame={10}
            labelPlacement="above"
          />
          <SvgLabelPill
            x={1010}
            y={286}
            text="FRICTION PILE BLOCK"
            subtext="SPREADS STONE LOAD EVENLY"
            tone="brass"
            fontSize={15}
            subFontSize={12}
          />
        </g>
      )}

      {stageIndex === 2 && (
        <g opacity={Math.min(1, progress * 1.8)}>
          <SvgLabelPill
            x={178}
            y={172}
            text="NOT PETRIFIED STONE"
            subtext="CNR 2016 LAB CORE PROOF"
            tone="crimson"
            fontSize={15}
            subFontSize={12}
          />
          <SvgLabelPill
            x={178}
            y={306}
            text="O2 < 0.2 mg/L MUD"
            subtext="FUNGI & SHIPWORMS SUFFOCATE"
            tone="cyan"
            fontSize={15}
            subFontSize={12}
          />
          <SvgLabelPill
            x={1010}
            y={246}
            text="−80 TO −90% DRY STRENGTH"
            subtext="ANAEROBIC BACTERIA DECAY"
            tone="crimson"
            fontSize={14}
            subFontSize={12}
          />
          <SvgLabelPill
            x={1010}
            y={344}
            text="TRAPPED WATER SKELETON"
            subtext="INCOMPRESSIBLE CELL SUPPORT"
            tone="brass"
            fontSize={15}
            subFontSize={12}
          />
        </g>
      )}

      {stageIndex === 3 && (
        <g opacity={Math.min(1, progress * 1.8)}>
          <SvgLabelPill
            x={178}
            y={248}
            text="NEVER DRAIN THE MUD"
            subtext="AIR COLLAPSES SOAKED WOOD"
            tone="crimson"
            fontSize={15}
            subFontSize={12}
          />
          <SvgLabelPill
            x={1010}
            y={248}
            text="MOSE: 78 AIR-LIFT GATES"
            subtext="30 MIN RAISE · 3 m SURGE"
            tone="brass"
            fontSize={15}
            subFontSize={12}
          />
          <SvgLabelPill
            x={1010}
            y={346}
            text="1,000-YEAR EQUILIBRIUM"
            subtext="WOOD · MUD · ZERO OXYGEN"
            tone="navy"
            fontSize={15}
            subFontSize={12}
          />
        </g>
      )}
    </svg>
  );
};
