import React, { useMemo } from "react";
import { AbsoluteFill, Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { evolvePath } from "@remotion/paths";
import { scaleLinear, scaleLog } from "d3-scale";
import { line as d3Line } from "d3-shape";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/** Circular magnification loupe + thin leader arrow over real macro/satellite footage. */
export const CircularMagnifierLoupe: React.FC<{
  imageSrc: string;
  /** Target point in 0..1 normalized plate coordinates. */
  targetX: number;
  targetY: number;
  /** Loupe center in 0..1 normalized viewport coordinates. */
  loupeX?: number;
  loupeY?: number;
  loupeRadius?: number;
  zoom?: number;
  label?: string;
  accent?: string;
}> = ({
  imageSrc,
  targetX,
  targetY,
  loupeX = 0.72,
  loupeY = 0.38,
  loupeRadius = 155,
  zoom = 2.6,
  label,
  accent = EDITORIAL.boneWhite,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 18, stiffness: 190 } });
  const tx = targetX * width;
  const ty = targetY * height;
  const lx = loupeX * width;
  const ly = loupeY * height;
  const leaderD = `M ${tx} ${ty} L ${lx} ${ly}`;
  const leaderEvol = evolvePath(interpolate(frame, [4, 24], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) }), leaderD);
  const clipId = `loupe-clip-${Math.round(targetX * 100)}-${Math.round(targetY * 100)}`;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <clipPath id={clipId}>
            <circle cx={lx} cy={ly} r={loupeRadius * pop} />
          </clipPath>
        </defs>
        <circle cx={tx} cy={ty} r={22} fill="none" stroke={accent} strokeWidth={2.5} opacity={pop} />
        <path d={leaderD} fill="none" stroke={accent} strokeWidth={2.2} {...leaderEvol} />
        <g clipPath={`url(#${clipId})`}>
          <image
            href={staticFile(imageSrc)}
            x={lx - targetX * width * zoom}
            y={ly - targetY * height * zoom}
            width={width * zoom}
            height={height * zoom}
            preserveAspectRatio="xMidYMid slice"
          />
        </g>
        <circle
          cx={lx}
          cy={ly}
          r={loupeRadius * pop}
          fill="none"
          stroke={accent}
          strokeWidth={4}
          opacity={pop}
        />
        {label &&
          (() => {
            const labelAbove = ty > ly;
            const pillW = Math.max(220, label.length * 12.2 + 34);
            const pillH = 34;
            const pillY = labelAbove ? ly - loupeRadius - 48 : ly + loupeRadius + 16;
            const textY = pillY + 23;
            return (
              <g opacity={pop}>
                <rect
                  x={Math.max(24, Math.min(width - pillW - 24, lx - pillW / 2))}
                  y={pillY}
                  width={pillW}
                  height={pillH}
                  rx={4}
                  fill="rgba(14, 42, 77, 0.92)"
                  stroke={accent}
                  strokeWidth={1.8}
                />
                <text
                  x={Math.max(24 + pillW / 2, Math.min(width - 24 - pillW / 2, lx))}
                  y={textY}
                  fill={EDITORIAL.boneWhite}
                  fontFamily={FONTS.mono}
                  fontSize={16}
                  fontWeight={700}
                  letterSpacing={2.0}
                  textAnchor="middle"
                >
                  {label}
                </text>
              </g>
            );
          })()}
      </svg>
    </AbsoluteFill>
  );
};

