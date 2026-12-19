import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Ep04 Official Theme-First Bespoke Thumbnail (1280x720) — Symmetrical Hangar Stealth Monolith.
 *
 * Strictly locked to the 3-color Blueprint Earth brand palette:
 *   Blueprint Navy (#0E2A4D) + Pitch Black (#111318) + Warm Archival Cream (#F2EDE4).
 * - Untouched full-bleed symmetrical 35mm documentary hangar hero photo (zero edge padding, zero pasted CG cutouts).
 * - 1 restrained hairline radar deflection cue directly onto the photograph above the leading edge.
 * - Unified tight 2-tier bold typography lockup glued via organic brushed Blueprint Navy ribbon,
 *   lifted & horizontally centered 100% clear of YouTube's bottom-right 140x44px duration badge at 320px mobile scale.
 */
export const Ep04ThumbnailA_Collage: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#070B12", overflow: "hidden" }}>
      {/* 1. Full-Bleed Untouched Symmetrical Hangar Photograph of Matte-Obsidian B-2 Flying Wing */}
      <Img
        src={staticFile("media/ep04/ep04_fullbleed_stealth_hero.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Subtle Blueprint Navy Atmospheric Shadow Grade (keeps hangar depth while anchoring lower typography) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            "linear-gradient(180deg, rgba(14,42,77,0.22) 0%, transparent 34%, rgba(9,13,20,0.56) 68%, rgba(7,11,18,0.94) 100%)",
            "radial-gradient(ellipse at 50% 44%, transparent 48%, rgba(7,11,18,0.54) 100%)",
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {/* 2. Single Restrained Engineering Visual Cue: Hairline Radar Wave Deflection Ray Glancing Off Leading Edge */}
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <g opacity="0.68">
          {/* Incoming radar pulse striking left wing chine at (390, 374) and deflecting sharply upward */}
          <line
            x1="150"
            y1="286"
            x2="390"
            y2="374"
            stroke={EDITORIAL.paperWarm}
            strokeWidth="2"
            strokeDasharray="10 7"
          />
          <line
            x1="390"
            y1="374"
            x2="515"
            y2="132"
            stroke={EDITORIAL.paperWarm}
            strokeWidth="2.2"
          />
          {/* Crisp deflection arrowhead */}
          <polygon points="515,132 500,145 513,152" fill={EDITORIAL.paperWarm} />
          {/* Precision bounce reticle ring on leading edge */}
          <circle cx="390" cy="374" r="9" fill="none" stroke={EDITORIAL.paperWarm} strokeWidth="2.0" />
          <circle cx="390" cy="374" r="3.0" fill={EDITORIAL.paperWarm} />
        </g>

        {/* Crisp single engineering deflection readout (boosted opacity 0.88 for 320px mobile legibility) */}
        <text
          x="532"
          y="148"
          fill={EDITORIAL.paperWarm}
          stroke="rgba(7, 11, 18, 0.85)"
          strokeWidth="4"
          paintOrder="stroke"
          fontFamily={FONTS.mono}
          fontSize="20"
          fontWeight="700"
          letterSpacing="2.2"
          opacity="0.88"
        >
          48° DEFLECTED · 0.001 M²
        </text>
      </svg>

      {/* 3. Unified Tight 2-Tier Lower-Center Typography Lockup (100% clear of 140x44px bottom-right pill!) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 44,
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
            width: 540,
            height: 56,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: -4,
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
              filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.75))",
            }}
          />
          <span
            style={{
              position: "relative",
              fontFamily: FONTS.display,
              fontSize: 27,
              fontWeight: 700,
              letterSpacing: 3.0,
              color: EDITORIAL.paperWarm,
              textTransform: "uppercase",
              textShadow: "0 2px 8px rgba(0,0,0,0.55)",
            }}
          >
            150-TON STEALTH BOMBER
          </span>
        </div>

        {/* Tier 2: Monumental Warm Archival Cream Display Title */}
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 112,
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
          INVISIBLE TO RADAR
        </div>
      </div>

      {/* Subtle Unified 35mm Print Film Grain Bonding Letters Organically to Photography */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${staticFile("media/film_grain_256.png")})`,
          backgroundRepeat: "repeat",
          opacity: 0.08,
          mixBlendMode: "overlay",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
