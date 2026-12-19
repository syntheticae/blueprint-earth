import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Ep08 Official Bespoke Thumbnail — Full-Bleed Symmetrical Liquid-Cooled AI Server Aisle (1280x720).
 *
 * Strictly locked to Blueprint Earth's solid 3-color editorial brand DNA:
 *   - Blueprint Navy (#0E2A4D)
 *   - Pitch Black (#111318)
 *   - Warm Archival Cream (#F2EDE4)
 *
 * Craft invariants:
 *   - Untouched full-bleed symmetrical 35mm documentary photograph of matte-black liquid-cooled racks
 *     with brushed stainless manifolds and brass couplings (ZERO neon RGB, ZERO edge padding, ZERO pasted CG).
 *   - ONE restrained architectural engineering visual cue: Warm Cream manifold thermal caliper
 *     (`120 KW ↑ • 3,500× LIQUID`) integrated cleanly right of center pointing directly onto the stainless coolant riser.
 *   - Unified tight lower-center 2-tier typography lockup glued with organic brushed Blueprint Navy ribbon
 *     (`public/media/ep01_thumbs/navy_brush_ribbon.png`): `1,000 MW • 100,000 GPUS` directly above `BOILING AIR` —
 *     100% clear of YouTube's bottom-right 140x44px duration badge verified at 320px mobile width.
 */
export const Ep08ThumbnailA_Collage: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#070B12", overflow: "hidden" }}>
      {/* 1. Full-Bleed Symmetrical 35mm Documentary Photograph of a Liquid-Cooled AI Server Aisle */}
      <Img
        src={staticFile("media/ep08/ep08_thumb_hero.jpg")}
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
            "linear-gradient(180deg, rgba(14, 42, 77, 0.24) 0%, rgba(14, 42, 77, 0.06) 36%, rgba(8, 14, 24, 0.64) 68%, rgba(6, 10, 18, 0.96) 100%)",
            "radial-gradient(ellipse at 50% 42%, transparent 40%, rgba(6, 10, 18, 0.56) 100%)",
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {/* 3. ONE Restrained Engineering Visual Cue: Architectural Warm Cream Coolant Manifold Caliper */}
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <radialGradient id="ep08CaliperShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#070B12" stopOpacity="0.82" />
            <stop offset="68%" stopColor="#070B12" stopOpacity="0.44" />
            <stop offset="100%" stopColor="#070B12" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g opacity="0.96">
          {/* Soft organic atmospheric shadow behind architectural dimension readout */}
          <ellipse cx="1018" cy="212" rx="225" ry="118" fill="url(#ep08CaliperShadow)" />

          {/* Vertical architectural rack-manifold elevation axis aligned beside right foreground stainless header */}
          <line x1="876" y1="92" x2="876" y2="352" stroke={EDITORIAL.paperWarm} strokeWidth="3.2" strokeDasharray="10 6" />
          <line x1="852" y1="92" x2="900" y2="92" stroke={EDITORIAL.paperWarm} strokeWidth="3.2" />
          <polygon points="876,94 866,115 886,115" fill={EDITORIAL.paperWarm} />
          <line x1="852" y1="352" x2="900" y2="352" stroke={EDITORIAL.paperWarm} strokeWidth="3.2" />

          {/* Sightline anchoring caliper continuously to vertical stainless manifold riser */}
          <line x1="876" y1="212" x2="902" y2="212" stroke={EDITORIAL.paperWarm} strokeWidth="2.4" />
          <line x1="900" y1="92" x2="1152" y2="92" stroke={EDITORIAL.paperWarm} strokeWidth="2.0" strokeDasharray="6 6" strokeOpacity="0.82" />
          <circle cx="1154" cy="92" r="5.5" fill={EDITORIAL.paperWarm} />

          <text
            x="914"
            y="216"
            fill={EDITORIAL.paperWarm}
            fontFamily={FONTS.condensed}
            fontSize="60"
            fontWeight="700"
            letterSpacing="0.5"
            textAnchor="start"
            style={{ filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.96))" }}
          >
            120 KW ↑
          </text>
          <text
            x="916"
            y="254"
            fill={EDITORIAL.paperWarm}
            fontFamily={FONTS.mono}
            fontSize="22"
            fontWeight="700"
            letterSpacing="2.0"
            textAnchor="start"
            style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.96))" }}
          >
            • 3,500× LIQUID
          </text>
        </g>
      </svg>

      {/* 4. Unified Tight Lower-Center 2-Tier Editorial Lockup
             (Centered cleanly with >310px right clearance so bottom-right 140x44px YouTube pill NEVER overlaps!) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 36,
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
            width: 590,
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
            1,000 MW • 100,000 GPUS
          </span>
        </div>

        {/* Tier 2: Monumental Bold Condensed Warm Cream Display Headline */}
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 146,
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
          BOILING AIR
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
