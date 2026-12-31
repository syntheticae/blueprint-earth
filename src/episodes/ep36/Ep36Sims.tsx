import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { SvgHaloText, SvgLabelPill } from "../../components/v10";

/**
 * Ep36 Flagship RF & Telecom Physics Simulators (v12.5 Full-Stage Mobile-First):
 *  1. AdaptiveFreqHoppingSim     — Live 79-ch 2.4 GHz waterfall + Wi-Fi walls + AFH blacklist + BLE gaps
 *  2. ClockSyncHopKernelSim      — 48-bit BD_ADDR + 28-bit CLKN deterministic blind hopping + ±10 μs catch window
 *  3. MicrowaveInterferenceSim   — 1,000 W magnetron vs 1 mW earbud + 60 Hz 8.3 ms quiet AC window (13 packets)
 *  4. GfskAndChannelSoundingSim  — ±160 kHz GFSK clean sidebands & Bluetooth 6.0 multi-channel phase-shift ruler
 *
 * Inherited Ep35 Zero-Defect Laws:
 *  - Portrait 9:16 uses `width: "100%", height: "100%"` inside `viewBox="0 0 720 960"` (zero double-shrink!)
 *  - Portrait fontSize >= 24px (`24–28px` bold) & bottom pills lifted <= y=835 clear of karaoke9x16
 *  - True SI units (`GHz`, `MHz`, `kHz`, `μs`, `ms`, `mm`, `mW`, `W`, `nW`, `ppm`)
 */

const HOP_SEQ_ALL = [3, 18, 62, 11, 44, 73, 29, 55, 7, 38, 69, 21, 52, 14, 76, 33];
const HOP_SEQ_AFH = [0, 22, 48, 74, 2, 23, 72, 77, 1, 47, 75, 78, 0, 22, 73, 76];

const isWifiBlockedSlot = (slot: number) =>
  (slot >= 2 && slot <= 21) || (slot >= 25 && slot <= 46) || (slot >= 50 && slot <= 71);

/* ============================================================================
 * 1. AdaptiveFreqHoppingSim — 79-Channel 2.4 GHz Waterfall & AFH / BLE Gaps
 * ========================================================================== */
