import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { FlowStream, ForceVectorOverlay, StepMechanismStage } from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type RadarSimMode = "sar-orbital" | "xband-routing";

const RadarSimBackdrop: React.FC<{ children: React.ReactNode }> = ({ children }) => (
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
 * Blueprint Earth EP06 Signature Physics Simulator #3:
 *   Mode A ("sar-orbital"): Satellite Synthetic Aperture Radar (SAR) 700 km Orbital Cloud-Piercing Swath Scan Simulator.
 *   Mode B ("xband-routing"): Shipboard Marine X-Band Wave Radar (5 km Ahead, 2-Minute Nonlinear Early Warning & Bow Turn).
 */
export const SatelliteSarRadarSim: React.FC<{
  mode: RadarSimMode;
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  if (mode === "xband-routing") {
    return <XBandEarlyWarningSim vertical={vertical} />;
  }
  return <SarOrbitalScanSim vertical={vertical} />;
};

/** Mode A: Orbital C-Band SAR Satellite Piercing Cyclone Clouds to Lock 25m+ Rogue Crests */
const SarOrbitalScanSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const satX = interpolate(p, [0, 1], [vertical ? 190 : 280, vertical ? 720 : 1020], {
    ...CLAMP,
    easing: Easing.inOut(Easing.sin),
  });
  const satY = vertical ? 645 : 205;
  const cloudY = vertical ? 840 : 410;
  const oceanY = vertical ? 1135 : 700;

  const swathLeft = satX - (vertical ? 140 : 190);
  const swathRight = satX + (vertical ? 190 : 260);
  const detectedCount = Math.min(10, Math.floor(interpolate(p, [0.16, 0.88], [1, 10.9], CLAMP)));

  // Rogue wave target crests scattered across the dark ocean swath
  const rogueTargets = [
    { x: vertical ? 260 : 380, h: "26.4M" },
    { x: vertical ? 485 : 655, h: "28.9M" },
    { x: vertical ? 700 : 940, h: "25.8M" },
  ];

  return (
    <RadarSimBackdrop>
      <svg
        width="100%"
        height="100%"
        viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Orbital Trajectory Arc at 700 km LEO */}
        <path
          d={`M ${vertical ? 80 : 110} ${satY + 18} Q ${vertical ? 480 : 650} ${satY - 26} ${vertical ? 880 : 1220} ${satY + 18}`}
          fill="none"
          stroke="rgba(244,241,234,0.22)"
          strokeDasharray="8 8"
          strokeWidth={1.8}
        />
        <text x={vertical ? 84 : 120} y={satY - 26} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
          LOW EARTH ORBIT · 700 KM ALTITUDE (SENTINEL / ERS SAR)
        </text>

        {/* Thick Opaque Winter Cyclone Cloud Deck (Blocks Optical Satellites!) */}
        <g>
          <rect
            x={vertical ? 72 : 110}
            y={cloudY - 46}
            width={vertical ? 820 : 1120}
            height={92}
            rx={44}
            fill="rgba(168, 164, 155, 0.16)"
            stroke="rgba(244, 241, 234, 0.24)"
            strokeWidth={1.8}
            strokeDasharray="12 6"
          />
          <text
            x={vertical ? 480 : 1205}
            y={cloudY + 5}
            fill={EDITORIAL.mutedStone}
            fontFamily={FONTS.mono}
            fontSize={13}
            fontWeight={700}
            textAnchor={vertical ? "middle" : "end"}
          >
            DENSE CYCLONE CLOUD DECK (OPTICAL CAMERAS BLINDED)
          </text>
        </g>

        {/* Angled Cloud-Piercing C-Band SAR Microwave Swath Fan */}
        <polygon
          points={`${satX},${satY + 18} ${swathLeft},${oceanY} ${swathRight},${oceanY}`}
          fill="rgba(200, 155, 84, 0.16)"
          stroke={EDITORIAL.oxidizedBrass}
          strokeWidth={1.8}
          strokeOpacity={0.7}
        />

        {/* Animated Downward C-Band Microwave Pulses & Upward Bragg Backscatter Echoes */}
        <FlowStream
          d={`M ${satX} ${satY + 18} L ${(swathLeft + swathRight) / 2 - 40} ${oceanY}`}
          color={EDITORIAL.oxidizedBrass}
          width={4.5}
          speedPxPerFrame={6.2}
          dashArray="16 14"
        />
        <FlowStream
          d={`M ${(swathLeft + swathRight) / 2 + 50} ${oceanY} L ${satX + 16} ${satY + 18}`}
          color={EDITORIAL.boneWhite}
          width={3.2}
          speedPxPerFrame={5.4}
          dashArray="10 16"
          opacity={0.78}
        />

        {/* Blocked Optical Ray Contrast on Left (Bounces Off Storm Cloud) */}
        {!vertical && (
          <g opacity={0.7}>
            <line x1={230} y1={satY + 10} x2={230} y2={cloudY - 48} stroke={EDITORIAL.signalCrimson} strokeWidth={2.5} strokeDasharray="6 6" />
            <line x1={218} y1={cloudY - 60} x2={242} y2={cloudY - 36} stroke={EDITORIAL.signalCrimson} strokeWidth={3} />
            <line x1={242} y1={cloudY - 60} x2={218} y2={cloudY - 36} stroke={EDITORIAL.signalCrimson} strokeWidth={3} />
            <text x={230} y={cloudY - 72} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="middle">
              OPTICAL BLOCKED
            </text>
          </g>
        )}

        {/* Stylized Engineering Spacecraft Bus + Solar Wings + C-Band SAR Planar Array */}
        <g transform={`translate(${satX}, ${satY})`}>
          <rect x={-74} y={-8} width={52} height={16} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.boneWhite} strokeWidth={1.8} />
          <rect x={22} y={-8} width={52} height={16} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.boneWhite} strokeWidth={1.8} />
          <rect x={-20} y={-14} width={40} height={28} rx={3} fill={EDITORIAL.oxidizedBrass} stroke={EDITORIAL.boneWhite} strokeWidth={2} />
          <rect x={-36} y={16} width={72} height={7} fill={EDITORIAL.boneWhite} />
        </g>

        {/* Stormy Ocean Swath Strip & Illuminated Bragg Wave-Spectrum Cells */}
        <rect
          x={vertical ? 72 : 110}
          y={oceanY}
          width={vertical ? 820 : 1120}
          height={vertical ? 110 : 95}
          fill="rgba(14, 42, 77, 0.72)"
          stroke={EDITORIAL.steelBlue}
          strokeWidth={2}
        />
        <rect
          x={Math.max(vertical ? 72 : 110, swathLeft)}
          y={oceanY}
          width={Math.min(vertical ? 892 : 1230, swathRight) - Math.max(vertical ? 72 : 110, swathLeft)}
          height={vertical ? 110 : 95}
          fill="rgba(200, 155, 84, 0.24)"
        />

        {/* Detected Rogue Wave Target Reticles Locked as Swath Sweeps Over */}
        {rogueTargets.map((rt, idx) => {
          const locked = swathRight >= rt.x;
          return (
            <g key={idx} opacity={locked ? 1 : 0.25}>
              <path
                d={`M ${rt.x - 36} ${oceanY} Q ${rt.x} ${oceanY - 56} ${rt.x + 36} ${oceanY}`}
                fill="rgba(200, 30, 30, 0.36)"
                stroke={locked ? EDITORIAL.signalCrimson : EDITORIAL.mutedStone}
                strokeWidth={3}
              />
              {locked && (
                <>
                  <circle cx={rt.x} cy={oceanY - 28} r={22} fill="none" stroke={EDITORIAL.boneWhite} strokeWidth={2} strokeDasharray="6 4" />
                  <text x={rt.x} y={oceanY - 62} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} textAnchor="middle">
                    LOCK {rt.h}
                  </text>
                </>
              )}
            </g>
          );
        })}
      </svg>

      {/* Orbital SAR Telemetry HUD */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 80,
          left: vertical ? 68 : undefined,
          top: vertical ? 372 : 165,
          width: vertical ? undefined : 540,
          backgroundColor: "rgba(9, 13, 20, 0.90)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderTop: `3px solid ${EDITORIAL.oxidizedBrass}`,
          padding: vertical ? "16px 20px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.8, color: EDITORIAL.oxidizedBrass, marginBottom: 10 }}>
          ESA PROJECT MAXWAVE // C-BAND SAR TELEMETRY
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "10px 18px" : "18px 24px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>ORBITAL ALTITUDE</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 46 : 60, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              700 <span style={{ fontSize: 22, color: EDITORIAL.oxidizedBrass }}>KM</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>25M+ WALLS FOUND</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 46 : 60, fontWeight: 700, color: EDITORIAL.crimsonText, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {detectedCount}+ <span style={{ fontSize: 20, color: EDITORIAL.boneWhite }}>/ 3 WKS</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>SWATH WIDTH</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 44 : 56, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              250 <span style={{ fontSize: 22, color: EDITORIAL.mutedStone }}>KM</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>CLOUD PENETRATION</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 44 : 56, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95 }}>
              100<span style={{ fontSize: 24 }}>%</span>
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "SAR 01", title: "C-BAND MICROWAVE", detail: "5.4 GHz pulses pierce straight through winter cyclone clouds" },
            { code: "SAR 02", title: "BRAGG BACKSCATTER", detail: "Tiny capillary ripples encode underlying 2D wave spectrum" },
            { code: "SAR 03", title: "250 KM SWATH", detail: "Satellites scan 360M km² ocean corridors every orbit" },
            { code: "SAR 04", title: "MAXWAVE PROOF", detail: "10+ individual 25m+ rogue walls detected in just 3 weeks" },
          ]}
        />
      )}
    </RadarSimBackdrop>
  );
};

