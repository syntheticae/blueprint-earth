import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Ep09 Official Bespoke Thumbnail — Full-Bleed Symmetrical Precast Subsea Rail Tunnel Bore (1280x720).
 *
 * Strictly locked to Blueprint Earth's solid 3-color editorial brand DNA:
 *   - Blueprint Navy (#0E2A4D)
 *   - Pitch Black (#111318)
 *   - Warm Archival Cream (#F2EDE4)
 *
 * Craft invariants:
 *   - Untouched full-bleed symmetrical 35mm documentary photograph of the precast concrete subsea rail bore
 *     with 25kV catenary and steel tracks vanishing into infinity (ZERO edge padding, ZERO pasted CG, ZERO neon).
 *   - ONE restrained architectural engineering visual cue: Warm Cream vertical seabed depth caliper
 *     (`-75M ↓` / `• 11 BAR`) integrated cleanly into the upper-right segmental tunnel arch.
 *   - Unified tight lower-center 2-tier typography lockup glued with organic brushed Blueprint Navy ribbon
 *     (`public/media/ep01_thumbs/navy_brush_ribbon.png`): `38 KM UNDER THE OCEAN` directly above `NEVER FLOODED` —
 *     100% clear of YouTube's bottom-right 140x44px duration badge verified at 320px mobile width.
 */
export const Ep09ThumbnailA_Collage: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#070B12", overflow: "hidden" }}>
      {/* 1. Full-Bleed Symmetrical 35mm Documentary Photograph of the Subsea Precast Rail Bore */}
      <Img
        src={staticFile("media/ep09/ep09_thumb_hero.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* 2. Blueprint Navy & Obsidian Atmospheric Shadow Scrim for Razor Lower-Center Cream Contrast */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            "linear-gradient(180deg, rgba(14, 42, 77, 0.24) 0%, rgba(14, 42, 77, 0.05) 38%, rgba(8, 14, 24, 0.62) 68%, rgba(6, 10, 18, 0.96) 100%)",
            "radial-gradient(ellipse at 50% 44%, transparent 38%, rgba(6, 10, 18, 0.56) 100%)",
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {/* 3. ONE Restrained Engineering Visual Cue: Architectural Warm Cream Hydrostatic Depth Caliper */}
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <radialGradient id="ep09DepthShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#070B12" stopOpacity="0.84" />
            <stop offset="68%" stopColor="#070B12" stopOpacity="0.44" />
            <stop offset="100%" stopColor="#070B12" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g opacity="0.96">
          {/* Soft organic atmospheric shadow behind architectural elevation readout */}
          <ellipse cx="1028" cy="198" rx="215" ry="112" fill="url(#ep09DepthShadow)" />

          {/* Vertical architectural seabed depth axis descending beside upper-right precast concrete arch */}
          <line x1="896" y1="86" x2="896" y2="314" stroke={EDITORIAL.paperWarm} strokeWidth="3.2" strokeDasharray="10 6" />
          <line x1="872" y1="86" x2="920" y2="86" stroke={EDITORIAL.paperWarm} strokeWidth="3.2" />
          <line x1="872" y1="314" x2="920" y2="314" stroke={EDITORIAL.paperWarm} strokeWidth="3.2" />
          <polygon points="896,312 886,291 906,291" fill={EDITORIAL.paperWarm} />

          {/* Sightline anchoring depth caliper onto concrete precast arch joint */}
          <line x1="896" y1="196" x2="922" y2="196" stroke={EDITORIAL.paperWarm} strokeWidth="2.4" />
          <line x1="872" y1="314" x2="774" y2="314" stroke={EDITORIAL.paperWarm} strokeWidth="2.0" strokeDasharray="6 6" strokeOpacity="0.82" />
          <circle cx="772" cy="314" r="5.5" fill={EDITORIAL.paperWarm} />

          <text
            x="934"
            y="204"
            fill={EDITORIAL.paperWarm}
            fontFamily={FONTS.condensed}
            fontSize="62"
            fontWeight="700"
            letterSpacing="0.5"
            textAnchor="start"
            style={{ filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.96))" }}
          >
            -75M ↓
          </text>
          <text
            x="936"
            y="242"
            fill={EDITORIAL.paperWarm}
            fontFamily={FONTS.mono}
            fontSize="22"
            fontWeight="700"
            letterSpacing="2.2"
            textAnchor="start"
            style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.96))" }}
          >
            • 11 BAR
          </text>
        </g>
      </svg>

      {/* 4. Unified Tight Lower-Center 2-Tier Editorial Lockup
             (Centered cleanly with >240px right clearance so bottom-right 140x44px YouTube pill NEVER overlaps!) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 34,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          pointerEvents: "none",
        }}
      >
        {/* Tier 1: Organic Brushed Blueprint Navy Ribbon Glued Directly Above Main Display Title */}
        <div
          style={{
            position: "relative",
            width: 610,
            height: 60,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: -6,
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
              filter: "drop-shadow(0 8px 20px rgba(0, 0, 0, 0.80))",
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
              textShadow: "0 2px 8px rgba(0, 0, 0, 0.55)",
              whiteSpace: "nowrap",
            }}
          >
            38 KM UNDER THE OCEAN
          </span>
        </div>

        {/* Tier 2: Monumental Bold Condensed Warm Cream Display Headline */}
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 136,
            fontWeight: 700,
            lineHeight: 0.88,
            letterSpacing: -2,
            textTransform: "uppercase",
            color: EDITORIAL.paperWarm,
            textShadow: "0 14px 40px rgba(0, 0, 0, 0.98), 0 3px 10px rgba(0, 0, 0, 0.92)",
            whiteSpace: "nowrap",
            zIndex: 2,
          }}
        >
          NEVER FLOODED
        </div>
      </div>

      {/* Subtle Unified 35mm Print Film Grain Bonding Typography Organically to Photography */}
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
