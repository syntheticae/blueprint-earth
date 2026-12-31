import React from "react";
import {
  DimensionLine,
  DrawOnPath,
  ForceVector,
  V10_COLORS,
  V10_FONTS,
  type SpecimenStage,
} from "../../components/v10";

export const EP19_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "bloom", label: "1970s BLOOD BLOOM", metric: "3.6 YR • 25.7M M³" },
  { id: "anoxia", label: "ANOXIC IRON FLIP", metric: "0 MG/L O₂ • P BOMB" },
  { id: "siphon", label: "1982 GRAVITY SIPHON", metric: "2,856 M • 300 L/S" },
  { id: "recovery", label: "ALPINE RECOVERY", metric: "294 KG/YR P EXPORT" },
];

/**
 * Longitudinal engineering cutaway of Lake Bled (2,120m span x 30.1m deep),
 * Bled Island central shoal, castle cliff, and the eastern shoreline sill dropping
 * 5.0m into the lower Jezernica outflow valley.
 */
export const renderEp19SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const isBloom = stageIndex === 0;
  const isAnoxia = stageIndex === 1;
  const isSiphon = stageIndex === 2;
  const isRecovery = stageIndex >= 3;

  // Water surface y=160, thermocline y=245, deepest floor y=412
  const flowPulse = (progress * 3) % 1;
  const topTint = isBloom
    ? "rgba(217, 30, 54, 0.34)"
    : isRecovery
      ? "rgba(56, 189, 248, 0.28)"
      : "rgba(96, 165, 250, 0.24)";
  const deepTint = isAnoxia
    ? "rgba(217, 30, 54, 0.38)"
    : isSiphon
      ? "rgba(15, 62, 126, 0.72)"
      : isRecovery
        ? "rgba(20, 86, 166, 0.56)"
        : "rgba(10, 45, 96, 0.68)";

  return (
    <svg viewBox="0 0 1200 500" style={{ width: "100%", height: "100%" }}>
      <defs>
        <pattern id="ep19LimestoneHatch" width="20" height="12" patternUnits="userSpaceOnUse">
          <line x1="0" y1="6" x2="12" y2="6" stroke="rgba(248,250,253,0.22)" strokeWidth="1.2" />
          <line x1="14" y1="11" x2="20" y2="11" stroke="rgba(248,250,253,0.14)" strokeWidth="1.0" />
        </pattern>
      </defs>

      {/* Sunlit Warm Upper Layer (0-8m) */}
      <path
        d="M 110 160 L 920 160 L 902 245 L 154 245 Z"
        fill={topTint}
        stroke="none"
      />

      {/* Cold Deep Hypolimnion Basin (8-30.1m) split into twin glacial pockets around Bled Island */}
      <path
        d="M 154 245 L 902 245 L 860 398 L 620 408 L 520 265 L 430 265 L 365 392 L 220 382 Z"
        fill={deepTint}
        stroke="none"
      />

      {/* Glacial Limestone Basin Bedrock Profile + Bled Island Shoal + Eastern Jezernica Valley Drop */}
      <path
        d="M 40 96 L 104 156 L 154 245 L 220 382 L 365 392 L 430 265 L 455 138 L 495 138 L 520 265 L 620 408 L 860 398 L 920 156 L 972 146 L 1030 226 L 1160 236 L 1160 472 L 40 472 Z"
        fill="rgba(10, 45, 96, 0.72)"
        stroke={V10_COLORS.line}
        strokeWidth={2.6}
      />
      <path
        d="M 40 96 L 104 156 L 154 245 L 220 382 L 365 392 L 430 265 L 455 138 L 495 138 L 520 265 L 620 408 L 860 398 L 920 156 L 972 146 L 1030 226 L 1160 236 L 1160 472 L 40 472 Z"
        fill="url(#ep19LimestoneHatch)"
      />

      {/* Bled Island Church Silhouette on Central Shoal */}
      <g transform="translate(475, 138)">
        <rect x={-16} y={-22} width={32} height={22} fill="rgba(248,250,253,0.18)" stroke={V10_COLORS.line} strokeWidth={2} />
        <rect x={-6} y={-56} width={12} height={34} fill="rgba(248,250,253,0.28)" stroke={V10_COLORS.line} strokeWidth={2} />
        <polygon points="-8,-56 8,-56 0,-74" fill={V10_COLORS.brass} stroke={V10_COLORS.line} strokeWidth={1.6} />
      </g>

      {/* Castle Cliff Silhouette on West/North Rim */}
      <g transform="translate(68, 96)">
        <rect x={-18} y={-26} width={36} height={26} fill="rgba(248,250,253,0.16)" stroke={V10_COLORS.line} strokeWidth={1.8} />
        <polygon points="-20,-26 -6,-26 -13,-40" fill={V10_COLORS.lineMuted} />
      </g>

      {/* Water Surface Datum Line (475m Elevation) */}
      <DrawOnPath d="M 106 160 L 920 160" startFrame={0} durFrames={18} weight="hero" color={V10_COLORS.line} />

      {/* Thermocline Density Wall (4C Barrier) */}
      <line
        x1={154}
        y1={245}
        x2={902}
        y2={245}
        stroke={isAnoxia ? V10_COLORS.crimsonPillBg : V10_COLORS.brass}
        strokeWidth={2.8}
        strokeDasharray="10 7"
      />

      {/* Surface / Layer Labels */}
      <text x={285} y={146} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.line}>
        475 M SURFACE · WARM 24°C LAYER
      </text>
      <text x={712} y={235} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.brass}>
        THERMOCLINE DENSITY LID (4°C FLOOR BELOW)
      </text>
      <text x={1082} y={292} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={12} fontWeight={700} fill={V10_COLORS.brass}>
        JEZERNICA VALLEY
      </text>

      {/* Stage 0: Surface Bloom Mats & Stagnant 3.6-Yr Turnover */}
      {isBloom && (
        <g>
          {[180, 260, 340, 560, 660, 770, 845].map((cx, i) => (
            <ellipse
              key={i}
              cx={cx + Math.sin(progress * Math.PI * 2 + i) * 10}
              cy={176 + (i % 2) * 12}
              rx={34}
              ry={9}
              fill={V10_COLORS.crimsonPillBg}
              opacity={0.86}
            />
          ))}
          <rect x={548} y={84} width={332} height={34} rx={4} fill={V10_COLORS.crimsonPillBg} />
          <text x={714} y={107} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
            BURGUNDY BLOOD ALGAE BLOOM
          </text>
          <DimensionLine x1={120} y1={438} x2={910} y2={438} label="2,120 M BASIN · 3.6 YR NATURAL TURNOVER" side="below" offset={18} startFrame={6} />
        </g>
      )}

      {/* Stage 1: Anoxic Sediment Iron-III -> Iron-II Phosphorus Release */}
      {isAnoxia && (
        <g>
          {/* Rising dissolved phosphorus particles cleanly positioned away from the crimson pill (y=320..356) */}
          {[242, 348, 565, 650, 755, 835].map((px, idx) => {
            const py = idx < 2 ? 380 - ((progress * 90 + idx * 32) % 96) : 302 - ((progress * 32 + idx * 14) % 38);
            return (
              <circle
                key={idx}
                cx={px}
                cy={py}
                r={6.5}
                fill={V10_COLORS.brass}
                stroke="#FFFFFF"
                strokeWidth={1.6}
              />
            );
          })}
          <rect x={556} y={322} width={296} height={36} rx={4} fill={V10_COLORS.crimsonPillBg} />
          <text x={704} y={345} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
            0.0 MG/L O₂ · FE(III) → FE(II)
          </text>
          <ForceVector x1={295} y1={376} x2={295} y2={264} label="PHOSPHORUS FLOOD" accent startFrame={8} />
          <DimensionLine x1={172} y1={160} x2={172} y2={398} label="30.1 M" side="left" offset={22} startFrame={6} />
        </g>
      )}

      {/* Stage 2 & 3: Twin 40cm Olszewski Steel Siphon Arching Over East Sill -> Jezernica Valley */}
      {(isSiphon || isRecovery) && (
        <g>
          {/* Submerged Twin 40cm Steel Siphon Line from 25.3m Deep Floor */}
          <DrawOnPath
            d="M 290 368 L 415 368 L 478 292 L 545 376 L 835 376 L 916 176 Q 948 134 984 156 L 1068 228"
            startFrame={0}
            durFrames={26}
            weight="hero"
            color={V10_COLORS.brass}
          />
          {/* Parallel lower twin pipe contour */}
          <path
            d="M 550 386 L 842 386 L 924 182 Q 954 143 986 164 L 1064 234"
            fill="none"
            stroke="#F8FAFD"
            strokeWidth={2.2}
            strokeDasharray="8 6"
          />
          {/* Animated Flow Beads traveling UP & OVER the low crest to Jezernica */}
          {[0, 0.25, 0.5, 0.75].map((off, idx) => {
            const p = (flowPulse + off) % 1;
            const bx = 560 + p * 490;
            const by = bx < 840 ? 376 : bx < 955 ? 376 - ((bx - 840) / 115) * 230 : 146 + ((bx - 955) / 105) * 82;
            return <circle key={idx} cx={bx} cy={by} r={6} fill="#FFFFFF" stroke={V10_COLORS.brass} strokeWidth={2} />;
          })}

          {/* Flared Intake Bell Mouths */}
          <polygon points="278,358 294,364 294,374 278,380" fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={1.6} />
          <polygon points="622,366 638,372 638,382 622,388" fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={1.6} />

          {/* Outfall Discharge Jet into Jezernica Stream */}
          <path
            d="M 1068 228 Q 1110 232 1136 266"
            fill="none"
            stroke="#38BDF8"
            strokeWidth={5}
            strokeLinecap="round"
            strokeDasharray="10 6"
          />

          {/* Crest Valve Callout & Head Dimension cleanly inside margins */}
          <circle cx={952} cy={146} r={9} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2.2} />
          <text x={985} y={114} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={14} fontWeight={700} fill={V10_COLORS.brass}>
            LOW CREST + BLEED VALVE
          </text>

          {isSiphon && (
            <>
              <ForceVector x1={715} y1={108} x2={715} y2={152} label="ATMOSPHERIC PUSH (96 KPA)" startFrame={8} />
              <DimensionLine x1={1044} y1={160} x2={1044} y2={228} label="5.0 M" side="right" offset={18} startFrame={10} />
              <text x={695} y={448} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
                25.3 M INTAKE · 40 CM STEEL · ZERO MOTORS
              </text>
            </>
          )}

          {isRecovery && (
            <>
              <rect x={490} y={76} width={352} height={36} rx={4} fill="rgba(10,45,96,0.92)" stroke={V10_COLORS.brass} strokeWidth={2} />
              <text x={666} y={100} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill={V10_COLORS.brass}>
                294 KG/YR PHOSPHORUS EXPORTED
              </text>
              <rect x={540} y={292} width={332} height={30} rx={4} fill="rgba(10,31,58,0.90)" stroke={V10_COLORS.line} strokeWidth={1.4} />
              <text x={706} y={312} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={13} fontWeight={700} fill="#FFFFFF">
                CLEAR TURQUOISE · THERMOCLINE INTACT
              </text>
              <DimensionLine x1={160} y1={438} x2={870} y2={438} label="7.17 MILLION M³/YR BOTTOM DRAIN · 1982–PRESENT" side="below" offset={18} startFrame={8} />
            </>
          )}
        </g>
      )}
    </svg>
  );
};
