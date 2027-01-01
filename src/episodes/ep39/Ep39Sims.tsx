import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SvgHaloText, SvgLabelPill } from "../../components/v10";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/* ==========================================================================
 * 1. ChernobylTeflonSkidSim (Autonomous EP39 Craft Elevation!)
 *    - Compares Steel-on-Steel friction (μ=0.70, 25,200 t drag -> rail shear)
 *      vs PTFE Teflon on Mirror Stainless (μ=0.04, 1,440 t drag -> smooth 60 cm
 *      synchronized inchworm travel by 224 hydraulic jacks across 327 m)
 *    - Dual-orientation: 16:9 (1240x540) / 9:16 left-aligned rail-safe (820x820, >=22px text)
 * ========================================================================== */
export const ChernobylTeflonSkidSim: React.FC<{
  vertical?: boolean;
  mode?: "friction" | "sync";
}> = ({ vertical = false, mode = "friction" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 18)], [0, 1], CLAMP);

  const ptfeTravel = Math.round(p * 327);
  const strokeCycle = (p * 5) % 1;
  const pistonExt = strokeCycle < 0.65 ? (strokeCycle / 0.65) * 32 : (1 - (strokeCycle - 0.65) / 0.35) * 32;
  const steelShake = Math.sin(frame * 1.6) * 2.5;
  const northPos = (p * 327).toFixed(1);
  const southPos = (p * 327 - 0.0004 * Math.sin(p * Math.PI * 6)).toFixed(1);

  if (vertical) {
    return (
      <svg viewBox="0 0 820 820" style={{ width: "100%", height: "100%" }}>
        {/* Top Panel: Dry Steel on Steel Failure */}
        <rect x={16} y={16} width={788} height={378} rx={12} fill="#09182E" stroke="#F87171" strokeWidth={2.6} />
        <SvgLabelPill x={242} y={60} text="STEEL ON STEEL · μ = 0.70" tone="crimson" fontSize={22} />
        <SvgLabelPill x={648} y={60} text="SEIZES RAIL" tone="crimson" fontSize={21} />

        {/* Concrete Track + Sheared Steel Block */}
        <rect x={56} y={248} width={708} height={36} rx={4} fill="#475569" stroke="#94A3B8" strokeWidth={2} />
        <g transform={`translate(${steelShake.toFixed(1)}, 0)`}>
          <rect x={164} y={150} width={220} height={96} rx={6} fill="#64748B" stroke="#F87171" strokeWidth={2.5} />
          <SvgHaloText x={274} y={206} text="36,000 t ARCH" fontSize={23} fill="#FFFFFF" />
        </g>
        {/* Jagged Friction Sparks */}
        {[200, 260, 320, 368].map((sx, idx) => (
          <polygon
            key={`spk_${idx}`}
            points={`${sx},248 ${sx + 9},234 ${sx + 18},248`}
            fill="#F87171"
          />
        ))}
        {/* Horizontal Push Bar */}
        <rect x={56} y={316} width={450} height={42} rx={6} fill="#102542" stroke="#F87171" strokeWidth={1.8} />
        <rect x={56} y={316} width={Math.min(444, Math.round(120 + p * 320))} height={42} rx={6} fill="#D91E36" />
        <SvgHaloText x={648} y={345} text="25,200 t DRAG" fontSize={23} fill="#FECACA" />

        {/* Bottom Panel: PTFE Teflon + 224 Synced Jacks */}
        <rect x={16} y={418} width={788} height={386} rx={12} fill="#09182E" stroke="#38BDF8" strokeWidth={2.6} />
        <SvgLabelPill x={242} y={462} text="PTFE TEFLON · μ = 0.04" tone="cyan" fontSize={22} />
        <SvgLabelPill x={648} y={462} text="17.5x SLICKER" tone="brass" fontSize={21} />

        {/* Mirror Stainless Rail + Gliding Block */}
        <rect x={56} y={644} width={708} height={34} rx={4} fill="#334155" stroke="#BAE6FD" strokeWidth={2} />
        <rect x={56} y={638} width={708} height={8} fill="#E0F2FE" />
        <g transform={`translate(${Math.round(p * 340)}, 0)`}>
          {/* Hydraulic Jack Tail */}
          <rect x={68 - pistonExt * 0.5} y={602} width={74 + pistonExt * 0.5} height={24} rx={4} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={1.6} />
          {/* Steel Arch Foot */}
          <rect x={146} y={536} width={220} height={86} rx={6} fill="#1E3A5F" stroke="#38BDF8" strokeWidth={2.5} />
          <SvgHaloText x={256} y={586} text="36,000 t ARCH" fontSize={23} fill="#FFFFFF" />
          {/* Pure White PTFE Teflon Pad */}
          <rect x={156} y={622} width={200} height={16} rx={3} fill="#FFFFFF" stroke="#38BDF8" strokeWidth={2} />
        </g>

        {/* Reduced Drag Bar + Travel Readout */}
        <rect x={56} y={718} width={450} height={42} rx={6} fill="#102542" stroke="#38BDF8" strokeWidth={1.8} />
        <rect x={56} y={718} width={Math.max(44, Math.round(48 + p * 36))} height={42} rx={6} fill="#34D399" />
        <SvgHaloText x={644} y={747} text={`1,440 t · ${ptfeTravel} m`} fontSize={23} fill="#A7F3D0" />
      </svg>
    );
  }

  if (mode === "sync") {
    return (
      <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
        <rect x={24} y={24} width={1192} height={492} rx={12} fill="#09182E" stroke="#38BDF8" strokeWidth={2.4} />
        <SvgLabelPill x={320} y={68} text="224 SYNCHRONIZED HYDRAULIC JACKS · TOP PLAN VIEW" tone="cyan" fontSize={18} />
        <SvgLabelPill x={988} y={68} text={`TRAVEL: ${ptfeTravel} / 327 m`} tone="brass" fontSize={18} />

        {/* North & South Parallel Stainless Guide Beams */}
        <rect x={84} y={142} width={1072} height={24} rx={4} fill="#334155" stroke="#BAE6FD" strokeWidth={2} />
        <rect x={84} y={376} width={1072} height={24} rx={4} fill="#334155" stroke="#BAE6FD" strokeWidth={2} />
        <SvgHaloText x={196} y={130} text="NORTH RAIL · 112 JACKS" fontSize={16} fill="#BAE6FD" />
        <SvgHaloText x={196} y={422} text="SOUTH RAIL · 112 JACKS" fontSize={16} fill="#BAE6FD" />

        {/* Target Reactor 4 Footprint at East End */}
        <rect x={880} y={182} width={220} height={178} rx={6} fill="rgba(217,30,54,0.22)" stroke="#F87171" strokeWidth={2.2} strokeDasharray="8 6" />
        <SvgHaloText x={990} y={276} text="1986 REACTOR 4" fontSize={18} fill="#FECACA" />

        {/* Gliding 257m Wide Arch Plan Footprint */}
        <g transform={`translate(${Math.round(p * 630)}, 0)`}>
          {/* Arch Steel Span */}
          <rect x={148} y={166} width={244} height={210} rx={6} fill="rgba(56,189,248,0.24)" stroke="#E2E8F0" strokeWidth={3} />
          <line x1={148} y1={271} x2={392} y2={271} stroke="#38BDF8" strokeWidth={2} strokeDasharray="8 6" />
          <SvgHaloText x={270} y={258} text="257 m WIDE SPAN" fontSize={18} fill="#FFFFFF" />
          <SvgHaloText x={270} y={288} text="60 cm / STROKE" fontSize={17} fill="#F5C84B" />

          {/* White PTFE Skid Pads on Both Rails */}
          <rect x={156} y={146} width={228} height={16} rx={3} fill="#FFFFFF" stroke="#38BDF8" strokeWidth={1.8} />
          <rect x={156} y={380} width={228} height={16} rx={3} fill="#FFFFFF" stroke="#38BDF8" strokeWidth={1.8} />

          {/* Synchronized Hydraulic Inchworm Jacks */}
          <rect x={92 - pistonExt * 0.4} y={147} width={58 + pistonExt * 0.4} height={14} rx={3} fill="#F5C84B" />
          <rect x={92 - pistonExt * 0.4} y={381} width={58 + pistonExt * 0.4} height={14} rx={3} fill="#F5C84B" />

          {/* Laser Alignment Beam Across Both Feet */}
          <line x1={392} y1={142} x2={392} y2={400} stroke="#34D399" strokeWidth={2.5} strokeDasharray="6 4" />
        </g>

        {/* Bottom Live Laser Telemetry Readouts */}
        <SvgLabelPill x={248} y={468} text={`NORTH FOOT: ${northPos} m`} tone="navy" fontSize={16} />
        <SvgLabelPill x={620} y={468} text="SKEW ERROR: ±0.4 mm (LASER LOCK)" tone="cyan" fontSize={16} />
        <SvgLabelPill x={992} y={468} text={`SOUTH FOOT: ${southPos} m`} tone="navy" fontSize={16} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Left Card: Bare Steel-on-Steel Seizure */}
      <rect x={24} y={24} width={572} height={492} rx={10} fill="#09182E" stroke="#F87171" strokeWidth={2.2} />
      <SvgLabelPill x={208} y={66} text="BARE STEEL ON STEEL" tone="crimson" fontSize={17} />
      <SvgLabelPill x={476} y={66} text="μ = 0.70" tone="crimson" fontSize={17} />

      <rect x={64} y={288} width={492} height={44} rx={4} fill="#475569" stroke="#94A3B8" strokeWidth={2} />
      <g transform={`translate(${steelShake.toFixed(1)}, 0)`}>
        <rect x={148} y={168} width={236} height={116} rx={6} fill="#64748B" stroke="#F87171" strokeWidth={2.5} />
        <SvgHaloText x={266} y={220} text="36,000 t ARCH FOOT" fontSize={18} fill="#FFFFFF" />
        <SvgHaloText x={266} y={250} text="GALLING · RAIL SHEAR" fontSize={15} fill="#FECACA" />
      </g>
      {[178, 232, 286, 340].map((sx, idx) => (
        <polygon key={`s16_${idx}`} points={`${sx},288 ${sx + 9},272 ${sx + 18},288`} fill="#F87171" />
      ))}

      <rect x={92} y={352} width={436} height={44} rx={6} fill="rgba(185,28,46,0.92)" stroke="#FFFFFF" strokeWidth={1.6} />
      <SvgHaloText x={310} y={380} text="SHEARS CONCRETE RAILS OUT OF GROUND" fontSize={16} fill="#FFFFFF" />

      <SvgHaloText x={156} y={432} text="REQUIRED PUSH FORCE" fontSize={15} fill="#CBD5E1" />
      <rect x={64} y={448} width={332} height={34} rx={5} fill="#0F2744" stroke="#F87171" strokeWidth={1.5} />
      <rect x={64} y={448} width={Math.min(326, Math.round(90 + p * 234))} height={34} rx={5} fill="#D91E36" />
      <SvgHaloText x={486} y={471} text="25,200 t" fontSize={19} fill="#FECACA" />

      {/* Right Card: PTFE Teflon on Mirror Stainless */}
      <rect x={644} y={24} width={572} height={492} rx={10} fill="#09182E" stroke="#38BDF8" strokeWidth={2.2} />
      <SvgLabelPill x={834} y={66} text="PTFE TEFLON ON STAINLESS" tone="cyan" fontSize={17} />
      <SvgLabelPill x={1102} y={66} text="μ = 0.04" tone="brass" fontSize={17} />

      <rect x={684} y={292} width={492} height={40} rx={4} fill="#334155" stroke="#BAE6FD" strokeWidth={2} />
      <rect x={684} y={286} width={492} height={7} fill="#E0F2FE" />
      <g transform={`translate(${Math.round(p * 172)}, 0)`}>
        {/* Hydraulic Ram */}
        <rect x={690} y={242} width={52 + pistonExt * 0.45} height={24} rx={3} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={1.5} />
        {/* Arch Skid Shoe */}
        <rect x={748} y={168} width={220} height={102} rx={6} fill="#1E3A5F" stroke="#38BDF8" strokeWidth={2.4} />
        <SvgHaloText x={858} y={214} text="116 SKID SHOES" fontSize={18} fill="#FFFFFF" />
        <SvgHaloText x={858} y={244} text="700 t EACH" fontSize={16} fill="#FFFFFF" />
        {/* Pure White PTFE Teflon Pad */}
        <rect x={758} y={270} width={200} height={16} rx={3} fill="#FFFFFF" stroke="#38BDF8" strokeWidth={2} />
      </g>

      <rect x={712} y={352} width={436} height={44} rx={6} fill="rgba(8,18,34,0.94)" stroke="#F5C84B" strokeWidth={1.6} />
      <SvgHaloText x={930} y={380} text={`23,760 t DRAG ERASED · ${ptfeTravel} m / 327 m`} fontSize={16} fill="#F5C84B" />

      <SvgHaloText x={776} y={432} text="REQUIRED PUSH FORCE" fontSize={15} fill="#BAE6FD" />
      <rect x={684} y={448} width={332} height={34} rx={5} fill="#0F2744" stroke="#38BDF8" strokeWidth={1.5} />
      <rect x={684} y={448} width={Math.max(24, Math.round(24 + p * 18))} height={34} rx={5} fill="#34D399" />
      <SvgHaloText x={1102} y={471} text="1,440 t" fontSize={19} fill="#A7F3D0" />
    </svg>
  );
};

