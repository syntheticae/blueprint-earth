import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BlueprintMechanismBeat,
  CalloutTag,
  DimensionLine,
  DrawOnPath,
  ForceVector,
  MechanismPanel,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * Sim 1 — Cast-Iron S-Cam Brake Drum Thermal Expansion & Pushrod Stroke Wall (Ch02 + Short1).
 * Shows radial iron drum growth (+1.0 cm pushrod demand at 315°C) hitting the 5.0 cm Type-30 limit.
 */
export const BrakeDrumFadeSim: React.FC<{
  mode?: "thermal_fade" | "normal";
  vertical?: boolean;
}> = ({ mode = "thermal_fade", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(24, Math.round(durationInFrames * 0.78))], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const fade = mode === "thermal_fade";
  const tempC = fade ? Math.round(90 + t * 225) : 95;
  const drumGrowPx = fade ? t * 22 : 2;
  const strokeCm = fade ? Number((3.7 + t * 1.35).toFixed(1)) : 3.2;
  const hitWall = fade && strokeCm >= 5.0;
  const camAngle = fade ? 12 + t * 34 : 16;

  return (
    <BlueprintMechanismBeat
      drawingNumber="DWG 17-01 // DRUM FADE"
      eyebrow="S-CAM AIR BRAKE MECHANICS"
      headline={fade ? "WHEN THE DRUM OUTGROWS THE SHOE" : "COLD CAST-IRON DRUM GRIP"}
      vertical={vertical}
      overlays={
        !vertical && fade ? (
          <CalloutTag
            anchorX={570}
            anchorY={520}
            boxX={810}
            boxY={380}
            text="315°C VAPOR GAP + RADIAL GROWTH"
            accent
            startFrame={16}
            durFrames={16}
          />
        ) : undefined
      }
      mechanismPanel={
        !vertical ? (
          <MechanismPanel
            eyebrow={hitWall ? "STROKE LIMIT EXCEEDED" : "THERMAL LOAD"}
            title="TYPE-30 AIR CHAMBER"
            position="bottom-right"
            accent={hitWall}
            metrics={[
              { label: "DRUM TEMP", value: `${tempC}°C`, accent: tempC >= 260 },
              { label: "PUSHROD STROKE", value: `${Math.min(5.0, strokeCm).toFixed(1)} / 5.0 CM`, accent: hitWall },
              { label: "SHOE FRICTION", value: fade ? `${Math.round(42 - t * 28)}%` : "42%", accent: hitWall },
            ]}
          />
        ) : undefined
      }
    >
      <svg
        viewBox={vertical ? "0 0 820 860" : "0 0 1240 620"}
        style={{ width: "100%", height: "100%" }}
      >
        {/* Expanding outer cast-iron drum */}
        <g transform={vertical ? "translate(410, 270)" : "translate(350, 315)"}>
          {/* Reference cold drum radius (dashed bone-white) */}
          <circle cx={0} cy={0} r={168} fill="none" stroke={V10_COLORS.lineMuted} strokeWidth={2} strokeDasharray="8 8" />
          {/* Expanding heated iron drum */}
          <circle
            cx={0}
            cy={0}
            r={168 + drumGrowPx}
            fill="rgba(22,58,102,0.48)"
            stroke={fade && t > 0.45 ? V10_COLORS.crimson : V10_COLORS.line}
            strokeWidth={8}
          />
          <circle cx={0} cy={0} r={186 + drumGrowPx} fill="none" stroke={V10_COLORS.line} strokeWidth={2.5} />

          {/* Left & right curved friction shoes pushed outward by S-cam */}
          <path
            d={`M ${-124 - t * 10} -106 A 150 150 0 0 0 ${-124 - t * 10} 106`}
            fill="none"
            stroke={V10_COLORS.brass}
            strokeWidth={22}
            strokeLinecap="round"
          />
          <path
            d={`M ${124 + t * 10} -106 A 150 150 0 0 1 ${124 + t * 10} 106`}
            fill="none"
            stroke={V10_COLORS.brass}
            strokeWidth={22}
            strokeLinecap="round"
          />

          {/* Vapor outgassing gap indicator when heated */}
          {fade && t > 0.35 && (
            <>
              <circle cx={-155} cy={-44} r={5} fill={V10_COLORS.crimsonText} />
              <circle cx={-158} cy={12} r={4} fill={V10_COLORS.crimsonText} />
              <circle cx={156} cy={-26} r={5} fill={V10_COLORS.crimsonText} />
              <circle cx={154} cy={38} r={4} fill={V10_COLORS.crimsonText} />
            </>
          )}

          {/* Rotating S-cam at bottom */}
          <g transform={`translate(0, 108) rotate(${camAngle})`}>
            <rect x={-28} y={-14} width={56} height={28} rx={12} fill={V10_COLORS.line} />
            <circle cx={0} cy={0} r={7} fill={V10_COLORS.paperEdge} />
          </g>
          {/* Anchor pin at top */}
          <circle cx={0} cy={-108} r={14} fill={V10_COLORS.lineMuted} stroke={V10_COLORS.line} strokeWidth={2.5} />
          {/* Axle center */}
          <circle cx={0} cy={0} r={34} fill={V10_COLORS.paperEdge} stroke={V10_COLORS.line} strokeWidth={2.5} />
          <text x={0} y={6} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={18} fontWeight={700} fill={V10_COLORS.line}>
            {tempC}°C
          </text>
          <text
            x={0}
            y={224}
            textAnchor="middle"
            fontFamily={V10_FONTS.mono}
            fontSize={16}
            fill={fade ? V10_COLORS.crimsonText : V10_COLORS.brass}
            letterSpacing="0.08em"
          >
            {fade ? "CAST-IRON DRUM EXPANDS OUTWARD" : "NOMINAL SHOE CONTACT"}
          </text>
        </g>

        {/* Right / Bottom: Pushrod Stroke Travel Meter (5.0 cm federal hard wall!) */}
        <g transform={vertical ? "translate(70, 560)" : "translate(680, 120)"}>
          <rect
            x={0}
            y={0}
            width={vertical ? 680 : 510}
            height={vertical ? 245 : 230}
            fill={V10_COLORS.boxBg}
            stroke={hitWall ? V10_COLORS.crimson : V10_COLORS.lineMuted}
            strokeWidth={2}
          />
          <text x={28} y={40} fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass} letterSpacing="0.08em">
            AIR CHAMBER PUSHROD TRAVEL
          </text>
          {/* Stroke rail */}
          <rect x={28} y={82} width={vertical ? 560 : 410} height={36} fill="rgba(244,241,234,0.12)" stroke={V10_COLORS.lineMuted} strokeWidth={1.5} />
          {/* Moving piston rod */}
          <rect
            x={28}
            y={82}
            width={Math.min(1, strokeCm / 5.0) * (vertical ? 560 : 410)}
            height={36}
            fill={hitWall ? V10_COLORS.crimson : V10_COLORS.brass}
          />
          {/* 5.0 cm steel wall marker */}
          <line
            x1={28 + (vertical ? 560 : 410)}
            y1={64}
            x2={28 + (vertical ? 560 : 410)}
            y2={136}
            stroke={V10_COLORS.crimson}
            strokeWidth={5}
          />
          <text x={28} y={156} fontFamily={V10_FONTS.mono} fontSize={16} fill={V10_COLORS.lineMuted}>
            0 CM
          </text>
          <text
            x={28 + (vertical ? 560 : 410)}
            y={156}
            textAnchor="end"
            fontFamily={V10_FONTS.mono}
            fontSize={16}
            fontWeight={700}
            fill={V10_COLORS.crimsonText}
          >
            5.0 CM HARD STOP
          </text>
          <text
            x={28}
            y={204}
            fontFamily={V10_FONTS.condensed}
            fontSize={31}
            fontWeight={700}
            fill={hitWall ? V10_COLORS.crimsonText : V10_COLORS.line}
          >
            {hitWall
              ? "BOTTOMED OUT — ZERO EXTRA FORCE"
              : fade
                ? `STROKE: ${Math.min(5.0, strokeCm).toFixed(1)} CM (+1.0 CM HEAT)`
                : `STROKE: ${strokeCm.toFixed(1)} CM (1.8 CM RESERVE)`}
          </text>
        </g>
      </svg>
    </BlueprintMechanismBeat>
  );
};

