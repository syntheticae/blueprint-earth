import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import {
  DimensionLine,
  DrawOnPath,
  ForceVector,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
} from "../../components/v10";

/**
 * 1. HullBucklingPressureSim (Ch02):
 * Visualizes deep-ocean hydrostatic collapse & HY-100 ring-stiffened defense:
 * - "unstiffened_buckle": Unstiffened steel tube folding into 3-lobe elastic buckling at ~1/3 crush yield.
 * - "ring_stiffened": 50 mm HY-100 steel + welded internal T-frame rings (~1 m spacing) defeating buckling at 3.0 MPa.
 * - "elastic_shrink": Precision caliper comparing 13.000 m surface diameter vs 12.985 m (-15 mm) deep dive compression.
 */
export const HullBucklingPressureSim: React.FC<{
  mode?: "unstiffened_buckle" | "ring_stiffened" | "elastic_shrink";
  vertical?: boolean;
}> = ({ mode = "ring_stiffened", vertical = false }) => {
  const frame = useCurrentFrame();
  const reveal = interpolate(frame, [0, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const pulse = Math.sin(frame * 0.14) * 0.5 + 0.5;
  const buckleAmp = interpolate(frame, [10, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Build 3-lobe buckled cylinder closed SVG path around (cx, cy)
  const buildBucklePath = (cx: number, cy: number, rBase: number, amp: number): string => {
    const pts: string[] = [];
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const r = rBase + Math.cos(3 * a) * amp * rBase * 0.24 - amp * rBase * 0.08;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      pts.push(`${i === 0 ? "M" : "L"} ${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    return `${pts.join(" ")} Z`;
  };

  if (vertical) {
    return (
      <svg viewBox="0 0 860 980" style={{ width: "100%", height: "100%" }}>
        <rect x={44} y={32} width={664} height={54} rx={8} fill="rgba(10,31,58,0.88)" stroke="#7DD3FC" strokeWidth={2} />
        <SvgHaloText
          x={376}
          y={66}
          text={mode === "unstiffened_buckle" ? "ELASTIC LOBAR BUCKLING · ~1/3 YIELD" : "HY-100 RING-STIFFENED PRESSURE HULL"}
          fontSize={20}
          fill="#FFFFFF"
        />
        <circle cx={376} cy={410} r={190} fill="none" stroke="rgba(186,230,253,0.34)" strokeWidth={2} strokeDasharray="8 6" />
        {mode === "unstiffened_buckle" ? (
          <path
            d={buildBucklePath(376, 410, 178, buckleAmp)}
            fill="rgba(217,30,54,0.28)"
            stroke="#FCA5A5"
            strokeWidth={6}
          />
        ) : (
          <g>
            <circle cx={376} cy={410} r={182} fill="rgba(15,62,126,0.72)" stroke="#F8FAFD" strokeWidth={12} />
            <circle cx={376} cy={410} r={158} fill="none" stroke={V10_COLORS.brass} strokeWidth={8} strokeDasharray="24 8" />
            <SvgHaloText x={376} y={404} text="50 mm HY-100" fontSize={22} fill="#FFFFFF" />
            <SvgHaloText x={376} y={436} text="690 MPa YIELD" fontSize={16} fill="#F5C84B" />
          </g>
        )}
        <ForceVector x1={120} y1={410} x2={184} y2={410} label="" accent startFrame={6} />
        <ForceVector x1={632} y1={410} x2={568} y2={410} label="" accent startFrame={6} />
        <ForceVector x1={376} y1={154} x2={376} y2={218} label="" accent startFrame={6} />
        <ForceVector x1={376} y1={666} x2={376} y2={602} label="" accent startFrame={6} />
        <SvgLabelPill x={376} y={760} text="3.0 MPa AT 300 m DEPTH" subtext="300 METRIC TONS PER SQUARE METER" tone="crimson" fontSize={18} subFontSize={13} />
        <SvgLabelPill x={376} y={860} text={mode === "unstiffened_buckle" ? "UNSTIFFENED TUBE COLLAPSES" : "T-FRAME RIBS EVERY ~1 m"} subtext={mode === "unstiffened_buckle" ? "FOLDS INTO LOBES BEFORE STEEL YIELDS" : "HULL SHRINKS 15 mm ELASTICALLY"} tone="brass" fontSize={17} subFontSize={13} />
      </svg>
    );
  }

  if (mode === "elastic_shrink") {
    const shrinkPx = interpolate(frame, [12, 48], [0, 26], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    return (
      <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
        {/* Left: Surface Unloaded Cylinder (13.000 m) */}
        <rect x={44} y={36} width={544} height={476} rx={10} fill="rgba(10,31,58,0.68)" stroke="rgba(125,211,252,0.52)" strokeWidth={2} />
        <SvgHaloText x={316} y={76} text="SURFACE PATROL · 0 m · 100 kPa" fontSize={18} fill="#BAE6FD" />
        <circle cx={316} cy={272} r={136} fill="rgba(20,86,166,0.55)" stroke="#F8FAFD" strokeWidth={8} />
        <circle cx={316} cy={272} r={118} fill="none" stroke={V10_COLORS.brass} strokeWidth={4} strokeDasharray="16 6" />
        <SvgHaloText x={316} y={266} text="13.000 m" fontSize={28} fill="#FFFFFF" />
        <SvgHaloText x={316} y={298} text="UNCOMPRESSED DIAMETER" fontSize={13} fill="#BAE6FD" />
        <DimensionLine x1={180} y1={438} x2={452} y2={438} label="13.000 m BASELINE" side="below" offset={14} startFrame={6} />

        {/* Right: 300 m Deep Dive Elastic Compression (12.985 m = -15 mm) */}
        <rect x={652} y={36} width={544} height={476} rx={10} fill="rgba(10,31,58,0.78)" stroke={V10_COLORS.brass} strokeWidth={2.5} />
        <SvgHaloText x={924} y={76} text="DEEP PATROL · 300 m · 3.0 MPa" fontSize={18} fill="#F5C84B" />
        {/* Dashed ghost of surface diameter */}
        <circle cx={924} cy={272} r={136} fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth={2} strokeDasharray="8 6" />
        {/* Compressed inner steel hull */}
        <circle cx={924} cy={272} r={136 - shrinkPx} fill="rgba(217,155,38,0.22)" stroke={V10_COLORS.brass} strokeWidth={8} />
        <SvgHaloText x={924} y={266} text="12.985 m" fontSize={28} fill="#FFFFFF" />
        <SvgHaloText x={924} y={298} text="−15 mm ELASTIC SHRINK" fontSize={14} fill="#F5C84B" />

        {/* Inward radial pressure arrows (zero label on arrow!) */}
        <ForceVector x1={710} y1={272} x2={772} y2={272} label="" accent startFrame={10} />
        <ForceVector x1={1138} y1={272} x2={1076} y2={272} label="" accent startFrame={10} />
        <ForceVector x1={924} y1={98} x2={924} y2={132} label="" accent startFrame={10} />
        <ForceVector x1={924} y1={432} x2={924} y2={402} label="" accent startFrame={10} />
        <SvgLabelPill x={924} y={468} text="SPRINGS BACK ON ASCENT" subtext="STAYING INSIDE ELASTIC LIMIT" tone="cyan" fontSize={15} subFontSize={12} />
      </svg>
    );
  }

  // Side-by-side 16:9 comparison: Unstiffened Tube (Buckles at ~1/3) vs Ring-Stiffened HY-100 Cylinder (Survives 3.0 MPa)
  const isUnstiff = mode === "unstiffened_buckle";
  return (
    <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
      {/* Left Panel: Plain Unstiffened Pipe -> Elastic Lobar Buckling */}
      <rect
        x={38}
        y={34}
        width={554}
        height={492}
        rx={10}
        fill={isUnstiff ? "rgba(10,31,58,0.84)" : "rgba(10,31,58,0.58)"}
        stroke={isUnstiff ? "#D91E36" : "rgba(186,230,253,0.45)"}
        strokeWidth={isUnstiff ? 3 : 1.8}
      />
      <SvgHaloText x={315} y={74} text="UNSTIFFENED HOLLOW TUBE" fontSize={19} fill="#FFFFFF" />
      <circle cx={315} cy={272} r={126} fill="none" stroke="rgba(255,255,255,0.34)" strokeWidth={2} strokeDasharray="8 6" />
      <path
        d={buildBucklePath(315, 272, 122, isUnstiff ? buckleAmp : 0.92)}
        fill="rgba(217,30,54,0.32)"
        stroke="#FCA5A5"
        strokeWidth={6}
      />
      <ForceVector x1={116} y1={272} x2={176} y2={272} label="" accent startFrame={4} />
      <ForceVector x1={514} y1={272} x2={454} y2={272} label="" accent startFrame={4} />
      <ForceVector x1={315} y1={100} x2={315} y2={146} label="" accent startFrame={4} />
      <SvgLabelPill x={315} y={462} text="ELASTIC LOBAR BUCKLING" subtext="FAILS AT ~1/3 STEEL YIELD LOAD" tone="crimson" fontSize={16} subFontSize={12} />

      {/* Right Panel: Ring-Stiffened 50 mm HY-100 Steel Pressure Hull */}
      <rect
        x={648}
        y={34}
        width={554}
        height={492}
        rx={10}
        fill={!isUnstiff ? "rgba(10,31,58,0.86)" : "rgba(10,31,58,0.58)"}
        stroke={!isUnstiff ? V10_COLORS.brass : "rgba(186,230,253,0.45)"}
        strokeWidth={!isUnstiff ? 3 : 1.8}
      />
      <SvgHaloText x={925} y={74} text="HY-100 SHELL + T-FRAME RINGS" fontSize={19} fill="#F5C84B" />
      <circle cx={925} cy={272} r={128} fill="rgba(20,86,166,0.56)" stroke="#F8FAFD" strokeWidth={10} />
      {/* Internal T-Frame Ring Flange + Web */}
      <circle cx={925} cy={272} r={112} fill="none" stroke={V10_COLORS.brass} strokeWidth={7} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={idx}
            x1={925 + Math.cos(rad) * 112}
            y1={272 + Math.sin(rad) * 112}
            x2={925 + Math.cos(rad) * 124}
            y2={272 + Math.sin(rad) * 124}
            stroke={V10_COLORS.brass}
            strokeWidth={5}
          />
        );
      })}
      <SvgHaloText x={925} y={264} text="50 mm HY-100" fontSize={20} fill="#FFFFFF" />
      <SvgHaloText x={925} y={292} text="690 MPa YIELD" fontSize={15} fill="#F5C84B" />
      <ForceVector x1={726} y1={272} x2={786} y2={272} label="" startFrame={6} />
      <ForceVector x1={1124} y1={272} x2={1064} y2={272} label="" startFrame={6} />
      <ForceVector x1={925} y1={100} x2={925} y2={140} label="" startFrame={6} />
      <SvgLabelPill x={925} y={462} text="SURVIVES 3.0 MPa (300 t/m²)" subtext="SHORT ~1 m BAYS REFUSE TO FOLD" tone="brass" fontSize={16} subFontSize={12} />

      {/* Center VS Pulse Ring */}
      <circle cx={620} cy={272} r={26 + pulse * 2} fill="#0A1F3A" stroke={V10_COLORS.brass} strokeWidth={2.5} opacity={reveal} />
      <SvgHaloText x={620} y={279} text="VS" fontSize={18} fill="#F5C84B" />
    </svg>
  );
};

/**
 * 2. DoubleRaftAcousticSim (Ch03 / Short2):
 * Visualizes structure-borne hull acoustic radiation & attenuation:
 * - "rigid_drum": Direct-bolted turbine radiating 130 dB rings into seawater (> 100 dB ocean floor).
 * - "floating_raft": Double-raft steel cradle suspended on vulcanized rubber mounts + flexible bellows (-35 dB -> 95 dB).
 * - "anechoic_tiles": 50 mm perforated polyurethane rubber tiles converting active sonar pings into trace heat (-15 dB).
 */
export const DoubleRaftAcousticSim: React.FC<{
  mode?: "rigid_drum" | "floating_raft" | "anechoic_tiles";
  vertical?: boolean;
}> = ({ mode = "floating_raft", vertical = false }) => {
  const frame = useCurrentFrame();
  const wavePhase = (frame % 36) / 36;
  const bounceY = Math.sin(frame * 0.35) * 4;

  if (vertical) {
    return (
      <svg viewBox="0 0 860 980" style={{ width: "100%", height: "100%" }}>
        <rect x={44} y={32} width={664} height={54} rx={8} fill="rgba(10,31,58,0.88)" stroke="#7DD3FC" strokeWidth={2} />
        <SvgHaloText
          x={376}
          y={66}
          text={
            mode === "rigid_drum"
              ? "RIGID BOLTS: HULL RINGS AT 130 dB"
              : mode === "anechoic_tiles"
                ? "50 mm ANECHOIC RUBBER TILES (-15 dB)"
                : "DOUBLE-RAFT ISOLATION: 130 -> 95 dB"
          }
          fontSize={19}
          fill="#FFFFFF"
        />

        {/* Top: 100-Ton Vibrating Turbine Cradle */}
        <rect
          x={116}
          y={132 + (mode === "floating_raft" ? bounceY : bounceY * 0.4)}
          width={520}
          height={164}
          rx={10}
          fill="rgba(30,58,95,0.92)"
          stroke={V10_COLORS.brass}
          strokeWidth={3}
        />
        <SvgHaloText x={376} y={206} text="100-TON TURBINE & GEAR DECK" fontSize={22} fill="#FFFFFF" />
        <SvgHaloText x={376} y={244} text="60 Hz STEAM VIBRATION SOURCE" fontSize={15} fill="#F5C84B" />

        {/* Middle Interface: Rigid Steel Bolts vs Multi-Stage Vulcanized Rubber Springs */}
        {mode === "rigid_drum" ? (
          <g>
            {[206, 376, 546].map((bx, i) => (
              <rect key={i} x={bx - 16} y={298} width={32} height={96} fill="#CBD5E1" stroke="#D91E36" strokeWidth={3} />
            ))}
            <SvgLabelPill x={376} y={346} text="DIRECT STEEL BOLTS" subtext="ZERO VIBRATION BREAK" tone="crimson" fontSize={16} subFontSize={12} />
          </g>
        ) : (
          <g>
            {[206, 376, 546].map((bx, i) => (
              <g key={i}>
                <rect x={bx - 30} y={306} width={60} height={82} rx={6} fill="#1E293B" stroke={V10_COLORS.brass} strokeWidth={2.5} />
                {[322, 342, 362, 378].map((ry, j) => (
                  <line key={j} x1={bx - 24} y1={ry} x2={bx + 24} y2={ry} stroke="#F5C84B" strokeWidth={2.5} />
                ))}
              </g>
            ))}
            <SvgLabelPill x={376} y={448} text="VULCANIZED RUBBER SPRINGS" subtext="-35 dB STRUCTURE-BORNE CUT" tone="brass" fontSize={16} subFontSize={12} />
          </g>
        )}

        {/* Outer Steel Pressure Hull Plate */}
        <rect x={68} y={504} width={616} height={46} rx={6} fill="#475569" stroke="#F8FAFD" strokeWidth={3} />
        <SvgHaloText x={376} y={534} text="50 mm HY-100 OUTER PRESSURE HULL" fontSize={16} fill="#FFFFFF" />

        {/* Seawater Acoustic Radiation Field Below */}
        <rect x={68} y={564} width={616} height={240} rx={10} fill="rgba(10,31,58,0.68)" stroke="rgba(56,189,248,0.52)" strokeWidth={2} />
        {mode === "rigid_drum" ? (
          [0, 1, 2].map((i) => {
            const p = (wavePhase + i / 3) % 1;
            return (
              <path
                key={i}
                d={`M ${220 - p * 120} ${580 + p * 190} Q 376 ${624 + p * 210} ${532 + p * 120} ${580 + p * 190}`}
                fill="none"
                stroke="#FCA5A5"
                strokeWidth={5 - p * 3}
                opacity={1 - p * 0.75}
              />
            );
          })
        ) : (
          <g>
            <line x1={110} y1={680} x2={642} y2={680} stroke="#38BDF8" strokeWidth={2.5} strokeDasharray="10 6" />
            <SvgHaloText x={376} y={644} text="100 dB NATURAL OCEAN NOISE FLOOR" fontSize={16} fill="#BAE6FD" />
            <SvgHaloText x={376} y={732} text="SUBMARINE RADIATION: 95 dB (HIDDEN)" fontSize={18} fill="#4ADE80" />
          </g>
        )}

        <SvgLabelPill
          x={376}
          y={878}
          text={mode === "rigid_drum" ? "130 dB · DETECTED MILES AWAY" : "95 dB · QUIETER THAN OCEAN"}
          subtext={mode === "rigid_drum" ? "HULL ACTS AS AN UNDERWATER DRUM" : "30,000 RUBBER TILES CUT SONAR -15 dB"}
          tone={mode === "rigid_drum" ? "crimson" : "cyan"}
          fontSize={18}
          subFontSize={13}
        />
      </svg>
    );
  }

  if (mode === "anechoic_tiles") {
    return (
      <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
        {/* Left: Active Enemy Sonar Ping Incoming Through Seawater */}
        <rect x={44} y={40} width={450} height={476} rx={10} fill="rgba(10,31,58,0.62)" stroke="rgba(125,211,252,0.52)" strokeWidth={2} />
        <SvgHaloText x={269} y={82} text="INCOMING ACTIVE SONAR PING" fontSize={18} fill="#BAE6FD" />
        {[0, 1, 2].map((i) => {
          const p = (wavePhase + i / 3) % 1;
          const x = 96 + p * 365;
          return (
            <path
              key={i}
              d={`M ${x} 165 Q ${x + 32} 280 ${x} 395`}
              fill="none"
              stroke="#D91E36"
              strokeWidth={5}
              opacity={0.95 - p * 0.25}
            />
          );
        })}
        {/* Tiny weak attenuated reflected wave going left */}
        <path
          d={`M ${446 - wavePhase * 220} 230 Q ${432 - wavePhase * 220} 280 ${446 - wavePhase * 220} 330`}
          fill="none"
          stroke="#7DD3FC"
          strokeWidth={2}
          strokeDasharray="6 6"
          opacity={0.55}
        />
        <SvgLabelPill x={269} y={462} text="WEAK RETURN ECHO (-15 dB)" subtext="PING ENERGY DISSIPATED IN RUBBER" tone="cyan" fontSize={15} subFontSize={12} />

        {/* Center: 50 mm Perforated Anechoic Polyurethane Tile Cross-Section */}
        <rect x={516} y={40} width={332} height={476} rx={10} fill="#1E293B" stroke={V10_COLORS.brass} strokeWidth={3} />
        <SvgHaloText x={682} y={82} text="50 mm ANECHOIC TILE" fontSize={18} fill="#F5C84B" />
        {/* Tuned micro-cavities flexing */}
        {[155, 225, 295, 365].map((cy, r) =>
          [572, 644, 718, 792].map((cx, c) => (
            <ellipse
              key={`${r}_${c}`}
              cx={cx}
              cy={cy}
              rx={14 + Math.sin(frame * 0.25 + r + c) * 3}
              ry={18 - Math.sin(frame * 0.25 + r + c) * 3}
              fill="#0A1F3A"
              stroke="#38BDF8"
              strokeWidth={2}
            />
          )),
        )}
        <SvgLabelPill x={682} y={462} text="30,000+ TUNED CAVITIES" subtext="FLEX SOUND INTO TRACE HEAT" tone="brass" fontSize={15} subFontSize={12} />

        {/* Right: Protected HY-100 Steel Pressure Hull */}
        <rect x={872} y={40} width={324} height={476} rx={10} fill="rgba(71,85,105,0.84)" stroke="#F8FAFD" strokeWidth={3} />
        <SvgHaloText x={1034} y={248} text="HY-100 STEEL" fontSize={24} fill="#FFFFFF" />
        <SvgHaloText x={1034} y={282} text="PRESSURE HULL" fontSize={20} fill="#BAE6FD" />
        <SvgLabelPill x={1034} y={462} text="DUAL PURPOSE CLADDING" subtext="TRAPS INTERNAL HUM + EXTERNAL PINGS" tone="navy" fontSize={14} subFontSize={11} />
      </svg>
    );
  }

  // Default 16:9 side-by-side: Rigid Bolted Drum (130 dB) vs Floating Double-Raft (95 dB)
  const isRigid = mode === "rigid_drum";
  return (
    <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
      {/* Left: Direct-Bolted Rigid Mounts -> 130 dB Underwater Drum */}
      <rect x={38} y={34} width={554} height={492} rx={10} fill="rgba(10,31,58,0.78)" stroke={isRigid ? "#D91E36" : "rgba(186,230,253,0.45)"} strokeWidth={isRigid ? 3 : 1.8} />
      <SvgHaloText x={315} y={74} text="DIRECT-BOLTED TURBINE · 130 dB" fontSize={19} fill="#FFFFFF" />
      <rect x={122} y={114} width={386} height={82} rx={8} fill="#334155" stroke="#FCA5A5" strokeWidth={2.5} />
      <SvgHaloText x={315} y={162} text="60 Hz TURBINE & GEARS" fontSize={17} fill="#FFFFFF" />
      {/* Rigid steel studs */}
      {[196, 315, 434].map((x, i) => (
        <rect key={i} x={x - 10} y={196} width={20} height={64} fill="#CBD5E1" stroke="#D91E36" strokeWidth={2.5} />
      ))}
      <rect x={84} y={260} width={462} height={28} rx={4} fill="#64748B" stroke="#FFFFFF" strokeWidth={2} />
      {/* Radiating red acoustic waves into ocean */}
      {[0, 1, 2].map((i) => {
        const p = (wavePhase + i / 3) % 1;
        return (
          <path
            key={i}
            d={`M ${175 - p * 85} ${304 + p * 108} Q 315 ${342 + p * 120} ${455 + p * 85} ${304 + p * 108}`}
            fill="none"
            stroke="#FCA5A5"
            strokeWidth={4 - p * 2}
            opacity={1 - p * 0.7}
          />
        );
      })}
      <SvgLabelPill x={315} y={468} text="130 dB RADIATED NOISE" subtext="+30 dB ABOVE OCEAN -> DETECTED" tone="crimson" fontSize={16} subFontSize={12} />

      {/* Right: Floating Double-Raft on Elastomer Rubber Springs -> 95 dB */}
      <rect x={648} y={34} width={554} height={492} rx={10} fill="rgba(10,31,58,0.86)" stroke={!isRigid ? V10_COLORS.brass : "rgba(186,230,253,0.45)"} strokeWidth={!isRigid ? 3 : 1.8} />
      <SvgHaloText x={925} y={74} text="DOUBLE-RAFT RUBBER MOUNTS · 95 dB" fontSize={19} fill="#F5C84B" />
      <rect x={732} y={114 + bounceY} width={386} height={82} rx={8} fill="#1E3A5F" stroke={V10_COLORS.brass} strokeWidth={2.5} />
      <SvgHaloText x={925} y={162 + bounceY} text="100-TON FLOATING CRADLE" fontSize={17} fill="#FFFFFF" />
      {/* Vulcanized rubber elastomer springs */}
      {[806, 925, 1044].map((x, i) => (
        <g key={i}>
          <rect x={x - 22} y={200} width={44} height={56} rx={5} fill="#0F172A" stroke={V10_COLORS.brass} strokeWidth={2} />
          {[214, 228, 242].map((ry, j) => (
            <line key={j} x1={x - 16} y1={ry} x2={x + 16} y2={ry} stroke="#F5C84B" strokeWidth={2} />
          ))}
        </g>
      ))}
      <rect x={694} y={260} width={462} height={28} rx={4} fill="#475569" stroke="#38BDF8" strokeWidth={2} />
      {/* Calm ocean below noise floor */}
      <line x1={710} y1={356} x2={1140} y2={356} stroke="#38BDF8" strokeWidth={2.5} strokeDasharray="10 6" />
      <SvgHaloText x={925} y={338} text="100 dB NATURAL SEA NOISE FLOOR" fontSize={14} fill="#BAE6FD" />
      <SvgHaloText x={925} y={396} text="HULL SIGNATURE: 95 dB (−35 dB CUT)" fontSize={16} fill="#4ADE80" />
      <SvgLabelPill x={925} y={468} text="QUIETER THAN OCEAN WAVES" subtext="PASSIVE SONAR SEES ACOUSTIC HOLE" tone="cyan" fontSize={16} subFontSize={12} />
    </svg>
  );
};

/**
 * 3. PumpJetCavitationSim (Ch04 / Short1):
 * Visualizes cold-water cavitation boiling (0.8 kPa @ 4°C) and two naval stealth fixes:
 * - "open_cavitation": Open blade tip dropping below 0.8 kPa -> imploding vapor pockets (50 km sonar).
 * - "depth_squeeze": Ambient hydrostatic curve (100 kPa surface -> 3,100 kPa at 300 m) crushing vapor bubbles flat.
 * - "shrouded_pumpjet": Circular acoustic shroud + stator vanes keeping duct pressure > 0.8 kPa (0 bubbles).
 */
export const PumpJetCavitationSim: React.FC<{
  mode?: "open_cavitation" | "depth_squeeze" | "shrouded_pumpjet";
  vertical?: boolean;
}> = ({ mode = "shrouded_pumpjet", vertical = false }) => {
  const frame = useCurrentFrame();
  const phase = (frame % 32) / 32;

  if (vertical) {
    const isOpen = mode === "open_cavitation";
    return (
      <svg viewBox="0 0 860 980" style={{ width: "100%", height: "100%" }}>
        <rect x={44} y={32} width={664} height={54} rx={8} fill="rgba(10,31,58,0.88)" stroke="#7DD3FC" strokeWidth={2} />
        <SvgHaloText
          x={376}
          y={66}
          text={isOpen ? "OPEN BLADE: COLD BOILING < 0.8 kPa" : "SHROUDED PUMP-JET + 3,100 kPa DEPTH"}
          fontSize={19}
          fill="#FFFFFF"
        />

        {/* Blade Hydrofoil Cross-Section & Flow Stream */}
        <rect x={44} y={122} width={664} height={416} rx={10} fill="rgba(10,31,58,0.72)" stroke={isOpen ? "#D91E36" : V10_COLORS.brass} strokeWidth={2.5} />
        {!isOpen && (
          <>
            {/* Top & Bottom Shroud Duct Walls Raising Static Pressure */}
            <rect x={92} y={152} width={568} height={28} rx={6} fill="#64748B" stroke={V10_COLORS.brass} strokeWidth={2.5} />
            <rect x={92} y={482} width={568} height={28} rx={6} fill="#64748B" stroke={V10_COLORS.brass} strokeWidth={2.5} />
            <SvgHaloText x={376} y={172} text="SHROUD DUCT BOOSTS STATIC PRESSURE" fontSize={13} fill="#FFFFFF" />
          </>
        )}
        {/* Curved Hydrofoil Blade */}
        <path
          d="M 160 344 C 240 242, 430 250, 566 336 C 430 374, 240 380, 160 344 Z"
          fill="#D99B26"
          stroke="#FEF08A"
          strokeWidth={3}
        />
        <SvgHaloText x={346} y={336} text="PROPELLER BLADE" fontSize={16} fill="#FFFFFF" />

        {/* Streamlines or Cavitation Bubbles */}
        {isOpen ? (
          [0, 1, 2, 3, 4, 5].map((i) => {
            const p = (phase + i / 6) % 1;
            const bx = 260 + p * 350;
            const by = 248 + Math.sin(i * 1.7) * 26;
            const popping = p > 0.72;
            return (
              <g key={i}>
                <circle
                  cx={bx}
                  cy={by}
                  r={popping ? 4 : 11 + (i % 3) * 3}
                  fill={popping ? "#D91E36" : "rgba(255,255,255,0.82)"}
                  stroke={popping ? "#FEF08A" : "#38BDF8"}
                  strokeWidth={2}
                />
              </g>
            );
          })
        ) : (
          [226, 260, 412, 444].map((sy, idx) => (
            <DrawOnPath
              key={idx}
              d={`M 92 ${sy} Q 376 ${sy - 14} 648 ${sy}`}
              startFrame={4 + idx * 3}
              durFrames={22}
              color="#38BDF8"
            />
          ))
        )}

        {/* Pressure Gauge Comparison Panel */}
        <rect x={44} y={566} width={664} height={210} rx={10} fill="rgba(15,62,126,0.78)" stroke="#7DD3FC" strokeWidth={2} />
        <SvgHaloText x={376} y={616} text={isOpen ? "4°C SEAWATER VAPOR POINT: 0.8 kPa" : "300 m DEPTH PRESSURE: 3,100 kPa"} fontSize={20} fill="#FFFFFF" />
        <SvgHaloText x={376} y={662} text={isOpen ? "IMPLODING BUBBLES CRACKLE LIKE GRAVEL" : "SHROUD + DEPTH KEEP PRESSURE ABOVE 0.8 kPa"} fontSize={15} fill="#BAE6FD" />
        <SvgLabelPill
          x={376}
          y={728}
          text={isOpen ? "TRACKED 50 km BY SONAR" : "ZERO CAVITATION BUBBLES"}
          subtext={isOpen ? "ZERO HEAT NEEDED TO BOIL WATER" : "SILENT HIGH-SPEED PATROL"}
          tone={isOpen ? "crimson" : "cyan"}
          fontSize={17}
          subFontSize={13}
        />
      </svg>
    );
  }

  if (mode === "depth_squeeze") {
    return (
      <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
        {/* Vertical Ocean Depth Column (0 m -> 300 m) */}
        <rect x={54} y={44} width={450} height={472} rx={10} fill="rgba(10,31,58,0.82)" stroke="#38BDF8" strokeWidth={2.5} />
        <SvgHaloText x={279} y={84} text="AMBIENT HYDROSTATIC SQUEEZE" fontSize={18} fill="#BAE6FD" />
        {/* Surface row */}
        <rect x={86} y={118} width={386} height={92} rx={8} fill="rgba(217,30,54,0.28)" stroke="#FCA5A5" strokeWidth={2} />
        <SvgHaloText x={279} y={156} text="0 m SURFACE: 100 kPa" fontSize={18} fill="#FFFFFF" />
        <SvgHaloText x={279} y={188} text="LOW SQUEEZE -> EASY TO BOIL" fontSize={13} fill="#FCA5A5" />
        {/* Mid depth row */}
        <rect x={86} y={244} width={386} height={92} rx={8} fill="rgba(217,155,38,0.24)" stroke={V10_COLORS.brass} strokeWidth={2} />
        <SvgHaloText x={279} y={282} text="150 m DEPTH: 1,600 kPa" fontSize={18} fill="#FFFFFF" />
        <SvgHaloText x={279} y={314} text="HIGHER SILENT SPEED MARGIN" fontSize={13} fill="#FEF08A" />
        {/* 300 m patrol depth row */}
        <rect x={86} y={370} width={386} height={106} rx={8} fill="rgba(56,189,248,0.28)" stroke="#38BDF8" strokeWidth={2.5} />
        <SvgHaloText x={279} y={412} text="300 m PATROL: 3,100 kPa" fontSize={19} fill="#FFFFFF" />
        <SvgHaloText x={279} y={446} text="100 kPa AIR + 3,000 kPa SEAWATER" fontSize={13} fill="#BAE6FD" />

        {/* Right: Bubble Radius Crush Visualizer */}
        <rect x={548} y={44} width={640} height={472} rx={10} fill="rgba(10,31,58,0.74)" stroke={V10_COLORS.brass} strokeWidth={2.5} />
        <SvgHaloText x={868} y={84} text="HOW DEPTH CRUSHES VAPOR BUBBLES SHUT" fontSize={18} fill="#F5C84B" />
        {/* 3 Bubble Stages Shrinking Left to Right */}
        <circle cx={686} cy={258} r={66 + Math.sin(frame * 0.2) * 4} fill="rgba(217,30,54,0.30)" stroke="#FCA5A5" strokeWidth={3.5} />
        <SvgHaloText x={686} y={264} text="SURFACE" fontSize={16} fill="#FFFFFF" />
        <SvgHaloText x={686} y={356} text="VIOLENT BOIL" fontSize={14} fill="#FCA5A5" />

        <ForceVector x1={770} y1={258} x2={820} y2={258} label="" startFrame={6} />

        <circle cx={882} cy={258} r={34} fill="rgba(217,155,38,0.34)" stroke={V10_COLORS.brass} strokeWidth={3} />
        <SvgHaloText x={882} y={264} text="150 m" fontSize={14} fill="#FFFFFF" />
        <SvgHaloText x={882} y={356} text="SUPPRESSED" fontSize={14} fill="#F5C84B" />

        <ForceVector x1={934} y1={258} x2={992} y2={258} label="" startFrame={10} />

        <circle cx={1054} cy={258} r={10} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2.5} />
        <SvgHaloText x={1054} y={356} text="300 m: ZERO BOIL" fontSize={15} fill="#4ADE80" />

        <SvgLabelPill x={868} y={456} text="31× SURFACE PRESSURE AT 300 m" subtext="BLADES SPIN FASTER BEFORE HITTING 0.8 kPa" tone="cyan" fontSize={16} subFontSize={12} />
      </svg>
    );
  }

  // 16:9 Side-by-Side: Open Cavitating Blade vs Shrouded Pump-Jet Duct
  const isOpen = mode === "open_cavitation";
  return (
    <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
      {/* Left: Exposed Open Propeller Tip -> 0.8 kPa Cold Boiling */}
      <rect x={38} y={34} width={554} height={492} rx={10} fill="rgba(10,31,58,0.78)" stroke={isOpen ? "#D91E36" : "rgba(186,230,253,0.45)"} strokeWidth={isOpen ? 3 : 1.8} />
      <SvgHaloText x={315} y={74} text="EXPOSED BLADE TIP · < 0.8 kPa" fontSize={18} fill="#FFFFFF" />
      <path d="M 110 288 C 190 198, 340 206, 468 278 C 340 314, 190 318, 110 288 Z" fill="#94A3B8" stroke="#FFFFFF" strokeWidth={3} />
      {[0, 1, 2, 3, 4].map((i) => {
        const p = (phase + i / 5) % 1;
        const bx = 212 + p * 316;
        const by = 204 + (i % 2) * 28;
        const pop = p > 0.72;
        return (
          <circle
            key={i}
            cx={bx}
            cy={by}
            r={pop ? 5 : 12}
            fill={pop ? "#D91E36" : "rgba(255,255,255,0.85)"}
            stroke={pop ? "#FEF08A" : "#38BDF8"}
            strokeWidth={2}
          />
        );
      })}
      <SvgLabelPill x={315} y={462} text="COLD 4°C WATER BOILS" subtext="IMPLODING BUBBLES HEARD 50 km AWAY" tone="crimson" fontSize={16} subFontSize={12} />

      {/* Right: Shrouded Naval Pump-Jet Propulsor */}
      <rect x={648} y={34} width={554} height={492} rx={10} fill="rgba(10,31,58,0.86)" stroke={!isOpen ? V10_COLORS.brass : "rgba(186,230,253,0.45)"} strokeWidth={!isOpen ? 3 : 1.8} />
      <SvgHaloText x={925} y={74} text="SHROUDED PUMP-JET DUCT" fontSize={18} fill="#F5C84B" />
      {/* Sculpted Outer Ring Walls */}
      <rect x={706} y={132} width={438} height={24} rx={5} fill="#64748B" stroke={V10_COLORS.brass} strokeWidth={2.5} />
      <rect x={706} y={366} width={438} height={24} rx={5} fill="#64748B" stroke={V10_COLORS.brass} strokeWidth={2.5} />
      <path d="M 744 268 C 824 210, 964 216, 1084 262 C 964 294, 824 298, 744 268 Z" fill="#D99B26" stroke="#FEF08A" strokeWidth={3} />
      {[184, 212, 316, 342].map((sy, i) => (
        <DrawOnPath key={i} d={`M 702 ${sy} Q 925 ${sy - 8} 1144 ${sy}`} startFrame={4 + i * 3} durFrames={20} color="#38BDF8" />
      ))}
      <SvgLabelPill x={925} y={462} text="BOOSTED DUCT PRESSURE" subtext="TRAPS TIP VORTICES · ZERO BUBBLES" tone="brass" fontSize={16} subFontSize={12} />
    </svg>
  );
};

/**
 * 4. ClosedLifeSupportLoopSim (Ch05 & Ch06):
 * Visualizes 90-day closed submarine atmosphere/water synthesis AND 1963 USS Thresher vs SUBSAFE:
 * - "desal_electrolysis": Seawater -> 40,000 L/day RO/Evaporator -> O2 Electrolysis + H2 overboard.
 * - "air_scrubbers": Cabin Air -> Amine CO2 Scrubber + 350°C Catalytic CO/H2 Burner -> 90-Day Clean Air.
 * - "subsafe_blow": 1963 Thresher narrow strainer ice-plug failure vs SUBSAFE wide-bore dry-air emergency blow.
 */
export const ClosedLifeSupportLoopSim: React.FC<{
  mode?: "desal_electrolysis" | "air_scrubbers" | "subsafe_blow";
  vertical?: boolean;
}> = ({ mode = "desal_electrolysis", vertical = false }) => {
  const frame = useCurrentFrame();
  const pulse = (frame % 36) / 36;

  if (vertical) {
    return (
      <svg viewBox="0 0 860 980" style={{ width: "100%", height: "100%" }}>
        <rect x={44} y={32} width={664} height={54} rx={8} fill="rgba(10,31,58,0.88)" stroke="#7DD3FC" strokeWidth={2} />
        <SvgHaloText x={376} y={66} text="90-DAY SEALED SUBMARINE LIFE SUPPORT" fontSize={19} fill="#FFFFFF" />
        <rect x={96} y={136} width={560} height={154} rx={10} fill="rgba(15,62,126,0.82)" stroke="#38BDF8" strokeWidth={2.5} />
        <SvgHaloText x={376} y={198} text="1. SEAWATER RO + EVAPORATORS" fontSize={21} fill="#FFFFFF" />
        <SvgHaloText x={376} y={244} text="40,000 L/day PURE FRESH WATER" fontSize={16} fill="#F5C84B" />
        <ForceVector x1={376} y1={296} x2={376} y2={358} label="" startFrame={4} />
        <rect x={96} y={366} width={560} height={154} rx={10} fill="rgba(15,62,126,0.82)" stroke={V10_COLORS.brass} strokeWidth={2.5} />
        <SvgHaloText x={376} y={428} text="2. HIGH-PRESSURE ELECTROLYSIS" fontSize={21} fill="#FFFFFF" />
        <SvgHaloText x={376} y={474} text="SPLITS H2O -> O2 CREW + H2 VENT" fontSize={16} fill="#BAE6FD" />
        <ForceVector x1={376} y1={526} x2={376} y2={588} label="" startFrame={10} />
        <rect x={96} y={596} width={560} height={154} rx={10} fill="rgba(15,62,126,0.82)" stroke="#4ADE80" strokeWidth={2.5} />
        <SvgHaloText x={376} y={658} text="3. AMINE SCRUBBER + 350°C BURNER" fontSize={20} fill="#FFFFFF" />
        <SvgHaloText x={376} y={704} text="REMOVES CO2, CO & TRACE H2" fontSize={16} fill="#86EFAC" />
        <SvgLabelPill x={376} y={848} text="155 SAILORS · 90 DAYS SEALED" subtext="30-YEAR URANIUM CORE NEEDS ZERO O2" tone="brass" fontSize={18} subFontSize={13} />
      </svg>
    );
  }

  if (mode === "subsafe_blow") {
    return (
      <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
        {/* Left: 1963 USS Thresher Failure Chain */}
        <rect x={38} y={34} width={554} height={492} rx={10} fill="rgba(10,31,58,0.84)" stroke="#D91E36" strokeWidth={3} />
        <SvgHaloText x={315} y={76} text="1963 USS THRESHER · STRAINER FREEZE" fontSize={18} fill="#FFFFFF" />
        {/* Narrow air blow pipe pinched by white frost plug */}
        <rect x={94} y={196} width={442} height={52} rx={6} fill="#334155" stroke="#FCA5A5" strokeWidth={2.5} />
        <rect x={282} y={198} width={66} height={48} rx={4} fill="#E0F2FE" stroke="#38BDF8" strokeWidth={3} />
        <SvgHaloText x={315} y={228} text="ICE PLUG" fontSize={14} fill="#FFFFFF" />
        <ForceVector x1={116} y1={222} x2={266} y2={222} label="" accent startFrame={4} />
        <SvgHaloText x={315} y={142} text="SILVER-BRAZED PIPE RUPTURE AT 3.0 MPa" fontSize={15} fill="#FCA5A5" />
        <SvgHaloText x={315} y={306} text="MOIST EXPANDING AIR FROZE NARROW STRAINER" fontSize={14} fill="#BAE6FD" />
        <SvgHaloText x={315} y={342} text="NO THRUST · NO BALLAST BLOW · 129 LOST" fontSize={15} fill="#FFFFFF" />
        <SvgLabelPill x={315} y={456} text="UNIFIED FAILURE CHAIN" subtext="BIPHASIC BRAZE + WET STRAINER CHOKE" tone="crimson" fontSize={16} subFontSize={12} />

        {/* Right: Modern SUBSAFE Wide-Bore Dry-Air Emergency Blow */}
        <rect x={648} y={34} width={554} height={492} rx={10} fill="rgba(10,31,58,0.88)" stroke={V10_COLORS.brass} strokeWidth={3} />
        <SvgHaloText x={925} y={76} text="SUBSAFE · WIDE-BORE DRY-AIR BLOW" fontSize={18} fill="#F5C84B" />
        {/* Wide unobstructed blow manifold */}
        <rect x={704} y={182} width={442} height={80} rx={8} fill="#1E3A5F" stroke="#38BDF8" strokeWidth={3} />
        {[0, 1, 2, 3].map((i) => {
          const px = 724 + ((pulse + i / 4) % 1) * 392;
          return <circle key={i} cx={px} cy={222} r={9} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} />;
        })}
        <SvgHaloText x={925} y={142} text="100% FULL-PENETRATION ULTRASONIC WELDS" fontSize={15} fill="#F5C84B" />
        <SvgHaloText x={925} y={308} text="WIDE-BORE DRY AIR CLEARS BALLAST IN SECONDS" fontSize={14} fill="#BAE6FD" />
        <SvgHaloText x={925} y={344} text="SURGES 18,750 t SKYWARD WITH DEAD TURBINES" fontSize={15} fill="#4ADE80" />
        <SvgLabelPill x={925} y={456} text="MILL-TO-HULL TRACEABILITY" subtext="ZERO UNCERTIFIED SEAWATER JOINTS" tone="brass" fontSize={16} subFontSize={12} />
      </svg>
    );
  }

  // Default 16:9 3-Stage Closed Life-Support Loop (Desalination -> Electrolysis -> Amine Scrubber + 350°C Burner)
  const isAir = mode === "air_scrubbers";
  return (
    <svg viewBox="0 0 1240 560" style={{ width: "100%", height: "100%" }}>
      {/* Stage 1: RO & Flash Evaporator */}
      <rect x={44} y={72} width={332} height={316} rx={10} fill="rgba(10,31,58,0.82)" stroke={!isAir ? "#38BDF8" : "rgba(186,230,253,0.48)"} strokeWidth={!isAir ? 3 : 2} />
      <SvgHaloText x={210} y={118} text="1. DESALINATION" fontSize={19} fill="#38BDF8" />
      <SvgHaloText x={210} y={178} text="RO MEMBRANES +" fontSize={16} fill="#FFFFFF" />
      <SvgHaloText x={210} y={208} text="FLASH EVAPORATORS" fontSize={16} fill="#FFFFFF" />
      <SvgLabelPill x={210} y={298} text="40,000 L/day" subtext="PURE FRESH H2O FROM SEA" tone="cyan" fontSize={17} subFontSize={12} />

      <ForceVector x1={386} y1={230} x2={444} y2={230} label="" startFrame={4} />

      {/* Stage 2: High-Pressure Electrolysis */}
      <rect x={454} y={72} width={332} height={316} rx={10} fill="rgba(10,31,58,0.86)" stroke={!isAir ? V10_COLORS.brass : "rgba(186,230,253,0.48)"} strokeWidth={!isAir ? 3 : 2} />
      <SvgHaloText x={620} y={118} text="2. ELECTROLYSIS" fontSize={19} fill="#F5C84B" />
      <SvgHaloText x={620} y={178} text="2 H2O -> O2 + 2 H2" fontSize={20} fill="#FFFFFF" />
      <SvgHaloText x={620} y={216} text="H2 DISSOLVED OVERBOARD" fontSize={14} fill="#BAE6FD" />
      <SvgLabelPill x={620} y={298} text="BREATHABLE O2" subtext="CONTINUOUS CREW SUPPLY" tone="brass" fontSize={17} subFontSize={12} />

      <ForceVector x1={796} y1={230} x2={854} y2={230} label="" startFrame={10} />

      {/* Stage 3: Amine CO2 Scrubber + 350°C Catalytic Burner */}
      <rect x={864} y={72} width={332} height={316} rx={10} fill="rgba(10,31,58,0.86)" stroke={isAir ? "#4ADE80" : "rgba(186,230,253,0.48)"} strokeWidth={isAir ? 3 : 2} />
      <SvgHaloText x={1030} y={118} text="3. AIR SCRUBBERS" fontSize={19} fill="#4ADE80" />
      <SvgHaloText x={1030} y={174} text="AMINE CO2 CAPTURE" fontSize={16} fill="#FFFFFF" />
      <SvgHaloText x={1030} y={210} text="350°C CATALYTIC BURNER" fontSize={15} fill="#F5C84B" />
      <SvgLabelPill x={1030} y={298} text="CO + H2 -> H2O + CO2" subtext="CLEANER THAN CITY AIR" tone="navy" fontSize={15} subFontSize={12} />

      {/* Bottom 90-Day Patrol Banner */}
      <SvgLabelPill x={620} y={472} text="30-YEAR NUCLEAR CORE · ZERO O2 BURNED · 90-DAY SEALED PATROL" subtext="155 SAILORS SUSTAINED SOLELY BY SEAWATER & ELECTRICITY" tone="brass" fontSize={16} subFontSize={12} />
    </svg>
  );
};
