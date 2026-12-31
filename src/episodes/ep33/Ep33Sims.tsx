import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import {
  DimensionLine,
  ForceVector,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
} from "../../components/v10";

const simSvgStyle = (vertical: boolean): React.CSSProperties =>
  vertical
    ? { width: "96%", height: "98%", marginRight: "auto", display: "block" }
    : { width: "100%", height: "100%", display: "block" };

/**
 * 1. FaultReturnCircuitSim (Ch01, Ch05, Short1)
 *    Debunks the "earth sponge" myth by tracing the closed electrical return circuit:
 *    500 kV Transformer Neutral -> Overhead Phase -> Snapped Wire -> 1,800°C Fulgurite Crater
 *    -> High-Resistance 100 Ω·m Wet Clay Earth Return -> Back up Transformer Neutral Ground Rod.
 *    Portrait 9:16 uses tall viewBox="0 0 760 1040" + large legible 18-20px pills.
 */
export const FaultReturnCircuitSim: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = Math.min(1, frame / Math.max(1, durationInFrames - 1));
  const phase = (frame * 0.038) % 1;
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.25);

  const vw = vertical ? 760 : 1240;
  const vh = vertical ? 1040 : 540;
  const gY = vertical ? 540 : 286;
  const leftX = vertical ? 132 : 210;
  const rightX = vertical ? 616 : 980;
  const topY = vertical ? 240 : 112;
  const retY = vertical ? 780 : 422;
  const pillFs = vertical ? 18 : 13;

  return (
    <svg viewBox={`0 0 ${vw} ${vh}`} style={simSvgStyle(vertical)}>
      <SvgHaloText
        x={vw / 2}
        y={vertical ? 44 : 32}
        text={vertical ? "CLOSED FAULT RETURN · SOIL IS A RESISTOR" : "CLOSED FAULT RETURN CIRCUIT · SOIL IS A RESISTOR, NOT A SPONGE"}
        fontSize={vertical ? 20 : 14}
        fill="#BAE6FD"
      />

      {/* Earth Subsurface Cutaway */}
      <rect
        x={vertical ? 34 : 56}
        y={gY}
        width={vw - (vertical ? 68 : 112)}
        height={vh - gY - (vertical ? 54 : 46)}
        rx={8}
        fill="rgba(12,38,80,0.68)"
        stroke="rgba(186,230,253,0.48)"
        strokeWidth={2.4}
      />

      {/* Substation Transformer Symbol (Left) */}
      <g transform={`translate(${leftX}, ${gY})`}>
        <rect
          x={vertical ? -56 : -46}
          y={vertical ? -168 : -124}
          width={vertical ? 112 : 92}
          height={vertical ? 168 : 124}
          rx={6}
          fill="rgba(51,65,85,0.85)"
          stroke="#E2E8F0"
          strokeWidth={2.6}
        />
        <circle cx={vertical ? -16 : -12} cy={vertical ? -84 : -62} r={vertical ? 28 : 22} fill="none" stroke="#F5C84B" strokeWidth={3} />
        <circle cx={vertical ? 18 : 14} cy={vertical ? -84 : -62} r={vertical ? 28 : 22} fill="none" stroke="#38BDF8" strokeWidth={3} />
        {/* Neutral Ground Lead Down Into Earth */}
        <line x1={0} y1={0} x2={0} y2={retY - gY} stroke="#F59E0B" strokeWidth={vertical ? 7 : 5.5} />
        <circle cx={0} cy={retY - gY} r={vertical ? 11 : 8} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={1.8} />
      </g>

      {/* Overhead 500 kV Phase Conductor + Snapped Tip */}
      <path
        d={`M ${leftX} ${gY - (vertical ? 168 : 124)} L ${leftX} ${topY} L ${rightX - (vertical ? 110 : 100)} ${topY} Q ${rightX - 30} ${topY + (vertical ? 64 : 34)} ${rightX} ${gY}`}
        fill="none"
        stroke="#F8FAFC"
        strokeWidth={vertical ? 5 : 3.6}
      />

      {/* Snapped Fault Crater & 1,800°C Fulgurite Sand-Glass Root */}
      <circle cx={rightX} cy={gY} r={(vertical ? 20 : 14) + pulse * 8} fill="rgba(217,30,54,0.44)" stroke="#F5C84B" strokeWidth={2.6} />
      <circle cx={rightX} cy={gY} r={vertical ? 10 : 7} fill="#FFFFFF" />
      <path
        d={`M ${rightX} ${gY + 6} L ${rightX - 18} ${gY + (vertical ? 78 : 48)} L ${rightX + 12} ${gY + (vertical ? 138 : 86)} L ${rightX - 8} ${gY + (vertical ? 196 : 122)}`}
        fill="none"
        stroke="#F59E0B"
        strokeWidth={vertical ? 5.2 : 3.8}
        strokeLinecap="round"
      />

      {/* Deep Earth Return Streamlines (Curving From Fault Right -> Neutral Ground Left) */}
      {(vertical ? [-62, 0, 68] : [-34, 0, 38]).map((dy, idx) => {
        const midX = (leftX + rightX) / 2;
        const ctrlY = retY + dy;
        const dPath = `M ${rightX} ${gY + 8} Q ${midX} ${ctrlY} ${leftX} ${retY}`;
        const tDot = (phase + idx * 0.28) % 1;
        const inv = 1 - tDot;
        const px = inv * inv * rightX + 2 * inv * tDot * midX + tDot * tDot * leftX;
        const py = inv * inv * (gY + 8) + 2 * inv * tDot * ctrlY + tDot * tDot * retY;
        return (
          <g key={`ret_${idx}`}>
            <path
              d={dPath}
              fill="none"
              stroke={idx === 1 ? "#F5C84B" : "rgba(56,189,248,0.72)"}
              strokeWidth={idx === 1 ? (vertical ? 4.4 : 3) : (vertical ? 2.8 : 2)}
              strokeDasharray="12 8"
            />
            <circle cx={px} cy={py} r={idx === 1 ? (vertical ? 9 : 6.5) : (vertical ? 7 : 5)} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={1.6} />
          </g>
        );
      })}

      {/* Overhead Forward Current Vector */}
      <ForceVector
        x1={leftX + (vertical ? 48 : 70)}
        y1={topY - (vertical ? 34 : 22)}
        x2={rightX - (vertical ? 90 : 150)}
        y2={topY - (vertical ? 34 : 22)}
        label="500 kV FAULT CURRENT →"
        accent
      />

      {/* Parked Clean Pills */}
      <SvgLabelPill
        x={vertical ? 42 : leftX + 10}
        y={vertical ? 132 : gY - 152}
        anchor={vertical ? "start" : "middle"}
        text="TRANSFORMER NEUTRAL SOURCE"
        tone="navy"
        fontSize={pillFs}
      />
      <SvgLabelPill
        x={vertical ? vw - 42 : rightX - 40}
        y={vertical ? gY - 118 : gY - 82}
        anchor={vertical ? "end" : "middle"}
        text="1,800°C FULGURITE CRATER"
        tone="crimson"
        fontSize={pillFs}
      />
      <SvgLabelPill
        x={vw / 2}
        y={vertical ? 928 : retY + 54}
        text={
          progress > 0.55
            ? vertical
              ? "100 Ω·m CLAY · 6B× WORSE THAN Cu"
              : "EARTH RETURN: 100 Ω·m CLAY (6B× WORSE THAN Cu)"
            : vertical
              ? "CURRENT LOOPS BACK TO NEUTRAL"
              : "CURRENT MUST LOOP BACK TO TRANSFORMER NEUTRAL"
        }
        tone="brass"
        fontSize={pillFs}
      />
    </svg>
  );
};