/**
 * Sim 2 — Jagged Crushed Rock Force-Chain Lock vs Smooth Rounded River Pea Gravel (Ch03 + Short2).
 */
export const GranularInterlockSim: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(20, Math.round(durationInFrames * 0.8))], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  const leftWheelX = 110 + t * 255;
  const rightWheelX = 110 + t * 220;
  const rightSinkY = t * 72;

  return (
    <BlueprintMechanismBeat
      drawingNumber="DWG 17-02 // GRANULAR SHEAR"
      eyebrow="PARTICLE GEOMETRY COMPARISON"
      headline="WHY SHARP ROCK LOCKS AND PEBBLES FLOW"
      vertical={vertical}
    >
      <svg viewBox={vertical ? "0 0 820 880" : "0 0 1240 600"} style={{ width: "100%", height: "100%" }}>
        {/* PANEL A: Jagged Crushed Quarry Rock (locks solid -> tire skims across top!) */}
        <g transform={vertical ? "translate(40, 20)" : "translate(20, 30)"}>
          <rect x={0} y={0} width={vertical ? 740 : 570} height={vertical ? 390 : 510} fill={V10_COLORS.boxBg} stroke={V10_COLORS.crimson} strokeWidth={2.5} />
          <text x={24} y={36} fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.crimsonText}>
            CRUSHED QUARRY ROCK (JAGGED)
          </text>
          <text x={24} y={84} fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill={V10_COLORS.line}>
            R = 0.05 • TIRES SKIM ON CRUST
          </text>

          {/* Angular interlocking polygonal rocks */}
          {Array.from({ length: 24 }, (_, i) => {
            const c = i % 8;
            const r = Math.floor(i / 8);
            const x = 44 + c * (vertical ? 82 : 62) + (r % 2) * 18;
            const y = (vertical ? 245 : 315) + r * 44;
            const locked = Math.abs(x - leftWheelX) < 110;
            return (
              <polygon
                key={i}
                points={`${x - 22},${y + 12} ${x - 8},${y - 16} ${x + 18},${y - 10} ${x + 24},${y + 14} ${x + 2},${y + 20}`}
                fill={locked ? V10_COLORS.crimsonGlow : "rgba(244,241,234,0.12)"}
                stroke={locked ? V10_COLORS.crimson : V10_COLORS.lineMuted}
                strokeWidth={locked ? 2.5 : 1.5}
              />
            );
          })}

          {/* Skimming tire stays shallow on surface */}
          <g transform={`translate(${leftWheelX}, ${vertical ? 195 : 262})`}>
            <circle cx={0} cy={0} r={46} fill={V10_COLORS.paperEdge} stroke={V10_COLORS.line} strokeWidth={4} />
            <circle cx={0} cy={0} r={16} fill={V10_COLORS.lineMuted} />
          </g>
          <ForceVector x1={leftWheelX - 30} y1={vertical ? 128 : 184} x2={leftWheelX + 68} y2={vertical ? 128 : 184} label="SKIPS OVER" accent startFrame={6} />
          <text x={24} y={vertical ? 368 : 484} fontFamily={V10_FONTS.mono} fontSize={16} fill={V10_COLORS.crimsonText}>
            SHARP CORNERS JAM INTO RIGID FORCE CHAINS
          </text>
        </g>

        {/* PANEL B: Rounded River Pea Gravel (smooth spheres part like fluid -> 50 cm deep plunge!) */}
        <g transform={vertical ? "translate(40, 445)" : "translate(630, 30)"}>
          <rect x={0} y={0} width={vertical ? 740 : 570} height={vertical ? 405 : 510} fill={V10_COLORS.boxBg} stroke={V10_COLORS.brass} strokeWidth={2.5} />
          <text x={24} y={36} fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={700} fill={V10_COLORS.brass}>
            ROUNDED RIVER PEA GRAVEL (10-19 MM)
          </text>
          <text x={24} y={84} fontFamily={V10_FONTS.condensed} fontSize={34} fontWeight={700} fill={V10_COLORS.line}>
            R = 0.25 • 5× HIGHER DRAG
          </text>

          {/* Smooth circular marble-like river pebbles parting around plunging wheel */}
          {Array.from({ length: 27 }, (_, i) => {
            const c = i % 9;
            const r = Math.floor(i / 9);
            const bx = 42 + c * (vertical ? 74 : 56) + (r % 2) * 16;
            const by = (vertical ? 245 : 315) + r * 42;
            const dx = bx - rightWheelX;
            const pushed = dx > -30 && dx < 95 && r <= 1;
            return (
              <circle
                key={i}
                cx={bx + (pushed ? t * 28 : 0)}
                cy={by - (pushed ? t * 34 : 0)}
                r={15}
                fill={pushed ? "rgba(200,155,84,0.34)" : "rgba(244,241,234,0.16)"}
                stroke={pushed ? V10_COLORS.brass : V10_COLORS.line}
                strokeWidth={pushed ? 2.5 : 1.5}
              />
            );
          })}

          {/* Deeply sunken tire */}
          <g transform={`translate(${rightWheelX}, ${(vertical ? 195 : 262) + rightSinkY})`}>
            <circle cx={0} cy={0} r={46} fill={V10_COLORS.paperEdge} stroke={V10_COLORS.brass} strokeWidth={4} />
            <circle cx={0} cy={0} r={16} fill={V10_COLORS.brass} />
          </g>
          <ForceVector x1={rightWheelX + 110} y1={vertical ? 136 : 186} x2={rightWheelX + 26} y2={vertical ? 136 : 186} label="BOW WAVE" startFrame={10} />
          <text x={24} y={vertical ? 382 : 484} fontFamily={V10_FONTS.mono} fontSize={16} fill={V10_COLORS.brass}>
            ROUND PEBBLES ROLL LIKE MARBLES — TIRE SINKS 50 CM
          </text>
        </g>
      </svg>
    </BlueprintMechanismBeat>
  );
};

