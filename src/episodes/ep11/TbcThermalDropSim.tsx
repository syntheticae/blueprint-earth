import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { CinemaMediaPlate, CinemaMinimalHud } from "../../components/CinemaCameraRig";
import {
  ScaleComparator,
  StepMechanismStage,
} from "../../components/v6";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * Ep11 Simulator #4 (Dual-Mode 16:9 + 9:16):
 *   - "ysz-columnar-tbc": Layered thermal gradient from 1,700C flame -> 0.5mm air film ->
 *     200-micron EB-PVD columnar YSZ ceramic pillars -> bond coat -> 1,050C CMSX-4 alloy core!
 */
export const TbcThermalDropSim: React.FC<{
  vertical?: boolean;
}> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [6, Math.max(48, durationInFrames - 18)], [0, 1], CLAMP);
  const expandOsc = Math.sin(frame * 0.14) * 2.4;
  const shiftY = vertical ? interpolate(frame, [0, durationInFrames], [10, -16], CLAMP) : 0;

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
        <CinemaMediaPlate
          imageSrc="media/ep11/eb_pvd_ceramic_chamber_plate.jpg"
          preset="dolly-in"
          darken={0.62}
          lightBeam="none"
          particles={false}
          seed="ep11-sim4-v"
        />
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            right: SAFE_9X16.right,
            top: 410,
            transform: `translateY(${shiftY.toFixed(1)}px)`,
          }}
        >
          <div style={{ backgroundColor: "rgba(9,13,20,0.94)", border: "1px solid rgba(244,241,234,0.22)", padding: 16 }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 13.5, fontWeight: 700, color: EDITORIAL.oxidizedBrass, letterSpacing: 1.8, marginBottom: 10 }}>
              200-MICRON COLUMNAR YSZ THERMAL BARRIER
            </div>
            <svg width="790" height="310" viewBox="0 0 790 310" style={{ display: "block", width: "100%", height: "auto" }}>
              {/* Horizontal cross-section thermal cascade: Flame -> Air Film -> YSZ Pillars -> CMSX-4 */}
              <rect x={14} y={24} width={160} height={240} fill="rgba(200,30,30,0.28)" stroke={EDITORIAL.signalCrimson} strokeWidth={2} />
              <text x={94} y={66} textAnchor="middle" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>FLAME GAS</text>
              <text x={94} y={118} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={40} fontWeight={700}>1,700°C</text>

              <rect x={182} y={24} width={142} height={240} fill="rgba(56,189,248,0.20)" stroke="#38BDF8" strokeWidth={2} />
              <text x={253} y={66} textAnchor="middle" fill="#7DD3FC" fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>AIR FILM</text>
              <text x={253} y={118} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={36} fontWeight={700}>-400°C</text>
              <text x={253} y={154} textAnchor="middle" fill="#7DD3FC" fontFamily={FONTS.mono} fontSize={11}>0.5MM LAYER</text>

              {/* Flexing columnar YSZ ceramic pillars */}
              <rect x={332} y={24} width={220} height={240} fill="rgba(242,237,228,0.12)" stroke={EDITORIAL.paperWarm} strokeWidth={2} />
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <rect
                  key={i}
                  x={348 + i * 33}
                  y={96 + (i % 2 === 0 ? expandOsc : -expandOsc)}
                  width={22}
                  height={150}
                  rx={3}
                  fill="rgba(242,237,228,0.78)"
                  stroke={EDITORIAL.oxidizedBrass}
                  strokeWidth={1.2}
                />
              ))}
              <text x={442} y={56} textAnchor="middle" fill={EDITORIAL.paperWarm} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>YSZ PILLARS (200 MICRONS)</text>
              <text x={442} y={82} textAnchor="middle" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>-200°C DROP • FLEXIBLE GAPS</text>

              <rect x={560} y={24} width={216} height={240} fill="rgba(14,42,77,0.92)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
              <text x={668} y={66} textAnchor="middle" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>CMSX-4 METAL</text>
              <text x={668} y={118} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={40} fontWeight={700}>1,100°C</text>
              <text x={668} y={156} textAnchor="middle" fill="rgba(244,241,234,0.82)" fontFamily={FONTS.mono} fontSize={11}>SAFE SOLID CORE</text>
              <text x={668} y={182} textAnchor="middle" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={11}>250°C BELOW MELT</text>
            </svg>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Animated temperature curve points descending across the 4 thermal shields
  const curveProg = interpolate(progress, [0, 0.85], [0, 1], CLAMP);

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <CinemaMediaPlate
        imageSrc="media/ep11/eb_pvd_ceramic_chamber_plate.jpg"
        preset="slow-dolly"
        darken={0.62}
        lightBeam="bone"
        particles={false}
        seed="ep11-sim4-h"
      />
      <CinemaMinimalHud
        leftText="ELECTRON-BEAM VAPOR DEPOSITION // COLUMNAR YSZ CERAMIC"
        rightText="200 MICRONS THICK → -200°C THERMAL DROP"
        accent={EDITORIAL.oxidizedBrass}
      />

      <div style={{ position: "absolute", left: 76, right: 76, top: 132, display: "flex", gap: 36, alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.oxidizedBrass }}>
            STRAIN-TOLERANT THERMAL BARRIER SIMULATOR
          </div>
          <div style={{ fontFamily: FONTS.condensed, fontSize: 54, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94, marginTop: 4 }}>
            COLUMNAR CERAMIC FLEXES WITHOUT CRACKING
          </div>

          <div style={{ marginTop: 18, backgroundColor: "rgba(9,13,20,0.94)", border: "1px solid rgba(244,241,234,0.22)", padding: "20px 24px" }}>
            <svg width="1100" height="395" viewBox="0 0 1100 395" style={{ display: "block", width: "100%", height: "auto" }}>
              {/* 4 Layered Zones Left -> Right */}
              <rect x={20} y={22} width={220} height={340} fill="rgba(200,30,30,0.22)" stroke={EDITORIAL.signalCrimson} strokeWidth={1.8} />
              <text x={130} y={56} textAnchor="middle" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>01 // FLAME GAS</text>
              <text x={130} y={102} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={48} fontWeight={700}>1,700°C</text>

              <rect x={252} y={22} width={200} height={340} fill="rgba(56,189,248,0.16)" stroke="#38BDF8" strokeWidth={1.8} />
              <text x={352} y={56} textAnchor="middle" fill="#7DD3FC" fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>02 // AIR FILM</text>
              <text x={352} y={102} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={44} fontWeight={700}>1,300°C</text>
              <text x={352} y={132} textAnchor="middle" fill="#7DD3FC" fontFamily={FONTS.mono} fontSize={11.5}>0.5MM COOL LAYER</text>

              {/* Columnar YSZ Pillars with Nanoscale Strain Gaps */}
              <rect x={464} y={22} width={330} height={340} fill="rgba(242,237,228,0.08)" stroke={EDITORIAL.paperWarm} strokeWidth={2} />
              <text x={629} y={56} textAnchor="middle" fill={EDITORIAL.paperWarm} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>03 // EB-PVD COLUMNAR YSZ (200 MICRONS)</text>
              <text x={629} y={84} textAnchor="middle" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>NANOSCALE GAPS FLEX LIKE BRUSH BRISTLES</text>
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                const tilt = (i - 3.5) * expandOsc * 0.45;
                return (
                  <rect
                    key={i}
                    x={486 + i * 36 + tilt}
                    y={110}
                    width={24}
                    height={230}
                    rx={3}
                    fill="rgba(242,237,228,0.80)"
                    stroke={EDITORIAL.oxidizedBrass}
                    strokeWidth={1.4}
                  />
                );
              })}

              {/* CMSX-4 Single-Crystal Alloy Core */}
              <rect x={806} y={22} width={274} height={340} fill="rgba(14,42,77,0.92)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
              <text x={943} y={56} textAnchor="middle" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>04 // CMSX-4 ALLOY</text>
              <text x={943} y={104} textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={50} fontWeight={700}>1,100°C</text>
              <text x={943} y={138} textAnchor="middle" fill="rgba(244,241,234,0.85)" fontFamily={FONTS.mono} fontSize={12}>250°C MARGIN BELOW MELT</text>
              <text x={943} y={338} textAnchor="middle" fill="#7DD3FC" fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>600°C INTERNAL BLEED</text>

              {/* Animated Thermal Drop Overlay Line across all 4 zones */}
              <polyline
                points={`40,145 240,152 452,216 794,282 1060,308`}
                fill="none"
                stroke={EDITORIAL.signalCrimson}
                strokeWidth={4.5}
                strokeDasharray="1200"
                strokeDashoffset={(1 - curveProg) * 1200}
              />
            </svg>
          </div>
        </div>

        <div style={{ width: 540, marginTop: 80, display: "flex", flexDirection: "column", gap: 18 }}>
          <ScaleComparator
            title="NEXT-GEN MATERIAL TEMPERATURE LIMITS"
            width="100%"
            enterFrame={14}
            items={[
              { label: "SiC Ceramic Matrix Composite (CMC)", metric: "1,300°C • 1/3 mass", ratio: 1.0, highlight: true },
              { label: "Single-Crystal CMSX-4 + YSZ Coat", metric: "1,150°C metal", ratio: 0.86, highlight: true },
              { label: "Aerospace Titanium-6Al-4V Alloy", metric: "600°C limit", ratio: 0.44 },
            ]}
          />
          <div style={{ backgroundColor: "rgba(14,42,77,0.92)", borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`, padding: "18px 22px" }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: EDITORIAL.oxidizedBrass, letterSpacing: 2 }}>
              100+ CMC PARTS INSIDE GE9X
            </div>
            <div style={{ fontFamily: FONTS.body, fontSize: 16, color: EDITORIAL.boneWhite, marginTop: 6, lineHeight: 1.45 }}>
              Stationary shrouds and combustor liners woven from silicon-carbide ceramic fibers weigh one-third as much as nickel and demand far less stolen compressor cooling air.
            </div>
          </div>
        </div>
      </div>

      <StepMechanismStage
        steps={[
          { code: "TBC 01", title: "EB-PVD VAPOR", detail: "Microscopic vertical pillars" },
          { code: "TBC 02", title: "-200°C SHIELD", detail: "200-micron ceramic armor" },
          { code: "TBC 03", title: "1,300°C CMC", detail: "One-third weight of nickel" },
        ]}
        accentColor={EDITORIAL.oxidizedBrass}
      />
    </AbsoluteFill>
  );
};
