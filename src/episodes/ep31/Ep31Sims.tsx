import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import {
  DimensionLine,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
} from "../../components/v10";

interface SimProps {
  vertical?: boolean;
}

/**
 * 1. TensionLegBuoyancySim (Ch02 slack_chain, Ch03 tension_legs, Short1 slack_chain/tension_legs)
 *    Coupled Gerstner wave-buoyancy physics engine contrasting loose catenary chain heave (10 m)
 *    against pre-tensioned 16-tendon excess buoyancy (+18,000 t pull, < 3 cm heave, ±25 m surge).
 */
export const TensionLegBuoyancySim: React.FC<
  SimProps & { mode: "slack_chain" | "tension_legs" }
> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const vbW = vertical ? 860 : 1240;
  const vbH = vertical ? 860 : 540;
  const cx = vbW / 2;
  const seaY = vertical ? 310 : 196;
  const seabedY = vertical ? 720 : 454;

  const isSlack = mode === "slack_chain";
  const wavePhase = frame * 0.14;
  const heavePx = isSlack ? Math.sin(wavePhase) * 38 : Math.sin(wavePhase) * 1.8;
  const surgePx = isSlack ? Math.cos(wavePhase * 0.7) * 28 : Math.sin(wavePhase * 0.55) * 32;
  const hullX = cx + surgePx;
  const hullY = seaY + heavePx;

  // Build Gerstner-like surface wave polyline
  const wavePts: string[] = [];
  for (let x = 56; x <= vbW - 56; x += 22) {
    const wy = seaY + Math.sin(x * 0.018 - wavePhase) * 14 + Math.cos(x * 0.036 - wavePhase * 1.3) * 4;
    wavePts.push(`${x === 56 ? "M" : "L"} ${x} ${wy.toFixed(1)}`);
  }
  const waveD = wavePts.join(" ");

  const colSpread = vertical ? 86 : 112;
  const deckW = vertical ? 248 : 306;
  const stressPulse = 0.55 + 0.45 * Math.sin(frame * 0.28);

  return (
    <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
      {/* Water Column Shading */}
      <rect x={56} y={seaY} width={vbW - 112} height={seabedY - seaY} fill="rgba(10,36,78,0.44)" />
      {/* Animated Storm Swell Surface */}
      <path d={waveD} fill="none" stroke="#7DD3FC" strokeWidth={3.4} />
      {/* Seabed Clay Floor */}
      <line x1={56} y1={seabedY} x2={vbW - 56} y2={seabedY} stroke="#E2E8F0" strokeWidth={2.5} />
      <rect x={56} y={seabedY} width={vbW - 112} height={46} fill="rgba(120,86,52,0.38)" />

      {isSlack ? (
        <g>
          {/* Loose Drooping Catenary Anchor Chains (Offer Zero Vertical Grip) */}
          {[-1, 1].map((side) => {
            const topX = hullX + side * colSpread;
            const topY = hullY + 46;
            const ancX = cx + side * (vertical ? 290 : 410);
            const sagX = (topX + ancX) / 2 - side * 18;
            const sagY = seabedY - 26 + Math.sin(wavePhase) * 14;
            return (
              <g key={`chain_${side}`}>
                <path
                  d={`M ${topX} ${topY} Q ${sagX} ${sagY} ${ancX} ${seabedY}`}
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth={4}
                  strokeDasharray="10 6"
                />
                <rect x={ancX - 18} y={seabedY - 8} width={36} height={16} rx={3} fill="#64748B" stroke="#E2E8F0" strokeWidth={1.6} />
              </g>
            );
          })}

          {/* Violently Flexing Rigid Well Riser Pipe (Paperclip Fatigue!) */}
          <path
            d={`M ${hullX} ${hullY + 24} C ${hullX + Math.sin(wavePhase) * 42} ${(hullY + seabedY) / 2 - 20}, ${cx - Math.sin(wavePhase) * 34} ${(hullY + seabedY) / 2 + 40}, ${cx} ${seabedY}`}
            fill="none"
            stroke="#EF4444"
            strokeWidth={5.2}
          />
          {/* Crimson Stress Fracture Ring */}
          <circle
            cx={cx + Math.sin(wavePhase) * 12}
            cy={(hullY + seabedY) / 2 + 12}
            r={16 + stressPulse * 6}
            fill="none"
            stroke="#EF4444"
            strokeWidth={3}
            opacity={stressPulse}
          />
        </g>
      ) : (
        <g>
          {/* 16 Taut Vertical Hollow Steel Tendons (Represented as 4 Tensioned Bundles) */}
          {[-colSpread - 18, -colSpread + 12, colSpread - 12, colSpread + 18].map((dx, i) => {
            const topX = hullX + dx;
            const botX = cx + dx;
            const pulseY = seabedY - 16 - ((frame * 5 + i * 54) % Math.max(40, seabedY - hullY - 76));
            const frac = (seabedY - 16 - pulseY) / Math.max(1, seabedY - hullY - 64);
            const pulseX = botX + (topX - botX) * frac;
            return (
              <g key={`tlp_t_${i}`}>
                <line x1={topX} y1={hullY + 46} x2={botX} y2={seabedY - 10} stroke={V10_COLORS.brass} strokeWidth={4} />
                <circle cx={pulseX} cy={pulseY} r={4.5} fill="#FEF08A" />
              </g>
            );
          })}
          {/* Seabed Suction Pile Templates */}
          {[-colSpread, colSpread].map((dx, i) => (
            <g key={`tpl_sock_${i}`}>
              <rect x={cx + dx - 30} y={seabedY - 12} width={60} height={46} rx={3} fill="rgba(217,155,38,0.45)" stroke={V10_COLORS.brass} strokeWidth={2.4} />
              <circle cx={cx + dx} cy={seabedY - 12} r={7} fill="#D91E36" stroke="#FFFFFF" strokeWidth={1.6} />
            </g>
          ))}
          {/* Protected Straight Central Oil Riser */}
          <line x1={hullX} y1={hullY + 18} x2={cx} y2={seabedY} stroke="#38BDF8" strokeWidth={3.6} strokeDasharray="10 6" />
        </g>
      )}

      {/* Floating Platform Hull & Derrick */}
      <g>
        {/* Submerged Pontoon */}
        <rect x={hullX - colSpread - 18} y={hullY + 30} width={(colSpread + 18) * 2} height={22} rx={4} fill="#C2410C" stroke="#F8FAFC" strokeWidth={2} />
        {/* Buoyant Columns */}
        {[-colSpread, colSpread].map((dx, idx) => (
          <g key={`hcol_${idx}`}>
            <rect x={hullX + dx - 22} y={hullY - 34} width={44} height={86} rx={4} fill="#EA580C" stroke="#F8FAFC" strokeWidth={2} />
            <rect x={hullX + dx - 22} y={hullY - 34} width={44} height={34} rx={2} fill="#64748B" stroke="#F8FAFC" strokeWidth={1.6} />
          </g>
        ))}
        {/* Topside Deck */}
        <rect x={hullX - deckW / 2} y={hullY - 56} width={deckW} height={24} rx={3} fill="#334155" stroke="#F8FAFC" strokeWidth={2.2} />
        {/* Derrick */}
        <polygon
          points={`${hullX - 24},${hullY - 56} ${hullX + 24},${hullY - 56} ${hullX + 9},${hullY - 108} ${hullX - 9},${hullY - 108}`}
          fill="rgba(241,245,249,0.22)"
          stroke="#F8FAFC"
          strokeWidth={2.4}
        />
      </g>

      {/* Upward Excess Buoyancy Vectors (Tension Legs Mode) */}
      {!isSlack &&
        [-colSpread - 58, colSpread + 58].map((dx, i) => (
          <g key={`upv_${i}`}>
            <line x1={hullX + dx} y1={hullY + 36} x2={hullX + dx} y2={hullY - 32} stroke="#38BDF8" strokeWidth={4} />
            <polygon points={`${hullX + dx},${hullY - 42} ${hullX + dx - 8},${hullY - 26} ${hullX + dx + 8},${hullY - 26}`} fill="#38BDF8" />
          </g>
        ))}

      {/* Clean Open-Space HUD Pills (Never Colliding With Hull, Waves, or 9:16 Right Rail) */}
      {isSlack ? (
        <>
          <SvgLabelPill
            x={vertical ? 205 : 228}
            y={vertical ? 105 : 82}
            text={vertical ? "SLACK CHAINS" : "SLACK CATENARY MOORING"}
            tone="crimson"
            fontSize={vertical ? 14 : 15}
          />
          <SvgLabelPill
            x={vertical ? 610 : 1012}
            y={vertical ? 105 : 82}
            text={vertical ? "HEAVE: ±10 m" : "VERTICAL HEAVE: ±10 m"}
            tone="crimson"
            fontSize={vertical ? 14 : 15}
          />
          <SvgLabelPill
            x={cx}
            y={vertical ? 625 : 374}
            text={vertical ? "OIL RISER SHEARS FROM FATIGUE" : "RIGID WELL RISER SHEARS FROM FATIGUE"}
            tone="crimson"
            fontSize={vertical ? 14 : 15}
          />
        </>
      ) : (
        <>
          <SvgLabelPill
            x={vertical ? 210 : 246}
            y={vertical ? 102 : 78}
            text={vertical ? "78 kt LIFT − 60 kt MASS" : "78,000 t LIFT − 60,000 t MASS"}
            tone="navy"
            fontSize={vertical ? 13 : 14}
          />
          <SvgLabelPill
            x={vertical ? 605 : 996}
            y={vertical ? 102 : 78}
            text={vertical ? "+18,000 t PULL" : "+18,000 t PRETENSION PULL"}
            tone="brass"
            fontSize={vertical ? 13 : 14}
          />
          <SvgLabelPill
            x={vertical ? 210 : 246}
            y={vertical ? 560 : 344}
            text={vertical ? "16× TENDONS · 1,125 t" : "16× TENDONS · 1,125 t EACH"}
            tone="navy"
            fontSize={vertical ? 13 : 14}
          />
          <SvgLabelPill
            x={vertical ? 605 : 996}
            y={vertical ? 560 : 344}
            text={vertical ? "HEAVE < 3 cm" : "HEAVE < 3 cm · SURGE ±25 m"}
            tone="navy"
            fontSize={vertical ? 13 : 14}
          />
        </>
      )}
    </svg>
  );
};

