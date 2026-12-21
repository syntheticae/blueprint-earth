import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/**
 * Ep14 Custom Simulator 1 (v8.3 Dual-Layout):
 * Rotary PDC Diamond Drill Bit Thermal Breakdown (12.2 km / 180-200°C Kola wall + 48h trip)
 * vs. Non-Contact 1 MW Millimeter-Wave Gyrotron Beam (20 km / 500°C granite).
 */
export const DrillBitMeltVsGyrotronSim: React.FC<{
  width?: number;
  height?: number;
  vertical?: boolean;
  mode?: "rotary_fail" | "side_by_side";
}> = ({ width = 1120, height = 460, vertical = false, mode = "side_by_side" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = frame / Math.max(1, durationInFrames - 1);

  // Rotary pipe descends, slows, stalls & jams at 12.2 km (~180-200°C)
  const rotaryDepthKm = interpolate(t, [0, 0.55, 0.72, 1], [2.5, 12.2, 12.2, 11.4], CLAMP);
  const rotaryTempC = Math.round(25 + rotaryDepthKm * 15.2);
  const rotaryStalled = t >= 0.52;
  const vibration = rotaryStalled ? Math.sin(frame * 1.9) * 3.5 : Math.sin(frame * 0.7) * 0.8;

  // Non-contact 1 MW gyrotron beam vaporizes smoothly to 20.0 km (500°C)
  const beamDepthKm = interpolate(t, [0, 0.92, 1], [3.5, 20.0, 20.0], CLAMP);
  const beamTempC = Math.round(25 + beamDepthKm * 23.8);

  if (vertical) {
    const rotY = interpolate(rotaryDepthKm, [0, 20], [116, 250], CLAMP);
    const beamY = interpolate(beamDepthKm, [0, 20], [392, 536], CLAMP);
    return (
      <svg width={width} height={height} viewBox="0 0 820 580" preserveAspectRatio="xMidYMid meet" style={{ display: "block", width: "100%", height: "100%" }}>
        <rect x={0} y={0} width={820} height={580} rx={8} fill="#0F2644" stroke="rgba(244,241,234,0.22)" strokeWidth={2} />
        <text x={32} y={44} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={15} fontWeight={700} letterSpacing={2.2}>
          MECHANICAL LIMIT VS NON-CONTACT VAPORIZATION
        </text>

        {/* TOP PANEL: Rotary Steel & Diamond Failure */}
        <rect x={28} y={64} width={764} height={224} rx={6} fill="rgba(10,20,36,0.72)" stroke="rgba(200,30,30,0.5)" strokeWidth={1.8} />
        <text x={48} y={94} fill={EDITORIAL.signalCrimson} fontFamily={FONTS.condensed} fontSize={26} fontWeight={700}>
          ROTARY STEEL PIPE + DIAMOND BIT — STALLS AT 12.2 KM
        </text>
        <rect x={80} y={114} width={140} height={152} fill="#253447" stroke="rgba(244,241,234,0.2)" />
        <rect x={144 + vibration} y={114} width={12} height={Math.max(18, rotY - 114)} fill="#94A3B8" />
        <polygon points={`${132 + vibration},${rotY} ${168 + vibration},${rotY} ${150 + vibration},${rotY + 18}`} fill={rotaryStalled ? EDITORIAL.signalCrimson : "#CBD5E1"} />
        <text x={256} y={154} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={44} fontWeight={700}>
          {rotaryDepthKm.toFixed(1)} KM • {rotaryTempC}°C
        </text>
        <text x={256} y={188} fill="#FCA5A5" fontFamily={FONTS.mono} fontSize={16} fontWeight={700}>
          {rotaryStalled ? "SEALS MELT >200°C • PLASTIC GRANITE JAMS STRING" : "DRILLING DOWN • HIGH TORQUE & BIT WEAR"}
        </text>
        <text x={256} y={222} fill="rgba(244,241,234,0.78)" fontFamily={FONTS.mono} fontSize={15}>
          BIT SWAP TRIP: 48 HOURS • $100K PDC BIT SHATTERS
        </text>

        {/* BOTTOM PANEL: 1 MW Gyrotron Beam */}
        <rect x={28} y={310} width={764} height={246} rx={6} fill="rgba(14,42,77,0.88)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
        <text x={48} y={342} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.condensed} fontSize={26} fontWeight={700}>
          1 MW GYROTRON MILLIMETER BEAM — ZERO MOVING PARTS
        </text>
        <rect x={80} y={362} width={140} height={176} fill="#1E3048" stroke="rgba(200,155,84,0.35)" />
        <rect x={144} y={362} width={12} height={Math.max(24, beamY - 376)} fill="#64748B" />
        <line x1={150} y1={374} x2={150} y2={beamY} stroke={EDITORIAL.oxidizedBrass} strokeWidth={6} strokeDasharray="10 6" strokeDashoffset={-frame * 3} />
        <circle cx={150} cy={beamY} r={14 + Math.sin(frame * 0.4) * 3} fill="rgba(251,191,36,0.45)" />
        <circle cx={150} cy={beamY} r={7} fill="#FDE68A" />
        <text x={256} y={420} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={46} fontWeight={700}>
          {beamDepthKm.toFixed(1)} KM • {beamTempC}°C
        </text>
        <text x={256} y={456} fill="#38BDF8" fontFamily={FONTS.mono} fontSize={16} fontWeight={700}>
          NON-CONTACT SUBLIMATION AT 2,500°C FACE
        </text>
        <text x={256} y={492} fill={EDITORIAL.paperWarm} fontFamily={FONTS.mono} fontSize={15}>
          0 BIT SWAPS • 0 SPINNING PIPE • REACHES 500°C CRUST
        </text>
      </svg>
    );
  }

  const leftY = interpolate(rotaryDepthKm, [0, 20], [118, 384], CLAMP);
  const rightY = interpolate(beamDepthKm, [0, 20], [118, 384], CLAMP);

  return (
    <svg width={width} height={height} viewBox="0 0 1120 460" preserveAspectRatio="xMidYMid meet" style={{ display: "block", width: "100%", height: "100%" }}>
      <rect x={0} y={0} width={1120} height={460} rx={8} fill="#0F2644" stroke="rgba(244,241,234,0.22)" strokeWidth={2} />
      {/* Subtle blueprint depth strata */}
      {[120, 190, 260, 330, 396].map((y, idx) => (
        <g key={y}>
          <line x1={32} y1={y} x2={1088} y2={y} stroke="rgba(244,241,234,0.09)" strokeDasharray="5 5" />
          <text x={560} y={y - 5} fill="rgba(244,241,234,0.62)" fontFamily={FONTS.mono} fontSize={10.5} fontWeight={700} textAnchor="middle">
            {["0 KM", "5 KM", "10 KM", "15 KM", "20 KM"][idx]}
          </text>
          <text x={560} y={y + 11} fill="rgba(200,155,84,0.72)" fontFamily={FONTS.mono} fontSize={9.5} fontWeight={700} textAnchor="middle">
            {["20°C", "130°C", "240°C", "375°C", "500°C"][idx]}
          </text>
        </g>
      ))}

      {/* Header bar */}
      <text x={32} y={38} fill={EDITORIAL.signalCrimson} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2}>
        CONVENTIONAL ROTARY DRILLING (KOLA LIMIT)
      </text>
      <text x={614} y={38} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2}>
        {mode === "rotary_fail" ? "THERMAL BREAKDOWN THRESHOLD" : "1 MW GYROTRON MILLIMETER-WAVE DRILLING"}
      </text>

      {/* LEFT SIDE: Mechanical Rotary Rig */}
      <rect x={32} y={56} width={478} height={378} rx={6} fill="rgba(10,20,36,0.68)" stroke="rgba(200,30,30,0.48)" strokeWidth={1.8} />
      {/* Rock shaft column */}
      <rect x={64} y={108} width={132} height={298} fill="#253447" stroke="rgba(244,241,234,0.18)" />
      {/* Plastic granite danger zone below 12km */}
      <rect x={64} y={272} width={132} height={134} fill="rgba(200,30,30,0.22)" />
      <line x1={64} y1={272} x2={196} y2={272} stroke={EDITORIAL.signalCrimson} strokeWidth={2} strokeDasharray="6 4" />
      <text x={130} y={332} fill="#FCA5A5" fontFamily={FONTS.mono} fontSize={11} fontWeight={700} textAnchor="middle">
        12.2 KM WALL
      </text>
      {/* Spinning steel drill string */}
      <rect x={123 + vibration} y={90} width={14} height={Math.max(24, leftY - 90)} fill="#94A3B8" />
      <polygon
        points={`${108 + vibration},${leftY} ${152 + vibration},${leftY} ${130 + vibration},${leftY + 22}`}
        fill={rotaryStalled ? EDITORIAL.signalCrimson : "#E2E8F0"}
      />
      {rotaryStalled && (
        <circle cx={130} cy={leftY + 8} r={22 + Math.sin(frame * 0.6) * 4} fill="none" stroke={EDITORIAL.signalCrimson} strokeWidth={2.5} />
      )}

      {/* Left telemetry */}
      <text x={218} y={134} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={52} fontWeight={700}>
        {rotaryDepthKm.toFixed(1)} KM
      </text>
      <text x={218} y={168} fill="#FCA5A5" fontFamily={FONTS.mono} fontSize={16.5} fontWeight={700}>
        TEMP: {rotaryTempC}°C {rotaryStalled ? "— SEIZED!" : ""}
      </text>
      <rect x={218} y={194} width={274} height={68} rx={4} fill="rgba(200,30,30,0.16)" stroke="rgba(200,30,30,0.5)" />
      <text x={232} y={222} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={22} fontWeight={700}>
        48-HOUR PIPE TRIP
      </text>
      <text x={232} y={248} fill="#FCA5A5" fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
        HAUL 10 KM STEEL PER $100K BIT
      </text>

      <rect x={218} y={282} width={274} height={110} rx={4} fill="rgba(14,30,52,0.85)" stroke="rgba(244,241,234,0.16)" />
      <text x={232} y={310} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
        FAILURE CASCADE &gt;200°C
      </text>
      <text x={232} y={336} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12.5}>
        • ELASTOMER SEALS MELT
      </text>
      <text x={232} y={358} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12.5}>
        • MUD-MOTOR SENSORS FRY
      </text>
      <text x={232} y={380} fill="#FCA5A5" fontFamily={FONTS.mono} fontSize={12.5} fontWeight={700}>
        • PLASTIC ROCK GRIPS PIPE
      </text>

      {/* RIGHT SIDE: Either pure >200°C Thermal Breakdown Cascade (rotary_fail) OR 1 MW Gyrotron Comparison (side_by_side) */}
      {mode === "rotary_fail" ? (
        <g>
          <rect x={610} y={56} width={478} height={378} rx={6} fill="rgba(14,26,44,0.88)" stroke="rgba(200,30,30,0.58)" strokeWidth={2} />
          <text x={636} y={92} fill="#FCA5A5" fontFamily={FONTS.mono} fontSize={13} fontWeight={700} letterSpacing={1.8}>
            DOWNHOLE HARDWARE SURVIVAL CURVE
          </text>
          {/* Animated Temperature Gauge Bar */}
          {[
            { label: "ELASTOMER SEALS", limit: "175°C MELT", pct: 0.94, color: EDITORIAL.signalCrimson },
            { label: "MUD-MOTOR ELECTRONICS", limit: "200°C FRY", pct: 0.88, color: EDITORIAL.signalCrimson },
            { label: "PDC DIAMOND CUTTERS", limit: "12 KM CHIP", pct: 0.78, color: EDITORIAL.oxidizedBrass },
            { label: "PLASTIC GRANITE SEIZE", limit: "180°C KOLA", pct: 1.0, color: EDITORIAL.signalCrimson },
          ].map((row, idx) => {
            const ry = 114 + idx * 66;
            const fillW = Math.round(interpolate(t, [0.05, 0.75], [24, 388 * row.pct], CLAMP));
            return (
              <g key={row.label}>
                <text x={636} y={ry + 16} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={21} fontWeight={700}>
                  {row.label}
                </text>
                <text x={1062} y={ry + 16} fill="#FCA5A5" fontFamily={FONTS.mono} fontSize={12.5} fontWeight={700} textAnchor="end">
                  {row.limit}
                </text>
                <rect x={636} y={ry + 26} width={426} height={18} rx={3} fill="rgba(244,241,234,0.10)" />
                <rect x={636} y={ry + 26} width={fillW} height={18} rx={3} fill={row.color} />
              </g>
            );
          })}
          <rect x={636} y={376} width={426} height={42} rx={4} fill="rgba(200,30,30,0.20)" stroke="rgba(200,30,30,0.6)" />
          <text x={849} y={403} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="middle">
            KOLA 1989 STOPPED AT 180°C • 500°C IMPOSSIBLE
          </text>
        </g>
      ) : (
        <g>
          <rect x={610} y={56} width={478} height={378} rx={6} fill="rgba(14,42,77,0.84)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
          <rect x={638} y={108} width={130} height={298} fill="#1E3048" stroke="rgba(200,155,84,0.34)" />
          {/* Vitrified obsidian glass wall along beam path */}
          <rect x={687} y={108} width={32} height={Math.max(20, rightY - 108)} fill="#091322" stroke="#38BDF8" strokeWidth={2} />
          {/* Stationary corrugated metallic waveguide */}
          <rect x={696} y={82} width={14} height={Math.max(26, rightY - 110)} fill="#94A3B8" />
          {/* 170 GHz millimeter-wave beam */}
          <line
            x1={703}
            y1={92}
            x2={703}
            y2={rightY}
            stroke={EDITORIAL.oxidizedBrass}
            strokeWidth={6}
            strokeDasharray="11 6"
            strokeDashoffset={-frame * 3.5}
          />
          <circle cx={703} cy={rightY} r={16 + Math.sin(frame * 0.45) * 3} fill="rgba(251,191,36,0.36)" />
          <circle cx={703} cy={rightY} r={8} fill="#FDE68A" />

          {/* Right telemetry */}
          <text x={792} y={134} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={52} fontWeight={700}>
            {beamDepthKm.toFixed(1)} KM
          </text>
          <text x={792} y={168} fill="#38BDF8" fontFamily={FONTS.mono} fontSize={16.5} fontWeight={700}>
            CRUST: {beamTempC}°C • TARGET HIT
          </text>

          <rect x={792} y={194} width={278} height={68} rx={4} fill="rgba(200,155,84,0.16)" stroke={EDITORIAL.oxidizedBrass} />
          <text x={806} y={222} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={21} fontWeight={700}>
            ZERO DOWNHOLE CONTACT
          </text>
          <text x={806} y={248} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={11.5} fontWeight={700}>
            NO BIT • NO SPINNING TORQUE
          </text>

          <rect x={792} y={282} width={278} height={110} rx={4} fill="rgba(10,22,40,0.78)" stroke="rgba(56,189,248,0.45)" />
          <text x={806} y={310} fill="#38BDF8" fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
            1 MW • 170 GHZ GYROTRON
          </text>
          <text x={806} y={336} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12.5}>
            • 2,500°C GRANITE SUBLIMATION
          </text>
          <text x={806} y={358} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12.5}>
            • SELF-VITRIFIED GLASS WALL
          </text>
          <text x={806} y={380} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12.5} fontWeight={700}>
            • ZERO BIT-SWAP TRIPS
          </text>
        </g>
      )}
    </svg>
  );
};

