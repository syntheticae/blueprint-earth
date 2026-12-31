import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { FlowStream, StepMechanismStage } from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type CrossoverSimMode = "156m-crossover-cavern" | "dual-grid-sump-120yr";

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
 * Blueprint Earth EP09 Signature v7.3 Simulator #5:
 *   Mode A ("156m-crossover-cavern"): Plan-view cathedral undersea crossover cavern (156m x 21m x 18m)
 *     showing twin 100-ton sliding steel fireproof doors rolling apart so high-speed trains switch bores
 *     mid-Channel during nightly track maintenance without halting 400 daily crossings.
 *   Mode B ("dual-grid-sump-120yr"): Dual-fed 25kV AC catenary resilience (UK National Grid <-> French RTE)
 *     + deep mid-Channel saline seepage drainage sumps integrating grounded photoreal cutouts!
 */
export const CrossoverCavernsSim: React.FC<{
  mode: CrossoverSimMode;
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  if (mode === "dual-grid-sump-120yr") {
    return <DualGridSumpSim vertical={vertical} />;
  }
  return <CrossoverCavernPlanSim vertical={vertical} />;
};

const CrossoverCavernPlanSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  // Twin 100-ton sliding steel fireproof doors roll smoothly apart at center, then train crosses tracks!
  const doorSlide = interpolate(p, [0.10, 0.34], [0, 148], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const trainProg = interpolate(p, [0.22, 0.88], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });

  const stageW = vertical ? 836 : 1140;
  const stageH = 540;
  const leftX = vertical ? 68 : 78;
  const topY = vertical ? 575 : 210;

  const northY = 176;
  const southY = 368;
  const midY = (northY + southY) / 2;
  const cavX = stageW * 0.20;
  const cavW = stageW * 0.60;

  // Train position smoothly following North bore -> Diagonal Scissors Crossover -> South bore
  const trainX = interpolate(trainProg, [0, 1], [54, stageW - 180], CLAMP);
  const crossFactor = interpolate(trainProg, [0.30, 0.68], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const trainY = northY + crossFactor * (southY - northY);
  const trainTilt = trainProg > 0.30 && trainProg < 0.68 ? 14 : 0;

  return (
    <ScadaBackdrop>
      <svg
        width={stageW}
        height={stageH}
        viewBox={`0 0 ${stageW} ${stageH}`}
        style={{
          position: "absolute",
          left: leftX,
          top: topY,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.24)",
        }}
      >
        <text x={24} y={34} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} letterSpacing={2}>
          UNDERSEA CROSSOVER CAVERN // 156M LONG × 21M WIDE × 18M HIGH UNDER THE SEABED
        </text>

        {/* Cathedral Excavated Crossover Vault Outline */}
        <rect
          x={cavX}
          y={104}
          width={cavW}
          height={352}
          rx={24}
          fill="rgba(14, 42, 77, 0.42)"
          stroke={EDITORIAL.oxidizedBrass}
          strokeWidth={3}
        />
        <text x={cavX + cavW / 2} y={134} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="middle">
          156M SUBSEA CROSSOVER CHAMBER · TWO BUILT UNDER ENGLISH CHANNEL
        </text>

        {/* North & South Rail Bores Entering/Exiting Cavern */}
        <line x1={24} y1={northY} x2={stageW - 24} y2={northY} stroke="rgba(244, 241, 234, 0.36)" strokeWidth={18} />
        <line x1={24} y1={southY} x2={stageW - 24} y2={southY} stroke="rgba(244, 241, 234, 0.36)" strokeWidth={18} />

        {/* Closed Maintenance Segment Marker cleanly ABOVE thick grey north rail bar */}
        <rect x={cavX + cavW + 14} y={northY - 22} width={stageW - (cavX + cavW) - 40} height={44} fill="rgba(200, 30, 30, 0.24)" stroke={EDITORIAL.signalCrimson} strokeWidth={2} strokeDasharray="6 6" />
        <rect x={cavX + cavW + 22} y={northY - 58} width={144} height={26} rx={4} fill="rgba(9, 13, 20, 0.94)" stroke={EDITORIAL.signalCrimson} strokeWidth={1.5} />
        <text x={cavX + cavW + 94} y={northY - 41} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={11} fontWeight={700} textAnchor="middle">
          NIGHT MAINT
        </text>

        {/* Scissors Crossover Track Switches Inside Cavern */}
        <path
          d={`M ${cavX + 60} ${northY} L ${cavX + cavW - 60} ${southY} M ${cavX + 60} ${southY} L ${cavX + cavW - 60} ${northY}`}
          fill="none"
          stroke={EDITORIAL.boneWhite}
          strokeWidth={5}
          strokeDasharray="10 6"
          strokeOpacity={0.65}
        />
        <FlowStream
          d={`M 36 ${northY} L ${cavX + 60} ${northY} L ${cavX + cavW - 60} ${southY} L ${stageW - 36} ${southY}`}
          color={EDITORIAL.oxidizedBrass}
          width={5}
          speedPxPerFrame={4.8}
        />

        {/* Twin 100-Ton Sliding Steel Fireproof Centerline Doors Parting Open */}
        <rect
          x={cavX + 44 - doorSlide * 0.15}
          y={midY - 9}
          width={Math.max(46, cavW * 0.44 - doorSlide)}
          height={18}
          fill={EDITORIAL.blueprintNavy}
          stroke={EDITORIAL.oxidizedBrass}
          strokeWidth={2.5}
        />
        <rect
          x={cavX + cavW * 0.52 + doorSlide}
          y={midY - 9}
          width={Math.max(46, cavW * 0.44 - doorSlide)}
          height={18}
          fill={EDITORIAL.blueprintNavy}
          stroke={EDITORIAL.oxidizedBrass}
          strokeWidth={2.5}
        />
        <rect
          x={cavX + cavW / 2 - 224}
          y={406}
          width={448}
          height={28}
          rx={4}
          fill="rgba(9, 13, 20, 0.94)"
          stroke="rgba(96, 165, 250, 0.55)"
          strokeWidth={1.4}
        />
        <text x={cavX + cavW / 2} y={424} fill="#93C5FD" fontFamily={FONTS.mono} fontSize={11} fontWeight={700} textAnchor="middle">
          100-TON SLIDING STEEL FIREPROOF DOORS ({doorSlide > 60 ? "OPEN FOR SWITCH" : "SEALED"})
        </text>

        {/* High-Speed Train Switching Bores Smoothly Mid-Channel */}
        <g transform={`translate(${trainX.toFixed(1)}, ${trainY.toFixed(1)}) rotate(${trainTilt})`}>
          <path d="M 0 -13 L 122 -13 L 144 0 L 122 13 L 0 13 Z" fill={EDITORIAL.boneWhite} stroke={EDITORIAL.blueprintNavy} strokeWidth={2.5} />
          <rect x={16} y={-5} width={88} height={10} fill={EDITORIAL.blueprintNavy} />
        </g>

        <text x={24} y={stageH - 22} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
          CONTINUOUS 24/7 RAIL LINK: SECTIONS CLOSE EVERY NIGHT WITHOUT EVER SHUTTING BRITAIN–FRANCE TRAFFIC
        </text>
      </svg>

      {/* Right / Top SCADA Telemetry Card */}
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
          CROSSOVER CAVERN // ZERO DOWNTIME
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "8px 14px" : "18px 22px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>CAVERN LENGTH</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95 }}>
              156 <span style={{ fontSize: 20 }}>M</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>FIREPROOF DOORS</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              100 <span style={{ fontSize: 20, color: EDITORIAL.mutedStone }}>TONS</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>DAILY TRAFFIC</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 54, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              400 <span style={{ fontSize: 18, color: "#60A5FA" }}>TRAINS</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>DESIGN LIFESPAN</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 54, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95 }}>
              120 <span style={{ fontSize: 18 }}>YRS</span>
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "OPS 01", title: "NIGHTLY MAINTENANCE", detail: "Crews inspect rail & catenary every night inside live bores" },
            { code: "OPS 02", title: "156M SUBSEA VAULTS", detail: "Two cathedral caverns carve open switches under the ocean" },
            { code: "OPS 03", title: "100-TON SLIDING DOORS", detail: "Centerline steel fire walls part smoothly for lane switches" },
            { code: "OPS 04", title: "NONSTOP CROSSING", detail: "400 trains/day route around closed track with zero halt" },
          ]}
        />
      )}
    </ScadaBackdrop>
  );
};

