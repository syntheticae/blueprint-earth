import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { FlowStream, StepMechanismStage, ThermalGradientTube } from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type WaterReuseMode = "evaporative-vs-closedloop" | "waste-heat-district";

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
 * Blueprint Earth EP08 Signature v7.2 Simulator #5:
 *   Mode A ("evaporative-vs-closedloop"): Open-loop evaporative tower burning 5,000,000 gal/day vs warm-water (45°C)
 *     chillerless closed-loop dry cooler (near-zero daily water loss) using v7.2 ThermalGradientTube.
 *   Mode B ("waste-heat-district"): 60°C warm liquid-cooling exhaust piped into Nordic/European municipal district
 *     heating grids and industrial greenhouses — turning 1 GW of AI heat into zero-carbon home heating.
 */
export const ClosedLoopWaterReuseSim: React.FC<{
  mode: WaterReuseMode;
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  if (mode === "waste-heat-district") {
    return <WasteHeatDistrictSim vertical={vertical} />;
  }
  return <EvapVsClosedLoopSim vertical={vertical} />;
};

const EvapVsClosedLoopSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const evapGal = Math.round(interpolate(p, [0.06, 0.65], [850000, 5000000], { ...CLAMP, easing: Easing.out(Easing.cubic) }));
  const vw = vertical ? 1080 : 1920;
  const vh = vertical ? 1920 : 1080;

  const x0 = vertical ? 68 : 96;
  const wPanel = vertical ? 820 : 1140;
  const topY = vertical ? 600 : 195;
  const botY = vertical ? 962 : 525;
  const panelH = vertical ? 318 : 295;

  return (
    <ScadaBackdrop>
      <svg width="100%" height="100%" viewBox={`0 0 ${vw} ${vh}`} style={{ position: "absolute", inset: 0 }}>
        {/* TOP: LEGACY OPEN-LOOP EVAPORATIVE TOWER (5M GAL/DAY LOST TO SKY) */}
        <rect x={x0} y={topY} width={wPanel} height={panelH} fill="rgba(200, 30, 30, 0.08)" stroke="rgba(235, 74, 74, 0.45)" strokeWidth={2} />
        <text x={x0 + 20} y={topY + 30} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={vertical ? 12 : 14} fontWeight={700} letterSpacing={vertical ? 1.1 : 2}>
          {vertical ? "OPEN-LOOP EVAP TOWER // 5,000,000 GAL/DAY LOST" : "OPEN-LOOP EVAPORATIVE COOLING TOWER // 5,000,000 GALLONS LOST PER DAY"}
        </text>
        {/* Municipal intake -> Cooling tower -> Rising lost steam plumes */}
        <rect x={x0 + (vertical ? 20 : 38)} y={topY + 135} width={vertical ? 168 : 220} height={95} fill="rgba(9, 13, 20, 0.9)" stroke="#60A5FA" strokeWidth={2} />
        <text x={x0 + (vertical ? 104 : 148)} y={topY + 178} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={vertical ? 22 : 26} fontWeight={700} textAnchor="middle">
          {vertical ? "CITY WATER" : "CITY WATER SUPPLY"}
        </text>
        <text x={x0 + (vertical ? 104 : 148)} y={topY + 204} fill="#60A5FA" fontFamily={FONTS.mono} fontSize={vertical ? 11 : 12} fontWeight={700} textAnchor="middle">
          {vertical ? "50K-PERSON EQ." : "50,000-PERSON EQUIV."}
        </text>

        <FlowStream d={`M ${x0 + (vertical ? 188 : 258)} ${topY + 182} L ${x0 + (vertical ? 290 : 445)} ${topY + 182}`} color="#60A5FA" width={7} speedPxPerFrame={4.8} />

        {/* Evaporative Tower Silhouette */}
        <path
          d={
            vertical
              ? `M ${x0 + 296} ${topY + 240} L ${x0 + 318} ${topY + 100} L ${x0 + 422} ${topY + 100} L ${x0 + 444} ${topY + 240} Z`
              : `M ${x0 + 455} ${topY + 240} L ${x0 + 485} ${topY + 100} L ${x0 + 625} ${topY + 100} L ${x0 + 655} ${topY + 240} Z`
          }
          fill="rgba(14, 42, 77, 0.52)"
          stroke={EDITORIAL.signalCrimson}
          strokeWidth={2.5}
        />
        <text x={x0 + (vertical ? 370 : 555)} y={topY + 182} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={vertical ? 22 : 24} fontWeight={700} textAnchor="middle">
          EVAP TOWER
        </text>
        {/* Rising wasted steam droplets vanishing upward */}
        {[0, 1, 2, 3, 4].map((s) => {
          const rise = ((frame * 0.025 + s * 0.2) % 1);
          const sx = x0 + (vertical ? 330 + s * 18 : 505 + s * 24) + Math.sin(frame * 0.1 + s) * 8;
          const sy = topY + 95 - rise * 56;
          return (
            <circle key={s} cx={sx} cy={sy} r={8 + rise * 14} fill="rgba(244, 241, 234, 0.22)" stroke={EDITORIAL.crimsonText} strokeWidth={1.2} opacity={1 - rise} />
          );
        })}
        <text x={x0 + (vertical ? 464 : 685)} y={topY + 150} fill={EDITORIAL.crimsonText} fontFamily={FONTS.condensed} fontSize={vertical ? 24 : 32} fontWeight={700}>
          18°C CHILLED AIR DEMANDS
        </text>
        <text x={x0 + (vertical ? 464 : 685)} y={topY + (vertical ? 182 : 186)} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={vertical ? 24 : 32} fontWeight={700}>
          CONSTANT EVAPORATION
        </text>

        {/* BOTTOM: SEALED WARM-WATER (45°C) CLOSED-LOOP DRY COOLER (ZERO DAILY WATER LOSS) */}
        <rect x={x0} y={botY} width={wPanel} height={panelH} fill="rgba(14, 42, 77, 0.28)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
        <text x={x0 + 20} y={botY + 30} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={vertical ? 12 : 14} fontWeight={700} letterSpacing={vertical ? 1.1 : 2}>
          {vertical ? "SEALED 45°C CLOSED-LOOP DRY COOLER // ZERO WATER LOSS" : "SEALED 45°C WARM-WATER CLOSED-LOOP DRY COOLER // ZERO CONTINUOUS WATER LOSS"}
        </text>

        {/* Closed-loop ThermalGradientTube rectangle connecting AI Hall <-> Outdoor Finned Dry Cooler */}
        <ThermalGradientTube
          id="ep08-closed-top"
          d={`M ${x0 + (vertical ? 214 : 265)} ${botY + 118} L ${x0 + wPanel - (vertical ? 250 : 340)} ${botY + 118}`}
          coldColor={EDITORIAL.oxidizedBrass}
          hotColor={EDITORIAL.signalCrimson}
          pipeWidth={12}
          speedPxPerFrame={4.6}
          gradientDir="horizontal"
        />
        <ThermalGradientTube
          id="ep08-closed-bot"
          d={`M ${x0 + wPanel - (vertical ? 250 : 340)} ${botY + 216} L ${x0 + (vertical ? 214 : 265)} ${botY + 216}`}
          coldColor="#3B82F6"
          hotColor={EDITORIAL.oxidizedBrass}
          pipeWidth={12}
          speedPxPerFrame={4.6}
          gradientDir="horizontal"
        />

        <rect x={x0 + (vertical ? 20 : 38)} y={botY + 86} width={vertical ? 194 : 226} height={160} fill="rgba(9, 13, 20, 0.92)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
        <text x={x0 + (vertical ? 117 : 151)} y={botY + 156} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={vertical ? 26 : 30} fontWeight={700} textAnchor="middle">
          LIQUID AI RACKS
        </text>
        <text x={x0 + (vertical ? 117 : 151)} y={botY + 188} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={vertical ? 11 : 12} fontWeight={700} textAnchor="middle">
          HOT RETURN · 45–55°C
        </text>

        <rect x={x0 + wPanel - (vertical ? 250 : 340)} y={botY + 86} width={vertical ? 230 : 300} height={160} fill="rgba(14, 42, 77, 0.62)" stroke="#60A5FA" strokeWidth={2.5} />
        <text x={x0 + wPanel - (vertical ? 135 : 190)} y={botY + 148} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={vertical ? 26 : 30} fontWeight={700} textAnchor="middle">
          DRY FIN RADIATOR
        </text>
        <text x={x0 + wPanel - (vertical ? 135 : 190)} y={botY + 180} fill="#93C5FD" fontFamily={FONTS.mono} fontSize={vertical ? 11 : 12} fontWeight={700} textAnchor="middle">
          45°C FLUID &gt; OUTDOOR AIR
        </text>
        <text x={x0 + wPanel - (vertical ? 135 : 190)} y={botY + 206} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={vertical ? 11 : 12} fontWeight={700} textAnchor="middle">
          SEALED LOOP · ~0 GAL/DAY
        </text>
      </svg>

      {/* Right Water Footprint HUD */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 74,
          left: vertical ? 68 : undefined,
          top: vertical ? 356 : 195,
          width: vertical ? undefined : 545,
          backgroundColor: "rgba(9, 13, 20, 0.92)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderTop: `3px solid ${EDITORIAL.oxidizedBrass}`,
          padding: vertical ? "12px 18px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.6, color: EDITORIAL.oxidizedBrass, marginBottom: vertical ? 6 : 12 }}>
          GIGAWATT WATER FOOTPRINT // WUE
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "8px 14px" : "18px 22px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>EVAPORATIVE LOSS</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 34 : 52, fontWeight: 700, color: EDITORIAL.crimsonText, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {(evapGal / 1_000_000).toFixed(1)}M <span style={{ fontSize: 16 }}>GAL/D</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>CLOSED-LOOP LOSS</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 34 : 52, fontWeight: 700, color: "#60A5FA", lineHeight: 0.95 }}>
              ~0 <span style={{ fontSize: 16 }}>GAL/D</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>LOOP FLUID TEMP</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 34 : 50, fontWeight: 700, color: EDITORIAL.oxidizedBrass, lineHeight: 0.95 }}>
              45<span style={{ fontSize: 22 }}>°C</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>CHILLER COMPRESSORS</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 30 : 42, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 1.05 }}>
              ELIMINATED
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "H2O 01", title: "5M GAL/DAY BACKLASH", detail: "Open evaporative towers boil city drinking water into vapor" },
            { code: "H2O 02", title: "WARM-WATER FLIP", detail: "Copper cold plates run safely with 45°C warm supply water" },
            { code: "H2O 03", title: "DRY RADIATOR DUMP", detail: "45°C fluid exceeds outdoor air — zero refrigeration needed" },
            { code: "H2O 04", title: "CLOSED-LOOP SEAL", detail: "Same treated fluid recirculates all year with ~0 evaporation" },
          ]}
        />
      )}
    </ScadaBackdrop>
  );
};