/**
 * Sim 3 — Tapered Pea-Gravel Bed (75 mm -> 1,000 mm) & Continuous Bow-Wave Energy Drain (Ch04 + Short2).
 */
export const PeaGravelBowWaveSim: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(24, Math.round(durationInFrames * 0.85))], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const speedKmh = Math.round(130 * (1 - t));
  const distM = Math.round(t * 188);
  const wheelX = 160 + t * (vertical ? 330 : 740);
  const sinkPx = 12 + Math.min(1, t * 2.2) * 58;

  return (
    <BlueprintMechanismBeat
      drawingNumber="DWG 17-03 // BOW WAVE"
      eyebrow="AASHTO TAPERED ARRESTER BED"
      headline="SHOVELING TONS OF STONE AT HALF A G"
      vertical={vertical}
      mechanismPanel={
        !vertical ? (
          <MechanismPanel
            eyebrow="STOPPING EQUATION"
            title="L = V² / 254(R + G)"
            position="top-right"
            metrics={[
              { label: "LIVE SPEED", value: `${speedKmh} KM/H`, accent: speedKmh > 60 },
              { label: "DISTANCE", value: `${distM} / 188 M` },
              { label: "DECELERATION", value: "0.35 - 0.50 G" },
            ]}
          />
        ) : undefined
      }
    >
      <svg viewBox={vertical ? "0 0 820 820" : "0 0 1240 580"} style={{ width: "100%", height: "100%" }}>
        {/* Tapered trough floor: 75mm entry lip (left) down to 1,000mm deep bed (right) */}
        <DrawOnPath
          d={
            vertical
              ? "M 40 430 L 140 430 L 220 550 L 780 550 L 780 410 L 140 430 Z"
              : "M 40 360 L 180 360 L 320 490 L 1180 490 L 1180 330 L 180 360 Z"
          }
          startFrame={0}
          durFrames={22}
          weight="standard"
          fill="rgba(22,58,102,0.58)"
          color={V10_COLORS.line}
        />

        {/* Animated flying pebble arc ahead of sinking wheel */}
        {Array.from({ length: 12 }, (_, i) => {
          const arcT = (t * 2.4 + i * 0.17) % 1;
          const px = wheelX + 44 + arcT * 110;
          const py = (vertical ? 420 : 345) - Math.sin(arcT * Math.PI) * 95 + (i % 3) * 14;
          return (
            <circle
              key={i}
              cx={px}
              cy={py}
              r={5.5}
              fill={V10_COLORS.brass}
              opacity={speedKmh > 10 ? 0.9 : 0.25}
            />
          );
        })}

        {/* Heavy sinking dual tire + axle strut */}
        <g transform={`translate(${wheelX}, ${(vertical ? 385 : 312) + sinkPx})`}>
          <line x1={0} y1={-92} x2={0} y2={0} stroke={V10_COLORS.line} strokeWidth={6} />
          <rect x={-70} y={-110} width={140} height={24} fill="rgba(22,58,102,0.9)" stroke={V10_COLORS.line} strokeWidth={2.5} />
          <circle cx={0} cy={0} r={54} fill={V10_COLORS.paperEdge} stroke={V10_COLORS.line} strokeWidth={5} />
          <circle cx={0} cy={0} r={22} fill={V10_COLORS.brass} />
        </g>

        {/* Dimensions & Force Vectors positioned cleanly away from tire & trough wall */}
        <DimensionLine
          x1={vertical ? 140 : 175}
          y1={vertical ? 568 : 515}
          x2={vertical ? 290 : 340}
          y2={vertical ? 568 : 515}
          label="75 MM ENTRY LIP"
          offset={24}
          startFrame={8}
        />
        <DimensionLine
          x1={vertical ? 755 : 1140}
          y1={vertical ? 410 : 330}
          x2={vertical ? 755 : 1140}
          y2={vertical ? 550 : 490}
          label="1.0 M DEEP"
          offset={vertical ? 88 : 94}
          startFrame={12}
        />
        <ForceVector
          x1={Math.min(vertical ? 680 : 1060, wheelX + 135)}
          y1={vertical ? 232 : 210}
          x2={Math.min(vertical ? 580 : 960, wheelX + 35)}
          y2={vertical ? 232 : 210}
          label="25% ROLLING DRAG"
          accent
          startFrame={10}
        />

        {/* Vertical telemetry footer strip */}
        {vertical && (
          <g transform="translate(50, 625)">
            <rect x={0} y={0} width={720} height={146} fill={V10_COLORS.boxBg} stroke={V10_COLORS.brass} strokeWidth={2} />
            <text x={32} y={50} fontFamily={V10_FONTS.mono} fontSize={20} fill={V10_COLORS.brass}>
              SPEED: {speedKmh} KM/H  •  DISTANCE: {distM} M
            </text>
            <text x={32} y={108} fontFamily={V10_FONTS.condensed} fontSize={44} fontWeight={700} fill={V10_COLORS.line}>
              0.45 G SAFE HALT — ZERO ROLLBACK
            </text>
          </g>
        )}
      </svg>
    </BlueprintMechanismBeat>
  );
};