/**
 * 2. ColumnBucklingDepthSim (Ch02 Euler compression limit)
 *    Compares Bullwinkle 412 m fixed steel jacket (77,000 t) against an impossible 1,500 m fixed tower
 *    buckling laterally under Euler's P_cr = pi^2 E I / L^2 limit (> 500,000 t self-crush).
 */
export const ColumnBucklingDepthSim: React.FC<SimProps> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const vbW = vertical ? 860 : 1240;
  const vbH = vertical ? 860 : 540;
  const seaY = 122;
  const floorY = vertical ? 720 : 458;

  const buckleAmp = interpolate(Math.sin(frame * 0.16), [-1, 1], [16, 46]);
  const leftX = vertical ? 245 : 330;
  const rightX = vertical ? 615 : 880;
  const bullFloorY = seaY + (floorY - seaY) * 0.34;

  return (
    <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
      {/* Sea Surface Datum */}
      <line x1={64} y1={seaY} x2={vbW - 64} y2={seaY} stroke="#7DD3FC" strokeWidth={2.6} strokeDasharray="10 6" />
      <SvgHaloText x={vbW / 2} y={seaY - 14} text="SEA LEVEL (0 m) · EULER COLUMN BUCKLING: P_cr ∝ 1 / L²" fontSize={14} fill="#BAE6FD" />

      {/* Left: Bullwinkle 412 m Fixed Steel Jacket (Stable Limit) */}
      <rect x={leftX - 115} y={bullFloorY} width={230} height={14} rx={2} fill="rgba(148,163,184,0.45)" stroke="#CBD5E1" strokeWidth={1.8} />
      <rect x={leftX - 64} y={seaY - 26} width={128} height={22} rx={3} fill="#334155" stroke="#F8FAFC" strokeWidth={2} />
      {/* Tapered stable lattice frame */}
      <line x1={leftX - 36} y1={seaY - 4} x2={leftX - 72} y2={bullFloorY} stroke="#F8FAFC" strokeWidth={4} />
      <line x1={leftX + 36} y1={seaY - 4} x2={leftX + 72} y2={bullFloorY} stroke="#F8FAFC" strokeWidth={4} />
      {[0.25, 0.5, 0.75].map((f, i) => {
        const y = seaY + (bullFloorY - seaY) * f;
        const hw = 36 + 36 * f;
        return (
          <g key={`bull_b_${i}`}>
            <line x1={leftX - hw} y1={y} x2={leftX + hw} y2={y} stroke="#7DD3FC" strokeWidth={2.2} />
            <line x1={leftX - hw + 8} y1={y - 24} x2={leftX + hw} y2={y} stroke="rgba(125,211,252,0.75)" strokeWidth={1.8} />
            <line x1={leftX + hw - 8} y1={y - 24} x2={leftX - hw} y2={y} stroke="rgba(125,211,252,0.75)" strokeWidth={1.8} />
          </g>
        );
      })}
      <SvgLabelPill x={leftX} y={bullFloorY + 52} text="BULLWINKLE · 412 m MAX" tone="navy" fontSize={14} />
      <SvgLabelPill x={leftX} y={bullFloorY + 94} text="77,000 t STEEL (10× EIFFEL)" tone="navy" fontSize={13} />

      {/* Center Divider */}
      <line x1={vbW / 2} y1={seaY + 18} x2={vbW / 2} y2={floorY} stroke="rgba(255,255,255,0.22)" strokeWidth={2} strokeDasharray="8 8" />

      {/* Right: 1,500 m Rigid Jacket Failing by Euler Buckling */}
      <rect x={rightX - 150} y={floorY} width={300} height={18} rx={2} fill="rgba(120,86,52,0.55)" stroke="#EF4444" strokeWidth={2} />
      <rect x={rightX - 64} y={seaY - 26} width={128} height={22} rx={3} fill="#334155" stroke="#EF4444" strokeWidth={2.2} />
      {/* Buckling S-curved legs */}
      <path
        d={`M ${rightX - 38} ${seaY - 4} Q ${rightX - 38 + buckleAmp} ${(seaY + floorY) / 2} ${rightX - 96} ${floorY}`}
        fill="none"
        stroke="#EF4444"
        strokeWidth={4.5}
      />
      <path
        d={`M ${rightX + 38} ${seaY - 4} Q ${rightX + 38 + buckleAmp} ${(seaY + floorY) / 2} ${rightX + 96} ${floorY}`}
        fill="none"
        stroke="#F87171"
        strokeWidth={4.5}
      />
      {[0.2, 0.4, 0.6, 0.8].map((f, idx) => {
        const y = seaY + (floorY - seaY) * f;
        const bow = Math.sin(f * Math.PI) * buckleAmp;
        const hw = 38 + 58 * f;
        return (
          <line
            key={`buck_${idx}`}
            x1={rightX - hw + bow}
            y1={y}
            x2={rightX + hw + bow}
            y2={y}
            stroke="#FCA5A5"
            strokeWidth={2.2}
            strokeDasharray="6 4"
          />
        );
      })}
      {/* Buckling Force Vector */}
      <line x1={rightX + 12} y1={(seaY + floorY) / 2} x2={rightX + 76 + buckleAmp * 0.5} y2={(seaY + floorY) / 2} stroke="#EF4444" strokeWidth={4} />
      <polygon
        points={`${rightX + 86 + buckleAmp * 0.5},${(seaY + floorY) / 2} ${rightX + 70 + buckleAmp * 0.5},${(seaY + floorY) / 2 - 8} ${rightX + 70 + buckleAmp * 0.5},${(seaY + floorY) / 2 + 8}`}
        fill="#EF4444"
      />
      <SvgLabelPill x={rightX} y={floorY - 58} text="> 500,000 t SELF-CRUSH" tone="crimson" fontSize={14} />
      <SvgLabelPill x={rightX} y={floorY + 46} text="1,500 m FIXED LEG: EULER FAILURE" tone="crimson" fontSize={13} />
    </svg>
  );
};