export const AdaptiveFreqHoppingSim: React.FC<{
  mode?: "blind_collisions" | "afh_dodge" | "ble_gaps";
  vertical?: boolean;
}> = ({ mode = "afh_dodge", vertical = false }) => {
  const frame = useCurrentFrame();
  const stepIdx = Math.floor(frame / 7);
  const seq = mode === "afh_dodge" ? HOP_SEQ_AFH : HOP_SEQ_ALL;
  const activeSlot = seq[stepIdx % seq.length];
  const collided = mode === "blind_collisions" && isWifiBlockedSlot(activeSlot);

  if (vertical) {
    const left = 44;
    const right = 676;
    const w = right - left;
    const slotW = w / 40;
    const baseY = 635;
    const vActive = Math.floor((activeSlot / 79) * 40);
    const wifiZones = [
      { label: "Wi-Fi 1", s: 1, e: 11 },
      { label: "Wi-Fi 6", s: 13, e: 23 },
      { label: "Wi-Fi 11", s: 25, e: 35 },
    ];
    const isVBlocked = (s: number) =>
      (s >= 1 && s <= 11) || (s >= 13 && s <= 23) || (s >= 25 && s <= 35);

    return (
      <svg viewBox="0 0 720 960" style={{ width: "100%", height: "100%" }}>
        <rect x={22} y={32} width={676} height={678} rx={12} fill="rgba(9,20,38,0.92)" stroke="#38BDF8" strokeWidth={2.6} />

        {/* Top Status Header */}
        <SvgHaloText
          x={360}
          y={82}
          text={
            mode === "blind_collisions"
              ? "BLIND HOPPING · 28% COLLISIONS"
              : mode === "ble_gaps"
                ? "BLE 3 QUIET GAP BEACONS"
                : "AFH LIVE BLACKLIST · 1,600 hops/s"
          }
          fontSize={26}
          fill={mode === "blind_collisions" ? "#FCA5A5" : "#F5C84B"}
        />

        {/* Waterfall History Rows (Top half of analyzer) */}
        {Array.from({ length: 7 }, (_, row) => {
          const histSlot = Math.floor((seq[(stepIdx - row + 64) % seq.length] / 79) * 40);
          const hx = left + histSlot * slotW;
          const hy = 128 + row * 40;
          const hit = mode === "blind_collisions" && isVBlocked(histSlot);
          return (
            <g key={`vh_${row}`} opacity={1 - row * 0.11}>
              <line x1={left} y1={hy + 14} x2={right} y2={hy + 14} stroke="rgba(148,163,184,0.16)" strokeWidth={1.5} />
              <rect
                x={hx}
                y={hy}
                width={Math.max(12, slotW * 1.1)}
                height={24}
                rx={4}
                fill={hit ? "#D91E36" : "#F5C84B"}
                stroke="#FFFFFF"
                strokeWidth={row === 0 ? 2.2 : 0}
              />
            </g>
          );
        })}

        {/* Wi-Fi 22 MHz Wall Envelopes */}
        {wifiZones.map((wz, wi) => {
          const x1 = left + wz.s * slotW;
          const x2 = left + wz.e * slotW;
          return (
            <g key={`vw_${wi}`}>
              <path
                d={`M ${x1} ${baseY} L ${x1 + 10} 448 L ${x2 - 10} 448 L ${x2} ${baseY} Z`}
                fill={mode === "afh_dodge" ? "rgba(217,30,54,0.22)" : "rgba(217,30,54,0.44)"}
                stroke="#D91E36"
                strokeWidth={2.8}
                strokeDasharray={mode === "afh_dodge" ? "8 5" : undefined}
              />
              <SvgHaloText x={(x1 + x2) / 2} y={432} text={wz.label} fontSize={24} fill="#FFFFFF" />
            </g>
          );
        })}

        {/* Channel Bars */}
        {Array.from({ length: 40 }, (_, i) => {
          const x = left + i * slotW + 2;
          const blk = isVBlocked(i);
          const cur = i === vActive;
          const isBleGap = mode === "ble_gaps" && (i === 0 || i === 12 || i === 38);
          const bh = isBleGap ? 220 : cur ? 215 : mode === "afh_dodge" && !blk ? 112 : 44;
          const fill = isBleGap
            ? "#34D399"
            : cur
              ? collided
                ? "#D91E36"
                : "#F5C84B"
              : mode === "afh_dodge"
                ? blk
                  ? "rgba(217,30,54,0.5)"
                  : "#38BDF8"
                : "rgba(186,230,253,0.45)";
          return (
            <rect
              key={`vb_${i}`}
              x={x}
              y={baseY - bh}
              width={Math.max(8, slotW - 4)}
              height={bh}
              rx={2}
              fill={fill}
            />
          );
        })}

        {/* Axis */}
        <line x1={left} y1={baseY} x2={right} y2={baseY} stroke="#FFFFFF" strokeWidth={2.5} />
        <SvgHaloText x={115} y={678} text="2,402 MHz" fontSize={24} fill="#CBD5E1" />
        <SvgHaloText x={605} y={678} text="2,480 MHz" fontSize={24} fill="#CBD5E1" />

        {/* Bottom Lifted Pill (y=775 <= 835, clear of karaoke9x16!) */}
        <SvgLabelPill
          tone={mode === "blind_collisions" ? "crimson" : "brass"}
          x={360}
          y={775}
          fontSize={24}
          text={
            mode === "blind_collisions"
              ? "BLIND HOP SMASHES Wi-Fi WALLS"
              : mode === "ble_gaps"
                ? "Ch 37 · 38 · 39 SIT IN QUIET GAPS"
                : "79-BIT AFH MAP · >= 20 CLEAR LANES"
          }
        />
      </svg>
    );
  }

  // Landscape 1200x640
  const left = 84;
  const right = 1116;
  const w = right - left;
  const slotW = w / 79;
  const baseY = 508;
  const wifiBlocks = [
    { label: "Wi-Fi Ch 1", s: 0, e: 21 },
    { label: "Wi-Fi Ch 6", s: 24, e: 46 },
    { label: "Wi-Fi Ch 11", s: 50, e: 71 },
  ];
  const bleSlots = [
    { ch: "Ch 37 (2,402)", slot: 0.5 },
    { ch: "Ch 38 (2,426)", slot: 23.5 },
    { ch: "Ch 39 (2,480)", slot: 77.5 },
  ];

  return (
    <svg viewBox="0 0 1200 640" style={{ width: "100%", height: "100%" }}>
      <rect x={60} y={88} width={1080} height={464} rx={10} fill="rgba(8,18,34,0.92)" stroke="rgba(125,211,252,0.5)" strokeWidth={2.2} />

      {/* Top Twin Pills (Anchored Left & Right with >= 100px guaranteed gap) */}
      <SvgLabelPill
        anchor="start"
        x={76}
        y={46}
        tone={mode === "blind_collisions" ? "crimson" : "cyan"}
        fontSize={16}
        text={
          mode === "blind_collisions"
            ? "BLUETOOTH 1.0 BLIND HOPPING: ~28% PACKET HITS"
            : mode === "ble_gaps"
              ? "BLE 40×2 MHz GRID · 3 ADVERTISING BEACONS"
              : "AFH 79-BIT MAP: 0 = BLOCKED Wi-Fi · 1 = OPEN"
        }
      />
      <SvgLabelPill
        anchor="end"
        x={1124}
        y={46}
        tone={mode === "blind_collisions" ? "navy" : "brass"}
        fontSize={16}
        text={
          mode === "blind_collisions"
            ? "625 μs SLOT · 1,600 hops/s"
            : mode === "ble_gaps"
              ? "ZERO OVERLAP WITH Wi-Fi 1, 6 & 11"
              : "MODULO REMAP · MIN 20 ACTIVE LANES"
        }
      />

      {/* Scrolling Time-Frequency Waterfall History (Top 6 rows inside analyzer) */}
      <SvgHaloText x={144} y={115} text="TIME WATERFALL" fontSize={15} fill="#94A3B8" />
      {Array.from({ length: 6 }, (_, row) => {
        const hs = seq[(stepIdx - row + 64) % seq.length];
        const hx = left + hs * slotW;
        const hy = 128 + row * 28;
        const hit = mode === "blind_collisions" && isWifiBlockedSlot(hs);
        return (
          <g key={`lh_${row}`} opacity={1 - row * 0.12}>
            <line x1={left} y1={hy + 10} x2={right} y2={hy + 10} stroke="rgba(148,163,184,0.14)" strokeWidth={1} />
            <rect
              x={hx - 2}
              y={hy}
              width={Math.max(10, slotW + 3)}
              height={18}
              rx={3}
              fill={hit ? "#D91E36" : "#F5C84B"}
              stroke={row === 0 ? "#FFFFFF" : "none"}
              strokeWidth={1.8}
            />
          </g>
        );
      })}

      {/* 3 Wi-Fi 22 MHz Envelopes (compact 2-line badges guaranteed inside each band width) */}
      {wifiBlocks.map((wb, wi) => {
        const x1 = left + wb.s * slotW;
        const x2 = left + wb.e * slotW;
        const cx = (x1 + x2) / 2;
        const topY = 334;
        return (
          <g key={`lw_${wi}`}>
            <path
              d={`M ${x1.toFixed(1)} ${baseY} L ${(x1 + 14).toFixed(1)} ${topY} L ${(x2 - 14).toFixed(1)} ${topY} L ${x2.toFixed(1)} ${baseY} Z`}
              fill={mode === "afh_dodge" ? "rgba(217,30,54,0.22)" : "rgba(217,30,54,0.38)"}
              stroke="#D91E36"
              strokeWidth={2.4}
              strokeDasharray={mode === "afh_dodge" ? "8 5" : undefined}
            />
            {mode === "afh_dodge" ? (
              <>
                <rect x={cx - 64} y={topY - 50} width={128} height={22} rx={4} fill="#D91E36" />
                <SvgHaloText x={cx} y={topY - 34} text="BLOCKED" fontSize={14} fill="#FFFFFF" />
                <SvgHaloText x={cx} y={topY - 8} text={wb.label} fontSize={16} fill="#FFFFFF" />
              </>
            ) : (
              <SvgHaloText x={cx} y={topY - 12} text={`${wb.label} · 22 MHz`} fontSize={15} fill="#FFFFFF" />
            )}
          </g>
        );
      })}

      {/* 79 Classic 1 MHz Bluetooth Channels */}
      {Array.from({ length: 79 }, (_, idx) => {
        const x = left + idx * slotW + 1.5;
        const blocked = isWifiBlockedSlot(idx);
        const cur = idx === activeSlot;
        const barH = cur ? 196 : mode === "afh_dodge" && !blocked ? 98 : blocked && mode === "afh_dodge" ? 20 : 48;
        const fill = cur
          ? collided
            ? "#D91E36"
            : "#F5C84B"
          : mode === "afh_dodge"
            ? blocked
              ? "rgba(217,30,54,0.52)"
              : "#38BDF8"
            : "rgba(186,230,253,0.4)";
        return (
          <rect
            key={`lc_${idx}`}
            x={x.toFixed(1)}
            y={(baseY - barH).toFixed(1)}
            width={Math.max(5, slotW - 3).toFixed(1)}
            height={barH}
            rx={1.5}
            fill={fill}
            stroke={cur ? "#FFFFFF" : "none"}
            strokeWidth={cur ? 1.8 : 0}
          />
        );
      })}

      {/* BLE 3 Quiet Gap Beacons Overlay */}
      {mode === "ble_gaps" &&
        bleSlots.map((bs, bi) => {
          const gx = left + bs.slot * slotW;
          const lblX = bi === 0 ? gx + 76 : bi === 2 ? gx - 76 : gx;
          return (
            <g key={`lble_${bi}`}>
              <line x1={gx} y1={288} x2={gx} y2={baseY} stroke="#34D399" strokeWidth={4} />
              <circle cx={gx} cy={288} r={7} fill="#34D399" stroke="#FFFFFF" strokeWidth={2} />
              <SvgHaloText x={lblX} y={272} text={bs.ch} fontSize={15} fill="#6EE7B7" />
            </g>
          );
        })}

      {/* Axis & Footer */}
      <line x1={left} y1={baseY} x2={right} y2={baseY} stroke="#E2E8F0" strokeWidth={2.2} />
      <SvgHaloText x={left + 44} y={534} text="2,402 MHz" fontSize={16} fill="#CBD5E1" />
      <SvgHaloText x={left + w * 0.3} y={534} text="2,426 MHz" fontSize={16} fill="#CBD5E1" />
      <SvgHaloText x={left + w * 0.61} y={534} text="2,450 MHz" fontSize={16} fill="#FCA5A5" />
      <SvgHaloText x={right - 44} y={534} text="2,480 MHz" fontSize={16} fill="#CBD5E1" />

      <SvgLabelPill
        tone="navy"
        x={600}
        y={596}
        fontSize={16}
        text={
          mode === "blind_collisions"
            ? "FIXED OR BLIND CHANNELS COLLIDE WITH 66 MHz OF Wi-Fi TRAFFIC"
            : mode === "ble_gaps"
              ? "BLE ADVERTISING CHANNELS 37, 38 & 39 WAKE FOR 1 ms INSIDE QUIET SHOULDERS"
              : `ACTIVE SLOT #${activeSlot + 1} (${2402 + activeSlot} MHz) · 625 μs DWELL · ZERO DROPPED AUDIO`
        }
      />
    </svg>
  );
};

