import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Ep14 Official Bespoke Thumbnail — Full-Bleed Sunlit Geothermal Drilling Rig & 20 KM Depth Caliper (1280x720).
 *
 * Strictly locked to Blueprint Earth's solid 3-color editorial brand DNA:
 *   - Blueprint Navy (#0E2A4D)
 *   - Pitch Black (#111318)
 *   - Warm Archival Cream (#F2EDE4)
 *
 * Craft invariants:
 *   - Untouched full-bleed bright daylight 35mm documentary photograph (`ep14_thumb_hero.jpg`):
 *     sunlit geothermal drilling derrick towering on the right with billowing white steam plumes
 *     and pure cloudless cobalt sky filling the entire upper-left 55%.
 *   - Zero dark-murk full-frame wash! Only a localized upper-left cobalt-navy contrast lift
 *     behind the tight 2-tier editorial lockup (`NO DRILL BITS` brushed Navy ribbon glued above
 *     monumental Warm Cream `VAPORIZING` / `20 KM OF ROCK`).
 *   - ONE restrained architectural Warm Cream depth caliper (`20 KM ↓` / `500°C`) descending
 *     cleanly beside the derrick into the dark basalt crust, staying 100% clear of the derrick
 *     silhouette and YouTube's bottom-right 140x44px duration pill at 320px mobile scale.
 */
export const Ep14ThumbnailA_Collage: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#14345A", overflow: "hidden" }}>
      {/* 1. Full-Bleed Sunlit 35mm Geothermal Drilling Rig Photograph */}
      <Img
        src={staticFile("media/ep14/ep14_thumb_hero.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* 2. Localized Upper-Left Daylight Sky Readability Gradient (keeps derrick & steam crisp!) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            "radial-gradient(ellipse at 24% 26%, rgba(10, 26, 52, 0.56) 0%, rgba(14, 42, 77, 0.22) 48%, rgba(14, 42, 77, 0.0) 76%)",
            "linear-gradient(180deg, rgba(10, 24, 46, 0.24) 0%, rgba(10, 24, 46, 0.0) 36%)",
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {/* 3. ONE Restrained Architectural Depth Caliper: 20 KM ↓ / 500°C descending into the basalt crust */}
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <g opacity="0.99">
          {/* Vertical architectural borehole depth sightline anchored directly on the basalt rig-base datum */}
          <line x1="654" y1="526" x2="654" y2="672" stroke={EDITORIAL.paperWarm} strokeWidth="3.2" strokeDasharray="7 5" />
          <line x1="638" y1="526" x2="670" y2="526" stroke={EDITORIAL.paperWarm} strokeWidth="3.2" />
          {/* Crisp downward arrowhead pointing straight into Earth's crust */}
          <polygon points="654,688 642,664 666,664" fill={EDITORIAL.paperWarm} />
          <circle cx="654" cy="526" r="5.5" fill={EDITORIAL.paperWarm} stroke={EDITORIAL.blueprintNavy} strokeWidth="2.2" />

          {/* Clean Blueprint Navy 3-color brand pill readable at 320px mobile */}
          <rect
            x="384"
            y="534"
            width="246"
            height="104"
            rx="4"
            fill="rgba(14, 42, 77, 0.94)"
            stroke={EDITORIAL.paperWarm}
            strokeWidth="2.8"
            style={{ filter: "drop-shadow(0 10px 24px rgba(0,0,0,0.78))" }}
          />
          <line x1="630" y1="586" x2="654" y2="586" stroke={EDITORIAL.paperWarm} strokeWidth="2.8" />
          <text
            x="507"
            y="590"
            fill={EDITORIAL.paperWarm}
            fontFamily={FONTS.condensed}
            fontSize="56"
            fontWeight="700"
            letterSpacing="0.8"
            textAnchor="middle"
          >
            20 KM ↓
          </text>
          <text
            x="507"
            y="622"
            fill={EDITORIAL.paperWarm}
            fontFamily={FONTS.mono}
            fontSize="21"
            fontWeight="700"
            letterSpacing="2.2"
            textAnchor="middle"
          >
            500°C GRANITE
          </text>
        </g>
      </svg>

      {/* 4. Unified Tight Upper-Left 2-Tier Editorial Lockup seated cleanly in cloudless cobalt sky */}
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
            width: 470,
            height: 58,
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
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 2.4,
              color: EDITORIAL.paperWarm,
              textTransform: "uppercase",
              textShadow: "0 2px 8px rgba(0, 0, 0, 0.55)",
              whiteSpace: "nowrap",
            }}
          >
            NO DRILL BITS • 1 MW BEAM
          </span>
        </div>

        {/* Tier 2: Monumental Warm Archival Cream Display Title */}
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 118,
            fontWeight: 700,
            lineHeight: 0.87,
            letterSpacing: -1.4,
            color: EDITORIAL.paperWarm,
            textTransform: "uppercase",
            textShadow:
              "0 8px 26px rgba(10, 20, 36, 0.92), 0 3px 10px rgba(10, 20, 36, 0.96)",
            marginTop: 6,
          }}
        >
          VAPORIZING
          <br />
          20 KM OF ROCK
        </div>
      </div>
    </AbsoluteFill>
  );
};
