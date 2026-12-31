import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import {
  DimensionLine,
  ForceVector,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";

interface SimProps {
  vertical?: boolean;
}

/**
 * 1. PhasedArrayBeamSteerSim (Ch02 boresight / steered_30, Ch03 grating_lobe, Short1 steered_30)
 *    Shows 8 copper patch elements emitting animated concentric wave rings:
 *    - boresight: 0 ps delay -> flat horizontal constructive wave straight up (0°)
 *    - steered_30: 20.8 ps delay/tile -> 30° tilted wavefront (6.25 mm extra path, >1,000x gain)
 *    - grating_lobe: stretched 25 mm (1.0 λ) pitch -> crimson phantom lobe blasting rival GEO
 */
export const PhasedArrayBeamSteerSim: React.FC<
  SimProps & { mode: "boresight" | "steered_30" | "grating_lobe" }
> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const phase = (frame % 48) / 48;
  const vbW = vertical ? 860 : 1240;
  const vbH = vertical ? 860 : 540;
  const baseY = vertical ? 640 : 418;
  const centerX = vbW / 2;

  const spacingPx =
    mode === "grating_lobe" ? (vertical ? 92 : 124) : vertical ? 64 : 84;
  const count = mode === "grating_lobe" ? 6 : 8;
  const startX = centerX - ((count - 1) * spacingPx) / 2;
  const tiles = Array.from({ length: count }, (_, i) => startX + i * spacingPx);

  const tiltDeg = mode === "boresight" ? 0 : 30;
  const tiltRad = (tiltDeg * Math.PI) / 180;
  const beamLen = vertical ? 350 : 280;
  const beamEndX = centerX + Math.sin(tiltRad) * beamLen;
  const beamEndY = baseY - Math.cos(tiltRad) * beamLen;
  const phantomEndX = centerX - Math.sin(tiltRad) * (beamLen * 0.92);
  const phantomEndY = baseY - Math.cos(tiltRad) * (beamLen * 0.92);

  return (
    <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
      {/* Subtle Horizontal Reference Grid */}
      <line
        x1={48}
        y1={baseY}
        x2={vbW - 48}
        y2={baseY}
        stroke="rgba(186,230,253,0.45)"
        strokeWidth={2}
      />

      {/* Expanding Concentric Wavefront Rings From Each Copper Patch */}
      {tiles.map((tx, idx) => {
        const delayFrac =
          mode === "boresight" ? 0 : idx * (mode === "grating_lobe" ? 0.14 : 0.085);
        return [0, 1, 2, 3].map((ring) => {
          const rawP = (phase + ring * 0.25 - delayFrac + 2) % 1;
          const r = 18 + rawP * (vertical ? 340 : 265);
          const op = interpolate(rawP, [0, 0.15, 0.85, 1], [0.15, 0.72, 0.42, 0.05]);
          return (
            <path
              key={`${idx}_${ring}`}
              d={`M ${tx - r} ${baseY} A ${r} ${r} 0 0 1 ${tx + r} ${baseY}`}
              fill="none"
              stroke={
                mode === "grating_lobe"
                  ? "rgba(245,200,75,0.68)"
                  : mode === "steered_30"
                    ? "#38BDF8"
                    : "#7DD3FC"
              }
              strokeWidth={mode === "steered_30" ? 2.2 : 1.9}
              opacity={op}
            />
          );
        });
      })}

      {/* Constructive Wavefront Envelope Bar */}
      {mode === "boresight" && (
        <line
          x1={startX - 24}
          y1={baseY - 120 - phase * 120}
          x2={startX + (count - 1) * spacingPx + 24}
          y2={baseY - 120 - phase * 120}
          stroke={V10_COLORS.brass}
          strokeWidth={4.5}
          strokeLinecap="round"
        />
      )}
      {mode !== "boresight" && (
        <line
          x1={centerX - 180}
          y1={baseY - 190 - 180 * Math.tan(tiltRad) * 0.55}
          x2={centerX + 210}
          y2={baseY - 190 + 210 * Math.tan(tiltRad) * 0.55}
          stroke={V10_COLORS.brass}
          strokeWidth={4.5}
          strokeDasharray="12 6"
          strokeLinecap="round"
        />
      )}

      {/* Main Steered Beam Arrow (ZERO label on ForceVector — crisp SvgLabelPill in open space!) */}
      <ForceVector
        x1={centerX}
        y1={baseY - 12}
        x2={beamEndX}
        y2={beamEndY}
        accent={false}
        label=""
        startFrame={4}
      />

      {/* Grating Lobe Accidental Phantom Beam */}
      {mode === "grating_lobe" && (
        <ForceVector
          x1={centerX}
          y1={baseY - 12}
          x2={phantomEndX}
          y2={phantomEndY}
          accent
          label=""
          startFrame={10}
        />
      )}

      {/* PCB Substrate Rail + Copper Hexagonal Patch Emitters */}
      <rect
        x={startX - 44}
        y={baseY}
        width={(count - 1) * spacingPx + 88}
        height={30}
        rx={5}
        fill="#0F3E7E"
        stroke="rgba(186,230,253,0.72)"
        strokeWidth={2}
      />
      {tiles.map((tx, idx) => (
        <g key={`p_${idx}`}>
          <rect
            x={tx - 16}
            y={baseY - 8}
            width={32}
            height={14}
            rx={3}
            fill="#F5C84B"
            stroke="#FFFFFF"
            strokeWidth={1.4}
          />
          {mode === "steered_30" && idx % 2 === 0 && (
            <SvgHaloText
              x={tx}
              y={baseY + 52}
              text={`+${(idx * 20.8).toFixed(1)} ps`}
              fontSize={vertical ? 12 : 13}
              fill="#BAE6FD"
            />
          )}
        </g>
      ))}

      {/* Pitch Dimension Caliper Cleanly Below PCB Rail */}
      <DimensionLine
        x1={tiles[0]}
        y1={baseY + (mode === "steered_30" ? 84 : 62)}
        x2={tiles[1]}
        y2={baseY + (mode === "steered_30" ? 84 : 62)}
        label={mode === "grating_lobe" ? "25 mm (1.0 λ) TOO WIDE" : "12.5 mm (λ/2)"}
        side="below"
        offset={16}
        startFrame={6}
      />

      {/* Open-Space SvgLabelPills (Strictly <= 680x on Portrait, Zero Collisions!) */}
      {mode === "boresight" && (
        <>
          <SvgLabelPill
            x={vertical ? 230 : 240}
            y={vertical ? 120 : 108}
            text="0.0 ps DELAY"
            subtext="ALL 1,280 TILES FIRE TOGETHER"
            tone="cyan"
            fontSize={16}
            subFontSize={12}
          />
          <SvgLabelPill
            x={vertical ? 610 : 990}
            y={vertical ? 120 : 108}
            text="0° BORESIGHT WAVE"
            subtext="CONSTRUCTIVE CREST STRAIGHT UP"
            tone="brass"
            fontSize={16}
            subFontSize={12}
          />
        </>
      )}
      {mode === "steered_30" && (
        <>
          <SvgLabelPill
            x={vertical ? 220 : 240}
            y={vertical ? 116 : 108}
            text="Δt = 20.8 ps / TILE"
            subtext="6.25 mm LIGHT PATH OFFSET"
            tone="cyan"
            fontSize={16}
            subFontSize={12}
          />
          <SvgLabelPill
            x={vertical ? 600 : 990}
            y={vertical ? 116 : 108}
            text="30° STEERED BEAM"
            subtext=">1,000× POWER · 0 MOVING PARTS"
            tone="brass"
            fontSize={16}
            subFontSize={12}
          />
        </>
      )}
      {mode === "grating_lobe" && (
        <>
          <SvgLabelPill
            x={vertical ? 230 : 250}
            y={vertical ? 120 : 108}
            text="PHANTOM GRATING LOBE"
            subtext="ILLEGAL INTERFERENCE INTO GEO"
            tone="crimson"
            fontSize={16}
            subFontSize={12}
          />
          <SvgLabelPill
            x={vertical ? 605 : 990}
            y={vertical ? 120 : 108}
            text="HALF POWER STOLEN"
            subtext="SPACING MUST STAY ≤ λ/2 (12.5 mm)"
            tone="brass"
            fontSize={16}
            subFontSize={12}
          />
        </>
      )}
    </svg>
  );
};

