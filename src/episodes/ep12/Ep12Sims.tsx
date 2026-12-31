import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * Ep12 Sim 1: WireSpinDehumidSim (Ch02 B04)
 * Animates 36,830 cold-drawn 5mm galvanized strands (1,960 MPa) sealed inside an airtight neoprene
 * sleeve while bone-dry air (<40% RH) purges through the cable core, blocking salt-fog corrosion.
 */
export const WireSpinDehumidSim: React.FC<{
  width?: number;
  height?: number;
  bare?: boolean;
}> = ({ width = 1080, height = 430, bare = true }) => {
  const frame = useCurrentFrame();
  const compact = width < 860;
  const pipeX0 = compact ? 52 : 92;
  const pipeX1 = width - (compact ? 52 : 92);
  const pipeW = pipeX1 - pipeX0;
  const cy = height * 0.52;
  const r = compact ? 58 : 74;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block", width: "100%", height: "auto" }}>
      {!bare && (
        <rect x={10} y={8} width={width - 20} height={height - 16} fill="rgba(9,14,24,0.88)" stroke="rgba(244,241,234,0.18)" strokeWidth={1.4} />
      )}
      {/* External hostile marine salt-mist droplets bouncing harmlessly off neoprene seal */}
      {[0.18, 0.36, 0.58, 0.78].map((t, idx) => {
        const px = pipeX0 + pipeW * t;
        const bounce = Math.abs(Math.sin((frame + idx * 14) * 0.09)) * 22;
        return (
          <g key={idx}>
            <line x1={px} y1={cy - r - 64} x2={px} y2={cy - r - 18 - bounce} stroke={EDITORIAL.signalCrimson} strokeWidth={2.5} strokeDasharray="6 5" />
            <circle cx={px} cy={cy - r - 18 - bounce} r={4.5} fill={EDITORIAL.crimsonText} />
          </g>
        );
      })}
      <text x={width * 0.5} y={cy - r - 76} textAnchor="middle" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={compact ? 11.5 : 13.5} fontWeight={700} letterSpacing={1.5}>
        95% MARINE SALT HUMIDITY BLOCKED BY AIRTIGHT NEOPRENE JACKET
      </text>

      {/* Outer airtight elastomer sleeve */}
      <rect x={pipeX0} y={cy - r} width={pipeW} height={r * 2} rx={10} fill="rgba(14,24,40,0.94)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={4} />

      {/* Parallel cold-drawn 5mm crystal-aligned steel wire rows */}
      {[-0.62, -0.31, 0, 0.31, 0.62].map((f, i) => (
        <line
          key={i}
          x1={pipeX0 + 16}
          y1={cy + f * r}
          x2={pipeX1 - 16}
          y2={cy + f * r}
          stroke="rgba(203,213,225,0.46)"
          strokeWidth={compact ? 5 : 6.5}
        />
      ))}

      {/* Pressurized dry air streams (<40% RH) flushing through micro-voids */}
      {[-0.46, -0.15, 0.15, 0.46].map((f, i) => (
        <line
          key={i}
          x1={pipeX0 + 24}
          y1={cy + f * r}
          x2={pipeX1 - 24}
          y2={cy + f * r}
          stroke="#38BDF8"
          strokeWidth={3.0}
          strokeDasharray="24 16"
          strokeDashoffset={-frame * (4.2 + (i % 2) * 0.8)}
          strokeOpacity={0.92}
        />
      ))}

      {/* Dry-air injection nozzle collar left + exhaust sensor right */}
      <rect x={pipeX0 - 10} y={cy - r - 12} width={34} height={r * 2 + 24} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.boneWhite} strokeWidth={1.8} />
      <rect x={pipeX1 - 24} y={cy - r - 12} width={34} height={r * 2 + 24} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.boneWhite} strokeWidth={1.8} />

      {/* Clean key telemetry strip beneath cutaway */}
      <text x={pipeX0} y={cy + r + 42} fill="#7DD3FC" fontFamily={FONTS.mono} fontSize={compact ? 11.5 : 14} fontWeight={700} letterSpacing={1.4}>
        DRY AIR PURGE: &lt; 40% RH
      </text>
      <text x={width * 0.5} y={cy + r + 42} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={compact ? 11.5 : 14} fontWeight={700} letterSpacing={1.4}>
        1,960 MPA COLD-DRAWN GRAINS
      </text>
      <text x={pipeX1} y={cy + r + 42} textAnchor="end" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={compact ? 11.5 : 14} fontWeight={700} letterSpacing={1.4}>
        100+ YR ZERO-RUST LIFE
      </text>
    </svg>
  );
};

