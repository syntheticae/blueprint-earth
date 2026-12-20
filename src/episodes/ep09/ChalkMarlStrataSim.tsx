import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import {
  FlowStream,
  ForceVectorOverlay,
  GeologicalStrataCrossSection,
  StepMechanismStage,
} from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type ChalkMarlSimMode = "seabed-strata-corridor" | "3d-winding-profile";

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
 * Blueprint Earth EP09 Signature v7.3 Simulator #1:
 *   Mode A ("seabed-strata-corridor"): Uses v7.3 GeologicalStrataCrossSection + ForceVectorOverlay showing
 *     English Channel seawater (11 bar), flooded fractured Upper Chalk, the 25m waterproof Cretaceous Chalk Marl
 *     ribbon, and swelling Gault Clay below.
 *   Mode B ("3d-winding-profile"): Folkestone-to-Sangatte 50.45 km longitudinal tectonic-fold cutaway with
 *     offshore acoustic seismic ship, jack-up survey boreholes, and live curve-tracked winding bore trajectory.
 */
export const ChalkMarlStrataSim: React.FC<{
  mode: ChalkMarlSimMode;
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  if (mode === "3d-winding-profile") {
    return <WindingProfileSim vertical={vertical} />;
  }
  return <SeabedStrataCorridorSim vertical={vertical} />;
};

const SeabedStrataCorridorSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const depthM = Math.round(interpolate(p, [0.05, 0.45], [32, 75], { ...CLAMP, easing: Easing.out(Easing.cubic) }));
  const headBar = interpolate(p, [0.05, 0.52], [4.2, 11.0], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  const strataW = vertical ? 836 : 1140;
  const strataH = vertical ? 540 : 540;
  const stageLeft = vertical ? 68 : 76;
  const stageTop = vertical ? 585 : 210;

  return (
    <ScadaBackdrop>
      {/* Main v7.3 GeologicalStrataCrossSection Container */}
      <div
        style={{
          position: "absolute",
          left: stageLeft,
          top: stageTop,
          width: strataW,
          height: strataH,
          border: `1.5px solid rgba(244, 241, 234, 0.24)`,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          overflow: "hidden",
        }}
      >
        <GeologicalStrataCrossSection
          width={strataW}
          height={strataH}
          borePath={`M 54 374 L ${strataW - 148} 374`}
          boreColor={EDITORIAL.oxidizedBrass}
          boreLabel="7.6M BORE · SEALED"
          showCutterhead={true}
          enterFrame={8}
          boreDurationFrames={Math.max(70, Math.round(durationInFrames * 0.65))}
          layers={[
            {
              name: "ENGLISH CHANNEL SEAWATER",
              detail: "500 DAILY SHIPS · 45M–60M WATER COLUMN",
              color: "#0C2744",
              topY: 0,
              bottomY: 112,
              waveAmp: 8,
            },
            {
              name: "FRACTURED UPPER & MIDDLE CHALK",
              detail: "WATER-FILLED FISSURES · INSTANT FLOOD RISK",
              color: "#222E3D",
              topY: 112,
              bottomY: 256,
              hatched: true,
            },
            {
              name: "CHALK MARL CORRIDOR (25–30M THICK)",
              detail: "95M-YEAR CLAY-RICH LIMESTONE · VIRTUALLY WATERPROOF",
              color: "#143A5E",
              topY: 256,
              bottomY: 406,
            },
            {
              name: "SWELLING GAULT CLAY",
              detail: "PLASTIC INWARD HEAVE · CRUSHES CONCRETE LININGS",
              color: "#3A231E",
              topY: 406,
              bottomY: 540,
              hatched: true,
            },
          ]}
        />

        {/* Hydrostatic downward pressure & upward Gault Clay crush vectors overlaid directly on strata */}
        <svg
          width={strataW}
          height={strataH}
          viewBox={`0 0 ${strataW} ${strataH}`}
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <ForceVectorOverlay
            x1={strataW - 96}
            y1={76}
            x2={strataW - 96}
            y2={238}
            label="11 BAR FLOOD"
            color={EDITORIAL.signalCrimson}
            enterFrame={18}
            labelDx={-14}
            textAnchor="end"
          />
          <ForceVectorOverlay
            x1={strataW - 96}
            y1={516}
            x2={strataW - 96}
            y2={422}
            label="CLAY CRUSH"
            color={EDITORIAL.signalCrimson}
            enterFrame={34}
            labelDx={-14}
            textAnchor="end"
          />
          {/* Water seepage fissures stalling right at top of Chalk Marl roof (kept cleanly left of 11 BAR FLOOD label) */}
          {[0.44, 0.54, 0.63].map((frac, i) => {
            const fx = Math.round(strataW * frac);
            return (
              <FlowStream
                key={i}
                d={`M ${fx} 112 L ${fx + (i % 2 === 0 ? 14 : -12)} 185 L ${fx} 248`}
                color="#60A5FA"
                width={3.5}
                speedPxPerFrame={2.8 + i * 0.4}
                dashArray="10 10"
              />
            );
          })}
          {/* Impermeable seal highlight border around the 25m Chalk Marl band */}
          <line x1={0} y1={256} x2={strataW} y2={256} stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} strokeDasharray="10 6" />
          <line x1={0} y1={406} x2={strataW} y2={406} stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} strokeDasharray="10 6" />
        </svg>
      </div>

      {/* SCADA Hydrostatic Stratigraphy Telemetry Card */}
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
          SEABED GEOLOGY // CHALK MARL LOCK
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "8px 14px" : "18px 22px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>SAFE CORRIDOR</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95 }}>
              25–30 <span style={{ fontSize: 20 }}>M</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>MAX SUBSEA DEPTH</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              -{depthM} <span style={{ fontSize: 20, color: "#60A5FA" }}>M</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>HYDROSTATIC HEAD</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 54, fontWeight: 700, color: EDITORIAL.crimsonText, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {headBar.toFixed(1)} <span style={{ fontSize: 18 }}>BAR</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>STRATUM AGE</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 54, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              95M <span style={{ fontSize: 18, color: EDITORIAL.mutedStone }}>YRS</span>
            </div>
          </div>
        </div>
        {!vertical && (
          <div style={{ marginTop: 22, paddingTop: 18, borderTop: "1px solid rgba(244, 241, 234, 0.14)", fontFamily: FONTS.body, fontSize: 16, lineHeight: 1.42, color: EDITORIAL.paperWarm }}>
            Every vertical meter matters: drift upward into fissured chalk and seawater drowns the heading; sink downward into Gault Clay and wet ground crushes the concrete ring.
          </div>
        )}
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "STRATA 01", title: "FLOODED UPPER CHALK", detail: "Fissures link directly to 11-bar English Channel seabed" },
            { code: "STRATA 02", title: "25M CHALK MARL", detail: "Clay-rich Cretaceous limestone seals water out naturally" },
            { code: "STRATA 03", title: "GAULT CLAY FLOOR", detail: "Soft swelling clay below crushes linings if penetrated" },
            { code: "STRATA 04", title: "SURGICAL THREADING", detail: "Three bores stay locked inside that 25-meter ribbon" },
          ]}
        />
      )}
    </ScadaBackdrop>
  );
};

