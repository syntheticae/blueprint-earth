import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { FlowStream, ForceVectorOverlay, StepMechanismStage } from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type TbmSimMode = "open-vs-epb-tbm" | "laser-rendezvous-358mm";

const ScadaBackdrop: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: EDITORIAL.obsidian,
      backgroundImage: [
        "radial-gradient(ellipse at 50% 46%, rgba(14, 42, 77, 0.56) 0%, rgba(9, 13, 20, 0.96) 76%)",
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
 * Blueprint Earth EP09 Signature v7.3 Simulator #2:
 *   Mode A ("open-vs-epb-tbm"): Split physics comparison of the 6 UK Open-Face TBMs (428 m/wk dry Chalk Marl)
 *     vs 5 French 11-Bar Closed-Face Earth Pressure Balance TBMs (sealed bulkhead + screw conveyor) + live
 *     6-segment precast concrete keystone ring locking every 1.5m.
 *   Mode B ("laser-rendezvous-358mm"): Blind 38 km laser-theodolite & gyroscopic guidance converging to the
 *     Dec 1, 1990 50mm probe-rod breakthrough (358mm H / 58mm V) + UK sideways chalk tomb burial inset.
 */
export const TbmBreakthroughSim: React.FC<{
  mode: TbmSimMode;
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  if (mode === "laser-rendezvous-358mm") {
    return <LaserRendezvousSim vertical={vertical} />;
  }
  return <OpenVsEpbTbmSim vertical={vertical} />;
};

const OpenVsEpbTbmSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const spin = (frame * 8) % 360;
  const keystoneDrop = interpolate((frame % 90) / 90, [0, 0.55, 0.8, 1], [-34, 0, 0, -34], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const advanceM = Math.round(interpolate(p, [0.04, 0.40], [60, 428], { ...CLAMP, easing: Easing.out(Easing.cubic) }));

  const vw = vertical ? 1080 : 1920;
  const vh = vertical ? 1920 : 1080;
  const x0 = vertical ? 68 : 78;
  const wBox = vertical ? 836 : 1140;
  const topY = vertical ? 575 : 210;
  const botY = vertical ? 920 : 495;
  const hBox = vertical ? 310 : 258;

  return (
    <ScadaBackdrop>
      <svg width="100%" height="100%" viewBox={`0 0 ${vw} ${vh}`} style={{ position: "absolute", inset: 0 }}>
        {/* TOP BAY: 6 BRITISH OPEN-FACE TBMs (DRY CHALK MARL — UP TO 428 M/WEEK) */}
        <rect x={x0} y={topY} width={wBox} height={hBox} fill="rgba(14, 42, 77, 0.30)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
        <text x={x0 + 22} y={topY + 32} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} letterSpacing={2}>
          6 BRITISH OPEN-FACE TBMS // DRY CHALK MARL · UP TO 428 M / WEEK
        </text>

        {/* TBM Cylindrical Shield + Open Cutterhead + Hydraulic Thrust Jacks */}
        <rect x={x0 + 185} y={topY + 76} width={vertical ? 385 : wBox * 0.44} height={116} fill="rgba(26, 38, 58, 0.92)" stroke={EDITORIAL.boneWhite} strokeWidth={2.2} />
        {/* Open-face spinning cutterhead on left edge of British shield */}
        <g transform={`translate(${x0 + 175}, ${topY + 134})`}>
          <rect x={-18} y={-62} width={28} height={124} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
          {[-42, -14, 14, 42].map((dy, i) => (
            <circle key={i} cx={-12} cy={dy + Math.sin(frame * 0.25 + i) * 3} r={7} fill={EDITORIAL.boneWhite} />
          ))}
        </g>
        {/* Fast open muck conveyor belt */}
        <FlowStream
          d={`M ${x0 + 190} ${topY + 134} L ${vertical ? x0 + 605 : x0 + 185 + wBox * 0.44 + 145} ${topY + 134}`}
          color={EDITORIAL.oxidizedBrass}
          width={6}
          speedPxPerFrame={5.4}
        />
        <text x={x0 + 202} y={topY + 104} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={vertical ? 11 : 12} fontWeight={700}>
          {vertical ? "OPEN FACE · HYDRAULIC RAMS ON RINGS" : "OPEN FACE · HYDRAULIC RAMS PUSHING OFF PRECAST RINGS"}
        </text>
        <text x={x0 + 202} y={topY + 176} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={11} fontWeight={700}>
          {vertical ? "DRY UK CHALK MARL · NO BULKHEAD NEEDED" : "NO WATER PRESSURE BULKHEAD NEEDED ON DRY UK CHALK MARL"}
        </text>

        {/* Precast 6-Segment Keystone Ring Lockup on right of top bay */}
        {(() => {
          const rx = x0 + wBox - (vertical ? 102 : 138);
          const ry = topY + 138;
          const r = vertical ? 54 : 64;
          return (
            <g>
              <circle cx={rx} cy={ry} r={r} fill="none" stroke="rgba(244, 241, 234, 0.25)" strokeWidth={18} />
              <circle cx={rx} cy={ry} r={r} fill="none" stroke={EDITORIAL.boneWhite} strokeWidth={16} strokeDasharray="54 8" />
              {/* Tapered Top Keystone Wedge dropping smoothly into ring */}
              <polygon
                points={`${rx - 14},${ry - r - 12 + keystoneDrop} ${rx + 14},${ry - r - 12 + keystoneDrop} ${rx + 10},${ry - r + 10 + keystoneDrop} ${rx - 10},${ry - r + 10 + keystoneDrop}`}
                fill={EDITORIAL.oxidizedBrass}
                stroke={EDITORIAL.obsidian}
                strokeWidth={2}
              />
              <text x={rx} y={ry + 6} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={11} fontWeight={700} textAnchor="middle">
                1.5M RING
              </text>
              <text x={rx} y={ry + r + 26} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={11} fontWeight={700} textAnchor="middle">
                6 SEGMENTS + KEYSTONE
              </text>
            </g>
          );
        })()}

        {/* BOTTOM BAY: 5 FRENCH CLOSED-FACE 11-BAR EPB TBMs (SUBMARINE BULKHEAD) */}
        <rect x={x0} y={botY} width={wBox} height={hBox} fill="rgba(200, 30, 30, 0.08)" stroke="rgba(235, 74, 74, 0.55)" strokeWidth={2} />
        <text x={x0 + 22} y={botY + 32} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} letterSpacing={2}>
          5 FRENCH CLOSED-FACE EPB TBMS // 11-BAR SUBMARINE PRESSURE BULKHEAD
        </text>

        {/* Fractured Water-Bearing Rock Face on Left Pushing 11 Bar Into Cutterhead */}
        <rect x={x0 + 24} y={botY + 58} width={128} height={156} fill="rgba(14, 52, 92, 0.65)" stroke="#60A5FA" strokeWidth={2} />
        <ForceVectorOverlay
          x1={x0 + 40}
          y1={botY + 136}
          x2={x0 + 146}
          y2={botY + 136}
          label="11 BAR"
          color="#60A5FA"
          enterFrame={14}
          labelDy={-18}
        />

        {/* Sealed Pressure Chamber + Steel Submarine Bulkhead + Pressurized Screw Conveyor */}
        <rect x={x0 + 160} y={botY + 72} width={78} height={128} fill="rgba(12, 39, 68, 0.90)" stroke="#60A5FA" strokeWidth={2.5} />
        {/* Heavy sealed vertical steel bulkhead wall */}
        <rect x={x0 + 238} y={botY + 68} width={16} height={136} fill={EDITORIAL.oxidizedBrass} />
        {/* Atmospheric Crew Side Shield */}
        <rect x={x0 + 254} y={botY + 76} width={vertical ? 345 : wBox * 0.44} height={116} fill="rgba(26, 38, 58, 0.92)" stroke={EDITORIAL.boneWhite} strokeWidth={2.2} />
        {/* Pressurized Archimedes Screw Conveyor stepping muck safely down from 11 bar -> 1 bar */}
        <FlowStream
          d={`M ${x0 + 196} ${botY + 170} L ${vertical ? x0 + 390 : x0 + 445} ${botY + 124} L ${vertical ? x0 + 610 : x0 + 254 + wBox * 0.44 + 75} ${botY + 124}`}
          color="#60A5FA"
          width={6}
          speedPxPerFrame={4.2}
          dashArray="14 10"
        />
        <text x={x0 + 268} y={botY + 102} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={vertical ? 11 : 12} fontWeight={700}>
          {vertical ? "SEALED BULKHEAD + SCREW (11 → 1 BAR)" : "SEALED PRESSURE BULKHEAD + SCREW LOCK (11 BAR → 1 BAR)"}
        </text>
        <text x={x0 + 268} y={botY + 176} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={11} fontWeight={700}>
          {vertical ? "HOLDS BACK 11-BAR SANGATTE FAULTS" : "SEALS OUT FLOODED SANGATTE FAULTS LIKE A DEEP-SEA SUBMARINE"}
        </text>

        {/* Live 8.78m Spinning Cutterhead Indicator */}
        <g transform={`translate(${x0 + wBox - (vertical ? 102 : 138)}, ${botY + 138})`}>
          <circle r={vertical ? 46 : 54} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.oxidizedBrass} strokeWidth={3} />
          <g transform={`rotate(${spin})`}>
            {[0, 45, 90, 135].map((a) => (
              <line
                key={a}
                x1={-Math.cos((a * Math.PI) / 180) * 40}
                y1={-Math.sin((a * Math.PI) / 180) * 40}
                x2={Math.cos((a * Math.PI) / 180) * 40}
                y2={Math.sin((a * Math.PI) / 180) * 40}
                stroke={EDITORIAL.boneWhite}
                strokeWidth={3}
              />
            ))}
          </g>
          <text x={0} y={vertical ? 68 : 76} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={11} fontWeight={700} textAnchor="middle">
            8.78M CUTTERHEAD
          </text>
        </g>
      </svg>

      {/* Right / Top Telemetry Card */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 74,
          left: vertical ? 68 : undefined,
          top: vertical ? 356 : 210,
          width: vertical ? undefined : 550,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderTop: `3px solid ${EDITORIAL.oxidizedBrass}`,
          padding: vertical ? "12px 18px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.4, color: EDITORIAL.oxidizedBrass, marginBottom: vertical ? 6 : 14 }}>
          11-TBM EXCAVATION FLEET // 1987–1990
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "8px 14px" : "18px 22px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>UNIT MASS</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              1,100 <span style={{ fontSize: 20, color: EDITORIAL.oxidizedBrass }}>TONS</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>PEAK UK SPEED</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {advanceM} <span style={{ fontSize: 18 }}>M/WK</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>CUTTER DIAMETER</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 54, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              8.78 <span style={{ fontSize: 18, color: EDITORIAL.mutedStone }}>M</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>RING INTERVAL</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 54, fontWeight: 700, color: "#60A5FA", lineHeight: 0.95 }}>
              1.5 <span style={{ fontSize: 18 }}>M</span>
            </div>
          </div>
        </div>
        {!vertical && (
          <div style={{ marginTop: 22, paddingTop: 18, borderTop: "1px solid rgba(244, 241, 234, 0.14)", fontFamily: FONTS.body, fontSize: 16, lineHeight: 1.42, color: EDITORIAL.paperWarm }}>
            Hydraulic thrust rams push off each newly bolted 6-segment precast keystone ring every 1.5 meters while liquid grout seals every outer millimeter against seawater.
          </div>
        )}
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "TBM 01", title: "6 UK OPEN-FACE", detail: "Dry Chalk Marl lets British machines race at 428m/week" },
            { code: "TBM 02", title: "5 FRENCH 11-BAR EPB", detail: "Sealed submarine bulkheads hold back fractured sea faults" },
            { code: "TBM 03", title: "6-SEGMENT KEYSTONE", detail: "Precast concrete rings bolt behind shield every 1.5 meters" },
            { code: "TBM 04", title: "ANNULUS GROUTING", detail: "Pressurized grout locks concrete flush to surrounding rock" },
          ]}
        />
      )}
    </ScadaBackdrop>
  );
};