/* ============================================================================
 * 2. ClockSyncHopKernelSim — 48-Bit BD_ADDR + 28-Bit CLKN Blind Hop Engine
 * ========================================================================== */
export const ClockSyncHopKernelSim: React.FC<{
  mode?: "kernel_math" | "crystal_drift";
  vertical?: boolean;
}> = ({ mode = "kernel_math", vertical = false }) => {
  const frame = useCurrentFrame();
  const tick = Math.floor(frame / 10);
  const chan = HOP_SEQ_AFH[tick % HOP_SEQ_AFH.length] + 1;
  const freqMHz = 2401 + chan;
  const clkHex = (0x04a2b80 + tick * 2).toString(16).toUpperCase().padStart(7, "0");
  const driftPx = Math.sin((frame / 45) * Math.PI * 2) * 34;

  if (vertical) {
    return (
      <svg viewBox="0 0 720 960" style={{ width: "100%", height: "100%" }}>
        <rect x={24} y={30} width={672} height={692} rx={12} fill="rgba(9,22,44,0.92)" stroke="#38BDF8" strokeWidth={2.6} />
        <SvgHaloText
          x={360}
          y={82}
          text={mode === "crystal_drift" ? "±20 ppm CRYSTAL DRIFT CATCH" : "IDENTICAL BLIND MATH ENGINE"}
          fontSize={26}
          fill="#F5C84B"
        />

        {mode === "kernel_math" ? (
          <g>
            {/* Phone Box */}
            <rect x={54} y={120} width={280} height={240} rx={10} fill="rgba(20,86,166,0.48)" stroke="#7DD3FC" strokeWidth={2.6} />
            <SvgHaloText x={194} y={162} text="PHONE MASTER" fontSize={24} fill="#FFFFFF" />
            <SvgHaloText x={194} y={214} text="48-BIT ADDRESS" fontSize={22} fill="#BAE6FD" />
            <SvgHaloText x={194} y={260} text={`CLK 0x${clkHex}`} fontSize={22} fill="#F5C84B" />
            <SvgHaloText x={194} y={316} text="PERMUTATION" fontSize={24} fill="#34D399" />

            {/* Earbud Box */}
            <rect x={386} y={120} width={280} height={240} rx={10} fill="rgba(20,86,166,0.48)" stroke="#7DD3FC" strokeWidth={2.6} />
            <SvgHaloText x={526} y={162} text="EARBUD CLIENT" fontSize={24} fill="#FFFFFF" />
            <SvgHaloText x={526} y={214} text="SAME 48-BIT ID" fontSize={22} fill="#BAE6FD" />
            <SvgHaloText x={526} y={260} text={`CLK 0x${clkHex}`} fontSize={22} fill="#F5C84B" />
            <SvgHaloText x={526} y={316} text="SAME LOGIC" fontSize={24} fill="#34D399" />

            {/* Converging Deterministic Arrows */}
            <path d="M 194 364 L 194 452 L 320 452" fill="none" stroke="#F5C84B" strokeWidth={4.5} />
            <path d="M 526 364 L 526 452 L 400 452" fill="none" stroke="#F5C84B" strokeWidth={4.5} />
            <circle cx={360} cy={452} r={22} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={3} />

            {/* Locked Channel Output Box */}
            <rect x={84} y={500} width={552} height={175} rx={12} fill="rgba(16,185,129,0.22)" stroke="#34D399" strokeWidth={3} />
            <SvgHaloText x={360} y={556} text={`LOCKED CHANNEL #${chan}`} fontSize={32} fill="#FFFFFF" />
            <SvgHaloText x={360} y={606} text={`${freqMHz} MHz · 625 μs SLOT`} fontSize={26} fill="#F5C84B" />
            <SvgHaloText x={360} y={652} text="ZERO MAP BROADCAST OVER AIR" fontSize={22} fill="#6EE7B7" />
          </g>
        ) : (
          <g>
            {/* Receive Window Timeline */}
            <rect x={68} y={200} width={584} height={240} rx={10} fill="rgba(15,38,76,0.75)" stroke="#7DD3FC" strokeWidth={2.4} />
            <SvgHaloText x={360} y={168} text="EARBUD ±10 μs RECEIVE GATE" fontSize={26} fill="#BAE6FD" />
            {/* Open ±10 us green catch bracket */}
            <rect x={210} y={248} width={300} height={140} rx={8} fill="rgba(52,211,153,0.24)" stroke="#34D399" strokeWidth={3.5} strokeDasharray="10 6" />
            <SvgHaloText x={225} y={232} text="-10 μs" fontSize={24} fill="#6EE7B7" />
            <SvgHaloText x={495} y={232} text="+10 μs" fontSize={24} fill="#6EE7B7" />
            {/* Drifting Incoming Packet Pulse */}
            <rect x={316 + driftPx} y={272} width={88} height={92} rx={8} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={3} />
            <SvgHaloText x={360 + driftPx} y={326} text="PKT" fontSize={26} fill="#0F172A" />
            {/* Readout */}
            <SvgHaloText x={360} y={512} text="QUARTZ DRIFT: ±20 ppm" fontSize={28} fill="#FFFFFF" />
            <SvgHaloText x={360} y={564} text="20 μs WINDOW CATCHES EVERY BURST" fontSize={24} fill="#6EE7B7" />
            <SvgHaloText x={360} y={624} text="RE-LOCKS CLOCK ON EACH PACKET" fontSize={23} fill="#BAE6FD" />
          </g>
        )}

        <SvgLabelPill
          tone="brass"
          x={360}
          y={782}
          fontSize={24}
          text={mode === "crystal_drift" ? "±10 μs WINDOW BEATS CRYSTAL DRIFT" : "312.5 μs TICK · 1,600 BLIND jumps/s"}
        />
      </svg>
    );
  }

  // Landscape 1200x640
  return (
    <svg viewBox="0 0 1200 640" style={{ width: "100%", height: "100%" }}>
      <rect x={60} y={88} width={1080} height={464} rx={10} fill="rgba(8,18,34,0.92)" stroke="rgba(125,211,252,0.5)" strokeWidth={2.2} />

      <SvgLabelPill
        anchor="start"
        x={76}
        y={46}
        tone="cyan"
        fontSize={16}
        text={mode === "crystal_drift" ? "QUARTZ CRYSTAL DRIFT: ±20 ppm IN WARM EAR" : "SHARED SEED: 48-BIT DEVICE ID + 28-BIT CLOCK"}
      />
      <SvgLabelPill
        anchor="end"
        x={1124}
        y={46}
        tone="brass"
        fontSize={16}
        text={mode === "crystal_drift" ? "RECEIVER GATE: -10 μs TO +10 μs WINDOW" : "ZERO SCHEDULE PACKETS BROADCAST OVER AIR"}
      />

      {mode === "kernel_math" ? (
        <g>
          {/* Left: Phone Master */}
          <rect x={100} y={136} width={360} height={366} rx={10} fill="rgba(20,86,166,0.42)" stroke="#7DD3FC" strokeWidth={2.4} />
          <SvgHaloText x={280} y={174} text="PHONE TRANSMITTER (MASTER)" fontSize={18} fill="#FFFFFF" />
          <rect x={130} y={200} width={300} height={58} rx={6} fill="rgba(9,24,48,0.85)" stroke="#38BDF8" strokeWidth={1.8} />
          <SvgHaloText x={280} y={235} text="DEVICE ID: A4:83:E7:29:1C:04" fontSize={15} fill="#BAE6FD" />
          <rect x={130} y={276} width={300} height={58} rx={6} fill="rgba(9,24,48,0.85)" stroke="#F5C84B" strokeWidth={1.8} />
          <SvgHaloText x={280} y={311} text={`CLKN (312.5 μs): 0x${clkHex}`} fontSize={16} fill="#F5C84B" />
          <rect x={130} y={356} width={300} height={116} rx={8} fill="rgba(16,185,129,0.2)" stroke="#34D399" strokeWidth={2.2} />
          <SvgHaloText x={280} y={396} text="BIT-SCRAMBLING KERNEL" fontSize={16} fill="#6EE7B7" />
          <SvgHaloText x={280} y={442} text={`TX -> Ch #${chan} (${freqMHz} MHz)`} fontSize={21} fill="#FFFFFF" />

          {/* Center: No-Map Lock Bridge */}
          <line x1={460} y1={318} x2={740} y2={318} stroke="#F5C84B" strokeWidth={3.5} strokeDasharray="10 6" />
          <rect x={500} y={266} width={200} height={104} rx={10} fill="#0F264A" stroke="#F5C84B" strokeWidth={2.6} />
          <SvgHaloText x={600} y={308} text="EXACT MATCH" fontSize={18} fill="#F5C84B" />
          <SvgHaloText x={600} y={342} text="625 μs HOP" fontSize={22} fill="#FFFFFF" />
          <SvgLabelPill tone="crimson" x={600} y={444} text="NO MAP SENT OVER NOISE" fontSize={15} />

          {/* Right: Earbud Client */}
          <rect x={740} y={136} width={360} height={366} rx={10} fill="rgba(20,86,166,0.42)" stroke="#7DD3FC" strokeWidth={2.4} />
          <SvgHaloText x={920} y={174} text="EARBUD RECEIVER (CLIENT)" fontSize={18} fill="#FFFFFF" />
          <rect x={770} y={200} width={300} height={58} rx={6} fill="rgba(9,24,48,0.85)" stroke="#38BDF8" strokeWidth={1.8} />
          <SvgHaloText x={920} y={235} text="STORED: A4:83:E7:29:1C:04" fontSize={15} fill="#BAE6FD" />
          <rect x={770} y={276} width={300} height={58} rx={6} fill="rgba(9,24,48,0.85)" stroke="#F5C84B" strokeWidth={1.8} />
          <SvgHaloText x={920} y={311} text={`SYNCED CLK: 0x${clkHex}`} fontSize={16} fill="#F5C84B" />
          <rect x={770} y={356} width={300} height={116} rx={8} fill="rgba(16,185,129,0.2)" stroke="#34D399" strokeWidth={2.2} />
          <SvgHaloText x={920} y={396} text="IDENTICAL LOGIC GATES" fontSize={16} fill="#6EE7B7" />
          <SvgHaloText x={920} y={442} text={`RX -> Ch #${chan} (${freqMHz} MHz)`} fontSize={21} fill="#FFFFFF" />
        </g>
      ) : (
        <g>
          {/* Crystal Drift & ±10 us Uncertainty Corridor */}
          <SvgHaloText x={600} y={142} text="HOW CHEAP 24 MHz QUARTZ CRYSTALS STAY LOCKED AT 1,600 hops/s" fontSize={18} fill="#BAE6FD" />
          <line x1={140} y1={340} x2={1060} y2={340} stroke="#E2E8F0" strokeWidth={2.5} />
          {/* Ideal Center Line */}
          <line x1={600} y1={188} x2={600} y2={480} stroke="#38BDF8" strokeWidth={2} strokeDasharray="8 6" />
          <SvgHaloText x={600} y={176} text="IDEAL 625.0 μs SLOT START" fontSize={15} fill="#7DD3FC" />

          {/* ±10 us Receiver Open Gate */}
          <rect x={390} y={220} width={420} height={220} rx={10} fill="rgba(52,211,153,0.18)" stroke="#34D399" strokeWidth={3} strokeDasharray="10 6" />
          <SvgHaloText x={390} y={208} text="-10 μs EARLY OPEN" fontSize={15} fill="#6EE7B7" />
          <SvgHaloText x={810} y={208} text="+10 μs LATE HOLD" fontSize={15} fill="#6EE7B7" />

          {/* Drifting Incoming Burst */}
          <rect x={530 + driftPx * 2.1} y={272} width={140} height={116} rx={8} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={3} />
          <SvgHaloText x={600 + driftPx * 2.1} y={322} text="TX PACKET" fontSize={18} fill="#0F172A" />
          <SvgHaloText x={600 + driftPx * 2.1} y={352} text="CAPTURED" fontSize={15} fill="#0F172A" />

          <SvgHaloText x={600} y={498} text="EVERY ARRIVING ACCESS CODE RE-ZEROS THE EARBUD'S 28-BIT CLOCK OFFSET" fontSize={16} fill="#FFFFFF" />
        </g>
      )}

      <SvgLabelPill
        tone="navy"
        x={600}
        y={596}
        fontSize={16}
        text="DETERMINISTIC HARDWARE PERMUTATION KEEPS TWO RADIOS SYNCHRONIZED ACROSS 79 BLIND LANES"
      />
    </svg>
  );
};

