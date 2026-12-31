import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/**
 * Ep13 Custom Simulator #3 — CryoSuperconductorLoopSim:
 * Side-by-side comparison of Ordinary Copper Electromagnet (I^2*R heat melt -> high resistance)
 * vs NbTi Superconducting Race-Track Loop at -269°C / 4.2 K (R = 0.000 Ω -> perpetual persistent current).
 */
export const CryoSuperconductorLoopSim: React.FC<{
  width?: number;
  height?: number;
  accentColor?: string;
}> = ({ width = 980, height = 400, accentColor = EDITORIAL.oxidizedBrass }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const vbW = 1160;
  const vbH = 450;

  const p = interpolate(frame, [0, Math.max(48, durationInFrames - 10)], [0, 1], CLAMP);
  const copperTempC = Math.round(interpolate(p, [0, 0.55], [40, 1085], CLAMP));
  const gap = 26;
  const panelW = Math.floor((vbW - 28 - gap) / 2);
  const leftX = 14;
  const rightX = leftX + panelW + gap;
  const loopW = panelW - 72;
  const loopH = 130;
  const loopY = 122;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${vbW} ${vbH}`}
      preserveAspectRatio="xMidYMid meet"
      style={{ display: "block", width: "100%", height: "auto", maxHeight: "100%" }}
    >
      {/* LEFT PANEL: Ordinary Copper Coil Overheating */}
      <g transform={`translate(${leftX}, 12)`}>
        <rect x={0} y={0} width={panelW} height={vbH - 24} fill="rgba(14, 24, 38, 0.94)" stroke="rgba(200,30,30,0.45)" strokeWidth={1.8} />
        <text x={20} y={34} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} letterSpacing={1.4}>
          ORDINARY COPPER COIL • 20°C
        </text>
        <text x={20} y={66} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={32} fontWeight={700}>
          I²R HEAT LOSS → {copperTempC.toLocaleString("en-US")}°C
        </text>

        {/* Race-track coil glowing hot + vibrating lattice atoms scattering electrons */}
        <rect
          x={36}
          y={loopY}
          width={loopW}
          height={loopH}
          rx={loopH / 2}
          fill="none"
          stroke={`rgb(${Math.min(255, 180 + Math.round(p * 75))}, ${Math.max(42, 118 - Math.round(p * 76))}, 38)`}
          strokeWidth={16}
        />
        {/* Scattered jittering electrons losing energy as heat */}
        {[0, 1, 2, 3, 4].map((idx) => {
          const ang = (frame * 0.045 + idx * 1.25) % (Math.PI * 2);
          const jx = Math.sin(frame * 0.9 + idx * 3.1) * 5.5;
          const jy = Math.cos(frame * 1.1 + idx * 2.7) * 5.5;
          const ex = 36 + loopW / 2 + Math.cos(ang) * (loopW / 2 - 14) + jx;
          const ey = loopY + loopH / 2 + Math.sin(ang) * (loopH / 2 - 12) + jy;
          return <circle key={idx} cx={ex} cy={ey} r={5.5} fill="#FCA5A5" />;
        })}
        {/* Rising thermal dissipation waves strictly below y=86 (20px clear of headline!) */}
        {[0.25, 0.5, 0.75].map((frac, wi) => {
          const rise = (frame * 0.85 + wi * 9) % 18;
          const wx = 36 + loopW * frac;
          return (
            <path
              key={wi}
              d={`M ${wx} ${loopY - 12 - rise} q 5 -5 0 -10`}
              fill="none"
              stroke={EDITORIAL.signalCrimson}
              strokeWidth={2.5}
              opacity={(1 - rise / 18) * 0.9}
            />
          );
        })}

        <text x={20} y={vbH - 76} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
          RESISTANCE: HIGH • BATTERY DRAIN: MASSIVE
        </text>
        <text x={20} y={vbH - 48} fill="rgba(244,241,234,0.78)" fontFamily={FONTS.mono} fontSize={11.5}>
          REQUIRES ONBOARD POWER PLANT TO HOLD 10 CM GAP
        </text>
      </g>

      {/* RIGHT PANEL: -269°C NbTi Superconducting Zero-Resistance Persistent Loop */}
      <g transform={`translate(${rightX}, 12)`}>
        <rect x={0} y={0} width={panelW} height={vbH - 24} fill="rgba(10, 26, 48, 0.94)" stroke="#38BDF8" strokeWidth={1.8} />
        <text x={20} y={34} fill="#38BDF8" fontFamily={FONTS.mono} fontSize={13} fontWeight={700} letterSpacing={1.4}>
          NbTi SUPERCONDUCTOR • -269°C (4.2 K)
        </text>
        <text x={20} y={66} fill={accentColor} fontFamily={FONTS.condensed} fontSize={32} fontWeight={700}>
          RESISTANCE = 0.000 Ω • PERSISTENT
        </text>

        {/* Liquid Helium Cryostat Jacket */}
        <rect
          x={26}
          y={loopY - 10}
          width={loopW + 20}
          height={loopH + 20}
          rx={loopH / 2 + 10}
          fill="rgba(56,189,248,0.08)"
          stroke="rgba(56,189,248,0.42)"
          strokeWidth={2}
          strokeDasharray="8 6"
        />

        {/* Smooth gleaming NbTi superconducting loop */}
        <rect x={36} y={loopY} width={loopW} height={loopH} rx={loopH / 2} fill="none" stroke="#38BDF8" strokeWidth={14} />
        <rect
          x={36}
          y={loopY}
          width={loopW}
          height={loopH}
          rx={loopH / 2}
          fill="none"
          stroke={EDITORIAL.boneWhite}
          strokeWidth={4}
          strokeDasharray="18 22"
          strokeDashoffset={-frame * 4.2}
        />

        {/* Center field telemetry badge */}
        <text x={36 + loopW / 2} y={loopY + loopH / 2 - 4} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={32} fontWeight={700}>
          30,000× EARTH FIELD
        </text>
        <text x={36 + loopW / 2} y={loopY + loopH / 2 + 20} textAnchor="middle" fill="#38BDF8" fontFamily={FONTS.mono} fontSize={11.5} fontWeight={700}>
          UNPLUGGED AFTER DEPOT CHARGE
        </text>

        <text x={20} y={vbH - 76} fill="#38BDF8" fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
          ZERO HEAT • ZERO LOSS • CONTINUOUS CURRENT
        </text>
        <text x={20} y={vbH - 48} fill="rgba(244,241,234,0.82)" fontFamily={FONTS.mono} fontSize={11.5}>
          CLOSED-LOOP LIQUID HELIUM CRYOSTAT ON EVERY BOGIE
        </text>
      </g>
    </svg>
  );
};

/**
 * Ep13 Custom Simulator #4 — TunnelSonicBoomSim:
 * Compares a Blunt Nose hitting a mountain tunnel (piston micro-pressure shockwave racing
 * at 1,225 km/h -> 120 dB exit cannon blast) vs Japan's 15-meter L0 Duckbill Nose +
 * Perforated Vented Concrete Tunnel Entrance Hood bleeding air sideways safely.
 */
export const TunnelSonicBoomSim: React.FC<{
  width?: number;
  height?: number;
  accentColor?: string;
}> = ({ width = 980, height = 420, accentColor = EDITORIAL.oxidizedBrass }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const vbW = 1120;
  const vbH = 460;

  const p = (frame % Math.max(75, Math.min(135, durationInFrames))) / Math.max(75, Math.min(135, durationInFrames));
  const rowH = Math.floor((vbH - 46) / 2);
  const tunnelStartX = 285;
  const tunnelEndX = vbW - 180;
  const tunnelLen = tunnelEndX - tunnelStartX;

  const trainFrontX = tunnelStartX - 85 + p * 230;
  const shockX = Math.min(tunnelEndX + 26, tunnelStartX + Math.max(0, (p - 0.22) * 1.45) * tunnelLen);
  const exitBoom = Math.max(0, (shockX - (tunnelEndX - 18)) / 44);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${vbW} ${vbH}`}
      preserveAspectRatio="xMidYMid meet"
      style={{ display: "block", width: "100%", height: "auto", maxHeight: "100%" }}
    >
      <rect x={8} y={8} width={vbW - 16} height={vbH - 16} fill="rgba(10, 22, 38, 0.94)" stroke="rgba(244,241,234,0.22)" strokeWidth={1.5} />

      {/* ROW 1: BLUNT NOSE -> 120 dB TUNNEL MICRO-PRESSURE CANNON BLAST */}
      <g transform="translate(0, 14)">
        <text x={24} y={24} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} letterSpacing={1.4}>
          BLUNT NOSE AT 500 KM/H → SYRINGE PISTON SHOCKWAVE (1,225 KM/H)
        </text>
        <rect x={tunnelStartX} y={46} width={tunnelLen} height={rowH - 66} fill="rgba(244,241,234,0.08)" stroke="rgba(244,241,234,0.45)" strokeWidth={2.5} />

        {p > 0.22 && (
          <g>
            <rect x={Math.max(tunnelStartX, shockX - 24)} y={50} width={24} height={rowH - 74} fill="rgba(200,30,30,0.48)" />
            <line x1={shockX} y1={48} x2={shockX} y2={rowH - 22} stroke={EDITORIAL.signalCrimson} strokeWidth={5} />
            <text x={Math.min(tunnelEndX - 45, shockX)} y={rowH - 30} textAnchor="middle" fill="#FCA5A5" fontFamily={FONTS.mono} fontSize={11} fontWeight={700}>
              MACH 1.0
            </text>
          </g>
        )}

        {exitBoom > 0.05 && (
          <g opacity={Math.max(0, 1 - exitBoom * 0.45)}>
            {[20, 38, 56].map((r, i) => (
              <circle
                key={i}
                cx={tunnelEndX + 8}
                cy={46 + (rowH - 66) / 2}
                r={r * Math.min(1.2, exitBoom + 0.35)}
                fill="none"
                stroke={EDITORIAL.signalCrimson}
                strokeWidth={4 - i}
              />
            ))}
            <text x={tunnelEndX + 16} y={40} fill={EDITORIAL.crimsonText} fontFamily={FONTS.condensed} fontSize={26} fontWeight={700}>
              120 dB BOOM!
            </text>
          </g>
        )}

        <rect x={Math.max(24, trainFrontX - 150)} y={66} width={150} height={rowH - 106} rx={8} fill="#E2E8F0" stroke={EDITORIAL.signalCrimson} strokeWidth={2.5} />
        <text x={Math.max(96, trainFrontX - 75)} y={46 + (rowH - 66) / 2 + 5} textAnchor="middle" fill={EDITORIAL.blueprintNavy} fontFamily={FONTS.mono} fontSize={11.5} fontWeight={700}>
          BLUNT NOSE
        </text>
      </g>

      {/* Divider */}
      <line x1={24} y1={rowH + 22} x2={vbW - 24} y2={rowH + 22} stroke="rgba(244,241,234,0.22)" strokeWidth={1.5} />

      {/* ROW 2: 15M L0 DUCKBILL NOSE + PERFORATED VENTED CONCRETE HOOD (vent arrows strictly below y=36!) */}
      <g transform={`translate(0, ${rowH + 30})`}>
        <text x={24} y={22} fill="#38BDF8" fontFamily={FONTS.mono} fontSize={13} fontWeight={700} letterSpacing={1.4}>
          15M L0 DUCKBILL + VENTED HOOD → PRESSURE BLEEDS SIDEWAYS (SILENT EXIT)
        </text>

        <rect x={tunnelStartX - 60} y={62} width={tunnelLen + 60} height={rowH - 80} fill="rgba(56,189,248,0.06)" stroke="rgba(244,241,234,0.48)" strokeWidth={2.5} />
        {[0, 1, 2, 3, 4].map((slot) => {
          const sx = tunnelStartX - 42 + slot * 26;
          const puff = (frame * 0.08 + slot * 0.3) % 1;
          return (
            <g key={slot}>
              <rect x={sx} y={58} width={12} height={8} fill="#38BDF8" />
              <rect x={sx} y={rowH - 22} width={12} height={8} fill="#38BDF8" />
              {/* Vented air bleed arrows staying strictly inside y=36..54 (14px clear of header text!) */}
              {p > 0.14 && p < 0.72 && (
                <line
                  x1={sx + 6}
                  y1={54}
                  x2={sx + 6}
                  y2={42 - puff * 6}
                  stroke="#38BDF8"
                  strokeWidth={2.5}
                  opacity={1 - puff * 0.65}
                />
              )}
            </g>
          );
        })}

        {p > 0.25 && (
          <path
            d={`M ${Math.max(tunnelStartX, shockX - 46)} ${62 + (rowH - 80) / 2} Q ${shockX - 18} 68 ${shockX + 8} ${62 + (rowH - 80) / 2}`}
            fill="none"
            stroke="#38BDF8"
            strokeWidth={3}
            strokeOpacity={0.75}
          />
        )}

        <path
          d={`M ${Math.max(24, trainFrontX - 175)} ${rowH - 34} L ${Math.max(24, trainFrontX - 175)} 78 L ${Math.max(92, trainFrontX - 95)} 78 C ${trainFrontX - 42} 78, ${trainFrontX - 18} 94, ${trainFrontX + 18} ${rowH - 42} C ${trainFrontX + 20} ${rowH - 36}, ${trainFrontX + 8} ${rowH - 34}, ${trainFrontX - 14} ${rowH - 34} Z`}
          fill="#F4F1EA"
          stroke={accentColor}
          strokeWidth={2.5}
        />
        <text x={Math.max(90, trainFrontX - 110)} y={rowH - 48} textAnchor="middle" fill={EDITORIAL.blueprintNavy} fontFamily={FONTS.mono} fontSize={11} fontWeight={700}>
          15M DUCKBILL
        </text>
        <text x={tunnelEndX + 14} y={62 + (rowH - 80) / 2 + 6} fill={accentColor} fontFamily={FONTS.condensed} fontSize={26} fontWeight={700}>
          &lt; 70 dB SAFE
        </text>
      </g>
    </svg>
  );
};