/** Mode B: Blind 38 km Laser-Theodolite & Gyroscopic Guidance -> Dec 1, 1990 358mm H / 58mm V Breakthrough */
const LaserRendezvousSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const converge = interpolate(p, [0.06, 0.62], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const probeBreak = interpolate(p, [0.62, 0.84], [0, 1], CLAMP);
  const errorMmH = Math.round(interpolate(converge, [0, 1], [14200, 358], CLAMP));
  const errorMmV = Math.round(interpolate(converge, [0, 1], [3800, 58], CLAMP));

  const vw = vertical ? 1080 : 1920;
  const vh = vertical ? 1920 : 1080;
  const px = vertical ? 68 : 78;
  const py = vertical ? 575 : 210;
  const pw = vertical ? 836 : 1140;
  const ph = vertical ? 620 : 540;

  const midX = px + pw * 0.5;
  const midY = py + ph * 0.44;
  const ukHeadX = interpolate(converge, [0, 1], [px + 85, midX - 24], CLAMP);
  const frHeadX = interpolate(converge, [0, 1], [px + pw - 85, midX + 24], CLAMP);

  return (
    <ScadaBackdrop>
      <svg width="100%" height="100%" viewBox={`0 0 ${vw} ${vh}`} style={{ position: "absolute", inset: 0 }}>
        <rect x={px} y={py} width={pw} height={ph} fill="rgba(9, 13, 20, 0.92)" stroke="rgba(244, 241, 234, 0.24)" strokeWidth={2} />
        <text x={px + 22} y={py + 34} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} letterSpacing={2.2}>
          ZERO-GPS BLIND GUIDANCE // WALL LASER THEODOLITES + GYRO COMPASSES
        </text>

        {/* UK Tunnel Bore + Red Laser Sightline Advancing From Left */}
        <rect x={px + 24} y={midY - 22} width={Math.max(10, ukHeadX - (px + 24))} height={44} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.boneWhite} strokeWidth={2} />
        <line x1={px + 34} y1={midY} x2={midX} y2={midY - 3} stroke={EDITORIAL.signalCrimson} strokeWidth={2.5} strokeDasharray="10 6" />
        <text x={px + 34} y={midY - 36} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
          UK HEADING (22.3 KM)
        </text>

        {/* French Tunnel Bore + Laser Sightline Advancing From Right */}
        <rect x={frHeadX} y={midY - 19} width={Math.max(10, px + pw - 24 - frHeadX)} height={44} fill="rgba(20, 58, 94, 0.90)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
        <line x1={px + pw - 34} y1={midY + 3} x2={midX} y2={midY + 3} stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} strokeDasharray="10 6" />
        <text x={px + pw - 34} y={midY - 36} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="end">
          FRENCH HEADING (15.6 KM)
        </text>

        {/* 50mm Breakthrough Probe Rod Piercing Final Chalk Plug on Dec 1, 1990 */}
        {probeBreak > 0.02 && (
          <line
            x1={midX - 42}
            y1={midY}
            x2={midX - 42 + probeBreak * 84}
            y2={midY}
            stroke={EDITORIAL.boneWhite}
            strokeWidth={5}
            strokeLinecap="round"
          />
        )}

        {/* Magnified Breakthrough Target Bullseye Crosshair at Center */}
        <g transform={`translate(${midX}, ${midY})`}>
          <circle r={vertical ? 82 : 96} fill="rgba(9, 13, 20, 0.78)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} strokeDasharray="8 6" />
          <circle r={vertical ? 42 : 48} fill="none" stroke="rgba(244, 241, 234, 0.35)" strokeWidth={1.5} />
          <line x1={-110} y1={0} x2={110} y2={0} stroke="rgba(244, 241, 234, 0.30)" strokeWidth={1.2} />
          <line x1={0} y1={-110} x2={0} y2={110} stroke="rgba(244, 241, 234, 0.30)" strokeWidth={1.2} />
          {/* Actual 358mm H / 58mm V offset dot */}
          <circle
            cx={interpolate(converge, [0, 1], [-44, 14], CLAMP)}
            cy={interpolate(converge, [0, 1], [-22, -3], CLAMP)}
            r={8}
            fill={probeBreak > 0.4 ? EDITORIAL.oxidizedBrass : EDITORIAL.signalCrimson}
            stroke={EDITORIAL.boneWhite}
            strokeWidth={2}
          />
          <text x={0} y={vertical ? 108 : 122} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="middle">
            DEC 1, 1990 · 50MM PROBE BREAKTHROUGH
          </text>
        </g>

        {/* Bottom Schematic Strip: UK Sideways Chalk Burial Tomb vs French Roll-Out */}
        <rect x={px + 24} y={py + ph - 126} width={pw - 48} height={100} fill="rgba(14, 42, 77, 0.28)" stroke="rgba(244, 241, 234, 0.22)" strokeWidth={1.5} />
        <text x={px + 42} y={py + ph - 96} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} letterSpacing={vertical ? 1.2 : 1.8}>
          {vertical ? "POST-BREAKTHROUGH // BRITISH TBMS BURIED FOREVER" : "POST-BREAKTHROUGH FATE // WHY BRITISH TBMS REMAIN BURIED UNDER THE OCEAN FOREVER"}
        </text>
        {vertical ? (
          <>
            <text x={px + 42} y={py + ph - 68} fill={EDITORIAL.boneWhite} fontFamily={FONTS.body} fontSize={15}>
              UK cutterheads steered sideways into sealed blind chalk tombs forever;
            </text>
            <text x={px + 42} y={py + ph - 46} fill={EDITORIAL.mutedStone} fontFamily={FONTS.body} fontSize={15}>
              French machines rolled straight through into England for disassembly.
            </text>
          </>
        ) : (
          <>
            <text x={px + 42} y={py + ph - 68} fill={EDITORIAL.boneWhite} fontFamily={FONTS.body} fontSize={15}>
              UK cutterheads steered sideways into sealed dead-end chalk tombs and were entombed in concrete forever;
            </text>
            <text x={px + 42} y={py + ph - 46} fill={EDITORIAL.mutedStone} fontFamily={FONTS.body} fontSize={15}>
              French closed-face TBMs rolled straight through into England for surface disassembly.
            </text>
          </>
        )}
      </svg>

      {/* Right / Top Precision Telemetry Card */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 74,
          left: vertical ? 68 : undefined,
          top: vertical ? 356 : 210,
          width: vertical ? undefined : 550,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`,
          padding: vertical ? "12px 18px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.4, color: EDITORIAL.oxidizedBrass, marginBottom: vertical ? 6 : 14 }}>
          BREAKTHROUGH TELEMETRY // 1990
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "8px 14px" : "18px 22px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>HORIZONTAL OFFSET</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {errorMmH} <span style={{ fontSize: 20 }}>MM</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>VERTICAL OFFSET</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {errorMmV} <span style={{ fontSize: 20, color: "#60A5FA" }}>MM</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>BLIND DISTANCE</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 54, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              37.9 <span style={{ fontSize: 18, color: EDITORIAL.mutedStone }}>KM</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>SCALE ANALOGY</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 28 : 38, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 1.04 }}>
              DINNER PLATE @ 20KM
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "GUIDE 01", title: "ZERO GPS UNDER ROCK", detail: "Surface satellite grids transferred down deep coastal shafts" },
            { code: "GUIDE 02", title: "LASER THEODOLITES", detail: "Wall-mounted optical beacons steer curved bores continuously" },
            { code: "GUIDE 03", title: "358MM / 58MM LOCK", detail: "Dec 1, 1990 probe pierces final chalk wall dead on target" },
            { code: "GUIDE 04", title: "CHALK TOMB BURIAL", detail: "1,100-ton UK cutterheads diverted sideways & sealed forever" },
          ]}
        />
      )}
    </ScadaBackdrop>
  );
};
