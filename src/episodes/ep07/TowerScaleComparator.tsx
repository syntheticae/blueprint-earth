import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { StepMechanismStage } from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type ScaleMode = "height-cliff" | "cost-ceiling";

const ScaleBackdrop: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: EDITORIAL.obsidian,
      backgroundImage: [
        "radial-gradient(ellipse at 50% 48%, rgba(14, 42, 77, 0.56) 0%, rgba(9, 13, 20, 0.96) 76%)",
        "linear-gradient(rgba(244, 241, 234, 0.035) 1px, transparent 1px)",
        "linear-gradient(90deg, rgba(244, 241, 234, 0.035) 1px, transparent 1px)",
      ].join(", "),
      backgroundSize: "100% 100%, 64px 64px, 64px 64px",
      overflow: "hidden",
    }}
  >
    {children}
  </AbsoluteFill>
);

/**
 * Blueprint Earth EP07 Signature Physics Simulator #5:
 *   Mode A ("height-cliff"): True Metric Elevation Scale Comparator (Eiffel 330m -> Empire State 443m ->
 *     Shanghai 632m -> Burj Khalifa 828m -> Jeddah Tower 1,000m) + Exponential H³ Wind Overturning Moment Curve.
 *   Mode B ("cost-ceiling"): Net-to-Gross Floorplate Efficiency Collapse past 800m + Jeddah 2013->2018->2025/2026 Timeline.
 */
export const TowerScaleComparator: React.FC<{
  mode: ScaleMode;
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  if (mode === "cost-ceiling") {
    return <EconomicCeilingSim vertical={vertical} />;
  }
  return <HeightCliffSim vertical={vertical} />;
};

const TOWERS = [
  { name: "EIFFEL", year: "1889", heightM: 330, momentRel: 0.04, highlight: false },
  { name: "EMPIRE STATE", year: "1931", heightM: 443, momentRel: 0.09, highlight: false },
  { name: "SHANGHAI", year: "2015", heightM: 632, momentRel: 0.25, highlight: false },
  { name: "BURJ KHALIFA", year: "2010", heightM: 828, momentRel: 0.57, highlight: false },
  { name: "JEDDAH TOWER", year: "2026+", heightM: 1000, momentRel: 1.0, highlight: true },
];

const HeightCliffSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const xLeft = vertical ? 82 : 120;
  const xRight = vertical ? 880 : 1240;
  const baseY = vertical ? 1275 : 744;
  const maxH = vertical ? 640 : 515;
  const stepX = (xRight - xLeft) / (TOWERS.length + 0.4);

  // Build H^3 wind overturning torque curve passing over tower silhouettes
  const curvePts = TOWERS.map((t, idx) => {
    const cx = xLeft + (idx + 0.6) * stepX;
    const cy = baseY - t.momentRel * maxH * 0.92;
    return [cx, cy] as [number, number];
  });

  const curveReveal = interpolate(p, [0.35, 0.85], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  return (
    <ScaleBackdrop>
      <svg
        width="100%"
        height="100%"
        viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Horizontal Metric Altitude Grid (0m, 500m, 828m, 1000m) */}
        {[
          { m: 1000, lbl: "1,000M · 1KM WALL", col: EDITORIAL.oxidizedBrass },
          { m: 828, lbl: "828M · BURJ KHALIFA", col: EDITORIAL.boneWhite },
          { m: 500, lbl: "500M · STEEL ROPE LIMIT", col: EDITORIAL.crimsonText },
          { m: 0, lbl: "0M GROUND", col: EDITORIAL.mutedStone },
        ].map((line) => {
          const y = baseY - (line.m / 1000) * maxH;
          return (
            <g key={line.lbl}>
              <line x1={xLeft - 14} y1={y} x2={xRight + 14} y2={y} stroke={line.col} strokeOpacity={line.m === 1000 ? 0.6 : 0.24} strokeDasharray="7 6" />
              <text x={xLeft - 10} y={y - 8} fill={line.col} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
                {line.lbl}
              </text>
            </g>
          );
        })}

        {/* Tapered Megastructure Silhouettes Drawn To Exact Metric Scale */}
        {TOWERS.map((t, idx) => {
          const grow = interpolate(p, [idx * 0.1, idx * 0.1 + 0.25], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
          const cx = xLeft + (idx + 0.6) * stepX;
          const hPx = (t.heightM / 1000) * maxH * grow;
          const baseW = vertical ? 54 : 74;
          const topW = t.highlight ? 6 : 12;
          return (
            <g key={t.name}>
              <polygon
                points={`${cx - baseW / 2},${baseY} ${cx - topW / 2},${baseY - hPx} ${cx + topW / 2},${baseY - hPx} ${cx + baseW / 2},${baseY}`}
                fill={t.highlight ? "rgba(200, 155, 84, 0.34)" : "rgba(14, 42, 77, 0.72)"}
                stroke={t.highlight ? EDITORIAL.oxidizedBrass : EDITORIAL.boneWhite}
                strokeWidth={t.highlight ? 3.2 : 1.8}
              />
              {/* Needle tip spire */}
              <line x1={cx} y1={baseY - hPx} x2={cx} y2={baseY - hPx - 14 * grow} stroke={t.highlight ? EDITORIAL.oxidizedBrass : EDITORIAL.boneWhite} strokeWidth={2.5} />
              <text x={cx} y={baseY - hPx - 24} fill={t.highlight ? EDITORIAL.oxidizedBrass : EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={vertical ? 26 : 32} fontWeight={700} textAnchor="middle">
                {t.heightM}M
              </text>
              <text x={cx} y={baseY + 24} fill={t.highlight ? EDITORIAL.oxidizedBrass : EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={vertical ? 11 : 13} fontWeight={700} textAnchor="middle">
                {t.name}
              </text>
              <text x={cx} y={baseY + 42} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={11} textAnchor="middle">
                {t.year}
              </text>
            </g>
          );
        })}

        {/* Exponential H³ Wind Overturning Torque Curve */}
        <path
          d={curvePts.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ")}
          fill="none"
          stroke={EDITORIAL.signalCrimson}
          strokeWidth={4}
          strokeDasharray={1200}
          strokeDashoffset={(1 - curveReveal) * 1200}
        />
        {curveReveal > 0.65 && (
          <g>
            <circle cx={curvePts[4][0]} cy={curvePts[4][1]} r={9} fill={EDITORIAL.signalCrimson} stroke={EDITORIAL.boneWhite} strokeWidth={2.5} />
            <text x={curvePts[4][0] - 18} y={curvePts[4][1] - 14} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="end">
              WIND TORQUE ∝ H³ (+70% PAST BURJ)
            </text>
          </g>
        )}
      </svg>

      {/* Right-Side Physics Exponential Penalty Summary Card */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 80,
          left: vertical ? 68 : undefined,
          top: vertical ? 364 : 185,
          width: vertical ? undefined : 540,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderTop: `3px solid ${EDITORIAL.oxidizedBrass}`,
          padding: vertical ? "14px 20px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.8, color: EDITORIAL.oxidizedBrass, marginBottom: 10 }}>
          THE 828M → 1,000M EXPONENTIAL CLIFF
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "8px 16px" : "18px 24px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>HEIGHT GAIN</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 44 : 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              +20.8<span style={{ fontSize: 22, color: EDITORIAL.oxidizedBrass }}>%</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>WIND MOMENT JUMP</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 44 : 58, fontWeight: 700, color: EDITORIAL.crimsonText, lineHeight: 0.95 }}>
              +76<span style={{ fontSize: 22 }}>%</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>EIFFEL EQUIV.</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 44 : 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              3.03<span style={{ fontSize: 22, color: EDITORIAL.oxidizedBrass }}>×</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>TOTAL MASS</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 40 : 52, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              900K <span style={{ fontSize: 18, color: EDITORIAL.mutedStone }}>TONS</span>
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "SCALE 01", title: "330M EIFFEL", detail: "1889 iron lattice benchmark — wind passes through" },
            { code: "SCALE 02", title: "828M BURJ KHALIFA", detail: "2010 buttressed Y-core world record holder" },
            { code: "SCALE 03", title: "+172M CLIFF", detail: "Cubic wind torque + 500m elevator rope barrier" },
            { code: "SCALE 04", title: "1,000M JEDDAH", detail: "First full kilometer needle above the Red Sea" },
          ]}
        />
      )}
    </ScaleBackdrop>
  );
};

