import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SvgHaloText, SvgLabelPill } from "../../components/v10";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * Ep37 Flagship Motorsport Aerodynamics & Fluid Physics Simulators (v12.6 Full-Stage Mobile-First):
 *  1. VenturiDownforceFlipSim  — Live Bernoulli speed sweep (0 -> 300 km/h), A1*v1 = A2*v2 throat suction,
 *                                798 kg weight vs 820 kg @ 160 km/h break-even -> 1,550 kg @ 220 -> 2,500+ kg @ 300
 *  2. OutwashVortexSealSim     — 1978 Lotus 79 sliding rubber skirt curb-jam failure vs 2022+ invisible spinning
 *                                outwash air-curtain vortices sealing the low-pressure Venturi cavity
 *  3. PorpoisingFloorStallSim  — Live 6–8 Hz ride-height oscillation (15 mm -> 4 mm choke -> instant stall ->
 *                                stiff spring rebound) + live 6G vertical accelerometer trace + Baku titanium sparks
 *  4. TunnelRealityFailureSim  — 4-system inverted ceiling engineering audit: 150 m helical roll ramp, pressurized
 *                                dry-sump & Kevlar fuel bladder vs coolant baffles, ceiling joint, 160 km/h drop cliff
 *
 * Inherited Ep36 Zero-Defect Laws:
 *  - Portrait 9:16 uses `width: "100%", height: "100%"` inside `viewBox="0 0 720 960"` (zero double-shrink)
 *  - Portrait fontSize >= 24px (`24–28px` bold) & bottom pills lifted <= y=835 clear of karaoke9x16
 *  - 16:9 labels >= 16px (`16–22px`) with compact non-overlapping badges (`<= 14` chars inside columns)
 *  - True SI units (`km/h`, `kg`, `mm`, `m`, `Hz`, `G`, `ΔP`, `v²`)
 */

/* ============================================================================
 * 1. VenturiDownforceFlipSim — Speed Sweep, Bernoulli ΔP & Ceiling Crossover
 * ========================================================================== */
