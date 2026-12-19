import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { FlowStream, ForceVectorOverlay, StepMechanismStage } from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type ConcreteFoundationMode = "concrete-pump" | "piled-raft";

const StructuralDarkStage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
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
 * Blueprint Earth EP07 Signature Physics Simulator #3:
 *   Mode A ("concrete-pump"): 600-Meter High-Pressure Concrete Pumping Simulator
 *     (250+ bar dual-cylinder hydraulic piston pump firing ice-chilled <10°C self-compacting C85 mix straight up 600m).
 *   Mode B ("piled-raft"): 105-Meter Deep 270-Pile Raft Foundation Simulator
 *     anchoring 900,000 metric tons via a 5m-thick raft & 1.8m-wide bored piles through Red Sea coral limestone.
 */
export const ConcretePumpFoundationSim: React.FC<{
  mode: ConcreteFoundationMode;
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  if (mode === "piled-raft") {
    return <PiledRaftFoundationSim vertical={vertical} />;
  }
  return <ConcretePumpRiserSim vertical={vertical} />;
};

const ConcretePumpRiserSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const climb = interpolate(p, [0.06, 0.82], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
  const heightM = Math.round(interpolate(climb, [0, 1], [60, 606], CLAMP));
  const hydroBar = Math.round(interpolate(climb, [0, 1], [15, 145], CLAMP));
  const frictionBar = Math.round(interpolate(climb, [0, 1], [12, 108], CLAMP));
  const totalBar = hydroBar + frictionBar;

  // Dual-cylinder hydraulic piston alternating stroke
  const strokeA = Math.sin(frame * 0.24) * 26;
  const strokeB = -strokeA;

  const pipeX = vertical ? 310 : 490;
  const topY = vertical ? 610 : 185;
  const botY = vertical ? 1270 : 795;
  const span = botY - topY;
  const fillTopY = botY - climb * span;

  return (
    <StructuralDarkStage>
      <svg
        width="100%"
        height="100%"
        viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Background Megatall Structural Silhouette Behind Vertical Concrete Riser */}
        <polygon
          points={`${pipeX - 115},${botY} ${pipeX - 24},${topY - 22} ${pipeX + 24},${topY - 22} ${pipeX + 115},${botY}`}
          fill="rgba(14, 42, 77, 0.34)"
          stroke="rgba(244, 241, 234, 0.22)"
          strokeWidth={1.8}
        />

        {/* Altitude Benchmarks Along the 600m Riser */}
        {[
          { frac: 1.0, lbl: "+606M POUR DECK" },
          { frac: 0.55, lbl: "+330M (EIFFEL TOWER)" },
          { frac: 0.0, lbl: "0M 250-BAR PUMP STATION" },
        ].map((mk) => {
          const y = botY - mk.frac * span;
          return (
            <g key={mk.lbl}>
              <line x1={pipeX - 140} y1={y} x2={pipeX + 190} y2={y} stroke="rgba(244,241,234,0.22)" strokeDasharray="6 6" />
              <text x={pipeX + 202} y={y + 4} fill={mk.frac === 1 ? EDITORIAL.oxidizedBrass : EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
                {mk.lbl}
              </text>
            </g>
          );
        })}

        {/* Heavy-Wall Seamless 125mm Steel Concrete Riser Pipe */}
        <rect x={pipeX - 16} y={topY} width={32} height={span} fill="rgba(9, 13, 20, 0.88)" stroke={EDITORIAL.boneWhite} strokeWidth={2.6} />

        {/* Live Pressurized Liquid C85 Concrete Column Rising Upward */}
        <rect x={pipeX - 12} y={fillTopY} width={24} height={botY - fillTopY} fill="rgba(200, 155, 84, 0.34)" />
        <FlowStream
          d={`M ${pipeX} ${botY - 6} L ${pipeX} ${Math.max(topY + 6, fillTopY)}`}
          color={EDITORIAL.oxidizedBrass}
          width={8}
          speedPxPerFrame={5.4}
          dashArray="16 12"
          opacity={0.95}
        />

        {/* Active Pour Nozzle Boom at Climb Tip */}
        <circle cx={pipeX} cy={fillTopY} r={12} fill={EDITORIAL.oxidizedBrass} stroke={EDITORIAL.boneWhite} strokeWidth={2.5} />

        {/* Dual-Cylinder 250-Bar Hydraulic Piston Pump Chamber at Ground Level */}
        <g transform={`translate(${pipeX - 205}, ${botY - 64})`}>
          <rect x={0} y={0} width={165} height={74} rx={4} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.4} />
          {/* Cylinder A */}
          <rect x={14} y={12} width={108} height={20} fill="rgba(9,13,20,0.85)" stroke={EDITORIAL.boneWhite} strokeWidth={1.4} />
          <rect x={46 + strokeA} y={14} width={24} height={16} fill={EDITORIAL.oxidizedBrass} />
          {/* Cylinder B */}
          <rect x={14} y={42} width={108} height={20} fill="rgba(9,13,20,0.85)" stroke={EDITORIAL.boneWhite} strokeWidth={1.4} />
          <rect x={46 + strokeB} y={44} width={24} height={16} fill={EDITORIAL.crimsonText} />
          {/* Pipe elbow connecting pistons to vertical riser */}
          <line x1={165} y1={36} x2={192} y2={36} stroke={EDITORIAL.oxidizedBrass} strokeWidth={8} />
          <text x={82} y={-10} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="middle">
            DUAL 250-BAR PISTONS
          </text>
          <text x={82} y={92} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="middle">
            FLAKE-ICE MIX &lt;10°C
          </text>
        </g>

        {/* Pressure Budget Breakdown Bars (16:9 Right Zone) */}
        {!vertical && (
          <g>
            <rect x={960} y={500} width={860} height={295} fill="rgba(9, 13, 20, 0.90)" stroke="rgba(244,241,234,0.18)" strokeWidth={1.6} />
            <text x={988} y={534} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2.2}>
              PIPELINE PRESSURE BUDGET · WHY ORDINARY CONCRETE SEIZES
            </text>
            {[
              { label: "DEAD GRAVITY HEAD (606M COLUMN)", val: `${hydroBar} BAR`, frac: hydroBar / 260, col: EDITORIAL.blueprintNavy, border: EDITORIAL.boneWhite },
              { label: "STEEL PIPE-WALL FRICTION LOSS", val: `${frictionBar} BAR`, frac: frictionBar / 260, col: "rgba(200, 155, 84, 0.45)", border: EDITORIAL.oxidizedBrass },
              { label: "TOTAL PUMP DISCHARGE PRESSURE", val: `${totalBar} BAR (3,670 PSI)`, frac: totalBar / 260, col: "rgba(200, 30, 30, 0.48)", border: EDITORIAL.signalCrimson },
            ].map((row, idx) => {
              const ry = 568 + idx * 72;
              return (
                <g key={row.label}>
                  <text x={988} y={ry} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
                    {row.label}
                  </text>
                  <text x={1792} y={ry} fill={row.border} fontFamily={FONTS.mono} fontSize={15} fontWeight={700} textAnchor="end">
                    {row.val}
                  </text>
                  <rect x={988} y={ry + 12} width={804} height={24} fill="rgba(244,241,234,0.08)" />
                  <rect x={988} y={ry + 12} width={Math.max(12, 804 * Math.min(1, row.frac))} height={24} fill={row.col} stroke={row.border} strokeWidth={2} />
                </g>
              );
            })}
          </g>
        )}
      </svg>

      {/* Live Concrete Pump Telemetry Card */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 100,
          left: vertical ? 68 : undefined,
          top: vertical ? 364 : 185,
          width: vertical ? undefined : 860,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderTop: `3px solid ${EDITORIAL.oxidizedBrass}`,
          padding: vertical ? "14px 20px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.8, color: EDITORIAL.oxidizedBrass, marginBottom: 10 }}>
          ULTRA-HIGH-PRESSURE CONCRETE RISER // C85 SELF-COMPACTING
        </div>
        <div style={{ display: "grid", gridTemplateColumns: vertical ? "1fr 1fr" : "1fr 1fr 1fr 1fr", gap: vertical ? "8px 16px" : "14px 20px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>PUMP ALTITUDE</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 44 : 56, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {heightM} <span style={{ fontSize: 20, color: EDITORIAL.oxidizedBrass }}>M</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>LINE PRESSURE</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 44 : 56, fontWeight: 700, color: EDITORIAL.crimsonText, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {totalBar} <span style={{ fontSize: 20 }}>BAR</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>CHILLED MIX TEMP</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 44 : 56, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              9.4 <span style={{ fontSize: 20, color: EDITORIAL.oxidizedBrass }}>°C</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>POUR WINDOW</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 44 : 56, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95 }}>
              NIGHT
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "POUR 01", title: "CRUSHED FLAKE ICE", detail: "Chills liquid C85 mix below 10°C against 45°C heat" },
            { code: "POUR 02", title: "250-BAR PISTONS", detail: "Dual hydraulic cylinders slam mix into 125mm steel riser" },
            { code: "POUR 03", title: "ANTI-SEGREGATION", detail: "Silica fume & superplasticizers stop gravel jamming" },
            { code: "POUR 04", title: "600M+ VERTICAL LIFT", detail: "Unbroken liquid rock column pours 500,000 m³ core" },
          ]}
        />
      )}
    </StructuralDarkStage>
  );
};