/**
 * 2. StepPotentialGradientSim (Ch02, Short1)
 *    Analytical V(r) = (ρ · I) / (2π · r) potential funnel showing exact 12,000 V @ 1 m vs 6,000 V @ 2 m
 *    = 6,000 V step voltage -> 6 A through 1,000 Ω body (60× lethal 100 mA), contrasted with
 *    shuffled-feet mode (ankles glued -> ~0 V difference across soles).
 *    Portrait 9:16 reflows into tall 760×1040 layout: curve on top (y=115..510), large concentric boot rings below (y=585..980).
 */
export const StepPotentialGradientSim: React.FC<{
  mode?: "stride" | "shuffle";
  vertical?: boolean;
}> = ({ mode = "stride", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = Math.min(1, frame / Math.max(1, durationInFrames - 1));
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.26);

  const vw = vertical ? 760 : 1240;
  const vh = vertical ? 1040 : 540;
  const plotL = vertical ? 96 : 124;
  const plotR = vertical ? 718 : 1140;
  const plotT = vertical ? 126 : 94;
  const plotB = vertical ? 496 : 332;
  const plotW = plotR - plotL;
  const plotH = plotB - plotT;
  const pillFs = vertical ? 17 : 13;

  // Map radial distance r in [0.45 m .. 5.0 m] -> x, Voltage V in [0 .. 20 kV] -> y
  const rToX = (r: number) => plotL + ((r - 0.45) / (5.0 - 0.45)) * plotW;
  const vToY = (kv: number) => plotB - Math.min(1, kv / 20) * plotH;

  // Exact analytical 1/r curve anchored at V(1.0 m) = 12.0 kV -> V(2.0 m) = 6.0 kV
  const pts: string[] = [];
  for (let i = 0; i <= 48; i++) {
    const r = 0.62 + (i / 48) * 4.38;
    const kv = 12.0 / r;
    pts.push(`${i === 0 ? "M" : "L"} ${rToX(r).toFixed(1)} ${vToY(kv).toFixed(1)}`);
  }
  const curveD = pts.join(" ");

  const x1 = rToX(1.0);
  const y1 = vToY(12.0);
  const x2 = rToX(mode === "stride" ? 2.0 : 1.08);
  const y2 = vToY(mode === "stride" ? 6.0 : 11.1);

  const ringY = vertical ? 746 : 446;

  return (
    <svg viewBox={`0 0 ${vw} ${vh}`} style={simSvgStyle(vertical)}>
      <SvgHaloText
        x={vw / 2}
        y={vertical ? 42 : 30}
        text={
          mode === "stride"
            ? vertical
              ? "STEP POTENTIAL · V(r) = ρ·I/(2πr) · 1 m = 6,000 V"
              : "STEP POTENTIAL FUNNEL · V(r) = ρ · I / (2π · r) · 1 m STRIDE = 6,000 V"
            : vertical
              ? "SHUFFLE ESCAPE · LOCKED ANKLES ON 1 RING"
              : "SHUFFLE ESCAPE · LOCKED ANKLES KEEP BOTH BOOTS ON ONE RING"
        }
        fontSize={vertical ? 19 : 13}
        fill="#BAE6FD"
      />

      {/* Axes & Grid */}
      <line x1={plotL} y1={plotT} x2={plotL} y2={plotB} stroke="#E2E8F0" strokeWidth={2.5} />
      <line x1={plotL} y1={plotB} x2={plotR} y2={plotB} stroke="#E2E8F0" strokeWidth={2.5} />
      {[4, 8, 12, 16].map((kv) => (
        <g key={`yv_${kv}`}>
          <line x1={plotL} y1={vToY(kv)} x2={plotR} y2={vToY(kv)} stroke="rgba(186,230,253,0.22)" strokeWidth={1.3} strokeDasharray="6 6" />
          <SvgHaloText x={plotL - (vertical ? 44 : 36)} y={vToY(kv) + 6} text={`${kv} kV`} fontSize={vertical ? 16 : 12} fill="#BAE6FD" />
        </g>
      ))}
      {[1, 2, 3, 4, 5].map((rm) => (
        <g key={`xr_${rm}`}>
          <line x1={rToX(rm)} y1={plotB} x2={rToX(rm)} y2={plotB + 10} stroke="#E2E8F0" strokeWidth={2} />
          <SvgHaloText x={rToX(rm)} y={plotB + (vertical ? 34 : 24)} text={`${rm} m`} fontSize={vertical ? 17 : 12} fill="#E2E8F0" />
        </g>
      ))}

      {/* Translucent Danger Area Under 1/r Potential Curve */}
      <path
        d={`${curveD} L ${rToX(5.0).toFixed(1)} ${plotB} L ${rToX(0.62).toFixed(1)} ${plotB} Z`}
        fill={mode === "stride" ? "rgba(217,30,54,0.24)" : "rgba(56,189,248,0.22)"}
      />
      <path d={curveD} fill="none" stroke={mode === "stride" ? "#F5C84B" : "#38BDF8"} strokeWidth={vertical ? 5 : 4} />

      {/* Foot A (1.0 m) & Foot B (2.0 m Stride vs 1.08 m Shuffle) Markers */}
      <line x1={x1} y1={y1} x2={x1} y2={plotB} stroke="#FFFFFF" strokeWidth={2.4} strokeDasharray="6 5" />
      <line x1={x2} y1={y2} x2={x2} y2={plotB} stroke={mode === "stride" ? "#FF6B7E" : "#38BDF8"} strokeWidth={2.4} strokeDasharray="6 5" />
      <circle cx={x1} cy={y1} r={(vertical ? 11 : 8) + pulse * 2.5} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2.4} />
      <circle cx={x2} cy={y2} r={vertical ? 11 : 8} fill={mode === "stride" ? "#F5C84B" : "#38BDF8"} stroke="#FFFFFF" strokeWidth={2.4} />

      {/* ΔV Step Bracket Between Foot 1 & Foot 2 */}
      {mode === "stride" && (
        <g>
          <line x1={x1} y1={y2} x2={x2} y2={y2} stroke="#FF6B7E" strokeWidth={3.2} />
          <line x1={x1} y1={y1} x2={x1} y2={y2} stroke="#FF6B7E" strokeWidth={4} />
        </g>
      )}

      {/* Concentric Top-Down Equipotential Rings Below Plot */}
      <g>
        {vertical && (
          <SvgHaloText
            x={vw / 2}
            y={576}
            text="TOP-DOWN GROUND POTENTIAL RINGS"
            fontSize={17}
            fill="#BAE6FD"
          />
        )}
        {[1, 2, 3, 4].map((rm, idx) => (
          <ellipse
            key={`eq_${rm}`}
            cx={plotL + 18}
            cy={ringY}
            rx={rToX(rm) - (plotL + 18)}
            ry={vertical ? 54 + idx * 32 : 34 + idx * 14}
            fill="none"
            stroke={idx === 0 ? "#D91E36" : idx === 1 ? "#F5C84B" : "#7DD3FC"}
            strokeWidth={idx < 2 ? (vertical ? 3.8 : 2.6) : (vertical ? 2.2 : 1.6)}
            strokeDasharray={idx > 1 ? "9 7" : undefined}
          />
        ))}
        {/* Boot Icons on Ground Rings */}
        <rect
          x={x1 - (vertical ? 16 : 12)}
          y={ringY - (vertical ? 16 : 12)}
          width={vertical ? 32 : 24}
          height={vertical ? 32 : 24}
          rx={6}
          fill="#FFFFFF"
          stroke="#0F3E7E"
          strokeWidth={2.8}
        />
        <rect
          x={x2 - (vertical ? 16 : 12)}
          y={ringY - (vertical ? 16 : 12)}
          width={vertical ? 32 : 24}
          height={vertical ? 32 : 24}
          rx={6}
          fill={mode === "stride" ? "#D91E36" : "#38BDF8"}
          stroke="#FFFFFF"
          strokeWidth={2.5}
        />
      </g>

      {/* Staggered Open-Space Pills — ZERO overlap on both 16:9 and 9:16 */}
      <SvgLabelPill
        x={vertical ? x1 + 26 : x1 + 126}
        y={vertical ? y1 - 36 : y1 - 24}
        anchor={vertical ? "start" : "middle"}
        text="1 m RING: 12,000 V"
        tone="crimson"
        fontSize={pillFs}
      />
      <SvgLabelPill
        x={vertical ? x2 + 24 : mode === "stride" ? x2 + 132 : x2 + 124}
        y={vertical ? (mode === "stride" ? y2 - 34 : y2 + 44) : mode === "stride" ? y2 - 22 : y2 + 34}
        anchor={vertical ? "start" : "middle"}
        text={mode === "stride" ? "2 m RING: 6,000 V" : "ANKLES LOCKED: ~0 V Δ"}
        tone={mode === "stride" ? "brass" : "navy"}
        fontSize={pillFs}
      />
      <SvgLabelPill
        x={plotR - 10}
        y={vertical ? plotT + 28 : plotT + 26}
        anchor="end"
        text={
          mode === "stride"
            ? progress > 0.45
              ? vertical
                ? "6,000 V ÷ 1 kΩ = 6 A (60×)"
                : "ΔV = 6,000 V / 1,000 Ω = 6 A (60× LETHAL)"
              : "1 STRIDE = 6,000 V DROP"
            : vertical
              ? "BIRD-ON-WIRE · ZERO CURRENT"
              : "BIRD-ON-WIRE PHYSICS · ZERO HEART CURRENT"
        }
        tone={mode === "stride" ? "crimson" : "brass"}
        fontSize={pillFs}
      />
      <SvgLabelPill
        x={vertical ? vw / 2 : plotR - 12}
        y={vertical ? 966 : ringY + 54}
        anchor={vertical ? "middle" : "end"}
        text={mode === "stride" ? "LETHAL FIBRILLATION LIMIT: 100 mA" : "SHUFFLE 10 m CLEAR OF WIRE"}
        tone="navy"
        fontSize={pillFs}
      />
    </svg>
  );
};

