import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

const SimShell: React.FC<{
  eyebrow: string;
  headline: string;
  bgColor: string;
  inkColor: string;
  accentColor: string;
  vertical?: boolean;
  children: React.ReactNode;
}> = ({ eyebrow, headline, bgColor, inkColor, accentColor, vertical = false, children }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: bgColor, overflow: "hidden" }}>
      {/* Subtle architectural drafting grid */}
      <svg
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0, opacity: bgColor === "#163C6B" ? 0.14 : 0.08, pointerEvents: "none" }}
      >
        <defs>
          <pattern id={`grid-${bgColor.replace("#", "")}`} width="48" height="48" patternUnits="userSpaceOnUse">
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke={bgColor === "#163C6B" ? "#F4F1EA" : "#0E2A4D"}
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${bgColor.replace("#", "")})`} />
      </svg>

      {/* Top Editorial Header */}
      <div
        style={{
          position: "absolute",
          top: vertical ? 156 : 48,
          left: vertical ? SAFE_9X16.left : 92,
          right: vertical ? SAFE_9X16.right : 92,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: vertical ? 16 : 16,
            fontWeight: 700,
            letterSpacing: 3.0,
            color: accentColor,
            textTransform: "uppercase",
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: FONTS.condensed,
            fontSize: vertical ? 58 : 74,
            fontWeight: 700,
            lineHeight: 0.94,
            color: inkColor,
            textTransform: "uppercase",
          }}
        >
          {headline}
        </div>
      </div>

      {/* Main SVG Diagram Container */}
      <div
        style={{
          position: "absolute",
          top: vertical ? 295 : 178,
          bottom: vertical ? 495 : 54,
          left: vertical ? SAFE_9X16.left - 12 : 84,
          right: vertical ? SAFE_9X16.right - 20 : 84,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Simulator 1 — Continental 60 Hz Synchronous Shaft & Feb 2021 Frequency Cliff (`Museum Paper #F4F1EA`).
 */