export const VenturiDownforceFlipSim: React.FC<{
  mode?: "bernoulli_throat" | "ceiling_crossover";
  vertical?: boolean;
}> = ({ mode = "ceiling_crossover", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [8, Math.max(24, durationInFrames - 18)], [0, 1], CLAMP);

  // Speed ramps 80 -> 300 km/h; Downforce scales ~ v^2 anchored at 820 kg @ 160 km/h (k = 0.03203)
  const speedKmh = Math.round(interpolate(p, [0, 0.35, 0.72, 1], [95, 160, 220, 300], CLAMP));
  const downforceKg = Math.round((speedKmh / 160) ** 2 * 820);
  const weightKg = 798;
  const netCeilingKg = downforceKg - weightKg;
  const canStick = netCeilingKg >= 0;
  const dash = -frame * (4 + (speedKmh / 160) * 4);

  if (vertical) {
    const barMax = 2600;
    const wBarW = Math.round((weightKg / barMax) * 520);
    const dfBarW = Math.min(540, Math.round((downforceKg / barMax) * 520));

    return (
      <svg viewBox="0 0 720 960" style={{ width: "100%", height: "100%" }}>
        <rect x={22} y={32} width={676} height={692} rx={14} fill="rgba(9,20,38,0.92)" stroke="#38BDF8" strokeWidth={2.6} />

        {/* Header */}
        <SvgHaloText
          x={360}
          y={84}
          text={mode === "bernoulli_throat" ? "VENTURI THROAT SUCTION (-ΔP)" : "CEILING SUCTION vs GRAVITY"}
          fontSize={26}
          fill="#F5C84B"
        />

        {/* Concrete Ceiling Slab */}
        <rect x={44} y={114} width={632} height={36} rx={4} fill="#334155" stroke="#94A3B8" strokeWidth={2} />
        <SvgHaloText x={360} y={139} text="CONCRETE TUNNEL CEILING" fontSize={22} fill="#F8FAFC" />

        {/* Low-Pressure Venturi Pocket Between Ceiling & Inverted Car */}
        <path
          d="M 110 152 Q 360 226 610 152 L 642 198 L 80 198 Z"
          fill={canStick ? "rgba(56,189,248,0.36)" : "rgba(217,30,54,0.30)"}
          stroke={canStick ? "#38BDF8" : "#F87171"}
          strokeWidth={2.5}
        />

        {/* Inverted F1 Car Profile */}
        <g transform={`translate(0, ${canStick ? 0 : 28})`}>
          <path
            d="M 118 228 L 220 202 L 495 202 L 602 246 L 598 286 L 455 316 L 245 296 L 122 258 Z"
            fill="#1E293B"
            stroke="#E2E8F0"
            strokeWidth={3}
          />
          {/* Tires Clamped Against Ceiling */}
          <circle cx={206} cy={196} r={42} fill="#090D16" stroke="#CBD5E1" strokeWidth={4} />
          <circle cx={206} cy={196} r={20} fill="#334155" stroke="#F5C84B" strokeWidth={3} />
          <circle cx={516} cy={196} r={42} fill="#090D16" stroke="#CBD5E1" strokeWidth={4} />
          <circle cx={516} cy={196} r={20} fill="#334155" stroke="#F5C84B" strokeWidth={3} />
        </g>

        {/* Animated Air Streamlines */}
        {[0, 1].map((si) => (
          <path
            key={`vs_${si}`}
            d={`M 48 ${168 + si * 24} C 220 ${160 + si * 18} 480 ${160 + si * 18} 672 ${182 + si * 26}`}
            fill="none"
            stroke={si === 0 ? "#38BDF8" : "#BAE6FD"}
            strokeWidth={si === 0 ? 4.5 : 3}
            strokeDasharray="20 12"
            strokeDashoffset={dash}
          />
        ))}

        {/* Live Telemetry Readouts */}
        <rect x={44} y={356} width={296} height={96} rx={10} fill="#0F2A4A" stroke="#38BDF8" strokeWidth={2} />
        <SvgHaloText x={192} y={392} text="AIRSPEED" fontSize={22} fill="#7DD3FC" />
        <SvgHaloText x={192} y={434} text={`${speedKmh} km/h`} fontSize={32} fill="#FFFFFF" />

        <rect x={380} y={356} width={296} height={96} rx={10} fill={canStick ? "#0F3E7E" : "#7F1D1D"} stroke={canStick ? "#F5C84B" : "#F87171"} strokeWidth={2} />
        <SvgHaloText x={528} y={392} text="NET CEILING LOAD" fontSize={22} fill="#FEF08A" />
        <SvgHaloText
          x={528}
          y={434}
          text={`${netCeilingKg >= 0 ? "+" : ""}${netCeilingKg.toLocaleString()} kg`}
          fontSize={32}
          fill="#FFFFFF"
        />

        {/* Force Comparison Bars */}
        <SvgHaloText x={165} y={498} text="CAR MASS (798 kg)" fontSize={22} fill="#FCA5A5" />
        <rect x={60} y={512} width={wBarW} height={36} rx={6} fill="#D91E36" />
        <SvgHaloText x={60 + wBarW + 58} y={538} text="798 kg" fontSize={22} fill="#FFFFFF" />

        <SvgHaloText x={195} y={590} text="VENTURI + WING SUCTION" fontSize={22} fill="#7DD3FC" />
        <rect x={60} y={604} width={dfBarW} height={42} rx={6} fill={canStick ? "#38BDF8" : "#F59E0B"} />
        <SvgHaloText x={Math.min(622, 60 + dfBarW - 64)} y={633} text={`${downforceKg.toLocaleString()} kg`} fontSize={22} fill="#091426" />

        {/* Bottom Verdict Pill safely above karaoke9x16 (<= y=835) */}
        <SvgLabelPill
          tone={canStick ? "cyan" : "crimson"}
          x={360}
          y={686}
          text={canStick ? "SUCTION > GRAVITY · STUCK TO ROOF" : "BELOW 160 km/h · DROPS OFF CEILING"}
          fontSize={22}
        />
      </svg>
    );
  }

  // 16:9 Full-Stage Telemetry + Venturi Cross-Section + Downforce v² Curve
  const chartX = 760;
  const chartY = 128;
  const chartW = 420;
  const chartH = 290;
  const curvePts = Array.from({ length: 25 }, (_, i) => {
    const v = 60 + i * 10;
    const f = (v / 160) ** 2 * 820;
    const px = chartX + ((v - 60) / 240) * chartW;
    const py = chartY + chartH - (Math.min(2800, f) / 2800) * chartH;
    return `${px.toFixed(1)},${py.toFixed(1)}`;
  }).join(" ");

  const curPx = chartX + ((speedKmh - 60) / 240) * chartW;
  const curPy = chartY + chartH - (Math.min(2800, downforceKg) / 2800) * chartH;
  const weightLineY = chartY + chartH - (798 / 2800) * chartH;

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Left Panel: Live Venturi Throat / Ceiling Cross-Section */}
      <rect x={36} y={42} width={676} height={456} rx={10} fill="rgba(9,20,38,0.9)" stroke="#38BDF8" strokeWidth={2.2} />
      <SvgHaloText
        x={374}
        y={82}
        text={mode === "bernoulli_throat" ? "BERNOULLI VENTURI THROAT · A₁v₁ = A₂v₂" : "SPEED-DEPENDENT CEILING INVERSION"}
        fontSize={20}
        fill="#F5C84B"
      />

      {/* Concrete Tunnel Ceiling / Track Datum */}
      <rect x={60} y={114} width={628} height={28} rx={4} fill="#334155" stroke="#94A3B8" strokeWidth={2} />
      <SvgHaloText x={374} y={134} text={mode === "bernoulli_throat" ? "CONCRETE SURFACE · 4–15 mm THROAT GAP" : "CONCRETE TUNNEL CEILING"} fontSize={16} fill="#F8FAFC" />

      {/* Low-Pressure Venturi Throat Field */}
      <path
        d="M 135 144 Q 368 214 590 144 L 620 190 L 106 190 Z"
        fill={canStick ? "rgba(56,189,248,0.34)" : "rgba(217,30,54,0.28)"}
        stroke={canStick ? "#38BDF8" : "#F87171"}
        strokeWidth={2.2}
      />

      {/* Sculpted Inverted F1 Underfloor Silhouette */}
      <g transform={`translate(0, ${canStick ? 0 : 20})`}>
        <path
          d="M 118 222 L 222 192 L 502 192 L 620 244 L 614 276 L 468 304 L 250 288 L 122 252 Z"
          fill="#1E293B"
          stroke="#CBD5E1"
          strokeWidth={2.8}
        />
        <circle cx={210} cy={184} r={38} fill="#090D16" stroke="#94A3B8" strokeWidth={3.5} />
        <circle cx={210} cy={184} r={18} fill="#334155" stroke="#F5C84B" strokeWidth={2.5} />
        <circle cx={522} cy={184} r={38} fill="#090D16" stroke="#94A3B8" strokeWidth={3.5} />
        <circle cx={522} cy={184} r={18} fill="#334155" stroke="#F5C84B" strokeWidth={2.5} />
      </g>

      {/* Flowing Streamlines */}
      {[0, 1, 2].map((li) => (
        <path
          key={`s16_${li}`}
          d={`M 62 ${158 + li * 16} C 230 ${152 + li * 12} 470 ${152 + li * 12} 680 ${178 + li * 18}`}
          fill="none"
          stroke={li === 0 ? "#38BDF8" : "rgba(186,230,253,0.72)"}
          strokeWidth={li === 0 ? 3.8 : 2.2}
          strokeDasharray="18 11"
          strokeDashoffset={dash}
        />
      ))}

      {/* Opposing Force Vectors */}
      <line x1={310} y1={374} x2={310} y2={266} stroke="#38BDF8" strokeWidth={7} />
      <polygon points="310,248 296,274 324,274" fill="#38BDF8" />
      <SvgHaloText x={198} y={348} text={`SUCTION: ${downforceKg.toLocaleString()} kg`} fontSize={18} fill="#7DD3FC" />

      <line x1={430} y1={264} x2={430} y2={358} stroke="#D91E36" strokeWidth={7} />
      <polygon points="430,376 416,350 444,350" fill="#D91E36" />
      <SvgHaloText x={548} y={348} text="WEIGHT: 798 kg" fontSize={18} fill="#FCA5A5" />

      {/* Bottom Readout Strip */}
      <SvgLabelPill
        tone={canStick ? "cyan" : "crimson"}
        x={374}
        y={448}
        text={
          canStick
            ? `${speedKmh} km/h -> NET +${netCeilingKg.toLocaleString()} kg CEILING GRIP`
            : `${speedKmh} km/h -> ONLY ${downforceKg} kg (< 798 kg FALL)`
        }
        fontSize={18}
      />

      {/* Right Panel: Quadratic Downforce Curve (F ~ v²) */}
      <rect x={734} y={42} width={470} height={456} rx={10} fill="rgba(9,20,38,0.9)" stroke="#7DD3FC" strokeWidth={2.2} />
      <SvgHaloText x={969} y={82} text="DOWNFORCE SCALES AS v²" fontSize={20} fill="#BAE6FD" />

      {/* Axes & 798 kg Gravity Threshold Line */}
      <line x1={chartX} y1={chartY + chartH} x2={chartX + chartW} y2={chartY + chartH} stroke="#CBD5E1" strokeWidth={2.2} />
      <line x1={chartX} y1={chartY} x2={chartX} y2={chartY + chartH} stroke="#CBD5E1" strokeWidth={2.2} />

      <line x1={chartX} y1={weightLineY} x2={chartX + chartW} y2={weightLineY} stroke="#D91E36" strokeWidth={2.6} strokeDasharray="10 6" />
      <rect x={chartX + 188} y={weightLineY - 30} width={224} height={24} rx={4} fill="#D91E36" />
      <SvgHaloText x={chartX + 300} y={weightLineY - 12} text="798 kg GRAVITY FLOOR" fontSize={15} fill="#FFFFFF" />

      {/* Quadratic Curve + Active Marker + Upper-Left Opaque Pill Readout (Zero Curve Collision) */}
      <polyline points={curvePts} fill="none" stroke="#38BDF8" strokeWidth={4.5} />
      <line
        x1={chartX + 196}
        y1={chartY + 60}
        x2={curPx}
        y2={curPy}
        stroke="#F5C84B"
        strokeWidth={2}
        strokeDasharray="6 5"
      />
      <circle cx={curPx} cy={curPy} r={10} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2.5} />
      <rect x={chartX + 14} y={chartY + 6} width={224} height={58} rx={7} fill="#081222" stroke="#F5C84B" strokeWidth={2} />
      <SvgHaloText x={chartX + 126} y={chartY + 28} text={`SPEED: ${speedKmh} km/h`} fontSize={15} fill="#BAE6FD" />
      <SvgHaloText x={chartX + 126} y={chartY + 54} text={`${downforceKg.toLocaleString()} kg SUCTION`} fontSize={18} fill="#F5C84B" />

      {/* Axis Labels */}
      <SvgHaloText x={chartX + 18} y={chartY + chartH + 28} text="60" fontSize={16} fill="#CBD5E1" />
      <SvgHaloText x={chartX + 175} y={chartY + chartH + 28} text="160 km/h" fontSize={16} fill="#FCA5A5" />
      <SvgHaloText x={chartX + 280} y={chartY + chartH + 28} text="220" fontSize={16} fill="#7DD3FC" />
      <SvgHaloText x={chartX + 395} y={chartY + chartH + 28} text="300" fontSize={16} fill="#F5C84B" />

      <SvgLabelPill tone="brass" x={969} y={468} text="220 km/h = 1,550 kg · 300 km/h = 2,500+ kg" fontSize={16} />
    </svg>
  );
};

