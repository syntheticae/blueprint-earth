import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SvgHaloText, SvgLabelPill, formatBlueprintCaps } from "../../components/v10";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/* ==========================================================================
 * 1. SpinningGimbalFailureSim
 *    - Left / Top: 3-Ring Mechanical Brass Gimbal Gyroscope suffering micro-scale
 *      bearing friction & 90° pitch Gimbal Lock (outer & inner rings align co-planar)
 *    - Right / Bottom: Solid-State 1 mm Silicon MEMS Vibrating Frame (0 bearings, 0 lock)
 *    - Dual-orientation: 16:9 (1240x540) / 9:16 full-stage rail-safe (820x820, >=22px)
 * ========================================================================== */
export const SpinningGimbalFailureSim: React.FC<{
  vertical?: boolean;
}> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 16)], [0, 1], CLAMP);

  const pitchDeg = Math.round(p * 90);
  const innerRy = Math.max(6, Math.round(74 * Math.cos((pitchDeg * Math.PI) / 180)));
  const locked = pitchDeg >= 82;
  const forkOsc = Math.sin(frame * 0.65) * 14;

  if (vertical) {
    return (
      <svg viewBox="0 0 820 820" style={{ width: "82%", height: "86%", marginRight: "auto" }}>
        {/* Top Card: Mechanical Gimbal Lock & Bearing Seizure */}
        <rect x={16} y={16} width={788} height={378} rx={12} fill="#09182E" stroke="#F5C84B" strokeWidth={2.6} />
        <SvgLabelPill x={240} y={60} text={formatBlueprintCaps("3-RING BRASS GIMBAL")} tone="crimson" fontSize={22} />
        <SvgLabelPill x={632} y={60} text={formatBlueprintCaps(`PITCH: ${pitchDeg}°`)} tone="crimson" fontSize={22} />

        {/* Concentric Gimbal Rings Approaching 90° Co-Planar Lock */}
        <circle cx={244} cy={222} r={102} fill="none" stroke="#94A3B8" strokeWidth={6} />
        <ellipse
          cx={244}
          cy={222}
          rx={82}
          ry={innerRy}
          fill="none"
          stroke={locked ? "#F5C84B" : "#E2E8F0"}
          strokeWidth={5}
        />
        <ellipse cx={244} cy={222} rx={50} ry={22} fill="#D99B26" stroke="#FEF08A" strokeWidth={3} />
        <line x1={244} y1={120} x2={244} y2={324} stroke="#F5C84B" strokeWidth={4} />

        <rect x={392} y={128} width={382} height={192} rx={8} fill="#10233E" stroke="#94A3B8" strokeWidth={2} />
        <SvgLabelPill x={583} y={168} text={formatBlueprintCaps(locked ? "GIMBAL LOCK @ 90°" : "RINGS CONVERGING")} tone="crimson" fontSize={20} />
        <SvgHaloText x={583} y={228} text={formatBlueprintCaps("YAW & ROLL AXES MERGE")} fontSize={21} fill="#FFFFFF" />
        <SvgHaloText x={583} y={274} text={formatBlueprintCaps("MICRO-BEARINGS SEIZE")} fontSize={21} fill="#F5C84B" />

        {/* Bottom Card: Solid-State 1 mm Silicon MEMS Chip */}
        <rect x={16} y={418} width={788} height={386} rx={12} fill="#09182E" stroke="#38BDF8" strokeWidth={2.6} />
        <SvgLabelPill x={244} y={462} text={formatBlueprintCaps("1 mm SILICON MEMS")} tone="cyan" fontSize={22} />
        <SvgLabelPill x={632} y={462} text={formatBlueprintCaps("0 BEARINGS")} tone="brass" fontSize={22} />

        {/* Anti-Phase Vibrating Silicon Proof Masses */}
        <rect x={76} y={530} width={296} height={210} rx={10} fill="#0E2748" stroke="#38BDF8" strokeWidth={2.4} />
        <rect x={106 - forkOsc} y={568} width={94} height={134} rx={6} fill="#1E40AF" stroke="#7DD3FC" strokeWidth={2.6} />
        <rect x={244 + forkOsc} y={568} width={94} height={134} rx={6} fill="#1E40AF" stroke="#F5C84B" strokeWidth={2.6} />
        <line x1={200 - forkOsc} y1={635} x2={244 + forkOsc} y2={635} stroke="#E2E8F0" strokeWidth={3} strokeDasharray="6 4" />

        <rect x={392} y={538} width={382} height={192} rx={8} fill="#10233E" stroke="#38BDF8" strokeWidth={2} />
        <SvgHaloText x={583} y={586} text={formatBlueprintCaps("25 kHz FLEXURE SPRINGS")} fontSize={22} fill="#BAE6FD" />
        <SvgHaloText x={583} y={634} text={formatBlueprintCaps("SURVIVES 1,000 g DROP")} fontSize={22} fill="#FFFFFF" />
        <SvgHaloText x={583} y={682} text={formatBlueprintCaps("FULL 360° · ZERO LOCK")} fontSize={22} fill="#34D399" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Left Panel: Spinning Brass Gimbal Failure */}
      <rect x={24} y={24} width={572} height={492} rx={10} fill="#09182E" stroke="#F5C84B" strokeWidth={2.2} />
      <SvgLabelPill x={208} y={66} text={formatBlueprintCaps("SPINNING BRASS GIMBAL")} tone="crimson" fontSize={17} />
      <SvgLabelPill x={476} y={66} text={formatBlueprintCaps(`PITCH: ${pitchDeg}°`)} tone="crimson" fontSize={17} />

      <circle cx={310} cy={230} r={112} fill="none" stroke="#94A3B8" strokeWidth={6} />
      <ellipse cx={310} cy={230} rx={90} ry={innerRy} fill="none" stroke={locked ? "#F5C84B" : "#E2E8F0"} strokeWidth={5} />
      <ellipse cx={310} cy={230} rx={56} ry={24} fill="#D99B26" stroke="#FEF08A" strokeWidth={2.8} />
      <line x1={310} y1={118} x2={310} y2={342} stroke="#F5C84B" strokeWidth={4} />
      <circle cx={310} cy={118} r={8} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2} />
      <circle cx={310} cy={342} r={8} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2} />

      <rect x={54} y={376} width={512} height={108} rx={8} fill="#102542" stroke="#94A3B8" strokeWidth={1.8} />
      <SvgLabelPill
        x={310}
        y={408}
        text={formatBlueprintCaps(locked ? "90° GIMBAL LOCK · 2 RINGS MERGE" : "1 mm SCALE: FRICTION CRUSHES INERTIA")}
        tone="crimson"
        fontSize={16}
      />
      <SvgHaloText x={310} y={458} text={formatBlueprintCaps("2.0 kg ROTOR · 20,000 rpm BEARINGS FAIL ON DROP")} fontSize={15} fill="#FEF08A" />

      {/* Right Panel: Solid-State 1 mm Silicon MEMS Vibrating Frame */}
      <rect x={644} y={24} width={572} height={492} rx={10} fill="#09182E" stroke="#38BDF8" strokeWidth={2.2} />
      <SvgLabelPill x={834} y={66} text={formatBlueprintCaps("1 mm SILICON MEMS FRAME")} tone="cyan" fontSize={17} />
      <SvgLabelPill x={1102} y={66} text={formatBlueprintCaps("0 WHEELS")} tone="brass" fontSize={17} />

      {/* Monolithic Etched Silicon Die */}
      <rect x={726} y={128} width={408} height={220} rx={10} fill="#0E2748" stroke="#38BDF8" strokeWidth={2.4} />
      {/* Folded Flexure Springs */}
      <line x1={726} y1={184} x2={792 - forkOsc} y2={184} stroke="#7DD3FC" strokeWidth={3} />
      <line x1={726} y1={292} x2={792 - forkOsc} y2={292} stroke="#7DD3FC" strokeWidth={3} />
      <line x1={1134} y1={184} x2={1068 + forkOsc} y2={184} stroke="#F5C84B" strokeWidth={3} />
      <line x1={1134} y1={292} x2={1068 + forkOsc} y2={292} stroke="#F5C84B" strokeWidth={3} />

      {/* Left & Right Anti-Phase Silicon Proof Masses */}
      <rect x={792 - forkOsc} y={160} width={114} height={154} rx={6} fill="#1E3A8A" stroke="#38BDF8" strokeWidth={2.6} />
      <SvgHaloText x={849 - forkOsc} y={244} text={formatBlueprintCaps("MASS A")} fontSize={17} fill="#FFFFFF" />

      <rect x={954 + forkOsc} y={160} width={114} height={154} rx={6} fill="#1E3A8A" stroke="#F5C84B" strokeWidth={2.6} />
      <SvgHaloText x={1011 + forkOsc} y={244} text={formatBlueprintCaps("MASS B")} fontSize={17} fill="#FFFFFF" />

      <rect x={674} y={376} width={512} height={108} rx={8} fill="#102542" stroke="#38BDF8" strokeWidth={1.8} />
      <SvgHaloText x={930} y={416} text={formatBlueprintCaps("MONOLITHIC SILICON · ZERO SLIDING FRICTION")} fontSize={16} fill="#BAE6FD" />
      <SvgHaloText x={930} y={456} text={formatBlueprintCaps("25 kHz VIBRATION · 1,000 g SHOCK PROOF · $2 CHIP")} fontSize={15} fill="#34D399" />
    </svg>
  );
};