/**
 * 3. SuctionCaissonSeabedSim (Ch04 Hydrostatic Pile Driving & Reverse Suction Lock)
 *    Shows 6 m x 30 m inverted steel bucket driven into soft Gulf marine clay by 150 atm (15 MPa)
 *    ocean head pressure via subsea ROV evacuation pump, then locking > 3,000 t upward tendon pull.
 */
export const SuctionCaissonSeabedSim: React.FC<
  SimProps & { stage?: "pump_install" | "uplift_lock" }
> = ({ stage = "pump_install", vertical = false }) => {
  const frame = useCurrentFrame();
  const vbW = vertical ? 860 : 1240;
  const vbH = vertical ? 860 : 540;
  const cx = vbW / 2;
  const mudY = vertical ? 380 : 254;
  const isInstall = stage === "pump_install";
  const sinkFrac = isInstall ? interpolate(frame, [0, 70], [0.22, 0.86], { extrapolateRight: "clamp" }) : 0.88;
  const pileH = vertical ? 245 : 210;
  const pileW = vertical ? 150 : 148;
  const pileTopY = mudY - pileH * (1 - sinkFrac);
  const pulse = 0.55 + 0.45 * Math.sin(frame * 0.25);

  return (
    <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
      {/* Abyssal Water Pressure Band */}
      <rect x={60} y={54} width={vbW - 120} height={mudY - 54} fill="rgba(10,36,78,0.46)" />
      {/* Soft Gulf Marine Clay Strata */}
      <rect x={60} y={mudY} width={vbW - 120} height={vbH - mudY - 46} fill="rgba(120,86,52,0.42)" />
      <line x1={60} y1={mudY} x2={vbW - 60} y2={mudY} stroke="#E2E8F0" strokeWidth={2.5} />
      <SvgHaloText x={175} y={mudY - 12} text="1,500 m SEABED CLAY LINE" fontSize={13} fill="#BAE6FD" />

      {/* Downward 150 atm (15 MPa) Hydrostatic Pressure Arrows */}
      {[-110, -48, 48, 110].map((dx, i) => {
        const yShift = ((frame * 3 + i * 16) % 34);
        return (
          <g key={`hydro_${i}`} opacity={isInstall ? 0.92 : 0.45}>
            <line x1={cx + dx} y1={86 + yShift * 0.5} x2={cx + dx} y2={pileTopY - 26} stroke="#38BDF8" strokeWidth={3.5} />
            <polygon
              points={`${cx + dx},${pileTopY - 16} ${cx + dx - 7},${pileTopY - 30} ${cx + dx + 7},${pileTopY - 30}`}
              fill="#38BDF8"
            />
          </g>
        );
      })}

      {/* Inverted Hollow Steel Suction Caisson Cylinder (Open Bottom, Sealed Top Cap) */}
      <rect
        x={cx - pileW / 2}
        y={pileTopY}
        width={pileW}
        height={pileH}
        fill="rgba(217,155,38,0.22)"
        stroke="none"
      />
      {/* Left, Right, Top Steel Skirt Walls (Open bottom into clay!) */}
      <path
        d={`M ${cx - pileW / 2} ${pileTopY + pileH} L ${cx - pileW / 2} ${pileTopY} L ${cx + pileW / 2} ${pileTopY} L ${cx + pileW / 2} ${pileTopY + pileH}`}
        fill="none"
        stroke={V10_COLORS.brass}
        strokeWidth={8}
        strokeLinejoin="miter"
      />
      {/* Internal Clay Plug Rising Inside Hollow Can */}
      <rect
        x={cx - pileW / 2 + 5}
        y={mudY + 4}
        width={pileW - 10}
        height={Math.max(12, pileTopY + pileH - mudY - 4)}
        fill="rgba(161,98,7,0.46)"
      />

      {/* Top ROV Evacuation Pump Valve */}
      <rect
        x={cx - 22}
        y={pileTopY - 16}
        width={44}
        height={16}
        rx={3}
        fill={isInstall ? "#38BDF8" : "#D91E36"}
        stroke="#FFFFFF"
        strokeWidth={1.8}
      />

      {isInstall ? (
        <g>
          {/* Water Evacuating Upward Out of ROV Pump */}
          {[-10, 0, 10].map((dx, i) => {
            const by = pileTopY - 26 - ((frame * 4 + i * 18) % 52);
            return <circle key={`bub_${i}`} cx={cx + dx} cy={by} r={4.5} fill="#E0F2FE" opacity={0.85} />;
          })}
          <SvgLabelPill x={cx} y={80} text="150 atm (15 MPa) WATER PRESSURE DRIVES CAN DOWN" tone="navy" fontSize={14} />
          <SvgLabelPill x={vertical ? 210 : 250} y={mudY + 86} text="6 m WIDE × 30 m TALL" tone="navy" fontSize={14} />
          <SvgLabelPill x={vertical ? 650 : 990} y={mudY + 86} text="ROV EVACUATION PUMP OPEN" tone="brass" fontSize={14} />
        </g>
      ) : (
        <g>
          {/* Massive Upward Tendon Pull + Reverse Suction Resistance Arrows */}
          <line x1={cx} y1={pileTopY - 16} x2={cx} y2={88} stroke="#F5C84B" strokeWidth={6} />
          <polygon points={`${cx},72 ${cx - 11},94 ${cx + 11},94`} fill="#F5C84B" />
          {/* Side Clay Skin Friction & Reverse Base Suction Arrows */}
          {[-pileW / 2 - 26, pileW / 2 + 26].map((dx, i) => (
            <g key={`fric_${i}`} opacity={0.65 + 0.35 * pulse}>
              <line x1={cx + dx} y1={mudY + 32} x2={cx + dx} y2={mudY + 124} stroke="#38BDF8" strokeWidth={4} />
              <polygon points={`${cx + dx},${mudY + 136} ${cx + dx - 8},${mudY + 120} ${cx + dx + 8},${mudY + 120}`} fill="#38BDF8" />
            </g>
          ))}
          <SvgLabelPill x={vertical ? 215 : 260} y={136} text="TOP VALVE SEALED SHUT" tone="crimson" fontSize={14} />
          <SvgLabelPill x={vertical ? 645 : 980} y={136} text="> 3,000 t UPLIFT CAPACITY" tone="brass" fontSize={14} />
          <SvgLabelPill x={cx} y={vbH - 64} text="REVERSE SUCTION + CLAY FRICTION LOCKS SOFT MUD" tone="navy" fontSize={14} />
        </g>
      )}
    </svg>
  );
};