export const GridInertiaFrequencySim: React.FC<{
  mode: "synchronous_shaft" | "frequency_cliff";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [0, Math.max(60, durationInFrames - 18)], [0, 1], CLAMP);

  if (mode === "synchronous_shaft") {
    const tripHappened = progress > 0.42;
    const speedFactor = tripHappened ? interpolate(progress, [0.42, 0.88], [1.0, 0.65], CLAMP) : 1.0;
    const spinDeg = frame * 7.2 * speedFactor;
    const hz = tripHappened ? interpolate(progress, [0.42, 0.88], [60.0, 59.32], CLAMP) : 60.0;

    if (vertical) {
      return (
        <SimShell
          eyebrow="CONTINENTAL SYNCHRONISM"
          headline="ONE INVISIBLE 60 HZ SHAFT"
          bgColor="#F4F1EA"
          inkColor={EDITORIAL.paperInk}
          accentColor={EDITORIAL.blueprintNavy}
          vertical
        >
          <svg viewBox="0 0 820 960" style={{ width: "100%", height: "100%" }}>
            {/* Vertical rigid electromagnetic shaft linking 3 plants */}
            <rect x={392} y={70} width={36} height={580} rx={8} fill={EDITORIAL.blueprintNavy} opacity={0.18} />
            <line x1={410} y1={70} x2={410} y2={650} stroke={EDITORIAL.blueprintNavy} strokeWidth={10} strokeDasharray="24 12" strokeDashoffset={-frame * 4 * speedFactor} />

            {[
              { y: 155, name: "HYDRO DAM", rpm: "180 RPM • 60 HZ", online: true },
              { y: 360, name: "STEAM PLANT", rpm: tripHappened ? "TRIPPED (-2 GW)" : "3,600 RPM • 60 HZ", online: !tripHappened },
              { y: 565, name: "NUCLEAR CORE", rpm: "1,800 RPM • 60 HZ", online: true },
            ].map((u) => (
              <g key={u.name} transform={`translate(410, ${u.y})`}>
                <circle r={72} fill="#FFFFFF" stroke={u.online ? EDITORIAL.blueprintNavy : EDITORIAL.signalCrimson} strokeWidth={6} />
                <g transform={`rotate(${u.online ? spinDeg : 24})`}>
                  {[0, 60, 120, 180, 240, 300].map((a) => (
                    <line key={a} x1={0} y1={0} x2={Math.cos((a * Math.PI) / 180) * 56} y2={Math.sin((a * Math.PI) / 180) * 56} stroke={u.online ? EDITORIAL.oxidizedBrass : EDITORIAL.signalCrimson} strokeWidth={8} strokeLinecap="round" />
                  ))}
                  <circle r={18} fill={u.online ? EDITORIAL.blueprintNavy : EDITORIAL.signalCrimson} />
                </g>
                <rect x={92} y={-36} width={296} height={72} rx={8} fill="#FFFFFF" stroke={u.online ? EDITORIAL.blueprintNavy : EDITORIAL.signalCrimson} strokeWidth={3} />
                <text x={112} y={-4} fontFamily={FONTS.condensed} fontSize={30} fontWeight={700} fill={EDITORIAL.paperInk}>{u.name}</text>
                <text x={112} y={24} fontFamily={FONTS.mono} fontSize={18} fontWeight={700} fill={u.online ? EDITORIAL.blueprintNavy : EDITORIAL.signalCrimson}>{u.rpm}</text>
              </g>
            ))}

            {/* Live frequency box at bottom */}
            <rect x={44} y={705} width={732} height={210} rx={12} fill={EDITORIAL.blueprintNavy} />
            <text x={82} y={760} fontFamily={FONTS.mono} fontSize={22} fontWeight={700} fill={EDITORIAL.oxidizedBrass} letterSpacing={2}>SHARED CONTINENTAL FREQUENCY</text>
            <text x={82} y={856} fontFamily={FONTS.condensed} fontSize={98} fontWeight={700} fill={hz < 59.5 ? "#FCA5A5" : EDITORIAL.boneWhite}>
              {hz.toFixed(2)} HZ
            </text>
            <text x={450} y={814} fontFamily={FONTS.mono} fontSize={21} fontWeight={700} fill={EDITORIAL.boneWhite}>HIGH INERTIA: -0.21 HZ/S</text>
            <text x={450} y={856} fontFamily={FONTS.mono} fontSize={21} fontWeight={700} fill="#FCA5A5">LOW INERTIA: -1.05 HZ/S</text>
          </svg>
        </SimShell>
      );
    }

    return (
      <SimShell
        eyebrow="ELECTROMAGNETIC LOCKSTEP • ZERO STORAGE IN WIRES"
        headline="ONE INVISIBLE 60 HZ CONTINENTAL SHAFT"
        bgColor="#F4F1EA"
        inkColor={EDITORIAL.paperInk}
        accentColor={EDITORIAL.blueprintNavy}
      >
        <svg viewBox="0 0 1560 720" style={{ width: "100%", height: "100%" }}>
          {/* Horizontal electromagnetic shaft */}
          <rect x={120} y={248} width={1320} height={32} rx={10} fill={EDITORIAL.blueprintNavy} opacity={0.14} />
          <line x1={130} y1={264} x2={1430} y2={264} stroke={EDITORIAL.blueprintNavy} strokeWidth={10} strokeDasharray="28 14" strokeDashoffset={-frame * 5 * speedFactor} />

          {[
            { x: 260, title: "HYDRO PLANT", mass: "180 RPM • 220 TONS", online: true },
            { x: 610, title: "STEAM TURBINE", mass: "3,600 RPM • 500 TONS", online: !tripHappened },
            { x: 960, title: "NUCLEAR CORE", mass: "1,800 RPM • 650 TONS", online: true },
            { x: 1310, title: "CITY LOAD", mass: "INSTANT DEMAND DRAG", online: true, isLoad: true },
          ].map((u) => (
            <g key={u.title} transform={`translate(${u.x}, 264)`}>
              <circle r={96} fill="#FFFFFF" stroke={u.isLoad ? EDITORIAL.oxidizedBrass : u.online ? EDITORIAL.blueprintNavy : EDITORIAL.signalCrimson} strokeWidth={6} />
              <g transform={`rotate(${u.online ? spinDeg : 32})`}>
                {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                  <line
                    key={a}
                    x1={0}
                    y1={0}
                    x2={Math.cos((a * Math.PI) / 180) * 76}
                    y2={Math.sin((a * Math.PI) / 180) * 76}
                    stroke={u.isLoad ? EDITORIAL.oxidizedBrass : u.online ? EDITORIAL.blueprintNavy : EDITORIAL.signalCrimson}
                    strokeWidth={8}
                    strokeLinecap="round"
                  />
                ))}
                <circle r={22} fill={u.online ? EDITORIAL.blueprintNavy : EDITORIAL.signalCrimson} />
              </g>
              <text x={0} y={-124} textAnchor="middle" fontFamily={FONTS.condensed} fontSize={32} fontWeight={700} fill={EDITORIAL.paperInk}>{u.title}</text>
              <text x={0} y={140} textAnchor="middle" fontFamily={FONTS.mono} fontSize={18} fontWeight={700} fill={u.online ? EDITORIAL.blueprintNavy : EDITORIAL.signalCrimson}>
                {!u.online ? "TRIPPED OFFLINE" : u.mass}
              </text>
            </g>
          ))}

          {/* Bottom Telemetry Comparison Strip — 3 Equalized Cards (width=444, gap=34, zero overflow!) */}
          <rect x={80} y={474} width={444} height={190} rx={12} fill={EDITORIAL.blueprintNavy} />
          <text x={108} y={520} fontFamily={FONTS.mono} fontSize={17} fontWeight={700} fill={EDITORIAL.oxidizedBrass} letterSpacing={2}>LIVE GRID HEARTBEAT</text>
          <text x={108} y={604} fontFamily={FONTS.condensed} fontSize={86} fontWeight={700} fill={hz < 59.5 ? "#FCA5A5" : EDITORIAL.boneWhite}>
            {hz.toFixed(2)} HZ
          </text>
          <text x={108} y={642} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} fill="#CBD5E1">
            {tripHappened ? "ROTORS DRAG TO BUY SECONDS" : "ALL UNITS LOCKED TO 60.0 HZ"}
          </text>

          <rect x={558} y={474} width={444} height={190} rx={12} fill="#FFFFFF" stroke={EDITORIAL.blueprintNavy} strokeWidth={3} />
          <text x={586} y={520} fontFamily={FONTS.mono} fontSize={17} fontWeight={700} fill={EDITORIAL.blueprintNavy} letterSpacing={2}>HIGH SPINNING INERTIA</text>
          <text x={586} y={596} fontFamily={FONTS.condensed} fontSize={58} fontWeight={700} fill={EDITORIAL.paperInk}>-0.21 HZ / SEC</text>
          <text x={586} y={642} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} fill="#475569">500-TON ROTORS ABSORB LOSS</text>

          <rect x={1036} y={474} width={444} height={190} rx={12} fill="#FFFFFF" stroke={EDITORIAL.signalCrimson} strokeWidth={3} />
          <text x={1064} y={520} fontFamily={FONTS.mono} fontSize={17} fontWeight={700} fill={EDITORIAL.signalCrimson} letterSpacing={2}>LOW INERTIA RISK</text>
          <text x={1064} y={596} fontFamily={FONTS.condensed} fontSize={58} fontWeight={700} fill={EDITORIAL.signalCrimson}>-1.05 HZ / SEC</text>
          <text x={1064} y={642} fontFamily={FONTS.mono} fontSize={16} fontWeight={700} fill="#475569">5X FASTER THAN STEAM VALVES</text>
        </svg>
      </SimShell>
    );
  }

  // `frequency_cliff`: Feb 15, 2021 ERCOT 59.304 Hz dive & 9-minute relay countdown (4m23s elapsed + 4m37s left = 9:00 EXACT!)
  const curvePts = [
    [0.0, 60.0],
    [0.14, 59.92],
    [0.26, 59.64],
    [0.36, 59.40],
    [0.52, 59.304],
    [0.68, 59.36],
    [0.78, 59.42],
    [0.90, 59.82],
    [1.0, 60.02],
  ];
  const revealX = interpolate(progress, [0, 0.92], [0.1, 1.0], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  const x0 = vertical ? 90 : 120;
  const x1 = vertical ? 770 : 1440;
  const yTop = vertical ? 80 : 72;
  const yBot = vertical ? 540 : 458;
  const mapX = (t: number) => x0 + t * (x1 - x0);
  const mapY = (hzVal: number) => yBot - ((hzVal - 59.1) / (60.15 - 59.1)) * (yBot - yTop);
  const yTrip = mapY(59.4);
  const yNom = mapY(60.0);

  const visiblePts = curvePts.filter(([t]) => t <= revealX + 0.08);
  const polyStr = visiblePts.map(([t, h]) => `${mapX(Math.min(t, revealX)).toFixed(1)},${mapY(h).toFixed(1)}`).join(" ");
  const lastPt = visiblePts[visiblePts.length - 1] ?? curvePts[0];
  const curX = mapX(Math.min(lastPt[0], revealX));
  const curY = mapY(lastPt[1]);

  // Synchronize elapsed and remaining strictly to `revealX` across [0.36, 0.78] so elapsed + remaining === 540s (9m 00s) on EVERY frame!
  const belowFrac = interpolate(revealX, [0.36, 0.78], [0, 1], CLAMP);
  const elapsedSec = Math.round(belowFrac * 263); // 0s -> 263s (4m 23s)
  const remainingSec = 540 - elapsedSec; // 540s -> 277s (4m 37s)
  const elM = Math.floor(elapsedSec / 60);
  const elS = elapsedSec % 60;
  const remM = Math.floor(remainingSec / 60);
  const remS = remainingSec % 60;

  return (
    <SimShell
      eyebrow="FEBRUARY 15, 2021 • ERCOT TEXAS GRID TELEMETRY"
      headline="4 MINUTES 37 SECONDS FROM TOTAL COLLAPSE"
      bgColor="#F4F1EA"
      inkColor={EDITORIAL.paperInk}
      accentColor={EDITORIAL.signalCrimson}
      vertical={vertical}
    >
      <svg viewBox={vertical ? "0 0 820 960" : "0 0 1560 720"} style={{ width: "100%", height: "100%" }}>
        {/* Danger Zone below 59.4 Hz */}
        <rect x={x0} y={yTrip} width={x1 - x0} height={yBot - yTrip} fill={EDITORIAL.signalCrimson} opacity={0.11} />
        <line x1={x0} y1={yNom} x2={x1} y2={yNom} stroke={EDITORIAL.blueprintNavy} strokeWidth={2.5} strokeDasharray="10 8" />
        <line x1={x0} y1={yTrip} x2={x1} y2={yTrip} stroke={EDITORIAL.signalCrimson} strokeWidth={3.5} strokeDasharray="14 8" />
        <line x1={x0} y1={yTop} x2={x0} y2={yBot} stroke={EDITORIAL.paperInk} strokeWidth={3} />
        <line x1={x0} y1={yBot} x2={x1} y2={yBot} stroke={EDITORIAL.paperInk} strokeWidth={3} />

        {/* Axis Labels */}
        <text x={x0 - 14} y={yNom + 6} textAnchor="end" fontFamily={FONTS.mono} fontSize={vertical ? 20 : 18} fontWeight={700} fill={EDITORIAL.blueprintNavy}>60.0</text>
        <text x={x0 - 14} y={yTrip + 6} textAnchor="end" fontFamily={FONTS.mono} fontSize={vertical ? 20 : 18} fontWeight={700} fill={EDITORIAL.signalCrimson}>59.4</text>
        <text x={vertical ? x0 + 14 : x1 - 12} y={vertical ? yBot - 16 : yTrip - 12} textAnchor={vertical ? "start" : "end"} fontFamily={FONTS.mono} fontSize={vertical ? 18 : 18} fontWeight={700} fill={EDITORIAL.signalCrimson}>
          59.4 HZ RELAY TRIP CLIFF (9-MIN TIMER)
        </text>

        {/* Live frequency curve */}
        <polyline points={polyStr} fill="none" stroke={EDITORIAL.blueprintNavy} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={curX} cy={curY} r={12} fill={EDITORIAL.signalCrimson} stroke="#FFFFFF" strokeWidth={4} />

        {/* Nadir annotation */}
        {revealX > 0.52 && (
          <g>
            <circle cx={mapX(0.52)} cy={mapY(59.304)} r={9} fill={EDITORIAL.signalCrimson} />
            <rect x={mapX(0.52) - 140} y={mapY(59.304) + 14} width={280} height={44} rx={6} fill={EDITORIAL.signalCrimson} />
            <text x={mapX(0.52)} y={mapY(59.304) + 43} textAnchor="middle" fontFamily={FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
              NADIR: 59.304 HZ (01:54)
            </text>
          </g>
        )}

        {/* Bottom Countdown Bar */}
        {vertical ? (
          <g transform="translate(45, 610)">
            <rect x={0} y={0} width={730} height={280} rx={14} fill={EDITORIAL.blueprintNavy} />
            <text x={36} y={54} fontFamily={FONTS.mono} fontSize={20} fontWeight={700} fill={EDITORIAL.oxidizedBrass} letterSpacing={2}>9-MINUTE RELAY TRIP TIMER (17,000 MW)</text>
            <rect x={36} y={82} width={658} height={36} rx={6} fill="rgba(255,255,255,0.16)" />
            <rect x={36} y={82} width={Math.round(658 * (elapsedSec / 540))} height={36} rx={6} fill={EDITORIAL.signalCrimson} />
            <text x={36} y={196} fontFamily={FONTS.condensed} fontSize={82} fontWeight={700} fill="#FCA5A5">
              {remM}M {remS.toString().padStart(2, "0")}S LEFT
            </text>
            <text x={36} y={244} fontFamily={FONTS.mono} fontSize={20} fontWeight={700} fill={EDITORIAL.boneWhite}>
              {elM}M {elS.toString().padStart(2, "0")}S BELOW 59.4 HZ • SAVED BY LOAD SHED
            </text>
          </g>
        ) : (
          <g transform="translate(120, 505)">
            <rect x={0} y={0} width={1320} height={175} rx={12} fill={EDITORIAL.blueprintNavy} />
            <text x={38} y={48} fontFamily={FONTS.mono} fontSize={18} fontWeight={700} fill={EDITORIAL.oxidizedBrass} letterSpacing={2}>
              UNDER-FREQUENCY TURBINE RELAY COUNTDOWN (17,000 MW AT RISK)
            </text>
            <rect x={38} y={74} width={780} height={34} rx={6} fill="rgba(255,255,255,0.16)" />
            <rect x={38} y={74} width={Math.round(780 * (elapsedSec / 540))} height={34} rx={6} fill={EDITORIAL.signalCrimson} />
            <text x={38} y={146} fontFamily={FONTS.mono} fontSize={18} fontWeight={700} fill="#CBD5E1">
              {elM}M {elS.toString().padStart(2, "0")}S BELOW 59.4 HZ • OPERATORS SHED 10,500+ MW TO STOP CASCADE
            </text>
            <text x={1282} y={118} textAnchor="end" fontFamily={FONTS.condensed} fontSize={84} fontWeight={700} fill="#FCA5A5">
              {remM}M {remS.toString().padStart(2, "0")}S LEFT
            </text>
          </g>
        )}
      </svg>
    </SimShell>
  );
};

/**
 * Simulator 2 — 40 MW Parasitic Deadlock & 50 MW Hydro Black Start Bootstrap (`Museum Paper #F7F6F2`).
 */
export const BlackStartDeadlockSim: React.FC<{
  mode: "parasitic_trap" | "island_bootstrap";
  focusStage?: 1 | 2 | 3 | 4;
  vertical?: boolean;
}> = ({ mode, focusStage, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(60, durationInFrames - 18)], [0, 1], CLAMP);

  if (mode === "parasitic_trap") {
    const pulse = 0.65 + 0.35 * Math.sin(frame * 0.22);
    const auxItems = [
      { code: "PUMP", label: "BOILER FEED PUMPS", val: "200 BAR • 18 MW" },
      { code: "FAN", label: "FURNACE AIR FANS", val: "FORCED DRAFT • 9 MW" },
      { code: "COIL", label: "FIELD EXCITER COIL", val: "NO PERMANENT MAGNET" },
      { code: "LUBE", label: "LUBE OIL & VALVES", val: "BEARING PROTECTION" },
    ];

    const renderAuxGlyph = (code: string) => {
      if (code === "PUMP") {
        return (
          <g>
            <circle cx={0} cy={0} r={18} fill="none" stroke={EDITORIAL.signalCrimson} strokeWidth={3} />
            <path d="M -8 0 L 8 0 M 0 -8 L 0 8" stroke={EDITORIAL.signalCrimson} strokeWidth={3} />
            <line x1={12} y1={-14} x2={24} y2={-14} stroke={EDITORIAL.signalCrimson} strokeWidth={3.5} />
          </g>
        );
      }
      if (code === "FAN") {
        return (
          <g>
            <circle cx={0} cy={0} r={18} fill="none" stroke={EDITORIAL.signalCrimson} strokeWidth={3} />
            <path d="M 0 -14 Q 10 -6 0 0 Q -10 6 0 14 M -14 0 Q -6 -10 0 0 Q 6 10 14 0" fill="none" stroke={EDITORIAL.signalCrimson} strokeWidth={2.8} />
          </g>
        );
      }
      if (code === "COIL") {
        return (
          <g>
            <path d="M -18 0 C -18 -14 -8 -14 -8 0 C -8 -14 2 -14 2 0 C 2 -14 12 -14 12 0 C 12 -14 20 -14 20 0" fill="none" stroke={EDITORIAL.signalCrimson} strokeWidth={3} />
            <line x1={-20} y1={12} x2={20} y2={12} stroke={EDITORIAL.blueprintNavy} strokeWidth={2.5} />
          </g>
        );
      }
      return (
        <g>
          <polygon points="-14,-10 0,0 -14,10" fill="none" stroke={EDITORIAL.signalCrimson} strokeWidth={2.8} />
          <polygon points="14,-10 0,0 14,10" fill="none" stroke={EDITORIAL.signalCrimson} strokeWidth={2.8} />
          <line x1={0} y1={-16} x2={0} y2={0} stroke={EDITORIAL.signalCrimson} strokeWidth={2.8} />
          <line x1={-10} y1={-16} x2={10} y2={-16} stroke={EDITORIAL.signalCrimson} strokeWidth={3} />
        </g>
      );
    };

    if (vertical) {
      return (
        <SimShell
          eyebrow="THE BLACK START PARADOX"
          headline="40 MW NEEDED TO MAKE 1 WATT"
          bgColor="#F7F6F2"
          inkColor={EDITORIAL.paperInk}
          accentColor={EDITORIAL.signalCrimson}
          vertical
        >
          <svg viewBox="0 0 820 960" style={{ width: "100%", height: "100%" }}>
            {/* Giant 1000 MW Dead Station Architectural Schematic */}
            <rect x={54} y={32} width={712} height={252} rx={14} fill={EDITORIAL.blueprintNavy} />
            {/* Subtle internal turbine & boiler blueprint wireframe */}
            <g opacity={0.22} stroke={EDITORIAL.oxidizedBrass} fill="none" strokeWidth={2}>
              <rect x={84} y={66} width={110} height={170} rx={6} />
              <line x1={194} y1={150} x2={256} y2={150} />
              <polygon points="256,118 336,134 336,166 256,182" />
              <circle cx={686} cy={150} r={54} />
              <circle cx={686} cy={150} r={30} strokeDasharray="8 6" />
            </g>
            <text x={410} y={96} textAnchor="middle" fontFamily={FONTS.mono} fontSize={21} fontWeight={700} fill={EDITORIAL.oxidizedBrass} letterSpacing={2}>1,000 MW STEAM POWER STATION</text>
            <text x={410} y={184} textAnchor="middle" fontFamily={FONTS.condensed} fontSize={86} fontWeight={700} fill="#FCA5A5">OUTPUT: 0 WATTS</text>
            <text x={410} y={240} textAnchor="middle" fontFamily={FONTS.mono} fontSize={19} fontWeight={700} fill="#CBD5E1">FUEL FULL • TURBINE INTACT • ZERO STATION POWER</text>

            {/* Animated Blocked Feedback Bus */}
            <path d="M 350 284 L 350 386" stroke={EDITORIAL.signalCrimson} strokeWidth={7} strokeDasharray="12 10" strokeDashoffset={-frame * 2.5} />
            <path d="M 470 386 L 470 284" stroke={EDITORIAL.signalCrimson} strokeWidth={7} strokeDasharray="12 10" strokeDashoffset={-frame * 2.5} />
            <rect x={215} y={310} width={390} height={48} rx={8} fill={EDITORIAL.signalCrimson} opacity={pulse} />
            <text x={410} y={342} textAnchor="middle" fontFamily={FONTS.mono} fontSize={21} fontWeight={700} fill="#FFFFFF">40 MW DEADLOCK (0 VOLTS)</text>

            {/* 4 Auxiliary Parasitic Loads with Technical Glyphs */}
            {auxItems.map((item, idx) => {
              const y = 398 + idx * 126;
              return (
                <g key={item.label} transform={`translate(54, ${y})`}>
                  <rect x={0} y={0} width={712} height={106} rx={10} fill="#FFFFFF" stroke={EDITORIAL.signalCrimson} strokeWidth={3.5} />
                  <g transform="translate(56, 53)">{renderAuxGlyph(item.code)}</g>
                  <line x1={96} y1={20} x2={96} y2={86} stroke="#E2E8F0" strokeWidth={2} />
                  <text x={118} y={48} fontFamily={FONTS.condensed} fontSize={36} fontWeight={700} fill={EDITORIAL.paperInk}>{item.label}</text>
                  <text x={118} y={82} fontFamily={FONTS.mono} fontSize={20} fontWeight={700} fill={EDITORIAL.signalCrimson}>{item.val}</text>
                </g>
              );
            })}
          </svg>
        </SimShell>
      );
    }

    return (
      <SimShell
        eyebrow="STATION SERVICE PARASITIC LOOP"
        headline="WHY A 1,000 MW STATION CANNOT SELF-START"
        bgColor="#F7F6F2"
        inkColor={EDITORIAL.paperInk}
        accentColor={EDITORIAL.signalCrimson}
      >
        <svg viewBox="0 0 1560 720" style={{ width: "100%", height: "100%" }}>
          {/* Left: Architectural Schematic Thermal Plant Cutaway */}
          <rect x={54} y={76} width={564} height={568} rx={16} fill={EDITORIAL.blueprintNavy} />
          {/* Internal boiler -> steam turbine -> copper generator schematic */}
          <g transform="translate(88, 122)" opacity={0.9}>
            <rect x={0} y={0} width={118} height={124} rx={8} fill="#0E2440" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
            <text x={59} y={54} textAnchor="middle" fontFamily={FONTS.mono} fontSize={14} fontWeight={700} fill={EDITORIAL.oxidizedBrass}>BOILER</text>
            <text x={59} y={78} textAnchor="middle" fontFamily={FONTS.mono} fontSize={13} fill="#CBD5E1">COLD</text>
            <line x1={118} y1={62} x2={166} y2={62} stroke="#64748B" strokeWidth={5} strokeDasharray="8 6" />
            <polygon points="166,26 296,42 296,82 166,98" fill="#0E2440" stroke={EDITORIAL.boneWhite} strokeWidth={2.5} />
            <text x={230} y={68} textAnchor="middle" fontFamily={FONTS.mono} fontSize={14} fontWeight={700} fill={EDITORIAL.boneWhite}>TURBINE (0 RPM)</text>
            <line x1={296} y1={62} x2={342} y2={62} stroke="#64748B" strokeWidth={6} />
            <rect x={342} y={14} width={150} height={96} rx={10} fill="#0E2440" stroke={EDITORIAL.signalCrimson} strokeWidth={2.5} />
            <text x={417} y={54} textAnchor="middle" fontFamily={FONTS.mono} fontSize={14} fontWeight={700} fill="#FCA5A5">GENERATOR</text>
            <text x={417} y={80} textAnchor="middle" fontFamily={FONTS.mono} fontSize={14} fontWeight={700} fill="#FFFFFF">0 VOLTS</text>
          </g>
          <text x={336} y={338} textAnchor="middle" fontFamily={FONTS.condensed} fontSize={106} fontWeight={700} fill={EDITORIAL.boneWhite}>1,000 MW</text>
          <text x={336} y={388} textAnchor="middle" fontFamily={FONTS.mono} fontSize={22} fontWeight={700} fill="#FCA5A5">CURRENT OUTPUT: 0 WATTS</text>
          <rect x={108} y={422} width={456} height={92} rx={10} fill="rgba(200,30,30,0.22)" stroke={EDITORIAL.signalCrimson} strokeWidth={3} />
          <text x={336} y={462} textAnchor="middle" fontFamily={FONTS.mono} fontSize={20} fontWeight={700} fill="#FFFFFF">STARTUP APPETITE: ~40 MW</text>
          <text x={336} y={494} textAnchor="middle" fontFamily={FONTS.mono} fontSize={17} fontWeight={700} fill="#FCA5A5">EQUAL TO 30,000 HOMES</text>
          <text x={336} y={564} textAnchor="middle" fontFamily={FONTS.mono} fontSize={18} fontWeight={700} fill="#CBD5E1">ZERO EXTERNAL GRID VOLTAGE</text>
          <text x={336} y={598} textAnchor="middle" fontFamily={FONTS.mono} fontSize={18} fontWeight={700} fill={EDITORIAL.oxidizedBrass}>CANNOT ENERGIZE ITS OWN EXCITER</text>

          {/* Center Bidirectional Deadlock Busbar */}
          <path d="M 618 320 L 845 320" stroke={EDITORIAL.signalCrimson} strokeWidth={7} strokeDasharray="16 10" strokeDashoffset={-frame * 3} />
          <path d="M 845 400 L 618 400" stroke={EDITORIAL.signalCrimson} strokeWidth={7} strokeDasharray="16 10" strokeDashoffset={-frame * 3} />
          <rect x={638} y={332} width={186} height={54} rx={8} fill={EDITORIAL.signalCrimson} opacity={pulse} />
          <text x={731} y={367} textAnchor="middle" fontFamily={FONTS.mono} fontSize={21} fontWeight={700} fill="#FFFFFF">DEADLOCK</text>

          {/* Right: 4 Auxiliary Must-Have Loads with Schematic Glyphs */}
          {auxItems.map((item, idx) => {
            const y = 76 + idx * 148;
            return (
              <g key={item.label} transform={`translate(845, ${y})`}>
                <rect x={0} y={0} width={660} height={122} rx={12} fill="#FFFFFF" stroke={EDITORIAL.signalCrimson} strokeWidth={3.5} />
                <g transform="translate(56, 61)">{renderAuxGlyph(item.code)}</g>
                <line x1={98} y1={24} x2={98} y2={98} stroke="#E2E8F0" strokeWidth={2.5} />
                <text x={122} y={55} fontFamily={FONTS.condensed} fontSize={38} fontWeight={700} fill={EDITORIAL.paperInk}>{item.label}</text>
                <text x={122} y={92} fontFamily={FONTS.mono} fontSize={19} fontWeight={700} fill={EDITORIAL.signalCrimson}>{item.val}</text>
              </g>
            );
          })}
        </svg>
      </SimShell>
    );
  }

  // `island_bootstrap`: 4-step Black Start cascade (125V DC Battery -> 50 MW Hydro Matchstick -> 345kV Cranking Path -> 1000 MW Giant)
  const animatedStage = Math.min(4, Math.floor(p * 4.4) + 1);
  const stage = focusStage ? Math.min(focusStage, Math.max(1, Math.floor(p * (focusStage + 0.6)) + 1)) : animatedStage;
  const steps = [
    { num: "01", title: "STATION BATTERY", metric: "125V DC • ZERO GRID", status: "125V DC • ACTIVE", active: stage >= 1 },
    { num: "02", title: "HYDRO MATCH", metric: "50 MW • GRAVITY SPIN", status: "SPINNING • 60.0 HZ", active: stage >= 2 },
    { num: "03", title: "CRANKING PATH", metric: "345 KV ISOLATED LINE", status: "ENERGIZED • 60.0 HZ", active: stage >= 3 },
    { num: "04", title: "GIANT WOKE UP", metric: "+40 MW -> 1,000 MW", status: "ONLINE • 60.0 HZ", active: stage >= 4 },
  ];

  const renderStageGlyph = (num: string, active: boolean) => {
    const stroke = active ? EDITORIAL.oxidizedBrass : "#64748B";
    if (num === "01") {
      return (
        <g>
          <rect x={-22} y={-14} width={44} height={28} rx={4} fill="none" stroke={stroke} strokeWidth={3} />
          <line x1={-10} y1={-14} x2={-10} y2={-20} stroke={stroke} strokeWidth={4} />
          <line x1={10} y1={-14} x2={10} y2={-20} stroke={stroke} strokeWidth={4} />
          <text x={0} y={6} textAnchor="middle" fontFamily={FONTS.mono} fontSize={14} fontWeight={700} fill={stroke}>DC</text>
        </g>
      );
    }
    if (num === "02") {
      return (
        <g transform={`rotate(${active ? frame * 5 : 0})`}>
          <circle r={20} fill="none" stroke={stroke} strokeWidth={3} />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <line key={a} x1={0} y1={0} x2={Math.cos((a * Math.PI) / 180) * 16} y2={Math.sin((a * Math.PI) / 180) * 16} stroke={stroke} strokeWidth={3} />
          ))}
        </g>
      );
    }
    if (num === "03") {
      return (
        <g>
          <path d="M 0 -22 L -14 20 M 0 -22 L 14 20 M -18 -8 L 18 -8 M -14 4 L 14 4" fill="none" stroke={stroke} strokeWidth={3} strokeLinecap="round" />
        </g>
      );
    }
    return (
      <g>
        <polygon points="-24,-14 24,-8 24,8 -24,14" fill="none" stroke={stroke} strokeWidth={3} />
        <line x1={-10} y1={-12} x2={-10} y2={12} stroke={stroke} strokeWidth={2.5} />
        <line x1={6} y1={-10} x2={6} y2={10} stroke={stroke} strokeWidth={2.5} />
      </g>
    );
  };

  if (vertical) {
    return (
      <SimShell
        eyebrow="BLACK START BOOTSTRAP SEQUENCE"
        headline="50 MW HYDRO WAKES A 1,000 MW GIANT"
        bgColor="#F7F6F2"
        inkColor={EDITORIAL.paperInk}
        accentColor={EDITORIAL.blueprintNavy}
        vertical
      >
        <svg viewBox="0 0 820 960" style={{ width: "100%", height: "100%" }}>
          {steps.map((st, idx) => {
            const y = 36 + idx * 224;
            return (
              <g key={st.num}>
                {idx < 3 && (
                  <line
                    x1={410}
                    y1={y + 168}
                    x2={410}
                    y2={y + 224}
                    stroke={steps[idx + 1].active ? EDITORIAL.oxidizedBrass : "#CBD5E1"}
                    strokeWidth={10}
                    strokeDasharray="10 8"
                    strokeDashoffset={steps[idx + 1].active ? -frame * 3 : 0}
                  />
                )}
                <rect
                  x={56}
                  y={y}
                  width={708}
                  height={168}
                  rx={14}
                  fill={st.active ? EDITORIAL.blueprintNavy : "#FFFFFF"}
                  stroke={st.active ? EDITORIAL.oxidizedBrass : "#CBD5E1"}
                  strokeWidth={4}
                />
                <g transform={`translate(690, ${y + 84})`}>{renderStageGlyph(st.num, st.active)}</g>
                <text x={94} y={y + 54} fontFamily={FONTS.mono} fontSize={20} fontWeight={700} fill={st.active ? EDITORIAL.oxidizedBrass : "#64748B"}>
                  STEP {st.num} • {st.active ? st.status : "WAITING"}
                </text>
                <text x={94} y={y + 108} fontFamily={FONTS.condensed} fontSize={46} fontWeight={700} fill={st.active ? EDITORIAL.boneWhite : EDITORIAL.paperInk}>{st.title}</text>
                <text x={94} y={y + 144} fontFamily={FONTS.mono} fontSize={20} fontWeight={700} fill={st.active ? "#E2E8F0" : "#475569"}>{st.metric}</text>
              </g>
            );
          })}
        </svg>
      </SimShell>
    );
  }

  const busProgress = focusStage ? Math.min((focusStage - 1) / 3, p * 1.15) : Math.min(1, p * 1.15);

  return (
    <SimShell
      eyebrow="BLACK START CRANKING SEQUENCE • CONSERVATION OF ENERGY"
      headline="50 MW HYDRO BLACK START WAKES A 1,000 MW PLANT"
      bgColor="#F7F6F2"
      inkColor={EDITORIAL.paperInk}
      accentColor={EDITORIAL.blueprintNavy}
    >
      <svg viewBox="0 0 1560 720" style={{ width: "100%", height: "100%" }}>
        {/* Connecting 345 kV energy busbar */}
        <line x1={210} y1={284} x2={1350} y2={284} stroke="#CBD5E1" strokeWidth={12} />
        <line
          x1={210}
          y1={284}
          x2={210 + 1140 * busProgress}
          y2={284}
          stroke={EDITORIAL.oxidizedBrass}
          strokeWidth={12}
          strokeDasharray="24 12"
          strokeDashoffset={-frame * 5}
        />

        {steps.map((st, idx) => {
          const x = 44 + idx * 378;
          return (
            <g key={st.num} transform={`translate(${x}, 102)`}>
              <rect
                x={0}
                y={0}
                width={338}
                height={354}
                rx={16}
                fill={st.active ? EDITORIAL.blueprintNavy : "#FFFFFF"}
                stroke={st.active ? EDITORIAL.oxidizedBrass : "#94A3B8"}
                strokeWidth={4}
              />
              <text x={24} y={48} fontFamily={FONTS.mono} fontSize={18} fontWeight={700} fill={st.active ? EDITORIAL.oxidizedBrass : "#64748B"}>STAGE {st.num}</text>
              <g transform="translate(284, 46)">{renderStageGlyph(st.num, st.active)}</g>
              <text x={24} y={132} fontFamily={FONTS.condensed} fontSize={36} fontWeight={700} fill={st.active ? EDITORIAL.boneWhite : EDITORIAL.paperInk}>{st.title}</text>
              <line x1={24} y1={160} x2={314} y2={160} stroke={st.active ? EDITORIAL.oxidizedBrass : "#CBD5E1"} strokeWidth={2.5} />
              <text x={24} y={216} fontFamily={FONTS.mono} fontSize={19} fontWeight={700} fill={st.active ? "#F8FAFC" : "#334155"}>{st.metric}</text>
              <rect x={24} y={272} width={290} height={46} rx={6} fill={st.active ? "rgba(200,155,84,0.22)" : "#F1F5F9"} />
              <text x={169} y={302} textAnchor="middle" fontFamily={FONTS.mono} fontSize={17} fontWeight={700} fill={st.active ? EDITORIAL.oxidizedBrass : "#64748B"}>
                {st.active ? st.status : "WAITING"}
              </text>
            </g>
          );
        })}

        {/* Bottom Ferranti Effect Note */}
        <rect x={44} y={510} width={1472} height={140} rx={12} fill="#FFFFFF" stroke={EDITORIAL.blueprintNavy} strokeWidth={3} />
        <text x={82} y={560} fontFamily={FONTS.mono} fontSize={20} fontWeight={700} fill={EDITORIAL.blueprintNavy} letterSpacing={2}>
          FERRANTI EFFECT GUARD: SHUNT REACTORS CANCEL UNLOADED LINE CAPACITANCE
        </text>
        <text x={82} y={608} fontFamily={FONTS.mono} fontSize={19} fontWeight={700} fill="#475569">
          50 MW HYDRO CRANKING PATH DELIVERS 40 MW STARTUP POWER OVER ISOLATED 345 KV BUS TO WAKE 1,000 MW GIANT
        </text>
      </svg>
    </SimShell>
  );
};