/* ==========================================================================
 * 2. SarcophagusCollapseRiskSim — 1986 Object Shelter Structural Instability
 * ========================================================================== */
export const SarcophagusCollapseRiskSim: React.FC<{
  vertical?: boolean;
}> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 18)], [0, 1], CLAMP);
  const rainDrop = (p * 180) % 90;
  const crackPulse = 0.55 + Math.sin(p * Math.PI * 6) * 0.45;

  if (vertical) {
    return (
      <svg viewBox="0 0 820 820" style={{ width: "100%", height: "100%" }}>
        <rect x={16} y={16} width={788} height={788} rx={12} fill="#09182E" stroke="#F87171" strokeWidth={2.6} />
        <SvgLabelPill x={410} y={64} text="1986 OBJECT SHELTER · COLLAPSE RISKS" tone="crimson" fontSize={22} />

        {/* Cracked Western Wall Axis 50 + Mammoth Beam */}
        <rect x={120} y={244} width={580} height={380} fill="#334155" stroke="#94A3B8" strokeWidth={2.4} />
        <rect x={114} y={224} width={592} height={26} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2} />
        <SvgHaloText x={410} y={243} text="MAMMOTH BEAM ON CRACKED AXIS 50" fontSize={20} fill="#FFFFFF" />

        {/* Tilted 1,000t Elena Lid */}
        <g transform="translate(420, 440) rotate(-15)">
          <rect x={-130} y={-20} width={260} height={40} rx={5} fill="#F5C84B" stroke="#0F172A" strokeWidth={2.2} />
          <SvgHaloText x={0} y={7} text="1,000 t ELENA LID (15°)" fontSize={21} fill="#FFFFFF" />
        </g>

        {/* Rain Leaking Through Roof Seams */}
        {[210, 350, 490, 610].map((rx, i) => (
          <line
            key={`rv_${i}`}
            x1={rx}
            y1={120 + ((rainDrop + i * 21) % 90)}
            x2={rx}
            y2={156 + ((rainDrop + i * 21) % 90)}
            stroke="#38BDF8"
            strokeWidth={4}
            strokeLinecap="round"
          />
        ))}

        {/* Bottom Stats */}
        <SvgLabelPill x={228} y={704} text="200 t MELTED CORIUM" tone="crimson" fontSize={21} />
        <SvgLabelPill x={596} y={704} text="30 t HOT DUST" tone="brass" fontSize={21} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      <rect x={24} y={24} width={1192} height={492} rx={12} fill="#09182E" stroke="#F87171" strokeWidth={2.2} />
      <SvgLabelPill x={324} y={66} text="1986 SARCOPHAGUS · BUILT IN 206 DAYS" tone="crimson" fontSize={18} />
      <SvgLabelPill x={944} y={66} text="2013 TURBINE ROOF COLLAPSE: 600 m²" tone="brass" fontSize={17} />

      {/* Ground Slab */}
      <rect x={84} y={422} width={1072} height={24} fill="#1E293B" stroke="#64748B" strokeWidth={1.6} />

      {/* Yellow 2006 DSSS Stabilization Brace on West Side */}
      <polygon points="154,422 254,422 254,208 214,208" fill="rgba(245,200,75,0.22)" stroke="#F5C84B" strokeWidth={3} />
      <line x1={174} y1={422} x2={254} y2={280} stroke="#F5C84B" strokeWidth={3} />
      <line x1={254} y1={216} x2={344} y2={216} stroke="#F5C84B" strokeWidth={5} />
      <SvgLabelPill x={202} y={168} text="2006 YELLOW BRACE" tone="brass" fontSize={15} />

      {/* Cracked Axis 50 Wall + Reactor Hall */}
      <rect x={312} y={210} width={608} height={212} fill="#334155" stroke="#94A3B8" strokeWidth={2} />
      {/* Fracture Bolt on Axis 50 */}
      <polyline
        points="324,226 338,262 320,300 340,344 326,392"
        fill="none"
        stroke="#F87171"
        strokeWidth={4}
        opacity={crackPulse}
      />
      {/* Mammoth Roof Beam + Elevated Non-Overlapping Label Pill */}
      <SvgLabelPill x={616} y={168} text="MAMMOTH ROOF BEAM · NO BOLTED FOUNDATION" tone="crimson" fontSize={15} />
      <rect x={294} y={194} width={644} height={16} rx={3} fill="#D91E36" stroke="#FFFFFF" strokeWidth={1.8} />

      {/* Tilted 1,000t Elena Bioshield */}
      <g transform="translate(616, 308) rotate(-15)">
        <rect x={-104} y={-14} width={208} height={28} rx={4} fill="#F5C84B" stroke="#0F172A" strokeWidth={2} />
        <SvgHaloText x={0} y={6} text="1,000 t ELENA LID (15°)" fontSize={16} fill="#FFFFFF" />
      </g>

      {/* Corium Vault Floor */}
      <rect x={442} y={368} width={348} height={46} rx={5} fill="rgba(217,30,54,0.34)" stroke="#F87171" strokeWidth={1.8} strokeDasharray="8 5" />
      <SvgHaloText x={616} y={397} text="200 t MELTED CORIUM · 30 t HOT DUST" fontSize={16} fill="#FECACA" />

      {/* Rainwater Seeping through Unsealed Seams (Cleanly Above Mammoth Pill) */}
      {[420, 540, 680, 810].map((rx, idx) => (
        <line
          key={`r16_${idx}`}
          x1={rx}
          y1={94 + ((rainDrop + idx * 19) % 28)}
          x2={rx}
          y2={116 + ((rainDrop + idx * 19) % 28)}
          stroke="#38BDF8"
          strokeWidth={3.5}
          strokeLinecap="round"
        />
      ))}

      {/* Right-side Risk Readout Box */}
      <rect x={954} y={196} width={228} height={184} rx={8} fill="#0F233F" stroke="#F87171" strokeWidth={2} />
      <SvgHaloText x={1068} y={232} text="1986 STATS" fontSize={16} fill="#F5C84B" />
      <SvgHaloText x={1068} y={268} text="400,000 m³ CONCRETE" fontSize={15} fill="#FFFFFF" />
      <SvgHaloText x={1068} y={300} text="7,300 t RAW STEEL" fontSize={15} fill="#FFFFFF" />
      <SvgHaloText x={1068} y={332} text="20–30 YR LIFE CAP" fontSize={15} fill="#FECACA" />
      <SvgHaloText x={1068} y={364} text="RAIN -> RUST -> DUST" fontSize={15} fill="#38BDF8" />

      <SvgLabelPill x={620} y={476} text="UNSEALED ROOF SEAMS RUST SUPPORTS · COLLAPSE WOULD LAUNCH 30 t RADIOACTIVE DUST" tone="navy" fontSize={15} />
    </svg>
  );
};

