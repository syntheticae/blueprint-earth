import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Ep10 Official Bespoke Thumbnail — Full-Bleed Lunar Sunset Solar Array & Crescent Earth (1280x720).
 *
 * Strictly locked to Blueprint Earth's solid 3-color editorial brand DNA:
 *   - Blueprint Navy (#0E2A4D)
 *   - Pitch Black (#111318)
 *   - Warm Archival Cream (#F2EDE4)
 *
 * Craft invariants:
 *   - Untouched full-bleed 35mm documentary photograph (`ep10_thumb_hero.jpg`): lone solar wing on
 *     rugged lunar regolith (right-center) + glowing blue crescent Earth on distant horizon (left) +
 *     vast pitch-black lunar sky (upper-left) — ZERO edge-pad, ZERO rigid CSS boxes, ZERO neon circus.
 *   - Unified tight 2-tier upper-left editorial lockup glued with organic brushed Blueprint Navy ribbon
 *     (`public/media/ep01_thumbs/navy_brush_ribbon.png`): `354 HOURS AT -180°C` directly above
 *     monumental Warm Cream display title `WHY SOLAR` / `FAILS HERE` — leaving the solar array,
 *     crescent Earth, AND bottom-right 140x44px YouTube duration pill 100% unobstructed at 320px!
 *   - ONE restrained architectural engineering visual cue: Warm Cream vertical thermal caliper
 *     (`-180°C ↓` / `• 0 WATTS`) anchored cleanly to the top-right edge of the frosted solar sail.
 */
export const Ep10ThumbnailA_Collage: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#06080D", overflow: "hidden" }}>
      {/* 1. Full-Bleed 35mm Documentary Photograph of the Frosted Lunar Solar Wing & Crescent Earth */}
      <Img
        src={staticFile("media/ep10/ep10_thumb_hero.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* 2. Restrained Blueprint Navy & Pitch-Black Atmospheric Scrim preserving solar highlights & crescent Earth */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            "linear-gradient(90deg, rgba(6, 10, 18, 0.72) 0%, rgba(14, 42, 77, 0.22) 48%, rgba(6, 10, 18, 0.14) 100%)",
            "radial-gradient(ellipse at 72% 48%, transparent 34%, rgba(6, 10, 18, 0.50) 100%)",
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {/* 3. ONE Restrained Engineering Visual Cue: Architectural Warm Cream Lunar-Night Thermal Caliper */}
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <radialGradient id="ep10ThermalShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#06080D" stopOpacity="0.86" />
            <stop offset="68%" stopColor="#06080D" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#06080D" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g opacity="0.97" transform="translate(-16, 0)">
          <ellipse cx="1115" cy="186" rx="185" ry="96" fill="url(#ep10ThermalShadow)" />
          {/* Sightline tether pointing directly onto top-right corner of the frosted lunar solar sail */}
          <line x1="1032" y1="184" x2="964" y2="218" stroke={EDITORIAL.paperWarm} strokeWidth="2.4" strokeDasharray="7 5" />
          <circle cx="962" cy="219" r="5.5" fill={EDITORIAL.paperWarm} />

          {/* Vertical thermal drop bar */}
          <line x1="1032" y1="106" x2="1032" y2="256" stroke={EDITORIAL.paperWarm} strokeWidth="3.2" />
          <line x1="1014" y1="106" x2="1050" y2="106" stroke={EDITORIAL.paperWarm} strokeWidth="3.2" />
          <line x1="1014" y1="256" x2="1050" y2="256" stroke={EDITORIAL.paperWarm} strokeWidth="3.2" />
          <polygon points="1032,254 1023,234 1041,234" fill={EDITORIAL.paperWarm} />

          <text
            x="1056"
            y="188"
            fill={EDITORIAL.paperWarm}
            fontFamily={FONTS.condensed}
            fontSize="60"
            fontWeight="700"
            letterSpacing="0.5"
            textAnchor="start"
            style={{ filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.96))" }}
          >
            -180°C
          </text>
          <text
            x="1058"
            y="224"
            fill={EDITORIAL.paperWarm}
            fontFamily={FONTS.mono}
            fontSize="21"
            fontWeight="700"
            letterSpacing="2.2"
            textAnchor="start"
            style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.96))" }}
          >
            • 0 WATTS
          </text>
        </g>
      </svg>

      {/* 4. Unified Tight Upper-Left 2-Tier Editorial Lockup
             (Framed cleanly inside pitch-black lunar sky; >500px clear of bottom-right 140x44px YouTube pill!) */}
      <div
        style={{
          position: "absolute",
          left: 58,
          top: 54,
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
            width: 525,
            height: 60,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: -4,
            marginLeft: -10,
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
            14 DAYS OF DARKNESS
          </span>
        </div>

        {/* Tier 2: Monumental Bold Condensed Warm Cream Display Headline */}
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 138,
            fontWeight: 700,
            lineHeight: 0.86,
            letterSpacing: -2,
            textTransform: "uppercase",
            color: EDITORIAL.paperWarm,
            textShadow: "0 14px 42px rgba(0, 0, 0, 0.98), 0 3px 10px rgba(0, 0, 0, 0.92)",
            zIndex: 2,
          }}
        >
          <div>WHY SOLAR</div>
          <div>FAILS HERE</div>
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