/**
 * Ep12 Sim 2: CaissonSeismicFaultSim (Ch05 B03 & Teaser 2)
 * Animates the January 17, 1995 Kobe Magnitude 6.9 fault rupture shifting the south granite seabed
 * caisson +1.0 meter sideways (1,990m -> 1,991m) while 20 internal tower Tuned Mass Dampers counter-swing.
 */
export const CaissonSeismicFaultSim: React.FC<{
  width?: number;
  height?: number;
  bare?: boolean;
}> = ({ width = 1080, height = 430, bare = true }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const compact = width < 860;

  const ruptureProg = interpolate(frame, [20, Math.min(110, durationInFrames * 0.45)], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const quakeShake =
    frame >= 20 && frame <= 130
      ? Math.sin(frame * 1.15) * interpolate(frame, [20, 44, 130], [0, 7, 0], CLAMP)
      : 0;
  const shiftPx = ruptureProg * (compact ? 38 : 56);
  const tmdSwing = Math.sin(frame * 0.24) * (compact ? 14 : 20);
  const seaY = height * 0.58;
  const bedY = height * 0.78;
  const leftTowerX = width * 0.27;
  const rightTowerX = width * 0.68 + shiftPx;
  const spanM = (1990 + ruptureProg).toFixed(2);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block", width: "100%", height: "auto" }}>
      {!bare && (
        <rect x={10} y={8} width={width - 20} height={height - 16} fill="rgba(9,14,24,0.88)" stroke="rgba(244,241,234,0.18)" strokeWidth={1.4} />
      )}
      {/* Akashi Strait water volume */}
      <rect x={24} y={seaY} width={width - 48} height={bedY - seaY} fill="rgba(14,42,77,0.44)" />
      <line x1={24} y1={seaY} x2={width - 24} y2={seaY} stroke="#38BDF8" strokeWidth={2.2} strokeOpacity={0.75} />

      {/* Left granite bedrock plate (fixed Honshu side) */}
      <rect x={24} y={bedY} width={width * 0.44} height={height - bedY - 58} fill="rgba(42,48,58,0.92)" stroke="rgba(244,241,234,0.28)" strokeWidth={1.6} />

      {/* Right granite bedrock plate shifting permanently sideways along active fault */}
      <g transform={`translate(${shiftPx.toFixed(1)}, 0)`}>
        <rect x={width * 0.48} y={bedY} width={width * 0.44} height={height - bedY - 58} fill="rgba(54,44,48,0.92)" stroke={EDITORIAL.signalCrimson} strokeWidth={1.8} />
      </g>

      {/* Active glowing seismic fault rupture jagged fissure strictly terminating ABOVE footer pill */}
      <path
        d={`M ${width * 0.475} ${bedY - 4} L ${width * 0.466} ${bedY + 20} L ${width * 0.486} ${bedY + 38} L ${width * 0.474} ${height - 62}`}
        fill="none"
        stroke={EDITORIAL.signalCrimson}
        strokeWidth={3.5 + ruptureProg * 2}
      />

      {/* Left 283m Steel Tower + 60m Submerged Caisson */}
      <g transform={`translate(${leftTowerX + quakeShake * 0.4}, 0)`}>
        <rect x={-36} y={seaY + 6} width={72} height={bedY - seaY} fill="rgba(71,85,105,0.96)" stroke={EDITORIAL.boneWhite} strokeWidth={1.8} />
        <rect x={-14} y={76} width={28} height={seaY - 68} fill="rgba(30,45,68,0.96)" stroke={EDITORIAL.boneWhite} strokeWidth={2} />
        {/* Counter-swinging TMD pendulum block inside shaft */}
        <circle cx={tmdSwing * 0.45} cy={146} r={9} fill={EDITORIAL.oxidizedBrass} />
      </g>

      {/* Right 283m Steel Tower + 60m Submerged Caisson riding shifted south seabed */}
      <g transform={`translate(${rightTowerX - quakeShake * 0.45}, 0)`}>
        <rect x={-36} y={seaY + 6} width={72} height={bedY - seaY} fill="rgba(71,85,105,0.96)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
        <rect x={-14} y={76} width={28} height={seaY - 68} fill="rgba(30,45,68,0.96)" stroke={EDITORIAL.boneWhite} strokeWidth={2} />
        <circle cx={-tmdSwing * 0.45} cy={146} r={9} fill={EDITORIAL.oxidizedBrass} />
      </g>

      {/* Main suspension cables flexing safely across the stretched +1.0m gap */}
      <path
        d={`M 32 ${seaY - 12} Q ${leftTowerX * 0.55} ${seaY - 36} ${leftTowerX} 82 Q ${(leftTowerX + rightTowerX) * 0.5} ${seaY - 18} ${rightTowerX} 82 Q ${(rightTowerX + width) * 0.5} ${seaY - 36} ${width - 32} ${seaY - 12}`}
        fill="none"
        stroke={EDITORIAL.oxidizedBrass}
        strokeWidth={3.8}
      />

      {/* Live stretched-span caliper */}
      <line x1={leftTowerX} y1={52} x2={rightTowerX} y2={52} stroke={EDITORIAL.boneWhite} strokeWidth={2.2} />
      <rect x={(leftTowerX + rightTowerX) * 0.5 - 150} y={28} width={300} height={38} fill="rgba(14,42,77,0.96)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={1.5} />
      <text x={(leftTowerX + rightTowerX) * 0.5} y={53} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={compact ? 12 : 14.5} fontWeight={700}>
        SPAN: {spanM} M (+{(ruptureProg * 1.0).toFixed(2)} M)
      </text>

      {/* Clean non-overlapping footer pill strictly below seismic fault fissure */}
      <rect x={width * 0.5 - (compact ? 270 : 340)} y={height - 46} width={compact ? 540 : 680} height={32} fill="rgba(26,10,14,0.96)" stroke={EDITORIAL.signalCrimson} strokeWidth={1.2} />
      <text x={width * 0.5} y={height - 25} textAnchor="middle" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={compact ? 11 : 13} fontWeight={700} letterSpacing={1.2}>
        {compact ? "JAN 17, 1995 M6.9 FAULT SHIFT • 20 TMDS • 0 CRACKS" : "JAN 17, 1995 M6.9 KOBE FAULT SHIFT • 20 TOWER TMDS • 0 CRACKS"}
      </text>
    </svg>
  );
};

