import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  DimensionLine,
  DrawOnPath,
  ForceVector,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
} from "../../components/v10";

const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * SIM 1: AnaerobicPileBearingSim (Ch02 / Short1)
 * Mode "strata_cutaway": Venice's Holocene silt + Ice-Age Caranto crust + short vs deep pile comparison.
 * Mode "friction_compaction": Concentric outside-in driving (9 logs/m²) locking loose silt into a stiff composite block.
 */
export const AnaerobicPileBearingSim: React.FC<{
  mode: "strata_cutaway" | "friction_compaction";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const prog = interpolate(frame, [4, Math.min(72, Math.max(24, durationInFrames - 10))], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.14);

  if (!vertical) {
    // 16:9 Canonical 1240x640 ViewBox
    return (
      <svg viewBox="0 0 1240 640" style={{ width: "100%", height: "100%" }}>
        {mode === "strata_cutaway" ? (
          <g>
            {/* Canal water surface */}
            <rect x={44} y={96} width={1152} height={68} fill="rgba(56,189,248,0.16)" />
            <line x1={44} y1={96} x2={1196} y2={96} stroke="#7DD3FC" strokeWidth={2.4} strokeDasharray="10 6" />
            {/* Soft Holocene Silt 5-15m */}
            <rect x={44} y={164} width={1152} height={248} fill="rgba(10,31,58,0.60)" stroke="rgba(248,250,253,0.24)" strokeWidth={1.8} />
            {/* Pleistocene Caranto Clay (present under left/center, missing on right) */}
            <path
              d="M 44 412 L 730 412 Q 790 412 820 468 L 820 512 L 44 512 Z"
              fill="rgba(245,200,75,0.22)"
              stroke={V10_COLORS.brass}
              strokeWidth={2.6}
            />
            {/* Deep Adriatic sediment (bedrock hundreds of meters deeper) */}
            <rect x={44} y={512} width={1152} height={92} fill="rgba(15,62,126,0.74)" stroke="rgba(248,250,253,0.24)" strokeWidth={1.6} />

            {/* Left Structure: St. Mark's Campanile reaching Caranto at ~5m */}
            <g>
              <rect x={182} y={42} width={330} height={66} rx={4} fill="rgba(248,250,253,0.24)" stroke="#FFFFFF" strokeWidth={2.4} />
              <rect x={170} y={108} width={354} height={28} rx={3} fill="rgba(245,200,75,0.34)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
              <SvgHaloText x={347} y={76} text="ST. MARK'S CAMPANILE BASE" fontSize={15} fill="#FFFFFF" />
              {Array.from({ length: 8 }, (_, idx) => {
                const px = 194 + idx * 41;
                const curH = 44 + (292 - 44) * prog;
                return (
                  <path
                    key={idx}
                    d={`M ${px} 136 L ${px + 18} 136 L ${px + 18} ${136 + curH - 14} L ${px + 9} ${136 + curH} L ${px} ${136 + curH - 14} Z`}
                    fill="rgba(245,200,75,0.36)"
                    stroke="#FFFFFF"
                    strokeWidth={1.8}
                  />
                );
              })}
              <DimensionLine x1={154} y1={136} x2={154} y2={412} label="5 m CLAY" side="left" offset={14} startFrame={8} />
            </g>

            {/* Right Structure: Typical Palazzo / Frari Bell Tower (floating friction pile block in silt) */}
            <g>
              <rect x={718} y={42} width={354} height={66} rx={4} fill="rgba(248,250,253,0.24)" stroke="#FFFFFF" strokeWidth={2.4} />
              <rect x={706} y={108} width={378} height={28} rx={3} fill="rgba(245,200,75,0.34)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
              <SvgHaloText x={895} y={76} text="FRARI TOWER & PALAZZOS" fontSize={15} fill="#FFFFFF" />
              {Array.from({ length: 9 }, (_, idx) => {
                const px = 728 + idx * 40;
                const curH = 40 + (208 - 40) * prog;
                return (
                  <path
                    key={idx}
                    d={`M ${px} 136 L ${px + 18} 136 L ${px + 18} ${136 + curH - 14} L ${px + 9} ${136 + curH} L ${px} ${136 + curH - 14} Z`}
                    fill="rgba(56,189,248,0.32)"
                    stroke="#7DD3FC"
                    strokeWidth={1.8}
                  />
                );
              })}
              <DimensionLine x1={1108} y1={136} x2={1108} y2={344} label="1.5–3.5 m" side="right" offset={14} startFrame={12} />
            </g>

            {/* Labels parked cleanly in open negative zones */}
            <SvgLabelPill x={614} y={248} text="SOFT HOLOCENE SILT" subtext="5–15 m LAGOON MUD & PEAT" tone="navy" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={430} y={462} text="PLEISTOCENE CARANTO CLAY (1–2 m)" subtext="ICE-AGE RIVER PLAIN BAKED HARD" tone="brass" fontSize={16} subFontSize={12} />
            <SvgLabelPill x={990} y={462} text="CARANTO ABSENT" subtext="SKIN FRICTION HOLDS LOAD" tone="cyan" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={620} y={560} text="BEDROCK LIES HUNDREDS OF METERS BELOW — PILES NEVER REACH IT" tone="crimson" fontSize={16} />
          </g>
        ) : (
          <g>
            {/* Left: Top-Down Concentric Outside-In Driving Ring */}
            <rect x={54} y={54} width={548} height={532} rx={10} fill="rgba(10,31,58,0.65)" stroke="rgba(248,250,253,0.38)" strokeWidth={2} />
            <SvgLabelPill x={328} y={96} text="CONCENTRIC OUTSIDE-IN DRIVING" subtext="UP TO 9 ALDER PILES PER SQUARE METER" tone="brass" fontSize={16} subFontSize={12} />

            {[168, 114, 62].map((rad, ri) => (
              <circle
                key={ri}
                cx={328}
                cy={346}
                r={rad - prog * 14}
                fill="none"
                stroke={ri === 0 ? V10_COLORS.brass : "#7DD3FC"}
                strokeWidth={2.2}
                strokeDasharray="8 6"
                opacity={0.45 + pulse * 0.45}
              />
            ))}
            {Array.from({ length: 5 }, (_, row) =>
              Array.from({ length: 5 }, (_, col) => {
                const dx = (col - 2) * (76 - prog * 14);
                const dy = (row - 2) * (68 - prog * 12);
                const ring = Math.max(Math.abs(row - 2), Math.abs(col - 2));
                const show = prog >= (2 - ring) * 0.25;
                return (
                  <g key={`${row}-${col}`} opacity={show ? 1 : 0.16}>
                    <circle cx={328 + dx} cy={346 + dy} r={18} fill="rgba(217,155,38,0.38)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
                    <circle cx={328 + dx} cy={346 + dy} r={8} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={1.2} />
                  </g>
                );
              }),
            )}
            <SvgLabelPill x={328} y={544} text="LATERAL SILT COMPACTION" subtext="PENCILS IN A RICE JAR EFFECT" tone="cyan" fontSize={15} subFontSize={12} />

            {/* Right: Vertical Load-Transfer Sandwich (Brick -> Istrian Stone -> Zatterone -> Compacted Silt Block) */}
            <rect x={638} y={54} width={548} height={532} rx={10} fill="rgba(10,31,58,0.65)" stroke="rgba(248,250,253,0.38)" strokeWidth={2} />
            <SvgLabelPill x={912} y={96} text="4-LAYER VENETIAN LOAD SANDWICH" subtext="DISTRIBUTES MASS ACROSS COMPACTED MUD" tone="navy" fontSize={16} subFontSize={12} />

            {/* Brick wall */}
            <rect x={762} y={144} width={300} height={60} rx={3} fill="rgba(217,30,54,0.28)" stroke="#FFFFFF" strokeWidth={2} />
            <SvgHaloText x={912} y={175} text="POROUS BRICK SUPERSTRUCTURE" fontSize={14} fill="#FFFFFF" />
            {/* Istrian stone damp course */}
            <rect x={734} y={204} width={356} height={54} rx={3} fill="rgba(248,250,253,0.28)" stroke="#FFFFFF" strokeWidth={2.4} />
            <SvgHaloText x={912} y={232} text="ISTRIAN LIMESTONE · BLOCKS SALT" fontSize={14} fill="#FFFFFF" />
            {/* Double Larch Zatterone Raft */}
            <rect x={710} y={258} width={404} height={48} rx={3} fill="rgba(245,200,75,0.36)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
            <SvgHaloText x={912} y={283} text="DOUBLE LARCH ZATTERONE (20–60 cm)" fontSize={14} fill={V10_COLORS.brass} />

            {/* Compacted Silt & Pile Composite Block */}
            <rect x={744} y={306} width={336} height={198} rx={5} fill="rgba(26,103,184,0.36)" stroke="#7DD3FC" strokeWidth={2.2} strokeDasharray="8 5" />
            {Array.from({ length: 7 }, (_, idx) => {
              const px = 762 + idx * 45;
              return (
                <rect key={idx} x={px} y={306} width={20} height={172} rx={2} fill="rgba(217,155,38,0.42)" stroke="#FFFFFF" strokeWidth={1.6} />
              );
            })}
            <ForceVector x1={656} y1={422} x2={738} y2={422} label="" startFrame={10} />
            <ForceVector x1={1168} y1={422} x2={1086} y2={422} label="" startFrame={10} />
            <SvgLabelPill x={694} y={370} text="GRIP" tone="cyan" fontSize={14} padX={12} padY={6} />
            <SvgLabelPill x={1130} y={370} text="GRIP" tone="cyan" fontSize={14} padX={12} padY={6} />
            <SvgLabelPill x={912} y={544} text="SKIN FRICTION + CONFINED SILT" subtext="ZERO BEDROCK REQUIRED" tone="brass" fontSize={15} subFontSize={12} />
          </g>
        )}
      </svg>
    );
  }

  // 9:16 Stacked ViewBox
  return (
    <svg viewBox="0 0 920 920" style={{ width: "100%", height: "100%" }}>
      {/* Header band */}
      <SvgLabelPill
        x={460}
        y={58}
        text={mode === "strata_cutaway" ? "VENICE LAGOON GEOTECHNICAL STRATA" : "OUTSIDE-IN FRICTION PILE COMPACTION"}
        subtext={mode === "strata_cutaway" ? "SHORT PILES RARELY TOUCH DEEP BEDROCK" : "9 ALDER LOGS / m² SQUEEZE SILT SOLID"}
        tone="brass"
        fontSize={22}
        subFontSize={15}
      />

      {mode === "strata_cutaway" ? (
        <g>
          {/* Waterline + Istrian Stone + Zatterone + Silt + Caranto */}
          <rect x={60} y={142} width={800} height={82} fill="rgba(56,189,248,0.18)" />
          <line x1={60} y1={142} x2={860} y2={142} stroke="#7DD3FC" strokeWidth={2.5} strokeDasharray="10 6" />
          <rect x={60} y={224} width={800} height={368} fill="rgba(10,31,58,0.62)" stroke="rgba(248,250,253,0.28)" strokeWidth={2} />
          {/* Caranto clay only under left-center; absent on far right (Frari case) */}
          <path
            d="M 60 592 L 540 592 Q 610 592 640 660 L 640 730 L 60 730 Z"
            fill="rgba(245,200,75,0.24)"
            stroke={V10_COLORS.brass}
            strokeWidth={2.6}
          />
          <rect x={60} y={730} width={800} height={110} fill="rgba(15,62,126,0.78)" stroke="rgba(248,250,253,0.25)" strokeWidth={1.8} />

          {/* Palazzo stone plinth + zatterone */}
          <rect x={170} y={120} width={580} height={58} rx={4} fill="rgba(248,250,253,0.24)" stroke="#FFFFFF" strokeWidth={2.6} />
          <rect x={156} y={178} width={608} height={32} rx={3} fill="rgba(245,200,75,0.34)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
          <SvgHaloText x={460} y={150} text="ISTRIAN LIMESTONE + LARCH ZATTERONE RAFT" fontSize={16} fill="#FFFFFF" />

          {/* 10 short piles driven smoothly into silt */}
          {Array.from({ length: 10 }, (_, idx) => {
            const px = 188 + idx * 58;
            const targetH = idx < 4 ? 388 : 262;
            const curH = 40 + (targetH - 40) * prog;
            return (
              <path
                key={idx}
                d={`M ${px} 210 L ${px + 24} 210 L ${px + 24} ${210 + curH - 16} L ${px + 12} ${210 + curH} L ${px} ${210 + curH - 16} Z`}
                fill={idx < 4 ? "rgba(245,200,75,0.36)" : "rgba(56,189,248,0.32)"}
                stroke="#FFFFFF"
                strokeWidth={2}
              />
            );
          })}

          <DimensionLine x1={148} y1={210} x2={148} y2={472} label="1.5–3.5 m" side="left" offset={14} startFrame={10} />
          <SvgLabelPill x={270} y={662} text="CARANTO CLAY (1–2 m)" subtext="BAKED ICE-AGE CRUST" tone="brass" fontSize={17} subFontSize={13} />
          <SvgLabelPill x={695} y={532} text="NO CARANTO HERE" subtext="FRICTION SILT CARRIES LOAD" tone="cyan" fontSize={16} subFontSize={13} />
          <SvgLabelPill x={460} y={786} text="SOLID BEDROCK: HUNDREDS OF METERS DOWN" tone="crimson" fontSize={17} />
        </g>
      ) : (
        <g>
          {/* Top-down concentric compaction ring diagram */}
          <rect x={110} y={136} width={700} height={540} rx={12} fill="rgba(10,31,58,0.68)" stroke="rgba(248,250,253,0.4)" strokeWidth={2.2} />
          {[220, 152, 84].map((rad, ri) => (
            <circle
              key={ri}
              cx={460}
              cy={406}
              r={rad - prog * 18}
              fill="none"
              stroke={ri === 0 ? V10_COLORS.brass : "#7DD3FC"}
              strokeWidth={2.4}
              strokeDasharray="10 6"
              opacity={0.45 + pulse * 0.45}
            />
          ))}
          {/* Packed concentric pile cross-sections */}
          {Array.from({ length: 5 }, (_, row) =>
            Array.from({ length: 5 }, (_, col) => {
              const dx = (col - 2) * (104 - prog * 20);
              const dy = (row - 2) * (88 - prog * 16);
              const ring = Math.max(Math.abs(row - 2), Math.abs(col - 2));
              const show = prog >= (2 - ring) * 0.25;
              return (
                <g key={`${row}-${col}`} opacity={show ? 1 : 0.15}>
                  <circle cx={460 + dx} cy={406 + dy} r={24} fill="rgba(217,155,38,0.38)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
                  <circle cx={460 + dx} cy={406 + dy} r={11} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={1.4} />
                </g>
              );
            }),
          )}
          <ForceVector x1={155} y1={406} x2={265} y2={406} label="INWARD SQUEEZE" startFrame={8} labelPlacement="above" />
          <ForceVector x1={765} y1={406} x2={655} y2={406} label="SILT LOCKS" startFrame={12} labelPlacement="above" />
          <SvgLabelPill x={460} y={766} text="PACKED FROM OUTSIDE EDGE INWARD" subtext="LIKE PENCILS JAMMED IN A JAR OF RICE" tone="brass" fontSize={20} subFontSize={14} />
        </g>
      )}
    </svg>
  );
};

