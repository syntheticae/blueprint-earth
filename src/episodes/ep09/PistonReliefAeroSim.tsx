import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { FlowStream, PressureWaveTube, StepMechanismStage } from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type PistonAeroMode = "sealed-bore-airwall" | "250m-relief-ducts";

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
 * Blueprint Earth EP09 Signature v7.3 Simulator #3:
 *   Mode A ("sealed-bore-airwall"): Uses v7.3 PressureWaveTube (reliefDuctsOpen=false) + 45% blockage
 *     cross-section proving how an 800m shuttle at 160 km/h becomes a giant syringe slamming +4.2 kPa air walls.
 *   Mode B ("250m-relief-ducts"): Uses v7.3 PressureWaveTube (reliefDuctsOpen=true) + 3-tube arched
 *     overhead cross-duct equalizer diagram with motorized butterfly damper slashing drag by 30%.
 */
export const PistonReliefAeroSim: React.FC<{
  mode: PistonAeroMode;
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  if (mode === "250m-relief-ducts") {
    return <ReliefDuctsOpenSim vertical={vertical} />;
  }
  return <SealedBoreAirWallSim vertical={vertical} />;
};

const SealedBoreAirWallSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const bowKpa = interpolate(p, [0.06, 0.55], [0.8, 4.2], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const dragPct = Math.round(interpolate(p, [0.06, 0.6], [100, 148], CLAMP));

  const tubeW = vertical ? 836 : 1140;
  const tubeH = 264;
  const leftX = vertical ? 68 : 78;
  const topY = vertical ? 575 : 210;

  return (
    <ScadaBackdrop>
      {/* Top Stage: v7.3 PressureWaveTube (SEALED BORE — UNVENTED AIR WALL) */}
      <div
        style={{
          position: "absolute",
          left: leftX,
          top: topY,
          width: tubeW,
          height: tubeH,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: `1.5px solid rgba(235, 74, 74, 0.50)`,
          padding: "8px 0",
        }}
      >
        <PressureWaveTube
          width={tubeW}
          height={tubeH - 16}
          reliefDuctsOpen={false}
          trainSpeedLabel="160 KM/H · 800M SHUTTLE"
          pressureLabel="UNVENTED BORE: +4.2 KPA BOW WALL · -2.1 KPA STERN SUCTION"
          accentColor={EDITORIAL.oxidizedBrass}
        />
      </div>

      {/* Lower Stage: 7.6m Bore Cross-Section Blockage Ratio Diagram (45% Syringe Plunger) */}
      <svg
        width={tubeW}
        height={248}
        viewBox={`0 0 ${tubeW} 248`}
        style={{
          position: "absolute",
          left: leftX,
          top: topY + tubeH + 22,
          backgroundColor: "rgba(9, 13, 20, 0.90)",
          border: "1px solid rgba(244, 241, 234, 0.22)",
        }}
      >
        <text x={24} y={32} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={vertical ? 12 : 13} fontWeight={700} letterSpacing={vertical ? 1.4 : 2}>
          {vertical ? "BLOCKAGE PHYSICS // 800M SHUTTLE IN 7.6M BORE" : "BLOCKAGE RATIO PHYSICS // 800M DOUBLE-DECK SHUTTLE IN 7.6M CONCRETE CYLINDER"}
        </text>
        {/* Cross-section circular concrete bore */}
        <circle cx={vertical ? 128 : 154} cy={142} r={vertical ? 72 : 82} fill="rgba(14, 42, 77, 0.35)" stroke={EDITORIAL.boneWhite} strokeWidth={4} />
        {/* Large rectangular double-deck shuttle silhouette filling ~45% of area */}
        <rect x={vertical ? 88 : 110} y={vertical ? 94 : 88} width={vertical ? 80 : 88} height={vertical ? 96 : 106} rx={12} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.signalCrimson} strokeWidth={3} />
        <text x={vertical ? 128 : 154} y={140} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="middle">
          45%
        </text>
        <text x={vertical ? 128 : 154} y={158} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={10} fontWeight={700} textAnchor="middle">
          BLOCKAGE
        </text>
        {/* Tight annulus gap callout */}
        <text x={vertical ? 236 : 282} y={96} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={vertical ? 30 : 36} fontWeight={700}>
          {vertical ? "AIR TRAPPED AHEAD OF THE NOSE" : "AIR CANNOT ESCAPE AROUND THE HULL"}
        </text>
        <text x={vertical ? 236 : 282} y={132} fill={EDITORIAL.mutedStone} fontFamily={FONTS.body} fontSize={vertical ? 15 : 17}>
          {vertical ? "Displaced air piles ahead like a steel syringe plunger —" : "Displaced air piles up ahead of the nose like a syringe plunger —"}
        </text>
        <text x={vertical ? 236 : 282} y={158} fill={EDITORIAL.mutedStone} fontFamily={FONTS.body} fontSize={vertical ? 15 : 17}>
          {vertical ? "spiking +4.2 kPa, popping ears & draining traction MW." : "spiking pressure past +4.2 kPa, popping eardrums & draining traction MW."}
        </text>
        <FlowStream d={`M ${vertical ? 236 : 282} 198 L ${tubeW - 36} 198`} color={EDITORIAL.signalCrimson} width={6} speedPxPerFrame={6.5} />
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
          borderTop: `3px solid ${EDITORIAL.signalCrimson}`,
          padding: vertical ? "12px 18px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.4, color: EDITORIAL.crimsonText, marginBottom: vertical ? 6 : 14 }}>
          PISTON-EFFECT AIR WALL // UNVENTED
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "8px 14px" : "18px 22px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>NOSE WAVE SPIKE</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.crimsonText, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              +{bowKpa.toFixed(1)} <span style={{ fontSize: 20 }}>KPA</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>DRAG PENALTY</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {dragPct}<span style={{ fontSize: 24, color: EDITORIAL.crimsonText }}>%</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>TRAIN SPEED</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 54, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              160 <span style={{ fontSize: 18, color: EDITORIAL.oxidizedBrass }}>KM/H</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>BORE DIAMETER</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 54, fontWeight: 700, color: "#60A5FA", lineHeight: 0.95 }}>
              7.6 <span style={{ fontSize: 18 }}>M</span>
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.signalCrimson}
          steps={[
            { code: "AERO 01", title: "45% BORE BLOCKAGE", detail: "800m freight shuttle fills almost half the 7.6m concrete tube" },
            { code: "AERO 02", title: "+4.2 KPA BOW WALL", detail: "Trapped air piles up in front of nose like a steel piston" },
            { code: "AERO 03", title: "STERN SUCTION WAKE", detail: "Deep low-pressure trough trails behind the rear locomotive" },
            { code: "AERO 04", title: "POWER & EARDRUM SPIKE", detail: "Aerodynamic drag surges unless pressure vents every 250m" },
          ]}
        />
      )}
    </ScadaBackdrop>
  );
};