/* ==========================================================================
 * 2. CoriolisTuningForkCapSim (Autonomous EP40 Craft Elevation!)
 *    - mode="drive_coriolis": 25 kHz anti-phase X-drive (±5 μm velocity v) +
 *      angular rotation Ω creating orthogonal Y-axis Coriolis shift (0.01 nm)
 *      read by 200 interdigitated capacitive comb fingers (100 aF pulse)
 *    - mode="differential_comb": 1,000 g linear drop shock (both masses move DOWN ->
 *      C₁ - C₂ = 0) vs wrist rotation (A moves UP, B moves DOWN -> C₁ - C₂ = 2x ΔC,
 *      50,000:1 common-mode shock rejection!)
 * ========================================================================== */
export const CoriolisTuningForkCapSim: React.FC<{
  vertical?: boolean;
  mode?: "drive_coriolis" | "differential_comb";
}> = ({ vertical = false, mode = "drive_coriolis" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 12)], [0, 1], CLAMP);

  const osc = Math.sin(frame * 0.55);
  const dx = osc * 22;
  const dy = osc * 14;
  const shockY = Math.sin(p * Math.PI * 3) * 18;

  if (vertical) {
    if (mode === "differential_comb") {
      return (
        <svg viewBox="0 0 820 820" style={{ width: "82%", height: "86%", marginRight: "auto" }}>
          {/* Top: 1,000 g Drop Shock Cancels Out */}
          <rect x={16} y={16} width={788} height={378} rx={12} fill="#09182E" stroke="#F5C84B" strokeWidth={2.6} />
          <SvgLabelPill x={250} y={60} text={formatBlueprintCaps("1,000 g LINEAR DROP")} tone="brass" fontSize={22} />
          <SvgLabelPill x={632} y={60} text={formatBlueprintCaps("C1 - C2 = 0")} tone="cyan" fontSize={22} />

          <g transform={`translate(0, ${Math.abs(shockY).toFixed(1)})`}>
            <rect x={116} y={144} width={196} height={116} rx={8} fill="#1E3A5F" stroke="#F5C84B" strokeWidth={2.6} />
            <SvgHaloText x={214} y={210} text={formatBlueprintCaps("MASS A ↓")} fontSize={24} fill="#FFFFFF" />
            <rect x={508} y={144} width={196} height={116} rx={8} fill="#1E3A5F" stroke="#F5C84B" strokeWidth={2.6} />
            <SvgHaloText x={606} y={210} text={formatBlueprintCaps("MASS B ↓")} fontSize={24} fill="#FFFFFF" />
          </g>
          <SvgHaloText x={410} y={346} text={formatBlueprintCaps("SAME DIRECTION · SHOCK CANCELS 50,000:1")} fontSize={22} fill="#FDE68A" />

          {/* Bottom: Wrist Rotation Doubles */}
          <rect x={16} y={418} width={788} height={386} rx={12} fill="#09182E" stroke="#38BDF8" strokeWidth={2.6} />
          <SvgLabelPill x={246} y={462} text={formatBlueprintCaps("WRIST ROTATION Ω")} tone="cyan" fontSize={22} />
          <SvgLabelPill x={632} y={462} text={formatBlueprintCaps("C1 - C2 = 2x")} tone="brass" fontSize={22} />

          <rect x={116} y={554 - dy} width={196} height={116} rx={8} fill="#1E40AF" stroke="#38BDF8" strokeWidth={2.6} />
          <SvgHaloText x={214} y={620 - dy} text={formatBlueprintCaps("MASS A ↑")} fontSize={24} fill="#FFFFFF" />

          <rect x={508} y={554 + dy} width={196} height={116} rx={8} fill="#1E40AF" stroke="#34D399" strokeWidth={2.6} />
          <SvgHaloText x={606} y={620 + dy} text={formatBlueprintCaps("MASS B ↓")} fontSize={24} fill="#FFFFFF" />

          <SvgHaloText x={410} y={754} text={formatBlueprintCaps("ANTI-PHASE CORIOLIS · 100 aF DOUBLED")} fontSize={22} fill="#A7F3D0" />
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 820 820" style={{ width: "82%", height: "86%", marginRight: "auto" }}>
        <rect x={16} y={16} width={788} height={788} rx={12} fill="#09182E" stroke="#38BDF8" strokeWidth={2.6} />
        <SvgLabelPill x={256} y={62} text={formatBlueprintCaps("25 kHz CORIOLIS FORK")} tone="cyan" fontSize={22} />
        <SvgLabelPill x={642} y={62} text={formatBlueprintCaps("0.01 nm SHIFT")} tone="brass" fontSize={22} />

        {/* Fixed Sense Comb Teeth Top & Bottom */}
        {Array.from({ length: 8 }).map((_, i) => {
          const tx = 140 + i * 30;
          const bx = 460 + i * 30;
          return (
            <g key={`vc_${i}`}>
              <rect x={tx} y={136} width={10} height={64} fill="#F5C84B" />
              <rect x={bx} y={576} width={10} height={64} fill="#F5C84B" />
            </g>
          );
        })}

        {/* Left Anti-Phase Mass */}
        <g transform={`translate(${(-dx).toFixed(1)}, ${(-dy).toFixed(1)})`}>
          <rect x={118} y={248} width={256} height={240} rx={10} fill="#1E3A8A" stroke="#38BDF8" strokeWidth={3} />
          {Array.from({ length: 8 }).map((_, i) => (
            <rect key={`ml_${i}`} x={154 + i * 30} y={182} width={10} height={66} fill="#38BDF8" />
          ))}
          <SvgHaloText x={246} y={356} text={formatBlueprintCaps("FORK A")} fontSize={26} fill="#FFFFFF" />
          <SvgHaloText x={246} y={398} text={formatBlueprintCaps("v ← · Fc ↑")} fontSize={23} fill="#BAE6FD" />
        </g>

        {/* Right Anti-Phase Mass */}
        <g transform={`translate(${dx.toFixed(1)}, ${dy.toFixed(1)})`}>
          <rect x={446} y={248} width={256} height={240} rx={10} fill="#1E3A8A" stroke="#34D399" strokeWidth={3} />
          {Array.from({ length: 8 }).map((_, i) => (
            <rect key={`mr_${i}`} x={474 + i * 30} y={488} width={10} height={66} fill="#34D399" />
          ))}
          <SvgHaloText x={574} y={356} text={formatBlueprintCaps("FORK B")} fontSize={26} fill="#FFFFFF" />
          <SvgHaloText x={574} y={398} text={formatBlueprintCaps("v → · Fc ↓")} fontSize={23} fill="#A7F3D0" />
        </g>

        <rect x={54} y={682} width={712} height={84} rx={8} fill="#102542" stroke="#F5C84B" strokeWidth={2} />
        <SvgHaloText x={410} y={732} text={formatBlueprintCaps("200 COMB FINGERS · 1 μm GAP · 100 aF PULSE")} fontSize={23} fill="#FDE68A" />
      </svg>
    );
  }

  if (mode === "differential_comb") {
    return (
      <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
        {/* Left: 1,000 g Linear Drop Shock (Common-Mode Rejection) */}
        <rect x={24} y={24} width={572} height={492} rx={10} fill="#09182E" stroke="#F5C84B" strokeWidth={2.2} />
        <SvgLabelPill x={214} y={66} text={formatBlueprintCaps("1,000 g TABLE DROP SHOCK")} tone="brass" fontSize={17} />
        <SvgLabelPill x={482} y={66} text={formatBlueprintCaps("C1 - C2 = 0")} tone="cyan" fontSize={17} />

        <g transform={`translate(0, ${Math.abs(shockY).toFixed(1)})`}>
          <rect x={88} y={176} width={186} height={132} rx={8} fill="#1E3A5F" stroke="#F5C84B" strokeWidth={2.6} />
          <SvgHaloText x={181} y={236} text={formatBlueprintCaps("MASS A")} fontSize={19} fill="#FFFFFF" />
          <SvgHaloText x={181} y={268} text={formatBlueprintCaps("SHOVED DOWN ↓")} fontSize={15} fill="#FDE68A" />

          <rect x={346} y={176} width={186} height={132} rx={8} fill="#1E3A5F" stroke="#F5C84B" strokeWidth={2.6} />
          <SvgHaloText x={439} y={236} text={formatBlueprintCaps("MASS B")} fontSize={19} fill="#FFFFFF" />
          <SvgHaloText x={439} y={268} text={formatBlueprintCaps("SHOVED DOWN ↓")} fontSize={15} fill="#FDE68A" />
        </g>

        <rect x={68} y={388} width={484} height={92} rx={7} fill="#102542" stroke="#F5C84B" strokeWidth={1.8} />
        <SvgHaloText x={310} y={426} text={formatBlueprintCaps("BOTH COMBS SHIFT IDENTICALLY (+ΔC = +ΔC)")} fontSize={17} fill="#FFFFFF" />
        <SvgHaloText x={310} y={458} text={formatBlueprintCaps("DIFFERENTIAL BRIDGE CANCELS SHOCK 50,000:1")} fontSize={15} fill="#F5C84B" />

        {/* Right: True Wrist Rotation (Anti-Phase Coriolis Doubling) */}
        <rect x={644} y={24} width={572} height={492} rx={10} fill="#09182E" stroke="#38BDF8" strokeWidth={2.2} />
        <SvgLabelPill x={834} y={66} text={formatBlueprintCaps("TRUE WRIST ROTATION Ω")} tone="cyan" fontSize={17} />
        <SvgLabelPill x={1102} y={66} text={formatBlueprintCaps("C1 - C2 = 2x")} tone="brass" fontSize={17} />

        <rect x={708} y={176 - dy} width={186} height={132} rx={8} fill="#1E40AF" stroke="#38BDF8" strokeWidth={2.6} />
        <SvgHaloText x={801} y={236 - dy} text={formatBlueprintCaps("MASS A (v ←)")} fontSize={18} fill="#FFFFFF" />
        <SvgHaloText x={801} y={268 - dy} text={formatBlueprintCaps("CORIOLIS UP ↑")} fontSize={15} fill="#BAE6FD" />

        <rect x={966} y={176 + dy} width={186} height={132} rx={8} fill="#1E40AF" stroke="#34D399" strokeWidth={2.6} />
        <SvgHaloText x={1059} y={236 + dy} text={formatBlueprintCaps("MASS B (v →)")} fontSize={18} fill="#FFFFFF" />
        <SvgHaloText x={1059} y={268 + dy} text={formatBlueprintCaps("CORIOLIS DOWN ↓")} fontSize={15} fill="#A7F3D0" />

        <rect x={688} y={388} width={484} height={92} rx={7} fill="#102542" stroke="#38BDF8" strokeWidth={1.8} />
        <SvgHaloText x={930} y={426} text={formatBlueprintCaps("OPPOSITE VELOCITY FLIPS CORIOLIS (+ΔC - (-ΔC))")} fontSize={17} fill="#FFFFFF" />
        <SvgHaloText x={930} y={458} text={formatBlueprintCaps("DOUBLES 0.01 nm SIGNAL INTO CLEAN 100 aF WAVE")} fontSize={15} fill="#34D399" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      <rect x={24} y={24} width={1192} height={492} rx={12} fill="#09182E" stroke="#38BDF8" strokeWidth={2.4} />
      <SvgLabelPill x={306} y={66} text={formatBlueprintCaps("ANTI-PHASE 25 kHz SILICON CORIOLIS TUNING FORK")} tone="cyan" fontSize={17} />
      <SvgLabelPill x={968} y={66} text={formatBlueprintCaps("DEFLECTION: 0.01 nm (1/10 Si ATOM)")} tone="brass" fontSize={17} />

      {/* Top & Bottom Fixed Sense Comb Fingers */}
      {Array.from({ length: 10 }).map((_, i) => {
        const lx = 186 + i * 28;
        const rx = 758 + i * 28;
        return (
          <g key={`sc_${i}`}>
            <rect x={lx} y={114} width={9} height={54} fill="#F5C84B" />
            <rect x={rx} y={372} width={9} height={54} fill="#F5C84B" />
          </g>
        );
      })}

      {/* Left Proof Mass (Vibrating X, Deflecting Y via Coriolis) */}
      <g transform={`translate(${(-dx).toFixed(1)}, ${(-dy).toFixed(1)})`}>
        <rect x={166} y={196} width={316} height={148} rx={8} fill="#1E3A8A" stroke="#38BDF8" strokeWidth={2.8} />
        {Array.from({ length: 10 }).map((_, i) => (
          <rect key={`ml16_${i}`} x={200 + i * 28} y={146} width={9} height={50} fill="#38BDF8" />
        ))}
        <SvgHaloText x={324} y={258} text={formatBlueprintCaps("SILICON PROOF MASS A")} fontSize={19} fill="#FFFFFF" />
        <SvgHaloText x={324} y={292} text={formatBlueprintCaps("DRIVE: ±5 μm @ 25 kHz · CORIOLIS ↑")} fontSize={15} fill="#BAE6FD" />
      </g>

      {/* Central Coupling Flexure */}
      <line x1={482 - dx} y1={270} x2={738 + dx} y2={270} stroke="#E2E8F0" strokeWidth={3} strokeDasharray="8 6" />
      <circle cx={610} cy={270} r={34} fill="#0F172A" stroke="#F5C84B" strokeWidth={2.4} />
      <SvgHaloText x={610} y={276} text="Ω" fontSize={24} fill="#F5C84B" />

      {/* Right Proof Mass (Anti-Phase!) */}
      <g transform={`translate(${dx.toFixed(1)}, ${dy.toFixed(1)})`}>
        <rect x={738} y={196} width={316} height={148} rx={8} fill="#1E3A8A" stroke="#34D399" strokeWidth={2.8} />
        {Array.from({ length: 10 }).map((_, i) => (
          <rect key={`mr16_${i}`} x={772 + i * 28} y={344} width={9} height={50} fill="#34D399" />
        ))}
        <SvgHaloText x={896} y={258} text={formatBlueprintCaps("SILICON PROOF MASS B")} fontSize={19} fill="#FFFFFF" />
        <SvgHaloText x={896} y={292} text={formatBlueprintCaps("ANTI-PHASE 180° · CORIOLIS ↓")} fontSize={15} fill="#A7F3D0" />
      </g>

      {/* Bottom Readout Pills */}
      <SvgLabelPill x={274} y={468} text={formatBlueprintCaps("200 INTERLOCKING TEETH · 1 μm GAP")} tone="navy" fontSize={16} />
      <SvgLabelPill x={644} y={468} text={formatBlueprintCaps("Fc = -2 · m · (Ω × v)")} tone="cyan" fontSize={16} />
      <SvgLabelPill x={990} y={468} text={formatBlueprintCaps("OUTPUT: 100 aF @ 25 kHz")} tone="brass" fontSize={16} />
    </svg>
  );
};

/* ==========================================================================
 * 3. BoschDrieVacuumSealSim
 *    - Left / Top: Wet chemical isotropic acid undercut vs Bosch DRIE alternating
 *      3 s SF6 plasma etch + 2 s C4F8 polymer sidewall passivation (30:1 canyons)
 *    - Right / Bottom: 1 atm squeeze-film air damping ("cold honey") vs 1 mbar
 *      glass-frit silicon vacuum lid + sputtered Ti getter sponge (10-year Q-lock)
 * ========================================================================== */
export const BoschDrieVacuumSealSim: React.FC<{
  vertical?: boolean;
}> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 15)], [0, 1], CLAMP);

  const cycleCount = Math.min(100, Math.max(12, Math.round(12 + p * 88)));
  const isEtchPhase = Math.floor(frame / 18) % 2 === 0;
  const scallopDepth = Math.round(90 + p * 155);

  if (vertical) {
    return (
      <svg viewBox="0 0 820 820" style={{ width: "82%", height: "86%", marginRight: "auto" }}>
        {/* Top: Bosch DRIE 30:1 Silicon Trench */}
        <rect x={16} y={16} width={788} height={378} rx={12} fill="#09182E" stroke="#38BDF8" strokeWidth={2.6} />
        <SvgLabelPill
          x={260}
          y={60}
          text={formatBlueprintCaps(isEtchPhase ? "3 s SF6 PLASMA ETCH" : "2 s C4F8 TEFLON COAT")}
          tone={isEtchPhase ? "cyan" : "brass"}
          fontSize={22}
        />
        <SvgLabelPill x={644} y={60} text={formatBlueprintCaps(`CYCLE ${cycleCount}/100`)} tone="navy" fontSize={21} />

        {/* Silicon Blocks with Vertical Scalloped 30:1 Canyon */}
        <rect x={76} y={118} width={220} height={240} rx={4} fill="#334155" stroke="#94A3B8" strokeWidth={2} />
        <rect x={524} y={118} width={220} height={240} rx={4} fill="#334155" stroke="#94A3B8" strokeWidth={2} />
        <rect x={296} y={118} width={228} height={Math.min(220, scallopDepth)} fill="#081222" stroke="#38BDF8" strokeWidth={2.4} />
        <SvgHaloText x={410} y={224} text={formatBlueprintCaps("30:1 VERTICAL")} fontSize={23} fill="#BAE6FD" />
        <SvgHaloText x={410} y={262} text={formatBlueprintCaps("1 μm COMB TRENCH")} fontSize={21} fill="#F5C84B" />

        {/* Bottom: 1 mbar Hermetic Vacuum Cap + Ti Getter */}
        <rect x={16} y={418} width={788} height={386} rx={12} fill="#09182E" stroke="#34D399" strokeWidth={2.6} />
        <SvgLabelPill x={256} y={462} text={formatBlueprintCaps("1 mbar VACUUM LID")} tone="cyan" fontSize={22} />
        <SvgLabelPill x={638} y={462} text={formatBlueprintCaps("Ti GETTER")} tone="brass" fontSize={22} />

        <rect x={96} y={518} width={628} height={230} rx={12} fill="#0D223D" stroke="#38BDF8" strokeWidth={2.8} />
        <rect x={236} y={530} width={348} height={22} rx={4} fill="#D99B26" stroke="#FEF08A" strokeWidth={1.8} />
        <SvgHaloText x={410} y={596} text={formatBlueprintCaps("TITANIUM SPONGE TRAPS OUTGAS")} fontSize={22} fill="#FDE68A" />
        <SvgHaloText x={410} y={652} text={formatBlueprintCaps("1,000x LESS AIR DRAG · 10-YR SEAL")} fontSize={23} fill="#A7F3D0" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Left Card: Bosch DRIE Dig-and-Coat Canyon Etching */}
      <rect x={24} y={24} width={572} height={492} rx={10} fill="#09182E" stroke="#38BDF8" strokeWidth={2.2} />
      <SvgLabelPill
        x={216}
        y={66}
        text={formatBlueprintCaps(isEtchPhase ? "STEP A: 3 s SF6 PLASMA DIG" : "STEP B: 2 s C4F8 WALL COAT")}
        tone={isEtchPhase ? "cyan" : "brass"}
        fontSize={17}
      />
      <SvgLabelPill x={486} y={66} text={formatBlueprintCaps(`${cycleCount} CYCLES`)} tone="navy" fontSize={17} />

      {/* Wafer Substrate + Vertical 30:1 Canyon */}
      <rect x={74} y={132} width={156} height={232} rx={4} fill="#334155" stroke="#94A3B8" strokeWidth={2} />
      <rect x={390} y={132} width={156} height={232} rx={4} fill="#334155" stroke="#94A3B8" strokeWidth={2} />
      <rect x={74} y={116} width={156} height={16} fill="#F5C84B" />
      <rect x={390} y={116} width={156} height={16} fill="#F5C84B" />

      {/* Etched Vertical Trench with C4F8 Sidewall Liner */}
      <rect x={230} y={132} width={160} height={Math.min(228, scallopDepth)} fill="#06101F" />
      <line x1={232} y1={132} x2={232} y2={132 + Math.min(228, scallopDepth)} stroke="#34D399" strokeWidth={5} />
      <line x1={388} y1={132} x2={388} y2={132 + Math.min(228, scallopDepth)} stroke="#34D399" strokeWidth={5} />

      {/* Vertical Ion Arrows */}
      {[264, 310, 356].map((ix) => (
        <g key={`ion_${ix}`}>
          <line x1={ix} y1={142} x2={ix} y2={234} stroke={isEtchPhase ? "#38BDF8" : "#F5C84B"} strokeWidth={2.6} strokeDasharray="6 4" />
          <polygon points={`${ix - 6},232 ${ix},246 ${ix + 6},232`} fill={isEtchPhase ? "#38BDF8" : "#F5C84B"} />
        </g>
      ))}

      <rect x={68} y={388} width={484} height={92} rx={7} fill="#102542" stroke="#38BDF8" strokeWidth={1.8} />
      <SvgHaloText x={310} y={426} text={formatBlueprintCaps("TEFLON-LIKE POLYMER PROTECTS VERTICAL WALLS")} fontSize={16} fill="#FFFFFF" />
      <SvgHaloText x={310} y={458} text={formatBlueprintCaps("30:1 ASPECT RATIO · ZERO ACID UNDERCUT")} fontSize={15} fill="#34D399" />

      {/* Right Card: 1 mbar Wafer-Level Vacuum Packaging + Titanium Getter */}
      <rect x={644} y={24} width={572} height={492} rx={10} fill="#09182E" stroke="#F5C84B" strokeWidth={2.2} />
      <SvgLabelPill x={834} y={66} text={formatBlueprintCaps("1 mbar WAFER VACUUM CAP")} tone="brass" fontSize={17} />
      <SvgLabelPill x={1102} y={66} text={formatBlueprintCaps("Ti GETTER")} tone="cyan" fontSize={17} />

      {/* Sealed Silicon Cavity Cross-Section */}
      <rect x={704} y={134} width={452} height={228} rx={10} fill="#0B1D36" stroke="#94A3B8" strokeWidth={3} />
      {/* Glass-Frit Seal Beads Left & Right */}
      <rect x={700} y={196} width={20} height={32} rx={3} fill="#38BDF8" />
      <rect x={1140} y={196} width={20} height={32} rx={3} fill="#38BDF8" />
      {/* Titanium Getter Film on Ceiling */}
      <rect x={806} y={144} width={248} height={18} rx={4} fill="#D99B26" stroke="#FEF08A" strokeWidth={1.6} />
      <SvgHaloText x={930} y={184} text={formatBlueprintCaps("REACTIVE Ti SPONGE EATS STRAY GAS")} fontSize={15} fill="#FDE68A" />

      {/* High-Q Resonating Fork Inside Vacuum */}
      <rect x={786} y={232} width={118} height={86} rx={6} fill="#1E40AF" stroke="#38BDF8" strokeWidth={2.4} />
      <rect x={956} y={232} width={118} height={86} rx={6} fill="#1E40AF" stroke="#34D399" strokeWidth={2.4} />
      <SvgHaloText x={930} y={342} text={formatBlueprintCaps("1 mbar NEAR-SPACE CAVITY (1/1,000 ATM)")} fontSize={15} fill="#BAE6FD" />

      <rect x={688} y={388} width={484} height={92} rx={7} fill="#102542" stroke="#F5C84B" strokeWidth={1.8} />
      <SvgHaloText x={930} y={426} text={formatBlueprintCaps("ROOM AIR ACTS LIKE COLD HONEY IN 1 μm GAPS")} fontSize={16} fill="#FFFFFF" />
      <SvgHaloText x={930} y={458} text={formatBlueprintCaps("VACUUM BOOSTS RESONANCE Q-FACTOR >20,000x")} fontSize={15} fill="#F5C84B" />
    </svg>
  );
};