/* ==========================================================================
 * 3. AnnulusDryAirCorrosionSim — 12 m Double-Skin <40% RH + 50 Pa Barrier
 * ========================================================================== */
export const AnnulusDryAirCorrosionSim: React.FC<{
  vertical?: boolean;
}> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 18)], [0, 1], CLAMP);

  const rhVal = Math.round(78 - p * 42); // 78% ambient -> 36% bone-dry (<40% threshold!)
  const wheelAngle = frame * 3.5;
  const beadShift = (p * 320) % 120;

  if (vertical) {
    return (
      <svg viewBox="0 0 860 860" style={{ width: "100%", height: "100%" }}>
        <rect x={14} y={14} width={832} height={832} rx={12} fill="#09182E" stroke="#38BDF8" strokeWidth={2.6} />
        <SvgLabelPill x={430} y={62} text="12 m DOUBLE-SKIN DRY-AIR BARRIER" tone="cyan" fontSize={23} />

        {/* Outer Skin (Left) | 12m Annular Gap (Middle) | Inner Skin (Right) */}
        <rect x={34} y={128} width={164} height={510} rx={6} fill="#1E3A5F" stroke="#94A3B8" strokeWidth={2} />
        <SvgHaloText x={116} y={328} text="OUTSIDE" fontSize={25} fill="#BAE6FD" />
        <SvgHaloText x={116} y={380} text="-43 °C" fontSize={28} fill="#FFFFFF" />
        <SvgHaloText x={116} y={432} text="78% RH" fontSize={25} fill="#F87171" />

        {/* Outer Wall Bar */}
        <rect x={198} y={120} width={20} height={526} fill="#CBD5E1" stroke="#0F172A" strokeWidth={2} />

        {/* 12m Hollow Annular Cavity */}
        <rect x={218} y={128} width={388} height={510} fill="#0D2847" stroke="#38BDF8" strokeWidth={2.2} />
        {/* Rotating Desiccant Wheel — Elevated Cleanly Above Labels */}
        <g transform={`translate(412, 228) rotate(${wheelAngle.toFixed(1)})`}>
          <circle cx={0} cy={0} r={56} fill="#163E6C" stroke="#F5C84B" strokeWidth={4} strokeDasharray="14 7" />
          <line x1={-48} y1={0} x2={48} y2={0} stroke="#F5C84B" strokeWidth={3} />
          <line x1={0} y1={-48} x2={0} y2={48} stroke="#F5C84B" strokeWidth={3} />
        </g>
        <SvgHaloText x={412} y={322} text="DESICCANT WHEEL" fontSize={24} fill="#F5C84B" />
        <SvgLabelPill x={412} y={404} text={`CAVITY: ${rhVal}% RH`} tone={rhVal < 40 ? "cyan" : "crimson"} fontSize={25} />
        <SvgLabelPill x={412} y={504} text="+50 Pa CLEAN PUSH ->" tone="brass" fontSize={23} />

        {/* Inner Membrane Wall */}
        <rect x={606} y={120} width={20} height={526} fill="#38BDF8" stroke="#0F172A" strokeWidth={2} />

        {/* Reactor Hall Inside (Right) */}
        <rect x={626} y={128} width={200} height={510} rx={6} fill="rgba(217,30,54,0.16)" stroke="#F87171" strokeWidth={2} />
        <SvgHaloText x={726} y={328} text="UNIT 4" fontSize={26} fill="#FECACA" />
        <SvgHaloText x={726} y={372} text="HALL" fontSize={26} fill="#FECACA" />
        <SvgHaloText x={726} y={426} text="0 Pa" fontSize={26} fill="#F5C84B" />

        {/* Inward Clean-Air Pressure Arrows Crossing Seam (Clear of Center Pills & Right Text) */}
        {[204, 340, 574].map((ay, idx) => (
          <g key={`pv_${idx}`}>
            <line x1={574} y1={ay} x2={654} y2={ay} stroke="#34D399" strokeWidth={4.5} />
            <polygon points={`648,${ay - 9} 668,${ay} 648,${ay + 9}`} fill="#34D399" />
          </g>
        ))}

        {/* Bottom Verdict */}
        <SvgLabelPill x={430} y={740} text="BELOW 40% RH: BARE STEEL CANNOT RUST (100 YRS)" tone="navy" fontSize={22} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      <rect x={24} y={24} width={1192} height={492} rx={12} fill="#09182E" stroke="#38BDF8" strokeWidth={2.2} />
      <SvgLabelPill x={312} y={66} text="12 m HOLLOW DOUBLE-SKIN ANNULUS" tone="cyan" fontSize={18} />
      <SvgLabelPill x={942} y={66} text={`RELATIVE HUMIDITY: ${rhVal}% (TARGET <40%)`} tone={rhVal < 40 ? "cyan" : "crimson"} fontSize={17} />

      {/* Left Zone: Outside Ukrainian Weather */}
      <rect x={54} y={118} width={226} height={316} rx={8} fill="#17304F" stroke="#94A3B8" strokeWidth={1.8} />
      <SvgHaloText x={167} y={180} text="OUTSIDE WEATHER" fontSize={17} fill="#BAE6FD" />
      <SvgHaloText x={167} y={232} text="-43 °C TO +45 °C" fontSize={18} fill="#FFFFFF" />
      <SvgHaloText x={167} y={276} text="78% WET SNOW AIR" fontSize={16} fill="#FECACA" />
      <SvgHaloText x={167} y={322} text="CLASS-3 TORNADO" fontSize={16} fill="#F5C84B" />
      <SvgHaloText x={167} y={366} text="86,000 m² CLADDING" fontSize={15} fill="#CBD5E1" />

      {/* Outer 3-Layer Stainless Shell */}
      <rect x={280} y={110} width={24} height={332} fill="#E2E8F0" stroke="#0F172A" strokeWidth={2} />

      {/* Center Zone: 12 m Hollow Annular Steel Truss Cavity */}
      <rect x={304} y={118} width={568} height={316} fill="#0C2442" stroke="#38BDF8" strokeWidth={2.2} />
      {/* Tubular Truss Cross-Braces */}
      <line x1={304} y1={140} x2={872} y2={410} stroke="rgba(148,163,184,0.34)" strokeWidth={10} />
      <line x1={304} y1={410} x2={872} y2={140} stroke="rgba(148,163,184,0.34)" strokeWidth={10} />

      {/* Rotating Desiccant Dehumidifier Wheel */}
      <g transform={`translate(458, 272) rotate(${wheelAngle.toFixed(1)})`}>
        <circle cx={0} cy={0} r={66} fill="#153B66" stroke="#F5C84B" strokeWidth={4} strokeDasharray="16 8" />
        <line x1={-58} y1={0} x2={58} y2={0} stroke="#F5C84B" strokeWidth={3} />
        <line x1={0} y1={-58} x2={0} y2={58} stroke="#F5C84B" strokeWidth={3} />
      </g>
      <SvgLabelPill x={458} y={376} text="ROTATING DESICCANT WHEEL" tone="brass" fontSize={15} />

      {/* Dry-Air Flow Loop Beads */}
      {[0, 1, 2, 3].map((i) => (
        <circle
          key={`ab_${i}`}
          cx={560 + ((beadShift + i * 70) % 270)}
          cy={204}
          r={6}
          fill="#38BDF8"
          stroke="#FFFFFF"
          strokeWidth={1.4}
        />
      ))}
      <SvgLabelPill x={708} y={248} text="WARMED DRY AIR <40% RH" tone="cyan" fontSize={16} />
      <SvgLabelPill x={708} y={306} text="+50 Pa OVERPRESSURE" tone="brass" fontSize={16} />
      <SvgHaloText x={708} y={356} text="ZERO CEILING CONDENSATION" fontSize={15} fill="#A7F3D0" />

      {/* Inner Polycarbonate-Lined Shell */}
      <rect x={872} y={110} width={24} height={332} fill="#38BDF8" stroke="#0F172A" strokeWidth={2} />

      {/* Inward Clean-Air Leak Barrier Arrows */}
      {[188, 272, 356].map((ay, idx) => (
        <g key={`p16_${idx}`}>
          <line x1={846} y1={ay} x2={934} y2={ay} stroke="#34D399" strokeWidth={4} />
          <polygon points={`928,${ay - 8} 948,${ay} 928,${ay + 8}`} fill="#34D399" />
        </g>
      ))}

      {/* Right Zone: Radioactive Reactor 4 Hall */}
      <rect x={896} y={118} width={290} height={316} rx={8} fill="rgba(217,30,54,0.18)" stroke="#F87171" strokeWidth={1.8} />
      <SvgHaloText x={1041} y={180} text="REACTOR 4 CHAMBER" fontSize={17} fill="#FECACA" />
      <SvgHaloText x={1041} y={236} text="0 Pa BASELINE" fontSize={18} fill="#FFFFFF" />
      <SvgHaloText x={1041} y={284} text="CLEAN AIR FLOWS IN" fontSize={16} fill="#A7F3D0" />
      <SvgHaloText x={1041} y={326} text="HOT DUST LOCKED IN" fontSize={16} fill="#FECACA" />
      <SvgHaloText x={1041} y={372} text="NO HUMAN PAINTERS" fontSize={16} fill="#F5C84B" />

      <SvgLabelPill x={620} y={476} text="BELOW 40% HUMIDITY: CARBON STEEL LACKS WATER FILM TO OXIDIZE · 100-YR ZERO-PAINT SHIELD" tone="navy" fontSize={15} />
    </svg>
  );
};