/** Mode B: Core-Area Rentable Efficiency Collapse & 2013->2018->2025/2026 Jeddah Restart Timeline */
const EconomicCeilingSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const sweep = interpolate(p, [0.06, 0.82], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const effPct = Math.round(interpolate(sweep, [0, 1], [78, 46], CLAMP));
  const corePct = 100 - effPct;

  const gx = vertical ? 72 : 110;
  const gy = vertical ? 580 : 210;
  const gw = vertical ? 820 : 1080;
  const gh = vertical ? 520 : 470;

  return (
    <ScaleBackdrop>
      <svg
        width="100%"
        height="100%"
        viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
        style={{ position: "absolute", inset: 0 }}
      >
        <rect x={gx} y={gy} width={gw} height={gh} fill="rgba(9,13,20,0.88)" stroke="rgba(244,241,234,0.18)" strokeWidth={1.6} />
        <text x={gx + 24} y={gy + 34} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2.2}>
          NET RENTABLE FLOOR EFFICIENCY VS. TOWER HEIGHT (200M → 1,200M)
        </text>

        {/* Grid lines */}
        {[80, 60, 40].map((pct) => {
          const y = gy + gh - 56 - ((pct - 20) / 70) * (gh - 120);
          return (
            <g key={pct}>
              <line x1={gx + 64} y1={y} x2={gx + gw - 36} y2={y} stroke="rgba(244,241,234,0.15)" strokeDasharray="6 6" />
              <text x={gx + 54} y={y + 5} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={12} textAnchor="end">
                {pct}%
              </text>
            </g>
          );
        })}

        {/* 50% Economic Viability Line — label left-aligned in empty left void well clear of curves */}
        {(() => {
          const y50 = gy + gh - 56 - ((50 - 20) / 70) * (gh - 120);
          return (
            <g>
              <line x1={gx + 64} y1={y50} x2={gx + gw - 36} y2={y50} stroke={EDITORIAL.signalCrimson} strokeDasharray="10 6" strokeWidth={2.2} />
              <rect x={gx + 72} y={y50 - 28} width={450} height={22} rx={3} fill="rgba(9, 13, 20, 0.92)" />
              <text x={gx + 80} y={y50 - 13} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="start">
                50% ECONOMIC CEILING (CORE &amp; WIND WALLS &gt; HALF VOLUME)
              </text>
            </g>
          );
        })()}

        {/* Falling Net-Rentable Efficiency Curve */}
        <path
          d={Array.from({ length: 40 }, (_, i) => {
            const u = (i / 39) * sweep;
            const x = gx + 64 + u * (gw - 108);
            const val = 80 - Math.pow(u, 1.45) * 38;
            const y = gy + gh - 56 - ((val - 20) / 70) * (gh - 120);
            return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
          }).join(" ")}
          fill="none"
          stroke={EDITORIAL.oxidizedBrass}
          strokeWidth={4.5}
        />

        {/* Rising Structural Core + Elevator Penalty Curve */}
        <path
          d={Array.from({ length: 40 }, (_, i) => {
            const u = (i / 39) * sweep;
            const x = gx + 64 + u * (gw - 108);
            const val = 22 + Math.pow(u, 1.45) * 36;
            const y = gy + gh - 56 - ((val - 20) / 70) * (gh - 120);
            return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
          }).join(" ")}
          fill="none"
          stroke={EDITORIAL.signalCrimson}
          strokeWidth={4}
          strokeDasharray="10 6"
        />

        {/* Height X-axis markers */}
        {[
          { u: 0, lbl: "200M" },
          { u: 0.35, lbl: "550M" },
          { u: 0.68, lbl: "828M BURJ" },
          { u: 0.92, lbl: "1,000M JEDDAH" },
        ].map((t) => (
          <text key={t.lbl} x={gx + 64 + t.u * (gw - 108)} y={gy + gh - 22} fill={t.u > 0.8 ? EDITORIAL.oxidizedBrass : EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="middle">
            {t.lbl}
          </text>
        ))}

        {/* Jeddah Tower 2013 -> 2018 -> 2025/2026 Restart Timeline Strip */}
        {(() => {
          const ty = vertical ? 1155 : 735;
          const tw = vertical ? 820 : 1700;
          const milestones = [
            { yr: "2013", lbl: "270-PILE FOUNDATION BEGINS", active: true },
            { yr: "2018", lbl: "PAUSED AT FLOOR 63 (~252M)", active: false },
            { yr: "2025", lbl: "CONCRETE POURS RESTART", active: true },
            { yr: "2026+", lbl: "CLIMB TOWARD 1,000M CROWN", active: true },
          ];
          return (
            <g>
              <line x1={gx + 40} y1={ty} x2={gx + tw - 40} y2={ty} stroke={EDITORIAL.oxidizedBrass} strokeWidth={3} strokeOpacity={0.55} />
              {milestones.map((ms, idx) => {
                const mx = gx + 90 + (idx / (milestones.length - 1)) * (tw - 180);
                return (
                  <g key={ms.yr}>
                    <circle cx={mx} cy={ty} r={10} fill={ms.active ? EDITORIAL.oxidizedBrass : EDITORIAL.signalCrimson} stroke={EDITORIAL.boneWhite} strokeWidth={2.5} />
                    <text x={mx} y={ty - 18} fill={ms.active ? EDITORIAL.oxidizedBrass : EDITORIAL.crimsonText} fontFamily={FONTS.condensed} fontSize={28} fontWeight={700} textAnchor="middle">
                      {ms.yr}
                    </text>
                    <text x={mx} y={ty + 26} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={vertical ? 10 : 13} fontWeight={700} textAnchor="middle">
                      {ms.lbl}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })()}
      </svg>

      {/* Economic Ceiling Telemetry Card */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 100,
          left: vertical ? 68 : undefined,
          top: vertical ? 364 : 210,
          width: vertical ? undefined : 580,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`,
          padding: vertical ? "14px 20px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.8, color: EDITORIAL.oxidizedBrass, marginBottom: 10 }}>
          THE 1KM FLOORPLATE ECONOMICS WALL
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "8px 16px" : "18px 24px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>NET RENTABLE AREA</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 44 : 58, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {effPct}<span style={{ fontSize: 22 }}>%</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>CORE &amp; WIND WALLS</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 44 : 58, fontWeight: 700, color: EDITORIAL.crimsonText, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {corePct}<span style={{ fontSize: 22 }}>%</span>
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "ECON 01", title: "TAPER PENALTY", detail: "Aerodynamic needle shrinks usable upper floors" },
            { code: "ECON 02", title: "54% CORE VOLUME", detail: "Shear walls, shafts & refuge decks dominate base" },
            { code: "ECON 03", title: "2025–2026 RESTART", detail: "Jeddah Tower resumes concrete climb past floor 63" },
            { code: "ECON 04", title: "MODULAR FUTURE", detail: "Linked multi-tower skybridges share wind loads" },
          ]}
        />
      )}
    </ScaleBackdrop>
  );
};