/** Mode B: 50.45 km Folkestone -> Sangatte Folded Tectonic Bedsheet & Acoustic Seismic Borehole Profile */
const WindingProfileSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const vw = vertical ? 1080 : 1920;
  const vh = vertical ? 1920 : 1080;
  const px = vertical ? 68 : 78;
  const py = vertical ? 580 : 210;
  const pw = vertical ? 836 : 1140;
  const ph = vertical ? 550 : 540;

  // Deterministic sinuous Chalk Marl centerline across the folded Strait of Dover
  const sampleY = (u: number) => {
    const seaDip = Math.sin(u * Math.PI) * 145;
    const foldWave = Math.sin(u * Math.PI * 3.1 - 0.5) * 32;
    return py + 150 + seaDip + foldWave;
  };
  const samplePoints = Array.from({ length: 48 }, (_, i) => {
    const u = i / 47;
    const x = px + 36 + u * (pw - 72);
    const y = sampleY(u);
    return [x, y] as const;
  });

  const boreLine = samplePoints.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const upperRibbon = [
    ...samplePoints.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${(y - 44).toFixed(1)}`),
    ...[...samplePoints].reverse().map(([x, y]) => `L ${x.toFixed(1)} ${(y + 44).toFixed(1)}`),
    "Z",
  ].join(" ");

  const tbmU = interpolate(p, [0.06, 0.84], [0.06, 0.94], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const tbmX = px + 36 + tbmU * (pw - 72);
  const tbmY = sampleY(tbmU);
  const spinDeg = (frame * 11) % 360;
  const mappedKm = (tbmU * 50.45).toFixed(1);

  return (
    <ScadaBackdrop>
      <svg width="100%" height="100%" viewBox={`0 0 ${vw} ${vh}`} style={{ position: "absolute", inset: 0 }}>
        {/* Cutaway Box */}
        <rect x={px} y={py} width={pw} height={ph} fill="rgba(9, 13, 20, 0.92)" stroke="rgba(244, 241, 234, 0.24)" strokeWidth={2} />

        {/* Seawater Basin between UK Folkestone Cliffs and French Sangatte Coast */}
        <path
          d={`M ${px + pw * 0.14} ${py + 108} L ${px + pw * 0.84} ${py + 108} L ${px + pw * 0.78} ${py + 215} L ${px + pw * 0.22} ${py + 215} Z`}
          fill="rgba(14, 52, 92, 0.65)"
          stroke="#60A5FA"
          strokeWidth={1.8}
        />
        {/* Warped Prehistoric Chalk Marl Ribbon ("Crumpled Bedsheet") */}
        <path d={upperRibbon} fill="rgba(20, 58, 94, 0.78)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.2} />

        {/* Survey Vessel + Jack-Up Borehole Acoustic Ping Lines (starting cleanly below Strait label pill) */}
        {[0.28, 0.48, 0.68].map((bu, idx) => {
          const bx = px + 36 + bu * (pw - 72);
          const by = sampleY(bu);
          const pingProg = ((frame * 0.03 + idx * 0.33) % 1);
          const pingY = py + 158 + pingProg * Math.max(24, by - (py + 158));
          return (
            <g key={`borehole-${idx}`}>
              <rect x={bx - 16} y={py + 90} width={32} height={16} fill={EDITORIAL.boneWhite} />
              <line x1={bx} y1={py + 106} x2={bx} y2={by + 42} stroke="rgba(244, 241, 234, 0.36)" strokeWidth={1.6} strokeDasharray="5 5" />
              <circle cx={bx} cy={pingY} r={5 + pingProg * 6} fill="none" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} opacity={1 - pingProg * 0.85} />
              <circle cx={bx} cy={by} r={4.5} fill={EDITORIAL.oxidizedBrass} />
            </g>
          );
        })}

        {/* Opaque dark-blue label pill rendered ABOVE borehole lines so pings never strike text */}
        <rect
          x={px + pw * 0.5 - 208}
          y={py + 118}
          width={416}
          height={26}
          rx={4}
          fill="rgba(9, 22, 42, 0.92)"
          stroke="rgba(96, 165, 250, 0.45)"
          strokeWidth={1}
        />
        <text x={px + pw * 0.5} y={py + 135} fill="#93C5FD" fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="middle" letterSpacing={2.0}>
          STRAIT OF DOVER · 37.9 KM UNDERSEA CROSSING
        </text>

        {/* French Sangatte Coastal Fault Zone Highlight */}
        <rect x={px + pw * 0.74} y={py + 200} width={pw * 0.16} height={190} fill="rgba(200, 30, 30, 0.16)" stroke={EDITORIAL.signalCrimson} strokeWidth={1.8} strokeDasharray="6 6" />
        <text x={px + pw * 0.82} y={py + 412} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={11} fontWeight={700} textAnchor="middle">
          SANGATTE FAULTS (11 BAR)
        </text>

        {/* Winding 3D Bore Alignment Trajectory */}
        <path d={boreLine} fill="none" stroke="rgba(244, 241, 234, 0.28)" strokeWidth={12} strokeLinecap="round" />
        <FlowStream d={boreLine} color={EDITORIAL.oxidizedBrass} width={5} speedPxPerFrame={4.2} dashArray="20 14" />

        {/* Curve-Exact Spinning TBM Cutterhead Locked to the Winding 3D Path */}
        <g transform={`translate(${tbmX.toFixed(1)}, ${tbmY.toFixed(1)})`}>
          <circle r={16} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.oxidizedBrass} strokeWidth={3} />
          <g transform={`rotate(${spinDeg})`}>
            <line x1={-10} y1={0} x2={10} y2={0} stroke={EDITORIAL.boneWhite} strokeWidth={2.5} />
            <line x1={0} y1={-10} x2={0} y2={10} stroke={EDITORIAL.boneWhite} strokeWidth={2.5} />
          </g>
        </g>

        {/* Coastal Portal Labels */}
        <text x={px + 22} y={py + 62} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>
          UK · FOLKESTONE
        </text>
        <text x={px + pw - 22} y={py + 62} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="end">
          FRANCE · SANGATTE
        </text>
        <text x={px + 24} y={py + ph - 20} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} letterSpacing={1.4}>
          NON-LINEAR 3D ALIGNMENT: SWOOPS, CLIMBS &amp; CURVES TO STAY INSIDE CHALK MARL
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
          3D GEOLOGICAL THREADING // SURVEY
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "8px 14px" : "18px 22px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>TOTAL CROSSING</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              50.45 <span style={{ fontSize: 20, color: EDITORIAL.oxidizedBrass }}>KM</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>TRACKED PROGRESS</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {mappedKm} <span style={{ fontSize: 20 }}>KM</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>COMBINED BORES</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 54, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              153 <span style={{ fontSize: 18, color: EDITORIAL.mutedStone }}>KM</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>FRENCH FAULT HEAD</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 54, fontWeight: 700, color: EDITORIAL.crimsonText, lineHeight: 0.95 }}>
              11 <span style={{ fontSize: 18 }}>BAR</span>
            </div>
          </div>
        </div>
        {!vertical && (
          <div style={{ marginTop: 22, paddingTop: 18, borderTop: "1px solid rgba(244, 241, 234, 0.14)", fontFamily: FONTS.body, fontSize: 16, lineHeight: 1.42, color: EDITORIAL.paperWarm }}>
            Because tectonic folds warped the Chalk Marl like a crumpled bedsheet, seismic ships and jack-up test boreholes mapped a sinuous 3D corridor from shore to shore.
          </div>
        )}
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "SURVEY 01", title: "ACOUSTIC SEISMIC", detail: "Survey ships map folded seabed strata across 34 km strait" },
            { code: "SURVEY 02", title: "JACK-UP BOREHOLES", detail: "Offshore core rigs verify exact Chalk Marl depth & clay seal" },
            { code: "SURVEY 03", title: "CURVED 3D PATH", detail: "Tunnel dips & curves laterally instead of ruler-straight line" },
            { code: "SURVEY 04", title: "11-BAR FRENCH FAULTS", detail: "Fractured Sangatte chalk requires submarine-grade TBMs" },
          ]}
        />
      )}
    </ScadaBackdrop>
  );
};