/** Mode B: Shipboard Marine X-Band Wave Radar (5 km Range -> 2-Minute Early Warning & Bow Heading Alignment) */
const XBandEarlyWarningSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const cx = vertical ? 485 : 590;
  const cy = vertical ? 975 : 460;
  const maxR = vertical ? 280 : 300;

  // Rotating X-band radar sweep angle
  const sweepDeg = (frame * 5.2) % 360;
  const sweepRad = (sweepDeg * Math.PI) / 180;
  const trailRad = ((sweepDeg - 38) * Math.PI) / 180;

  // Incoming rogue wave wall advancing toward vessel from upper-right bearing (45 deg)
  const waveDistKm = interpolate(p, [0.05, 0.92], [4.8, 1.1], CLAMP);
  const etaSec = Math.max(15, Math.round(interpolate(p, [0.05, 0.92], [120, 22], CLAMP)));
  const waveR = (waveDistKm / 5.0) * maxR;
  const threatAng = -Math.PI * 0.25; // Upper-right bearing
  const wx = cx + Math.cos(threatAng) * waveR;
  const wy = cy + Math.sin(threatAng) * waveR;

  // Vessel turns smoothly from dangerous broadside (+45 deg) straight into bow-on heading (-45 deg) once warning fires!
  const shipHeadingDeg = interpolate(p, [0.28, 0.72], [45, -45], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const aligned = p > 0.68;

  return (
    <RadarSimBackdrop>
      <svg
        width="100%"
        height="100%"
        viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Concentric 1 km .. 5 km Marine X-Band Range Rings */}
        {[0.25, 0.5, 0.75, 1.0].map((fr, idx) => (
          <g key={idx}>
            <circle
              cx={cx}
              cy={cy}
              r={maxR * fr}
              fill={idx === 3 ? "rgba(14, 42, 77, 0.34)" : "none"}
              stroke="rgba(244, 241, 234, 0.18)"
              strokeWidth={idx === 3 ? 2.2 : 1.2}
              strokeDasharray={idx === 3 ? undefined : "6 6"}
            />
            <text
              x={cx - 8}
              y={cy - maxR * fr + 16}
              fill={EDITORIAL.mutedStone}
              fontFamily={FONTS.mono}
              fontSize={12}
              textAnchor="end"
            >
              {(fr * 5).toFixed(1)} KM
            </text>
          </g>
        ))}

        {/* Crosshair Axes */}
        <line x1={cx - maxR - 14} y1={cy} x2={cx + maxR + 14} y2={cy} stroke="rgba(244,241,234,0.12)" strokeWidth={1.2} />
        <line x1={cx} y1={cy - maxR - 14} x2={cx} y2={cy + maxR + 14} stroke="rgba(244,241,234,0.12)" strokeWidth={1.2} />

        {/* Sweeping X-Band Radar Beam Sector */}
        <path
          d={`M ${cx} ${cy} L ${(cx + Math.cos(trailRad) * maxR).toFixed(1)} ${(cy + Math.sin(trailRad) * maxR).toFixed(1)} A ${maxR} ${maxR} 0 0 1 ${(cx + Math.cos(sweepRad) * maxR).toFixed(1)} ${(cy + Math.sin(sweepRad) * maxR).toFixed(1)} Z`}
          fill="rgba(200, 155, 84, 0.22)"
        />
        <line
          x1={cx}
          y1={cy}
          x2={cx + Math.cos(sweepRad) * maxR}
          y2={cy + Math.sin(sweepRad) * maxR}
          stroke={EDITORIAL.oxidizedBrass}
          strokeWidth={2.6}
        />

        {/* Detected Incoming 28m Rogue Wave Front Advancing Toward Ship */}
        <g transform={`translate(${wx}, ${wy}) rotate(45)`}>
          <path
            d="M -76 0 Q 0 -22 76 0"
            fill="none"
            stroke={EDITORIAL.signalCrimson}
            strokeWidth={7}
            strokeLinecap="round"
          />
          <rect x={-48} y={-44} width={96} height={24} fill="rgba(200, 30, 30, 0.88)" rx={3} />
          <text x={0} y={-27} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="middle">
            28M WALL
          </text>
        </g>

        {/* Threat Vector Arrow from Wave to Vessel (clean arrow without colliding with 28M WALL badge) */}
        <ForceVectorOverlay
          x1={wx - 22}
          y1={wy + 22}
          x2={cx + 52}
          y2={cy - 52}
          label=""
          color={EDITORIAL.signalCrimson}
          enterFrame={8}
        />

        {/* Rotating 300m Ship Plan-View Silhouette Turning Bow-First Into the Wall! */}
        <g transform={`translate(${cx}, ${cy}) rotate(${shipHeadingDeg})`}>
          <path
            d="M -66 -18 L 42 -18 L 74 0 L 42 18 L -66 18 Z"
            fill={aligned ? EDITORIAL.blueprintNavy : "#2A1820"}
            stroke={aligned ? EDITORIAL.oxidizedBrass : EDITORIAL.boneWhite}
            strokeWidth={3}
          />
          <line x1={74} y1={0} x2={125} y2={0} stroke={aligned ? EDITORIAL.oxidizedBrass : EDITORIAL.boneWhite} strokeWidth={2} strokeDasharray="6 4" />
        </g>

        <text x={cx} y={cy + maxR + 42} fill={aligned ? EDITORIAL.oxidizedBrass : EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} textAnchor="middle">
          {aligned ? "HELM LOCKED // ARMORED FLARED BOW HEAD-ON INTO CREST" : "ALERT // AVOID BROADSIDE ROLL — TURNING BOW INTO WAVE"}
        </text>
      </svg>

      {/* Right Bridge Early-Warning HUD */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 80,
          left: vertical ? 68 : undefined,
          top: vertical ? 372 : 165,
          width: vertical ? undefined : 540,
          backgroundColor: "rgba(9, 13, 20, 0.90)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderLeft: `4px solid ${aligned ? EDITORIAL.oxidizedBrass : EDITORIAL.signalCrimson}`,
          padding: vertical ? "16px 20px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.8, color: aligned ? EDITORIAL.oxidizedBrass : EDITORIAL.crimsonText, marginBottom: 10 }}>
          X-BAND MARINE WAVE RADAR // BRIDGE WARNING
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "10px 18px" : "18px 24px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>IMPACT ETA</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 48 : 62, fontWeight: 700, color: EDITORIAL.crimsonText, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {etaSec} <span style={{ fontSize: 22, color: EDITORIAL.boneWhite }}>SEC</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>CREST RANGE</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 48 : 62, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {waveDistKm.toFixed(1)} <span style={{ fontSize: 22, color: EDITORIAL.oxidizedBrass }}>KM</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>BOW ASPECT</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 42 : 52, fontWeight: 700, color: aligned ? EDITORIAL.oxidizedBrass : EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              {aligned ? "HEAD-ON" : "TURNING"}
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>SOLVER ENGINE</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 42 : 52, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              REAL-TIME
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "WARN 01", title: "SEA CLUTTER SCAN", detail: "Mast X-band radar maps wave crests 3–5 km ahead of bow" },
            { code: "WARN 02", title: "NONLINEAR SOLVER", detail: "Bridge computer predicts Benjamin-Feir group convergence" },
            { code: "WARN 03", title: "120-SEC ALERT", detail: "Two full minutes of advance warning before wall arrives" },
            { code: "WARN 04", title: "BOW HEAD-ON", detail: "Captain swings flared bow into wave to prevent capsize" },
          ]}
        />
      )}
    </RadarSimBackdrop>
  );
};
