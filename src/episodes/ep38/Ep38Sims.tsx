import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SvgHaloText, SvgLabelPill, V10_FONTS } from "../../components/v10";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/* ==========================================================================
 * 1. SandDrainConsolidationSim — Terzaghi Vertical vs 1M Sand-Drain Radial Squeeze
 *    - Dual-orientation (16:9 side-by-side / 9:16 stacked)
 *    - Clamps animated bar readouts cleanly outside bar right edge (Ep37 fix!)
 * ========================================================================== */
export const SandDrainConsolidationSim: React.FC<{
  vertical?: boolean;
}> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 18)], [0, 1], CLAMP);

  const naturalCompress = p * 8;
  const drainCompress = p * 54;
  const naturalBarW = Math.round(32 + p * 38);
  const drainBarW = Math.round(90 + p * 280);

  if (vertical) {
    return (
      <svg viewBox="0 0 920 820" style={{ width: "100%", height: "100%" }}>
        {/* Top Panel: Natural Vertical Drainage (~100 yrs) */}
        <rect x={24} y={24} width={872} height={364} rx={12} fill="#09182E" stroke="#F87171" strokeWidth={2.4} />
        <SvgLabelPill x={244} y={66} text="NATURAL CLAY · ~100 YRS" tone="crimson" fontSize={19} />
        <SvgLabelPill x={708} y={66} text="20 m VERTICAL PATH" tone="crimson" fontSize={18} />

        {/* Rock fill + barely compressed clay */}
        <rect x={64} y={114 + naturalCompress * 0.4} width={792} height={54} rx={4} fill="#64748B" stroke="#CBD5E1" strokeWidth={1.8} />
        <SvgHaloText x={460} y={148 + naturalCompress * 0.4} text="180M m³ CRUSHED MOUNTAIN ROCK" fontSize={18} fill="#FFFFFF" />
        <rect x={64} y={168 + naturalCompress * 0.4} width={792} height={138 - naturalCompress * 0.4} fill="#3F4B59" stroke="#94A3B8" strokeWidth={1.8} />
        {[200, 380, 560, 740].map((x, i) => (
          <g key={`nv_${i}`}>
            <line x1={x} y1={288} x2={x} y2={198} stroke="#F87171" strokeWidth={3} strokeDasharray="6 6" />
            <polygon points={`${x - 7},204 ${x + 7},204 ${x},190`} fill="#F87171" />
          </g>
        ))}
        <SvgHaloText x={460} y={266} text="TRAPPED PORE WATER · TOOTHPASTE SQUEEZE" fontSize={18} fill="#FECACA" />
        {/* Progress bar with safe external readout */}
        <rect x={64} y={326} width={520} height={32} rx={5} fill="#0F2744" stroke="#475569" strokeWidth={1.5} />
        <rect x={64} y={326} width={naturalBarW} height={32} rx={5} fill="#D91E36" />
        <SvgHaloText x={Math.max(64 + naturalBarW + 115, 220)} y={348} text={`${Math.round(8 + p * 7)}% DRAINED`} fontSize={18} fill="#FECACA" />

        {/* Bottom Panel: 1,000,000 Vertical Sand Drains (5 yrs) */}
        <rect x={24} y={420} width={872} height={376} rx={12} fill="#09182E" stroke="#38BDF8" strokeWidth={2.4} />
        <SvgLabelPill x={262} y={462} text="1M SAND DRAINS · 5 YRS" tone="cyan" fontSize={19} />
        <SvgLabelPill x={708} y={462} text="1.25 m SIDEWAYS PATH" tone="brass" fontSize={18} />

        <rect x={64} y={508 + drainCompress * 0.5} width={792} height={54} rx={4} fill="#64748B" stroke="#E2E8F0" strokeWidth={1.8} />
        <SvgHaloText x={460} y={542 + drainCompress * 0.5} text="360M TON OVERBURDEN PRESSES SPONGE" fontSize={18} fill="#FFFFFF" />
        <rect x={64} y={562 + drainCompress * 0.5} width={792} height={152 - drainCompress * 0.5} fill="#334155" stroke="#38BDF8" strokeWidth={1.8} />
        {[150, 275, 400, 525, 650, 775].map((sx, idx) => (
          <g key={`sdv_${idx}`}>
            <rect x={sx - 10} y={560 + drainCompress * 0.5} width={20} height={154 - drainCompress * 0.5} fill="#F5C84B" />
            <circle cx={sx} cy={704 - ((p * 180 + idx * 24) % Math.max(40, 140 - drainCompress * 0.5))} r={5} fill="#38BDF8" />
          </g>
        ))}
        <rect x={64} y={736} width={520} height={34} rx={5} fill="#0F2744" stroke="#38BDF8" strokeWidth={1.5} />
        <rect x={64} y={736} width={Math.min(510, drainBarW + 120)} height={34} rx={5} fill="#34D399" />
        <SvgHaloText x={722} y={759} text={`${Math.round(45 + p * 53)}% SOLID`} fontSize={19} fill="#A7F3D0" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Left Card: Without Sand Drains */}
      <rect x={24} y={24} width={572} height={492} rx={10} fill="#09182E" stroke="#F87171" strokeWidth={2.2} />
      <SvgLabelPill x={208} y={66} text="NAIVE DUMP · ~100 YEARS" tone="crimson" fontSize={17} />
      <SvgLabelPill x={476} y={66} text="20 m PATH" tone="crimson" fontSize={16} />

      {/* Rock Overburden */}
      <rect x={54} y={118 + naturalCompress * 0.4} width={512} height={64} rx={4} fill="#64748B" stroke="#CBD5E1" strokeWidth={2} />
      <SvgHaloText x={310} y={157 + naturalCompress * 0.4} text="CRUSHED MOUNTAIN ROCK" fontSize={18} fill="#FFFFFF" />
      {/* Wet Clay */}
      <rect x={54} y={182 + naturalCompress * 0.4} width={512} height={212 - naturalCompress * 0.4} fill="#3F4B59" stroke="#94A3B8" strokeWidth={2} />
      {[140, 250, 370, 480].map((x, i) => (
        <g key={`n16_${i}`}>
          <line x1={x} y1={374} x2={x} y2={220} stroke="#F87171" strokeWidth={3} strokeDasharray="8 6" />
          <polygon points={`${x - 7},224 ${x + 7},224 ${x},208`} fill="#F87171" />
        </g>
      ))}
      <rect x={122} y={266} width={376} height={44} rx={6} fill="rgba(185,28,46,0.92)" stroke="#FFFFFF" strokeWidth={1.6} />
      <SvgHaloText x={310} y={295} text="PORE WATER LOCKED · SLIPS SIDEWAYS" fontSize={16} fill="#FFFFFF" />

      {/* Progress Meter (Label safely outside right of short bar) */}
      <SvgHaloText x={144} y={432} text="CONSOLIDATION AT YR 5" fontSize={15} fill="#CBD5E1" />
      <rect x={54} y={448} width={340} height={34} rx={5} fill="#0F2744" stroke="#475569" strokeWidth={1.5} />
      <rect x={54} y={448} width={naturalBarW} height={34} rx={5} fill="#D91E36" />
      <SvgHaloText x={478} y={471} text={`${Math.round(8 + p * 7)}% DONE`} fontSize={18} fill="#FECACA" />

      {/* Right Card: 1,000,000 Vertical Sand Drains */}
      <rect x={644} y={24} width={572} height={492} rx={10} fill="#09182E" stroke="#38BDF8" strokeWidth={2.2} />
      <SvgLabelPill x={832} y={66} text="1M SAND DRAINS · 5 YEARS" tone="cyan" fontSize={17} />
      <SvgLabelPill x={1098} y={66} text="1.25 m PATH" tone="brass" fontSize={16} />

      <rect x={674} y={118 + drainCompress * 0.65} width={512} height={64} rx={4} fill="#64748B" stroke="#E2E8F0" strokeWidth={2} />
      <SvgHaloText x={930} y={157 + drainCompress * 0.65} text="180M m³ FILL SQUEEZES CLAY" fontSize={18} fill="#FFFFFF" />
      <rect x={674} y={182 + drainCompress * 0.65} width={512} height={212 - drainCompress * 0.65} fill="#334155" stroke="#38BDF8" strokeWidth={2} />
      {[738, 834, 930, 1026, 1122].map((sx, idx) => (
        <g key={`sd16_${idx}`}>
          <rect x={sx - 11} y={180 + drainCompress * 0.65} width={22} height={214 - drainCompress * 0.65} fill="#F5C84B" />
          {/* Sideways radial water vectors into sand chimney */}
          <line x1={sx - 34} y1={286 + drainCompress * 0.35} x2={sx - 14} y2={286 + drainCompress * 0.35} stroke="#38BDF8" strokeWidth={3} />
          <line x1={sx + 34} y1={286 + drainCompress * 0.35} x2={sx + 14} y2={286 + drainCompress * 0.35} stroke="#38BDF8" strokeWidth={3} />
          {/* Rising water bead */}
          <circle cx={sx} cy={382 - ((p * 200 + idx * 31) % Math.max(40, 190 - drainCompress * 0.65))} r={5.5} fill="#38BDF8" />
        </g>
      ))}
      <rect x={742} y={336} width={376} height={40} rx={6} fill="rgba(8,18,34,0.94)" stroke="#F5C84B" strokeWidth={1.6} />
      <SvgHaloText x={930} y={362} text="40 cm PIPES · 2.5 m GRID · T ∝ H²" fontSize={16} fill="#F5C84B" />

      <SvgHaloText x={764} y={432} text="CONSOLIDATION AT YR 5" fontSize={15} fill="#BAE6FD" />
      <rect x={674} y={448} width={340} height={34} rx={5} fill="#0F2744" stroke="#38BDF8" strokeWidth={1.5} />
      <rect x={674} y={448} width={Math.min(332, Math.round(70 + p * 260))} height={34} rx={5} fill="#34D399" />
      <SvgHaloText x={1102} y={471} text={`${Math.round(45 + p * 53)}% SOLID`} fontSize={18} fill="#A7F3D0" />
    </svg>
  );
};

