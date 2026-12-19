import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { FlowStream, StepMechanismStage } from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type ElevatorSimMode = "steel-vs-carbon" | "sky-lobby-vs-direct";

const ShaftBackdrop: React.FC<{ children: React.ReactNode }> = ({ children }) => (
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
 * Blueprint Earth EP07 Signature Physics Simulator #2:
 *   Mode A ("steel-vs-carbon"): Steel vs Carbon-Fiber Elevator Cable Self-Weight Snap Simulator
 *     proving why braided steel wire ropes reach 100% self-weight yield (~18.7 tons) around 500m and SNAP,
 *     while 10x lighter carbon-fiber core KONE UltraRope unlocks single uninterrupted 1,000m shafts at 10 m/s.
 *   Mode B ("sky-lobby-vs-direct"): Multi-Transfer Sky-Lobby Core Footprint vs Single-Shaft Carbon Express Core.
 */
export const ElevatorRopeSnapSim: React.FC<{
  mode: ElevatorSimMode;
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  if (mode === "sky-lobby-vs-direct") {
    return <SkyLobbyEfficiencySim vertical={vertical} />;
  }
  return <SteelVsCarbonSnapSim vertical={vertical} />;
};

const SteelVsCarbonSnapSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  // Target hoist elevation climbs smoothly from 100m -> 500m (steel snaps!) -> 1,000m (carbon cruises!)
  const shaftHeightM = interpolate(p, [0.06, 0.86], [120, 1000], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const steelSnapped = shaftHeightM >= 505;
  const steelEffectiveH = Math.min(505, shaftHeightM);
  const steelWeightTons = interpolate(steelEffectiveH, [120, 505], [2.8, 18.7], CLAMP);
  const steelStressPct = Math.round(interpolate(steelEffectiveH, [120, 505], [26, 100], CLAMP));
  const carbonWeightTons = interpolate(shaftHeightM, [120, 1000], [0.22, 1.9], CLAMP);
  const carbonStressPct = Math.round(interpolate(shaftHeightM, [120, 1000], [6, 38], CLAMP));

  // Shaft geometry
  const topY = vertical ? 626 : 185;
  const botY = vertical ? 1342 : 815;
  const shaftH = botY - topY;
  const y500 = botY - shaftH * 0.5;
  const steelX = vertical ? 215 : 290;
  const carbonX = vertical ? 590 : 660;
  const shaftW = vertical ? 190 : 210;

  // Elevator cab Y coordinates
  const steelCabY = steelSnapped
    ? y500 + 26 + Math.min(180, (shaftHeightM - 505) * 0.45)
    : botY - (steelEffectiveH / 1000) * shaftH;
  const carbonCabY = botY - (shaftHeightM / 1000) * shaftH;
  const snapPulse = steelSnapped ? 0.72 + 0.28 * Math.sin(frame * 0.35) : 0;

  // Curve chart box on right (16:9 only; in vertical we show clean telemetry card above shafts)
  const gx = 980;
  const gy = 485;
  const gw = 840;
  const gh = 330;

  return (
    <ShaftBackdrop>
      <svg
        width="100%"
        height="100%"
        viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Altitude Datum Lines: 0m, 500m STEEL YIELD WALL, 1,000m SUMMIT */}
        {[
          { y: topY, lbl: "1,000M SUMMIT", col: EDITORIAL.oxidizedBrass, isMid: false },
          { y: y500, lbl: "500M STEEL WALL", col: EDITORIAL.crimsonText, isMid: true },
          { y: botY, lbl: "0M LOBBY", col: EDITORIAL.mutedStone, isMid: false },
        ].map((d) => {
          const midGapX = (steelX + carbonX) / 2;
          return (
            <g key={d.lbl}>
              <line
                x1={vertical ? 68 : 110}
                y1={d.y}
                x2={vertical ? 895 : 880}
                y2={d.y}
                stroke={d.col}
                strokeOpacity={d.isMid ? 0.78 : 0.3}
                strokeDasharray={d.isMid ? "10 6" : "6 6"}
                strokeWidth={d.isMid ? 2.4 : 1.4}
              />
              {d.isMid ? (
                <g>
                  <rect
                    x={midGapX - 68}
                    y={d.y - 13}
                    width={136}
                    height={24}
                    rx={3}
                    fill="rgba(9, 13, 20, 0.96)"
                    stroke={EDITORIAL.signalCrimson}
                    strokeWidth={1.4}
                  />
                  <text
                    x={midGapX}
                    y={d.y + 3}
                    fill={EDITORIAL.crimsonText}
                    fontFamily={FONTS.mono}
                    fontSize={11.5}
                    fontWeight={700}
                    textAnchor="middle"
                  >
                    {d.lbl}
                  </text>
                </g>
              ) : (
                <text
                  x={vertical ? 888 : 876}
                  y={d.y - 8}
                  fill={d.col}
                  fontFamily={FONTS.mono}
                  fontSize={12}
                  fontWeight={700}
                  textAnchor="end"
                >
                  {d.lbl}
                </text>
              )}
            </g>
          );
        })}

        {/* LEFT SHAFT: BRAIDED STEEL WIRE ROPE */}
        <rect
          x={steelX - shaftW / 2}
          y={topY}
          width={shaftW}
          height={shaftH}
          fill="rgba(200, 30, 30, 0.08)"
          stroke={steelSnapped ? EDITORIAL.signalCrimson : "rgba(244,241,234,0.28)"}
          strokeWidth={2.2}
        />
        <text x={steelX} y={topY - 24} fill={EDITORIAL.crimsonText} fontFamily={FONTS.condensed} fontSize={28} fontWeight={700} textAnchor="middle">
          STEEL WIRE ROPE
        </text>
        {/* Hoist drum at top of steel shaft */}
        <circle cx={steelX} cy={topY + 18} r={14} fill={EDITORIAL.mutedStone} stroke={EDITORIAL.boneWhite} strokeWidth={2} />

        {/* Steel cable — intact until 500m, then snapped recoil! */}
        {!steelSnapped ? (
          <line
            x1={steelX}
            y1={topY + 32}
            x2={steelX}
            y2={steelCabY - 26}
            stroke={steelStressPct > 78 ? EDITORIAL.signalCrimson : EDITORIAL.boneWhite}
            strokeWidth={4 + (steelWeightTons / 18.7) * 5}
            strokeDasharray="6 3"
          />
        ) : (
          <g>
            {/* Snapped upper recoil stub */}
            <path
              d={`M ${steelX} ${topY + 32} L ${steelX - 6} ${y500 - 46} L ${steelX + 9} ${y500 - 22}`}
              fill="none"
              stroke={EDITORIAL.signalCrimson}
              strokeWidth={7}
            />
            {/* Snapped lower falling fragment */}
            <path
              d={`M ${steelX - 10} ${y500 + 8} L ${steelX + 5} ${steelCabY - 26}`}
              fill="none"
              stroke={EDITORIAL.signalCrimson}
              strokeWidth={6}
              strokeDasharray="5 4"
            />
            {/* Crisp Fracture Spark Starburst */}
            <g transform={`translate(${steelX}, ${y500})`} opacity={snapPulse}>
              <circle cx={0} cy={0} r={22} fill="rgba(200, 30, 30, 0.35)" stroke={EDITORIAL.signalCrimson} strokeWidth={3} />
              <line x1={-28} y1={-16} x2={28} y2={16} stroke={EDITORIAL.boneWhite} strokeWidth={3} />
              <line x1={-24} y1={18} x2={24} y2={-18} stroke={EDITORIAL.crimsonText} strokeWidth={3} />
            </g>
            <rect x={steelX - 84} y={y500 - 54} width={168} height={28} rx={3} fill={EDITORIAL.signalCrimson} />
            <text x={steelX} y={y500 - 35} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="middle">
              YIELD SNAP · 500M
            </text>
          </g>
        )}

        {/* Steel Elevator Cab */}
        <rect
          x={steelX - 32}
          y={Math.min(botY - 56, steelCabY - 26)}
          width={64}
          height={52}
          rx={4}
          fill={steelSnapped ? "rgba(200, 30, 30, 0.32)" : EDITORIAL.blueprintNavy}
          stroke={steelSnapped ? EDITORIAL.signalCrimson : EDITORIAL.boneWhite}
          strokeWidth={2.8}
        />
        <text
          x={steelX}
          y={Math.min(botY - 26, steelCabY + 5)}
          fill={EDITORIAL.boneWhite}
          fontFamily={FONTS.mono}
          fontSize={12}
          fontWeight={700}
          textAnchor="middle"
        >
          {Math.round(steelEffectiveH)}M
        </text>

        {/* RIGHT SHAFT: CARBON-FIBER KONE ULTRAROPE */}
        <rect
          x={carbonX - shaftW / 2}
          y={topY}
          width={shaftW}
          height={shaftH}
          fill="rgba(14, 42, 77, 0.34)"
          stroke={EDITORIAL.oxidizedBrass}
          strokeWidth={2.4}
        />
        <text x={carbonX} y={topY - 24} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.condensed} fontSize={28} fontWeight={700} textAnchor="middle">
          CARBON ULTRAROPE
        </text>
        <circle cx={carbonX} cy={topY + 18} r={14} fill={EDITORIAL.oxidizedBrass} stroke={EDITORIAL.boneWhite} strokeWidth={2} />

        {/* Sleek flat high-friction carbon-fiber hoisting belt gliding straight to 1,000m */}
        <line
          x1={carbonX}
          y1={topY + 32}
          x2={carbonX}
          y2={carbonCabY - 26}
          stroke={EDITORIAL.oxidizedBrass}
          strokeWidth={5.5}
        />
        <FlowStream
          d={`M ${carbonX} ${botY - 12} L ${carbonX} ${Math.max(topY + 42, carbonCabY)}`}
          color={EDITORIAL.boneWhite}
          width={2.5}
          speedPxPerFrame={6.2}
          dashArray="10 14"
          opacity={0.7}
        />

        {/* Carbon Express Super-Elevator Cab */}
        <rect
          x={carbonX - 34}
          y={Math.max(topY + 34, carbonCabY - 26)}
          width={68}
          height={52}
          rx={4}
          fill={EDITORIAL.blueprintNavy}
          stroke={EDITORIAL.oxidizedBrass}
          strokeWidth={3.2}
        />
        <text
          x={carbonX}
          y={Math.max(topY + 65, carbonCabY + 5)}
          fill={EDITORIAL.boneWhite}
          fontFamily={FONTS.mono}
          fontSize={13}
          fontWeight={700}
          textAnchor="middle"
        >
          {Math.round(shaftHeightM)}M
        </text>

        {/* 16:9 Live Cable Self-Weight Mass-vs-Height Physics Graph (Right Panel) */}
        {!vertical && (
          <g>
            <rect x={gx} y={gy} width={gw} height={gh} fill="rgba(9, 13, 20, 0.90)" stroke="rgba(244,241,234,0.18)" strokeWidth={1.6} />
            <text x={gx + 22} y={gy + 28} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} letterSpacing={2}>
              HOIST ROPE DEADWEIGHT VS. SINGLE-SHAFT HEIGHT (TONS)
            </text>
            {/* Axes */}
            <line x1={gx + 68} y1={gy + gh - 44} x2={gx + gw - 36} y2={gy + gh - 44} stroke="rgba(244,241,234,0.35)" strokeWidth={1.6} />
            <line x1={gx + 68} y1={gy + 52} x2={gx + 68} y2={gy + gh - 44} stroke="rgba(244,241,234,0.35)" strokeWidth={1.6} />
            {/* 500M Vertical Redline Cliff */}
            <line x1={gx + 68 + (gw - 104) * 0.5} y1={gy + 52} x2={gx + 68 + (gw - 104) * 0.5} y2={gy + gh - 44} stroke={EDITORIAL.signalCrimson} strokeDasharray="7 5" strokeWidth={2} />
            <text x={gx + 68 + (gw - 104) * 0.5 + 8} y={gy + 72} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
              500M STEEL CLIFF (18.7 T)
            </text>

            {/* Steel exponential curve shooting to cliff at 500m */}
            <path
              d={Array.from({ length: 30 }, (_, i) => {
                const u = (i / 29) * Math.min(0.5, shaftHeightM / 1000);
                const x = gx + 68 + u * (gw - 104);
                const norm = Math.pow(u / 0.5, 2.2);
                const y = gy + gh - 44 - norm * (gh - 115);
                return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
              }).join(" ")}
              fill="none"
              stroke={EDITORIAL.signalCrimson}
              strokeWidth={4}
            />
            {/* Carbon-Fiber shallow linear curve cruising to 1,000m */}
            <path
              d={Array.from({ length: 40 }, (_, i) => {
                const u = (i / 39) * (shaftHeightM / 1000);
                const x = gx + 68 + u * (gw - 104);
                const y = gy + gh - 44 - u * 38;
                return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
              }).join(" ")}
              fill="none"
              stroke={EDITORIAL.oxidizedBrass}
              strokeWidth={4}
            />
            <text x={gx + gw - 42} y={gy + gh - 92} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="end">
              CARBON ULTRAROPE: 1.9 T AT 1,000M (-90%)
            </text>
            <text x={gx + 68} y={gy + gh - 20} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={12}>0M</text>
            <text x={gx + 68 + (gw - 104) * 0.5} y={gy + gh - 20} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={12} textAnchor="middle">500M</text>
            <text x={gx + gw - 36} y={gy + gh - 20} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12} textAnchor="end">1,000M</text>
          </g>
        )}
      </svg>

      {/* Live Rope Tension Telemetry HUD */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 100,
          left: vertical ? 68 : undefined,
          top: vertical ? 356 : 185,
          width: vertical ? undefined : 840,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderTop: `3px solid ${steelSnapped ? EDITORIAL.signalCrimson : EDITORIAL.oxidizedBrass}`,
          padding: vertical ? "12px 18px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.8, color: steelSnapped ? EDITORIAL.crimsonText : EDITORIAL.oxidizedBrass, marginBottom: vertical ? 6 : 10 }}>
          ELEVATOR ROPE SELF-WEIGHT SOLVER // 10 M/S EXPRESS SHAFT
        </div>
        <div style={{ display: "grid", gridTemplateColumns: vertical ? "1fr 1fr" : "1fr 1fr 1fr 1fr", gap: vertical ? "6px 14px" : "14px 20px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>STEEL ROPE MASS</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 56, fontWeight: 700, color: EDITORIAL.crimsonText, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {steelWeightTons.toFixed(1)} <span style={{ fontSize: 18 }}>T</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>STEEL MARGIN</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 56, fontWeight: 700, color: steelSnapped ? EDITORIAL.crimsonText : EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {steelStressPct}<span style={{ fontSize: 20 }}>%</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>CARBON BELT MASS</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 56, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {carbonWeightTons.toFixed(1)} <span style={{ fontSize: 18 }}>T</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>CARBON LOAD</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 56, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {carbonStressPct}<span style={{ fontSize: 20, color: EDITORIAL.oxidizedBrass }}>%</span>
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.signalCrimson}
          steps={[
            { code: "HOIST 01", title: "STEEL SELF-WEIGHT", detail: "Braided wire rope gains ~37 kg per meter of shaft" },
            { code: "HOIST 02", title: "500M YIELD WALL", detail: "18.7 tons of dead steel eats full tensile safety margin" },
            { code: "HOIST 03", title: "CARBON CORE BELT", detail: "4 woven carbon bands weigh 90% less than steel rope" },
            { code: "HOIST 04", title: "1KM DIRECT SHAFT", detail: "Single express ride at 10 m/s with -60% moving energy" },
          ]}
        />
      )}
    </ShaftBackdrop>
  );
};