/**
 * 2. LeoOrbitHandoffSim (Ch01 geo_vs_leo, Ch06 handoff_snap, Short1 handoff_snap)
 *    Shows 35,786 km GEO (600 ms) vs 550 km LEO (25 ms, 27,000 km/h, 4-min window)
 *    and sub-millisecond (<1 ms) 80° sky beam snap from exiting Sat-A to rising Sat-B.
 */
export const LeoOrbitHandoffSim: React.FC<
  SimProps & { mode: "geo_vs_leo" | "handoff_snap" }
> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const t = (frame % 90) / 90;
  const vbW = vertical ? 860 : 1240;
  const vbH = vertical ? 860 : 540;
  const cx = vbW / 2;
  const earthY = vertical ? 720 : 458;

  // Sat-A exiting right, Sat-B rising left
  const satAX = cx + (vertical ? 130 : 250) + t * 80;
  const satAY = vertical ? 355 : 220;
  const satBX = cx - (vertical ? 220 : 340) + t * 80;
  const satBY = vertical ? 355 : 220;
  const snapped = frame >= 30;
  const activeX = mode === "handoff_snap" && snapped ? satBX : satAX;
  const activeY = mode === "handoff_snap" && snapped ? satBY : satAY;

  return (
    <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
      {/* GEO Distant Orbit Track (Top) */}
      {mode === "geo_vs_leo" && (
        <g>
          <path
            d={`M 70 ${vertical ? 185 : 108} Q ${cx} ${vertical ? 120 : 52} ${vbW - 70} ${vertical ? 185 : 108}`}
            fill="none"
            stroke="rgba(217,30,54,0.58)"
            strokeWidth={2}
            strokeDasharray="10 6"
          />
          <circle cx={cx} cy={vertical ? 152 : 80} r={11} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2} />
          <line
            x1={cx}
            y1={earthY - 26}
            x2={cx}
            y2={vertical ? 166 : 94}
            stroke="rgba(217,30,54,0.52)"
            strokeWidth={2}
            strokeDasharray="6 6"
          />
        </g>
      )}

      {/* LEO 550 km Orbit Arc */}
      <path
        d={`M 60 ${vertical ? 390 : 252} Q ${cx} ${vertical ? 280 : 148} ${vbW - 60} ${vertical ? 390 : 252}`}
        fill="none"
        stroke="#38BDF8"
        strokeWidth={2.6}
        strokeDasharray="10 5"
      />

      {/* Active Electronic Scan Cone */}
      <path
        d={`M ${cx} ${earthY - 26} L ${cx - (vertical ? 250 : 370)} ${vertical ? 330 : 196} A 420 420 0 0 1 ${cx + (vertical ? 250 : 370)} ${vertical ? 330 : 196} Z`}
        fill="rgba(56,189,248,0.11)"
        stroke="rgba(186,230,253,0.45)"
        strokeWidth={1.6}
        strokeDasharray="7 5"
      />

      {/* Electronic Beam Ray */}
      <line
        x1={cx}
        y1={earthY - 26}
        x2={activeX}
        y2={activeY}
        stroke={snapped && mode === "handoff_snap" ? "#38BDF8" : V10_COLORS.brass}
        strokeWidth={4}
      />

      {/* Sat-A (Exiting) & Sat-B (Rising) */}
      <g>
        <rect x={satAX - 22} y={satAY - 6} width={44} height={12} rx={3} fill={snapped && mode === "handoff_snap" ? "#64748B" : "#F5C84B"} stroke="#FFFFFF" strokeWidth={1.6} />
        <SvgHaloText x={satAX} y={satAY - 18} text="SAT-A (EXITING)" fontSize={12} fill="#FEF3C7" />
      </g>
      <g>
        <rect x={satBX - 22} y={satBY - 6} width={44} height={12} rx={3} fill={snapped ? "#38BDF8" : "#94A3B8"} stroke="#FFFFFF" strokeWidth={1.6} />
        <SvgHaloText x={satBX} y={satBY - 18} text="SAT-B (RISING)" fontSize={12} fill="#E0F2FE" />
      </g>

      {/* Curved Earth Horizon + Motionless Rooftop Flat Slab */}
      <path
        d={`M 40 ${earthY + 46} Q ${cx} ${earthY - 40} ${vbW - 40} ${earthY + 46} L ${vbW - 40} ${vbH - 20} L 40 ${vbH - 20} Z`}
        fill="rgba(15,62,126,0.85)"
        stroke="#7DD3FC"
        strokeWidth={2.4}
      />
      <rect x={cx - 38} y={earthY - 30} width={76} height={12} rx={3} fill="#F8FAFC" stroke="#F5C84B" strokeWidth={2} />
      <SvgHaloText x={cx} y={earthY + 12} text="MOTIONLESS FLAT DISH · 0° ROTATION" fontSize={13} fill="#FFFFFF" />

      {/* Open-Space Telemetry Pills */}
      {mode === "geo_vs_leo" ? (
        <>
          <SvgLabelPill
            x={vertical ? 220 : 245}
            y={vertical ? 95 : 108}
            text="GEO: 35,786 km"
            subtext="600 ms PING · 65× FARTHER"
            tone="crimson"
            fontSize={16}
            subFontSize={12}
          />
          <SvgLabelPill
            x={vertical ? 615 : 990}
            y={vertical ? 95 : 108}
            text="LEO: 550 km · 25 ms"
            subtext="27,000 km/h · 4-MIN WINDOW"
            tone="cyan"
            fontSize={16}
            subFontSize={12}
          />
        </>
      ) : (
        <>
          <SvgLabelPill
            x={vertical ? 220 : 245}
            y={vertical ? 125 : 104}
            text="80° SKY JUMP"
            subtext="640 CHIPS RELOAD 6-BIT CODES"
            tone="cyan"
            fontSize={16}
            subFontSize={12}
          />
          <SvgLabelPill
            x={vertical ? 615 : 990}
            y={vertical ? 125 : 104}
            text="<1 ms BEAM SNAP"
            subtext="0 DROPPED FRAMES · 360 PASSES/DAY"
            tone="brass"
            fontSize={16}
            subFontSize={12}
          />
        </>
      )}
    </svg>
  );
};