/**
 * Simulator 3 (NEW Ep16 Signature Craft Upgrade!) — Precision Analog Synchroscope + Dual AC Phasor Lock (`Cyanotype #163C6B`).
 */
export const SynchroscopePhaseSim: React.FC<{
  mode: "out_of_phase_crash" | "breaker_sync_lock";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(60, durationInFrames - 18)], [0, 1], CLAMP);

  const isLock = mode === "breaker_sync_lock";
  const phaseDeg = isLock
    ? interpolate(p, [0, 0.72, 1.0], [-58, 2, 0], { ...CLAMP, easing: Easing.out(Easing.cubic) })
    : 45;
  const breakerClosed = isLock && p > 0.76;
  const roundedDeg = Math.round(phaseDeg);
  const phaseRad = (phaseDeg * Math.PI) / 180;
  // Compute milliseconds from rounded degrees so displayed angle & ms ALWAYS agree to 2 decimal places!
  const errMs = Math.abs((roundedDeg / 360) * 16.67);

  // Build dual AC sine paths
  const buildWave = (xStart: number, w: number, yMid: number, amp: number, shiftRad: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 72; i++) {
      const frac = i / 72;
      const x = xStart + frac * w;
      const y = yMid - Math.sin(frac * Math.PI * 4 - frame * 0.14 + shiftRad) * amp;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  const dialCx = vertical ? 410 : 340;
  const dialCy = vertical ? 248 : 350;
  const dialR = vertical ? 200 : 230;

  return (
    <SimShell
      eyebrow={isLock ? "ISLAND SYNCHRONIZATION • ±10° PHASE WINDOW" : "OUT-OF-PHASE BREAKER CLOSURE HAZARD"}
      headline={isLock ? "LOCKING TWO ISLANDS INSIDE 0.46 MILLISECONDS" : "CLOSING 45° OUT OF PHASE SHEARS 200-TON SHAFTS"}
      bgColor="#163C6B"
      inkColor={EDITORIAL.boneWhite}
      accentColor={isLock ? EDITORIAL.oxidizedBrass : "#FCA5A5"}
      vertical={vertical}
    >
      <svg viewBox={vertical ? "0 0 820 960" : "0 0 1560 720"} style={{ width: "100%", height: "100%" }}>
        {/* Precision Analog Synchroscope Dial */}
        <g transform={`translate(${dialCx}, ${dialCy})`}>
          <circle r={dialR} fill="#0E2440" stroke={EDITORIAL.oxidizedBrass} strokeWidth={8} />
          <circle r={dialR - 18} fill="none" stroke="rgba(244,241,234,0.28)" strokeWidth={2} />
          {/* Safe ±10° Sync Cone at 12 o'clock */}
          <path
            d={`M 0 0 L ${Math.sin((-10 * Math.PI) / 180) * (dialR - 20)} ${-Math.cos((-10 * Math.PI) / 180) * (dialR - 20)} A ${dialR - 20} ${dialR - 20} 0 0 1 ${Math.sin((10 * Math.PI) / 180) * (dialR - 20)} ${-Math.cos((10 * Math.PI) / 180) * (dialR - 20)} Z`}
            fill={EDITORIAL.oxidizedBrass}
            opacity={0.28}
          />
          {Array.from({ length: 24 }, (_, i) => {
            const deg = i * 15;
            const rad = (deg * Math.PI) / 180;
            const rIn = i % 6 === 0 ? dialR - 44 : dialR - 30;
            return (
              <line
                key={i}
                x1={Math.sin(rad) * rIn}
                y1={-Math.cos(rad) * rIn}
                x2={Math.sin(rad) * (dialR - 18)}
                y2={-Math.cos(rad) * (dialR - 18)}
                stroke={i === 0 ? EDITORIAL.oxidizedBrass : EDITORIAL.boneWhite}
                strokeWidth={i % 6 === 0 ? 4 : 2}
              />
            );
          })}
          <text x={0} y={-dialR + 68} textAnchor="middle" fontFamily={FONTS.mono} fontSize={21} fontWeight={700} fill={EDITORIAL.oxidizedBrass}>0° SYNC</text>
          <text x={-(dialR - 86)} y={7} textAnchor="middle" fontFamily={FONTS.mono} fontSize={16} fontWeight={700} fill="#CBD5E1">SLOW</text>
          <text x={dialR - 86} y={7} textAnchor="middle" fontFamily={FONTS.mono} fontSize={16} fontWeight={700} fill="#CBD5E1">FAST</text>
          {/* Animated Synchroscope Needle */}
          <g transform={`rotate(${phaseDeg.toFixed(1)})`}>
            <polygon points={`0,${-(dialR - 32)} -10,36 10,36`} fill={breakerClosed ? EDITORIAL.oxidizedBrass : isLock ? EDITORIAL.boneWhite : "#EF4444"} />
            <circle r={18} fill={EDITORIAL.oxidizedBrass} stroke="#0E2440" strokeWidth={4} />
          </g>
          <text x={0} y={96} textAnchor="middle" fontFamily={FONTS.condensed} fontSize={44} fontWeight={700} fill={breakerClosed ? EDITORIAL.oxidizedBrass : isLock ? EDITORIAL.boneWhite : "#FCA5A5"}>
            {roundedDeg >= 0 ? `+${roundedDeg}°` : `${roundedDeg}°`} ({errMs.toFixed(2)} MS)
          </text>
        </g>

        {/* Dual AC Sine Wave Comparator */}
        {vertical ? (
          <g transform="translate(45, 515)">
            <rect x={0} y={0} width={730} height={405} rx={14} fill="#0E2440" stroke="rgba(244,241,234,0.28)" strokeWidth={2.5} />
            <text x={32} y={44} fontFamily={FONTS.mono} fontSize={20} fontWeight={700} fill={EDITORIAL.oxidizedBrass}>60 HZ AC VOLTAGE PHASE ALIGNMENT</text>
            <line x1={32} y1={205} x2={698} y2={205} stroke="rgba(244,241,234,0.24)" strokeWidth={2} />
            <polyline points={buildWave(32, 666, 205, 92, 0)} fill="none" stroke={EDITORIAL.boneWhite} strokeWidth={5} />
            <polyline points={buildWave(32, 666, 205, 92, phaseRad)} fill="none" stroke={breakerClosed ? EDITORIAL.oxidizedBrass : "#EF4444"} strokeWidth={5} strokeDasharray={breakerClosed ? undefined : "12 8"} />
            <rect x={32} y={325} width={666} height={54} rx={8} fill={breakerClosed ? EDITORIAL.oxidizedBrass : EDITORIAL.signalCrimson} />
            <text x={365} y={358} textAnchor="middle" fontFamily={FONTS.mono} fontSize={18} fontWeight={700} fill={breakerClosed ? "#111318" : "#FFFFFF"}>
              {breakerClosed ? "BREAKER CLOSED • ISLANDS MERGED AT 60 HZ" : isLock ? "APPROACHING ±10° SYNC WINDOW..." : "OPPOSING VOLTAGE SURGE • SHAFT SHEAR"}
            </text>
          </g>
        ) : (
          <g transform="translate(650, 96)">
            <rect x={0} y={0} width={850} height={510} rx={16} fill="#0E2440" stroke="rgba(244,241,234,0.28)" strokeWidth={2.5} />
            <text x={38} y={52} fontFamily={FONTS.mono} fontSize={19} fontWeight={700} fill={EDITORIAL.oxidizedBrass} letterSpacing={2}>
              ISLAND A (WHITE) VS ISLAND B ({breakerClosed ? "LOCKED BRASS" : "DRIFTING RED"})
            </text>
            <line x1={38} y1={245} x2={812} y2={245} stroke="rgba(244,241,234,0.24)" strokeWidth={2} />
            <polyline points={buildWave(38, 774, 245, 118, 0)} fill="none" stroke={EDITORIAL.boneWhite} strokeWidth={6} />
            <polyline points={buildWave(38, 774, 245, 118, phaseRad)} fill="none" stroke={breakerClosed ? EDITORIAL.oxidizedBrass : "#EF4444"} strokeWidth={6} strokeDasharray={breakerClosed ? undefined : "14 8"} />
            <rect x={38} y={405} width={774} height={68} rx={10} fill={breakerClosed ? EDITORIAL.oxidizedBrass : EDITORIAL.signalCrimson} />
            <text x={425} y={446} textAnchor="middle" fontFamily={FONTS.mono} fontSize={19} fontWeight={700} fill={breakerClosed ? "#111318" : "#FFFFFF"}>
              {breakerClosed
                ? "TIE BREAKER CLOSED • CONTINENTAL GRID LOCKED AT 60.00 HZ"
                : isLock
                  ? "TUNING GOVERNOR -> CLOSING INSIDE ±10° (< 0.46 MS)"
                  : "45° PHASE ERROR -> MASSIVE SHORT-CIRCUIT TORQUE SPIKE"}
            </text>
          </g>
        )}
      </svg>
    </SimShell>
  );
};

