import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Ep13 Official Bespoke Thumbnail — Full-Bleed Daylight 603 km/h SCMaglev & Mount Fuji (1280x720).
 *
 * Strictly locked to Blueprint Earth's solid 3-color editorial brand DNA:
 *   - Blueprint Navy (#0E2A4D)
 *   - Pitch Black (#111318)
 *   - Warm Archival Cream (#F2EDE4)
 *
 * Craft invariants:
 *   - Untouched full-bleed bright morning daylight 35mm photograph (`ep13_thumb_hero.jpg`):
 *     gleaming white 15-meter L0 Series Maglev hovering along the U-shaped concrete guideway
 *     with snow-capped Mount Fuji on the right and bright cobalt sky occupying the upper-left.
 *   - Zero dark-murk full-frame wash! Only a localized subtle upper-left cobalt-navy gradient
 *     behind the tight 2-tier lockup so the sunlit train, viaduct, and Fuji remain crisp & luminous.
 *   - Unified tight 2-tier upper-left editorial lockup: organic brushed Blueprint Navy ribbon
 *     (`603 KM/H • ZERO WHEELS`) glued directly above monumental Warm Cream condensed display
 *     title (`FLOATING` / `AT 600 KM/H`).
 *   - ONE restrained architectural Warm Cream engineering caliper (`10 CM` / `AIR GAP`) with
 *     clean vertical sightline pinned directly onto the levitating train belly, keeping Mount Fuji
 *     and YouTube's bottom-right 140x44px duration pill 100% unobstructed at 320px mobile scale!
 */
export const Ep13ThumbnailA_Collage: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#14345A", overflow: "hidden" }}>
      {/* 1. Full-Bleed Bright Daylight 35mm Documentary Photograph of L0 SCMaglev + Mount Fuji */}
      <Img
        src={staticFile("media/ep13/ep13_thumb_hero.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* 2. Localized Upper-Left Daylight Sky Readability Gradient (keeps train & Fuji luminous!) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            "radial-gradient(ellipse at 22% 24%, rgba(10, 26, 52, 0.56) 0%, rgba(14, 42, 77, 0.24) 44%, rgba(14, 42, 77, 0.0) 72%)",
            "linear-gradient(180deg, rgba(10, 24, 46, 0.28) 0%, rgba(10, 24, 46, 0.0) 38%)",
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {/* 3. ONE Restrained Engineering Visual Cue: Physically accurate 10 CM AIR GAP caliper pinned at train hover seam */}
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <g opacity="0.99">
          {/* Compact physical vertical gap caliper right at the hover seam under the white L0 skirt */}
          <line x1="646" y1="494" x2="646" y2="520" stroke={EDITORIAL.paperWarm} strokeWidth="3.2" />
          <line x1="634" y1="494" x2="658" y2="494" stroke={EDITORIAL.paperWarm} strokeWidth="3.0" />
          <line x1="634" y1="520" x2="658" y2="520" stroke={EDITORIAL.paperWarm} strokeWidth="3.0" />
          {/* Dashed architectural leader down to crisp Blueprint Navy engineering callout tag */}
          <line x1="646" y1="520" x2="646" y2="556" stroke={EDITORIAL.paperWarm} strokeWidth="2.6" strokeDasharray="5 4" />
          <circle cx="646" cy="507" r="4.5" fill={EDITORIAL.paperWarm} stroke={EDITORIAL.blueprintNavy} strokeWidth="2" />

          {/* Solid Blueprint Navy 3-color brand pill guaranteeing razor-sharp 320px mobile legibility */}
          <rect
            x="522"
            y="556"
            width="248"
            height="96"
            rx="4"
            fill="rgba(14, 42, 77, 0.94)"
            stroke={EDITORIAL.paperWarm}
            strokeWidth="2.6"
            style={{ filter: "drop-shadow(0 10px 24px rgba(0,0,0,0.78))" }}
          />
          <text
            x="646"
            y="610"
            fill={EDITORIAL.paperWarm}
            fontFamily={FONTS.condensed}
            fontSize="54"
            fontWeight="700"
            letterSpacing="0.8"
            textAnchor="middle"
          >
            10 CM
          </text>
          <text
            x="646"
            y="638"
            fill={EDITORIAL.paperWarm}
            fontFamily={FONTS.mono}
            fontSize="20"
            fontWeight="700"
            letterSpacing="2.4"
            textAnchor="middle"
          >
            AIR GAP
          </text>
        </g>
      </svg>

      {/* 4. Unified Tight Upper-Left 2-Tier Editorial Lockup cleanly seated in bright cobalt sky */}
      <div
        style={{
          position: "absolute",
          left: 42,
          top: 34,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          pointerEvents: "none",
        }}
      >
        {/* Tier 1: Organic Brushed Blueprint Navy Ribbon Glued Directly Above Monumental Title */}
        <div
          style={{
            position: "relative",
            width: 506,
            height: 56,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: -4,
            marginLeft: -8,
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
              filter: "drop-shadow(0 8px 20px rgba(0, 0, 0, 0.72))",
            }}
          />
          <span
            style={{
              position: "relative",
              fontFamily: FONTS.display,
              fontSize: 20.5,
              fontWeight: 700,
              letterSpacing: 2.1,
              color: EDITORIAL.paperWarm,
              textTransform: "uppercase",
              textShadow: "0 2px 8px rgba(0, 0, 0, 0.55)",
              whiteSpace: "nowrap",
            }}
          >
            ZERO WHEELS • ZERO TRACK POWER
          </span>
        </div>

        {/* Tier 2: Monumental Warm Archival Cream Display Title */}
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 122,
            fontWeight: 700,
            lineHeight: 0.87,
            letterSpacing: -1.5,
            color: EDITORIAL.paperWarm,
            textTransform: "uppercase",
            textShadow:
              "0 8px 26px rgba(10, 20, 36, 0.92), 0 3px 10px rgba(10, 20, 36, 0.96)",
            marginTop: 6,
          }}
        >
          FLOATING
          <br />
          AT 600 KM/H
        </div>
      </div>
    </AbsoluteFill>
  );
};