/**
 * 3. CosineApertureRainSim (Ch04 cosine_loss / rain_fade, Short2 cosine_loss)
 *    Shows cos(60°) = 0.50 geometric aperture foreshortening (50 cm -> 25 cm, -3 dB)
 *    and 12 GHz (25 mm) Ku-band raindrop scattering (-10 dB / 90% loss at 50 mm/h) + wet slush mirror.
 */
export const CosineApertureRainSim: React.FC<
  SimProps & { mode: "cosine_loss" | "rain_fade" }
> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const vbW = vertical ? 860 : 1240;
  const vbH = vertical ? 860 : 540;
  const pulse = (frame % 36) / 36;

  if (mode === "cosine_loss") {
    const leftX = vertical ? 240 : 320;
    const rightX = vertical ? 610 : 900;
    const boardY = vertical ? 540 : 370;
    const fullW = vertical ? 220 : 280;

    return (
      <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
        {/* Vertical Divider */}
        <line
          x1={vbW / 2}
          y1={vertical ? 140 : 72}
          x2={vbW / 2}
          y2={vbH - 64}
          stroke="rgba(186,230,253,0.34)"
          strokeWidth={1.6}
          strokeDasharray="8 6"
        />

        {/* LEFT: 0° Boresight — Full 50 cm Collecting Aperture */}
        {[0, 1, 2, 3, 4].map((i) => {
          const rx = leftX - fullW / 2 + 24 + i * ((fullW - 48) / 4);
          const yDot = (vertical ? 260 : 138) + ((pulse + i * 0.1) % 1) * (boardY - (vertical ? 280 : 158));
          return (
            <g key={`l_${i}`}>
              <line x1={rx} y1={vertical ? 240 : 125} x2={rx} y2={boardY - 12} stroke="#38BDF8" strokeWidth={2.4} opacity={0.75} />
              <circle cx={rx} cy={yDot} r={5} fill="#F5C84B" />
            </g>
          );
        })}
        <rect x={leftX - fullW / 2} y={boardY - 10} width={fullW} height={22} rx={4} fill="#F8FAFC" stroke="#38BDF8" strokeWidth={2.4} />
        <DimensionLine x1={leftX - fullW / 2} y1={boardY + 46} x2={leftX + fullW / 2} y2={boardY + 46} label="50 cm (100% WIDTH)" side="below" offset={16} startFrame={4} />
        <SvgLabelPill x={leftX} y={vertical ? 132 : 84} text="0° STRAIGHT UP" subtext="cos(0°) = 1.00 · FULL POWER" tone="cyan" fontSize={16} subFontSize={12} />

        {/* RIGHT: 60° Off-Center — Projected Aperture Shrinks to 25 cm (50% Gone!) */}
        {[0, 1, 2].map((i) => {
          const bx = rightX - fullW / 4 + i * (fullW / 4);
          const sx = bx + 120;
          const sy = vertical ? 245 : 135;
          const px = sx + (bx - sx) * ((pulse + i * 0.18) % 1);
          const py = sy + (boardY - 12 - sy) * ((pulse + i * 0.18) % 1);
          return (
            <g key={`r_${i}`}>
              <line x1={sx} y1={sy} x2={bx} y2={boardY - 12} stroke="#D91E36" strokeWidth={2.6} opacity={0.85} />
              <circle cx={px} cy={py} r={5} fill="#FFFFFF" />
            </g>
          );
        })}
        {/* Motionless Horizontal Slab + Highlighted Effective Projected Width */}
        <rect x={rightX - fullW / 2} y={boardY - 10} width={fullW} height={22} rx={4} fill="rgba(248,250,252,0.34)" stroke="rgba(248,250,252,0.55)" strokeWidth={1.8} />
        <rect x={rightX - fullW / 4} y={boardY - 10} width={fullW / 2} height={22} rx={4} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2.2} />
        <DimensionLine x1={rightX - fullW / 4} y1={boardY + 46} x2={rightX + fullW / 4} y2={boardY + 46} label="25 cm (-50% LOST)" side="below" offset={16} startFrame={8} />
        <SvgLabelPill x={rightX} y={vertical ? 132 : 84} text="60° SIDEWAYS CLIFF" subtext="cos(60°) = 0.50 · -3 dB LOSS" tone="crimson" fontSize={16} subFontSize={12} />

        {/* Bottom Explanation Banner */}
        <SvgLabelPill
          x={vbW / 2}
          y={vertical ? 756 : 492}
          text="40°–53° SCAN CONE + 20° FIXED MOUNT TILT"
          subtext="FLAT PANELS CAN'T POINT LOW WITHOUT LOSING HALF THEIR AREA"
          tone="brass"
          fontSize={15}
          subFontSize={12}
        />
      </svg>
    );
  }

  // rain_fade mode
  const dishY = vertical ? 660 : 418;
  const cx = vbW / 2;
  return (
    <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
      {/* Storm Cloud Attenuation Band */}
      <rect
        x={64}
        y={vertical ? 210 : 126}
        width={vbW - 128}
        height={vertical ? 175 : 125}
        rx={18}
        fill="rgba(15,38,76,0.88)"
        stroke="#7DD3FC"
        strokeWidth={2}
      />
      <SvgHaloText x={cx} y={vertical ? 248 : 160} text="50 mm/h HEAVY RAIN LAYER · 25 mm Ku-band WAVES SCATTER" fontSize={14} fill="#E0F2FE" />

      {/* Falling Raindrops & Scattered Microwave Rays */}
      {[-240, -140, -40, 60, 160, 240].map((dx, i) => {
        const rx = cx + dx * (vertical ? 0.95 : 1.35);
        const dropY = (vertical ? 275 : 184) + ((pulse + i * 0.16) % 1) * (vertical ? 220 : 140);
        return (
          <g key={i}>
            <line x1={rx} y1={dropY} x2={rx - 6} y2={dropY + 20} stroke="#38BDF8" strokeWidth={2.4} strokeLinecap="round" />
            <circle cx={rx} cy={vertical ? 330 : 212} r={9} fill="rgba(217,30,54,0.34)" stroke="#D91E36" strokeWidth={1.8} />
          </g>
        );
      })}

      {/* Wet Slush Mirror Film Over Flat Dish */}
      <rect x={cx - 190} y={dishY - 12} width={380} height={10} rx={4} fill="#38BDF8" opacity={0.85} />
      <rect x={cx - 190} y={dishY} width={380} height={22} rx={4} fill="#F8FAFC" stroke="#F5C84B" strokeWidth={2.2} />
      <SvgHaloText x={cx} y={dishY + 48} text="WET SLUSH FILM ACTS LIKE A MICROWAVE MIRROR" fontSize={14} fill="#FEF3C7" />

      {/* Reflected Ray Off Wet Slush */}
      <ForceVector x1={cx - 70} y1={dishY - 16} x2={cx - 155} y2={dishY - 115} accent label="" startFrame={8} />
      <ForceVector x1={cx + 70} y1={dishY - 16} x2={cx + 155} y2={dishY - 115} accent label="" startFrame={12} />

      <SvgLabelPill
        x={vertical ? 225 : 250}
        y={vertical ? 114 : 66}
        text="-10 dB RAIN FADE"
        subtext="90% OF 12 GHz SIGNAL ABSORBED"
        tone="crimson"
        fontSize={16}
        subFontSize={12}
      />
      <SvgLabelPill
        x={vertical ? 610 : 985}
        y={vertical ? 114 : 66}
        text="MELT SHIELD REQUIRED"
        subtext="75 W HEAT CLEARS 40 mm/h SLUSH"
        tone="brass"
        fontSize={16}
        subFontSize={12}
      />
    </svg>
  );
};