/**
 * SIM 2: AerobicVsAnaerobicDecaySim (Ch03 / Short1)
 * Mode "oxygen_wall": Open canal (O2 > 6 mg/L, 18-24 mo shipworm destruction) vs Anoxic mud (O2 < 0.2 mg/L).
 * Mode "water_skeleton": CNR 2016 + Padua/TU Delft 2025 cell-wall cutaway (-80 to -90% dry strength, held up by incompressible water).
 */
export const AerobicVsAnaerobicDecaySim: React.FC<{
  mode: "oxygen_wall" | "water_skeleton";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const prog = interpolate(frame, [4, Math.min(68, Math.max(22, durationInFrames - 10))], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const shimmer = 0.5 + 0.5 * Math.sin(frame * 0.16);

  if (vertical) {
    return (
      <svg viewBox="0 0 920 920" style={{ width: "100%", height: "100%" }}>
        <SvgLabelPill
          x={460}
          y={58}
          text={mode === "oxygen_wall" ? "SAME WATER — TWO OPPOSITE FATES" : "CNR 2016 CORE LAB: THE WATER SKELETON"}
          subtext={mode === "oxygen_wall" ? "OXYGEN LEVEL DECIDES WHETHER TIMBER DIES" : "WOOD DID NOT PETRIFY INTO SOLID STONE"}
          tone={mode === "oxygen_wall" ? "crimson" : "cyan"}
          fontSize={22}
          subFontSize={15}
        />

        {mode === "oxygen_wall" ? (
          <g>
            {/* Top half: Open Oxygenated Canal */}
            <rect x={60} y={136} width={800} height={310} rx={10} fill="rgba(56,189,248,0.18)" stroke="#7DD3FC" strokeWidth={2.2} />
            <SvgLabelPill x={275} y={188} text="OPEN CANAL WATER" subtext="O2 > 6 mg/L · SHIPWORMS + FUNGI" tone="crimson" fontSize={17} subFontSize={13} />
            {/* Chewed hollow mooring pole */}
            <rect x={580} y={168} width={116} height={246} rx={8} fill="rgba(217,155,38,0.32)" stroke="#FFFFFF" strokeWidth={2.4} />
            {[
              [606, 206, 15],
              [648, 224, 19],
              [622, 266, 22],
              [664, 294, 16],
              [612, 336, 20],
              [654, 366, 18],
            ].map(([cx, cy, r], i) => (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={r * Math.min(1, prog * 1.4)}
                fill={V10_COLORS.crimsonPillBg}
                stroke="#FFFFFF"
                strokeWidth={1.6}
              />
            ))}
            <SvgLabelPill x={275} y={334} text="FAILS IN 18–24 MONTHS" subtext="BORED HOLLOW LIKE DRIFTWOOD" tone="crimson" fontSize={18} subFontSize={13} />

            {/* Bottom half: Sealed Anoxic Mud */}
            <rect x={60} y={482} width={800} height={352} rx={10} fill="rgba(10,31,58,0.82)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
            <SvgLabelPill x={275} y={542} text="SEALED LAGOON MUD" subtext="O2 < 0.2 mg/L · ANOXIC ZONE" tone="brass" fontSize={17} subFontSize={13} />
            {/* Intact submerged palace pile */}
            <rect x={580} y={524} width={116} height={272} rx={8} fill="rgba(139,100,62,0.52)" stroke={V10_COLORS.brass} strokeWidth={2.8} />
            <line x1={614} y1={536} x2={614} y2={784} stroke="rgba(245,200,75,0.45)" strokeWidth={2} />
            <line x1={658} y1={536} x2={658} y2={784} stroke="rgba(245,200,75,0.45)" strokeWidth={2} />
            <SvgLabelPill x={275} y={692} text="STANDS 600–1,000 YEARS" subtext="SHIPWORMS & FUNGI SUFFOCATE" tone="cyan" fontSize={18} subFontSize={13} />
          </g>
        ) : (
          <g>
            {/* Top box: Bacteria hollowed cell walls filled with pressurized water */}
            <rect x={60} y={136} width={800} height={340} rx={10} fill="rgba(10,31,58,0.74)" stroke="#38BDF8" strokeWidth={2.4} />
            <SvgLabelPill x={460} y={186} text="IN WATERLOGGED MUD: HYDRAULIC SKELETON" subtext="BACTERIA ATE CELLULOSE — WATER CARRIES THE LOAD" tone="cyan" fontSize={18} subFontSize={13} />
            {/* 4x2 grid of swollen water-filled wood cells */}
            {Array.from({ length: 4 }, (_, c) =>
              Array.from({ length: 2 }, (_, r) => {
                const cx = 190 + c * 180;
                const cy = 286 + r * 112;
                return (
                  <g key={`${c}-${r}`}>
                    <rect x={cx - 64} y={cy - 42} width={128} height={84} rx={16} fill="rgba(56,189,248,0.34)" stroke={V10_COLORS.brass} strokeWidth={4} />
                    <circle cx={cx} cy={cy} r={18 + shimmer * 4} fill="rgba(125,211,252,0.55)" />
                    <SvgHaloText x={cx} y={cy} text="H2O" fontSize={15} fill="#FFFFFF" />
                  </g>
                );
              }),
            )}

            {/* Bottom box: Exposed to air -> collapses */}
            <rect x={60} y={510} width={800} height={328} rx={10} fill="rgba(10,31,58,0.82)" stroke={V10_COLORS.crimsonPillBg} strokeWidth={2.6} />
            <SvgLabelPill x={460} y={562} text="IF DRAINED TO AIR: −80 TO −90% STRENGTH" subtext="HOLLOW CELLS SHRINK & CRUMPLE LIKE WET CARDBOARD" tone="crimson" fontSize={18} subFontSize={13} />
            {Array.from({ length: 4 }, (_, c) => {
              const cx = 190 + c * 180;
              const sq = 1 - prog * 0.42;
              return (
                <path
                  key={c}
                  d={`M ${cx - 56} ${718 - 36 * sq} Q ${cx} ${718 - 10 * sq} ${cx + 56} ${718 - 36 * sq} L ${cx + 46} ${718 + 36 * sq} Q ${cx} ${718 + 10 * sq} ${cx - 46} ${718 + 36 * sq} Z`}
                  fill="rgba(217,30,54,0.28)"
                  stroke="#FFFFFF"
                  strokeWidth={2.4}
                />
              );
            })}
            <SvgLabelPill x={460} y={796} text="ONE-THIRD ORIGINAL DENSITY · MUST STAY WET" tone="brass" fontSize={17} />
          </g>
        )}
      </svg>
    );
  }

  // 16:9 Canonical 1240x640 ViewBox
  return (
    <svg viewBox="0 0 1240 640" style={{ width: "100%", height: "100%" }}>
      {mode === "oxygen_wall" ? (
        <g>
          {/* Left Panel: Open Canal Water (O2 > 6 mg/L) */}
          <rect x={48} y={52} width={546} height={536} rx={10} fill="rgba(56,189,248,0.16)" stroke="#7DD3FC" strokeWidth={2.2} />
          <SvgLabelPill x={321} y={98} text="OPEN CANAL WATER · O2 > 6 mg/L" subtext="MOORING POSTS (BRICOLE)" tone="crimson" fontSize={17} subFontSize={13} />

          {/* Rotting oak post */}
          <rect x={261} y={156} width={120} height={310} rx={8} fill="rgba(217,155,38,0.34)" stroke="#FFFFFF" strokeWidth={2.6} />
          {[
            [292, 198, 16],
            [342, 224, 21],
            [308, 272, 23],
            [350, 316, 18],
            [294, 362, 22],
            [340, 408, 19],
          ].map(([cx, cy, r], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={r * Math.min(1, prog * 1.4)}
              fill={V10_COLORS.crimsonPillBg}
              stroke="#FFFFFF"
              strokeWidth={1.6}
            />
          ))}
          <SvgLabelPill x={144} y={310} text="SHIPWORMS" subtext="TEREDO NAVALIS" tone="crimson" fontSize={16} subFontSize={12} padX={18} padY={10} />
          <SvgLabelPill x={498} y={310} text="WHITE-ROT" subtext="AEROBIC FUNGI" tone="crimson" fontSize={16} subFontSize={12} padX={18} padY={10} />
          <SvgLabelPill x={321} y={528} text="DESTROYED IN 18–24 MONTHS" tone="crimson" fontSize={18} />

          {/* Center vertical mud-seal boundary */}
          <line x1={620} y1={52} x2={620} y2={588} stroke={V10_COLORS.brass} strokeWidth={3} strokeDasharray="10 7" />

          {/* Right Panel: Sealed Anoxic Lagoon Mud (O2 < 0.2 mg/L) */}
          <rect x={646} y={52} width={546} height={536} rx={10} fill="rgba(10,31,58,0.82)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
          <SvgLabelPill x={919} y={98} text="SEALED LAGOON MUD · O2 < 0.2 mg/L" subtext="PALAZZO FOUNDATION PILES" tone="brass" fontSize={17} subFontSize={13} />

          {/* Intact submerged timber pile */}
          <rect x={859} y={156} width={120} height={310} rx={8} fill="rgba(139,100,62,0.52)" stroke={V10_COLORS.brass} strokeWidth={2.8} />
          {[886, 919, 952].map((gx) => (
            <line key={gx} x1={gx} y1={168} x2={gx} y2={454} stroke="rgba(245,200,75,0.42)" strokeWidth={2} />
          ))}
          <SvgLabelPill x={748} y={310} text="0 FUNGI" subtext="SUFFOCATED" tone="cyan" fontSize={16} subFontSize={12} padX={18} padY={10} />
          <SvgLabelPill x={1090} y={310} text="0 SHIPWORMS" subtext="SEALED OUT" tone="cyan" fontSize={16} subFontSize={12} padX={18} padY={10} />
          <SvgLabelPill x={919} y={528} text="LOAD-BEARING FOR 600–1,000 YEARS" tone="brass" fontSize={18} />
        </g>
      ) : (
        <g>
          {/* Left: CNR 2016 + Padua/TU Delft 2025 Core Reality (Wet Hydraulic Skeleton) */}
          <rect x={48} y={52} width={556} height={536} rx={10} fill="rgba(10,31,58,0.78)" stroke="#38BDF8" strokeWidth={2.4} />
          <SvgLabelPill x={326} y={96} text="UNDERGROUND: WATER-FILLED CELLS" subtext="CNR 2016 & PADUA / TU DELFT 2025 CORES" tone="cyan" fontSize={16} subFontSize={12} />

          {/* PALACE WEIGHT pill parked >=30px ABOVE all 3 downward load arrows */}
          <SvgLabelPill x={326} y={154} text="PALACE WEIGHT" tone="brass" fontSize={15} padX={16} padY={6} />
          {[166, 326, 486].map((ax) => (
            <ForceVector key={ax} x1={ax} y1={186} x2={ax} y2={232} label="" startFrame={8} />
          ))}

          {/* 3x2 grid of microscopic wood tracheids filled with pressurized water */}
          {Array.from({ length: 3 }, (_, c) =>
            Array.from({ length: 2 }, (_, r) => {
              const cx = 166 + c * 160;
              const cy = 286 + r * 116;
              return (
                <g key={`${c}-${r}`}>
                  <rect x={cx - 58} y={cy - 40} width={116} height={80} rx={16} fill="rgba(56,189,248,0.32)" stroke={V10_COLORS.brass} strokeWidth={4} />
                  <circle cx={cx} cy={cy} r={18 + shimmer * 4} fill="rgba(125,211,252,0.52)" />
                  <SvgHaloText x={cx} y={cy} text="H2O" fontSize={15} fill="#FFFFFF" />
                </g>
              );
            }),
          )}
          <SvgLabelPill x={326} y={528} text="INCOMPRESSIBLE WATER CARRIES LOAD" subtext="BACTERIA ATE CELLULOSE · WATER HOLDS SHAPE" tone="brass" fontSize={15} subFontSize={12} />

          {/* Right: Drained / Air Exposure Failure */}
          <rect x={636} y={52} width={556} height={536} rx={10} fill="rgba(10,31,58,0.82)" stroke={V10_COLORS.crimsonPillBg} strokeWidth={2.4} />
          <SvgLabelPill x={914} y={96} text="EXPOSED TO AIR: COLLAPSE HAZARD" subtext="NOT PETRIFIED STONE — −80 TO −90% DRY STRENGTH" tone="crimson" fontSize={16} subFontSize={12} />

          {Array.from({ length: 3 }, (_, c) =>
            Array.from({ length: 2 }, (_, r) => {
              const cx = 754 + c * 160;
              const cy = 286 + r * 116;
              const sq = 1 - prog * 0.45;
              return (
                <g key={`${c}-${r}`}>
                  <path
                    d={`M ${cx - 52} ${cy - 36 * sq} Q ${cx} ${cy - 8 * sq} ${cx + 52} ${cy - 36 * sq} L ${cx + 42} ${cy + 36 * sq} Q ${cx} ${cy + 8 * sq} ${cx - 42} ${cy + 36 * sq} Z`}
                    fill="rgba(217,30,54,0.28)"
                    stroke="#FFFFFF"
                    strokeWidth={2.4}
                  />
                  <SvgHaloText x={cx} y={cy} text="AIR" fontSize={13} fill="#FFFFFF" />
                </g>
              );
            }),
          )}
          <SvgLabelPill x={914} y={528} text="1/3 ORIGINAL DENSITY · CRUSHES IF DRIED" subtext="VENICE SURVIVES ONLY WHILE MUD STAYS WET" tone="crimson" fontSize={15} subFontSize={12} />
        </g>
      )}
    </svg>
  );
};

/**
 * SIM 3: RialtoArchThrustSim (Ch04 / Short2)
 * Mode "vertical_shear": Why straight vertical piles bend & fail under a flat 28m stone arch's sideways thrust.
 * Mode "stepped_angled": Antonio da Ponte's 1591 12,000 elm & larch piles + stepped rafts angled perpendicular to arch thrust.
 */
export const RialtoArchThrustSim: React.FC<{
  mode: "vertical_shear" | "stepped_angled";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const prog = interpolate(frame, [4, Math.min(72, Math.max(24, durationInFrames - 10))], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const bend = mode === "vertical_shear" ? prog * 28 : 0;

  if (vertical) {
    return (
      <svg viewBox="0 0 920 920" style={{ width: "100%", height: "100%" }}>
        <SvgLabelPill
          x={460}
          y={58}
          text={mode === "vertical_shear" ? "NAIVE VERTICAL PILES: SHEAR FAILURE" : "DA PONTE'S 1591 STEPPED THRUST LOCK"}
          subtext={mode === "vertical_shear" ? "FLAT 28 m ARCH KICKS OUTWARD SIDEWAYS" : "6,000 EAST + 6,000 WEST = 12,000 LOGS"}
          tone={mode === "vertical_shear" ? "crimson" : "brass"}
          fontSize={22}
          subFontSize={15}
        />

        {/* Canal water & banks */}
        <rect x={60} y={404} width={800} height={116} fill="rgba(56,189,248,0.20)" />
        <rect x={60} y={520} width={800} height={324} fill="rgba(10,31,58,0.72)" />

        {/* Single flat 28m Istrian stone arch */}
        <path
          d="M 186 436 Q 460 228 734 436 L 734 362 Q 460 156 186 362 Z"
          fill="rgba(248,250,253,0.26)"
          stroke="#FFFFFF"
          strokeWidth={3}
        />
        <DimensionLine x1={210} y1={218} x2={710} y2={218} label="28 m SINGLE ARCH SPAN" side="above" offset={14} startFrame={6} />

        {/* Outward thrust arrows along arch line (labels floated cleanly above arch) */}
        <ForceVector x1={328} y1={314} x2={156} y2={460} label="" accent={mode === "vertical_shear"} startFrame={10} />
        <ForceVector x1={592} y1={314} x2={764} y2={460} label="" accent={mode === "vertical_shear"} startFrame={10} />
        <SvgLabelPill x={176} y={272} text="OUTWARD KICK" tone={mode === "vertical_shear" ? "crimson" : "cyan"} fontSize={18} padX={14} padY={7} />
        <SvgLabelPill x={744} y={272} text="OUTWARD KICK" tone={mode === "vertical_shear" ? "crimson" : "cyan"} fontSize={18} padX={14} padY={7} />

        {/* East & West Bank Pile Foundations */}
        {[-1, 1].map((side) => {
          const baseX = side === -1 ? 168 : 752;
          return (
            <g key={side}>
              {/* Rising stepped tiers of vertical elm piles + horizontal larch rafts + tilted stone springing course */}
              {mode === "stepped_angled" ? (
                <g>
                  {[0, 1, 2].map((tier) => {
                    const tx = baseX + side * (tier - 1) * 58;
                    const ty = 468 - tier * 26;
                    return (
                      <g key={tier}>
                        {/* Horizontal larch raft step */}
                        <rect x={tx - 28} y={ty} width={56} height={20} rx={2} fill="rgba(245,200,75,0.44)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
                        {/* Vertical elm piles driven straight down under each rising step */}
                        <rect x={tx - 20} y={ty + 20} width={14} height={175} rx={2} fill="rgba(217,155,38,0.46)" stroke="#FFFFFF" strokeWidth={1.6} />
                        <rect x={tx + 6} y={ty + 20} width={14} height={175} rx={2} fill="rgba(217,155,38,0.46)" stroke="#FFFFFF" strokeWidth={1.6} />
                      </g>
                    );
                  })}
                  {/* Tilted Istrian stone springing courses perpendicular to arch thrust */}
                  <g transform={`translate(${baseX - side * 12}, 434) rotate(${side * 26})`}>
                    <rect x={-72} y={-16} width={144} height={28} rx={3} fill="rgba(248,250,253,0.34)" stroke="#FFFFFF" strokeWidth={2.4} />
                  </g>
                </g>
              ) : (
                <g>
                  <rect x={baseX - 90} y={454} width={180} height={28} rx={3} fill="rgba(217,30,54,0.34)" stroke="#FFFFFF" strokeWidth={2.2} />
                  {[-68, -34, 0, 34, 68].map((px, pi) => (
                    <path
                      key={pi}
                      d={`M ${baseX + px} 482 Q ${baseX + px + side * bend} 576 ${baseX + px + side * bend * 0.4} 676`}
                      fill="none"
                      stroke={V10_COLORS.crimsonPillBg}
                      strokeWidth={14}
                      strokeLinecap="round"
                    />
                  ))}
                </g>
              )}
            </g>
          );
        })}

        <SvgLabelPill
          x={460}
          y={776}
          text={mode === "vertical_shear" ? "SCAMOZZI'S WARNING: BANKS SLIDE APART" : "RISING STEPPED TIERS + TILTED STONE BASE"}
          subtext={mode === "vertical_shear" ? "SINGLE ROW BENDS LIKE MATCHSTICKS" : "STILL STANDING 435+ YEARS LATER"}
          tone={mode === "vertical_shear" ? "crimson" : "brass"}
          fontSize={18}
          subFontSize={14}
        />
      </svg>
    );
  }

  // 16:9 Canonical 1240x640 ViewBox
  return (
    <svg viewBox="0 0 1240 640" style={{ width: "100%", height: "100%" }}>
      {/* Grand Canal water + mud strata */}
      <rect x={44} y={248} width={1152} height={92} fill="rgba(56,189,248,0.18)" />
      <line x1={44} y1={248} x2={1196} y2={248} stroke="#7DD3FC" strokeWidth={2.2} strokeDasharray="10 6" />
      <rect x={44} y={340} width={1152} height={254} fill="rgba(10,31,58,0.72)" stroke="rgba(248,250,253,0.22)" strokeWidth={1.6} />

      {/* Rialto Single 28m Stone Arch (48m total length) */}
      <path
        d="M 320 310 Q 620 124 920 310 L 920 236 Q 620 56 320 236 Z"
        fill="rgba(248,250,253,0.26)"
        stroke="#FFFFFF"
        strokeWidth={3}
      />
      {/* Central arcade roof silhouette */}
      <path d="M 556 142 L 620 96 L 684 142 Z" fill="rgba(245,200,75,0.24)" stroke={V10_COLORS.brass} strokeWidth={2.2} />
      <DimensionLine x1={328} y1={84} x2={912} y2={84} label="28 m ARCH · 48 m BRIDGE" side="above" offset={14} startFrame={6} />

      {/* Thrust line vectors (ARCH THRUST pills parked cleanly in open sky clear of vectors) */}
      <DrawOnPath d="M 620 162 Q 450 202 310 312" startFrame={8} durFrames={22} weight="hero" color={mode === "vertical_shear" ? V10_COLORS.crimsonPillBg : V10_COLORS.brass} />
      <DrawOnPath d="M 620 162 Q 790 202 930 312" startFrame={8} durFrames={22} weight="hero" color={mode === "vertical_shear" ? V10_COLORS.crimsonPillBg : V10_COLORS.brass} />
      <ForceVector x1={454} y1={212} x2={288} y2={302} label="" accent={mode === "vertical_shear"} startFrame={12} />
      <ForceVector x1={786} y1={212} x2={952} y2={302} label="" accent={mode === "vertical_shear"} startFrame={12} />
      <SvgLabelPill x={244} y={148} text="ARCH THRUST" tone={mode === "vertical_shear" ? "crimson" : "cyan"} fontSize={15} padX={14} padY={6} />
      <SvgLabelPill x={996} y={148} text="ARCH THRUST" tone={mode === "vertical_shear" ? "crimson" : "cyan"} fontSize={15} padX={14} padY={6} />

      {/* East & West Bank Foundations */}
      {[-1, 1].map((side) => {
        const baseX = side === -1 ? 248 : 992;
        return (
          <g key={side}>
            {mode === "stepped_angled" ? (
              <g>
                {[0, 1, 2].map((tier) => {
                  const tx = baseX + side * (tier - 1) * 76;
                  const ty = 342 - tier * 24;
                  return (
                    <g key={tier}>
                      {/* Horizontal larch raft step */}
                      <rect x={tx - 36} y={ty} width={72} height={22} rx={2} fill="rgba(245,200,75,0.44)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
                      {/* Vertical elm piles driven straight down under rising step */}
                      <rect x={tx - 26} y={ty + 22} width={16} height={172} rx={2} fill="rgba(217,155,38,0.46)" stroke="#FFFFFF" strokeWidth={1.6} />
                      <rect x={tx + 10} y={ty + 22} width={16} height={172} rx={2} fill="rgba(217,155,38,0.46)" stroke="#FFFFFF" strokeWidth={1.6} />
                    </g>
                  );
                })}
                {/* Tilted Istrian stone base courses perpendicular to arch thrust */}
                <g transform={`translate(${baseX - side * 14}, 304) rotate(${side * 24})`}>
                  <rect x={-96} y={-16} width={192} height={28} rx={3} fill="rgba(248,250,253,0.34)" stroke="#FFFFFF" strokeWidth={2.4} />
                </g>
              </g>
            ) : (
              <g>
                <rect x={baseX - 114} y={316} width={228} height={30} rx={3} fill="rgba(217,30,54,0.34)" stroke="#FFFFFF" strokeWidth={2.2} />
                {[-88, -44, 0, 44, 88].map((px, pi) => (
                  <path
                    key={pi}
                    d={`M ${baseX + px} 346 Q ${baseX + px + side * bend} 436 ${baseX + px + side * bend * 0.4} 524`}
                    fill="none"
                    stroke={V10_COLORS.crimsonPillBg}
                    strokeWidth={15}
                    strokeLinecap="round"
                  />
                ))}
              </g>
            )}
          </g>
        );
      })}

      {/* Bottom central callout pills */}
      <SvgLabelPill
        x={620}
        y={426}
        text={mode === "vertical_shear" ? "FLAT ROW SHEARS SIDEWAYS" : "6,000 WEST + 6,000 EAST = 12,000 PILES"}
        subtext={mode === "vertical_shear" ? "OUTWARD STONE THRUST PUSHES MUD BANKS APART" : "RISING STEPPED VERTICAL TIERS + TILTED STONE BASE"}
        tone={mode === "vertical_shear" ? "crimson" : "brass"}
        fontSize={17}
        subFontSize={13}
      />
      <SvgLabelPill
        x={620}
        y={542}
        text={mode === "vertical_shear" ? "1444 & 1524 WOODEN BRIDGES COLLAPSED HERE" : "ANTONIO DA PONTE (1591) · ZERO COLLAPSE IN 435+ YEARS"}
        tone="navy"
        fontSize={15}
      />
    </svg>
  );
};

/**
 * SIM 4: GroundwaterSubsidenceMoseSim (Ch05 / Ch06)
 * Mode "marghera_pumping": 1950-1970 Porto Marghera artesian pumping squeezing aquitard clay (-12 cm + -12 cm = -24 cm total) + 1966 194 cm Acqua Granda overtopping Istrian stone.
 * Mode "mose_buoyancy": MOSE 78 air-lifted gates across 3 inlets (Oct 2020: 130 cm Adriatic - 70 cm lagoon = 60 cm wall held back, rated to 3.0 m).
 */
export const GroundwaterSubsidenceMoseSim: React.FC<{
  mode: "marghera_pumping" | "mose_buoyancy";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const prog = interpolate(frame, [4, Math.min(76, Math.max(24, durationInFrames - 10))], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });

  if (vertical) {
    return (
      <svg viewBox="0 0 920 920" style={{ width: "100%", height: "100%" }}>
        <SvgLabelPill
          x={460}
          y={58}
          text={mode === "marghera_pumping" ? "1950–1970 MARGHERA PUMPING COLLAPSE" : "MOSE: 78 COMPRESSED-AIR BUOYANT GATES"}
          subtext={mode === "marghera_pumping" ? "−12 cm PUMPING + −12 cm SEA/SETTLE = −24 cm" : "OCT 2020: 130 cm SEA VS 70 cm LAGOON"}
          tone={mode === "marghera_pumping" ? "crimson" : "brass"}
          fontSize={21}
          subFontSize={14}
        />
        {mode === "marghera_pumping" ? (
          <g>
            {/* Sinking city surface + rising water over Istrian stone */}
            <rect x={60} y={136} width={800} height={690} rx={10} fill="rgba(10,31,58,0.68)" stroke="rgba(248,250,253,0.32)" strokeWidth={2} />
            <rect x={60} y={248 - prog * 54} width={800} height={152 + prog * 54} fill="rgba(56,189,248,0.24)" />
            {/* Palazzo sinking by prog * 44px */}
            <g transform={`translate(0, ${prog * 44})`}>
              <rect x={280} y={162} width={360} height={116} rx={4} fill="rgba(217,30,54,0.32)" stroke="#FFFFFF" strokeWidth={2.4} />
              <rect x={262} y={278} width={396} height={46} rx={3} fill="rgba(248,250,253,0.30)" stroke="#FFFFFF" strokeWidth={2.4} />
              <SvgHaloText x={460} y={222} text="BRICK WALL SOAKS SALT" fontSize={16} fill="#FFFFFF" />
              <SvgHaloText x={460} y={302} text="ISTRIAN BELT SUBMERGED" fontSize={15} fill="#FFFFFF" />
            </g>
            {/* Crushed clay aquitard sponge */}
            <rect x={110} y={482 + prog * 46} width={700} height={132 - prog * 54} rx={8} fill="rgba(245,200,75,0.24)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
            <SvgHaloText x={460} y={546 + prog * 18} text="CLAY AQUITARD SQUEEZED PERMANENTLY FLAT" fontSize={16} fill={V10_COLORS.brass} />
            <SvgLabelPill x={460} y={760} text="1966 ACQUA GRANDA: 194 cm FLOOD" subtext="SAN MARCO NOW FLOODS AT 80 cm" tone="crimson" fontSize={18} subFontSize={14} />
          </g>
        ) : (
          <g>
            <rect x={60} y={136} width={800} height={690} rx={10} fill="rgba(10,31,58,0.72)" stroke="#38BDF8" strokeWidth={2.2} />
            {/* High Adriatic Sea left vs Calm Lagoon right */}
            <rect x={60} y={262} width={400} height={340} fill="rgba(56,189,248,0.30)" />
            <rect x={460} y={388} width={400} height={214} fill="rgba(14,165,233,0.18)" />
            {/* Seabed caisson */}
            <rect x={260} y={602} width={400} height={74} rx={4} fill="rgba(139,166,198,0.4)" stroke="#FFFFFF" strokeWidth={2.2} />
            {/* Pivoting yellow MOSE gate */}
            <g transform={`translate(390, 602) rotate(${-10 - prog * 36})`}>
              <rect x={0} y={-44} width={280} height={44} rx={5} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2.6} />
            </g>
            <SvgLabelPill x={240} y={224} text="ADRIATIC: 130 cm" tone="crimson" fontSize={18} />
            <SvgLabelPill x={675} y={346} text="SAN MARCO: 70 cm" tone="cyan" fontSize={18} />
            <SvgLabelPill x={460} y={760} text="30 MIN AIR LIFT · 60 cm WALL HELD BACK" subtext="RATED TO 3.0 m SURGE · 150+ CLOSURES" tone="brass" fontSize={18} subFontSize={14} />
          </g>
        )}
      </svg>
    );
  }

  // 16:9 Canonical 1240x640 ViewBox
  return (
    <svg viewBox="0 0 1240 640" style={{ width: "100%", height: "100%" }}>
      {mode === "marghera_pumping" ? (
        <g>
          {/* Waterline rising above sunken Istrian stone */}
          <rect x={44} y={142 - prog * 34} width={1152} height={154 + prog * 34} fill="rgba(56,189,248,0.22)" />
          <line x1={44} y1={142 - prog * 34} x2={1196} y2={142 - prog * 34} stroke="#7DD3FC" strokeWidth={2.6} strokeDasharray="10 6" />

          {/* Upper Lagoon Silt + Venetian Palazzo sinking downward */}
          <rect x={44} y={296} width={1152} height={116} fill="rgba(10,31,58,0.68)" />
          <g transform={`translate(0, ${prog * 32})`}>
            <rect x={164} y={64} width={356} height={106} rx={4} fill="rgba(217,30,54,0.34)" stroke="#FFFFFF" strokeWidth={2.4} />
            <rect x={148} y={170} width={388} height={46} rx={3} fill="rgba(248,250,253,0.30)" stroke="#FFFFFF" strokeWidth={2.4} />
            <SvgHaloText x={342} y={118} text="POROUS TERRACOTTA BRICK" fontSize={15} fill="#FFFFFF" />
            <SvgHaloText x={342} y={194} text="ISTRIAN LIMESTONE OVERTOPPED" fontSize={14} fill="#FFFFFF" />
          </g>

          {/* Deep Clay Aquitard compressing irreversibly */}
          <rect x={44} y={412 + prog * 34} width={1152} height={104 - prog * 46} fill="rgba(245,200,75,0.22)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
          <SvgHaloText x={360} y={462 + prog * 12} text="CLAY AQUITARD COMPACTED PERMANENTLY (−12 cm)" fontSize={15} fill={V10_COLORS.brass} />

          {/* Deep Sandy Aquifer + Porto Marghera Extraction Well Pipe on Right */}
          <rect x={44} y={516 - prog * 12} width={1152} height={88 + prog * 12} fill="rgba(14,165,233,0.24)" stroke="#38BDF8" strokeWidth={2} />
          <rect x={966} y={76} width={28} height={496} fill="rgba(248,250,253,0.24)" stroke="#FFFFFF" strokeWidth={2.4} />
          <ForceVector x1={980} y1={520} x2={980} y2={220} label="MARGHERA PUMPING" accent startFrame={10} labelPlacement="tip" />

          {/* Right telemetry stack */}
          <SvgLabelPill x={764} y={168} text="1966 ACQUA GRANDA: 194 cm" subtext="SALT CRYSTALS BURST BRICK FACES" tone="crimson" fontSize={16} subFontSize={12} />
          <SvgLabelPill x={764} y={356} text="12 cm PUMPING + 12 cm SEA/SETTLE" subtext="= 24 cm PERMANENT ELEVATION LOSS" tone="brass" fontSize={16} subFontSize={12} />
          <SvgLabelPill x={342} y={562} text="DEEP ARTESIAN AQUIFER DEPRESSURIZED (1950–1970)" tone="cyan" fontSize={15} />
        </g>
      ) : (
        <g>
          {/* Left: High Adriatic Storm Surge (130 cm -> rated 300 cm) */}
          <rect x={44} y={128} width={576} height={352} fill="rgba(56,189,248,0.28)" />
          <line x1={44} y1={128} x2={620} y2={128} stroke="#BAE6FD" strokeWidth={3} strokeDasharray="10 6" />
          {/* Right: Protected Venice Lagoon (70 cm) */}
          <rect x={620} y={272} width={576} height={208} fill="rgba(14,165,233,0.16)" />
          <line x1={620} y1={272} x2={1196} y2={272} stroke="#7DD3FC" strokeWidth={2.4} strokeDasharray="8 6" />

          {/* Concrete Seabed Housing & 19m Piles */}
          <rect x={44} y={480} width={1152} height={124} fill="rgba(10,31,58,0.82)" />
          <rect x={410} y={462} width={420} height={66} rx={4} fill="rgba(139,166,198,0.42)" stroke="#FFFFFF" strokeWidth={2.4} />
          {[452, 560, 680, 788].map((px) => (
            <rect key={px} x={px - 10} y={528} width={20} height={74} fill="rgba(139,166,198,0.55)" stroke="#E2ECF7" strokeWidth={1.6} />
          ))}

          {/* Pivoting Yellow Hollow Steel MOSE Flap Gate */}
          <g transform={`translate(520, 466) rotate(${-8 - prog * 37})`}>
            <rect x={0} y={-48} width={356} height={48} rx={6} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2.8} />
            <SvgHaloText x={178} y={-24} text="COMPRESSED AIR BUOYANCY" fontSize={14} fill="#0A1F3A" haloColor="#F5C84B" haloWidth={2} />
          </g>
          {/* 42-ton Steel Hinge Pin */}
          <circle cx={520} cy={466} r={18} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2.6} />

          {/* Dimension line for 60cm held wall */}
          <DimensionLine x1={380} y1={128} x2={380} y2={272} label="60 cm HELD WALL" side="left" offset={16} startFrame={12} />

          <SvgLabelPill x={224} y={84} text="ADRIATIC SURGE: 130 cm" subtext="RATED UP TO 3.0 m TIDE" tone="crimson" fontSize={16} subFontSize={12} />
          <SvgLabelPill x={976} y={208} text="SAN MARCO HELD AT 70 cm" subtext="OCT 3, 2020 FIRST LIVE CLOSURE" tone="cyan" fontSize={16} subFontSize={12} />
          <SvgLabelPill x={968} y={396} text="78 GATES · 30 MIN AIR LIFT" subtext="15 MIN LOWER · 150+ CLOSURES" tone="brass" fontSize={16} subFontSize={12} />
          <SvgLabelPill x={220} y={554} text="42-TON HINGES · 19 m CONCRETE PILES" tone="navy" fontSize={14} />
        </g>
      )}
    </svg>
  );
};