/**
 * Ep14 Custom Simulator 2 (v8.3 Dual-Layout & Dual-Mode):
 * - mode="obsidian_wall": 500 MPa inward rock squeeze resisted by self-vitrified obsidian glass armor
 * - mode="purge_loop": High-pressure N2/Ar purge gas cooling waveguide & sweeping vaporized granite ash upward
 */
export const VitrifiedBoreholeGlassSim: React.FC<{
  width?: number;
  height?: number;
  vertical?: boolean;
  mode?: "obsidian_wall" | "purge_loop";
}> = ({ width = 1120, height = 460, vertical = false, mode = "obsidian_wall" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = frame / Math.max(1, durationInFrames - 1);

  const glassThickness = interpolate(t, [0, 0.45, 1], [6, 16, 18], CLAMP);
  const pulse = Math.sin(frame * 0.25) * 3;
  const pressureMpa = Math.round(interpolate(t, [0, 0.5, 1], [320, 500, 500], CLAMP));
  const isPurge = mode === "purge_loop";

  if (vertical) {
    return (
      <svg width={width} height={height} viewBox="0 0 820 580" preserveAspectRatio="xMidYMid meet" style={{ display: "block", width: "100%", height: "100%" }}>
        <rect x={0} y={0} width={820} height={580} rx={8} fill="#0F2644" stroke="rgba(244,241,234,0.22)" strokeWidth={2} />
        <text x={32} y={42} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={15} fontWeight={700} letterSpacing={2.2}>
          500 MPA SELF-VITRIFYING OBSIDIAN WALL + PURGE GAS
        </text>
        {/* Cross section bore */}
        <rect x={60} y={76} width={700} height={352} rx={6} fill="#253447" stroke="rgba(244,241,234,0.18)" />
        {/* Vitrified black glass shell */}
        <rect x={280 - glassThickness} y={76} width={260 + glassThickness * 2} height={304} fill="#080F1A" stroke="#38BDF8" strokeWidth={3} />
        {/* Outer annulus */}
        <rect x={302} y={76} width={216} height={290} fill="#122742" />
        {/* Inner waveguide */}
        <rect x={380} y={76} width={60} height={224} fill="#64748B" stroke="#E2E8F0" strokeWidth={2} />
        {/* Beam */}
        <line x1={410} y1={84} x2={410} y2={364} stroke={EDITORIAL.oxidizedBrass} strokeWidth={10} strokeDasharray="12 6" strokeDashoffset={-frame * 4} />
        <ellipse cx={410} cy={368} rx={58} ry={16} fill="rgba(251,191,36,0.55)" />
        {/* Upward ash particles */}
        {[0, 1, 2, 3, 4].map((idx) => {
          const yUp = 356 - ((frame * 3.8 + idx * 48) % 236);
          return (
            <g key={idx}>
              <circle cx={340} cy={yUp} r={5} fill="#38BDF8" opacity={0.85} />
              <circle cx={480} cy={yUp} r={5} fill="#38BDF8" opacity={0.85} />
            </g>
          );
        })}
        {/* Telemetry footer */}
        <rect x={60} y={448} width={700} height={104} rx={6} fill="rgba(10,20,36,0.85)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={1.8} />
        <text x={84} y={490} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={36} fontWeight={700}>
          {pressureMpa} MPA CRUSH • SELF-SEALED GLASS SHELL
        </text>
        <text x={84} y={528} fill="#38BDF8" fontFamily={FONTS.mono} fontSize={16} fontWeight={700}>
          N2 / ARGON PURGE GAS SWEEPS VAPORIZED GRANITE ASH UPWARD
        </text>
      </svg>
    );
  }

  return (
    <svg width={width} height={height} viewBox="0 0 1120 460" preserveAspectRatio="xMidYMid meet" style={{ display: "block", width: "100%", height: "100%" }}>
      <rect x={0} y={0} width={1120} height={460} rx={8} fill="#0F2644" stroke="rgba(244,241,234,0.22)" strokeWidth={2} />
      <text x={36} y={38} fill={isPurge ? "#38BDF8" : EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2.2}>
        {isPurge
          ? "PRESSURIZED N2 / ARGON PURGE LOOP • CONTINUOUS GRANITE VAPOR EVACUATION"
          : "BOREHOLE CROSS-SECTION • 20 KM DEPTH • 500 MPA (5,000 ATM)"}
      </text>

      {/* Left: Crustal Cross-Section Diagram */}
      <rect x={36} y={56} width={604} height={378} rx={6} fill="#253447" stroke="rgba(244,241,234,0.2)" strokeWidth={1.8} />
      <text x={66} y={92} fill="rgba(244,241,234,0.65)" fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
        BASEMENT GRANITE
      </text>
      <text x={508} y={92} fill="rgba(244,241,234,0.65)" fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
        500°C CRUST
      </text>

      {/* Inward 500 MPa crushing stress arrows (prominent in obsidian_wall mode, dimmed in purge_loop mode) */}
      <g opacity={isPurge ? 0.34 : 1}>
        {[150, 224, 298].map((y) => (
          <g key={y}>
            <line x1={62 + pulse} y1={y} x2={176} y2={y} stroke={EDITORIAL.signalCrimson} strokeWidth={4} />
            <polygon points={`188,${y} 170,${y - 8} 170,${y + 8}`} fill={EDITORIAL.signalCrimson} />
            <line x1={614 - pulse} y1={y} x2={500} y2={y} stroke={EDITORIAL.signalCrimson} strokeWidth={4} />
            <polygon points={`488,${y} 506,${y - 8} 506,${y + 8}`} fill={EDITORIAL.signalCrimson} />
          </g>
        ))}
        <text x={118} y={346} fill="#FCA5A5" fontFamily={FONTS.condensed} fontSize={26} fontWeight={700} textAnchor="middle">
          {pressureMpa} MPA
        </text>
        <text x={118} y={368} fill="#FCA5A5" fontFamily={FONTS.mono} fontSize={11.5} fontWeight={700} textAnchor="middle">
          INWARD SQUEEZE
        </text>
      </g>

      {/* Self-vitrified glossy black obsidian glass liner */}
      <rect
        x={204 - glassThickness}
        y={56}
        width={268 + glassThickness * 2}
        height={338}
        fill="#070E1A"
        stroke={isPurge ? "rgba(56,189,248,0.55)" : "#38BDF8"}
        strokeWidth={isPurge ? 2.2 : 3.6}
      />
      {/* Annulus channel (upward purge gas + rock vapor) */}
      <rect x={224} y={56} width={228} height={320} fill={isPurge ? "#16355A" : "#122742"} />
      {/* Corrugated waveguide tube down center */}
      <rect x={306} y={56} width={64} height={246} fill="#64748B" stroke={isPurge ? "#38BDF8" : "#E2E8F0"} strokeWidth={isPurge ? 2.6 : 2} />
      {[84, 112, 140, 168, 196, 224, 252, 280].map((cy) => (
        <line key={cy} x1={308} y1={cy} x2={368} y2={cy} stroke="rgba(15,38,68,0.65)" strokeWidth={2} />
      ))}

      {/* Downward N2/Ar purge gas inside waveguide + 1 MW millimeter beam */}
      <line
        x1={338}
        y1={64}
        x2={338}
        y2={372}
        stroke={EDITORIAL.oxidizedBrass}
        strokeWidth={11}
        strokeDasharray="13 7"
        strokeDashoffset={-frame * 4.2}
      />
      {/* Sublimation hotspot */}
      <ellipse cx={338} cy={378} rx={68} ry={17} fill="rgba(251,191,36,0.45)" />
      <ellipse cx={338} cy={378} rx={36} ry={9} fill="#FDE68A" />

      {/* Upward ash + purge gas streams cleanly bounded below static arrowheads (y = 116..360) */}
      {(isPurge ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 1, 2, 3, 4, 5]).map((idx) => {
        const yUp = 360 - ((frame * (isPurge ? 4.8 : 3.6) + idx * 34) % 244);
        return (
          <g key={idx}>
            <circle cx={264 + Math.sin(idx + frame * 0.12) * 8} cy={yUp} r={isPurge ? 6 : 4.5} fill="#38BDF8" opacity={isPurge ? 0.95 : 0.78} />
            <circle cx={412 + Math.cos(idx + frame * 0.12) * 8} cy={yUp} r={isPurge ? 6 : 4.5} fill="#38BDF8" opacity={isPurge ? 0.95 : 0.78} />
          </g>
        );
      })}
      {/* Upward flow arrows */}
      <polygon points="264,74 255,94 273,94" fill="#38BDF8" />
      <polygon points="412,74 403,94 421,94" fill="#38BDF8" />

      {/* Right: 3 Structured Engineering Callout Cards (highlighted cleanly per active mode!) */}
      <rect
        x={664}
        y={56}
        width={420}
        height={114}
        rx={6}
        fill={isPurge ? "rgba(10,22,40,0.58)" : "rgba(10,22,40,0.92)"}
        stroke={isPurge ? "rgba(56,189,248,0.28)" : "#38BDF8"}
        strokeWidth={isPurge ? 1.5 : 2.6}
      />
      <text x={684} y={88} fill="#38BDF8" fontFamily={FONTS.mono} fontSize={12.5} fontWeight={700} letterSpacing={1.8}>
        1. SELF-VITRIFYING OBSIDIAN WALL
      </text>
      <text x={684} y={122} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={32} fontWeight={700}>
        ZERO STEEL CASING
      </text>
      <text x={684} y={150} fill="rgba(244,241,234,0.8)" fontFamily={FONTS.mono} fontSize={13}>
        RADIANT RIM MELTS &amp; FREEZES GLASS ARMOR
      </text>

      <rect
        x={664}
        y={188}
        width={420}
        height={114}
        rx={6}
        fill={isPurge ? "rgba(14,42,77,0.96)" : "rgba(10,22,40,0.72)"}
        stroke={isPurge ? "#38BDF8" : EDITORIAL.oxidizedBrass}
        strokeWidth={isPurge ? 2.8 : 1.8}
      />
      <text x={684} y={220} fill={isPurge ? "#38BDF8" : EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12.5} fontWeight={700} letterSpacing={1.8}>
        2. N2 / ARGON PURGE GAS LOOP
      </text>
      <text x={684} y={254} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={32} fontWeight={700}>
        UPWARD ASH EXHAUST
      </text>
      <text x={684} y={282} fill="rgba(244,241,234,0.84)" fontFamily={FONTS.mono} fontSize={13}>
        COOLS WAVEGUIDE • LIFTS VAPORIZED GRANITE
      </text>

      <rect x={664} y={320} width={420} height={114} rx={6} fill="rgba(14,42,77,0.88)" stroke="rgba(244,241,234,0.28)" strokeWidth={1.8} />
      <text x={684} y={352} fill={EDITORIAL.paperWarm} fontFamily={FONTS.mono} fontSize={12.5} fontWeight={700} letterSpacing={1.8}>
        3. HYBRID DRILLING STRATEGY
      </text>
      <text x={684} y={386} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={26} fontWeight={700}>
        0–5 KM ROTARY → 20 KM BEAM
      </text>
      <text x={684} y={414} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12.5} fontWeight={700}>
        FAST SHALLOW RIG + GYROTRON BASEMENT CRUST
      </text>
    </svg>
  );
};
