import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  DimensionLine,
  ForceVector,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

const simStyle = (vertical: boolean): React.CSSProperties =>
  vertical
    ? { width: "86%", height: "94%", marginRight: "auto", overflow: "visible" }
    : { width: "100%", height: "100%", overflow: "visible" };

/**
 * 1. LinearMotorTravelWaveSim
 *    - mode="travel_wave": Segmented 3-phase copper stator wave (4 m active zone) propelling
 *      the cable-free Al-Cu shuttle inside a 1 cm air gap via induced eddy currents & Lorentz thrust.
 *    - mode="steam_vs_emals": Live 0->90 m acceleration curve contrasting blind 4.5 g steam shock
 *      against closed-loop flat 3.0 g EMALS thrust (-30% airframe fatigue, ±5 km/h bow speed).
 */
export const LinearMotorTravelWaveSim: React.FC<{
  mode?: "travel_wave" | "steam_vs_emals";
  vertical?: boolean;
}> = ({ mode = "travel_wave", vertical = false }) => {
  const frame = useCurrentFrame();
  const sweep = (frame % 90) / 90;

  if (vertical) {
    // Tall 760x1040 stacked portrait simulator (zero horizontal squishing, x <= 740, >= 118px right-rail buffer)
    const shuttleY = 230 + sweep * 310;
    const drawP = interpolate(frame, [6, 54], [0.25, 1], CLAMP);

    return (
      <svg viewBox="0 0 760 1040" style={simStyle(true)}>
        <SvgLabelPill tone="brass"
          x={380}
          y={44}
          text={mode === "travel_wave" ? "EMALS 4 m TRAVELING MAGNETIC WAVE" : "90 m DECK ACCELERATION PROFILE"}
          fontSize={18}
        />

        {mode === "travel_wave" ? (
          <g>
            {/* Top-Down Vertical Trough Cross-Section */}
            <rect x={120} y={102} width={520} height={540} rx={12} fill="rgba(11,37,78,0.82)" stroke="#7DD3FC" strokeWidth={2.5} />
            {/* Left & Right Segmented Copper Stator Coils */}
            {Array.from({ length: 11 }, (_, i) => {
              const cy = 128 + i * 46;
              const active = Math.abs(cy + 16 - shuttleY) < 88;
              return (
                <g key={`vcoil_${i}`}>
                  <rect
                    x={152}
                    y={cy}
                    width={96}
                    height={32}
                    rx={4}
                    fill={active ? "#F5C84B" : "rgba(217,155,38,0.34)"}
                    stroke={active ? "#FFFFFF" : "#F5C84B"}
                    strokeWidth={active ? 2.4 : 1.3}
                  />
                  <rect
                    x={512}
                    y={cy}
                    width={96}
                    height={32}
                    rx={4}
                    fill={active ? "#F5C84B" : "rgba(217,155,38,0.34)"}
                    stroke={active ? "#FFFFFF" : "#F5C84B"}
                    strokeWidth={active ? 2.4 : 1.3}
                  />
                </g>
              );
            })}
            {/* Moving Al-Cu Armature Blade in 1 cm Air Gap */}
            <rect
              x={314}
              y={shuttleY - 56}
              width={132}
              height={112}
              rx={8}
              fill="#CBD5E1"
              stroke="#FFFFFF"
              strokeWidth={3}
            />
            <ellipse cx={380} cy={shuttleY} rx={40} ry={28} fill="none" stroke="#D91E36" strokeWidth={3.5} strokeDasharray="8 5" />
            <ForceVector x1={380} y1={shuttleY + 26} x2={380} y2={shuttleY - 96} accent={false} label="" />

            {/* Stacked Telemetry Readouts Below Trough */}
            <SvgLabelPill tone="navy" x={380} y={692} text="1 cm AIR GAP · ZERO TRAILING CABLES" fontSize={18} />
            <SvgLabelPill tone="crimson" x={380} y={760} text="EDDY CURRENTS -> LORENTZ THRUST (F = I × B)" fontSize={18} />
            <SvgLabelPill tone="brass" x={380} y={828} text="1 ms HALL SENSORS · ±5 km/h ACCURACY" fontSize={18} />
            <SvgLabelPill tone="cyan" x={380} y={898} text="ONLY 4 m ACTIVE ZONE ENERGIZED" fontSize={18} />
          </g>
        ) : (
          <g>
            {/* Upper Panel: Blind Steam 4.5 g Spike vs EMALS 3.0 g Flat Curve */}
            <rect x={68} y={108} width={624} height={470} rx={12} fill="rgba(11,37,78,0.82)" stroke="#7DD3FC" strokeWidth={2.4} />
            {/* Grid Lines */}
            {[180, 265, 350, 435, 520].map((gy, gi) => (
              <line key={`vg_${gi}`} x1={120} y1={gy} x2={656} y2={gy} stroke="rgba(186,230,253,0.2)" strokeWidth={1.2} strokeDasharray="6 6" />
            ))}
            <SvgHaloText x={92} y={185} text="5 g" fontSize={16} fill="#BAE6FD" />
            <SvgHaloText x={92} y={270} text="4 g" fontSize={16} fill="#BAE6FD" />
            <SvgHaloText x={92} y={355} text="3 g" fontSize={16} fill="#F5C84B" />
            <SvgHaloText x={92} y={440} text="2 g" fontSize={16} fill="#BAE6FD" />
            <SvgHaloText x={92} y={525} text="0 g" fontSize={16} fill="#BAE6FD" />

            {/* Steam Violent Early Spike Curve */}
            <path
              d="M 124 520 Q 158 176 220 218 Q 360 320 644 410"
              fill="none"
              stroke="#D91E36"
              strokeWidth={6}
              strokeLinecap="round"
              strokeDasharray="900"
              strokeDashoffset={(1 - drawP) * 900}
            />
            {/* EMALS Flat Closed-Loop 3.0 g Curve */}
            <path
              d="M 124 520 L 166 350 L 634 350 L 648 415"
              fill="none"
              stroke="#F5C84B"
              strokeWidth={6.5}
              strokeLinecap="round"
              strokeDasharray="900"
              strokeDashoffset={(1 - drawP) * 900}
            />
            <SvgLabelPill tone="crimson" x={320} y={162} text="STEAM: 4.5 g BLIND SPIKE" fontSize={17} />
            <SvgLabelPill tone="brass" x={445} y={306} text="EMALS: FLAT 3.0 g LOCK" fontSize={17} />

            {/* Stacked Takeaway Cards */}
            <SvgLabelPill tone="navy" x={380} y={644} text="0 -> 260 km/h (72 m/s) IN 2.5 s" fontSize={19} />
            <SvgLabelPill tone="brass" x={380} y={722} text="-30% WING-ROOT FATIGUE STRESS" fontSize={19} />
            <SvgLabelPill tone="crimson" x={380} y={800} text="SCALES FROM 2 t DRONE -> 45 t RADAR" fontSize={18} />
          </g>
        )}
      </svg>
    );
  }

  // 16:9 Canonical 1200x620 viewBox
  const shuttleX = 190 + sweep * 730;
  const drawP = interpolate(frame, [6, 56], [0.22, 1], CLAMP);

  if (mode === "steam_vs_emals") {
    return (
      <svg viewBox="0 0 1200 620" style={simStyle(false)}>
        {/* Borderless direct-on-grid chart axes */}
        <line x1={120} y1={96} x2={120} y2={492} stroke="#E2E8F0" strokeWidth={2.5} />
        <line x1={120} y1={492} x2={1080} y2={492} stroke="#E2E8F0" strokeWidth={2.5} />
        {[128, 219, 310, 401].map((gy, gi) => (
          <line key={`hg_${gi}`} x1={120} y1={gy} x2={1080} y2={gy} stroke="rgba(186,230,253,0.22)" strokeWidth={1.3} strokeDasharray="8 6" />
        ))}
        <SvgHaloText x={78} y={134} text="5.0 g" fontSize={16} fill="#BAE6FD" />
        <SvgHaloText x={78} y={225} text="4.0 g" fontSize={16} fill="#BAE6FD" />
        <SvgHaloText x={78} y={316} text="3.0 g" fontSize={16} fill="#F5C84B" />
        <SvgHaloText x={78} y={407} text="1.5 g" fontSize={16} fill="#BAE6FD" />
        <SvgHaloText x={78} y={496} text="0 g" fontSize={16} fill="#BAE6FD" />

        {/* X-Axis Distance Ticks */}
        {[
          { x: 120, lbl: "0 m" },
          { x: 360, lbl: "22.5 m" },
          { x: 600, lbl: "45 m" },
          { x: 840, lbl: "67.5 m" },
          { x: 1080, lbl: "90 m BOW" },
        ].map((tk, ti) => (
          <g key={`xt_${ti}`}>
            <line x1={tk.x} y1={492} x2={tk.x} y2={504} stroke="#E2E8F0" strokeWidth={2} />
            <SvgHaloText x={tk.x} y={528} text={tk.lbl} fontSize={15} fill="#E2E8F0" textAnchor={ti === 4 ? "end" : "middle"} />
          </g>
        ))}

        {/* Shaded Fatigue Overstress Area */}
        <path
          d="M 142 310 Q 210 130 330 220 L 470 310 Z"
          fill="rgba(217, 30, 54, 0.24)"
          opacity={drawP}
        />

        {/* Blind Steam Curve (Violent 4.5 g Spike -> Tail Fade) */}
        <path
          d="M 120 492 Q 168 148 258 172 Q 460 278 1066 378"
          fill="none"
          stroke="#D91E36"
          strokeWidth={6}
          strokeLinecap="round"
          strokeDasharray="1300"
          strokeDashoffset={(1 - drawP) * 1300}
        />

        {/* EMALS Flat 3.0 g Closed-Loop Curve */}
        <path
          d="M 120 492 L 182 310 L 1038 310 L 1068 395"
          fill="none"
          stroke="#F5C84B"
          strokeWidth={6.5}
          strokeLinecap="round"
          strokeDasharray="1300"
          strokeDashoffset={(1 - drawP) * 1300}
        />

        {/* Open-space parked callout pills (zero line collision) */}
        <SvgLabelPill tone="crimson"
          x={415}
          y={132}
          text="C-13 STEAM: BLIND 4.5 g LAUNCH SPIKE"
          fontSize={16}
        />
        <SvgLabelPill tone="brass"
          x={770}
          y={254}
          text="EMALS CLOSED-LOOP: FLAT 3.0 g (29 m/s²)"
          fontSize={16}
        />
        <SvgLabelPill tone="navy"
          x={840}
          y={438}
          text="-30% AIRFRAME STRESS · ±5 km/h ACCURACY"
          fontSize={16}
        />

        <DimensionLine x1={120} y1={568} x2={1080} y2={568} label="90 m STROKE · 2.5 s · 0 -> 260 km/h (72 m/s)" color={V10_COLORS.brass} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1200 620" style={simStyle(false)}>
      {/* Top-Down Architectural Linear Induction Motor Cutaway */}
      <rect x={80} y={134} width={1040} height={310} rx={10} fill="rgba(11,37,78,0.78)" stroke="#7DD3FC" strokeWidth={2.4} />

      {/* Top & Bottom Segmented Copper Stator Coils (20 segments, active 4 m wave pulses gold) */}
      {Array.from({ length: 20 }, (_, i) => {
        const cx = 104 + i * 50;
        const active = Math.abs(cx + 18 - shuttleX) < 112;
        const phaseLbl = ["U", "V", "W"][i % 3];
        return (
          <g key={`hc_${i}`}>
            <rect
              x={cx}
              y={156}
              width={38}
              height={68}
              rx={4}
              fill={active ? "#F5C84B" : "rgba(217,155,38,0.34)"}
              stroke={active ? "#FFFFFF" : "rgba(245,200,75,0.65)"}
              strokeWidth={active ? 2.4 : 1.2}
            />
            <rect
              x={cx}
              y={354}
              width={38}
              height={68}
              rx={4}
              fill={active ? "#F5C84B" : "rgba(217,155,38,0.34)"}
              stroke={active ? "#FFFFFF" : "rgba(245,200,75,0.65)"}
              strokeWidth={active ? 2.4 : 1.2}
            />
            {active && (
              <text
                x={cx + 19}
                y={197}
                textAnchor="middle"
                fontFamily={V10_FONTS.mono}
                fontSize={14}
                fontWeight={700}
                fill="#0A1F3A"
              >
                {phaseLbl}
              </text>
            )}
          </g>
        );
      })}

      {/* Sinusoidal Traveling Magnetic Flux Wave B(x,t) */}
      <path
        d={Array.from({ length: 52 }, (_, k) => {
          const px = 104 + k * 19.6;
          const env = Math.exp(-Math.pow((px - shuttleX) / 145, 2));
          const py = 289 + Math.sin((px - shuttleX) * 0.065) * 44 * env;
          return `${k === 0 ? "M" : "L"} ${px.toFixed(1)} ${py.toFixed(1)}`;
        }).join(" ")}
        fill="none"
        stroke="#38BDF8"
        strokeWidth={3.5}
      />

      {/* Cable-Free Aluminum-Copper Launch Shuttle Blade inside 1 cm Air Gap */}
      <g transform={`translate(${shuttleX.toFixed(1)}, 289)`}>
        <rect x={-78} y={-42} width={156} height={84} rx={8} fill="#CBD5E1" stroke="#FFFFFF" strokeWidth={2.8} />
        <ellipse cx={-26} cy={0} rx={24} ry={22} fill="none" stroke="#D91E36" strokeWidth={3} strokeDasharray="7 4" />
        <ellipse cx={26} cy={0} rx={24} ry={22} fill="none" stroke="#D91E36" strokeWidth={3} strokeDasharray="7 4" />
        <ForceVector x1={52} y1={0} x2={148} y2={0} accent={false} label="" />
      </g>

      {/* Clean Open-Space Annotations above and below trough */}
      <SvgLabelPill tone="brass" x={270} y={76} text="ACTIVE 4 m 3-PHASE COIL WAVE" fontSize={16} />
      <SvgLabelPill tone="navy" x={645} y={76} text="CABLE-FREE AL-CU BLADE · 1 cm AIR GAP" fontSize={16} />
      <SvgLabelPill tone="crimson" x={990} y={76} text="LORENTZ F = I × B" fontSize={16} />

      <SvgLabelPill tone="cyan" x={340} y={502} text="UNUSED COILS STAY OFF -> ZERO WASTE HEAT" fontSize={15} />
      <SvgLabelPill tone="brass" x={860} y={502} text="1 ms HALL SENSORS · 3.0 g CLOSED-LOOP" fontSize={15} />
      <DimensionLine x1={104} y1={566} x2={1096} y2={566} label="90 m SEGMENTED STATOR TRACK · 350+ kN LAUNCH THRUST" color={V10_COLORS.brass} />
    </svg>
  );
};

/**
 * 2. FlywheelEnergyStorageSim
 *    - mode="power_wall": Shows shipwide 300 MW nuclear grid vs 100 MW direct pulse sag vs isolated flywheel bank.
 *    - mode="flywheel_dump": Animated 4× 6,400 -> 4,300 rpm rotor droop releasing 55% rotational KE (121 MJ in 2.5 s).
 */
export const FlywheelEnergyStorageSim: React.FC<{
  mode?: "power_wall" | "flywheel_dump";
  vertical?: boolean;
}> = ({ mode = "flywheel_dump", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const cycle = interpolate(frame, [10, Math.max(55, durationInFrames - 18)], [0, 1], CLAMP);
  const rpm = Math.round(6400 - cycle * 2100);
  const kePct = Math.round(100 - cycle * 55);
  const spinDeg = (frame * 12) % 360;

  if (vertical) {
    return (
      <svg viewBox="0 0 760 1040" style={simStyle(true)}>
        <SvgLabelPill tone="brass"
          x={380}
          y={44}
          text={mode === "power_wall" ? "THE 100 MW NUCLEAR GRID WALL" : "4× VACUUM FLYWHEEL ENERGY BUFFER"}
          fontSize={18}
        />

        {/* Top Block: 4 Spinning Disc Alternators (2x2 grid) */}
        <rect x={80} y={98} width={600} height={370} rx={12} fill="rgba(11,37,78,0.82)" stroke="#7DD3FC" strokeWidth={2.4} />
        {[
          { cx: 240, cy: 205, lbl: "ROTOR 1" },
          { cx: 520, cy: 205, lbl: "ROTOR 2" },
          { cx: 240, cy: 365, lbl: "ROTOR 3" },
          { cx: 520, cy: 365, lbl: "ROTOR 4" },
        ].map((r, ri) => (
          <g key={`vfw_${ri}`} transform={`translate(${r.cx}, ${r.cy})`}>
            <circle r={56} fill="#0A1F3A" stroke="#F5C84B" strokeWidth={4} />
            <circle r={38} fill="none" stroke="#38BDF8" strokeWidth={3} strokeDasharray="12 8" transform={`rotate(${spinDeg + ri * 45})`} />
            <circle r={12} fill="#E2E8F0" />
            <SvgHaloText x={0} y={76} text={r.lbl} fontSize={14} fill="#BAE6FD" />
          </g>
        ))}

        {/* Middle Telemetry Block: Droop Bar & Energy Meter */}
        <rect x={80} y={504} width={600} height={224} rx={12} fill="rgba(11,37,78,0.82)" stroke="#F5C84B" strokeWidth={2.2} />
        <SvgHaloText x={380} y={548} text={`ROTOR SPEED: ${rpm.toLocaleString()} rpm`} fontSize={24} fill="#F5C84B" />
        {/* RPM Bar */}
        <rect x={126} y={576} width={508} height={34} rx={6} fill="#0A1F3A" stroke="#7DD3FC" strokeWidth={1.8} />
        <rect x={128} y={578} width={Math.max(40, (rpm / 6400) * 504)} height={30} rx={5} fill="#F5C84B" />
        <SvgHaloText x={380} y={652} text={`REMAINING KE: ${kePct}% (${100 - kePct}% DUMPED -> 121 MJ)`} fontSize={18} fill="#FFFFFF" />
        <SvgHaloText x={380} y={692} text="E = ½ · I · ω²   |   45 s CHARGE AT < 3 MW" fontSize={17} fill="#BAE6FD" />

        {/* Bottom Status Pills */}
        <SvgLabelPill tone="crimson" x={380} y={796} text="100 MW LAUNCH PULSE IN 2.5 s" fontSize={19} />
        <SvgLabelPill tone="brass" x={380} y={870} text="A1B NUCLEAR GRID: 0% VOLTAGE SAG" fontSize={19} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1200 620" style={simStyle(false)}>
      {/* Left: A1B Nuclear Reactor Grid Box */}
      <rect x={54} y={120} width={250} height={310} rx={10} fill="rgba(11,37,78,0.82)" stroke="#7DD3FC" strokeWidth={2.4} />
      <SvgHaloText x={179} y={168} text="TWIN A1B REACTORS" fontSize={18} fill="#FFFFFF" />
      <SvgHaloText x={179} y={202} text="300 MW SHIP GRID" fontSize={22} fill="#F5C84B" />
      <rect x={92} y={232} width={174} height={64} rx={6} fill="#0A1F3A" stroke="#38BDF8" strokeWidth={2} />
      <SvgHaloText x={179} y={271} text="< 3 MW TRICKLE" fontSize={17} fill="#38BDF8" />
      <SvgHaloText x={179} y={340} text="45 s RECHARGE" fontSize={16} fill="#BAE6FD" />
      <SvgHaloText x={179} y={372} text="ZERO RADAR SAG" fontSize={16} fill="#FFFFFF" />

      {/* Gentle Trickle Flow Arrow */}
      <ForceVector x1={314} y1={275} x2={410} y2={275} accent={false} label="" />
      <SvgLabelPill tone="cyan" x={362} y={226} text="45 s SLOW" fontSize={14} />

      {/* Center: 4× 6,400 rpm Disc-Alternator Flywheels */}
      <rect x={422} y={84} width={356} height={392} rx={12} fill="rgba(11,37,78,0.86)" stroke="#F5C84B" strokeWidth={2.8} />
      <SvgHaloText x={600} y={122} text="4× VACUUM STEEL FLYWHEELS" fontSize={18} fill="#F5C84B" />
      {[
        { cx: 516, cy: 206 },
        { cx: 684, cy: 206 },
        { cx: 516, cy: 332 },
        { cx: 684, cy: 332 },
      ].map((r, ri) => (
        <g key={`hfw_${ri}`} transform={`translate(${r.cx}, ${r.cy})`}>
          <circle r={44} fill="#0A1F3A" stroke="#F5C84B" strokeWidth={3.5} />
          <circle r={29} fill="none" stroke="#38BDF8" strokeWidth={2.5} strokeDasharray="10 7" transform={`rotate(${spinDeg + ri * 40})`} />
          <circle r={9} fill="#E2E8F0" />
        </g>
      ))}
      <SvgLabelPill tone="brass"
        x={600}
        y={422}
        text={`${rpm.toLocaleString()} rpm  ·  KE ${kePct}%  ·  ${100 - kePct}% DUMPED`}
        fontSize={16}
      />

      {/* Massive 100 MW Pulse Dump Arrow */}
      <ForceVector x1={790} y1={275} x2={888} y2={275} accent={true} label="" />
      <SvgLabelPill tone="crimson" x={839} y={226} text="2.5 s DUMP" fontSize={14} />

      {/* Right: Cycloconverter + 90 m EMALS Deck Rail */}
      <rect x={900} y={120} width={250} height={310} rx={10} fill="rgba(217,30,54,0.18)" stroke="#D91E36" strokeWidth={2.6} />
      <SvgHaloText x={1025} y={168} text="CYCLOCONVERTER" fontSize={18} fill="#FFFFFF" />
      <SvgLabelPill tone="crimson" x={1025} y={226} text="100 MW PEAK" fontSize={20} />
      <SvgHaloText x={1025} y={294} text="121 MJ RATED SHOT" fontSize={18} fill="#F5C84B" />
      <SvgHaloText x={1025} y={336} text="78 MJ JET KE (30 t)" fontSize={16} fill="#FFFFFF" />
      <SvgHaloText x={1025} y={374} text="3-PHASE STATOR WAVE" fontSize={15} fill="#BAE6FD" />

      {/* Bottom Formula Bar */}
      <SvgLabelPill
        tone="navy"
        x={600}
        y={542}
        text={
          mode === "power_wall"
            ? "DIRECT GRID SLAM = VOLTAGE COLLAPSE  |  FLYWHEEL ISOLATION = ZERO BLACKOUT"
            : "ROTATIONAL ENERGY E = ½ · I · ω²  ·  6,400 -> 4,300 rpm RELEASES 55% STORED CHARGE"
        }
        fontSize={16}
      />
    </svg>
  );
};

/**
 * 3. SteamVsDroneEnvelopeSim
 *    - mode="steam_waste": 95% steam thermal waste vs 5% useful aircraft launch energy + 600 kg fresh water/shot.
 *    - mode="drone_scale": Mass-vs-Peak-G launch envelope from 2 t stealth drone to 45 t heavy radar plane.
 */
export const SteamVsDroneEnvelopeSim: React.FC<{
  mode?: "steam_waste" | "drone_scale";
  vertical?: boolean;
}> = ({ mode = "steam_waste", vertical = false }) => {
  const frame = useCurrentFrame();
  const fillP = interpolate(frame, [4, 42], [0.2, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  if (mode === "steam_waste") {
    return (
      <svg viewBox="0 0 1200 620" style={simStyle(vertical)}>
        <SvgHaloText x={600} y={56} text="C-13 STEAM CATAPULT ENERGY AUDIT · 250°C · 40 bar · 600 kg FRESH WATER / SHOT" fontSize={18} fill="#BAE6FD" />

        {/* Full Input Thermal Bar (100%) */}
        <rect x={110} y={118} width={980} height={82} rx={8} fill="rgba(11,37,78,0.85)" stroke="#E2E8F0" strokeWidth={2.2} />
        {/* 95% Wasted Heat & Deck Fog */}
        <rect x={114} y={122} width={925 * fillP} height={74} rx={6} fill="#D91E36" />
        {/* 5% Useful Kinetic Energy */}
        <rect x={114 + 925 * fillP} y={122} width={47 * fillP} height={74} rx={4} fill="#F5C84B" />

        <SvgHaloText x={540} y={168} text="95% WASTED STEAM HEAT & SCALDING DECK FOG" fontSize={24} fill="#FFFFFF" />
        <SvgLabelPill tone="brass" x={1010} y={248} text="5% TO JET" fontSize={17} />

        {/* Split Comparison Boxes Below */}
        <rect x={110} y={298} width={455} height={224} rx={10} fill="rgba(217,30,54,0.16)" stroke="#D91E36" strokeWidth={2.4} />
        <SvgLabelPill tone="crimson" x={338} y={336} text="STEAM C-13 PENALTY" fontSize={17} />
        <SvgHaloText x={338} y={396} text="600 kg DESALINATED WATER / SHOT" fontSize={18} fill="#FFFFFF" />
        <SvgHaloText x={338} y={438} text="250°C PIPES BAKE CREW QUARTERS" fontSize={17} fill="#BAE6FD" />
        <SvgHaloText x={338} y={478} text="BLIND 4.5 g SHOCK · ZERO THROTTLING" fontSize={17} fill="#FFFFFF" />

        <rect x={635} y={298} width={455} height={224} rx={10} fill="rgba(11,37,78,0.82)" stroke="#F5C84B" strokeWidth={2.4} />
        <SvgLabelPill tone="brass" x={862} y={336} text="EMALS ELECTRIC RAIL" fontSize={17} />
        <SvgHaloText x={862} y={396} text="0 kg STEAM WATER CONSUMED" fontSize={18} fill="#FFFFFF" />
        <SvgHaloText x={862} y={438} text="90% SOLID-STATE PULSE EFFICIENCY" fontSize={17} fill="#BAE6FD" />
        <SvgHaloText x={862} y={478} text="FLAT 3.0 g · CLOSED-LOOP 1 ms CONTROL" fontSize={17} fill="#F5C84B" />
      </svg>
    );
  }

  // mode="drone_scale"
  const rows = [
    { name: "2 t STEALTH DRONE", steamStatus: "GEAR SNAP (4.5 g)", emalsG: "1.8 g SAFE", wPct: 0.28, color: "#38BDF8" },
    { name: "30 t SUPER HORNET", steamStatus: "4.5 g FATIGUE SPIKE", emalsG: "3.0 g · 78 MJ", wPct: 0.68, color: "#F5C84B" },
    { name: "45 t MAX CLASS", steamStatus: "MAX ACCUMULATOR", emalsG: "3.2 g · 121 MJ", wPct: 0.96, color: "#E2E8F0" },
  ];

  return (
    <svg viewBox="0 0 1200 620" style={simStyle(vertical)}>
      <SvgHaloText x={600} y={54} text="AIRCRAFT LAUNCH ENVELOPE · STEAM BLIND PISTON VS EMALS CLOSED-LOOP" fontSize={18} fill="#BAE6FD" />
      {rows.map((row, idx) => {
        const y = 112 + idx * 150;
        const barW = 540 * row.wPct * fillP;
        return (
          <g key={`env_${idx}`}>
            <rect x={80} y={y} width={1040} height={116} rx={10} fill="rgba(11,37,78,0.82)" stroke="rgba(186,230,253,0.42)" strokeWidth={2} />
            <SvgHaloText x={106} y={y + 44} text={row.name} fontSize={22} fill="#FFFFFF" textAnchor="start" />
            <rect x={106} y={y + 62} width={540} height={32} rx={5} fill="#0A1F3A" stroke="#7DD3FC" strokeWidth={1.4} />
            <rect x={108} y={y + 64} width={Math.max(24, barW)} height={28} rx={4} fill={row.color} />
            <SvgLabelPill tone="crimson" x={800} y={y + 40} text={`STEAM: ${row.steamStatus}`} fontSize={15} />
            <SvgLabelPill tone="brass" x={800} y={y + 84} text={`EMALS: ${row.emalsG}`} fontSize={15} />
          </g>
        );
      })}
      <SvgLabelPill tone="navy" x={600} y={576} text="45 s RELOAD BETWEEN MIXED AIRCRAFT CLASSES · ±5 km/h END SPEED" fontSize={16} />
    </svg>
  );
};

/**
 * 4. ArrestingGearImpulseSim
 *    - mode="bolter_throttle": Angled flight deck 23 t landing @ 240 km/h (67 m/s) at FULL MILITARY POWER,
 *      showing 3 arresting wires (36 mm steel, center Wire #2 caught) vs missed-wire bolter climb-out.
 *    - mode="water_twister": Below-deck AAG purchase drum + twin water-twister turbines + induction trim motor
 *      converting 51 MJ into turbulent heat in 90 m (< 3 s) below steel cable yield.
 */
export const ArrestingGearImpulseSim: React.FC<{
  mode?: "bolter_throttle" | "water_twister";
  vertical?: boolean;
}> = ({ mode = "water_twister", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [4, Math.max(48, durationInFrames - 12)], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const spinDeg = (frame * 15) % 360;
  const jetSpeed = Math.round(240 * (1 - p));
  const energyAbs = Math.round(51 * p);

  if (vertical) {
    const cablePullY = 230 + p * 210;
    return (
      <svg viewBox="0 0 760 1040" style={simStyle(true)}>
        <SvgLabelPill tone="crimson"
          x={380}
          y={44}
          text={mode === "bolter_throttle" ? "FULL THROTTLE TOUCHDOWN PARADOX" : "WATER-TWISTER AAG · 51 MJ STOP"}
          fontSize={18}
        />

        {/* Top-Down Vertical Angled Landing Strip */}
        <rect x={110} y={98} width={540} height={470} rx={12} fill="rgba(11,37,78,0.84)" stroke="#7DD3FC" strokeWidth={2.4} />
        {/* Runway Centerline */}
        <line x1={380} y1={116} x2={380} y2={548} stroke="rgba(255,255,255,0.45)" strokeWidth={3} strokeDasharray="16 12" />

        {/* 3 Braided 36 mm Arresting Wires (center Wire #2 stretched into V-shape by tailhook) */}
        <line x1={146} y1={164} x2={614} y2={164} stroke="#94A3B8" strokeWidth={4} />
        <line x1={146} y1={240} x2={614} y2={240} stroke="#94A3B8" strokeWidth={4} />
        <path
          d={`M 146 202 L 380 ${cablePullY.toFixed(1)} L 614 202`}
          fill="none"
          stroke="#F5C84B"
          strokeWidth={5.5}
          strokeLinejoin="round"
        />

        {/* Twin Below-Deck Water-Twister Turbines on Left & Right Deck Edges (Wire #2) */}
        {[146, 614].map((tx, ti) => (
          <g key={`vwt_${ti}`} transform={`translate(${tx}, 202)`}>
            <circle r={34} fill="#0A1F3A" stroke="#38BDF8" strokeWidth={3.2} />
            <g transform={`rotate(${spinDeg * (ti === 0 ? 1 : -1)})`}>
              <line x1={-22} y1={0} x2={22} y2={0} stroke="#F5C84B" strokeWidth={4} />
              <line x1={0} y1={-22} x2={0} y2={22} stroke="#F5C84B" strokeWidth={4} />
            </g>
          </g>
        ))}

        {/* Fighter Delta Silhouette pulled along centerline */}
        <g transform={`translate(380, ${(cablePullY + 42).toFixed(1)})`}>
          <path d="M 0 58 L -64 -26 L -22 -26 L 0 -46 L 22 -26 L 64 -26 Z" fill="#E2E8F0" stroke="#FFFFFF" strokeWidth={2.2} />
          {/* Full Military Power Afterburner Glow */}
          <path d="M -18 -34 L -12 -64 L -4 -34 Z M 4 -34 L 12 -64 L 18 -34 Z" fill="#F59E0B" />
        </g>

        {/* Stacked Live Telemetry Readouts */}
        <SvgLabelPill tone="brass" x={380} y={626} text={`SPEED: ${jetSpeed} km/h  ·  ABSORBED: ${energyAbs} / 51 MJ`} fontSize={19} />
        <SvgLabelPill tone="navy" x={380} y={704} text="36 mm WIRE #2 + TWIN WATER-TWISTERS" fontSize={18} />
        <SvgLabelPill tone="crimson" x={380} y={782} text="FULL POWER AT TOUCHDOWN -> BOLTER ESCAPE" fontSize={18} />
        <SvgLabelPill tone="cyan" x={380} y={860} text="23 t STOPPED IN 90 m (< 3 s)" fontSize={19} />
      </svg>
    );
  }

  // 16:9 Canonical 1200x620 viewBox
  const pullX = 330 + p * 540;

  return (
    <svg viewBox="0 0 1200 620" style={simStyle(false)}>
      {/* Angled Carrier Deck Top-Down Surface */}
      <rect x={80} y={118} width={1040} height={336} rx={12} fill="rgba(11,37,78,0.82)" stroke="#7DD3FC" strokeWidth={2.4} />
      <line x1={108} y1={286} x2={1092} y2={286} stroke="rgba(255,255,255,0.42)" strokeWidth={3} strokeDasharray="18 12" />

      {/* 3 Arresting Cables across deck (center Wire #2 actively pulled into sharp V by tailhook) */}
      <line x1={220} y1={148} x2={220} y2={424} stroke="#94A3B8" strokeWidth={3.6} />
      <line x1={330} y1={148} x2={330} y2={424} stroke="#94A3B8" strokeWidth={3.6} />
      <path
        d={`M 274 148 L ${pullX.toFixed(1)} 286 L 274 424`}
        fill="none"
        stroke="#F5C84B"
        strokeWidth={5.5}
        strokeLinejoin="round"
      />

      {/* Twin Below-Deck Water-Twister Rotary Turbines + Induction Trim Motor (Wire #2) */}
      {[148, 424].map((ty, ti) => (
        <g key={`hwt_${ti}`} transform={`translate(274, ${ty})`}>
          <circle r={34} fill="#0A1F3A" stroke="#38BDF8" strokeWidth={3.2} />
          <g transform={`rotate(${spinDeg * (ti === 0 ? 1 : -1)})`}>
            <line x1={-22} y1={0} x2={22} y2={0} stroke="#F5C84B" strokeWidth={4} />
            <line x1={0} y1={-22} x2={0} y2={22} stroke="#F5C84B" strokeWidth={4} />
          </g>
        </g>
      ))}

      {/* Fighter Jet Pulled by Tailhook along 90 m Arresting Zone */}
      <g transform={`translate(${(pullX + 54).toFixed(1)}, 286)`}>
        <path d="M 76 0 L -24 -64 L -24 -22 L -52 0 L -24 22 L -24 64 Z" fill="#E2E8F0" stroke="#FFFFFF" strokeWidth={2.4} />
        {/* Full Military Power Afterburners Blazing */}
        <path d="M -42 -16 L -88 -10 L -42 -4 Z M -42 4 L -88 10 L -42 16 Z" fill="#F59E0B" />
        {/* Tension Drag Force Vector */}
        <ForceVector x1={-52} y1={0} x2={-136} y2={0} accent={true} label="" />
      </g>

      {/* Open-Space Parked Telemetry Callouts — left-anchored & right-anchored for >=120px clean gap */}
      <SvgLabelPill tone="brass" anchor="start" x={80} y={56} text="WIRE #2 · 36 mm STEEL" fontSize={16} />
      <SvgLabelPill
        tone="crimson"
        anchor="end"
        x={1120}
        y={56}
        text={
          mode === "bolter_throttle"
            ? "FULL POWER AT TOUCHDOWN · BOLTER ESCAPE"
            : `TWIN WATER-TWISTERS · ${energyAbs} / 51 MJ ABSORBED`
        }
        fontSize={16}
      />

      <SvgLabelPill tone="navy" anchor="start" x={80} y={498} text={`23 t JET: ${jetSpeed} km/h (67 -> 0 m/s)`} fontSize={16} />
      <SvgLabelPill tone="brass" anchor="end" x={1120} y={498} text="TURBULENT WATER HEAT · ZERO CABLE YIELD" fontSize={16} />

      <DimensionLine x1={274} y1={574} x2={874} y2={574} label="90 m ARRESTING RUNOUT · UNDER 3 SECONDS · 51 MJ ABSORBED" color={V10_COLORS.brass} />
    </svg>
  );
};