/* ==========================================================================
 * 2. PleistoceneDeepCreepSim — Predicted 5.7-7.5 m vs Actual 11.5 m & 17.5 m Drop
 *    - Live numeric pills parked in clean dark boxes outside curve paths!
 * ========================================================================== */
export const PleistoceneDeepCreepSim: React.FC<{
  vertical?: boolean;
}> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 16)], [0.08, 1], CLAMP);

  // Build curve helper from t in [0..1] (1987 -> 2026)
  const plotLeft = vertical ? 110 : 124;
  const plotRight = vertical ? 860 : 1148;
  const plotTop = vertical ? 110 : 94;
  const plotBot = vertical ? 640 : 446;
  const plotW = plotRight - plotLeft;
  const plotH = plotBot - plotTop;

  const yForMeters = (m: number) => plotTop + (m / 19.0) * plotH;
  const xForT = (t: number) => plotLeft + t * plotW;

  const buildPath = (maxM: number, k: number, tStart: number, tEnd: number) => {
    const pts: string[] = [];
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      const t = tStart + f * (tEnd - tStart);
      if (t > p) break;
      const local = (t - tStart) / Math.max(0.01, 1 - tStart);
      const meters = maxM * (1 - Math.exp(-k * local)) / (1 - Math.exp(-k));
      pts.push(`${i === 0 ? "M" : "L"} ${xForT(t).toFixed(1)} ${yForMeters(meters).toFixed(1)}`);
    }
    return pts.join(" ");
  };

  const predPath = buildPath(7.5, 4.2, 0, 1);
  const isl1Path = buildPath(11.5, 2.8, 0, 1);
  const isl2Path = buildPath(17.5, 2.1, 0.34, 1);

  const curIsl1M = 11.5 * (1 - Math.exp(-2.8 * p)) / (1 - Math.exp(-2.8));
  const isl2Local = Math.max(0, (p - 0.34) / 0.66);
  const curIsl2M = isl2Local > 0 ? 17.5 * (1 - Math.exp(-2.1 * isl2Local)) / (1 - Math.exp(-2.1)) : 0;

  return (
    <svg viewBox={vertical ? "0 0 920 760" : "0 0 1240 540"} style={{ width: "100%", height: "100%" }}>
      <rect x={22} y={18} width={vertical ? 876 : 1196} height={vertical ? 724 : 504} rx={12} fill="#08162B" stroke="rgba(125,211,252,0.48)" strokeWidth={2} />
      <SvgHaloText
        x={vertical ? 460 : 620}
        y={52}
        text="KANSAI GEOTECHNICAL SETTLEMENT LOGS · PREDICTED vs ACTUAL DROP (1987–2026)"
        fontSize={vertical ? 18 : 17}
        fill="#BAE6FD"
      />

      {/* Horizontal depth gridlines (0m, -5m, -10m, -15m, -18m) */}
      {[0, 5, 10, 15, 18].map((m) => {
        const y = yForMeters(m);
        return (
          <g key={`gm_${m}`}>
            <line x1={plotLeft} y1={y} x2={plotRight} y2={y} stroke="rgba(148,163,184,0.22)" strokeWidth={1.4} strokeDasharray="6 6" />
            <text x={plotLeft - 14} y={y + 6} textAnchor="end" fill="#CBD5E1" fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700}>
              {m === 0 ? "0 m" : `-${m} m`}
            </text>
          </g>
        );
      })}

      {/* Year Axis Ticks */}
      {[
        { t: 0, yr: "1987" },
        { t: 0.18, yr: "1994 OPEN" },
        { t: 0.34, yr: "2000" },
        { t: 0.52, yr: "2007 ISL 2" },
        { t: 0.78, yr: "2018 JEBI" },
        { t: 1.0, yr: "2026" },
      ].map((tk, i) => (
        <g key={`yr_${i}`}>
          <line x1={xForT(tk.t)} y1={plotTop} x2={xForT(tk.t)} y2={plotBot} stroke="rgba(148,163,184,0.16)" strokeWidth={1.2} />
          <text x={xForT(tk.t)} y={plotBot + 28} textAnchor="middle" fill="#94A3B8" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700}>
            {tk.yr}
          </text>
        </g>
      ))}

      {/* Predicted 5.7 - 7.5 m Forecast Ceiling Band */}
      <rect
        x={plotLeft}
        y={yForMeters(5.7)}
        width={plotW}
        height={yForMeters(7.5) - yForMeters(5.7)}
        fill="rgba(56, 189, 248, 0.15)"
      />
      <path d={predPath} fill="none" stroke="#38BDF8" strokeWidth={3.5} strokeDasharray="10 6" />
      <path d={isl1Path} fill="none" stroke="#F5C84B" strokeWidth={5.2} />
      {isl2Path && <path d={isl2Path} fill="none" stroke="#D91E36" strokeWidth={5.2} />}

      {/* Live Endpoint Markers */}
      <circle cx={xForT(p)} cy={yForMeters(curIsl1M)} r={8} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2.2} />
      {isl2Local > 0 && <circle cx={xForT(p)} cy={yForMeters(curIsl2M)} r={8} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2.2} />}

      {/* Solid Dark Legend Pills parked cleanly in top-right & bottom-left whitespace (ZERO curve clash!) */}
      <rect x={vertical ? 450 : 756} y={plotTop + 14} width={vertical ? 388 : 374} height={42} rx={6} fill="#081222" stroke="#38BDF8" strokeWidth={2} />
      <SvgHaloText x={vertical ? 644 : 943} y={plotTop + 41} text="50-YR FORECAST CAP: -5.7 TO -7.5 m" fontSize={16} fill="#BAE6FD" />

      <rect x={plotLeft + 20} y={plotBot - 118} width={vertical ? 344 : 366} height={44} rx={6} fill="#081222" stroke="#F5C84B" strokeWidth={2.2} />
      <SvgHaloText x={plotLeft + (vertical ? 192 : 203)} y={plotBot - 90} text={`ISLAND 1: -${curIsl1M.toFixed(1)} m (NOW 6 cm/yr)`} fontSize={16} fill="#F5C84B" />

      <rect x={plotLeft + 20} y={plotBot - 62} width={vertical ? 344 : 366} height={44} rx={6} fill="#B91C2E" stroke="#FFFFFF" strokeWidth={2.2} />
      <SvgHaloText x={plotLeft + (vertical ? 192 : 203)} y={plotBot - 34} text={`ISLAND 2: -${curIsl2M.toFixed(1)} m (NOW 21 cm/yr)`} fontSize={16} fill="#FFFFFF" />
    </svg>
  );
};