/* ============================================================================
 * 2. OutwashVortexSealSim — 1978 Sliding Rubber Skirts vs 2022+ Vortex Curtains
 * ========================================================================== */
export const OutwashVortexSealSim: React.FC<{
  mode?: "skirt_fail_1978" | "vortex_curtain_2022";
  vertical?: boolean;
}> = ({ mode = "vortex_curtain_2022", vertical = false }) => {
  const frame = useCurrentFrame();
  const spin = (frame * 14) % 360;
  const curbHit = mode === "skirt_fail_1978" && (frame % 75) > 36;
  const leakFlow = -frame * 5;

  if (vertical) {
    return (
      <svg viewBox="0 0 720 960" style={{ width: "100%", height: "100%" }}>
        <rect x={22} y={32} width={676} height={690} rx={14} fill="rgba(9,20,38,0.92)" stroke="#38BDF8" strokeWidth={2.6} />
        <SvgHaloText
          x={360}
          y={84}
          text={mode === "skirt_fail_1978" ? "1978 LOTUS 79 · RUBBER SKIRT JAM" : "2022+ OUTWASH VORTEX AIR SKIRT"}
          fontSize={25}
          fill={mode === "skirt_fail_1978" ? "#FCA5A5" : "#F5C84B"}
        />

        {/* Rear-View Cross Section of Car Underfloor & Asphalt */}
        <rect x={48} y={492} width={624} height={36} rx={4} fill="#1E293B" stroke="#64748B" strokeWidth={2} />
        <SvgHaloText x={360} y={518} text="TRACK ASPHALT SURFACE" fontSize={21} fill="#E2E8F0" />

        {/* Chassis Cross-Section Body */}
        <path d="M 150 388 L 195 270 L 525 270 L 570 388 Z" fill="#1E293B" stroke="#CBD5E1" strokeWidth={3} />
        <rect x={150} y={388} width={420} height={24} fill="#0F172A" stroke="#38BDF8" strokeWidth={2.6} />

        {/* Low-Pressure Core Cavity */}
        <rect
          x={172}
          y={414}
          width={376}
          height={76}
          fill={curbHit ? "rgba(217,30,54,0.34)" : "rgba(56,189,248,0.34)"}
          stroke={curbHit ? "#F87171" : "#38BDF8"}
          strokeWidth={2.4}
        />
        <SvgHaloText
          x={360}
          y={460}
          text={curbHit ? "AIR FLOOD · -50% GRIP!" : "SEALED VACUUM (-ΔP)"}
          fontSize={25}
          fill={curbHit ? "#FFFFFF" : "#7DD3FC"}
        />

        {/* Left & Right Sealing Mechanism */}
        {mode === "skirt_fail_1978" ? (
          <>
            {/* Left Skirt intact */}
            <rect x={144} y={412} width={16} height={80} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2} />
            {/* Right Skirt lifted by curb */}
            <rect x={560} y={curbHit ? 386 : 412} width={16} height={74} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2} />
            {curbHit && (
              <path
                d="M 656 468 C 618 468 594 468 532 456"
                fill="none"
                stroke="#F87171"
                strokeWidth={7}
                strokeDasharray="16 10"
                strokeDashoffset={leakFlow}
              />
            )}
          </>
        ) : (
          <>
            {[122, 598].map((vx, vi) => (
              <g key={`vtx_${vi}`} transform={`translate(${vx}, 452) rotate(${vi === 0 ? spin : -spin})`}>
                <circle cx={0} cy={0} r={38} fill="rgba(245,200,75,0.16)" stroke="#F5C84B" strokeWidth={4} strokeDasharray="18 10" />
                <circle cx={0} cy={0} r={20} fill="none" stroke="#38BDF8" strokeWidth={3.5} strokeDasharray="12 8" />
              </g>
            ))}
          </>
        )}

        <SvgLabelPill
          tone={mode === "skirt_fail_1978" ? "crimson" : "cyan"}
          x={360}
          y={612}
          text={
            mode === "skirt_fail_1978"
              ? "CURB JAMS SKIRT -> INSTANT SPIN"
              : "SPINNING AIR CURTAINS FLEX OVER CURBS"
          }
          fontSize={22}
        />
        <SvgHaloText
          x={360}
          y={678}
          text={mode === "skirt_fail_1978" ? "BANNED BY FIA FOR 1983 SEASON" : "BLOCKS OUTSIDE AMBIENT AIR LEAKS"}
          fontSize={22}
          fill="#BAE6FD"
        />
      </svg>
    );
  }

  // 16:9 Side-by-Side Comparison: 1978 Sliding Skirt Failure (Left) vs 2022+ Outwash Vortex Seal (Right)
  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* LEFT: 1978 Lotus 79 Sliding Ceramic-Tipped Skirts */}
      <rect x={36} y={42} width={564} height={456} rx={10} fill="rgba(9,20,38,0.9)" stroke="#F87171" strokeWidth={2.2} />
      <SvgHaloText x={318} y={82} text="1978 LOTUS 79 · SLIDING SKIRTS" fontSize={20} fill="#FCA5A5" />

      <rect x={64} y={356} width={508} height={26} rx={4} fill="#1E293B" stroke="#64748B" strokeWidth={2} />
      {/* Painted Curb Bump Under Right Skirt */}
      <polygon points="444,356 488,334 522,356" fill="#D91E36" stroke="#FFFFFF" strokeWidth={1.8} />
      <SvgHaloText x={486} y={375} text="CURB" fontSize={14} fill="#FEF08A" />

      {/* Chassis Body */}
      <path d="M 146 270 L 188 180 L 448 180 L 490 270 Z" fill="#1E293B" stroke="#CBD5E1" strokeWidth={2.6} />
      <rect x={146} y={270} width={344} height={18} fill="#0F172A" stroke="#94A3B8" strokeWidth={2} />
      <rect
        x={162}
        y={288}
        width={312}
        height={66}
        fill={curbHit ? "rgba(217,30,54,0.36)" : "rgba(56,189,248,0.28)"}
        stroke={curbHit ? "#F87171" : "#38BDF8"}
        strokeWidth={2}
      />
      <SvgHaloText x={318} y={328} text={curbHit ? "PRESSURE FLOOD (-50% GRIP)" : "SEALED LOW-PRESSURE ZONE"} fontSize={17} fill="#FFFFFF" />

      {/* Physical Sliding Skirts */}
      <rect x={142} y={288} width={14} height={68} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={1.5} />
      <rect x={480} y={curbHit ? 260 : 288} width={14} height={68} fill="#D91E36" stroke="#FFFFFF" strokeWidth={1.5} />
      {curbHit && (
        <path d="M 556 334 L 468 326" stroke="#F87171" strokeWidth={5.5} strokeDasharray="12 8" strokeDashoffset={leakFlow} />
      )}
      <SvgLabelPill tone="crimson" x={318} y={444} text="CRACKED SKIRT -> SUDDEN CORNER LOSS · BANNED 1983" fontSize={15} />

      {/* RIGHT: 2022+ Outwash Vortex Invisible Air Curtain */}
      <rect x={640} y={42} width={564} height={456} rx={10} fill="rgba(9,20,38,0.9)" stroke="#38BDF8" strokeWidth={2.2} />
      <SvgHaloText x={922} y={82} text="2022+ INVISIBLE VORTEX AIR SKIRTS" fontSize={20} fill="#7DD3FC" />

      <rect x={668} y={356} width={508} height={26} rx={4} fill="#1E293B" stroke="#64748B" strokeWidth={2} />
      {/* Chassis Body */}
      <path d="M 750 270 L 792 180 L 1052 180 L 1094 270 Z" fill="#1E293B" stroke="#CBD5E1" strokeWidth={2.6} />
      <rect x={750} y={270} width={344} height={18} fill="#0F172A" stroke="#38BDF8" strokeWidth={2.4} />
      <rect x={766} y={288} width={312} height={66} fill="rgba(56,189,248,0.34)" stroke="#38BDF8" strokeWidth={2.2} />
      <SvgHaloText x={922} y={328} text="SEALED VENTURI CAVITY (-ΔP)" fontSize={17} fill="#BAE6FD" />

      {/* Twin Counter-Rotating Outwash Vortex Tubes */}
      {[722, 1122].map((vx, vi) => (
        <g key={`v16_${vi}`} transform={`translate(${vx}, 322) rotate(${vi === 0 ? spin : -spin})`}>
          <circle cx={0} cy={0} r={34} fill="rgba(245,200,75,0.16)" stroke="#F5C84B" strokeWidth={3.6} strokeDasharray="16 9" />
          <circle cx={0} cy={0} r={18} fill="none" stroke="#38BDF8" strokeWidth={3} strokeDasharray="10 7" />
        </g>
      ))}
      <SvgHaloText x={722} y={274} text="VORTEX" fontSize={15} fill="#F5C84B" />
      <SvgHaloText x={1122} y={274} text="VORTEX" fontSize={15} fill="#F5C84B" />

      <SvgLabelPill tone="cyan" x={922} y={444} text="FLEXES OVER CURBS · KICKS TIRE WAKE OUTWARD" fontSize={15} />
    </svg>
  );
};

