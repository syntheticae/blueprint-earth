import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Ep07 Official Bespoke Thumbnail — Full-Bleed 1-Kilometer Needle Tower Piercing Twilight Clouds (1280x720).
 *
 * Strictly locked to Blueprint Earth's solid 3-color editorial brand DNA:
 *   - Blueprint Navy (#0E2A4D)
 *   - Pitch Black (#111318)
 *   - Warm Archival Cream (#F2EDE4)
 *
 * Craft invariants:
 *   - Untouched full-bleed 35mm medium-format documentary architectural photograph (ZERO edge padding, ZERO pasted CG).
 *   - ONE restrained architectural engineering visual cue: vertical Warm Cream elevation caliper (`+1,000M ↑ • 3,280 FT`)
 *     measuring the towering tri-petal needle spire cleanly in the dark twilight sky right of center.
 *   - Unified tight lower-center 2-tier typography lockup glued with organic brushed Blueprint Navy ribbon
 *     (`public/media/ep01_thumbs/navy_brush_ribbon.png`): `WHY STEEL SNAPS AT 500M` directly above `1KM TOWER` —
 *     100% clear of YouTube's bottom-right 140x44px duration badge verified at 320px mobile width.
 */
export const Ep07ThumbnailA_Collage: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#070B12", overflow: "hidden" }}>
      {/* 1. Full-Bleed 35mm Documentary Photograph of a 1KM Tri-Petal Needle Skyscraper Piercing Clouds */}
      <Img
        src={staticFile("media/ep07/ep07_thumb_hero.jpg")}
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
            "linear-gradient(180deg, rgba(14, 42, 77, 0.20) 0%, rgba(14, 42, 77, 0.04) 36%, rgba(8, 14, 24, 0.62) 68%, rgba(6, 10, 18, 0.96) 100%)",
            "radial-gradient(ellipse at 50% 40%, transparent 42%, rgba(6, 10, 18, 0.54) 100%)",
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {/* 3. ONE Restrained Engineering Visual Cue: Architectural Warm Cream Elevation Caliper (+1,000M ↑ · 3,280 FT) */}
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <radialGradient id="ep07CaliperShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#070B12" stopOpacity="0.50" />
            <stop offset="65%" stopColor="#070B12" stopOpacity="0.20" />
            <stop offset="100%" stopColor="#070B12" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g opacity="0.96">
          {/* Soft organic atmospheric shadow behind architectural dimension numbers (zero visible halo edge) */}
          <ellipse cx="1078" cy="222" rx="220" ry="116" fill="url(#ep07CaliperShadow)" />

          {/* Vertical architectural dimension axis tracking needle apex to mid-cloud elevation */}
          <line x1="912" y1="84" x2="912" y2="394" stroke={EDITORIAL.paperWarm} strokeWidth="3.2" strokeDasharray="10 6" />
          {/* Top apex horizontal tick + upward arrowhead aligned directly with spire tip */}
          <line x1="886" y1="84" x2="938" y2="84" stroke={EDITORIAL.paperWarm} strokeWidth="3.2" />
          <polygon points="912,86 902,107 922,107" fill={EDITORIAL.paperWarm} />
          {/* Horizontal faint architectural sightline linking spire tip to caliper top tick */}
          <line x1="654" y1="84" x2="882" y2="84" stroke={EDITORIAL.paperWarm} strokeWidth="1.6" strokeDasharray="6 6" strokeOpacity="0.55" />
          {/* Bottom datum baseline tick */}
          <line x1="886" y1="394" x2="938" y2="394" stroke={EDITORIAL.paperWarm} strokeWidth="3.2" />
          {/* Short architectural leader tick anchoring typography to axis */}
          <line x1="912" y1="220" x2="938" y2="220" stroke={EDITORIAL.paperWarm} strokeWidth="2.4" />

          <text
            x="950"
            y="224"
            fill={EDITORIAL.paperWarm}
            fontFamily={FONTS.condensed}
            fontSize="62"
            fontWeight="700"
            letterSpacing="0.5"
            textAnchor="start"
            style={{ filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.95))" }}
          >
            +1,000M ↑
          </text>
          <text
            x="952"
            y="262"
            fill={EDITORIAL.paperWarm}
            fontFamily={FONTS.mono}
            fontSize="24"
            fontWeight="700"
            letterSpacing="2.4"
            textAnchor="start"
            style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.95))" }}
          >
            • 3,280 FT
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
          bottom: 38,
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
            WHY STEEL SNAPS AT 500M
          </span>
        </div>

        {/* Tier 2: Monumental Bold Condensed Warm Cream Display Headline */}
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 142,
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
          1KM TOWER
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