/** Mode B: 187 Two-Meter Overhead Piston-Relief Arches Every 250m + Motorized Butterfly Damper (-30% Drag) */
const ReliefDuctsOpenSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const dragDrop = Math.round(interpolate(p, [0.08, 0.62], [4, 30], { ...CLAMP, easing: Easing.out(Easing.cubic) }));
  const damperAngle = interpolate(p, [0.72, 0.92], [0, 72], CLAMP);

  const tubeW = vertical ? 836 : 1140;
  const tubeH = 264;
  const leftX = vertical ? 68 : 78;
  const topY = vertical ? 575 : 210;

  return (
    <ScadaBackdrop>
      {/* Top Stage: v7.3 PressureWaveTube (RELIEF DUCTS OPEN — EQUALIZING INTO TWIN BORE!) */}
      <div
        style={{
          position: "absolute",
          left: leftX,
          top: topY,
          width: tubeW,
          height: tubeH,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: `1.5px solid ${EDITORIAL.oxidizedBrass}`,
          padding: "8px 0",
        }}
      >
        <PressureWaveTube
          width={tubeW}
          height={tubeH - 16}
          reliefDuctsOpen={true}
          trainSpeedLabel="160 KM/H · VENTED LOOP"
          pressureLabel="187 RELIEF DUCTS OPEN: -30% AERODYNAMIC DRAG"
          accentColor={EDITORIAL.oxidizedBrass}
        />
      </div>

      {/* Lower Stage: 3-Tube Cross-Section Showing 2m Overhead Relief Arch Jumping Over Service Tunnel */}
      <svg
        width={tubeW}
        height={248}
        viewBox={`0 0 ${tubeW} 248`}
        style={{
          position: "absolute",
          left: leftX,
          top: topY + tubeH + 22,
          backgroundColor: "rgba(9, 13, 20, 0.90)",
          border: "1px solid rgba(244, 241, 234, 0.22)",
        }}
      >
        <text x={24} y={32} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={vertical ? 12 : 13} fontWeight={700} letterSpacing={vertical ? 1.4 : 2}>
          {vertical ? "3-TUBE RELIEF ARCH // 2M DUCT EVERY 250M" : "3-TUBE OVERHEAD RELIEF ARCH // 2M DUCT EVERY 250M + MOTORIZED BUTTERFLY DAMPER"}
        </text>
        {/* Overhead 2m Arch Connecting Left & Right Rail Bores ABOVE Central Service Tunnel */}
        <path
          d={`M ${tubeW * 0.22} 145 Q ${tubeW * 0.5} 30 ${tubeW * 0.78} 145`}
          fill="none"
          stroke="rgba(14, 42, 77, 0.92)"
          strokeWidth={34}
          strokeLinecap="round"
        />
        <FlowStream
          d={`M ${tubeW * 0.22} 145 Q ${tubeW * 0.5} 30 ${tubeW * 0.78} 145`}
          color={EDITORIAL.oxidizedBrass}
          width={6}
          speedPxPerFrame={5.0}
        />
        {/* Motorized Steel Butterfly Damper at Arch Crown */}
        <g transform={`translate(${tubeW * 0.5}, 88)`}>
          <circle r={19} fill={EDITORIAL.obsidian} stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
          <line
            x1={-15}
            y1={0}
            x2={15}
            y2={0}
            stroke={damperAngle > 40 ? EDITORIAL.signalCrimson : EDITORIAL.boneWhite}
            strokeWidth={4.5}
            transform={`rotate(${damperAngle})`}
          />
        </g>

        {/* Left 7.6m Running Rail Bore (High-Pressure Bow Air) */}
        <circle cx={tubeW * 0.22} cy={166} r={54} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.boneWhite} strokeWidth={3} />
        <text x={tubeW * 0.22} y={163} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="middle">
          RAIL NORTH
        </text>
        <text x={tubeW * 0.22} y={180} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={11} fontWeight={700} textAnchor="middle">
          7.6M BORE
        </text>

        {/* Center 4.8m Service Tunnel (Isolated +50 Pa Safe Zone!) */}
        <circle cx={tubeW * 0.5} cy={176} r={34} fill="rgba(14, 42, 77, 0.65)" stroke="#60A5FA" strokeWidth={2.5} />
        <text x={tubeW * 0.5} y={179} fill="#93C5FD" fontFamily={FONTS.mono} fontSize={10} fontWeight={700} textAnchor="middle">
          4.8M SVC
        </text>

        {/* Right 7.6m Running Rail Bore (Low-Pressure Relief Sink) */}
        <circle cx={tubeW * 0.78} cy={166} r={54} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.boneWhite} strokeWidth={3} />
        <text x={tubeW * 0.78} y={163} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="middle">
          RAIL SOUTH
        </text>
        <text x={tubeW * 0.78} y={180} fill="#60A5FA" fontFamily={FONTS.mono} fontSize={11} fontWeight={700} textAnchor="middle">
          RELIEF SINK
        </text>

        <text x={tubeW * 0.5} y={232} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={11} fontWeight={700} textAnchor="middle">
          {vertical ? "BUTTERFLY DAMPER SLAMS SHUT IN SECONDS TO ISOLATE SMOKE" : "STEEL BUTTERFLY DAMPER SLAMS SHUT IN SECONDS DURING SMOKE INCIDENTS TO ISOLATE BORES"}
        </text>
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
          borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`,
          padding: vertical ? "12px 18px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.4, color: EDITORIAL.oxidizedBrass, marginBottom: vertical ? 6 : 14 }}>
          PISTON-RELIEF EQUALIZER // TELEMETRY
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "8px 14px" : "18px 22px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>DRAG REDUCTION</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              -{dragDrop}<span style={{ fontSize: 24 }}>%</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>OVERHEAD ARCHES</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              187 <span style={{ fontSize: 18, color: EDITORIAL.mutedStone }}>DUCTS</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>SPACING INTERVAL</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 54, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              250 <span style={{ fontSize: 18, color: EDITORIAL.oxidizedBrass }}>M</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>DUCT DIAMETER</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 54, fontWeight: 700, color: "#60A5FA", lineHeight: 0.95 }}>
              2.0 <span style={{ fontSize: 18 }}>M</span>
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "VENT 01", title: "250M RELIEF ARCHES", detail: "187 two-meter tubes bridge both rail bores above center" },
            { code: "VENT 02", title: "BOW AIR BLEEDS OVER", detail: "High-pressure nose wave vents smoothly into parallel tube" },
            { code: "VENT 03", title: "-30% DRAG DROP", detail: "Relief flow loops back behind train wake, cutting power load" },
            { code: "VENT 04", title: "FIRE DAMPER LOCK", detail: "Motorized butterfly valves slam shut to block smoke crossing" },
          ]}
        />
      )}
    </ScadaBackdrop>
  );
};