/**
 * Sim 4 — Dragnet Coiled Steel-Tape S-Pin Energy Absorber (Ch05).
 */
export const SteelTapeBenderSim: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(24, Math.round(durationInFrames * 0.85))], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const dashShift = -t * 280;

  return (
    <BlueprintMechanismBeat
      drawingNumber="DWG 17-04 // DRAGNET"
      eyebrow="PLASTIC METAL DEFORMATION"
      headline="BENDING SOLID STEEL TO STOP IN 150 METERS"
      vertical={vertical}
      overlays={
        !vertical ? (
          <CalloutTag
            anchorX={960}
            anchorY={535}
            boxX={1160}
            boxY={385}
            text="CONSTANT PLASTIC YIELD FORCE"
            accent
            startFrame={14}
            durFrames={16}
          />
        ) : undefined
      }
      mechanismPanel={
        !vertical ? (
          <MechanismPanel
            eyebrow="TETON PASS / AVON MTN"
            title="STEEL CATCH-NET SPECS"
            position="bottom-left"
            metrics={[
              { label: "NET BARRIERS", value: "8 TO 10 NETS" },
              { label: "STOPPING LANE", value: "150 M (1/3 GRAVEL)", accent: true },
              { label: "RESET TIME", value: "SWAP CARTRIDGE" },
            ]}
          />
        ) : undefined
      }
    >
      <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
        {/* Left: Coiled alloy steel tape spool */}
        <circle cx={210} cy={280} r={108 - t * 18} fill="rgba(22,58,102,0.72)" stroke={V10_COLORS.brass} strokeWidth={6} />
        <circle cx={210} cy={280} r={74 - t * 10} fill="none" stroke={V10_COLORS.lineMuted} strokeWidth={3} />
        <circle cx={210} cy={280} r={34} fill={V10_COLORS.paperEdge} stroke={V10_COLORS.line} strokeWidth={3} />
        <text x={210} y={425} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={16} fill={V10_COLORS.brass}>
          COILED ALLOY STEEL SPOOL
        </text>

        {/* Energy absorber housing box */}
        <rect x={370} y={135} width={540} height={290} fill={V10_COLORS.boxBg} stroke={V10_COLORS.line} strokeWidth={2.5} />

        {/* S-curve steel ribbon weaving through 5 staggered bending pins */}
        <path
          d="M 290 220 L 420 220 C 460 220, 470 335, 515 335 C 560 335, 575 210, 620 210 C 665 210, 680 335, 725 335 C 770 335, 785 210, 830 210 L 1065 210"
          fill="none"
          stroke={V10_COLORS.crimson}
          strokeWidth={14}
          strokeLinecap="round"
        />
        <path
          d="M 290 220 L 420 220 C 460 220, 470 335, 515 335 C 560 335, 575 210, 620 210 C 665 210, 680 335, 725 335 C 770 335, 785 210, 830 210 L 1065 210"
          fill="none"
          stroke={V10_COLORS.line}
          strokeWidth={3}
          strokeDasharray="18 16"
          strokeDashoffset={dashShift}
        />

        {/* 5 staggered heavy steel bending pins */}
        {[
          [425, 252],
          [515, 298],
          [620, 246],
          [725, 298],
          [830, 246],
        ].map(([px, py], i) => (
          <g key={i}>
            <circle cx={px} cy={py} r={22} fill={V10_COLORS.paperEdge} stroke={V10_COLORS.line} strokeWidth={3.5} />
            <circle cx={px} cy={py} r={7} fill={i % 2 === 1 ? V10_COLORS.crimson : V10_COLORS.brass} />
          </g>
        ))}

        {/* Right cable pull vector kept cleanly inside right safe margin */}
        <ForceVector x1={925} y1={262} x2={1060} y2={262} label="CABLE PULL" accent startFrame={8} />
        <DimensionLine x1={370} y1={108} x2={910} y2={108} label="STAGGERED STEEL BENDING PINS" offset={-22} startFrame={6} />
      </svg>
    </BlueprintMechanismBeat>
  );
};