/**
 * Simulator 4 — 5x Cold Load Pickup Surge & Grid-Forming Inverter vs Grid-Following (`Museum Paper #F4F1EA`).
 */
export const ColdLoadInrushInverterSim: React.FC<{
  mode: "cold_load_pickup" | "grid_forming_bess";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(60, durationInFrames - 18)], [0, 1], CLAMP);

  if (mode === "cold_load_pickup") {
    const barGrowth = interpolate(p, [0.08, 0.72], [0.15, 1.0], { ...CLAMP, easing: Easing.out(Easing.cubic) });
    const bars = [
      { label: "NORMAL CITY", sub: "33% DIVERSITY", mult: 1.0, color: EDITORIAL.blueprintNavy },
      { label: "COLD LOAD SURGE", sub: "100% MOTORS ON", mult: 5.0, color: EDITORIAL.signalCrimson },
      { label: "5 MW BLOCK STEPS", sub: "SAFE RESTORE", mult: 1.25, color: EDITORIAL.oxidizedBrass },
    ];

    if (vertical) {
      return (
        <SimShell
          eyebrow="COLD LOAD PICKUP AVALANCHE"
          headline="WHY FULL RECONNECT CRASHES THE GRID"
          bgColor="#F4F1EA"
          inkColor={EDITORIAL.paperInk}
          accentColor={EDITORIAL.signalCrimson}
          vertical
        >
          <svg viewBox="0 0 820 960" style={{ width: "100%", height: "100%" }}>
            {bars.map((b, idx) => {
              const y = 70 + idx * 240;
              const bw = Math.max(64, Math.round((b.mult / 5.0) * 630 * barGrowth));
              const fitsInside = bw >= 310;
              return (
                <g key={b.label} transform={`translate(50, ${y})`}>
                  <text x={0} y={36} fontFamily={FONTS.condensed} fontSize={44} fontWeight={700} fill={EDITORIAL.paperInk}>{b.label}</text>
                  <text x={720} y={36} textAnchor="end" fontFamily={FONTS.mono} fontSize={22} fontWeight={700} fill={b.color}>{b.sub}</text>
                  <rect x={0} y={58} width={720} height={82} rx={10} fill="#E2DFD7" />
                  <rect x={0} y={58} width={bw} height={82} rx={10} fill={b.color} />
                  <text
                    x={fitsInside ? 24 : bw + 22}
                    y={112}
                    fontFamily={FONTS.condensed}
                    fontSize={42}
                    fontWeight={700}
                    fill={fitsInside ? "#FFFFFF" : EDITORIAL.paperInk}
                  >
                    {b.mult.toFixed(1)}X CURRENT
                  </text>
                </g>
              );
            })}
            <rect x={50} y={805} width={720} height={110} rx={12} fill={EDITORIAL.blueprintNavy} />
            <text x={410} y={850} textAnchor="middle" fontFamily={FONTS.mono} fontSize={21} fontWeight={700} fill={EDITORIAL.oxidizedBrass}>
              FRIDGES + ACS + HEATERS SLAM ON AT ONCE
            </text>
            <text x={410} y={886} textAnchor="middle" fontFamily={FONTS.mono} fontSize={19} fontWeight={700} fill={EDITORIAL.boneWhite}>
              RECONNECT IN 5 MW SLICES TO HOLD 60 HZ
            </text>
          </svg>
        </SimShell>
      );
    }

    return (
      <SimShell
        eyebrow="LOSS OF APPLIANCE DIVERSITY AFTER BLACKOUT"
        headline="COLD LOAD PICKUP: UP TO 5X INRUSH CURRENT"
        bgColor="#F4F1EA"
        inkColor={EDITORIAL.paperInk}
        accentColor={EDITORIAL.signalCrimson}
      >
        <svg viewBox="0 0 1560 720" style={{ width: "100%", height: "100%" }}>
          {bars.map((b, idx) => {
            const y = 72 + idx * 172;
            const bw = Math.max(84, Math.round((b.mult / 5.0) * 1020 * barGrowth));
            const fitsInside = bw >= 360;
            return (
              <g key={b.label} transform={`translate(70, ${y})`}>
                <text x={0} y={40} fontFamily={FONTS.condensed} fontSize={42} fontWeight={700} fill={EDITORIAL.paperInk}>{b.label}</text>
                <text x={0} y={76} fontFamily={FONTS.mono} fontSize={19} fontWeight={700} fill={b.color}>{b.sub}</text>
                <rect x={360} y={12} width={1060} height={88} rx={10} fill="#E2DFD7" />
                <rect x={360} y={12} width={bw} height={88} rx={10} fill={b.color} />
                <text
                  x={fitsInside ? 392 : 360 + bw + 24}
                  y={70}
                  fontFamily={FONTS.condensed}
                  fontSize={44}
                  fontWeight={700}
                  fill={fitsInside ? "#FFFFFF" : EDITORIAL.paperInk}
                >
                  {b.mult.toFixed(1)}X PEAK LOAD
                </text>
              </g>
            );
          })}

          <rect x={70} y={596} width={1420} height={92} rx={10} fill={EDITORIAL.blueprintNavy} />
          <text x={780} y={650} textAnchor="middle" fontFamily={FONTS.mono} fontSize={21} fontWeight={700} fill={EDITORIAL.boneWhite}>
            SURGICAL 5 MW FEEDER BLOCKS KEEP NEWBORN BLACK-START ISLANDS ABOVE 59.5 HZ
          </text>
        </svg>
      </SimShell>
    );
  }

  // `grid_forming_bess`: Grid-Following vs Grid-Forming Inverter + Synchronous Condenser
  const wavePath = (xStart: number, w: number, yMid: number, amp: number, deadAfterHalf: boolean) => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const f = i / 60;
      const x = xStart + f * w;
      const a = deadAfterHalf && f > 0.48 ? 0 : amp;
      const y = yMid - Math.sin(f * Math.PI * 6 - frame * 0.16) * a;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  return (
    <SimShell
      eyebrow="SOLVING THE LOW-INERTIA CRISIS"
      headline="GRID-FOLLOWING VS GRID-FORMING SYNTHETIC INERTIA"
      bgColor="#F4F1EA"
      inkColor={EDITORIAL.paperInk}
      accentColor={EDITORIAL.blueprintNavy}
      vertical={vertical}
    >
      <svg viewBox={vertical ? "0 0 820 960" : "0 0 1560 720"} style={{ width: "100%", height: "100%" }}>
        {/* Left / Top Card: Grid-Following Fails */}
        <g transform={vertical ? "translate(45, 36)" : "translate(60, 60)"}>
          <rect x={0} y={0} width={vertical ? 730 : 690} height={vertical ? 410 : 590} rx={16} fill="#FFFFFF" stroke={EDITORIAL.signalCrimson} strokeWidth={4} />
          <text x={36} y={56} fontFamily={FONTS.mono} fontSize={20} fontWeight={700} fill={EDITORIAL.signalCrimson} letterSpacing={2}>STANDARD SOLAR / WIND</text>
          <text x={36} y={114} fontFamily={FONTS.condensed} fontSize={54} fontWeight={700} fill={EDITORIAL.paperInk}>GRID-FOLLOWING</text>
          <polyline points={wavePath(36, vertical ? 658 : 618, vertical ? 225 : 290, 56, true)} fill="none" stroke={EDITORIAL.signalCrimson} strokeWidth={6} />
          <line x1={36 + (vertical ? 658 : 618) * 0.48} y1={vertical ? 150 : 195} x2={36 + (vertical ? 658 : 618) * 0.48} y2={vertical ? 295 : 385} stroke={EDITORIAL.signalCrimson} strokeWidth={3} strokeDasharray="8 6" />
          <text x={36} y={vertical ? 344 : 465} fontFamily={FONTS.mono} fontSize={20} fontWeight={700} fill={EDITORIAL.signalCrimson}>COPIES EXTERNAL WAVE -&gt; TRIPS AT 0 HZ</text>
          <text x={36} y={vertical ? 380 : 510} fontFamily={FONTS.mono} fontSize={18} fontWeight={700} fill="#475569">CONTRIBUTES 0.0 SEC PHYSICAL INERTIA</text>
        </g>

        {/* Right / Bottom Card: Grid-Forming + Synchronous Condenser */}
        <g transform={vertical ? "translate(45, 488)" : "translate(810, 60)"}>
          <rect x={0} y={0} width={vertical ? 730 : 690} height={vertical ? 430 : 590} rx={16} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.oxidizedBrass} strokeWidth={4} />
          <text x={36} y={56} fontFamily={FONTS.mono} fontSize={17} fontWeight={700} fill={EDITORIAL.oxidizedBrass} letterSpacing={1.4}>KAPOLEI 185 MW (135 MW GFM) • DALRYMPLE 30 MW</text>
          <text x={36} y={114} fontFamily={FONTS.condensed} fontSize={54} fontWeight={700} fill={EDITORIAL.boneWhite}>GRID-FORMING BESS</text>
          <polyline points={wavePath(36, vertical ? 658 : 618, vertical ? 225 : 290, 56, false)} fill="none" stroke={EDITORIAL.oxidizedBrass} strokeWidth={6} />
          <text x={36} y={vertical ? 346 : 465} fontFamily={FONTS.mono} fontSize={20} fontWeight={700} fill={EDITORIAL.oxidizedBrass}>CREATES OWN 60 HZ WAVE IN 250 MS</text>
          <text x={36} y={vertical ? 386 : 510} fontFamily={FONTS.mono} fontSize={18} fontWeight={700} fill="#E2E8F0">+ 100-TON SYNCHRONOUS CONDENSER FLYWHEELS</text>
        </g>
      </svg>
    </SimShell>
  );
};