/* ==========================================================================
 * 4. RemoteDeconstructionCraneSim — Twin 96m 50t Robotic Overhead Bridge Cranes
 * ========================================================================== */
export const RemoteDeconstructionCraneSim: React.FC<{
  vertical?: boolean;
}> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 18)], [0, 1], CLAMP);

  const craneX = Math.round(p * 180);
  const hoistLen = Math.round(24 + Math.sin(p * Math.PI) * 28);

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      <rect x={24} y={24} width={1192} height={492} rx={12} fill="#09182E" stroke="#F5C84B" strokeWidth={2.2} />
      <SvgLabelPill x={338} y={66} text="TWIN 96 m AUTOMATED OVERHEAD BRIDGE CRANES" tone="brass" fontSize={18} />
      <SvgLabelPill x={974} y={66} text="50 t HOIST · 0 HUMAN DOSE" tone="cyan" fontSize={17} />

      {/* Outer & Inner Arch Roof Curves (Crowns at y=108 & y=129 — Cleanly Above Crane Badge & Rails) */}
      <path d="M 104 426 C 148 2, 1092 2, 1136 426" fill="rgba(56,189,248,0.08)" stroke="#E2E8F0" strokeWidth={7} />
      <path d="M 140 426 C 184 30, 1056 30, 1100 426" fill="none" stroke="#38BDF8" strokeWidth={3} strokeDasharray="8 6" />

      {/* 6 Parallel Roof Crane Runway Rails */}
      <rect x={294} y={170} width={652} height={10} rx={3} fill="#94A3B8" stroke="#E2E8F0" strokeWidth={1.6} />

      {/* Moving Yellow 50-Ton Crane Bridge + Mobile Tool Platform */}
      <g transform={`translate(${craneX}, 0)`}>
        {/* Crisp Dark Label Badge Cleanly Between Arch Crown & Runway Rail */}
        <rect x={358} y={136} width={192} height={28} rx={5} fill="#09182E" stroke="#F5C84B" strokeWidth={1.8} />
        <SvgHaloText x={454} y={156} text="50 t BRIDGE CRANE" fontSize={15} fill="#F5C84B" />
        {/* Solid Yellow Girder */}
        <rect x={344} y={180} width={220} height={20} rx={4} fill="#F5C84B" stroke="#0F172A" strokeWidth={2} />
        {/* Dual Hoist Cables */}
        <line x1={426} y1={200} x2={426} y2={200 + hoistLen} stroke="#E2E8F0" strokeWidth={3} />
        <line x1={482} y1={200} x2={482} y2={200 + hoistLen} stroke="#E2E8F0" strokeWidth={3} />
        {/* Mobile Tool Platform with Hydraulic Shears (>= 50px Clearance Above Mammoth Beam) */}
        <rect x={402} y={200 + hoistLen} width={104} height={34} rx={5} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={1.8} />
        <SvgHaloText x={454} y={222 + hoistLen} text="SHEAR RIG" fontSize={14} fill="#FFFFFF" />
      </g>

      {/* Old 1986 Sarcophagus Roof Target Below */}
      <rect x={374} y={336} width={492} height={16} rx={3} fill="#D91E36" stroke="#FFFFFF" strokeWidth={1.6} />
      <rect x={386} y={352} width={468} height={74} rx={4} fill="#475569" stroke="#F87171" strokeWidth={2} />
      {/* Solid Dark Label Box Cleanly Below Red Beam (Zero Border Strike-Through) */}
      <rect x={410} y={368} width={420} height={38} rx={6} fill="#09182E" stroke="#F87171" strokeWidth={1.8} />
      <SvgHaloText x={620} y={393} text="DISMANTLING 1986 MAMMOTH BEAM" fontSize={16} fill="#FFFFFF" />

      {/* External Shielded Concrete Control Bunker on Left */}
      <rect x={54} y={310} width={184} height={116} rx={8} fill="#0F233F" stroke="#34D399" strokeWidth={2.2} />
      <SvgHaloText x={146} y={348} text="SHIELDED BUNKER" fontSize={15} fill="#A7F3D0" />
      <SvgHaloText x={146} y={376} text="CAMERA CONTROL" fontSize={15} fill="#FFFFFF" />
      <SvgHaloText x={146} y={404} text="SAFE OUTSIDE" fontSize={15} fill="#34D399" />

      {/* Telemetry Signal Line from Bunker to Crane */}
      <path d="M 238 338 Q 288 236 344 190" fill="none" stroke="#34D399" strokeWidth={2.6} strokeDasharray="7 5" />

      <SvgLabelPill x={620} y={476} text="CLASS-3 TORNADO + M6.0 QUAKE RATED · SEALED ROBOTIC DEMOLITION FACTORY" tone="navy" fontSize={15} />
    </svg>
  );
};