/**
 * Ep12 Sim 3: MessinaThreeKmLimitSim (Ch06 B02)
 * Compares suspension cable self-weight fraction across 2,023m Canakkale, 3,300m Messina Strait,
 * and the 5,000m Steel Self-Weight Cliff (>80% dead weight vs <20% live traffic margin).
 */
export const MessinaThreeKmLimitSim: React.FC<{
  width?: number;
  height?: number;
  bare?: boolean;
}> = ({ width = 1080, height = 430, bare = true }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const compact = width < 920;

  const rows = [
    { name: "1915 CANAKKALE (2,023 M)", selfPct: 54, livePct: 46, color: "#38BDF8", startF: 6 },
    { name: "MESSINA STRAIT (3,300 M)", selfPct: 81, livePct: 19, color: EDITORIAL.oxidizedBrass, startF: 64 },
    { name: "STEEL CLIFF (5,000 M)", selfPct: 100, livePct: 0, color: EDITORIAL.signalCrimson, startF: 128 },
  ];

  const leftPad = compact ? 24 : 44;
  const barX = compact ? 24 : 336;
  const barMaxW = width - barX - (compact ? 24 : 68);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block", width: "100%", height: "auto" }}>
      {!bare && (
        <rect x={10} y={8} width={width - 20} height={height - 16} fill="rgba(9,14,24,0.88)" stroke="rgba(244,241,234,0.18)" strokeWidth={1.4} />
      )}
      <text x={leftPad} y={40} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={compact ? 11.5 : 14} fontWeight={700} letterSpacing={1.8}>
        CABLE STRENGTH CONSUMED BY OWN DEAD WEIGHT (1,960 MPA STEEL)
      </text>

      {rows.map((r, idx) => {
        const y = 84 + idx * (compact ? 104 : 96);
        const rowGrow = interpolate(frame, [r.startF, Math.min(r.startF + 58, durationInFrames - 18)], [0, 1], {
          ...CLAMP,
          easing: Easing.out(Easing.cubic),
        });
        const selfW = Math.round((barMaxW * (r.selfPct / 100)) * rowGrow);
        const liveW = Math.max(0, Math.round((barMaxW * (r.livePct / 100)) * rowGrow));
        return (
          <g key={r.name} opacity={interpolate(frame, [r.startF - 4, r.startF + 10], [0.22, 1], CLAMP)}>
            <text
              x={leftPad}
              y={compact ? y - 8 : y + 28}
              fill={EDITORIAL.boneWhite}
              fontFamily={FONTS.mono}
              fontSize={compact ? 11.5 : 14}
              fontWeight={700}
            >
              {r.name}
            </text>
            <rect x={barX} y={y} width={barMaxW} height={42} fill="rgba(14,24,40,0.88)" stroke="rgba(244,241,234,0.22)" strokeWidth={1.4} />
            <rect x={barX} y={y} width={selfW} height={42} fill={r.color} fillOpacity={0.86} />
            {liveW > 4 && (
              <rect x={barX + selfW} y={y} width={liveW} height={42} fill="rgba(244,241,234,0.22)" />
            )}
            <text
              x={barX + 14}
              y={y + 27}
              fill={r.color === EDITORIAL.signalCrimson ? EDITORIAL.boneWhite : EDITORIAL.obsidian}
              fontFamily={FONTS.mono}
              fontSize={13}
              fontWeight={700}
            >
              {Math.round(r.selfPct * rowGrow)}% SELF-WEIGHT
            </text>
            {r.livePct > 0 && rowGrow > 0.2 && (
              <text
                x={barX + barMaxW - 12}
                y={y + 27}
                textAnchor="end"
                fill={EDITORIAL.boneWhite}
                fontFamily={FONTS.mono}
                fontSize={12.5}
                fontWeight={700}
              >
                {r.livePct}% TRAFFIC
              </text>
            )}
          </g>
        );
      })}

      {/* 80% Self-Weight Redline terminating strictly ABOVE bottom caption pill */}
      <line x1={barX + barMaxW * 0.8} y1={62} x2={barX + barMaxW * 0.8} y2={height - 60} stroke={EDITORIAL.signalCrimson} strokeWidth={2.4} strokeDasharray="8 6" />
      <rect x={width * 0.5 - 350} y={height - 46} width={700} height={32} fill="rgba(26,10,14,0.95)" stroke={EDITORIAL.signalCrimson} strokeWidth={1.2} />
      <text x={width * 0.5} y={height - 25} textAnchor="middle" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={compact ? 11 : 13} fontWeight={700}>
        80% STEEL SELF-WEIGHT WALL → CARBON FIBER (1/5 MASS) BEYOND 5 KM
      </text>
    </svg>
  );
};