/* ============================================================================
 * 3. PorpoisingFloorStallSim — Live 6–8 Hz Ride-Height Choke & 6G Spikes
 * ========================================================================== */
export const PorpoisingFloorStallSim: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  // 6-8 Hz stylized documentary oscillation so each cycle is clearly readable
  const cyc = (frame / 28) * Math.PI * 2;
  const osc = 0.5 + 0.5 * Math.sin(cyc); // 0 = high (15 mm), 1 = choked (4 mm)
  const rideMm = Math.round(15 - osc * 11);
  const stalled = rideMm <= 5;
  const gForce = stalled ? 6.0 : +(1.2 + osc * 3.6).toFixed(1);

  if (vertical) {
    const carY = 230 + osc * 62;
    // Live waveform trace points
    const wavePts = Array.from({ length: 42 }, (_, i) => {
      const t = ((frame - (41 - i) * 1.4) / 28) * Math.PI * 2;
      const val = Math.sin(t);
      const px = 64 + (i / 41) * 592;
      const py = 548 - val * 62;
      return `${px.toFixed(1)},${py.toFixed(1)}`;
    }).join(" ");

    return (
      <svg viewBox="0 0 720 960" style={{ width: "100%", height: "100%" }}>
        <rect x={22} y={32} width={676} height={692} rx={14} fill="rgba(9,20,38,0.92)" stroke={stalled ? "#D91E36" : "#38BDF8"} strokeWidth={2.8} />

        <SvgHaloText x={360} y={84} text="2022 PORPOISING · 6–8 Hz FEEDBACK" fontSize={26} fill="#F5C84B" />

        {/* Track Asphalt */}
        <rect x={44} y={368} width={632} height={30} rx={4} fill="#1E293B" stroke="#64748B" strokeWidth={2} />

        {/* Bouncing F1 Chassis */}
        <g transform={`translate(0, ${carY - 230})`}>
          <path d="M 104 282 L 220 250 L 502 250 L 614 274 L 610 300 L 106 300 Z" fill="#1E293B" stroke={stalled ? "#F87171" : "#38BDF8"} strokeWidth={3} />
          <circle cx={196} cy={286} r={38} fill="#090D16" stroke="#CBD5E1" strokeWidth={3.5} />
          <circle cx={524} cy={286} r={38} fill="#090D16" stroke="#CBD5E1" strokeWidth={3.5} />
        </g>

        {/* Sparks on 4 mm Titanium Plank Strike */}
        {stalled && (
          <g>
            {[0, 1, 2, 3, 4].map((si) => (
              <line
                key={`vsp_${si}`}
                x1={380 + si * 34}
                y1={366}
                x2={428 + si * 40}
                y2={336 - si * 6}
                stroke="#F59E0B"
                strokeWidth={4}
                strokeLinecap="round"
              />
            ))}
          </g>
        )}

        {/* Live Ride-Height + G-Force Badges */}
        <rect x={44} y={118} width={300} height={82} rx={10} fill={stalled ? "#7F1D1D" : "#0F2A4A"} stroke={stalled ? "#F87171" : "#38BDF8"} strokeWidth={2} />
        <SvgHaloText x={194} y={150} text="FLOOR CLEARANCE" fontSize={20} fill="#BAE6FD" />
        <SvgHaloText x={194} y={186} text={`${rideMm} mm`} fontSize={32} fill="#FFFFFF" />

        <rect x={376} y={118} width={300} height={82} rx={10} fill="#0F2A4A" stroke="#F5C84B" strokeWidth={2} />
        <SvgHaloText x={526} y={150} text="VERTICAL SHOCK" fontSize={20} fill="#FEF08A" />
        <SvgHaloText x={526} y={186} text={`${gForce.toFixed(1)}G`} fontSize={32} fill={stalled ? "#FCA5A5" : "#FFFFFF"} />

        {/* Live 6G Accelerometer Trace */}
        <rect x={44} y={442} width={632} height={192} rx={10} fill="rgba(15,23,42,0.85)" stroke="rgba(125,211,252,0.4)" strokeWidth={2} />
        <line x1={64} y1={548} x2={656} y2={548} stroke="rgba(148,163,184,0.3)" strokeWidth={1.6} strokeDasharray="8 6" />
        <SvgHaloText x={225} y={474} text="BAKU STRAIGHT · 300 km/h" fontSize={21} fill="#F5C84B" />
        <polyline points={wavePts} fill="none" stroke={stalled ? "#F87171" : "#38BDF8"} strokeWidth={5} />

        <SvgLabelPill
          tone={stalled ? "crimson" : "cyan"}
          x={360}
          y={682}
          text={stalled ? "4 mm CHOKE -> STALL -> SPRING SNAP!" : "SUCTION PULLS FLOOR DOWN -> 4 mm"}
          fontSize={22}
        />
      </svg>
    );
  }

  // 16:9 Split Stage: Left Live Bouncing Floor Cross-Section, Right Live 6G Telemetry Scope
  const carDrop = osc * 44;
  const scopePts = Array.from({ length: 48 }, (_, i) => {
    const t = ((frame - (47 - i) * 1.4) / 28) * Math.PI * 2;
    const val = Math.sin(t);
    const px = 716 + (i / 47) * 452;
    const py = 278 - val * 96;
    return `${px.toFixed(1)},${py.toFixed(1)}`;
  }).join(" ");

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Left: Physical Ride-Height Cycle */}
      <rect x={36} y={42} width={624} height={456} rx={10} fill="rgba(9,20,38,0.9)" stroke={stalled ? "#D91E36" : "#38BDF8"} strokeWidth={2.4} />
      <SvgHaloText x={348} y={82} text="VENTURI CHOKE & SPRING REBOUND LOOP" fontSize={20} fill="#F5C84B" />

      {/* 4-Step Compact Cycle Indicators */}
      <SvgLabelPill tone={!stalled ? "cyan" : "brass"} x={198} y={128} text="1. SUCTION PULLS 15 -> 4 mm" fontSize={15} />
      <SvgLabelPill tone={stalled ? "crimson" : "brass"} x={498} y={128} text="2. 4 mm CHOKE -> STALL SNAP" fontSize={15} />

      {/* Asphalt Track Surface */}
      <rect x={60} y={366} width={576} height={26} rx={4} fill="#1E293B" stroke="#64748B" strokeWidth={2} />

      {/* Bouncing Chassis */}
      <g transform={`translate(0, ${carDrop})`}>
        <path d="M 118 274 L 228 242 L 478 242 L 584 266 L 578 296 L 122 296 Z" fill="#1E293B" stroke={stalled ? "#F87171" : "#CBD5E1"} strokeWidth={2.8} />
        {/* Titanium Skid Plank Highlight */}
        <rect x={238} y={294} width={220} height={8} fill="#F5C84B" />
        <circle cx={202} cy={282} r={34} fill="#090D16" stroke="#94A3B8" strokeWidth={3.5} />
        <circle cx={496} cy={282} r={34} fill="#090D16" stroke="#94A3B8" strokeWidth={3.5} />
      </g>

      {/* Sparks at 4 mm Strike */}
      {stalled && (
        <g>
          {[0, 1, 2, 3, 4, 5].map((si) => (
            <line
              key={`sp16_${si}`}
              x1={350 + si * 28}
              y1={364}
              x2={394 + si * 34}
              y2={334 - si * 4}
              stroke="#F59E0B"
              strokeWidth={3.5}
              strokeLinecap="round"
            />
          ))}
        </g>
      )}

      <SvgLabelPill
        tone={stalled ? "crimson" : "cyan"}
        x={348}
        y={446}
        text={`CLEARANCE: ${rideMm} mm · ${stalled ? "THROAT CHOKED · SUCTION LOST!" : "VENTURI SUCTION ACTIVE"}`}
        fontSize={17}
      />

      {/* Right: FIA Accelerometer Trace (6G @ 6-8 Hz) */}
      <rect x={686} y={42} width={518} height={456} rx={10} fill="rgba(9,20,38,0.9)" stroke="#7DD3FC" strokeWidth={2.2} />
      <SvgHaloText x={945} y={82} text="CHASSIS ACCELEROMETER · 300 km/h" fontSize={20} fill="#BAE6FD" />

      {/* 6G Redline & Zero Line */}
      <line x1={716} y1={174} x2={1168} y2={174} stroke="#D91E36" strokeWidth={2.4} strokeDasharray="10 6" />
      <rect x={950} y={122} width={218} height={26} rx={4} fill="#D91E36" />
      <SvgHaloText x={1059} y={140} text="6G DRIVER IMPACT SPIKE" fontSize={14} fill="#FFFFFF" />
      <line x1={716} y1={278} x2={1168} y2={278} stroke="rgba(148,163,184,0.34)" strokeWidth={1.6} />

      <polyline points={scopePts} fill="none" stroke={stalled ? "#F87171" : "#38BDF8"} strokeWidth={4.5} />

      <SvgHaloText x={830} y={418} text={`PEAK LOAD: ${gForce.toFixed(1)}G`} fontSize={20} fill="#F5C84B" />
      <SvgHaloText x={1055} y={418} text="FREQ: 6–8 Hz" fontSize={20} fill="#7DD3FC" />
      <SvgLabelPill tone="brass" x={945} y={462} text="2023 FIA FIX: +15 mm FLOOR EDGE · 1 mm PLANK CAP" fontSize={15} />
    </svg>
  );
};