/* ============================================================================
 * 3. MicrowaveInterferenceSim — 1,000 W Magnetron vs 1 mW + 8.3 ms AC Window
 * ========================================================================== */
export const MicrowaveInterferenceSim: React.FC<{
  mode?: "power_cliff" | "mains_window";
  vertical?: boolean;
}> = ({ mode = "mains_window", vertical = false }) => {
  const frame = useCurrentFrame();
  const phase = (frame % 60) / 60;
  const activePacket = Math.floor((frame % 48) / 4);

  if (vertical) {
    return (
      <svg viewBox="0 0 720 960" style={{ width: "100%", height: "100%" }}>
        <rect x={24} y={30} width={672} height={692} rx={12} fill="rgba(9,20,38,0.92)" stroke="#38BDF8" strokeWidth={2.6} />
        <SvgHaloText
          x={360}
          y={82}
          text={mode === "power_cliff" ? "1,000,000× POWER MISMATCH" : "60 Hz AC SILENT WINDOW"}
          fontSize={26}
          fill="#F5C84B"
        />

        {mode === "power_cliff" ? (
          <g>
            {/* Bar 1: Microwave 1,000 W */}
            <rect x={76} y={144} width={568} height={116} rx={10} fill="rgba(217,30,54,0.34)" stroke="#D91E36" strokeWidth={3} />
            <SvgHaloText x={360} y={190} text="MICROWAVE MAGNETRON" fontSize={25} fill="#FFFFFF" />
            <SvgHaloText x={360} y={236} text="1,000 W CAVITY · 2,450 MHz" fontSize={24} fill="#FCA5A5" />

            {/* Bar 2: Wi-Fi Router 100 mW */}
            <rect x={76} y={300} width={360} height={106} rx={10} fill="rgba(245,200,75,0.24)" stroke="#F5C84B" strokeWidth={2.8} />
            <SvgHaloText x={256} y={344} text="Wi-Fi ROUTER" fontSize={24} fill="#FFFFFF" />
            <SvgHaloText x={256} y={386} text="100 mW (100× BT)" fontSize={23} fill="#F5C84B" />

            {/* Bar 3: Bluetooth Earbud 1 mW */}
            <rect x={76} y={446} width={196} height={106} rx={10} fill="rgba(56,189,248,0.28)" stroke="#38BDF8" strokeWidth={2.8} />
            <SvgHaloText x={392} y={490} text="BLUETOOTH: 1 mW" fontSize={25} fill="#7DD3FC" />
            <SvgHaloText x={392} y={532} text="0.1 nW AT YOUR EAR" fontSize={23} fill="#FFFFFF" />

            <SvgHaloText x={360} y={634} text="5 mW/cm² LEGAL GASKET LEAK" fontSize={24} fill="#FCA5A5" />
            <SvgHaloText x={360} y={678} text="INSTANTLY KILLS FIXED RADIOS" fontSize={23} fill="#BAE6FD" />
          </g>
        ) : (
          <g>
            {/* Half-wave 60 Hz Magnetron Burst (Left half) vs Silent 8.3 ms Gap (Right half) */}
            <line x1={60} y1={356} x2={660} y2={356} stroke="#94A3B8" strokeWidth={2.2} />
            {/* ON Half-Cycle: 0 -> 8.3 ms */}
            <path d="M 64 356 Q 198 110 332 356 Z" fill="rgba(217,30,54,0.45)" stroke="#D91E36" strokeWidth={4} />
            <SvgHaloText x={198} y={292} text="OVEN ON" fontSize={26} fill="#FFFFFF" />
            <SvgHaloText x={198} y={332} text="8.3 ms BLAST" fontSize={23} fill="#FCA5A5" />

            {/* OFF Half-Cycle: 8.3 -> 16.7 ms */}
            <rect x={346} y={180} width={308} height={176} rx={10} fill="rgba(52,211,153,0.18)" stroke="#34D399" strokeWidth={3} strokeDasharray="10 6" />
            <SvgHaloText x={500} y={222} text="MAGNETRON OFF" fontSize={25} fill="#6EE7B7" />
            <SvgHaloText x={500} y={260} text="8.3 ms SILENCE" fontSize={24} fill="#FFFFFF" />

            {/* 13 Clean 625 us Bluetooth Packets Slipping Through */}
            {Array.from({ length: 13 }, (_, pi) => {
              const px = 360 + pi * 21.5;
              const lit = pi <= activePacket;
              return (
                <rect
                  key={`vp_${pi}`}
                  x={px}
                  y={284}
                  width={15}
                  height={56}
                  rx={3}
                  fill={lit ? "#F5C84B" : "rgba(245,200,75,0.28)"}
                  stroke={lit ? "#FFFFFF" : "none"}
                  strokeWidth={1.4}
                />
              );
            })}

            <SvgHaloText x={360} y={448} text="13 × 625 μs = 8.125 ms" fontSize={28} fill="#F5C84B" />
            <SvgHaloText x={360} y={504} text="CLEAN PACKETS SLIP THROUGH" fontSize={24} fill="#FFFFFF" />
            <SvgHaloText x={360} y={558} text="HALF-WAVE RECTIFIER SHUTS" fontSize={23} fill="#BAE6FD" />
            <SvgHaloText x={360} y={596} text="TUBE OFF EVERY OTHER CYCLE" fontSize={23} fill="#BAE6FD" />
          </g>
        )}

        <SvgLabelPill
          tone={mode === "power_cliff" ? "crimson" : "cyan"}
          x={360}
          y={782}
          fontSize={24}
          text={mode === "power_cliff" ? "1,000 W vs 1 mW IN SAME 2.4 GHz AIR" : "60 Hz MAINS OPENS 8.3 ms SILENT GAPS"}
        />
      </svg>
    );
  }

  // Landscape 1200x640
  const scanX = 112 + phase * 976;
  return (
    <svg viewBox="0 0 1200 640" style={{ width: "100%", height: "100%" }}>
      <rect x={60} y={88} width={1080} height={464} rx={10} fill="rgba(8,18,34,0.92)" stroke="rgba(125,211,252,0.5)" strokeWidth={2.2} />

      <SvgLabelPill
        anchor="start"
        x={76}
        y={46}
        tone="crimson"
        fontSize={16}
        text={mode === "power_cliff" ? "MICROWAVE CAVITY: 1,000 W @ 2,450 MHz" : "HALF-WAVE 60 Hz SUPPLY · 16.67 ms FULL CYCLE"}
      />
      <SvgLabelPill
        anchor="end"
        x={1124}
        y={46}
        tone="brass"
        fontSize={16}
        text={mode === "power_cliff" ? "BLUETOOTH CLASS 2: 1 mW (1,000,000× WEAKER)" : "8.3 ms SILENT WINDOW FITS 13 × 625 μs PACKETS"}
      />

      {mode === "power_cliff" ? (
        <g>
          {/* Logarithmic Power Scale Bars */}
          {[
            { label: "MICROWAVE MAGNETRON CAVITY", val: "1,000 W (+60 dBm)", w: 860, y: 146, col: "#D91E36" },
            { label: "HOME Wi-Fi ROUTER (22 MHz)", val: "100 mW (+20 dBm)", w: 540, y: 244, col: "#F5C84B" },
            { label: "LEGAL OVEN DOOR LEAKAGE", val: "5 mW/cm² (+7 dBm)", w: 360, y: 342, col: "#FB923C" },
            { label: "BLUETOOTH EARBUD TX / RX", val: "1 mW TX -> 0.1 nW AT EAR", w: 185, y: 440, col: "#38BDF8" },
          ].map((row, ri) => (
            <g key={`pbar_${ri}`}>
              <SvgHaloText x={112} y={row.y - 10} text={row.label} fontSize={15} fill="#E2E8F0" textAnchor="start" />
              <rect x={112} y={row.y} width={row.w} height={46} rx={6} fill={row.col} opacity={0.88} stroke="#FFFFFF" strokeWidth={1.6} />
              <SvgHaloText
                x={row.w > 460 ? 112 + row.w - 18 : 112 + row.w + 18}
                y={row.y + 30}
                text={row.val}
                fontSize={16}
                fill={row.w > 460 ? "#FFFFFF" : "#F5C84B"}
                textAnchor={row.w > 460 ? "end" : "start"}
              />
            </g>
          ))}
        </g>
      ) : (
        <g>
          {/* 2 Full 60 Hz AC Mains Cycles (33.3 ms timeline) */}
          <line x1={112} y1={418} x2={1088} y2={418} stroke="#E2E8F0" strokeWidth={2.5} />
          {[0, 1].map((cyc) => {
            const cx = 112 + cyc * 488;
            return (
              <g key={`cyc_${cyc}`}>
                {/* Magnetron ON Half-Cycle (8.3 ms) */}
                <path
                  d={`M ${cx} 418 Q ${cx + 122} 130 ${cx + 244} 418 Z`}
                  fill="rgba(217,30,54,0.42)"
                  stroke="#D91E36"
                  strokeWidth={3.5}
                />
                <SvgHaloText x={cx + 122} y={320} text="MAGNETRON ON" fontSize={17} fill="#FFFFFF" />
                <SvgHaloText x={cx + 122} y={350} text="8.3 ms NOISE BLAST" fontSize={14} fill="#FCA5A5" />

                {/* Magnetron OFF Half-Cycle (8.3 ms Quiet Window) */}
                <rect
                  x={cx + 252}
                  y={216}
                  width={228}
                  height={202}
                  rx={8}
                  fill="rgba(52,211,153,0.16)"
                  stroke="#34D399"
                  strokeWidth={2.6}
                  strokeDasharray="8 5"
                />
                <SvgHaloText x={cx + 366} y={248} text="TUBE OFF · 8.3 ms GAP" fontSize={16} fill="#6EE7B7" />
                {/* 13 Consecutive 625 us Bluetooth Packets */}
                {Array.from({ length: 13 }, (_, pi) => {
                  const px = cx + 264 + pi * 16;
                  const lit = pi <= activePacket;
                  return (
                    <rect
                      key={`lp_${cyc}_${pi}`}
                      x={px}
                      y={316}
                      width={11}
                      height={84}
                      rx={2}
                      fill={lit ? "#F5C84B" : "rgba(245,200,75,0.28)"}
                      stroke={lit ? "#FFFFFF" : "none"}
                      strokeWidth={1.2}
                    />
                  );
                })}
                <SvgHaloText x={cx + 366} y={292} text="13 × 625 μs PACKETS" fontSize={14} fill="#F5C84B" />
              </g>
            );
          })}
          {/* Live Oscilloscope Sweep Line */}
          <line x1={scanX} y1={134} x2={scanX} y2={440} stroke="rgba(255,255,255,0.55)" strokeWidth={2} strokeDasharray="4 4" />
          <SvgHaloText x={156} y={456} text="0 ms" fontSize={15} fill="#CBD5E1" />
          <SvgHaloText x={356} y={456} text="8.3 ms" fontSize={15} fill="#6EE7B7" />
          <SvgHaloText x={600} y={456} text="16.7 ms" fontSize={15} fill="#CBD5E1" />
          <SvgHaloText x={844} y={456} text="25.0 ms" fontSize={15} fill="#6EE7B7" />
          <SvgHaloText x={1052} y={456} text="33.3 ms" fontSize={15} fill="#CBD5E1" />
          <SvgHaloText x={600} y={508} text="COMBINED WITH AFH BLACKLISTING, AUDIO NEVER STUTTERS BESIDE A RUNNING OVEN" fontSize={15} fill="#BAE6FD" />
        </g>
      )}

      <SvgLabelPill
        tone="navy"
        x={600}
        y={596}
        fontSize={16}
        text={
          mode === "power_cliff"
            ? "SHOUTING LOUDER FAILS — BLUETOOTH DODGES IN BOTH FREQUENCY AND TIME"
            : "13 × 625 μs = 8.125 ms — FITS CLEANLY INSIDE EVERY 8.33 ms HALF-WAVE AC SILENCE"
        }
      />
    </svg>
  );
};

