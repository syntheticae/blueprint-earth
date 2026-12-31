import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Ep11 Official Bespoke Thumbnail — Full-Bleed Jet Engine High-Pressure Turbine Core (1280x720).
 *
 * Strictly locked to Blueprint Earth's solid 3-color editorial brand DNA:
 *   - Blueprint Navy (#0E2A4D)
 *   - Pitch Black (#111318)
 *   - Warm Archival Cream (#F2EDE4)
 *
 * Craft invariants:
 *   - Untouched full-bleed 35mm documentary photograph (`ep11_thumb_hero.jpg`): monumental raw titanium
 *     & nickel turbofan rotor assembly right-of-center with subtle glowing internal combustor shimmer
 *     and deep pitch-black hangar void on the entire left 42% — ZERO edge-pad, ZERO rigid CSS boxes,
 *     ZERO neon yellow/red/cyan circus.
 *   - Unified tight 2-tier upper-left editorial lockup glued with organic brushed Blueprint Navy ribbon
 *     (`public/media/ep01_thumbs/navy_brush_ribbon.png`): `300°C ABOVE MELTING` directly above
 *     monumental Warm Cream display title `WHY IT` / `WON'T MELT` — leaving the turbine blades AND
 *     bottom-right 140x44px YouTube duration pill 100% unobstructed at 320px!
 *   - ONE restrained architectural engineering visual cue: Warm Cream thermal & centrifugal caliper
 *     (`1,700°C` / `• 18T PULL`) upper-right tethered cleanly onto the turbine core shroud rim.
 */
export const Ep11ThumbnailA_Collage: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#06080D", overflow: "hidden" }}>
      {/* 1. Full-Bleed 35mm Documentary Photograph of Jet Engine Turbine Rotor Assembly */}
      <Img
        src={staticFile("media/ep11/ep11_thumb_hero.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* 2. Restrained Blueprint Navy & Pitch-Black Atmospheric Scrim preserving brushed titanium highlights */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            "linear-gradient(90deg, rgba(6, 10, 18, 0.78) 0%, rgba(14, 42, 77, 0.20) 46%, rgba(6, 10, 18, 0.14) 100%)",
            "radial-gradient(ellipse at 68% 50%, transparent 36%, rgba(6, 10, 18, 0.48) 100%)",
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {/* 3. ONE Restrained Engineering Visual Cue: Architectural Warm Cream Core-Heat & Load Caliper */}
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <radialGradient id="ep11ThermalShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#06080D" stopOpacity="0.88" />
            <stop offset="68%" stopColor="#06080D" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#06080D" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g opacity="0.98">
          <ellipse cx="1095" cy="148" rx="192" ry="96" fill="url(#ep11ThermalShadow)" />
          {/* Sightline tether pointing directly into the glowing amber combustor core (944, 349) */}
          <line x1="1008" y1="158" x2="946" y2="345" stroke={EDITORIAL.paperWarm} strokeWidth="2.4" strokeDasharray="7 5" />
          <circle cx="944" cy="349" r="6" fill={EDITORIAL.paperWarm} />

          {/* Vertical thermal rise bar */}
          <line x1="1008" y1="74" x2="1008" y2="216" stroke={EDITORIAL.paperWarm} strokeWidth="3.2" />
          <line x1="990" y1="74" x2="1026" y2="74" stroke={EDITORIAL.paperWarm} strokeWidth="3.2" />
          <line x1="990" y1="216" x2="1026" y2="216" stroke={EDITORIAL.paperWarm} strokeWidth="3.2" />
          <polygon points="1008,76 999,96 1017,96" fill={EDITORIAL.paperWarm} />

          <text
            x="1032"
            y="148"
            fill={EDITORIAL.paperWarm}
            fontFamily={FONTS.condensed}
            fontSize="60"
            fontWeight="700"
            letterSpacing="0.5"
            textAnchor="start"
            style={{ filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.96))" }}
          >
            1,700°C
          </text>
          <text
            x="1034"
            y="184"
            fill={EDITORIAL.paperWarm}
            fontFamily={FONTS.mono}
            fontSize="21"
            fontWeight="700"
            letterSpacing="2.0"
            textAnchor="start"
            style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.96))" }}
          >
            18-TON PULL
          </text>
        </g>
      </svg>

      {/* 4. Unified Tight Left 2-Tier Editorial Lockup
             (Anchored cleanly in the pitch-black left hangar void with generous clearance from turbine blades & YouTube bottom-right pill!) */}
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 120,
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
            width: 416,
            height: 54,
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
              filter: "drop-shadow(0 8px 20px rgba(0, 0, 0, 0.80))",
            }}
          />
          <span
            style={{
              position: "relative",
              fontFamily: FONTS.display,
              fontSize: 21.5,
              fontWeight: 700,
              letterSpacing: 2.5,
              color: EDITORIAL.paperWarm,
              textTransform: "uppercase",
              textShadow: "0 2px 8px rgba(0, 0, 0, 0.55)",
              whiteSpace: "nowrap",
            }}
          >
            300°C ABOVE MELTING
          </span>
        </div>

        {/* Tier 2: Monumental Bold Condensed Warm Cream Display Headline */}
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 106,
            fontWeight: 700,
            lineHeight: 0.87,
            letterSpacing: -1.8,
            textTransform: "uppercase",
            color: EDITORIAL.paperWarm,
            textShadow: "0 14px 42px rgba(0, 0, 0, 0.98), 0 3px 10px rgba(0, 0, 0, 0.92)",
            zIndex: 2,
          }}
        >
          <div>WHY IT</div>
          <div>WON&apos;T MELT</div>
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