/**
 * 3. CopperGridGraniteSim (Ch03, Ch04, Short2)
 *    mode="grid":
 *      - 16:9: Left Single Rod (30 Ω -> 30 kV spike) vs Right 4/0 Copper Waffle (0.5 Ω flat 10 kV raft)
 *      - 9:16: Vertically stacked full-width panels (Top: Single Rod, Bottom: Copper Waffle) for huge mobile legibility!
 *    mode="granite":
 *      - Wet 100 Ω·m clay vs 15 cm washed 3,000 Ω·m crushed granite (+13 kΩ in series with 1 kΩ body = 14 kΩ = 14× safe!)
 */
export const CopperGridGraniteSim: React.FC<{
  mode?: "grid" | "granite";
  vertical?: boolean;
}> = ({ mode = "grid", vertical = false }) => {
  const frame = useCurrentFrame();
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.24);
  const vw = vertical ? 760 : 1240;
  const vh = vertical ? 1040 : 540;
  const pillFs = vertical ? 18 : 13;

  if (mode === "grid") {
    if (vertical) {
      // Dedicated Tall 9:16 Vertical Stack (Zero Horizontal Cramping!)
      const topGroundY = 334;
      const botGroundY = 768;
      const cx = vw / 2;
      return (
        <svg viewBox={`0 0 ${vw} ${vh}`} style={simSvgStyle(true)}>
          <SvgHaloText
            x={cx}
            y={42}
            text="SINGLE 3 m ROD (30 Ω) VS 4/0 COPPER WAFFLE (0.5 Ω)"
            fontSize={19}
            fill="#BAE6FD"
          />

          {/* TOP PANEL: Single 3 m Copper Rod Steep Spike */}
          <line x1={60} y1={topGroundY} x2={vw - 60} y2={topGroundY} stroke="#E2E8F0" strokeWidth={2.8} />
          <path
            d={`M 76 ${topGroundY - 8} Q ${cx - 120} ${topGroundY - 26} ${cx - 40} ${topGroundY - 126} L ${cx} ${topGroundY - 208} L ${cx + 40} ${topGroundY - 126} Q ${cx + 120} ${topGroundY - 26} ${vw - 76} ${topGroundY - 8}`}
            fill="rgba(217,30,54,0.3)"
            stroke="#FF6B7E"
            strokeWidth={4.4}
          />
          <line x1={cx} y1={topGroundY} x2={cx} y2={topGroundY + 110} stroke="#EA580C" strokeWidth={9} strokeLinecap="round" />
          <circle cx={cx} cy={topGroundY - 208} r={9 + pulse * 3} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2} />
          <SvgLabelPill x={cx} y={topGroundY - 242} text="1 ROD: 30 Ω → 30 kV SPIKE" tone="crimson" fontSize={18} />
          <SvgLabelPill x={cx} y={topGroundY + 148} text="STEEP LETHAL STEP CLIFF" tone="crimson" fontSize={18} />

          {/* Horizontal Divider */}
          <line x1={48} y1={528} x2={vw - 48} y2={528} stroke="rgba(186,230,253,0.48)" strokeWidth={2.4} strokeDasharray="10 8" />

          {/* BOTTOM PANEL: Buried 4/0 Exothermic Welded Copper Waffle Flattened Plateau */}
          <line x1={60} y1={botGroundY} x2={vw - 60} y2={botGroundY} stroke="#E2E8F0" strokeWidth={2.8} />
          <path
            d={`M 82 ${botGroundY - 8} L 146 ${botGroundY - 134} L ${vw - 146} ${botGroundY - 134} L ${vw - 82} ${botGroundY - 8}`}
            fill="rgba(56,189,248,0.24)"
            stroke={V10_COLORS.brass}
            strokeWidth={4.6}
          />
          {/* Buried Grid Bus & Vertical Rods */}
          <line x1={146} y1={botGroundY + 62} x2={vw - 146} y2={botGroundY + 62} stroke="#F59E0B" strokeWidth={8} />
          {[0, 0.25, 0.5, 0.75, 1].map((frac, idx) => {
            const rx = 146 + frac * (vw - 292);
            return (
              <g key={`vgr_${idx}`}>
                <line x1={rx} y1={botGroundY + 62} x2={rx} y2={botGroundY + 148} stroke="#EA580C" strokeWidth={6} />
                <circle cx={rx} cy={botGroundY + 62} r={8.5} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={1.8} />
              </g>
            );
          })}
          <SvgLabelPill x={cx} y={botGroundY - 172} text="0.5 Ω GRID · 20 kA = 10 kV RAFT" tone="brass" fontSize={18} />
          <SvgLabelPill x={cx} y={botGroundY + 194} text="2,500°C THERMITE WELDS · FLAT YARD" tone="navy" fontSize={18} />
        </svg>
      );
    }

    // 16:9 Side-by-Side Comparison
    const midY = 292;
    const leftC = 320;
    const rightC = 910;
    return (
      <svg viewBox={`0 0 ${vw} ${vh}`} style={simSvgStyle(false)}>
        <SvgHaloText
          x={vw / 2}
          y={32}
          text="SINGLE 3 m ROD (30 Ω) VS BURIED 4/0 COPPER WAFFLE (0.5 Ω EQUIPOTENTIAL RAFT)"
          fontSize={13}
          fill="#BAE6FD"
        />
        <line x1={vw / 2} y1={66} x2={vw / 2} y2={vh - 44} stroke="rgba(186,230,253,0.42)" strokeWidth={2} strokeDasharray="8 6" />

        {/* Left: Single Rod Steep Spike */}
        <line x1={68} y1={midY} x2={vw / 2 - 28} y2={midY} stroke="#E2E8F0" strokeWidth={2.2} />
        <path
          d={`M 78 ${midY - 8} Q ${leftC - 54} ${midY - 22} ${leftC - 20} ${midY - 110} L ${leftC} ${midY - 188} L ${leftC + 20} ${midY - 110} Q ${leftC + 54} ${midY - 22} ${vw / 2 - 38} ${midY - 8}`}
          fill="rgba(217,30,54,0.28)"
          stroke="#FF6B7E"
          strokeWidth={3.6}
        />
        <line x1={leftC} y1={midY} x2={leftC} y2={midY + 132} stroke="#EA580C" strokeWidth={7} strokeLinecap="round" />
        <circle cx={leftC} cy={midY - 188} r={7 + pulse * 3} fill="#D91E36" stroke="#FFFFFF" strokeWidth={1.6} />

        {/* Right: Exothermic Welded Copper Grid Flattened Plateau */}
        <line x1={vw / 2 + 28} y1={midY} x2={vw - 68} y2={midY} stroke="#E2E8F0" strokeWidth={2.2} />
        <path
          d={`M ${vw / 2 + 40} ${midY - 8} L ${vw / 2 + 86} ${midY - 112} L ${vw - 114} ${midY - 112} L ${vw - 74} ${midY - 8}`}
          fill="rgba(56,189,248,0.22)"
          stroke={V10_COLORS.brass}
          strokeWidth={3.6}
        />
        {/* Buried Grid Bus & Vertical Rods */}
        <line x1={vw / 2 + 86} y1={midY + 56} x2={vw - 114} y2={midY + 56} stroke="#F59E0B" strokeWidth={6} />
        {[0, 0.25, 0.5, 0.75, 1].map((frac, idx) => {
          const rx = vw / 2 + 86 + frac * (vw - 114 - (vw / 2 + 86));
          return (
            <g key={`gr_${idx}`}>
              <line x1={rx} y1={midY + 56} x2={rx} y2={midY + 136} stroke="#EA580C" strokeWidth={4.8} />
              <circle cx={rx} cy={midY + 56} r={6.5} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={1.4} />
            </g>
          );
        })}

        {/* Clean Parked Pills */}
        <SvgLabelPill x={leftC} y={midY - 216} text="1 ROD: 30 Ω -> 30 kV SPIKE" tone="crimson" fontSize={13} />
        <SvgLabelPill x={leftC} y={midY + 168} text="STEEP LETHAL STEP CLIFF" tone="crimson" fontSize={13} />
        <SvgLabelPill x={rightC} y={midY - 156} text="0.5 Ω GRID · 20 kA = 10 kV RAFT" tone="brass" fontSize={13} />
        <SvgLabelPill x={rightC} y={midY + 168} text="2,500°C THERMITE WELDS · FLAT YARD" tone="navy" fontSize={13} />
      </svg>
    );
  }

  // mode === "granite": Series Resistor Divider (13,000 Ω Crushed Granite + 1,000 Ω Human Body = 14,000 Ω)
  const gY = vertical ? 448 : 254;
  const rockH = vertical ? 154 : 76;
  const bootLX = vertical ? 216 : 410;
  const bootRX = vertical ? 544 : 830;

  return (
    <svg viewBox={`0 0 ${vw} ${vh}`} style={simSvgStyle(vertical)}>
      <SvgHaloText
        x={vw / 2}
        y={vertical ? 42 : 32}
        text={
          vertical
            ? "IEEE STD 80 SURFACE LAYER · +13 kΩ GRANITE"
            : "IEEE STD 80 SURFACE LAYER · 15 cm WASHED GRANITE SERIES RESISTANCE (+13 kΩ)"
        }
        fontSize={vertical ? 19 : 13}
        fill="#BAE6FD"
      />

      {/* Clay Subsoil Layer */}
      <rect
        x={vertical ? 40 : 68}
        y={gY + rockH}
        width={vw - (vertical ? 80 : 136)}
        height={vh - (gY + rockH) - (vertical ? 54 : 48)}
        rx={8}
        fill="rgba(12,38,80,0.74)"
        stroke="#7DD3FC"
        strokeWidth={2.4}
      />
      {/* 15 cm Crushed Washed Granite Blanket (3,000 Ω·m, Drained Air Gaps) */}
      <rect
        x={vertical ? 40 : 68}
        y={gY}
        width={vw - (vertical ? 80 : 136)}
        height={rockH}
        fill="rgba(226,232,240,0.28)"
        stroke={V10_COLORS.brass}
        strokeWidth={3}
      />
      {Array.from({ length: vertical ? 15 : 28 }, (_, i) => {
        const sx = (vertical ? 64 : 86) + i * (vertical ? 42 : 38);
        const sy = gY + (vertical ? 28 : 18) + (i % 3) * (vertical ? 40 : 20);
        const sc = vertical ? 1.45 : 1;
        return (
          <polygon
            key={`rk_${i}`}
            points={`${sx},${sy} ${sx + 14 * sc},${sy - 6 * sc} ${sx + 22 * sc},${sy + 6 * sc} ${sx + 7 * sc},${sy + 11 * sc}`}
            fill="rgba(241,245,249,0.86)"
            stroke="#0F3E7E"
            strokeWidth={1.3}
          />
        );
      })}

      {/* Series Circuit Diagram: Boot L -> R_rock (6.5 kΩ) -> Body (1 kΩ) -> R_rock (6.5 kΩ) -> Boot R */}
      <path
        d={`M ${bootLX} ${gY} L ${bootLX} ${gY - (vertical ? 200 : 122)} L ${bootRX} ${gY - (vertical ? 200 : 122)} L ${bootRX} ${gY}`}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={vertical ? 4.8 : 3.4}
      />
      {/* Body Resistance Box (1,000 Ω) */}
      <rect
        x={vw / 2 - (vertical ? 168 : 110)}
        y={gY - (vertical ? 242 : 148)}
        width={vertical ? 336 : 220}
        height={vertical ? 84 : 52}
        rx={8}
        fill="rgba(217,30,54,0.9)"
        stroke="#FFFFFF"
        strokeWidth={2.5}
      />
      <SvgHaloText
        x={vw / 2}
        y={gY - (vertical ? 192 : 117)}
        text="HUMAN BODY: 1,000 Ω"
        fontSize={vertical ? 22 : 14}
        fill="#FFFFFF"
      />

      {/* Two Boot Footing Contact Blocks */}
      {[bootLX, bootRX].map((bx, idx) => (
        <g key={`boot_${idx}`}>
          <rect
            x={bx - (vertical ? 54 : 36)}
            y={gY - (vertical ? 40 : 26)}
            width={vertical ? 108 : 72}
            height={vertical ? 40 : 26}
            rx={6}
            fill="#F5C84B"
            stroke="#0F3E7E"
            strokeWidth={2.4}
          />
          <SvgHaloText x={bx} y={gY - (vertical ? 14 : 9)} text={`BOOT ${idx + 1}`} fontSize={vertical ? 17 : 11} fill="#0F172A" />
          {/* Resistor Zig-Zag Down Through 15 cm Granite */}
          <path
            d={`M ${bx} ${gY} L ${bx - (vertical ? 18 : 12)} ${gY + rockH * 0.24} L ${bx + (vertical ? 18 : 12)} ${gY + rockH * 0.48} L ${bx - (vertical ? 18 : 12)} ${gY + rockH * 0.72} L ${bx} ${gY + rockH}`}
            fill="none"
            stroke="#F5C84B"
            strokeWidth={vertical ? 5 : 3.4}
          />
        </g>
      ))}

      {/* Vertical DimensionLine with label="" per N-1 safety rule */}
      <DimensionLine x1={vertical ? 68 : 96} y1={gY} x2={vertical ? 68 : 96} y2={gY + rockH} label="" color={V10_COLORS.brass} />

      {/* Parked Pills */}
      {vertical ? (
        <>
          <SvgLabelPill x={vw / 2} y={gY - 102} text="15 cm WASHED GRANITE · 3,000 Ω·m" tone="brass" fontSize={18} />
          <SvgLabelPill x={vw / 2} y={gY + rockH + 86} text="13,000 Ω ROCK + 1,000 Ω BODY" tone="navy" fontSize={18} />
          <SvgLabelPill x={vw / 2} y={gY + rockH + 172} text="= 14,000 Ω TOTAL SERIES PATH" tone="brass" fontSize={18} />
          <SvgLabelPill x={vw / 2} y={gY + rockH + 262} text="14× HIGHER TOLERABLE STEP VOLTAGE" tone="crimson" fontSize={18} />
        </>
      ) : (
        <>
          <SvgLabelPill x={228} y={gY + rockH / 2} text="15 cm WASHED GRANITE" tone="brass" fontSize={pillFs} />
          <SvgLabelPill x={vw - 88} y={gY + rockH / 2} anchor="end" text="3,000 Ω·m (30× CLAY)" tone="brass" fontSize={pillFs} />
          <SvgLabelPill x={vw / 2} y={gY + rockH + 56} text="SERIES CIRCUIT: 13,000 Ω ROCK + 1,000 Ω BODY = 14,000 Ω" tone="navy" fontSize={pillFs} />
          <SvgLabelPill x={vw / 2} y={gY + rockH + 106} text="14× HIGHER TOLERABLE STEP VOLTAGE" tone="crimson" fontSize={pillFs} />
        </>
      )}
    </svg>
  );
};

