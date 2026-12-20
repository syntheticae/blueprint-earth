import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { CinemaMediaPlate, CinemaMinimalHud } from "../../components/CinemaCameraRig";
import {
  FlowStream,
  LiveTelemetryWaveform,
  ScaleComparator,
  StepMechanismStage,
  ThermalGradientTube,
} from "../../components/v6";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

const BRAYTON_TEMP_PROFILE = [
  -50, -35, 120, 260, 410, 520, 600, 1180, 1560, 1700, 1680, 1460, 1240, 1020, 860, 710, 580, 490,
];

/**
 * Ep11 Simulator #1 (Dual-Mode 16:9 + 9:16):
 *   - "centrifugal-furnace": 1,700C flame vs 1,350C alloy melt limit + 18-ton centrifugal pull per blade.
 *   - "brayton-bypass": High-bypass 10:1 turbofan airflow split + 60:1 overall pressure ratio compression.
 */
export const TurbofanBraytonCutawaySim: React.FC<{
  mode: "centrifugal-furnace" | "brayton-bypass";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [6, Math.max(48, durationInFrames - 18)], [0, 1], CLAMP);
  const phase2 = vertical ? interpolate(frame, [durationInFrames * 0.46, durationInFrames * 0.54], [0, 1], CLAMP) : 0;
  const shiftY = vertical ? interpolate(frame, [0, durationInFrames], [10, -18], CLAMP) : 0;
  const pullTons = (interpolate(progress, [0, 0.65], [2.0, 18.0], CLAMP)).toFixed(1);
  const oprNow = Math.round(interpolate(progress, [0, 0.36], [12, 60], CLAMP));

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
        <CinemaMediaPlate
          imageSrc={
            mode === "centrifugal-furnace"
              ? "media/ep11/turbofan_intake_cleanroom_plate_blur.jpg"
              : "media/ep11/blade_off_test_cell_plate_blur.jpg"
          }
          videoSrc={mode === "centrifugal-furnace" ? "media/ep11/broll_v03_molten_furnace_4k_v.mp4" : undefined}
          preset="dolly-in"
          darken={0.62}
          lightBeam="none"
          particles={false}
          seed={`ep11-sim1-v-${mode}`}
        />
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            right: SAFE_9X16.right,
            top: 405,
            transform: `translateY(${shiftY.toFixed(1)}px)`,
          }}
        >
          {mode === "centrifugal-furnace" ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div
                style={{
                  backgroundColor: phase2 > 0.5 ? "rgba(42,10,16,0.94)" : "rgba(14,42,77,0.94)",
                  borderLeft: `4px solid ${phase2 > 0.5 ? EDITORIAL.signalCrimson : EDITORIAL.oxidizedBrass}`,
                  padding: "10px 16px",
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: FONTS.mono,
                  fontSize: 13.5,
                  fontWeight: 700,
                }}
              >
                <span style={{ color: phase2 > 0.5 ? EDITORIAL.crimsonText : EDITORIAL.oxidizedBrass }}>
                  {phase2 > 0.5 ? "CENTRIFUGAL LOAD: 18 TONS / BLADE" : "TURBINE INLET: +300°C ABOVE MELT"}
                </span>
                <span style={{ color: EDITORIAL.boneWhite }}>11,119 RPM</span>
              </div>
              <LiveTelemetryWaveform
                title="AXIAL JET CORE TEMPERATURE PROFILE (INLET → EXHAUST)"
                unit="°C"
                samples={BRAYTON_TEMP_PROFILE}
                threshold={1350}
                thresholdLabel="NICKEL SUPERALLOY MELTING POINT"
                accentColor={EDITORIAL.signalCrimson}
                width={790}
                height={255}
              />
              <ScaleComparator
                title="CENTRIFUGAL PULL ON ONE PALM-SIZED BLADE"
                width="100%"
                enterFrame={10}
                items={[
                  { label: "HPT Blade Centrifugal Pull (11,119 RPM)", metric: `${pullTons} tons`, ratio: 1.0, highlight: true },
                  { label: "Loaded City Transit Bus", metric: "17.5 tons", ratio: 0.96 },
                  { label: "Blade Actual Mass", metric: "0.14 kg", ratio: 0.08 },
                ]}
              />
            </div>
          ) : (
            <div style={{ backgroundColor: "rgba(9,13,20,0.94)", border: "1px solid rgba(244,241,234,0.22)", padding: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
                <span style={{ fontFamily: FONTS.mono, fontSize: 13.5, fontWeight: 700, color: EDITORIAL.oxidizedBrass }}>
                  GE9X HIGH-BYPASS ARCHITECTURE
                </span>
                <span style={{ fontFamily: FONTS.condensed, fontSize: 38, fontWeight: 700, color: EDITORIAL.boneWhite }}>
                  {oprNow}:1 OPR
                </span>
              </div>
              <svg width="790" height="310" viewBox="0 0 790 310" style={{ display: "block", width: "100%", height: "auto" }}>
                <rect x={8} y={10} width={774} height={290} fill="rgba(12,18,30,0.92)" stroke="rgba(244,241,234,0.16)" />
                {/* Upper & lower cold bypass ducts (90% of air -> 85% of thrust) */}
                <FlowStream d="M 30 56 L 750 56" color="#38BDF8" width={6} speedPxPerFrame={4.5} />
                <FlowStream d="M 30 254 L 750 254" color="#38BDF8" width={6} speedPxPerFrame={4.5} />
                <text x={395} y={38} textAnchor="middle" fill="#7DD3FC" fontFamily={FONTS.mono} fontSize={12.5} fontWeight={700}>
                  COLD BYPASS DUCT (10:1 RATIO) → ~85% OF TOTAL THRUST
                </text>

                {/* Front 3.4m Carbon Fan */}
                <rect x={88} y={32} width={34} height={246} rx={4} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.boneWhite} strokeWidth={2.2} />
                <text x={105} y={160} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={11} fontWeight={700} transform="rotate(-90 105 160)">
                  3.4M CARBON FAN
                </text>

                {/* Core: 60:1 Compressor -> 1,700C Combustor -> HPT */}
                <rect x={174} y={108} width={170} height={94} fill="rgba(14,42,77,0.88)" stroke="#38BDF8" strokeWidth={1.8} />
                <text x={259} y={148} textAnchor="middle" fill="#7DD3FC" fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>14-STAGE COMP.</text>
                <text x={259} y={178} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={28} fontWeight={700}>{oprNow}:1 · 600°C</text>

                <ThermalGradientTube id="ep11-v-comb" d="M 348 155 L 484 155" coldColor="#F59E0B" hotColor={EDITORIAL.signalCrimson} pipeWidth={20} speedPxPerFrame={5.0} />
                <text x={416} y={128} textAnchor="middle" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>COMBUSTOR</text>
                <text x={416} y={196} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={26} fontWeight={700}>1,700°C</text>

                <rect x={488} y={108} width={175} height={94} fill="rgba(42,12,18,0.92)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
                <text x={575} y={146} textAnchor="middle" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>HPT SINGLE-CRYSTAL</text>
                <text x={575} y={178} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={28} fontWeight={700}>11,119 RPM</text>
              </svg>
              <div style={{ marginTop: 14 }}>
                <ScaleComparator
                  title="THRUST & EFFICIENCY BREAKDOWN"
                  width="100%"
                  enterFrame={14}
                  items={[
                    { label: "Cold Bypass Fan Thrust (10:1)", metric: "85% thrust", ratio: 0.85, highlight: true },
                    { label: "Hot Core Exhaust Thrust", metric: "15% thrust", ratio: 0.15 },
                  ]}
                />
              </div>
            </div>
          )}
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <CinemaMediaPlate
        imageSrc={
          mode === "centrifugal-furnace"
            ? "media/ep11/turbofan_intake_cleanroom_plate_blur.jpg"
            : "media/ep11/empty_turbine_testcell_dark.jpg"
        }
        preset="slow-dolly"
        darken={0.60}
        lightBeam="bone"
        particles={false}
        seed={`ep11-sim1-h-${mode}`}
      />
      <CinemaMinimalHud
        leftText={
          mode === "centrifugal-furnace"
            ? "HIGH-PRESSURE TURBINE // THERMOMECHANICAL EXTREME"
            : "BRAYTON CYCLE // 60:1 OVERALL PRESSURE RATIO"
        }
        rightText={
          mode === "centrifugal-furnace"
            ? "1,700°C FLAME VS 1,350°C MELT POINT"
            : "3.4M CARBON FAN · 10:1 BYPASS RATIO"
        }
        accent={mode === "centrifugal-furnace" ? EDITORIAL.signalCrimson : EDITORIAL.oxidizedBrass}
      />

      {mode === "centrifugal-furnace" ? (
        <div style={{ position: "absolute", left: 76, right: 76, top: 132, display: "flex", gap: 36, alignItems: "flex-start" }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.crimsonText }}>
              THERMAL & CENTRIFUGAL TELEMETRY
            </div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94, marginTop: 4 }}>
              300°C PAST MELTING AT 18 TONS PULL
            </div>
            <div style={{ marginTop: 22 }}>
              <LiveTelemetryWaveform
                title="AXIAL JET CORE GAS TEMPERATURE (COMPRESSOR → COMBUSTOR → TURBINE)"
                unit="°C"
                samples={BRAYTON_TEMP_PROFILE}
                threshold={1350}
                thresholdLabel="CMSX-4 NICKEL SUPERALLOY LIQUIDUS (~1,350°C)"
                accentColor={EDITORIAL.signalCrimson}
                width={1020}
                height={320}
              />
            </div>
          </div>

          <div style={{ width: 620, marginTop: 74, display: "flex", flexDirection: "column", gap: 18 }}>
            <ScaleComparator
              title="ONE PALM-SIZED BLADE AT 11,119 RPM"
              width="100%"
              enterFrame={12}
              items={[
                { label: "Centrifugal Load Per Turbine Blade", metric: `${pullTons} tons`, ratio: 1.0, highlight: true },
                { label: "Loaded City Transit Bus", metric: "17.5 tons", ratio: 0.97 },
                { label: "Clearance Stretch Failure Limit", metric: "< 2.0 mm", ratio: 0.14, highlight: true },
              ]}
            />
            <div style={{ backgroundColor: "rgba(34,12,18,0.92)", borderLeft: `4px solid ${EDITORIAL.signalCrimson}`, padding: "18px 22px" }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2, color: EDITORIAL.crimsonText }}>
                THE BUTTER-KNIFE ANALOGY
              </div>
              <div style={{ fontFamily: FONTS.body, fontSize: 17, color: EDITORIAL.boneWhite, marginTop: 6, lineHeight: 1.45 }}>
                Hanging a loaded city bus from one metal butter knife inside a 1,700°C blast furnace — and demanding less than a millimeter of stretch over 25,000 flight hours.
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ position: "absolute", left: 76, right: 76, top: 130 }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.oxidizedBrass }}>
            BRAYTON THERMODYNAMICS & ULTRA-HIGH BYPASS FLOW
          </div>
          <div style={{ fontFamily: FONTS.condensed, fontSize: 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94, marginTop: 4 }}>
            HOTTER CORES DRIVE BIGGER, QUIETER FANS
          </div>

          <div style={{ marginTop: 18, display: "flex", gap: 28, alignItems: "flex-start" }}>
            <div style={{ flex: 1, backgroundColor: "rgba(9,13,20,0.92)", border: "1px solid rgba(244,241,234,0.22)", padding: "18px 22px" }}>
              <svg width="1100" height="395" viewBox="0 0 1100 395" style={{ display: "block", width: "100%", height: "auto" }}>
                {/* Cold bypass streams upper & lower */}
                <FlowStream d="M 30 62 L 1065 62" color="#38BDF8" width={7} speedPxPerFrame={5.0} />
                <FlowStream d="M 30 336 L 1065 336" color="#38BDF8" width={7} speedPxPerFrame={5.0} />
                <text x={550} y={36} textAnchor="middle" fill="#7DD3FC" fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={1.5}>
                  10× COLD BYPASS AIR MASS → ~85% OF TOTAL THRUST
                </text>

                {/* 3.4m Carbon Fan */}
                <rect x={110} y={40} width={44} height={318} rx={5} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.boneWhite} strokeWidth={2.5} />
                <text x={132} y={200} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} transform="rotate(-90 132 200)">
                  3.4M CARBON FAN (2,510 RPM)
                </text>

                {/* 14-Stage High-Pressure Compressor */}
                <polygon points="210,122 452,148 452,250 210,276" fill="rgba(14,42,77,0.92)" stroke="#38BDF8" strokeWidth={2.2} />
                <text x={331} y={184} textAnchor="middle" fill="#7DD3FC" fontFamily={FONTS.mono} fontSize={12.5} fontWeight={700}>14-STAGE COMPRESSOR</text>
                <text x={331} y={222} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={29} fontWeight={700}>
                  {oprNow}:1 OPR · 600°C
                </text>

                {/* Combustor Flame Chamber */}
                <ThermalGradientTube id="ep11-h-comb" d="M 462 199 L 656 199" coldColor="#F59E0B" hotColor={EDITORIAL.signalCrimson} pipeWidth={26} speedPxPerFrame={5.5} />
                <text x={559} y={142} textAnchor="middle" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>KEROSENE COMBUSTOR</text>
                <text x={559} y={272} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={32} fontWeight={700}>1,700°C PEAK</text>

                {/* Single-Crystal High-Pressure Turbine */}
                <polygon points="668,148 880,126 880,272 668,250" fill="rgba(42,12,18,0.94)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.4} />
                <text x={774} y={184} textAnchor="middle" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12.5} fontWeight={700}>HPT + LPT TURBINE</text>
                <text x={774} y={222} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={27} fontWeight={700}>11,119 RPM CORE</text>

                {/* Central Concentric Shaft returning torque to front 3.4m fan */}
                <line x1={156} y1={199} x2={872} y2={199} stroke={EDITORIAL.oxidizedBrass} strokeWidth={4} strokeDasharray="12 8" strokeDashoffset={frame * 2.4} strokeOpacity={0.75} />

                {/* Hot core exhaust nozzle */}
                <FlowStream d="M 880 199 L 1065 199" color={EDITORIAL.signalCrimson} width={6} speedPxPerFrame={5.5} />
                <text x={972} y={176} textAnchor="middle" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={12.5} fontWeight={700}>CORE JET (15%)</text>
              </svg>
            </div>

            <div style={{ width: 575, display: "flex", flexDirection: "column", gap: 18 }}>
              <ScaleComparator
                title="GE9X PROPULSION BENCHMARKS"
                width="100%"
                enterFrame={14}
                items={[
                  { label: "Overall Pressure Ratio (OPR)", metric: "60 : 1", ratio: 1.0, highlight: true },
                  { label: "Cold-to-Core Bypass Ratio", metric: "10 : 1", ratio: 0.85, highlight: true },
                  { label: "Max Takeoff Thrust (489 kN)", metric: "110,000 lbf", ratio: 0.92 },
                ]}
              />
              <div style={{ backgroundColor: "rgba(14,42,77,0.92)", borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`, padding: "18px 22px" }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2, color: EDITORIAL.oxidizedBrass }}>
                  CARNOT EFFICIENCY LEVER
                </div>
                <div style={{ fontFamily: FONTS.body, fontSize: 16.5, color: EDITORIAL.boneWhite, marginTop: 6, lineHeight: 1.45 }}>
                  Every +50°C climb in turbine inlet temperature cuts fuel burn 1–2% — worth billions across global fleets, making cooling down the fire economically unthinkable.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <StepMechanismStage
        steps={
          mode === "centrifugal-furnace"
            ? [
                { code: "LOAD 01", title: "1,700°C GAS", detail: "+300°C above alloy melting" },
                { code: "LOAD 02", title: "18-TON PULL", detail: "Bus weight on one blade" },
                { code: "LOAD 03", title: "< 2MM LIMIT", detail: "Tip rub destroys engine" },
              ]
            : [
                { code: "FLOW 01", title: "60:1 SQUEEZE", detail: "Air heats to 600°C pre-fire" },
                { code: "FLOW 02", title: "1,700°C BURN", detail: "Peak Brayton efficiency" },
                { code: "FLOW 03", title: "10:1 BYPASS", detail: "3.4m fan makes 85% thrust" },
              ]
        }
        accentColor={EDITORIAL.oxidizedBrass}
      />
    </AbsoluteFill>
  );
};