/** Mode B: Sky-Lobby Transfer Core Footprint vs Direct Carbon-Fiber Express Shafts */
const SkyLobbyEfficiencySim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);
  const reveal = interpolate(p, [0.1, 0.72], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  const leftX = vertical ? 80 : 120;
  const rightX = vertical ? 500 : 1000;
  const boxW = vertical ? 380 : 780;
  const topY = vertical ? 580 : 210;
  const boxH = vertical ? 720 : 610;

  return (
    <ShaftBackdrop>
      <svg
        width="100%"
        height="100%"
        viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
        style={{ position: "absolute", inset: 0 }}
      >
        {/* LEFT CARD: LEGACY 500M STEEL MULTI-TRANSFER SKY LOBBIES (41% CORE EATEN) */}
        <rect x={leftX} y={topY} width={boxW} height={boxH} fill="rgba(200, 30, 30, 0.08)" stroke="rgba(235, 74, 74, 0.45)" strokeWidth={2} />
        <text x={leftX + 24} y={topY + 38} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2}>
          LEGACY STEEL ROPE · FORCED SKY LOBBIES
        </text>
        {/* Floorplan cross-section showing massive core devouring 41% */}
        <rect
          x={leftX + boxW * 0.16}
          y={topY + 88}
          width={boxW * 0.68}
          height={boxH * 0.56}
          fill="rgba(14, 42, 77, 0.4)"
          stroke={EDITORIAL.boneWhite}
          strokeWidth={2}
        />
        <rect
          x={leftX + boxW * 0.28}
          y={topY + 88 + boxH * 0.10}
          width={boxW * 0.44 * Math.max(0.25, reveal)}
          height={boxH * 0.36}
          fill="rgba(200, 30, 30, 0.48)"
          stroke={EDITORIAL.signalCrimson}
          strokeWidth={3}
        />
        <text x={leftX + boxW * 0.5} y={topY + boxH * 0.36} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={vertical ? 44 : 58} fontWeight={700} textAnchor="middle">
          41% LOST
        </text>
        <text x={leftX + boxW * 0.5} y={topY + boxH * 0.43} fill={EDITORIAL.paperWarm} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="middle">
          TRIPLE TRANSFER SHAFTS & LOBBIES
        </text>
        <text x={leftX + 24} y={topY + boxH - 28} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
          2 TRANSFERS · 190 SEC RIDE TO SUMMIT
        </text>

        {/* RIGHT CARD: CARBON ULTRAROPE DIRECT 1KM CORE (+22% RECLAIMED FLOORPLATE) */}
        <rect x={rightX} y={topY} width={boxW} height={boxH} fill="rgba(14, 42, 77, 0.32)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.2} />
        <text x={rightX + 24} y={topY + 38} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2}>
          CARBON ULTRAROPE · DIRECT 1KM SHAFTS
        </text>
        <rect
          x={rightX + boxW * 0.16}
          y={topY + 88}
          width={boxW * 0.68}
          height={boxH * 0.56}
          fill="rgba(14, 42, 77, 0.4)"
          stroke={EDITORIAL.boneWhite}
          strokeWidth={2}
        />
        {/* Reclaimed usable floorplate metric placed cleanly in open blue floor space ABOVE the slim gold core */}
        <text x={rightX + boxW * 0.5} y={topY + 158} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={vertical ? 42 : 54} fontWeight={700} textAnchor="middle">
          +22% FLOOR
        </text>
        <rect
          x={rightX + boxW * 0.36}
          y={topY + 88 + boxH * 0.19}
          width={boxW * 0.28 * Math.max(0.25, reveal)}
          height={boxH * 0.20}
          fill="rgba(200, 155, 84, 0.36)"
          stroke={EDITORIAL.oxidizedBrass}
          strokeWidth={3}
        />
        <text x={rightX + boxW * 0.5} y={topY + 88 + boxH * 0.305} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="middle">
          SLIM EXPRESS CORE
        </text>
        <text x={rightX + boxW * 0.5} y={topY + 88 + boxH * 0.49} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12.5} fontWeight={700} textAnchor="middle">
          RECLAIMED RENTABLE FLOORPLATE
        </text>
        <text x={rightX + 24} y={topY + boxH - 28} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
          0 TRANSFERS · 100 SEC DIRECT AT 10 M/S
        </text>
      </svg>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "CORE 01", title: "500M BOTTLENECK", detail: "Steel ropes require mid-tower transfer sky lobbies" },
            { code: "CORE 02", title: "41% AREA PENALTY", detail: "Stacked elevator banks devour rentable lower floors" },
            { code: "CORE 03", title: "DIRECT 1KM RUN", detail: "Carbon UltraRope runs double-deck cars straight up" },
            { code: "CORE 04", title: "-60% MASS ENERGY", detail: "Lighter rope cuts motor size & building sway resonance" },
          ]}
        />
      )}
    </ShaftBackdrop>
  );
};