/**
 * 4. TendonResonanceWallSim (Ch05 Why Tension Legs Hit an Elastic Wall Past 1,800 m)
 *    Animated natural-heave-period chart showing T_n climbing from 3.0 s (1,200 m safe) straight into
 *    the crimson 5–12 s Ocean Wave Energy Resonance Zone past 1,800 m -> 3,000 m.
 */
export const TendonResonanceWallSim: React.FC<SimProps> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const vbW = vertical ? 860 : 1240;
  const vbH = vertical ? 860 : 540;

  const plotL = vertical ? 110 : 150;
  const plotR = vbW - (vertical ? 70 : 110);
  const plotT = vertical ? 140 : 108;
  const plotB = vertical ? 660 : 426;
  const plotW = plotR - plotL;
  const plotH = plotB - plotT;

  // Map period (0..14 s) to X, and wave energy / resonance curve
  const xForSec = (s: number) => plotL + (s / 14) * plotW;
  const yForAmp = (a: number) => plotB - a * plotH;

  // Build bell-like ocean wave energy spectrum peaking around 8.5 s (5–12 s danger band)
  const specPts: string[] = [];
  for (let s = 0; s <= 14; s += 0.25) {
    const energy = Math.exp(-Math.pow((s - 8.5) / 2.4, 2)) * 0.82;
    specPts.push(`${s === 0 ? "M" : "L"} ${xForSec(s).toFixed(1)} ${yForAmp(energy).toFixed(1)}`);
  }
  const specArea = `${specPts.join(" ")} L ${plotR} ${plotB} L ${plotL} ${plotB} Z`;

  // Animated TLP depth marker sweeping from 1,200 m (3.0 s) across 1,800 m (4.8 s) into 3,000 m (7.6 s)
  const sweepT = interpolate(frame, [0, 95], [0, 1], { extrapolateRight: "clamp" });
  const curPeriod = 3.0 + sweepT * 4.6; // 3.0 s -> 7.6 s
  const curDepth = Math.round(1200 + sweepT * 1800);
  const inDanger = curPeriod >= 5.0;
  const markerX = xForSec(curPeriod);
  const shakeY = inDanger ? Math.sin(frame * 0.65) * 10 : Math.sin(frame * 0.25) * 2;

  return (
    <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
      {/* Danger Zone 5–12 s Wave Energy Band */}
      <rect
        x={xForSec(5)}
        y={plotT}
        width={xForSec(12) - xForSec(5)}
        height={plotH}
        fill="rgba(217,30,54,0.22)"
        stroke="#EF4444"
        strokeWidth={2}
        strokeDasharray="8 6"
      />
      {/* Ocean Wave Energy Spectrum Fill + Curve */}
      <path d={specArea} fill="rgba(56,189,248,0.26)" />
      <path d={specPts.join(" ")} fill="none" stroke="#38BDF8" strokeWidth={3.6} />

      {/* Axes */}
      <line x1={plotL} y1={plotB} x2={plotR} y2={plotB} stroke="#F8FAFC" strokeWidth={2.5} />
      <line x1={plotL} y1={plotT} x2={plotL} y2={plotB} stroke="#F8FAFC" strokeWidth={2.5} />

      {/* X-Axis Period Ticks */}
      {[2, 4, 6, 8, 10, 12, 14].map((sec) => (
        <g key={`xt_${sec}`}>
          <line x1={xForSec(sec)} y1={plotB} x2={xForSec(sec)} y2={plotB + 10} stroke="#CBD5E1" strokeWidth={2} />
          <SvgHaloText x={xForSec(sec)} y={plotB + 32} text={`${sec} s`} fontSize={14} fill="#E2E8F0" />
        </g>
      ))}
      <SvgHaloText x={(plotL + plotR) / 2} y={plotB + 64} text="NATURAL VERTICAL BOUNCE PERIOD (SECONDS)" fontSize={14} fill="#BAE6FD" />

      {/* Safe Anchor Pin at 3.0 s (1,200 m Ursa TLP) */}
      <line x1={xForSec(3.0)} y1={plotT + 56} x2={xForSec(3.0)} y2={plotB} stroke={V10_COLORS.brass} strokeWidth={2.5} strokeDasharray="6 4" />
      <SvgLabelPill x={xForSec(2.8)} y={plotT + 30} text="1,200 m TLP · 3.0 s SAFE" tone="navy" fontSize={13} />

      {/* Moving Depth/Resonance Probe Line */}
      <line x1={markerX} y1={plotT + 18} x2={markerX} y2={plotB} stroke={inDanger ? "#EF4444" : "#FDE047"} strokeWidth={4} />
      <circle cx={markerX} cy={plotT + plotH * 0.45 + shakeY} r={14} fill={inDanger ? "#D91E36" : V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={3} />

      {/* Live Telemetry Badges */}
      <SvgLabelPill
        x={xForSec(8.5)}
        y={plotT - 24}
        text="5–12 s OCEAN WAVE RESONANCE KILL ZONE"
        tone="crimson"
        fontSize={14}
      />
      <SvgLabelPill
        x={Math.min(plotR - 140, Math.max(plotL + 150, markerX))}
        y={plotT + plotH * 0.45 - 46 + shakeY}
        text={`${curDepth.toLocaleString()} m → T = ${curPeriod.toFixed(1)} s ${inDanger ? "RESONANCE!" : "STIFF"}`}
        tone={inDanger ? "crimson" : "brass"}
        fontSize={14}
      />
    </svg>
  );
};