/** Clean periodic table element badge (`26 Fe`, `41 Nb`, `14 Si`) + compact compound pills. */
export const PeriodicElementTile: React.FC<{
  atomicNumber: number;
  symbol: string;
  name: string;
  compounds?: string[];
  theme?: "light" | "dark";
  accent?: string;
}> = ({
  atomicNumber,
  symbol,
  name,
  compounds = [],
  theme = "dark",
  accent = EDITORIAL.oxidizedBrass,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 16, stiffness: 210 } });
  const isLight = theme === "light";
  const tileBg = isLight ? "#FFFFFF" : "#111A29";
  const ink = isLight ? EDITORIAL.paperInk : EDITORIAL.boneWhite;

  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        opacity: pop,
        transform: `scale(${interpolate(pop, [0, 1], [0.84, 1], CLAMP)})`,
      }}
    >
      <div
        style={{
          width: 148,
          height: 158,
          backgroundColor: tileBg,
          border: `3px solid ${isLight ? EDITORIAL.paperInk : accent}`,
          padding: "12px 16px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxShadow: "0 18px 42px rgba(0,0,0,0.4)",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, color: accent }}>
          {atomicNumber}
        </div>
        <div style={{ fontFamily: FONTS.display, fontSize: 66, fontWeight: 700, lineHeight: 0.9, color: ink, textAlign: "center" }}>
          {symbol}
        </div>
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 1.6, color: ink, opacity: 0.78, textAlign: "center", textTransform: "uppercase" }}>
          {name}
        </div>
      </div>
      {compounds.map((c) => (
        <div
          key={c}
          style={{
            backgroundColor: isLight ? EDITORIAL.paperInk : EDITORIAL.boneWhite,
            color: isLight ? EDITORIAL.boneWhite : EDITORIAL.paperInk,
            padding: "5px 14px",
            borderRadius: 99,
            fontFamily: FONTS.mono,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: 0.8,
          }}
        >
          {c}
        </div>
      ))}
    </div>
  );
};

/** Clean scientific spectrum / signal peak chart built with d3-scale + d3-shape + @remotion/paths. */
export const CleanSpectrumChart: React.FC<{
  title: string;
  peakLabel: string;
  axisLabel: string;
  /** Array of normalized signal heights (0..1). */
  samples: number[];
  peakIndex: number;
  width?: number;
  height?: number;
  accent?: string;
  theme?: "obsidian" | "light";
}> = ({
  title,
  peakLabel,
  axisLabel,
  samples,
  peakIndex,
  width = 1080,
  height = 420,
  accent = "#38BDF8",
  theme = "obsidian",
}) => {
  const frame = useCurrentFrame();
  const drawP = interpolate(frame, [4, 42], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const ink = theme === "light" ? EDITORIAL.paperInk : EDITORIAL.boneWhite;

  const { pathD, peakX, peakY } = useMemo(() => {
    const safeSamples = samples.length >= 2 ? samples : [0.05, 0.06, 0.92, 0.05, 0.06];
    const xScale = scaleLinear().domain([0, safeSamples.length - 1]).range([48, width - 48]);
    const yScale = scaleLinear().domain([0, 1]).range([height - 72, 114]);
    const gen = d3Line<number>()
      .x((_, i) => xScale(i))
      .y((d) => yScale(Math.max(0, Math.min(1, d))));
    const clampedPeak = Math.max(0, Math.min(safeSamples.length - 1, peakIndex));
    return {
      pathD: gen(safeSamples) ?? "",
      peakX: xScale(clampedPeak),
      peakY: yScale(safeSamples[clampedPeak]),
    };
  }, [samples, peakIndex, width, height]);

  const evolved = evolvePath(drawP, pathD);
  const badgeOp = interpolate(frame, [28, 46], [0, 1], CLAMP);
  const pillW = Math.max(170, Math.round(peakLabel.length * 11.2 + 38));
  const pillX = Math.max(48, Math.min(width - 48 - pillW, peakX - pillW / 2));
  const pillY = Math.max(54, peakY - 56);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block", maxWidth: "100%", height: "auto" }}>
      <text x={48} y={36} fill={ink} fontFamily={FONTS.mono} fontSize={15} fontWeight={700} letterSpacing={2.8} opacity={0.8}>
        {title}
      </text>
      <line x1={48} y1={height - 72} x2={width - 48} y2={height - 72} stroke={ink} strokeOpacity={0.22} strokeWidth={1.5} />
      <path d={pathD} fill="none" stroke={accent} strokeWidth={3.5} strokeLinejoin="round" {...evolved} />
      <g opacity={badgeOp}>
        <circle cx={peakX} cy={peakY} r={7} fill={accent} />
        <rect x={pillX} y={pillY} width={pillW} height={38} rx={19} fill={ink} />
        <text
          x={pillX + pillW / 2}
          y={pillY + 25}
          fill={theme === "light" ? "#FFFFFF" : "#0B1220"}
          fontFamily={FONTS.mono}
          fontSize={16}
          fontWeight={700}
          textAnchor="middle"
        >
          {peakLabel}
        </text>
        <text x={width / 2} y={height - 34} fill={accent} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} textAnchor="middle">
          {axisLabel}
        </text>
      </g>
    </svg>
  );
};

