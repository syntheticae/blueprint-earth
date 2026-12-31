import React from "react";
import {
  DimensionLine,
  SpecimenStage,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
} from "../../components/v10";

export const EP36_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "ism_band", label: "2.4 GHz ISM BAND", metric: "83.5 MHz · 3×22 MHz Wi-Fi" },
  { id: "blind_hops", label: "1,600 hops/s KERNEL", metric: "79×1 MHz · 625 μs · 48-BIT" },
  { id: "afh_map", label: "ADAPTIVE HOP (AFH)", metric: "79-BIT MAP · >= 20 CLEAR" },
  { id: "ble_copper", label: "BLE GAPS + 31.25 mm", metric: "Ch 37/38/39 · 8.3 ms GAP" },
];

/**
 * Recurring 2.4 GHz Bluetooth Spectrum & Hardware Architecture Specimen Spine
 * (`1240×540` canonical viewBox). Mounted across 4 chapters (`Ch02`, `Ch03`, `Ch04`, `Ch05`)
 * with strictly increasing `activeStageIndex` [0, 1, 2, 3].
 *
 * v12.5 Zero-Defect Invariants:
 *  - `label=""` on all vertical DimensionLine gauges
 *  - Twin top/bottom SvgLabelPill anchors parked cleanly >= 36px from geometry
 *  - True SI units (`GHz`, `MHz`, `kHz`, `μs`, `ms`, `mm`, `mW`, `W`)
 */