/* ==========================================================================
 * 4. RingLaserVsQuartzWineGlassSim
 *    - mode="sagnac_laser": Zerodur triangular Ring Laser Gyroscope firing twin
 *      632.8 nm He-Ne counter-rotating loops + 400 Hz piezo dither hub (<0.005 °/h)
 *    - mode="quartz_hrg": 30 mm Fused-Quartz Hemispherical Wine-Glass 4-node
 *      standing acoustic wave oval flexing + Bryan's 30% wave precession lag
 * ========================================================================== */
export const RingLaserVsQuartzWineGlassSim: React.FC<{
  vertical?: boolean;
  mode?: "sagnac_laser" | "quartz_hrg";
}> = ({ vertical = false, mode = "sagnac_laser" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 14)], [0, 1], CLAMP);

  const cwOffset = -(frame * 4.2) % 36;
  const ccwOffset = (frame * 4.2) % 36;
  const ditherAngle = Math.sin(frame * 0.95) * 2.4;
  const ovalFlex = Math.sin(frame * 0.45) * 22;
  const shellAngle = p * 60;
  const waveAngle = shellAngle * 0.7; // Bryan's ~30% lag behind shell rotation!

  if (vertical) {
    if (mode === "quartz_hrg") {
      return (
        <svg viewBox="0 0 820 820" style={{ width: "82%", height: "86%", marginRight: "auto" }}>
          <rect x={16} y={16} width={788} height={788} rx={12} fill="#09182E" stroke="#38BDF8" strokeWidth={2.6} />
          <SvgLabelPill x={262} y={62} text={formatBlueprintCaps("QUARTZ WINE-GLASS HRG")} tone="cyan" fontSize={22} />
          <SvgLabelPill x={642} y={62} text={formatBlueprintCaps("10M SPACE HRS")} tone="brass" fontSize={21} />

          {/* 8 Gold Capacitive Electrode Pads */}
          {Array.from({ length: 8 }).map((_, idx) => {
            const a = (idx * Math.PI) / 4;
            const ex = 410 + Math.cos(a) * 224;
            const ey = 398 + Math.sin(a) * 224;
            return <circle key={`el_${idx}`} cx={ex} cy={ey} r={18} fill="#D99B26" stroke="#FEF08A" strokeWidth={2} />;
          })}

          {/* Rotating Quartz Shell Reference */}
          <circle cx={410} cy={398} r={176} fill="none" stroke="rgba(148,163,184,0.45)" strokeWidth={3} strokeDasharray="10 8" />

          {/* 4-Node Standing Acoustic Wave Oval (Lagging 30% via Bryan's Effect) */}
          <g transform={`translate(410, 398) rotate(${waveAngle.toFixed(1)})`}>
            <ellipse
              cx={0}
              cy={0}
              rx={176 + ovalFlex}
              ry={176 - ovalFlex}
              fill="rgba(56,189,248,0.16)"
              stroke="#38BDF8"
              strokeWidth={5}
            />
            <line x1={-(186 + ovalFlex)} y1={0} x2={186 + ovalFlex} y2={0} stroke="#F5C84B" strokeWidth={3} strokeDasharray="8 6" />
          </g>

          <rect x={54} y={682} width={712} height={84} rx={8} fill="#102542" stroke="#38BDF8" strokeWidth={2} />
          <SvgHaloText x={410} y={732} text={formatBlueprintCaps("4-NODE STANDING WAVE LAGS TURN BY 30% · 0 WEAR")} fontSize={22} fill="#BAE6FD" />
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 820 820" style={{ width: "82%", height: "86%", marginRight: "auto" }}>
        <rect x={16} y={16} width={788} height={788} rx={12} fill="#09182E" stroke="#F5C84B" strokeWidth={2.6} />
        <SvgLabelPill x={256} y={62} text={formatBlueprintCaps("ZERODUR RING LASER")} tone="brass" fontSize={22} />
        <SvgLabelPill x={642} y={62} text={formatBlueprintCaps("<0.005 °/h")} tone="cyan" fontSize={22} />

        <g transform={`translate(410, 404) rotate(${ditherAngle.toFixed(2)})`}>
          <polygon points="0,-232 -228,158 228,158" fill="rgba(217,155,38,0.18)" stroke="#F5C84B" strokeWidth={4} />
          <polygon
            points="0,-192 -186,132 186,132"
            fill="none"
            stroke="#F59E0B"
            strokeWidth={4}
            strokeDasharray="16 10"
            strokeDashoffset={cwOffset}
          />
          <polygon
            points="0,-174 -168,120 168,120"
            fill="none"
            stroke="#38BDF8"
            strokeWidth={3.5}
            strokeDasharray="14 10"
            strokeDashoffset={ccwOffset}
          />
          <circle cx={0} cy={30} r={54} fill="#0F172A" stroke="#E2E8F0" strokeWidth={3} />
          <SvgHaloText x={0} y={38} text={formatBlueprintCaps("400 Hz")} fontSize={22} fill="#F5C84B" />
        </g>

        <rect x={54} y={682} width={712} height={84} rx={8} fill="#102542" stroke="#F5C84B" strokeWidth={2} />
        <SvgHaloText x={410} y={732} text={formatBlueprintCaps("632.8 nm SAGNAC FRINGE SHIFT · PIEZO DITHER")} fontSize={22} fill="#FDE68A" />
      </svg>
    );
  }

  if (mode === "quartz_hrg") {
    return (
      <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
        <rect x={24} y={24} width={1192} height={492} rx={12} fill="#09182E" stroke="#38BDF8" strokeWidth={2.4} />
        <SvgLabelPill x={320} y={66} text={formatBlueprintCaps("30 mm FUSED-QUARTZ WINE-GLASS RESONATOR (JWST)")} tone="cyan" fontSize={17} />
        <SvgLabelPill x={974} y={66} text={formatBlueprintCaps("BRYAN'S LAG: ~30% · 0 FAILURES")} tone="brass" fontSize={17} />

        {/* Left: Acoustic Standing-Wave Top View */}
        {Array.from({ length: 8 }).map((_, idx) => {
          const a = (idx * Math.PI) / 4;
          const ex = 360 + Math.cos(a) * 158;
          const ey = 274 + Math.sin(a) * 158;
          return <circle key={`el16_${idx}`} cx={ex} cy={ey} r={13} fill="#D99B26" stroke="#FEF08A" strokeWidth={1.8} />;
        })}
        <circle cx={360} cy={274} r={124} fill="none" stroke="rgba(148,163,184,0.45)" strokeWidth={2.4} strokeDasharray="8 6" />
        <g transform={`translate(360, 274) rotate(${waveAngle.toFixed(1)})`}>
          <ellipse
            cx={0}
            cy={0}
            rx={124 + ovalFlex * 0.8}
            ry={124 - ovalFlex * 0.8}
            fill="rgba(56,189,248,0.18)"
            stroke="#38BDF8"
            strokeWidth={4.5}
          />
          <line x1={-(132 + ovalFlex * 0.8)} y1={0} x2={132 + ovalFlex * 0.8} y2={0} stroke="#F5C84B" strokeWidth={2.5} strokeDasharray="6 4" />
        </g>

        {/* Right: Engineering Telemetry & 3-Generation Summary */}
        <rect x={636} y={122} width={528} height={334} rx={10} fill="#102542" stroke="#38BDF8" strokeWidth={2} />
        <SvgHaloText x={900} y={166} text={formatBlueprintCaps("1890 GEORGE BRYAN PRECESSION LAW")} fontSize={19} fill="#F5C84B" />
        <SvgHaloText x={900} y={208} text={formatBlueprintCaps(`HOUSING TURN: ${Math.round(shellAngle)}° · WAVE NODE: ${Math.round(waveAngle)}°`)} fontSize={17} fill="#FFFFFF" />
        <line x1={676} y1={236} x2={1124} y2={236} stroke="rgba(125,211,252,0.35)" strokeWidth={1.5} />
        <SvgHaloText x={900} y={278} text={formatBlueprintCaps("NO LASER PLASMA CATHODE EROSION")} fontSize={17} fill="#BAE6FD" />
        <SvgHaloText x={900} y={318} text={formatBlueprintCaps("NO 400 Hz MECHANICAL DITHER FATIGUE")} fontSize={17} fill="#BAE6FD" />
        <SvgLabelPill x={900} y={392} text={formatBlueprintCaps(">10,000,000 FLIGHT HOURS · 0 FAILURES")} tone="cyan" fontSize={17} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Left: Phone MEMS 10 °/h Thermal Drift */}
      <rect x={24} y={24} width={540} height={492} rx={10} fill="#09182E" stroke="#94A3B8" strokeWidth={2.2} />
      <SvgLabelPill x={202} y={66} text={formatBlueprintCaps("PHONE MEMS THERMAL DRIFT")} tone="crimson" fontSize={16} />
      <SvgLabelPill x={464} y={66} text={formatBlueprintCaps("10 °/h")} tone="crimson" fontSize={17} />

      {/* Transatlantic Drift Cone */}
      <line x1={88} y1={264} x2={496} y2={264} stroke="#34D399" strokeWidth={2.5} strokeDasharray="8 6" />
      <path
        d={`M 88 264 Q 290 260, 496 ${(264 - p * 116).toFixed(1)}`}
        fill="none"
        stroke="#F5C84B"
        strokeWidth={4}
      />
      <circle cx={88} cy={264} r={7} fill="#FFFFFF" />
      <circle cx={496} cy={264} r={7} fill="#34D399" />
      <circle cx={496} cy={264 - p * 116} r={8} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2} />
      <SvgHaloText x={136} y={294} text={formatBlueprintCaps("NEW YORK")} fontSize={15} fill="#E2E8F0" />
      <SvgHaloText x={474} y={294} text={formatBlueprintCaps("LONDON")} fontSize={15} fill="#A7F3D0" />
      <SvgLabelPill x={374} y={138} text={formatBlueprintCaps(`6 HR MISS: ${Math.round(p * 2500)} km OFF`)} tone="crimson" fontSize={16} />

      <rect x={54} y={376} width={480} height={108} rx={8} fill="#102542" stroke="#94A3B8" strokeWidth={1.8} />
      <SvgLabelPill x={294} y={408} text={formatBlueprintCaps("+10 °C WARMS SILICON SPRINGS")} tone="crimson" fontSize={16} />
      <SvgHaloText x={294} y={458} text={formatBlueprintCaps("NEEDS GRAVITY + COMPASS KALMAN RESET")} fontSize={15} fill="#FEF08A" />

      {/* Right: Zerodur Sagnac Ring Laser + 400 Hz Dither */}
      <rect x={604} y={24} width={612} height={492} rx={10} fill="#09182E" stroke="#F5C84B" strokeWidth={2.2} />
      <SvgLabelPill x={808} y={66} text={formatBlueprintCaps("ZERODUR SAGNAC RING LASER")} tone="brass" fontSize={16} />
      <SvgLabelPill x={1106} y={66} text={formatBlueprintCaps("<0.005 °/h")} tone="cyan" fontSize={17} />

      <g transform={`translate(910, 254) rotate(${ditherAngle.toFixed(2)})`}>
        <polygon points="0,-138 -154,104 154,104" fill="rgba(217,155,38,0.18)" stroke="#F5C84B" strokeWidth={3.2} />
        <polygon
          points="0,-112 -124,86 124,86"
          fill="none"
          stroke="#F59E0B"
          strokeWidth={3.2}
          strokeDasharray="12 8"
          strokeDashoffset={cwOffset}
        />
        <polygon
          points="0,-98 -108,76 108,76"
          fill="none"
          stroke="#38BDF8"
          strokeWidth={2.8}
          strokeDasharray="12 8"
          strokeDashoffset={ccwOffset}
        />
        <circle cx={0} cy={22} r={34} fill="#0F172A" stroke="#E2E8F0" strokeWidth={2.4} />
        <SvgHaloText x={0} y={28} text={formatBlueprintCaps("400 Hz")} fontSize={15} fill="#F5C84B" />
      </g>

      <rect x={646} y={388} width={528} height={92} rx={7} fill="#102542" stroke="#F5C84B" strokeWidth={1.8} />
      <SvgHaloText x={910} y={426} text={formatBlueprintCaps("TWIN 632.8 nm BEAMS SHIFT INTERFERENCE FRINGES")} fontSize={16} fill="#FFFFFF" />
      <SvgHaloText x={910} y={458} text={formatBlueprintCaps("400 Hz PIEZO DITHER BREAKS LOW-RATE MIRROR LOCK-IN")} fontSize={15} fill="#FDE68A" />
    </svg>
  );
};