/* ============================================================================
 * 4. GfskAndChannelSoundingSim — ±160 kHz GFSK & Bluetooth 6.0 Phase Ruler
 * ========================================================================== */
export const GfskAndChannelSoundingSim: React.FC<{
  mode?: "gfsk_shift" | "phase_ruler";
  vertical?: boolean;
}> = ({ mode = "gfsk_shift", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const phaseShift = (frame / Math.max(1, durationInFrames)) * Math.PI * 8;

  // Build smooth GFSK carrier path (bit pattern 1, 0, 1, 1, 0)
  const buildGfskPath = (x0: number, width: number, midY: number, amp: number) => {
    const bits = [1, 0, 1, 0, 1];
    const pts: string[] = [];
    let phi = phaseShift;
    const steps = 160;
    for (let i = 0; i <= steps; i++) {
      const frac = i / steps;
      const bitIdx = Math.min(bits.length - 1, Math.floor(frac * bits.length));
      const freq = bits[bitIdx] === 1 ? 0.54 : 0.24;
      phi += freq;
      const x = x0 + frac * width;
      const y = midY + Math.sin(phi) * amp;
      pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  if (vertical) {
    return (
      <svg viewBox="0 0 720 960" style={{ width: "100%", height: "100%" }}>
        <rect x={24} y={30} width={672} height={692} rx={12} fill="rgba(9,20,38,0.92)" stroke="#38BDF8" strokeWidth={2.6} />
        <SvgHaloText
          x={360}
          y={82}
          text={mode === "phase_ruler" ? "BLUETOOTH 6.0 PHASE RULER" : "GFSK ±160 kHz MODULATION"}
          fontSize={26}
          fill="#F5C84B"
        />

        {mode === "gfsk_shift" ? (
          <g>
            {/* Bit Labels */}
            {["1 (+160)", "0 (-160)", "1 (+160)", "0 (-160)", "1 (+160)"].map((bl, bi) => (
              <SvgHaloText
                key={`vgb_${bi}`}
                x={116 + bi * 122}
                y={192}
                text={bl}
                fontSize={22}
                fill={bi % 2 === 0 ? "#F5C84B" : "#7DD3FC"}
              />
            ))}
            <path d={buildGfskPath(64, 592, 340, 88)} fill="none" stroke="#F5C84B" strokeWidth={5} strokeLinecap="round" />
            <rect x={80} y={492} width={560} height={154} rx={10} fill="rgba(20,86,166,0.36)" stroke="#7DD3FC" strokeWidth={2.4} />
            <SvgHaloText x={360} y={546} text="GAUSSIAN FILTER SMOOTHS EDGES" fontSize={24} fill="#FFFFFF" />
            <SvgHaloText x={360} y={596} text="FITS CLEANLY INSIDE 1 MHz LANE" fontSize={24} fill="#6EE7B7" />
          </g>
        ) : (
          <g>
            <SvgHaloText x={360} y={180} text="MULTI-CHANNEL PHASE SHIFT" fontSize={24} fill="#BAE6FD" />
            {[
              { f: "2,404 MHz", y: 274, col: "#38BDF8", k: 0.032 },
              { f: "2,440 MHz", y: 400, col: "#F5C84B", k: 0.044 },
              { f: "2,478 MHz", y: 526, col: "#34D399", k: 0.056 },
            ].map((wrow, wi) => {
              const pts = Array.from({ length: 80 }, (_, i) => {
                const x = 68 + i * 7.4;
                const y = wrow.y + Math.sin(i * wrow.k * 10 - phaseShift) * 34;
                return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
              }).join(" ");
              return (
                <g key={`vpr_${wi}`}>
                  <SvgHaloText x={140} y={wrow.y - 44} text={wrow.f} fontSize={22} fill={wrow.col} />
                  <path d={pts} fill="none" stroke={wrow.col} strokeWidth={4.5} />
                </g>
              );
            })}
            <SvgHaloText x={360} y={644} text="DISTANCE LOCK: ±10 cm ACCURACY" fontSize={26} fill="#FFFFFF" />
          </g>
        )}

        <SvgLabelPill
          tone="cyan"
          x={360}
          y={782}
          fontSize={24}
          text={mode === "phase_ruler" ? "79 LANES BECOME A RADAR RULER" : "ZERO SPLATTER INTO NEIGHBOR LANES"}
        />
      </svg>
    );
  }

  // Landscape 1200x640
  return (
    <svg viewBox="0 0 1200 640" style={{ width: "100%", height: "100%" }}>
      <rect x={60} y={88} width={1080} height={464} rx={10} fill="rgba(8,18,34,0.92)" stroke="rgba(125,211,252,0.5)" strokeWidth={2.2} />

      <SvgLabelPill
        anchor="start"
        x={76}
        y={46}
        tone="cyan"
        fontSize={16}
        text={mode === "phase_ruler" ? "BLUETOOTH 6.0 CHANNEL SOUNDING" : "GFSK: +160 kHz = BIT 1 · -160 kHz = BIT 0"}
      />
      <SvgLabelPill
        anchor="end"
        x={1124}
        y={46}
        tone="brass"
        fontSize={16}
        text={mode === "phase_ruler" ? "CENTIMETER-LEVEL PHASE RANGING" : "CLEANLY PACKED INSIDE 1 MHz CHANNEL"}
      />

      {mode === "gfsk_shift" ? (
        <g>
          {/* Left Panel: Clean GFSK Time Waveform */}
          <rect x={92} y={124} width={620} height={390} rx={8} fill="rgba(15,38,76,0.52)" stroke="#38BDF8" strokeWidth={2} />
          <SvgHaloText x={402} y={156} text="GAUSSIAN FREQUENCY-SHIFT KEYING (1 Mbps)" fontSize={16} fill="#BAE6FD" />
          {[
            { b: "BIT 1 (+160 kHz)", c: "#F5C84B" },
            { b: "BIT 0 (-160 kHz)", c: "#7DD3FC" },
            { b: "BIT 1 (+160 kHz)", c: "#F5C84B" },
            { b: "BIT 0 (-160 kHz)", c: "#7DD3FC" },
            { b: "BIT 1 (+160 kHz)", c: "#F5C84B" },
          ].map((bi, idx) => (
            <g key={`gb_${idx}`}>
              <line x1={122 + idx * 112} y1={178} x2={122 + idx * 112} y2={480} stroke="rgba(148,163,184,0.22)" strokeDasharray="4 4" />
              <SvgHaloText x={178 + idx * 112} y={204} text={bi.b.split(" ")[0] + " " + bi.b.split(" ")[1]} fontSize={14} fill={bi.c} />
            </g>
          ))}
          <path d={buildGfskPath(122, 560, 344, 92)} fill="none" stroke="#F5C84B" strokeWidth={4.2} strokeLinecap="round" />

          {/* Right Panel: Spectral Containment Mask inside 1 MHz */}
          <rect x={744} y={124} width={364} height={390} rx={8} fill="rgba(15,38,76,0.52)" stroke="#34D399" strokeWidth={2} />
          <SvgHaloText x={926} y={156} text="1 MHz CHANNEL MASK" fontSize={16} fill="#6EE7B7" />
          {/* Neighbor guard bands */}
          <rect x={764} y={196} width={68} height={260} fill="rgba(217,30,54,0.18)" />
          <rect x={1020} y={196} width={68} height={260} fill="rgba(217,30,54,0.18)" />
          {/* Smooth Gaussian Bell inside 1 MHz */}
          <path d="M 818 456 Q 870 450 890 242 Q 926 196 962 242 Q 982 450 1034 456 Z" fill="rgba(52,211,153,0.34)" stroke="#34D399" strokeWidth={3.5} />
          <line x1={764} y1={456} x2={1088} y2={456} stroke="#FFFFFF" strokeWidth={2} />
          <SvgHaloText x={926} y={490} text="ZERO ADJACENT SPLATTER" fontSize={15} fill="#FFFFFF" />
        </g>
      ) : (
        <g>
          {/* Bluetooth 6.0 Phase-Based Ranging across 3 tones */}
          <SvgHaloText x={600} y={136} text="PHASE SHIFT Δφ ACROSS 72+ FREQUENCIES SOLVES EXACT DISTANCE" fontSize={17} fill="#BAE6FD" />
          {[
            { f: "2,404 MHz (λ = 12.47 cm)", y: 224, col: "#38BDF8", k: 0.04 },
            { f: "2,440 MHz (λ = 12.29 cm)", y: 334, col: "#F5C84B", k: 0.052 },
            { f: "2,478 MHz (λ = 12.10 cm)", y: 444, col: "#34D399", k: 0.064 },
          ].map((wr, wi) => {
            const pts = Array.from({ length: 120 }, (_, i) => {
              const x = 190 + i * 6.8;
              const y = wr.y + Math.sin(i * wr.k * 6 - phaseShift) * 30;
              return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
            }).join(" ");
            return (
              <g key={`lpr_${wi}`}>
                <SvgHaloText x={110} y={wr.y + 6} text={wr.f.split(" ")[0]} fontSize={16} fill={wr.col} textAnchor="start" />
                <path d={pts} fill="none" stroke={wr.col} strokeWidth={3.8} />
                <circle cx={1006} cy={wr.y + Math.sin(119 * wr.k * 6 - phaseShift) * 30} r={7} fill={wr.col} stroke="#FFFFFF" strokeWidth={2} />
              </g>
            );
          })}
          {/* Phone -> Key Tag Vertical Reference Bars */}
          <line x1={190} y1={174} x2={190} y2={492} stroke="#FFFFFF" strokeWidth={2.5} />
          <line x1={1006} y1={174} x2={1006} y2={492} stroke="#F5C84B" strokeWidth={2.5} strokeDasharray="8 5" />
          <SvgHaloText x={190} y={520} text="PHONE TX" fontSize={15} fill="#FFFFFF" />
          <SvgHaloText x={1006} y={520} text="KEY TAG (d = 2.40 m ± 10 cm)" fontSize={15} fill="#F5C84B" />
        </g>
      )}

      <SvgLabelPill
        tone="navy"
        x={600}
        y={596}
        fontSize={16}
        text={
          mode === "phase_ruler"
            ? "THE SAME 79 HOPPING CHANNELS NOW DOUBLE AS A CENTIMETER-ACCURATE RADAR TAPE MEASURE"
            : "GAUSSIAN PULSE SHAPING KEEPS ALL 1,600 hops/s RAZOR-CLEAN INSIDE 1 MHz LANES"
        }
      />
    </svg>
  );
};