/* ==========================================================================
 * 3. NineHundredJacksShimSim — Terminal Differential Sag -> Hydraulic Jack Leveling
 *    + Optional "quake_damper" mode (1995 M6.9 Kobe Clay Attenuation!)
 * ========================================================================== */
export const NineHundredJacksShimSim: React.FC<{
  vertical?: boolean;
  mode?: "jacks" | "quake_damper";
}> = ({ vertical = false, mode = "jacks" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 12)], [0, 1], CLAMP);

  if (mode === "quake_damper") {
    const waveT = p * Math.PI * 10;
    const rockPts = Array.from({ length: 48 }, (_, i) => {
      const f = i / 47;
      const x = (vertical ? 56 : 64) + f * (vertical ? 688 : 500);
      const y = (vertical ? 218 : 276) + Math.sin(waveT + f * 24) * 58 * Math.sin(f * Math.PI);
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(" ");
    const clayPts = Array.from({ length: 48 }, (_, i) => {
      const f = i / 47;
      const x = (vertical ? 56 : 676) + f * (vertical ? 688 : 500);
      const y = (vertical ? 580 : 276) + Math.sin(waveT * 0.45 + f * 9) * 14 * Math.sin(f * Math.PI);
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(" ");

    if (vertical) {
      return (
        <svg viewBox="0 0 800 760" style={{ width: "100%", height: "100%" }}>
          <rect x={16} y={16} width={768} height={348} rx={12} fill="#09182E" stroke="#F87171" strokeWidth={2.6} />
          <SvgLabelPill x={248} y={64} text="KOBE · RIGID BEDROCK" tone="crimson" fontSize={22} />
          <SvgLabelPill x={636} y={64} text="M6.9 · 20 km" tone="crimson" fontSize={22} />
          <line x1={56} y1={218} x2={744} y2={218} stroke="rgba(248,113,113,0.32)" strokeWidth={1.8} strokeDasharray="8 6" />
          <path d={rockPts} fill="none" stroke="#F87171" strokeWidth={6} />
          <SvgHaloText x={400} y={326} text="SHARP JOLT · HIGHWAYS TOPPLED" fontSize={23} fill="#FECACA" />

          <rect x={16} y={392} width={768} height={352} rx={12} fill="#09182E" stroke="#34D399" strokeWidth={2.6} />
          <SvgLabelPill x={248} y={440} text="KANSAI · 20 m BAY CLAY" tone="cyan" fontSize={22} />
          <SvgLabelPill x={636} y={440} text="0 CRACKS" tone="cyan" fontSize={22} />
          <line x1={56} y1={580} x2={744} y2={580} stroke="rgba(52,211,153,0.32)" strokeWidth={1.8} strokeDasharray="8 6" />
          <path d={clayPts} fill="none" stroke="#34D399" strokeWidth={6} />
          <SvgHaloText x={400} y={704} text="SOFT CLAY DAMPED SHOCK · OPEN" fontSize={23} fill="#A7F3D0" />
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
        <rect x={24} y={24} width={576} height={492} rx={10} fill="#09182E" stroke="#F87171" strokeWidth={2.4} />
        <SvgLabelPill x={240} y={68} text="KOBE MAINLAND · RIGID BEDROCK" tone="crimson" fontSize={17} />
        <SvgLabelPill x={508} y={68} text="M6.9 QUAKE" tone="crimson" fontSize={16} />
        <line x1={64} y1={276} x2={564} y2={276} stroke="rgba(248,113,113,0.3)" strokeWidth={1.5} strokeDasharray="8 6" />
        <path d={rockPts} fill="none" stroke="#F87171" strokeWidth={5} />
        <rect x={76} y={412} width={472} height={62} rx={8} fill="#B91C2E" stroke="#FFFFFF" strokeWidth={1.8} />
        <SvgHaloText x={312} y={450} text="SHARP SHEAR SPIKES · HIGHWAYS COLLAPSED" fontSize={17} fill="#FFFFFF" />

        <rect x={640} y={24} width={576} height={492} rx={10} fill="#09182E" stroke="#34D399" strokeWidth={2.4} />
        <SvgLabelPill x={860} y={68} text="KANSAI ISLAND · 20 m BAY CLAY" tone="cyan" fontSize={17} />
        <SvgLabelPill x={1126} y={68} text="0 CRACKS" tone="cyan" fontSize={16} />
        <line x1={676} y1={276} x2={1176} y2={276} stroke="rgba(52,211,153,0.3)" strokeWidth={1.5} strokeDasharray="8 6" />
        <path d={clayPts} fill="none" stroke="#34D399" strokeWidth={5} />
        <rect x={692} y={412} width={472} height={62} rx={8} fill="#0A2A1E" stroke="#34D399" strokeWidth={1.8} />
        <SvgHaloText x={928} y={450} text="SOFT MUD ABSORBED SHOCK · RELIEF HUB OPEN" fontSize={17} fill="#A7F3D0" />
      </svg>
    );
  }

  // Default Mode: Differential Terminal Tilt -> 900 Jacks + Steel Shim Plates
  const isJacking = p >= 0.48;
  const sagProgress = interpolate(p, [0, 0.42], [0, 1], CLAMP);
  const fixProgress = interpolate(p, [0.48, 0.92], [0, 1], CLAMP);
  const centerSagPx = Math.round(sagProgress * 46 * (1 - fixProgress));
  const shimH = Math.round(fixProgress * 34);

  const vw = vertical ? 800 : 1240;
  const vh = vertical ? 740 : 540;
  const leftX = vertical ? 96 : 160;
  const rightX = vertical ? 704 : 1080;
  const midX = (leftX + rightX) / 2;
  const baseRoofY = vertical ? 248 : 186;
  const baseFloorY = vertical ? 366 : 292;
  const clayTopY = vertical ? 484 : 386;

  return (
    <svg viewBox={`0 0 ${vw} ${vh}`} style={{ width: "100%", height: "100%" }}>
      <rect x={16} y={16} width={vw - 32} height={vh - 32} rx={12} fill="#08162B" stroke={isJacking ? "#34D399" : "#F87171"} strokeWidth={2.6} />

      {/* Top Status Pills (non-overlapping concise labels in 9:16) */}
      <SvgLabelPill
        x={vertical ? 236 : 300}
        y={66}
        text={
          vertical
            ? (isJacking ? "HYDRAULIC LIFT + SHIMS" : "DIFFERENTIAL CLAY SAG")
            : (isJacking ? "PHASE 2 · HYDRAULIC LIFT + STEEL SHIMS" : "PHASE 1 · DIFFERENTIAL CLAY SAG")
        }
        tone={isJacking ? "cyan" : "crimson"}
        fontSize={vertical ? 22 : 17}
      />
      <SvgLabelPill
        x={vertical ? 616 : 958}
        y={66}
        text={
          vertical
            ? (isJacking ? "FLAT: ±2 mm" : `BOW: -${(sagProgress * 4.2).toFixed(1)} cm`)
            : (isJacking ? "TERMINAL FLAT: ±2 mm LASER LOCK" : `CENTER BOW: -${(sagProgress * 4.2).toFixed(1)} cm TILT`)
        }
        tone={isJacking ? "cyan" : "brass"}
        fontSize={vertical ? 22 : 17}
      />

      {/* Laser Level Datum Line */}
      <line x1={leftX - 30} y1={baseFloorY} x2={rightX + 30} y2={baseFloorY} stroke="#34D399" strokeWidth={2.2} strokeDasharray="10 6" />
      <SvgHaloText x={vertical ? midX : rightX - 90} y={baseFloorY - 14} text="LASER LEVEL DATUM" fontSize={vertical ? 20 : 15} fill="#34D399" />

      {/* Settling Clay Floor (bows permanently downward in middle!) */}
      <path
        d={`M ${leftX - 40} ${clayTopY} Q ${midX} ${clayTopY + Math.round(sagProgress * 46)} ${rightX + 40} ${clayTopY} L ${rightX + 40} ${vh - 94} L ${leftX - 40} ${vh - 94} Z`}
        fill="#3F4B59"
        stroke="#94A3B8"
        strokeWidth={2}
      />

      {/* 7 Representative Columns out of 900 */}
      {Array.from({ length: 7 }).map((_, i) => {
        const f = i / 6;
        const cx = leftX + f * (rightX - leftX);
        const bowl = Math.sin(f * Math.PI);
        const pierDrop = Math.round(sagProgress * 46 * bowl);
        const roofDrop = Math.round(centerSagPx * bowl);
        const colShim = Math.round(shimH * bowl);
        return (
          <g key={`jc_${i}`}>
            {/* Concrete Pedestal sinking with clay */}
            <rect x={cx - 24} y={clayTopY - 16 + pierDrop} width={48} height={22} rx={3} fill="#94A3B8" stroke="#0F172A" strokeWidth={1.6} />
            {/* Machined Brushed-Steel Shim Plates inserted in Phase 2 */}
            {colShim > 2 && (
              <rect x={cx - 18} y={clayTopY - 16 + pierDrop - colShim} width={36} height={colShim} fill="#E2E8F0" stroke="#38BDF8" strokeWidth={1.8} />
            )}
            {/* Yellow Hydraulic Jacks flanking center piers during lift */}
            {isJacking && bowl > 0.4 && (
              <>
                <rect x={cx - 32} y={clayTopY - 46 + pierDrop} width={11} height={30} rx={2} fill="#F5C84B" stroke="#0F172A" strokeWidth={1.4} />
                <rect x={cx + 21} y={clayTopY - 46 + pierDrop} width={11} height={30} rx={2} fill="#F5C84B" stroke="#0F172A" strokeWidth={1.4} />
              </>
            )}
            {/* Steel H-Beam Column */}
            <rect
              x={cx - 9}
              y={baseFloorY + roofDrop}
              width={18}
              height={Math.max(40, clayTopY - 16 + pierDrop - colShim - (baseFloorY + roofDrop))}
              fill="#CBD5E1"
              stroke="#0F172A"
              strokeWidth={1.6}
            />
          </g>
        );
      })}

      {/* Renzo Piano 1.7 km Curved Steel Terminal Deck & Airfoil Roof */}
      <path
        d={`M ${leftX - 24} ${baseFloorY} Q ${midX} ${baseFloorY + centerSagPx} ${rightX + 24} ${baseFloorY} L ${rightX + 24} ${baseFloorY + 14} Q ${midX} ${baseFloorY + centerSagPx + 14} ${leftX - 24} ${baseFloorY + 14} Z`}
        fill="#E2E8F0"
        stroke={centerSagPx > 12 ? "#D91E36" : "#34D399"}
        strokeWidth={2.4}
      />
      <path
        d={`M ${leftX - 24} ${baseRoofY + 26} Q ${midX} ${baseRoofY - 44 + centerSagPx} ${rightX + 24} ${baseRoofY + 26}`}
        fill="none"
        stroke="#BAE6FD"
        strokeWidth={6}
      />

      {/* Footer Explanatory Caption */}
      <SvgHaloText
        x={vw / 2}
        y={vh - 42}
        text={
          vertical
            ? (isJacking ? "900 PIERS · JACKS + SHIMS HOLD ±2 mm" : "CENTER SAGS · 1.7 km ROOF TRUSSES BEND")
            : (isJacking
                ? "900 ADJUSTABLE BASEMENT PIERS · HYDRAULIC JACKS + STEEL SHIMS RESTORE ±2 mm FLATNESS"
                : "CENTER SINKS FASTER THAN EDGES · UNEVEN SAG WOULD SNAP 1.7 km ROOF TRUSSES")
        }
        fontSize={vertical ? 22 : 17}
        fill={isJacking ? "#A7F3D0" : "#FECACA"}
      />
    </svg>
  );
};

/* ==========================================================================
 * 4. SeawallTyphoonSurgeSim — 2018 Typhoon Jebi (+3.29 m Overtop) vs Raised 5.40 m Wall
 * ========================================================================== */
export const SeawallTyphoonSurgeSim: React.FC<{
  vertical?: boolean;
}> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 12)], [0, 1], CLAMP);
  const wavePhase = p * Math.PI * 5;

  const surgeRise = interpolate(p, [0, 0.55], [0, 1], CLAMP);
  const jebiWaterY = 310 - Math.round(surgeRise * 124); // rises above 2.70 m wall at y=224!
  const wall2018TopY = 224;
  const wall2021TopY = 148;

  if (vertical) {
    return (
      <svg viewBox="0 0 920 820" style={{ width: "100%", height: "100%" }}>
        <rect x={24} y={24} width={872} height={368} rx={12} fill="#09182E" stroke="#F87171" strokeWidth={2.4} />
        <SvgLabelPill x={256} y={66} text="2018 TYPHOON JEBI · OVERTOPPED" tone="crimson" fontSize={18} />
        <SvgLabelPill x={718} y={66} text="+59 cm SPILL" tone="crimson" fontSize={18} />
        <rect x={44} y={jebiWaterY} width={420} height={376 - jebiWaterY} fill="rgba(29, 78, 216, 0.72)" />
        <rect x={430} y={wall2018TopY} width={48} height={152} fill="#94A3B8" stroke="#FFFFFF" strokeWidth={2} />
        <rect x={478} y={266} width={394} height={110} fill="#334155" />
        {surgeRise > 0.7 && (
          <rect x={478} y={236} width={394} height={30} fill="rgba(56, 189, 248, 0.65)" />
        )}
        <SvgHaloText x={225} y={178} text="+3.29 m STORM SURGE" fontSize={19} fill="#FECACA" />
        <SvgHaloText x={675} y={214} text="2.70 m SUNKEN WALL -> RUNWAY FLOODED" fontSize={17} fill="#FFFFFF" />

        <rect x={24} y={420} width={872} height={376} rx={12} fill="#09182E" stroke="#34D399" strokeWidth={2.4} />
        <SvgLabelPill x={274} y={462} text="$500M RAISED PARAPET + TETRAPODS" tone="cyan" fontSize={18} />
        <SvgLabelPill x={734} y={462} text="5.40 m CREST" tone="navy" fontSize={18} />
        <rect x={44} y={596} width={420} height={180} fill="rgba(29, 78, 216, 0.68)" />
        <rect x={430} y={528} width={52} height={248} fill="#E2E8F0" stroke="#34D399" strokeWidth={2.4} />
        <rect x={482} y={662} width={390} height={114} fill="#1E293B" />
        <SvgHaloText x={676} y={634} text="DRY TARMAC · SEALED VAULTS · PUMPS" fontSize={18} fill="#A7F3D0" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Left: Sept 4, 2018 Typhoon Jebi Overtop */}
      <rect x={24} y={24} width={576} height={492} rx={10} fill="#09182E" stroke="#F87171" strokeWidth={2.4} />
      <SvgLabelPill x={218} y={68} text="SEPT 4, 2018 · TYPHOON JEBI" tone="crimson" fontSize={17} />
      <SvgLabelPill x={496} y={68} text="+59 cm OVERTOP" tone="crimson" fontSize={16} />

      {/* Bay water rising past 2.70 m wall */}
      <path
        d={`M 44 ${jebiWaterY} Q 150 ${jebiWaterY - 14 + Math.sin(wavePhase) * 8} 290 ${jebiWaterY} L 290 468 L 44 468 Z`}
        fill="rgba(37, 99, 235, 0.72)"
      />
      {/* Original Sunken 2.70 m Seawall */}
      <rect x={274} y={wall2018TopY} width={44} height={244} fill="#94A3B8" stroke="#E2E8F0" strokeWidth={2} />
      {/* Runway Apron */}
      <rect x={318} y={288} width={262} height={180} fill="#334155" stroke="#64748B" strokeWidth={1.8} />
      {surgeRise > 0.65 && (
        <>
          <path d={`M 268 ${jebiWaterY + 8} Q 320 ${wall2018TopY - 20} 364 274 L 580 274 L 580 288 L 318 288 L 318 ${wall2018TopY} Z`} fill="rgba(56, 189, 248, 0.72)" />
          <rect x={338} y={322} width={224} height={44} rx={6} fill="#B91C2E" stroke="#FFFFFF" strokeWidth={1.8} />
          <SvgHaloText x={450} y={350} text="RUNWAY A FLOODED (50 cm)" fontSize={15} fill="#FFFFFF" />
        </>
      )}
      <SvgHaloText x={156} y={160} text="+3.29 m SURGE" fontSize={18} fill="#FECACA" />
      <SvgHaloText x={448} y={208} text="WALL: 2.70 m FREEBOARD" fontSize={16} fill="#F5C84B" />
      <SvgHaloText x={312} y={494} text="8,000 STRANDED · SKY GATE BRIDGE HIT BY TANKER" fontSize={15} fill="#FECACA" />

      {/* Right: Post-2018 $500M Raised 5.40 m Wall + Tetrapods */}
      <rect x={640} y={24} width={576} height={492} rx={10} fill="#09182E" stroke="#34D399" strokeWidth={2.4} />
      <SvgLabelPill x={838} y={68} text="POST-2018 · $500M UPGRADE" tone="cyan" fontSize={17} />
      <SvgLabelPill x={1114} y={68} text="5.40 m CREST" tone="navy" fontSize={16} />

      {/* Deflected Bay Wave + Tetrapods */}
      <path
        d={`M 660 ${Math.max(206, jebiWaterY + 22)} Q 760 ${Math.max(194, jebiWaterY + 8) + Math.cos(wavePhase) * 8} 864 ${Math.max(206, jebiWaterY + 22)} L 864 468 L 660 468 Z`}
        fill="rgba(37, 99, 235, 0.72)"
      />
      {[818, 840, 862].map((tx, i) => (
        <polygon key={`tp16_${i}`} points={`${tx},296 ${tx + 18},248 ${tx + 36},296`} fill="#CBD5E1" stroke="#1E293B" strokeWidth={2} />
      ))}
      {/* Raised Curved Wave-Return Parapet (+2.70 m Concrete) */}
      <rect x={890} y={wall2018TopY} width={44} height={244} fill="#94A3B8" stroke="#E2E8F0" strokeWidth={1.8} />
      <path d={`M 884 ${wall2018TopY} Q 872 184 894 ${wall2021TopY} L 934 ${wall2021TopY} L 934 ${wall2018TopY} Z`} fill="#E2E8F0" stroke="#34D399" strokeWidth={2.4} />

      {/* Protected Dry Runway & Sealed Vault */}
      <rect x={934} y={288} width={262} height={180} fill="#1E293B" stroke="#34D399" strokeWidth={1.8} />
      <rect x={960} y={322} width={212} height={44} rx={6} fill="#0A2A1E" stroke="#34D399" strokeWidth={1.8} />
      <SvgHaloText x={1066} y={350} text="DRY TARMAC + SUMP PUMPS" fontSize={15} fill="#A7F3D0" />
      <SvgHaloText x={1066} y={182} text="+2.70 m CURVED PARAPET" fontSize={16} fill="#34D399" />
      <SvgHaloText x={928} y={494} text="2.70 m + 2.70 m = 5.40 m CREST ABOVE MEAN TIDE" fontSize={15} fill="#A7F3D0" />
    </svg>
  );
};