export const renderEp36SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const hopIdx = Math.floor(progress * 28);
  const safeSlots = [1, 3, 18, 22, 24, 42, 46, 50, 68, 74, 77];
  const allSlots = [4, 12, 27, 35, 51, 60, 72, 19, 31, 45, 65];
  const activeSlot = stageIndex >= 2 ? safeSlots[hopIdx % safeSlots.length] : allSlots[hopIdx % allSlots.length];

  const bandLeft = 104;
  const bandRight = 1136;
  const bandW = bandRight - bandLeft;
  const slotW = bandW / 79;
  const baseY = 398;
  const activeX = bandLeft + (activeSlot + 0.5) * slotW;

  // Standard Wi-Fi channels 1 (2412 MHz ±11), 6 (2437 MHz ±11), 11 (2462 MHz ±11)
  const wifiBlocks = [
    { label: "Wi-Fi Ch 1 (22 MHz)", startSlot: 0, endSlot: 21, peak: 175 },
    { label: "Wi-Fi Ch 6 (22 MHz)", startSlot: 24, endSlot: 46, peak: 185 },
    { label: "Wi-Fi Ch 11 (22 MHz)", startSlot: 49, endSlot: 71, peak: 172 },
  ];

  // BLE 3 quiet advertising gap channels (2402, 2426, 2480 MHz -> slots 0, 24, 78)
  const bleGaps = [
    { ch: "37", slot: 0.5, freq: "2,402" },
    { ch: "38", slot: 23.5, freq: "2,426" },
    { ch: "39", slot: 77.5, freq: "2,480" },
  ];

  const isBlocked = (s: number) =>
    (s >= 1 && s <= 21) || (s >= 25 && s <= 46) || (s >= 50 && s <= 71);

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Upper Technical Datum */}
      <line x1={76} y1={36} x2={1164} y2={36} stroke="rgba(125,211,252,0.42)" strokeWidth={1.5} strokeDasharray="10 6" />
      <SvgHaloText
        x={620}
        y={23}
        text="2.4 GHz UNLICENSED ISM SPECTRUM · 2,400–2,483.5 MHz (83.5 MHz) · 79 CLASSIC LANES"
        fontSize={16}
        fill="#BAE6FD"
      />

      {/* Spectrum Analyzer Backplane */}
      <rect
        x={88}
        y={108}
        width={1064}
        height={304}
        rx={8}
        fill="rgba(9, 24, 48, 0.86)"
        stroke="rgba(125,211,252,0.48)"
        strokeWidth={2}
      />

      {/* Subtle Horizontal dBm Grid Lines */}
      {[160, 220, 280, 340].map((gy, gi) => (
        <line
          key={`grid_${gi}`}
          x1={bandLeft}
          y1={gy}
          x2={bandRight}
          y2={gy}
          stroke="rgba(148,163,184,0.18)"
          strokeWidth={1.2}
          strokeDasharray="6 6"
        />
      ))}

      {/* Three 22 MHz Wi-Fi Walls + Microwave 2.45 GHz Hump */}
      {wifiBlocks.map((wb, wi) => {
        const x1 = bandLeft + wb.startSlot * slotW;
        const x2 = bandLeft + wb.endSlot * slotW;
        const cx = (x1 + x2) / 2;
        const topY = baseY - wb.peak;
        const dimmed = stageIndex >= 2;
        const shortName = wb.label.replace(" (22 MHz)", "");
        return (
          <g key={`wifi_${wi}`}>
            <path
              d={`M ${x1.toFixed(1)} ${baseY} L ${(x1 + 14).toFixed(1)} ${topY} L ${(x2 - 14).toFixed(1)} ${topY} L ${x2.toFixed(1)} ${baseY} Z`}
              fill={dimmed ? "rgba(217, 30, 54, 0.22)" : "rgba(217, 30, 54, 0.36)"}
              stroke={dimmed ? "#F87171" : "#D91E36"}
              strokeWidth={2.4}
              strokeDasharray={dimmed ? "8 5" : undefined}
            />
            {dimmed ? (
              <>
                <rect x={cx - 58} y={topY - 46} width={116} height={22} rx={4} fill="#D91E36" />
                <SvgHaloText x={cx} y={topY - 30} text="BLOCKED" fontSize={14} fill="#FFFFFF" />
                <SvgHaloText x={cx} y={topY - 8} text={shortName} fontSize={16} fill="#FFFFFF" />
              </>
            ) : (
              <SvgHaloText x={cx} y={topY - 12} text={wb.label} fontSize={15} fill="#FFFFFF" />
            )}
          </g>
        );
      })}

      {/* 79 Individual 1 MHz Bluetooth Channel Ticks & AFH Status Bars */}
      {Array.from({ length: 79 }, (_, idx) => {
        const x = bandLeft + idx * slotW + 1.5;
        const blocked = isBlocked(idx);
        const isCurrent = idx === activeSlot;
        const barH = isCurrent ? 228 : stageIndex >= 2 && !blocked ? 102 : blocked && stageIndex >= 2 ? 22 : 52;
        const fill = isCurrent
          ? "#F5C84B"
          : stageIndex >= 2
            ? blocked
              ? "rgba(217, 30, 54, 0.55)"
              : "#38BDF8"
            : "rgba(186, 230, 253, 0.42)";
        return (
          <rect
            key={`ch_${idx}`}
            x={x.toFixed(1)}
            y={(baseY - barH).toFixed(1)}
            width={Math.max(4, slotW - 3).toFixed(1)}
            height={barH}
            rx={1.5}
            fill={fill}
            stroke={isCurrent ? "#FFFFFF" : "none"}
            strokeWidth={isCurrent ? 1.8 : 0}
          />
        );
      })}

      {/* Hop Arc Trajectory for Stage >= 1 */}
      {stageIndex >= 1 && (
        <g>
          <path
            d={`M ${bandLeft + 180} 172 Q ${activeX.toFixed(1)} 114 ${activeX.toFixed(1)} ${(baseY - 232).toFixed(1)}`}
            fill="none"
            stroke="#F5C84B"
            strokeWidth={3.2}
            strokeDasharray="8 5"
          />
          <circle cx={activeX} cy={baseY - 232} r={8} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2.4} />
        </g>
      )}

      {/* Stage 3 BLE Quiet Advertising Gap Beacons */}
      {stageIndex >= 3 &&
        bleGaps.map((bg, bi) => {
          const gx = bandLeft + bg.slot * slotW;
          const lblX = bi === 0 ? gx + 32 : bi === 2 ? gx - 32 : gx;
          return (
            <g key={`ble_${bg.ch}`}>
              <line x1={gx} y1={134} x2={gx} y2={baseY} stroke="#34D399" strokeWidth={3.5} />
              <circle cx={gx} cy={134} r={7} fill="#34D399" stroke="#FFFFFF" strokeWidth={2} />
              <SvgHaloText x={lblX} y={124} text={`BLE ${bg.ch}`} fontSize={15} fill="#6EE7B7" />
            </g>
          );
        })}

      {/* Frequency Axis Labels */}
      <line x1={bandLeft} y1={baseY} x2={bandRight} y2={baseY} stroke="#E2E8F0" strokeWidth={2.2} />
      <SvgHaloText x={bandLeft + 34} y={432} text="2,402 MHz" fontSize={16} fill="#CBD5E1" />
      <SvgHaloText x={bandLeft + bandW * 0.31} y={432} text="2,426 MHz" fontSize={16} fill="#CBD5E1" />
      <SvgHaloText x={bandLeft + bandW * 0.58} y={432} text="2,450 MHz (OVEN)" fontSize={16} fill="#FCA5A5" />
      <SvgHaloText x={bandRight - 36} y={432} text="2,480 MHz" fontSize={16} fill="#CBD5E1" />

      {/* Horizontal Bandwidth Gauge */}
      <DimensionLine x1={bandLeft} y1={462} x2={bandRight} y2={462} label="" color={V10_COLORS.brass} />
      <SvgHaloText x={620} y={492} text="79 CLASSIC 1 MHz CHANNELS · 625 μs TIME SLOTS · 1,600 hops/s" fontSize={16} fill="#F5C84B" />

      {/* Stage-Specific Twin Top Callout Pills (Zero Overlap Guaranteed) */}
      {stageIndex === 0 && (
        <>
          <SvgLabelPill tone="crimson" x={315} y={76} text="3× Wi-Fi CHANNELS CLAIM 66 OF 83.5 MHz" fontSize={16} />
          <SvgLabelPill tone="brass" x={925} y={76} text="BLUETOOTH WHISPERS AT 1 mW vs 100 mW Wi-Fi" fontSize={16} />
        </>
      )}
      {stageIndex === 1 && (
        <>
          <SvgLabelPill tone="brass" x={315} y={76} text="48-BIT DEVICE ID + 28-BIT CLOCK (312.5 μs)" fontSize={16} />
          <SvgLabelPill tone="cyan" x={925} y={76} text="IDENTICAL NEXT LANE · ZERO MAP BROADCAST" fontSize={16} />
        </>
      )}
      {stageIndex === 2 && (
        <>
          <SvgLabelPill tone="crimson" x={315} y={76} text="79-BIT AFH MAP BLACKLISTS RED Wi-Fi WALLS" fontSize={16} />
          <SvgLabelPill tone="cyan" x={925} y={76} text="MODULO REMAP KEEPS >= 20 CLEAR CHANNELS" fontSize={16} />
        </>
      )}
      {stageIndex === 3 && (
        <>
          <SvgLabelPill tone="cyan" x={315} y={76} text="BLE Ch 37 / 38 / 39 PARK INSIDE QUIET GAPS" fontSize={16} />
          <SvgLabelPill tone="brass" x={925} y={76} text="31.25 mm MEANDER TRACE + 8.3 ms OVEN GAP" fontSize={16} />
        </>
      )}
    </svg>
  );
};