/** Mode B: 105-Meter Deep 270-Pile Raft Foundation Anchoring 900,000 Tons Into Red Sea Coral Limestone */
const PiledRaftFoundationSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const pileDepth = interpolate(p, [0.08, 0.72], [18, 105], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const loadTons = Math.round(interpolate(p, [0.08, 0.72], [180000, 900000], CLAMP));

  const leftX = vertical ? 68 : 110;
  const rightX = vertical ? 895 : 1220;
  const groundY = vertical ? 764 : 340;
  const deepY = vertical ? 1326 : 810;
  const depthSpan = deepY - groundY;
  const midX = (leftX + rightX) / 2;
  const pileCount = vertical ? 9 : 13;

  return (
    <StructuralDarkStage>
      <svg
        width="100%"
        height="100%"
        viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
        style={{ position: "absolute", inset: 0 }}
      >
        {/* 3 Geological Red Sea Coastal Strata Layers */}
        <rect x={leftX} y={groundY} width={rightX - leftX} height={depthSpan * 0.22} fill="rgba(168, 164, 155, 0.14)" />
        <rect x={leftX} y={groundY + depthSpan * 0.22} width={rightX - leftX} height={depthSpan * 0.42} fill="rgba(14, 42, 77, 0.34)" />
        <rect x={leftX} y={groundY + depthSpan * 0.64} width={rightX - leftX} height={depthSpan * 0.36} fill="rgba(14, 42, 77, 0.62)" />

        {/* Strata Divider Hairlines (rendered behind piles; labels render AFTER piles inside crisp dark pills!) */}
        {[
          groundY,
          groundY + depthSpan * 0.22,
          groundY + depthSpan * 0.64,
          deepY,
        ].map((sy, idx) => (
          <line key={`sline-${idx}`} x1={leftX} y1={sy} x2={rightX} y2={sy} stroke="rgba(244,241,234,0.28)" strokeDasharray="8 6" />
        ))}

        {/* Tower Base Core & Massive 900,000-Ton Downward Force Vector (label cleanly centered ABOVE tower top, off diagonal lines) */}
        <polygon
          points={`${midX - 180},${groundY - 46} ${midX - 115},${groundY - 154} ${midX + 115},${groundY - 154} ${midX + 180},${groundY - 46}`}
          fill="rgba(14, 42, 77, 0.72)"
          stroke={EDITORIAL.boneWhite}
          strokeWidth={2.2}
        />
        <ForceVectorOverlay
          x1={midX}
          y1={groundY - 146}
          x2={midX}
          y2={groundY - 58}
          label=""
          color={EDITORIAL.signalCrimson}
          enterFrame={8}
        />
        <rect
          x={midX - 96}
          y={groundY - 190}
          width={192}
          height={28}
          rx={3}
          fill="rgba(9, 13, 20, 0.94)"
          stroke={EDITORIAL.signalCrimson}
          strokeWidth={1.6}
        />
        <text
          x={midX}
          y={groundY - 171}
          fill={EDITORIAL.boneWhite}
          fontFamily={FONTS.mono}
          fontSize={14}
          fontWeight={700}
          letterSpacing={1.4}
          textAnchor="middle"
        >
          900,000 TONS ↓
        </text>

        {/* 5-Meter-Thick Reinforced Concrete Mat Raft Cap */}
        <rect
          x={midX - (vertical ? 340 : 440)}
          y={groundY - 46}
          width={vertical ? 680 : 880}
          height={46}
          fill={EDITORIAL.blueprintNavy}
          stroke={EDITORIAL.oxidizedBrass}
          strokeWidth={3.2}
        />
        <text x={midX} y={groundY - 18} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} textAnchor="middle" letterSpacing={2}>
          5M-THICK REINFORCED CONCRETE RAFT (7,500 M² FOOTPRINT)
        </text>

        {/* 270 Cast-In-Place Concrete Bored Piles (105m Deep) + Animated Upward Skin-Friction Vectors */}
        {Array.from({ length: pileCount }, (_, idx) => {
          const u = idx / (pileCount - 1);
          const spanW = vertical ? 600 : 800;
          const px = midX - spanW / 2 + u * spanW;
          const centerBias = 1 - Math.abs(u - 0.5) * 1.15;
          const maxPileH = depthSpan * (0.58 + 0.42 * centerBias);
          const curH = maxPileH * (pileDepth / 105);
          return (
            <g key={`pile-${idx}`}>
              <rect
                x={px - 9}
                y={groundY}
                width={18}
                height={curH}
                fill="rgba(244, 241, 234, 0.85)"
                stroke={EDITORIAL.oxidizedBrass}
                strokeWidth={1.6}
              />
              {curH > 80 && (
                <FlowStream
                  d={`M ${px} ${(groundY + curH - 8).toFixed(1)} L ${px} ${(groundY + 14).toFixed(1)}`}
                  color={EDITORIAL.oxidizedBrass}
                  width={3}
                  speedPxPerFrame={3.0}
                  dashArray="8 14"
                  opacity={0.85}
                />
              )}
            </g>
          );
        })}

        {/* Strata Labels rendered AFTER piles inside crisp dark translucent pill badges so ZERO piles or raft ever obscure text */}
        {[
          { y: groundY + 10, lbl: "0M · RED SEA COASTAL GRADE (OBHUR CREEK)", w: 356, accent: false },
          { y: groundY + depthSpan * 0.22 + 10, lbl: "-22M · SOFT CORAL LIMESTONE & MARINE FILL", w: 368, accent: false },
          { y: groundY + depthSpan * 0.64 + 10, lbl: "-68M · DENSE SILTY SANDSTONE BEDROCK", w: 332, accent: false },
          { y: deepY - 30, lbl: "-105M · MAX BORED PILE TOE (270 PILES · Ø1.5–1.8M)", w: 416, accent: true },
        ].map((st) => (
          <g key={st.lbl}>
            <rect
              x={leftX + 10}
              y={st.y}
              width={st.w}
              height={24}
              rx={3}
              fill="rgba(9, 13, 20, 0.94)"
              stroke={st.accent ? EDITORIAL.oxidizedBrass : "rgba(244, 241, 234, 0.24)"}
              strokeWidth={1.2}
            />
            <text
              x={leftX + 20}
              y={st.y + 16}
              fill={st.accent ? EDITORIAL.oxidizedBrass : EDITORIAL.boneWhite}
              fontFamily={FONTS.mono}
              fontSize={12}
              fontWeight={700}
            >
              {st.lbl}
            </text>
          </g>
        ))}
      </svg>

      {/* Geotechnical Foundation Telemetry Card */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 80,
          left: vertical ? 68 : undefined,
          top: vertical ? 356 : 195,
          width: vertical ? undefined : 560,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`,
          padding: vertical ? "12px 18px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.8, color: EDITORIAL.oxidizedBrass, marginBottom: vertical ? 6 : 10 }}>
          GEOTECHNICAL PILED-RAFT // RED SEA COAST
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "6px 14px" : "18px 24px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>MAX PILE DEPTH</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {Math.round(pileDepth)} <span style={{ fontSize: 18 }}>M</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>BORED PILES</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              270 <span style={{ fontSize: 18, color: EDITORIAL.mutedStone }}>Ø1.8M</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>TOWER DEAD LOAD</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 36 : 50, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {loadTons.toLocaleString("en-US")} <span style={{ fontSize: 16, color: EDITORIAL.crimsonText }}>T</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>RAFT THICKNESS</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 38 : 54, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              5.0 <span style={{ fontSize: 18, color: EDITORIAL.oxidizedBrass }}>M</span>
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "GEO 01", title: "CORAL LIMESTONE", detail: "Porous coastal bedrock cannot bear 900,000 tons shallow" },
            { code: "GEO 02", title: "270 BORED PILES", detail: "Drilled 1.5–1.8m wide cages plunged 105m deep" },
            { code: "GEO 03", title: "SKIN FRICTION GRIP", detail: "Shaft shear distributes tower weight down entire length" },
            { code: "GEO 04", title: "ZERO DIFFERENTIAL TILT", detail: "5m concrete raft locks Y-wings into single rigid base" },
          ]}
        />
      )}
    </StructuralDarkStage>
  );
};
