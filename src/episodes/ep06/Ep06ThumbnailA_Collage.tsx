import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Ep06 Official Bespoke Thumbnail — Full-Bleed North Sea 30m Rogue Wave Wall (1280x720).
 *
 * Strictly locked to Blueprint Earth's 3-color editorial brand DNA:
 *   - Blueprint Navy (#0E2A4D)
 *   - Pitch Black (#111318)
 *   - Warm Archival Cream (#F2EDE4)
 *
 * Craft invariants:
 *   - Untouched full-bleed 35mm medium-format documentary ocean photograph (ZERO edge padding, ZERO pasted CG).
 *   - ONE restrained architectural engineering visual cue: vertical Warm Cream elevation caliper (`+30M ↑ • 100 TONS/M²`)
 *     measuring the towering wave wall directly beside the foaming crest.
 *   - Unified tight lower-center 2-tier typography lockup glued with organic brushed Blueprint Navy ribbon
 *     (`public/media/ep01_thumbs/navy_brush_ribbon.png`): `OUT OF A CALM SEA` directly above `ROGUE WAVES` —
 *     100% clear of YouTube's bottom-right 140x44px duration badge verified at 320px mobile width.
 */
export const Ep06ThumbnailA_Collage: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#070B12", overflow: "hidden" }}>
      {/* 1. Full-Bleed 35mm Documentary Photograph of a 30m Rogue Wave Wall Looming Over a Ship Bow */}
      <Img
        src={staticFile("media/ep06/ep06_thumb_hero.jpg")}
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
            "linear-gradient(180deg, rgba(14, 42, 77, 0.24) 0%, rgba(14, 42, 77, 0.05) 38%, rgba(8, 14, 24, 0.64) 70%, rgba(6, 10, 18, 0.96) 100%)",
            "radial-gradient(ellipse at 52% 42%, transparent 42%, rgba(6, 10, 18, 0.52) 100%)",
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {/* 3. ONE Restrained Engineering Visual Cue: Pure Architectural Warm Cream Elevation Caliper (+30M ↑ · 100 TONS/M²) — ZERO rigid boxes */}
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <radialGradient id="caliperShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#070B12" stopOpacity="0.82" />
            <stop offset="70%" stopColor="#070B12" stopOpacity="0.40" />
            <stop offset="100%" stopColor="#070B12" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g opacity="0.96">
          {/* Soft organic atmospheric shadow behind architectural text (zero hard borders) */}
          <ellipse cx="1086" cy="242" rx="158" ry="82" fill="url(#caliperShadow)" />

          {/* Vertical architectural dimension axis measuring wave trough to foaming peak */}
          <line x1="948" y1="108" x2="948" y2="412" stroke={EDITORIAL.paperWarm} strokeWidth="3.2" strokeDasharray="10 6" />
          {/* Top crest tick + upward arrowhead */}
          <line x1="922" y1="108" x2="974" y2="108" stroke={EDITORIAL.paperWarm} strokeWidth="3.2" />
          <polygon points="948,110 938,131 958,131" fill={EDITORIAL.paperWarm} />
          {/* Bottom trough baseline tick */}
          <line x1="922" y1="412" x2="974" y2="412" stroke={EDITORIAL.paperWarm} strokeWidth="3.2" />
          {/* Short architectural leader tick anchoring typography to axis */}
          <line x1="948" y1="242" x2="974" y2="242" stroke={EDITORIAL.paperWarm} strokeWidth="2.4" />

          <text
            x="986"
            y="246"
            fill={EDITORIAL.paperWarm}
            fontFamily={FONTS.condensed}
            fontSize="62"
            fontWeight="700"
            letterSpacing="0.5"
            textAnchor="start"
            style={{ filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.95))" }}
          >
            +30M ↑
          </text>
          <text
            x="988"
            y="282"
            fill={EDITORIAL.paperWarm}
            fontFamily={FONTS.mono}
            fontSize="24"
            fontWeight="700"
            letterSpacing="2.2"
            textAnchor="start"
            style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.95))" }}
          >
            100 TONS/M²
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
          bottom: 42,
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
            width: 500,
            height: 58,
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
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: 3.6,
              color: EDITORIAL.paperWarm,
              textTransform: "uppercase",
              textShadow: "0 2px 8px rgba(0, 0, 0, 0.55)",
            }}
          >
            OUT OF A CALM SEA
          </span>
        </div>

        {/* Tier 2: Monumental Bold Condensed Warm Cream Display Headline */}
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 128,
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
          ROGUE WAVES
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