/** Mode B: 60°C Waste-Heat Reuse into Municipal District Heating & Greenhouses */
const WasteHeatDistrictSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);
  const homesHeated = Math.round(interpolate(p, [0.08, 0.72], [4000, 45000], { ...CLAMP, easing: Easing.out(Easing.cubic) }));

  const vw = vertical ? 1080 : 1920;
  const vh = vertical ? 1920 : 1080;

  return (
    <ScadaBackdrop>
      <svg width="100%" height="100%" viewBox={`0 0 ${vw} ${vh}`} style={{ position: "absolute", inset: 0 }}>
        {/* Left Node: Liquid-Cooled AI Campus Exchanger (60°C Concentrated Thermal Output) */}
        <rect x={96} y={295} width={380} height={410} fill="rgba(14, 42, 77, 0.56)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={3} />
        <text x={286} y={348} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} textAnchor="middle" letterSpacing={2.2}>
          SOURCE // LIQUID CDU MANIFOLD
        </text>
        <text x={286} y={445} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={78} fontWeight={700} textAnchor="middle">
          60°C
        </text>
        <text x={286} y={492} fill={EDITORIAL.paperWarm} fontFamily={FONTS.condensed} fontSize={32} fontWeight={700} textAnchor="middle">
          CONCENTRATED HOT WATER
        </text>
        <text x={286} y={548} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="middle">
          REPLACES DILUTED 30°C EXHAUST AIR
        </text>

        {/* Twin v7.2 ThermalGradientTube District Heat Feeders */}
        <ThermalGradientTube
          id="ep08-district-homes"
          d="M 476 410 C 680 410, 720 355, 920 355"
          coldColor={EDITORIAL.signalCrimson}
          hotColor={EDITORIAL.oxidizedBrass}
          pipeWidth={13}
          speedPxPerFrame={4.8}
        />
        <ThermalGradientTube
          id="ep08-district-greenhouse"
          d="M 476 585 C 680 585, 720 635, 920 635"
          coldColor={EDITORIAL.signalCrimson}
          hotColor={EDITORIAL.oxidizedBrass}
          pipeWidth={13}
          speedPxPerFrame={4.4}
        />
        {/* Cooled 30°C Return Back Into Data Center */}
        <ThermalGradientTube
          id="ep08-district-return"
          d="M 920 740 L 286 740 L 286 705"
          coldColor="#3B82F6"
          hotColor="#60A5FA"
          pipeWidth={10}
          speedPxPerFrame={4.2}
        />

        {/* Upper Target: Nordic / European Municipal District Heating Network */}
        <rect x={920} y={248} width={900} height={212} fill="rgba(9, 13, 20, 0.90)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
        <text x={956} y={288} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2.4}>
          MUNICIPAL DISTRICT HEATING GRID // SCANDINAVIA &amp; NORTHERN EUROPE
        </text>
        <text x={956} y={366} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={68} fontWeight={700} style={{ fontVariantNumeric: "tabular-nums" }}>
          {homesHeated.toLocaleString("en-US")} HOMES HEATED
        </text>
        <text x={956} y={412} fill={EDITORIAL.mutedStone} fontFamily={FONTS.body} fontSize={17}>
          Insulated hot-water mains route AI silicon waste heat directly into residential radiators.
        </text>

        {/* Lower Target: Year-Round Industrial Hydroponic Greenhouses */}
        <rect x={920} y={518} width={900} height={212} fill="rgba(9, 13, 20, 0.90)" stroke="#60A5FA" strokeWidth={2.5} />
        <text x={956} y={558} fill="#60A5FA" fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2.4}>
          INDUSTRIAL GREENHOUSES &amp; THERMAL RECYCLING
        </text>
        <text x={956} y={634} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={64} fontWeight={700}>
          ZERO-CARBON THERMAL REUSE
        </text>
        <text x={956} y={680} fill={EDITORIAL.mutedStone} fontFamily={FONTS.body} fontSize={17}>
          Returns cooled 30°C water back to AI racks — cutting municipal boilers and chiller draw.
        </text>
      </svg>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "HEAT 01", title: "HIGH-GRADE 60°C LOOP", detail: "Direct liquid capture makes exhaust hot enough to reuse" },
            { code: "HEAT 02", title: "CITY HEAT EXCHANGER", detail: "Plate exchangers transfer watts cleanly to city water pipes" },
            { code: "HEAT 03", title: "45,000+ HOMES WARMED", detail: "Replaces natural-gas neighborhood boilers in winter" },
            { code: "HEAT 04", title: "CIRCULAR RETURN", detail: "Chilled 30°C city return flows straight back to cool GPUs" },
          ]}
        />
      )}
    </ScadaBackdrop>
  );
};
