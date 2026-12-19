import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/**
 * Ep02 Signature Craft Upgrade #2:
 * Split-Screen 1914 Original Panamax vs 2016 Neopanamax Archival Blueprint Wipe.
 *
 * - 16:9 Landscape: Left/Right horizontal mechanical drafting curtain wipe (`◄ 1914 | 2016 ►`)
 *   showing ALL 3 tiered water-saving basins & full chambers cleanly on both halves.
 * - 9:16 Vertical: Top/Bottom horizontal mechanical drafting curtain wipe (`▲ 1914 | 2016 ▼`)
 *   keeping top 1914 Panamax and bottom 2016 Neopanamax cyanotype 100% unclipped inside Reels safe zones!
 */
export const NeopanamaxBlueprintWipe: React.FC<{
  vertical?: boolean;
}> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();

  const wipePct = interpolate(
    frame,
    [0, Math.round(durationInFrames * 0.24), Math.round(durationInFrames * 0.62), Math.max(40, durationInFrames - 18)],
    vertical ? [62, 34, 46, 44] : [76, 26, 51, 49],
    {
      ...CLAMP,
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const recyclePhase = (Math.sin(frame * 0.065) + 1) * 0.5;
  const rollingGateSlide = interpolate(Math.sin(frame * 0.05), [-1, 1], [0, 26], CLAMP);

  const dividerPos = vertical ? (wipePct / 100) * height : (wipePct / 100) * width;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paperWarm, overflow: "hidden" }}>
      {/* ========================================================================
          BASE LAYER (RIGHT / BOTTOM REVEALED): 2016 NEOPANAMAX CYANOTYPE BLUEPRINT
         ======================================================================== */}
      <AbsoluteFill style={{ backgroundColor: EDITORIAL.blueprintNavy }}>
        <svg width={width} height={height} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <defs>
            <pattern id="neoGridMin" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(244,241,234,0.06)" strokeWidth="1" />
            </pattern>
            <pattern id="neoGridMaj" width="96" height="96" patternUnits="userSpaceOnUse">
              <rect width="96" height="96" fill="url(#neoGridMin)" />
              <path d="M 96 0 L 0 0 0 96" fill="none" stroke="rgba(244,241,234,0.13)" strokeWidth="1.2" />
            </pattern>
          </defs>
          <rect width={width} height={height} fill="url(#neoGridMaj)" />
        </svg>

        {/* 2016 Header Lockup */}
        <div
          style={
            vertical
              ? {
                  position: "absolute",
                  top: 895,
                  left: 56,
                  right: 165,
                }
              : {
                  position: "absolute",
                  top: 54,
                  right: 74,
                  textAlign: "right",
                }
          }
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: 3,
              color: EDITORIAL.oxidizedBrass,
              marginBottom: 4,
            }}
          >
            2016 EXPANSION // $5.4B
          </div>
          <div
            style={{
              fontFamily: FONTS.condensed,
              fontSize: vertical ? 54 : 68,
              fontWeight: 700,
              lineHeight: 0.92,
              color: EDITORIAL.boneWhite,
              textTransform: "uppercase",
            }}
          >
            NEOPANAMAX LOCKS
          </div>
        </div>

        {/* 2016 Top-Down Engineering Schematic */}
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {!vertical ? (
            /* 16:9 Right Half: starts cleanly at x=1025 so ALL 3 Basins + Chamber are 100% visible at 50% split! */
            <g transform="translate(1030, 215)">
              {/* Main 55m Concrete Chamber */}
              <rect x="0" y="88" width="405" height="218" fill="rgba(244,241,234,0.10)" stroke={EDITORIAL.boneWhite} strokeWidth="3.5" />
              {/* Neopanamax 14,000 TEU Vessel Plan */}
              <path
                d="M 38 120 L 336 120 L 372 197 L 336 274 L 38 274 L 24 197 Z"
                fill="rgba(200,155,84,0.24)"
                stroke={EDITORIAL.oxidizedBrass}
                strokeWidth="3"
              />
              {[72, 122, 172, 222, 272].map((cx) => (
                <rect key={cx} x={cx} y="140" width="38" height="114" fill="none" stroke="rgba(244,241,234,0.45)" strokeWidth="1.4" />
              ))}

              {/* Horizontal Rolling Gate Recess + Animated 4,000-Ton Rolling Gate */}
              <rect x="388" y="14" width="42" height="82" fill="rgba(9,13,20,0.65)" stroke={EDITORIAL.boneWhite} strokeWidth="2.5" />
              <rect
                x="394"
                y={66 + rollingGateSlide}
                width="30"
                height="232"
                fill={EDITORIAL.oxidizedBrass}
                stroke={EDITORIAL.boneWhite}
                strokeWidth="2.5"
              />
              <text x="454" y="54" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize="15" fontWeight="700">
                4,000-TON ROLLING GATE
              </text>
              <line x1="426" y1="86" x2="450" y2="60" stroke={EDITORIAL.oxidizedBrass} strokeWidth="2" />

              {/* 3 TIERED WATER-SAVING BASINS (100% unclipped inside right half!) */}
              {[
                { idx: 0, x: 4, lvl: 0.35 + recyclePhase * 0.55, lbl: "BASIN 01" },
                { idx: 1, x: 144, lvl: 0.85 - recyclePhase * 0.45, lbl: "BASIN 02" },
                { idx: 2, x: 284, lvl: 0.45 + recyclePhase * 0.45, lbl: "BASIN 03" },
              ].map((b) => (
                <g key={b.idx}>
                  <line
                    x1={b.x + 60}
                    y1={306}
                    x2={b.x + 60}
                    y2={376}
                    stroke={EDITORIAL.oxidizedBrass}
                    strokeWidth="6"
                    strokeDasharray="8 6"
                  />
                  <rect
                    x={b.x}
                    y={376}
                    width="120"
                    height="122"
                    fill="rgba(9,13,20,0.45)"
                    stroke={EDITORIAL.boneWhite}
                    strokeWidth="2.5"
                  />
                  <rect
                    x={b.x + 4}
                    y={376 + (1 - b.lvl) * 114}
                    width="112"
                    height={b.lvl * 114}
                    fill="rgba(200,155,84,0.45)"
                  />
                  <text
                    x={b.x + 60}
                    y={522}
                    textAnchor="middle"
                    fill={EDITORIAL.boneWhite}
                    fontFamily={FONTS.mono}
                    fontSize="13"
                    fontWeight="700"
                  >
                    {b.lbl}
                  </text>
                </g>
              ))}

              {/* Width Dimension Caliper (55.0M) */}
              <text x="202" y="72" textAnchor="middle" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize="18" fontWeight="700">
                55.0 M WIDTH (+64% WIDER)
              </text>

              {/* Spec Summary Block (Right Column) */}
              <g transform="translate(465, 138)">
                <text x="0" y="0" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize="15" fontWeight="700" letterSpacing="2">
                  CAPACITY
                </text>
                <text x="0" y="42" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize="48" fontWeight="700">
                  14,000 TEU
                </text>
                <text x="0" y="106" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize="15" fontWeight="700" letterSpacing="2">
                  WATER RECYCLING
                </text>
                <text x="0" y="148" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize="48" fontWeight="700">
                  60% REUSED
                </text>
                <text x="0" y="212" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize="15" fontWeight="700" letterSpacing="2">
                  GUIDANCE SYSTEM
                </text>
                <text x="0" y="250" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize="38" fontWeight="700">
                  AZIMUTH TUGS
                </text>
              </g>
            </g>
          ) : (
            /* 9:16 Bottom Half: Full-Width 2016 Neopanamax Plan cleanly between y=995..1355 (above karaoke!) */
            <g transform="translate(56, 1005)">
              <rect x="0" y="10" width="470" height="170" fill="rgba(244,241,234,0.12)" stroke={EDITORIAL.boneWhite} strokeWidth="3" />
              <path d="M 30 35 L 392 35 L 436 95 L 392 155 L 30 155 Z" fill="rgba(200,155,84,0.28)" stroke={EDITORIAL.oxidizedBrass} strokeWidth="3" />
              {/* Rolling Gate */}
              <rect x="454" y={2 + rollingGateSlide * 0.6} width="24" height="184" fill={EDITORIAL.oxidizedBrass} stroke={EDITORIAL.boneWhite} strokeWidth="2" />
              {/* 3 Tiered Water-Saving Basins */}
              {[0, 1, 2].map((idx) => {
                const lvl = idx === 1 ? 0.85 - recyclePhase * 0.45 : 0.35 + recyclePhase * 0.55;
                return (
                  <g key={idx}>
                    <line x1={68 + idx * 160} y1="180" x2={68 + idx * 160} y2="218" stroke={EDITORIAL.oxidizedBrass} strokeWidth="5" strokeDasharray="6 5" />
                    <rect x={8 + idx * 160} y="218" width="124" height="92" fill="rgba(9,13,20,0.45)" stroke={EDITORIAL.boneWhite} strokeWidth="2.5" />
                    <rect x={12 + idx * 160} y={222 + (1 - lvl) * 84} width="116" height={lvl * 84} fill="rgba(200,155,84,0.48)" />
                    <text x={70 + idx * 160} y="332" textAnchor="middle" fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize="14" fontWeight="700">
                      BASIN 0{idx + 1}
                    </text>
                  </g>
                );
              })}
              {/* Compact Right Column Specs (clear of Reels right-rail icons!) */}
              <g transform="translate(515, 34)">
                <text x="0" y="0" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize="15" fontWeight="700">WIDTH / LOAD</text>
                <text x="0" y="42" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize="42" fontWeight="700">55M · 14K TEU</text>
                <text x="0" y="102" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize="15" fontWeight="700">RECYCLING</text>
                <text x="0" y="144" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize="44" fontWeight="700">60% REUSED</text>
                <text x="0" y="204" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize="15" fontWeight="700">GATES</text>
                <text x="0" y="244" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize="36" fontWeight="700">4,000T ROLLING</text>
              </g>
            </g>
          )}
        </svg>
      </AbsoluteFill>

      {/* ========================================================================
          CLIPPED OVERLAY (LEFT / TOP): 1914 ORIGINAL PANAMAX WARM ARCHIVAL PAPER
         ======================================================================== */}
      <AbsoluteFill
        style={{
          clipPath: vertical ? `inset(0 0 ${100 - wipePct}% 0)` : `inset(0 ${100 - wipePct}% 0 0)`,
          backgroundColor: EDITORIAL.paperWarm,
        }}
      >
        <Img
          src={staticFile("media/ep01_v3/paper_texture_warm.jpg")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "contrast(1.04)",
          }}
        />
        <svg width={width} height={height} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <defs>
            <pattern id="oldGridMin" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(17,19,24,0.06)" strokeWidth="1" />
            </pattern>
            <pattern id="oldGridMaj" width="96" height="96" patternUnits="userSpaceOnUse">
              <rect width="96" height="96" fill="url(#oldGridMin)" />
              <path d="M 96 0 L 0 0 0 96" fill="none" stroke="rgba(17,19,24,0.12)" strokeWidth="1.2" />
            </pattern>
          </defs>
          <rect width={width} height={height} fill="url(#oldGridMaj)" />
        </svg>

        {/* 1914 Header Lockup */}
        <div
          style={{
            position: "absolute",
            top: vertical ? 185 : 54,
            left: vertical ? 56 : 74,
            right: vertical ? 165 : undefined,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: 3,
              color: EDITORIAL.collageRed,
              marginBottom: 4,
            }}
          >
            1914 ORIGINAL // HISTORIC
          </div>
          <div
            style={{
              fontFamily: FONTS.condensed,
              fontSize: vertical ? 54 : 68,
              fontWeight: 700,
              lineHeight: 0.92,
              color: EDITORIAL.paperInk,
              textTransform: "uppercase",
            }}
          >
            PANAMAX LOCKS
          </div>
        </div>

        {/* 1914 Top-Down Schematic */}
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {!vertical ? (
            <g transform="translate(74, 220)">
              {/* Spec Summary Left Column (zero collision with lock chamber!) */}
              <g transform="translate(0, 140)">
                <text x="0" y="0" fill={EDITORIAL.collageRed} fontFamily={FONTS.mono} fontSize="15" fontWeight="700" letterSpacing="2">
                  CAPACITY
                </text>
                <text x="0" y="42" fill={EDITORIAL.paperInk} fontFamily={FONTS.condensed} fontSize="48" fontWeight="700">
                  5,000 TEU
                </text>
                <text x="0" y="106" fill={EDITORIAL.collageRed} fontFamily={FONTS.mono} fontSize="15" fontWeight="700" letterSpacing="2">
                  WATER RECYCLING
                </text>
                <text x="0" y="148" fill={EDITORIAL.paperInk} fontFamily={FONTS.condensed} fontSize="48" fontWeight="700">
                  0% REUSED
                </text>
                <text x="0" y="212" fill={EDITORIAL.collageRed} fontFamily={FONTS.mono} fontSize="15" fontWeight="700" letterSpacing="2">
                  GUIDANCE SYSTEM
                </text>
                <text x="0" y="250" fill={EDITORIAL.paperInk} fontFamily={FONTS.condensed} fontSize="38" fontWeight="700">
                  8 RAIL MULES
                </text>
              </g>

              {/* 1914 Narrow 33.5m Chamber Plan */}
              <g transform="translate(295, 130)">
                <line x1="-15" y1="-22" x2="365" y2="-22" stroke={EDITORIAL.paperInk} strokeWidth="3" strokeDasharray="8 4" />
                <line x1="-15" y1="166" x2="365" y2="166" stroke={EDITORIAL.paperInk} strokeWidth="3" strokeDasharray="8 4" />
                {[55, 240].map((mx) => (
                  <g key={mx}>
                    <rect x={mx} y="-34" width="38" height="22" fill={EDITORIAL.blueprintNavy} />
                    <rect x={mx} y="156" width="38" height="22" fill={EDITORIAL.blueprintNavy} />
                    <line x1={mx + 19} y1="-12" x2={mx + 34} y2="24" stroke={EDITORIAL.collageRed} strokeWidth="2" />
                    <line x1={mx + 19} y1="156" x2={mx + 34} y2="120" stroke={EDITORIAL.collageRed} strokeWidth="2" />
                  </g>
                ))}
                <rect x="0" y="0" width="350" height="144" fill="rgba(14,42,77,0.14)" stroke={EDITORIAL.paperInk} strokeWidth="3.5" />
                <path
                  d="M 28 16 L 280 16 L 312 72 L 280 128 L 28 128 L 16 72 Z"
                  fill="rgba(17,19,24,0.84)"
                  stroke={EDITORIAL.paperWarm}
                  strokeWidth="1.5"
                />
                <polyline
                  points="350,0 386,72 350,144"
                  fill="none"
                  stroke={EDITORIAL.collageRed}
                  strokeWidth="9"
                  strokeLinejoin="miter"
                />
                <text x="180" y="216" textAnchor="middle" fill={EDITORIAL.collageRed} fontFamily={FONTS.mono} fontSize="15" fontWeight="700">
                  700-TON V-HINGED MITER GATES
                </text>
                <line x1="414" y1="0" x2="414" y2="144" stroke={EDITORIAL.collageRed} strokeWidth="2.5" />
                <line x1="402" y1="0" x2="426" y2="0" stroke={EDITORIAL.collageRed} strokeWidth="2.5" />
                <line x1="402" y1="144" x2="426" y2="144" stroke={EDITORIAL.collageRed} strokeWidth="2.5" />
                <text x="436" y="79" fill={EDITORIAL.collageRed} fontFamily={FONTS.mono} fontSize="20" fontWeight="700">
                  33.5 M
                </text>
              </g>
            </g>
          ) : (
            /* 9:16 Top Half: Full-Width 1914 Panamax Plan cleanly between y=340..720! */
            <g transform="translate(56, 355)">
              <line x1="-10" y1="44" x2="420" y2="44" stroke={EDITORIAL.paperInk} strokeWidth="3" strokeDasharray="8 4" />
              <line x1="-10" y1="214" x2="420" y2="214" stroke={EDITORIAL.paperInk} strokeWidth="3" strokeDasharray="8 4" />
              <rect x="0" y="64" width="390" height="130" fill="rgba(14,42,77,0.16)" stroke={EDITORIAL.paperInk} strokeWidth="3" />
              <path d="M 24 80 L 315 80 L 352 129 L 315 178 L 24 178 Z" fill={EDITORIAL.paperInk} />
              <polyline points="390,64 426,129 390,194" fill="none" stroke={EDITORIAL.collageRed} strokeWidth="8" />
              <text x="195" y="258" textAnchor="middle" fill={EDITORIAL.collageRed} fontFamily={FONTS.mono} fontSize="15" fontWeight="700">
                700-TON V-HINGED MITER GATES · RAIL MULES
              </text>
              <g transform="translate(515, 58)">
                <text x="0" y="0" fill={EDITORIAL.collageRed} fontFamily={FONTS.mono} fontSize="15" fontWeight="700">WIDTH / LOAD</text>
                <text x="0" y="42" fill={EDITORIAL.paperInk} fontFamily={FONTS.condensed} fontSize="42" fontWeight="700">33.5M · 5K TEU</text>
                <text x="0" y="102" fill={EDITORIAL.collageRed} fontFamily={FONTS.mono} fontSize="15" fontWeight="700">RECYCLING</text>
                <text x="0" y="144" fill={EDITORIAL.paperInk} fontFamily={FONTS.condensed} fontSize="44" fontWeight="700">0% REUSED</text>
              </g>
            </g>
          )}
        </svg>
      </AbsoluteFill>

      {/* ========================================================================
          TACTILE MECHANICAL DRAFTING WIPE DIVIDER BAR & CRISP SINGLE-LINE HANDLE
         ======================================================================== */}
      {!vertical ? (
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: dividerPos - 3,
            width: 6,
            backgroundColor: EDITORIAL.collageRed,
            boxShadow: "0 0 24px rgba(17,19,24,0.55)",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: -92,
              transform: "translateY(-50%)",
              width: 190,
              height: 46,
              backgroundColor: EDITORIAL.paperInk,
              border: `2.5px solid ${EDITORIAL.paperWarm}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 16px",
              whiteSpace: "nowrap",
              boxShadow: "0 12px 28px rgba(0,0,0,0.45)",
            }}
          >
            <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, color: EDITORIAL.paperWarm }}>
              ◄ 1914
            </span>
            <div style={{ width: 2, height: 22, backgroundColor: EDITORIAL.collageRed }} />
            <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, color: EDITORIAL.oxidizedBrass }}>
              2016 ►
            </span>
          </div>
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: dividerPos - 3,
            height: 6,
            backgroundColor: EDITORIAL.collageRed,
            boxShadow: "0 0 24px rgba(17,19,24,0.55)",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: "45%",
              top: -22,
              transform: "translateX(-50%)",
              width: 215,
              height: 46,
              backgroundColor: EDITORIAL.paperInk,
              border: `2.5px solid ${EDITORIAL.paperWarm}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 18px",
              whiteSpace: "nowrap",
              boxShadow: "0 12px 28px rgba(0,0,0,0.48)",
            }}
          >
            <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, color: EDITORIAL.paperWarm }}>
              ▲ 1914
            </span>
            <div style={{ width: 2, height: 22, backgroundColor: EDITORIAL.collageRed }} />
            <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, color: EDITORIAL.oxidizedBrass }}>
              2016 ▼
            </span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