/** Logarithmic vertical scale ruler powered by d3-scale (`scaleLog`) inspired by Warp Drive. */
export const LogScaleRuler: React.FC<{
  title: string;
  domainMin: number;
  domainMax: number;
  markers: Array<{ value: number; label: string }>;
  activeValue: number;
  accent?: string;
  theme?: "dark" | "light";
  vertical?: boolean;
}> = ({
  title,
  domainMin,
  domainMax,
  markers,
  activeValue,
  accent = EDITORIAL.oxidizedBrass,
  theme = "dark",
  vertical = false,
}) => {
  const frame = useCurrentFrame();
  const grow = interpolate(frame, [6, 48], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const isLight = theme === "light";
  const ink = isLight ? EDITORIAL.blueprintNavy : EDITORIAL.boneWhite;
  const railStroke = isLight ? "rgba(14,42,77,0.28)" : "rgba(244,241,234,0.28)";
  const tickStroke = isLight ? "rgba(14,42,77,0.58)" : "rgba(244,241,234,0.55)";
  const labelInk = isLight ? EDITORIAL.paperInk : "rgba(244,241,234,0.88)";
  const h = vertical ? 640 : 700;
  const w = vertical ? 720 : 760;
  const safeMin = Math.max(1e-6, domainMin);
  const safeMax = Math.max(safeMin * 10, domainMax);
  const logY = useMemo(() => scaleLog().domain([safeMin, safeMax]).range([h - 56, 86]), [safeMin, safeMax, h]);
  const axisX = vertical ? 150 : 190;
  const activeY = logY(Math.max(safeMin, Math.min(safeMax, activeValue)));
  const curY = interpolate(grow, [0, 1], [h - 56, activeY], CLAMP);

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: "block", maxWidth: "100%", height: "auto" }}>
      <text x={axisX} y={42} fill={ink} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} letterSpacing={2.2} textAnchor="middle">
        {title}
      </text>
      <line x1={axisX} y1={86} x2={axisX} y2={h - 56} stroke={railStroke} strokeWidth={3} />
      <line x1={axisX} y1={h - 56} x2={axisX} y2={curY} stroke={accent} strokeWidth={6} />
      {markers.map((m) => {
        const y = logY(Math.max(safeMin, Math.min(safeMax, m.value)));
        return (
          <g key={m.label}>
            <line x1={axisX - 12} y1={y} x2={axisX + 12} y2={y} stroke={tickStroke} strokeWidth={2.5} />
            <text x={axisX + 26} y={y + 6} fill={labelInk} fontFamily={FONTS.mono} fontSize={17} fontWeight={700}>
              {m.label}
            </text>
          </g>
        );
      })}
      <circle cx={axisX} cy={curY} r={11} fill={accent} stroke={ink} strokeWidth={2.5} />
    </svg>
  );
};

/** Composite container pairing optional header + scientific overlay children cleanly inside safe zones. */
export const ScientificEvidenceOverlay: React.FC<{
  eyebrow?: string;
  headline?: string;
  theme?: "obsidian" | "navy" | "light";
  accent?: string;
  vertical?: boolean;
  children: React.ReactNode;
}> = ({
  eyebrow,
  headline,
  theme = "obsidian",
  accent = EDITORIAL.oxidizedBrass,
  vertical = false,
  children,
}) => {
  const isLight = theme === "light";
  const bg = isLight ? "#F7F6F2" : theme === "navy" ? EDITORIAL.blueprintNavy : "#060B15";
  const ink = isLight ? EDITORIAL.paperInk : EDITORIAL.boneWhite;

  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden" }}>
      {(eyebrow || headline) && (
        <div
          style={{
            position: "absolute",
            top: vertical ? 174 : 62,
            left: vertical ? SAFE_9X16.left : 92,
            right: vertical ? SAFE_9X16.right : 92,
            pointerEvents: "none",
          }}
        >
          {eyebrow && (
            <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3, color: accent }}>
              {eyebrow}
            </div>
          )}
          {headline && (
            <div style={{ marginTop: 4, fontFamily: FONTS.condensed, fontSize: vertical ? 58 : 72, fontWeight: 700, color: ink, lineHeight: 0.94 }}>
              {headline}
            </div>
          )}
        </div>
      )}
      <AbsoluteFill
        style={{
          top: eyebrow || headline ? (vertical ? 290 : 185) : 0,
          bottom: vertical ? 440 : 60,
          left: vertical ? SAFE_9X16.left : 84,
          right: vertical ? SAFE_9X16.right : 84,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