/* ============================================================================
 * 4. TunnelRealityFailureSim — 4-System Inverted Ceiling Engineering Audit
 * ========================================================================== */
export const TunnelRealityFailureSim: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const activeStep = Math.min(3, Math.floor((frame / Math.max(1, durationInFrames)) * 4));

  const systems = [
    {
      num: "01",
      title: "150 m HELICAL RAMP",
      spec: "180° ROLL ENTRY",
      status: "NEEDS SMOOTH BANK",
      tone: "cyan" as const,
    },
    {
      num: "02",
      title: "INVERTED FLUIDS",
      spec: "DRY SUMP + BLADDER",
      status: "SEAL COOLANT TANKS",
      tone: "brass" as const,
    },
    {
      num: "03",
      title: "CEILING JOINTS",
      spec: "VORTEX SEAL BREAK",
      status: "INSTANT STALL RISK",
      tone: "crimson" as const,
    },
    {
      num: "04",
      title: "160 km/h CLIFF",
      spec: "2 s THROTTLE LIFT",
      status: "798 kg FREE-FALL",
      tone: "crimson" as const,
    },
  ];

  if (vertical) {
    return (
      <svg viewBox="0 0 720 960" style={{ width: "100%", height: "100%" }}>
        <rect x={22} y={32} width={676} height={692} rx={14} fill="rgba(9,20,38,0.92)" stroke="#F5C84B" strokeWidth={2.6} />
        <SvgHaloText x={360} y={84} text="INVERTED TUNNEL · 4 SYSTEM GATES" fontSize={26} fill="#F5C84B" />

        {systems.map((sys, idx) => {
          const y = 122 + idx * 142;
          const active = idx === activeStep;
          const border = sys.tone === "crimson" ? "#D91E36" : sys.tone === "brass" ? "#F5C84B" : "#38BDF8";
          return (
            <g key={sys.num}>
              <rect
                x={46}
                y={y}
                width={628}
                height={120}
                rx={12}
                fill={active ? "rgba(26,103,184,0.45)" : "rgba(15,23,42,0.85)"}
                stroke={border}
                strokeWidth={active ? 4 : 2}
              />
              <rect x={64} y={y + 22} width={68} height={76} rx={8} fill={border} />
              <SvgHaloText x={98} y={y + 72} text={sys.num} fontSize={30} fill={sys.tone === "brass" ? "#091426" : "#FFFFFF"} />
              <SvgHaloText x={392} y={y + 46} text={sys.title} fontSize={26} fill="#FFFFFF" />
              <SvgHaloText x={392} y={y + 80} text={`${sys.spec} · ${sys.status}`} fontSize={20} fill="#BAE6FD" />
            </g>
          );
        })}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      <rect x={36} y={38} width={1168} height={464} rx={12} fill="rgba(9,20,38,0.9)" stroke="#38BDF8" strokeWidth={2.2} />
      <SvgHaloText x={620} y={82} text="REAL-WORLD TUNNEL CEILING AUDIT · 220 km/h REQUIRED (+752 kg NET GRIP)" fontSize={20} fill="#F5C84B" />

      {systems.map((sys, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = 66 + col * 566;
        const y = 112 + row * 176;
        const active = idx === activeStep;
        const border = sys.tone === "crimson" ? "#D91E36" : sys.tone === "brass" ? "#F5C84B" : "#38BDF8";
        return (
          <g key={sys.num}>
            <rect
              x={x}
              y={y}
              width={542}
              height={152}
              rx={10}
              fill={active ? "rgba(26,103,184,0.42)" : "rgba(15,23,42,0.88)"}
              stroke={border}
              strokeWidth={active ? 4 : 2}
            />
            <rect x={x + 18} y={y + 20} width={64} height={112} rx={8} fill={border} />
            <SvgHaloText x={x + 50} y={y + 88} text={sys.num} fontSize={30} fill={sys.tone === "brass" ? "#091426" : "#FFFFFF"} />
            <SvgHaloText x={x + 310} y={y + 52} text={sys.title} fontSize={23} fill="#FFFFFF" />
            <SvgHaloText x={x + 310} y={y + 88} text={sys.spec} fontSize={18} fill="#BAE6FD" />
            <SvgLabelPill tone={sys.tone} x={x + 310} y={y + 124} text={sys.status} fontSize={16} />
          </g>
        );
      })}

      <SvgHaloText x={620} y={484} text="2025 PROOF: McMURTRY SPEIRLING ACTIVE FANS PULLED 2,000 kg @ 0 km/h" fontSize={17} fill="#7DD3FC" />
    </svg>
  );
};