/**
 * 4. DopplerSweepThermalSim (Ch06 doppler_shift, Ch05 thermal_melt, Short2 thermal_melt)
 *    Shows ±270 kHz (540 kHz continuous swing) live Doppler compression curve
 *    and 75 W silicon heat budget (<105°C) flowing to cast aluminum fins & snow-melt face.
 */
export const DopplerSweepThermalSim: React.FC<
  SimProps & { mode: "doppler_shift" | "thermal_melt" }
> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const vbW = vertical ? 860 : 1240;
  const vbH = vertical ? 860 : 540;
  const t = (frame % 100) / 100;

  if (mode === "doppler_shift") {
    const plotX = vertical ? 96 : 120;
    const plotW = vbW - (vertical ? 192 : 240);
    const midY = vertical ? 500 : 326;
    const ampY = vertical ? 145 : 108;

    // Build smooth inverse-tangent Doppler S-curve (+270 kHz -> 0 -> -270 kHz)
    const pts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const u = i / 40;
      const x = plotX + u * plotW;
      const shift = -Math.tanh((u - 0.5) * 4.2);
      const y = midY - shift * ampY;
      pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    const curX = plotX + t * plotW;
    const curShift = -Math.tanh((t - 0.5) * 4.2);
    const curY = midY - curShift * ampY;
    const khzVal = Math.round(curShift * 270);

    return (
      <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
        {/* Plot Frame & Zero Axis */}
        <rect
          x={plotX}
          y={midY - ampY - 24}
          width={plotW}
          height={ampY * 2 + 48}
          rx={10}
          fill="rgba(10,31,58,0.82)"
          stroke="rgba(186,230,253,0.48)"
          strokeWidth={1.8}
        />
        <line x1={plotX} y1={midY} x2={plotX + plotW} y2={midY} stroke="rgba(248,250,253,0.42)" strokeWidth={1.5} strokeDasharray="8 5" />

        {/* Smooth S-Curve */}
        <path d={pts.join(" ")} fill="none" stroke="#38BDF8" strokeWidth={4} />
        <circle cx={curX} cy={curY} r={10} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2.5} />

        {/* Axis Readouts (strictly clear of cyan S-curve!) */}
        <SvgHaloText x={plotX + 98} y={midY - ampY + 34} text="+270 kHz RISE" fontSize={14} fill="#7DD3FC" />
        <SvgHaloText x={plotX + plotW - 98} y={midY + ampY + 18} text="-270 kHz SET" fontSize={14} fill="#F5C84B" />
        <SvgHaloText x={plotX + plotW / 2} y={midY + ampY + 54} text="4-MINUTE OVERHEAD PASS · 7.5 km/s ORBITAL VELOCITY" fontSize={14} fill="#FFFFFF" />

        {/* Live Telemetry Pills */}
        <SvgLabelPill
          x={vertical ? 205 : 260}
          y={vertical ? 130 : 94}
          text="540 kHz TOTAL SWING"
          subtext="+270 kHz TO -270 kHz LIVE"
          tone="cyan"
          fontSize={16}
          subFontSize={12}
        />
        <SvgLabelPill
          x={vertical ? 545 : 980}
          y={vertical ? 130 : 94}
          text={`LIVE SHIFT: ${khzVal >= 0 ? "+" : ""}${khzVal} kHz`}
          subtext="DIGITAL MODEM TRACKS REAL TIME"
          tone="brass"
          fontSize={16}
          subFontSize={12}
        />
      </svg>
    );
  }

  // thermal_melt mode
  const cx = vbW / 2;
  const stackW = vertical ? 540 : 700;
  const x0 = cx - stackW / 2;
  const yBase = vertical ? 255 : 152;
  const heatWave = 0.5 + 0.5 * Math.sin(frame * 0.2);

  return (
    <svg viewBox={`0 0 ${vbW} ${vbH}`} style={{ width: "100%", height: "100%" }}>
      {/* Snow Melting Layer (high-contrast deep icy navy with crisp white ink) */}
      <rect x={x0} y={yBase} width={stackW} height={48} rx={8} fill="rgba(12,52,102,0.92)" stroke="#7DD3FC" strokeWidth={2.4} />
      <SvgHaloText x={cx} y={yBase + 29} text="SNOW MELT FACE · CLEARS 40 mm/h BLIZZARDS" fontSize={15} fill="#FFFFFF" />

      {/* Polycarbonate Radome */}
      <rect x={x0} y={yBase + 56} width={stackW} height={36} rx={5} fill="rgba(241,245,249,0.28)" stroke="#FFFFFF" strokeWidth={1.8} />
      <SvgHaloText x={cx} y={yBase + 79} text="SEALED POLYCARBONATE RADOME" fontSize={13} fill="#F8FAFD" />

      {/* 640 Silicon CMOS Amplifiers (75 W Heat Plane) */}
      <rect
        x={x0}
        y={yBase + 102}
        width={stackW}
        height={56}
        rx={6}
        fill={`rgba(217,30,54,${(0.72 + 0.16 * heatWave).toFixed(2)})`}
        stroke="#F5C84B"
        strokeWidth={2.4}
      />
      <SvgHaloText x={cx} y={yBase + 135} text="640 SILICON CMOS CHIPS · 75 W WASTE HEAT (<105°C CAP)" fontSize={15} fill="#FFFFFF" />

      {/* Compliant Thermal Gap Pads */}
      <rect x={x0} y={yBase + 168} width={stackW} height={38} rx={5} fill="rgba(56,189,248,0.44)" stroke="#7DD3FC" strokeWidth={2} />
      <SvgHaloText x={cx} y={yBase + 192} text="COMPLIANT SILICONE THERMAL GAP PADS" fontSize={14} fill="#FFFFFF" />

      {/* Extruded Aluminum Heatsink Backplate */}
      <rect x={x0} y={yBase + 216} width={stackW} height={54} rx={6} fill="rgba(148,163,184,0.42)" stroke="#E2E8F0" strokeWidth={2.2} />
      <SvgHaloText x={cx} y={yBase + 248} text="CAST ALUMINUM BACKPLATE · PASSIVE FANLESS RADIATION" fontSize={14} fill="#FFFFFF" />

      {/* Clean Pills (strictly clear of 9:16 right rail <= 885px) */}
      <SvgLabelPill
        x={vertical ? 195 : 250}
        y={vertical ? 124 : 74}
        text="0 SPINNING FANS"
        subtext="SEALED WATERPROOF ROOFTOP BOX"
        tone="cyan"
        fontSize={16}
        subFontSize={12}
      />
      <SvgLabelPill
        x={vertical ? 545 : 985}
        y={vertical ? 124 : 74}
        text="75 W -> DE-ICER"
        subtext="SOFTWARE BOOSTS WINTER BIAS"
        tone="crimson"
        fontSize={16}
        subFontSize={12}
      />
      <text
        x={cx}
        y={yBase + 310}
        textAnchor="middle"
        fill="#BAE6FD"
        fontFamily={V10_FONTS.mono}
        fontSize={14}
        fontWeight={700}
      >
        JUNCTION SAFETY MARGIN: 105°C MAX · SILENT CONDUCTION
      </text>
    </svg>
  );
};