/**
 * 5. DpThrusterAcousticSim (Ch05 DP3 & Short2 3 km Hover)
 *    Shows a 230 m DP3 drillship holding ±1.5 m station over a 0.5 m seabed wellhead 3,000 m down
 *    via 4.0 s subsea acoustic pings (1,500 m/s) + 8 active 360° azimuth thrusters (40 MW) vs 3-kt current.
 */
export const DpThrusterAcousticSim: React.FC<SimProps> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const vbW = vertical ? 860 : 1240;
  const vbH = vertical ? 860 : 540;
  const cx = vbW / 2;
  const seaY = vertical ? 245 : 156;
  const seabedY = vertical ? 726 : 464;
  const depthH = seabedY - seaY;

  const microDrift = Math.sin(frame * 0.12) * 5;
  const shipX = cx + microDrift;
  const pingProgress = (frame % 48) / 48; // 0 -> 1 repeating acoustic ping
  const pingUpY = seabedY - pingProgress * (depthH - 28);
  const pingDownY = seaY + 26 + ((frame + 24) % 48) / 48 * (depthH - 28);
  const thrustGlow = 0.55 + 0.45 * Math.sin(frame * 0.35);

  return (
    <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
      {/* 3 km Deep Ocean Water Column */}
      <rect x={58} y={seaY} width={vbW - 116} height={depthH} fill="rgba(8,30,68,0.52)" />
      <line x1={58} y1={seaY} x2={vbW - 58} y2={seaY} stroke="#7DD3FC" strokeWidth={2.8} />
      <line x1={58} y1={seabedY} x2={vbW - 58} y2={seabedY} stroke="#E2E8F0" strokeWidth={2.4} />
      <rect x={58} y={seabedY} width={vbW - 116} height={38} fill="rgba(120,86,52,0.42)" />

      {/* Incoming 3-Knot Ocean Current Arrows From Left */}
      {[0, 1, 2].map((r) => {
        const cy = seaY + 42 + r * 54;
        const shift = (frame * 5 + r * 30) % 90;
        return (
          <g key={`curr_${r}`} opacity={0.78}>
            <line x1={76 + shift * 0.4} y1={cy} x2={cx - (vertical ? 165 : 245) + shift * 0.4} y2={cy} stroke="#38BDF8" strokeWidth={2.6} strokeDasharray="14 8" />
            <polygon
              points={`${cx - (vertical ? 156 : 236) + shift * 0.4},${cy} ${cx - (vertical ? 170 : 250) + shift * 0.4},${cy - 6} ${cx - (vertical ? 170 : 250) + shift * 0.4},${cy + 6}`}
              fill="#38BDF8"
            />
          </g>
        );
      })}

      {/* 3% Watch-Circle / 90 m EDS Cone From Seabed Wellhead */}
      <polygon
        points={`${cx},${seabedY} ${cx - 108},${seaY} ${cx + 108},${seaY}`}
        fill="rgba(217,155,38,0.08)"
        stroke="rgba(217,155,38,0.45)"
        strokeWidth={1.6}
        strokeDasharray="6 6"
      />

      {/* Live 3 km Drill Riser + Seabed 0.5 m Wellhead & Acoustic Transponder Beacons */}
      <line x1={shipX} y1={seaY + 18} x2={cx} y2={seabedY} stroke="#CBD5E1" strokeWidth={3.2} />
      <rect x={cx - 18} y={seabedY - 22} width={36} height={22} rx={3} fill="#D91E36" stroke="#FFFFFF" strokeWidth={1.8} />
      {[-92, 92].map((dx, i) => (
        <g key={`beacon_${i}`}>
          <rect x={cx + dx - 12} y={seabedY - 14} width={24} height={14} rx={2} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={1.5} />
          {/* Expanding Acoustic Sound Ping Arcs */}
          <path
            d={`M ${cx + dx - 28} ${pingUpY + 12} Q ${cx + dx * 0.5} ${pingUpY - 16} ${cx + dx + 28} ${pingUpY + 12}`}
            fill="none"
            stroke="#FDE047"
            strokeWidth={3}
            opacity={1 - pingProgress * 0.55}
          />
          <line x1={cx + dx} y1={seabedY - 14} x2={shipX + dx * 0.5} y2={seaY + 18} stroke="rgba(253,224,71,0.34)" strokeWidth={1.6} strokeDasharray="5 5" />
        </g>
      ))}
      <circle cx={cx} cy={pingDownY} r={5} fill="#38BDF8" />

      {/* Overhead GPS Satellite Lock Signal */}
      <rect x={cx - 24} y={44} width={48} height={16} rx={3} fill="#E2E8F0" stroke="#7DD3FC" strokeWidth={1.8} />
      <line x1={cx - 56} y1={52} x2={cx - 24} y2={52} stroke="#38BDF8" strokeWidth={5} />
      <line x1={cx + 24} y1={52} x2={cx + 56} y2={52} stroke="#38BDF8" strokeWidth={5} />
      <line x1={cx} y1={60} x2={shipX} y2={seaY - 56} stroke="#7DD3FC" strokeWidth={2} strokeDasharray="6 6" />

      {/* 230 m DP3 Drillship Hull + 8 Underwater Azimuth Thrusters Pushing Against Current */}
      <g>
        <path
          d={`M ${shipX - 134} ${seaY - 12} L ${shipX + 122} ${seaY - 12} L ${shipX + 144} ${seaY + 16} L ${shipX - 126} ${seaY + 16} Z`}
          fill="#1E293B"
          stroke="#F8FAFC"
          strokeWidth={2.2}
        />
        {/* Central Drilling Derrick */}
        <polygon
          points={`${shipX - 20},${seaY - 12} ${shipX + 20},${seaY - 12} ${shipX + 8},${seaY - 68} ${shipX - 8},${seaY - 68}`}
          fill="rgba(241,245,249,0.22)"
          stroke="#F8FAFC"
          strokeWidth={2.2}
        />
        {/* 4 Visible Side Thruster Pods & Counter-Current Thrust Plumes */}
        {[-96, -54, 54, 96].map((dx, i) => (
          <g key={`thr_${i}`}>
            <rect x={shipX + dx - 8} y={seaY + 16} width={16} height={16} rx={2} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={1.4} />
            <polygon
              points={`${shipX + dx - 8},${seaY + 24} ${shipX + dx - 34 - thrustGlow * 12},${seaY + 18} ${shipX + dx - 34 - thrustGlow * 12},${seaY + 30}`}
              fill="#38BDF8"
              opacity={0.55 + 0.4 * thrustGlow}
            />
          </g>
        ))}
      </g>

      {/* Clean Depth Gauge Bracket + Inner Depth Pill (Zero Overhang Into 9:16 Right Rail) */}
      <DimensionLine x1={vbW - (vertical ? 78 : 92)} y1={seaY} x2={vbW - (vertical ? 78 : 92)} y2={seabedY} label="" color="#BAE6FD" />
      <SvgLabelPill
        x={vertical ? 656 : vbW - 186}
        y={(seaY + seabedY) / 2}
        text="3,000 m"
        tone="navy"
        fontSize={13}
      />

      {/* Clean Telemetry Pills (Zero Right-Rail Invasion in 9:16) */}
      <SvgLabelPill x={vertical ? 200 : 254} y={84} text={vertical ? "GPS + BEACONS" : "GPS + ACOUSTIC BEACONS"} tone="navy" fontSize={13} />
      <SvgLabelPill x={vertical ? 610 : 980} y={84} text={vertical ? "8× 360° · 40 MW" : "8× 360° THRUSTERS · 40 MW"} tone="brass" fontSize={13} />
      <SvgLabelPill x={vertical ? 205 : 262} y={seabedY - 62} text={vertical ? "6 km PING = 4.0 s" : "6 km SOUND TRIP = 4.0 s"} tone="navy" fontSize={13} />
      <SvgLabelPill x={vertical ? 605 : 962} y={seabedY - 62} text={vertical ? "±1.5 m · EDS 90 m" : "HOLD ±1.5 m · EDS @ 90 m"} tone="crimson" fontSize={13} />
    </svg>
  );
};