/** Mode B: Dual-Fed 25 kV AC UK/FR Catenary Grid + Deep Subsea Saline Seepage Drainage Sumps (Integrating Photoreal Cutouts!) */
const DualGridSumpSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const ukGridFailover = p > 0.45 && p < 0.72;
  const stageW = vertical ? 836 : 1140;
  const leftX = vertical ? 68 : 78;
  const topY = vertical ? 575 : 210;

  return (
    <ScadaBackdrop>
      {/* Dual-Bay Schematic + Grounded Photoreal Specimen Insets */}
      <svg
        width={stageW}
        height={540}
        viewBox={`0 0 ${stageW} 540`}
        style={{
          position: "absolute",
          left: leftX,
          top: topY,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.24)",
        }}
      >
        {/* TOP HALF: DUAL-FED 25 KV AC CATENARY RESILIENCE */}
        <rect x={22} y={22} width={stageW - 44} height={240} fill="rgba(14, 42, 77, 0.28)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
        <text x={42} y={52} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} letterSpacing={2}>
          DUAL-FED 25 KV AC CATENARY // SINGLE-SHORE FULL CROSSING FAILOVER
        </text>
        {/* UK Grid Bus -> Neutral Tie Switch <- French RTE Grid Bus (Widened to 228px so text never touches borders) */}
        <rect x={34} y={92} width={228} height={80} fill="rgba(9, 13, 20, 0.92)" stroke={ukGridFailover ? EDITORIAL.signalCrimson : EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
        <text x={148} y={128} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={22} fontWeight={700} textAnchor="middle">
          UK NATIONAL GRID
        </text>
        <text x={148} y={154} fill={ukGridFailover ? EDITORIAL.crimsonText : EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={11} fontWeight={700} textAnchor="middle">
          {ukGridFailover ? "OFFLINE TEST" : "25 KV · ACTIVE"}
        </text>

        <rect x={stageW - 262} y={92} width={228} height={80} fill="rgba(9, 13, 20, 0.92)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
        <text x={stageW - 148} y={128} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={22} fontWeight={700} textAnchor="middle">
          FRENCH RTE GRID
        </text>
        <text x={stageW - 148} y={154} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={11} fontWeight={700} textAnchor="middle">
          {ukGridFailover ? "100% SOLO LOAD" : "25 KV · ACTIVE"}
        </text>

        {/* Animated 25kV Power Feed Lines cleanly connected outside both 228px grid boxes */}
        {!ukGridFailover && (
          <FlowStream d={`M 262 132 L ${stageW * 0.48} 132`} color={EDITORIAL.oxidizedBrass} width={6} speedPxPerFrame={5.2} />
        )}
        <FlowStream
          d={`M ${stageW - 262} 132 L ${ukGridFailover ? 276 : stageW * 0.52} 132`}
          color={ukGridFailover ? "#60A5FA" : EDITORIAL.oxidizedBrass}
          width={6}
          speedPxPerFrame={5.8}
        />
        <text x={stageW / 2} y={232} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="middle">
          {ukGridFailover ? "FAILOVER ACTIVE: FRENCH SHORE POWERS ENTIRE 50.45 KM TUNNEL ALONE" : "BOTH NATIONAL GRIDS FEED 25 KV AC OVERHEAD CATENARY SIMULTANEOUSLY"}
        </text>

        {/* BOTTOM HALF: DEEP MID-CHANNEL SALINE SEEPAGE GRAVITY DRAINAGE SUMPS */}
        <rect x={22} y={282} width={stageW - 44} height={236} fill="rgba(12, 39, 68, 0.32)" stroke="#60A5FA" strokeWidth={2} />
        <text x={42} y={312} fill="#93C5FD" fontFamily={FONTS.mono} fontSize={13} fontWeight={700} letterSpacing={2}>
          DEEP SUBTERRANEAN DRAINAGE SUMPS // CONTINUOUS SALINE SEEPAGE DEWATERING
        </text>
        {/* Gravity drainage trench sloping into lowest mid-Channel dip + high-head riser pipes to surface */}
        <FlowStream d={`M 54 374 L ${stageW * 0.45} 458`} color="#60A5FA" width={5} speedPxPerFrame={3.6} />
        <FlowStream d={`M ${stageW - 54} 374 L ${stageW * 0.55} 458`} color="#60A5FA" width={5} speedPxPerFrame={3.6} />
        <rect x={stageW * 0.43} y={440} width={stageW * 0.14} height={58} fill="rgba(14, 42, 77, 0.94)" stroke="#60A5FA" strokeWidth={2.5} />
        <text x={stageW * 0.5} y={474} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={11} fontWeight={700} textAnchor="middle">
          LOW-POINT SUMP
        </text>
        <FlowStream
          d={`M ${stageW * 0.5} 440 L ${stageW * 0.5} 348 L ${stageW - 74} 348`}
          color={EDITORIAL.oxidizedBrass}
          width={5.5}
          speedPxPerFrame={5.0}
        />
        <text x={stageW * 0.69} y={338} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={11} fontWeight={700}>
          PRESSURIZED DISCHARGE → COASTAL SURFACE
        </text>
      </svg>

      {/* Right Hardware Specimen Bay (16:9 Only): Grounded Photoreal Cutouts of 25kV Pantograph + Deep Sump Pump! */}
      {!vertical && (
        <div
          style={{
            position: "absolute",
            right: 74,
            top: 210,
            width: 550,
            height: 540,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {/* Specimen 1: 25 kV High-Speed Catenary Pantograph Cutout */}
          <div
            style={{
              flex: 1,
              backgroundColor: "rgba(9, 13, 20, 0.92)",
              border: "1px solid rgba(244, 241, 234, 0.18)",
              borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`,
              padding: "18px 22px",
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            <Img
              src={staticFile("media/ep09/catenary_pantograph_cutout.png")}
              style={{
                width: 196,
                height: "auto",
                filter: "drop-shadow(0 12px 20px rgba(0,0,0,0.75))",
              }}
            />
            <div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 12, fontWeight: 700, letterSpacing: 2, color: EDITORIAL.oxidizedBrass }}>
                25 KV AC CATENARY
              </div>
              <div style={{ fontFamily: FONTS.condensed, fontSize: 38, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.96, marginTop: 4 }}>
                DUAL-SHORE POWER
              </div>
              <div style={{ fontFamily: FONTS.body, fontSize: 15, color: EDITORIAL.mutedStone, marginTop: 8, lineHeight: 1.38 }}>
                Either Britain or France alone can energize the entire 50.45 km crossing if one national grid drops out.
              </div>
            </div>
          </div>

          {/* Specimen 2: Deep Subsea Saline Seepage Drainage Pump Cutout */}
          <div
            style={{
              flex: 1,
              backgroundColor: "rgba(9, 13, 20, 0.92)",
              border: "1px solid rgba(244, 241, 234, 0.18)",
              borderLeft: `4px solid #60A5FA`,
              padding: "18px 22px",
              display: "flex",
              alignItems: "center",
              gap: 22,
            }}
          >
            <Img
              src={staticFile("media/ep09/drainage_pump_cutout.png")}
              style={{
                width: 112,
                height: "auto",
                marginLeft: 28,
                marginRight: 28,
                filter: "drop-shadow(0 12px 20px rgba(0,0,0,0.75))",
              }}
            />
            <div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 12, fontWeight: 700, letterSpacing: 2, color: "#60A5FA" }}>
                DEEP SUBSEA SUMPS
              </div>
              <div style={{ fontFamily: FONTS.condensed, fontSize: 38, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.96, marginTop: 4 }}>
                120-YEAR DRY RAILS
              </div>
              <div style={{ fontFamily: FONTS.body, fontSize: 15, color: EDITORIAL.mutedStone, marginTop: 8, lineHeight: 1.38 }}>
                Submerged pumping stations at the deepest mid-Channel dips lift saline seepage back to shore nonstop.
              </div>
            </div>
          </div>
        </div>
      )}

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "LIFE 01", title: "25KV DUAL-GRID", detail: "UK & French national grids cross-feed overhead catenary" },
            { code: "LIFE 02", title: "SINGLE-SHORE FAILOVER", detail: "One coastal substation sustains full traffic during outages" },
            { code: "LIFE 03", title: "LOW-POINT SUMPS", detail: "Gravity drains saline seepage into deep undersea pumps" },
            { code: "LIFE 04", title: "500M+ PASSENGERS", detail: "120-year design life engineered for nonstop subsea rail" },
          ]}
        />
      )}
    </ScadaBackdrop>
  );
};