/**
 * 4. DalzielHeartbeatCurveSim (Ch05, Ch06)
 *    Exact Charles Dalziel (1961) / IEEE Std 80 fibrillation threshold curve I_B(t) = 116 / sqrt(t) mA
 *    for a 50 kg worker across t in [30 ms .. 600 ms].
 *    Staggered 2-tier callout pills: 500 ms (164 mA) vs 50 ms SF6 breaker clear (519 mA = 3.16× safer!).
 */
export const DalzielHeartbeatCurveSim: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.25);
  const vw = vertical ? 760 : 1240;
  const vh = vertical ? 1040 : 540;
  const plotL = vertical ? 112 : 138;
  const plotR = vertical ? 718 : 1134;
  const plotT = vertical ? 128 : 94;
  const plotB = vertical ? 856 : 434;
  const plotW = plotR - plotL;
  const plotH = plotB - plotT;
  const pillFs = vertical ? 17 : 13;

  const tToX = (ms: number) => plotL + ((ms - 20) / (600 - 20)) * plotW;
  const iToY = (ma: number) => plotB - Math.min(1, ma / 750) * plotH;

  // Exact analytical Dalziel curve: I_B(t_sec) = 116 / sqrt(t_sec) mA
  const pts: string[] = [];
  for (let i = 0; i <= 58; i++) {
    const ms = 32 + i * 9.8;
    const ma = 116 / Math.sqrt(ms / 1000);
    pts.push(`${i === 0 ? "M" : "L"} ${tToX(ms).toFixed(1)} ${iToY(ma).toFixed(1)}`);
  }
  const curveD = pts.join(" ");

  const x50 = tToX(50);
  const y50 = iToY(519);
  const x500 = tToX(500);
  const y500 = iToY(164);

  return (
    <svg viewBox={`0 0 ${vw} ${vh}`} style={simSvgStyle(vertical)}>
      <SvgHaloText
        x={vw / 2}
        y={vertical ? 42 : 32}
        text="DALZIEL HEART THRESHOLD (IEEE STD 80) · I = 116 / √t mA (50 kg WORKER)"
        fontSize={vertical ? 18 : 13}
        fill="#BAE6FD"
      />

      {/* Axes */}
      <line x1={plotL} y1={plotT} x2={plotL} y2={plotB} stroke="#E2E8F0" strokeWidth={2.4} />
      <line x1={plotL} y1={plotB} x2={plotR} y2={plotB} stroke="#E2E8F0" strokeWidth={2.4} />

      {[150, 300, 450, 600].map((ma) => (
        <g key={`ym_${ma}`}>
          <line x1={plotL} y1={iToY(ma)} x2={plotR} y2={iToY(ma)} stroke="rgba(186,230,253,0.2)" strokeWidth={1.2} strokeDasharray="6 6" />
          <SvgHaloText x={plotL - (vertical ? 50 : 44)} y={iToY(ma) + 5} text={`${ma} mA`} fontSize={vertical ? 16 : 12} fill="#BAE6FD" />
        </g>
      ))}
      {[50, 150, 300, 500].map((ms) => (
        <g key={`xm_${ms}`}>
          <line x1={tToX(ms)} y1={plotB} x2={tToX(ms)} y2={plotB + 9} stroke="#E2E8F0" strokeWidth={2} />
          <SvgHaloText x={tToX(ms)} y={plotB + (vertical ? 34 : 26)} text={`${ms} ms`} fontSize={vertical ? 16 : 12} fill="#E2E8F0" />
        </g>
      ))}

      {/* Red Fibrillation Danger Region Above Curve */}
      <path
        d={`${curveD} L ${tToX(600).toFixed(1)} ${plotT} L ${tToX(32).toFixed(1)} ${plotT} Z`}
        fill="rgba(217,30,54,0.22)"
      />
      {/* Safe Operating Window Below Curve */}
      <path
        d={`${curveD} L ${tToX(600).toFixed(1)} ${plotB} L ${tToX(32).toFixed(1)} ${plotB} Z`}
        fill="rgba(56,189,248,0.16)"
      />
      <path d={curveD} fill="none" stroke="#F5C84B" strokeWidth={4.2} />

      {/* 50 ms SF6 Breaker Clear Point (519 mA) */}
      <line x1={x50} y1={plotT} x2={x50} y2={plotB} stroke="#38BDF8" strokeWidth={2.4} strokeDasharray="6 5" />
      <circle cx={x50} cy={y50} r={9 + pulse * 3} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2.2} />

      {/* 500 ms Slow Fault Point (164 mA) */}
      <line x1={x500} y1={y500} x2={x500} y2={plotB} stroke="#FF6B7E" strokeWidth={2.2} strokeDasharray="6 5" />
      <circle cx={x500} cy={y500} r={8.5} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2} />

      {/* 2-Tier Staggered Pills with anchor="end" on Rightmost Pill */}
      <SvgLabelPill
        x={x50 + 20}
        y={y50 - 34}
        anchor="start"
        text="50 ms SF6 BREAKER (3 CYCLES): 519 mA SAFE"
        tone="brass"
        fontSize={pillFs}
      />
      <SvgLabelPill
        x={plotR - 10}
        y={plotT + 26}
        anchor="end"
        text="FIBRILLATION ZONE ABOVE CURVE"
        tone="crimson"
        fontSize={pillFs}
      />
      <SvgLabelPill
        x={x500 + 22}
        y={y500 - 44}
        anchor="end"
        text="500 ms SLOW FAULT: 164 mA LETHAL"
        tone="crimson"
        fontSize={pillFs}
      />
      <SvgLabelPill
        x={plotR - 10}
        y={plotB - 28}
        anchor="end"
        text="15 ms RELAY SENSE · 3.16× HIGHER MARGIN"
        tone="navy"
        fontSize={pillFs}
      />
    </svg>
  );
};
