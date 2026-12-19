import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Ep03 Official Thumbnail — Full-Bleed Symmetrical Cleanroom Monolith (1280x720).
 * Visual sibling to Ep02's full-bleed monumental engineering photography, adopting the exact
 * bottom-center tight two-tier typography lockup structure from user's cinema references
 * (organic brushed Blueprint Navy ribbon glued tightly above monumental bold weathered Warm Cream
 * display lettering — ZERO logos, ZERO red/yellow neon, 100% Blueprint Navy / Black / Warm Cream).
 */
export const Ep03Thumbnail_CleanroomMonolith: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#070B12", overflow: "hidden" }}>
      {/* 1. Full-Bleed Symmetrical Class-1 Cleanroom Photograph of ASML EUV Open Vacuum Core */}
      <Img
        src={staticFile("media/ep03/ep03_fullbleed_euv_hero.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "contrast(1.12) brightness(0.98)",
        }}
      />

      {/* Subtle Architectural Blueprint Navy Atmospheric Shadow Grade */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            "linear-gradient(180deg, rgba(14,42,77,0.18) 0%, transparent 38%, rgba(8,14,26,0.58) 72%, rgba(6,10,18,0.94) 100%)",
            "radial-gradient(ellipse at 50% 48%, transparent 48%, rgba(6,10,18,0.52) 100%)",
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {/* 2. Restrained Hairline Precision Optical Reticle Centered on 500,000°C Tin Plasma Spark (640, 366) */}
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <g opacity="0.62">
          <circle
            cx="640"
            cy="366"
            r="46"
            fill="none"
            stroke={EDITORIAL.paperWarm}
            strokeWidth="1.4"
            strokeDasharray="7 6"
          />
          <line x1="640" y1="306" x2="640" y2="322" stroke={EDITORIAL.paperWarm} strokeWidth="1.5" />
          <line x1="640" y1="410" x2="640" y2="426" stroke={EDITORIAL.paperWarm} strokeWidth="1.5" />
          <line x1="580" y1="366" x2="596" y2="366" stroke={EDITORIAL.paperWarm} strokeWidth="1.5" />
          <line x1="684" y1="366" x2="700" y2="366" stroke={EDITORIAL.paperWarm} strokeWidth="1.5" />
        </g>
      </svg>

      {/* 3. Tight Bottom-Center Two-Tier Movie-Poster Typography Lockup
             (Sized & lifted cleanly so ONLY ONE COMPANY stays 100% clear of YouTube's bottom-right 8:09 pill!) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 42,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          pointerEvents: "none",
        }}
      >
        {/* Tier 1: Organic Hand-Brushed Blueprint Navy Ribbon Glued Tightly Above Main Title */}
        <div
          style={{
            position: "relative",
            width: 530,
            height: 56,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: -2,
            zIndex: 3,
          }}
        >
          <Img
            src={staticFile("media/ep01_thumbs/navy_brush_ribbon.png")}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "fill",
              filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.72))",
            }}
          />
          <span
            style={{
              position: "relative",
              fontFamily: FONTS.display,
              fontSize: 27,
              fontWeight: 700,
              letterSpacing: 3.2,
              color: EDITORIAL.paperWarm,
              textTransform: "uppercase",
              textShadow: "0 2px 8px rgba(0,0,0,0.55)",
            }}
          >
            $380 MILLION MACHINE
          </span>
        </div>

        {/* Tier 2: Monumental Weathered Warm Cream Condensed Display Title Spanning Lower-Center */}
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 114,
            fontWeight: 700,
            lineHeight: 0.9,
            letterSpacing: -2,
            textTransform: "uppercase",
            color: EDITORIAL.paperWarm,
            textShadow: "0 12px 34px rgba(0,0,0,0.92), 0 2px 6px rgba(0,0,0,0.85)",
            whiteSpace: "nowrap",
            zIndex: 2,
          }}
        >
          ONLY ONE COMPANY
        </div>
      </div>

      {/* Subtle Unified Print Film Grain Across Entire Frame (bonds letters organically to photography!) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${staticFile("media/film_grain_256.png")})`,
          backgroundRepeat: "repeat",
          opacity: 0.085,
          mixBlendMode: "overlay",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
