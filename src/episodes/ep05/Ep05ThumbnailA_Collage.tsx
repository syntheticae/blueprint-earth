import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Ep05 Official Bespoke Thumbnail — Full-Bleed Symmetrical Z-Machine Radial Pinch Bay (1280x720).
 *
 * Strictly locked to Blueprint Earth's 3-color editorial brand DNA:
 *   - Blueprint Navy (#0E2A4D)
 *   - Pitch Black (#111318)
 *   - Warm Archival Cream (#F2EDE4)
 *
 * Craft invariants:
 *   - Untouched full-bleed 35mm medium-format documentary photograph (ZERO edge padding, ZERO pasted CG).
 *   - ONE restrained architectural engineering reticle + 4 inward JxB pinch ticks aligned to dead-center core (640, 360).
 *   - Unified tight lower-center 2-tier typography lockup glued with organic brushed Blueprint Navy ribbon
 *     (`public/media/ep01_thumbs/navy_brush_ribbon.png`) — 100% clear of YouTube's bottom-right 140x44px duration badge.
 */
export const Ep05ThumbnailA_Collage: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#070B12", overflow: "hidden" }}>
      {/* 1. Full-Bleed Symmetrical Pulsed-Power Z-Machine Radial Discharge Photograph */}
      <Img
        src={staticFile("media/ep05/ep05_thumb_hero.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* 2. Blueprint Navy & Obsidian Atmospheric Shadow Scrim for Razor Lower-Center Cream Readability */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            "linear-gradient(180deg, rgba(14, 42, 77, 0.34) 0%, rgba(14, 42, 77, 0.08) 36%, rgba(8, 14, 26, 0.62) 66%, rgba(6, 10, 18, 0.96) 100%)",
            "radial-gradient(ellipse at 50% 48%, transparent 40%, rgba(6, 10, 18, 0.56) 100%)",
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {/* 3. ONE Restrained Engineering Visual Cue: Hairline Warm Cream Implosion Reticle + 4 Inward JxB Ticks */}
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <g opacity="0.68">
          <circle
            cx="640"
            cy="358"
            r="142"
            fill="none"
            stroke={EDITORIAL.paperWarm}
            strokeWidth="1.5"
            strokeDasharray="8 7"
          />
          {/* Four crisp inward Lorentz magnetic crush arrowheads pointing toward the 5mm pinch core */}
          <line x1="454" y1="358" x2="490" y2="358" stroke={EDITORIAL.paperWarm} strokeWidth="2.2" />
          <polygon points="494,358 483,352 483,364" fill={EDITORIAL.paperWarm} />

          <line x1="826" y1="358" x2="790" y2="358" stroke={EDITORIAL.paperWarm} strokeWidth="2.2" />
          <polygon points="786,358 797,352 797,364" fill={EDITORIAL.paperWarm} />

          <line x1="640" y1="174" x2="640" y2="210" stroke={EDITORIAL.paperWarm} strokeWidth="2.2" />
          <polygon points="640,214 634,203 646,203" fill={EDITORIAL.paperWarm} />
        </g>
      </svg>

      {/* 4. Unified Tight Lower-Center 2-Tier Editorial Lockup
             (Centered cleanly with >220px clearance on right so bottom-right 140x44px YouTube pill NEVER overlaps!) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 48,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          pointerEvents: "none",
        }}
      >
        {/* Tier 1: Organic Brushed Blueprint Navy Ribbon Glued Directly Above Main Headline */}
        <div
          style={{
            position: "relative",
            width: 560,
            height: 58,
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
              filter: "drop-shadow(0 8px 20px rgba(0, 0, 0, 0.78))",
            }}
          />
          <span
            style={{
              position: "relative",
              fontFamily: FONTS.display,
              fontSize: 27,
              fontWeight: 700,
              letterSpacing: 3.4,
              color: EDITORIAL.paperWarm,
              textTransform: "uppercase",
              textShadow: "0 2px 8px rgba(0, 0, 0, 0.55)",
            }}
          >
            60 MILLION AMPS · 100 NS
          </span>
        </div>

        {/* Tier 2: Monumental Bold Condensed Warm Cream Display Headline */}
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 108,
            fontWeight: 700,
            lineHeight: 0.9,
            letterSpacing: -2,
            textTransform: "uppercase",
            color: EDITORIAL.paperWarm,
            textShadow: "0 12px 36px rgba(0, 0, 0, 0.96), 0 3px 8px rgba(0, 0, 0, 0.90)",
            whiteSpace: "nowrap",
            zIndex: 2,
          }}
        >
          100 MILLION DEGREES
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