/**
 * Sim 5 — FAA EMAS Crushable Cellular Concrete Runway Block Bed (Ch06 + Short2).
 */
export const EmasCellularCrushSim: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(24, Math.round(durationInFrames * 0.85))], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const wheelX = 180 + t * 720;
  const speedKt = Math.round(70 * (1 - t));

  return (
    <BlueprintMechanismBeat
      drawingNumber="DWG 17-05 // FAA EMAS"
      eyebrow="AVIATION CELLULAR CONCRETE"
      headline="3,000 CRUSHABLE BLOCKS CATCH OVERRUNNING JETS"
      vertical={vertical}
      mechanismPanel={
        !vertical ? (
          <MechanismPanel
            eyebrow="FAA RECORD (DEC 2026)"
            title="PROVEN RUNWAY SAVES"
            position="top-right"
            metrics={[
              { label: "U.S. RUNWAY ENDS", value: "121 BEDS (70 AIRPORTS)" },
              { label: "AIRCRAFT CAUGHT", value: "26 PLANES", accent: true },
              { label: "LIVES PROTECTED", value: "497 PEOPLE", accent: true },
            ]}
          />
        ) : undefined
      }
    >
      <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
        {/* Runway concrete slab beneath EMAS bed */}
        <rect x={60} y={445} width={1120} height={36} fill="rgba(22,58,102,0.85)" stroke={V10_COLORS.line} strokeWidth={2.5} />

        {/* Row of cellular concrete blocks: crushed into flat rubble behind wheel, intact tall blocks ahead! */}
        {Array.from({ length: 16 }, (_, idx) => {
          const bx = 95 + idx * 66;
          const crushed = bx + 30 < wheelX;
          const crushing = Math.abs(bx + 30 - wheelX) <= 38;
          const h = crushed ? 38 : crushing ? 72 : 138;
          return (
            <g key={idx}>
              <rect
                x={bx}
                y={445 - h}
                width={58}
                height={h}
                fill={crushing ? V10_COLORS.crimsonGlow : crushed ? "rgba(244,241,234,0.14)" : "rgba(22,58,102,0.56)"}
                stroke={crushing ? V10_COLORS.crimson : crushed ? V10_COLORS.lineMuted : V10_COLORS.line}
                strokeWidth={crushing ? 3 : 2}
              />
              {/* Microscopic air-void dots inside intact blocks */}
              {!crushed && (
                <>
                  <circle cx={bx + 18} cy={445 - h + 30} r={4} fill={V10_COLORS.lineMuted} />
                  <circle cx={bx + 40} cy={445 - h + 58} r={4} fill={V10_COLORS.lineMuted} />
                  <circle cx={bx + 22} cy={445 - h + 92} r={4} fill={V10_COLORS.lineMuted} />
                </>
              )}
            </g>
          );
        })}

        {/* Jetliner landing gear strut & bogie crushing smoothly through blocks */}
        <g transform={`translate(${wheelX}, 355)`}>
          <rect x={-16} y={-205} width={32} height={165} fill="#163A66" stroke={V10_COLORS.line} strokeWidth={3} />
          <line x1={-60} y1={-40} x2={60} y2={-40} stroke={V10_COLORS.brass} strokeWidth={8} />
          <circle cx={-48} cy={0} r={44} fill={V10_COLORS.paperEdge} stroke={V10_COLORS.line} strokeWidth={4.5} />
          <circle cx={48} cy={0} r={44} fill={V10_COLORS.paperEdge} stroke={V10_COLORS.line} strokeWidth={4.5} />
          <circle cx={-48} cy={0} r={16} fill={V10_COLORS.brass} />
          <circle cx={48} cy={0} r={16} fill={V10_COLORS.brass} />
        </g>

        {/* Crush drag vector & label cleanly above bogie (never intersects landing-gear tires or strut) */}
        <ForceVector
          x1={Math.min(1150, wheelX + 185)}
          y1={242}
          x2={Math.min(1065, wheelX + 82)}
          y2={242}
          label=""
          accent
          startFrame={8}
        />
        <text
          x={Math.min(1105, wheelX + 135)}
          y={214}
          textAnchor="middle"
          fontFamily={V10_FONTS.mono}
          fontSize={22}
          fontWeight={700}
          fill={V10_COLORS.crimsonText}
        >
          CRUSH DRAG
        </text>
        <DimensionLine x1={95} y1={505} x2={1145} y2={505} label={`120 M FRANGIBLE CELLULAR BED • ${speedKt} KT`} offset={22} startFrame={6} />
      </svg>
    </BlueprintMechanismBeat>
  );
};
