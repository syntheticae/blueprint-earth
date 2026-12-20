import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Ep12 Official Bespoke Thumbnail — Full-Bleed Storm Suspension Megabridge (1280x720).
 *
 * Strictly locked to Blueprint Earth's solid 3-color editorial brand DNA:
 *   - Blueprint Navy (#0E2A4D)
 *   - Pitch Black (#111318)
 *   - Warm Archival Cream (#F2EDE4)
 *
 * Craft invariants:
 *   - Untouched full-bleed 35mm architectural storm photograph (`ep12_thumb_hero.jpg`): monumental
 *     2-kilometer steel suspension bridge pylon & catenary span on the right 55%, sweeping brooding
 *     Blueprint-Navy storm clouds occupying the entire left 45% negative space.
 *   - Unified tight 2-tier upper-left editorial lockup glued with organic brushed Blueprint Navy
 *     ribbon (`public/media/ep01_thumbs/navy_brush_ribbon.png`): `300 KM/H TYPHOON PROOF` directly
 *     above monumental Warm Cream display title `WHY IT` / `WON'T SNAP` — leaving the bridge tower
 *     AND bottom-right 140x44px YouTube duration pill 100% unobstructed at 320px!
 *   - ONE restrained architectural engineering visual cue: Warm Cream span/wind caliper (`2,023 M` /
 *     `300 KM/H WIND`) anchored in upper storm sky with crisp dashed sightline pinned directly onto
 *     the top main-cable tower saddle `(876, 128)`.
 */
export const Ep12ThumbnailA_Collage: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#070C14", overflow: "hidden" }}>
      {/* 1. Full-Bleed 35mm Documentary Storm Photograph of 2-Kilometer Suspension Megabridge */}
      <Img
        src={staticFile("media/ep12/ep12_thumb_hero.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* 2. Restrained Blueprint Navy & Pitch-Black Left Atmospheric Scrim preserving steel tower detail */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            "linear-gradient(90deg, rgba(6, 11, 20, 0.78) 0%, rgba(14, 42, 77, 0.24) 48%, rgba(6, 11, 20, 0.12) 100%)",
            "radial-gradient(ellipse at 72% 48%, transparent 34%, rgba(5, 9, 16, 0.46) 100%)",
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {/* 3. ONE Restrained Engineering Visual Cue: Warm Cream Span & Wind Caliper pinned to Tower Saddle */}
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <radialGradient id="ep12CaliperShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#060A12" stopOpacity="0.86" />
            <stop offset="68%" stopColor="#060A12" stopOpacity="0.44" />
            <stop offset="100%" stopColor="#060A12" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g opacity="0.98">
          <ellipse cx="700" cy="144" rx="170" ry="82" fill="url(#ep12CaliperShadow)" />
          {/* Sightline tether pointing directly onto the colossal tower top cable saddle (876, 128) */}
          <line x1="802" y1="138" x2="872" y2="128" stroke={EDITORIAL.paperWarm} strokeWidth="2.6" strokeDasharray="7 5" />
          <circle cx="876" cy="128" r="6" fill={EDITORIAL.paperWarm} />

          {/* Accurate horizontal span dimension bracket (←————→) for 2,023 M horizontal main span */}
          <line x1="582" y1="90" x2="792" y2="90" stroke={EDITORIAL.paperWarm} strokeWidth="3.0" />
          <line x1="582" y1="78" x2="582" y2="102" stroke={EDITORIAL.paperWarm} strokeWidth="3.0" />
          <line x1="792" y1="78" x2="792" y2="102" stroke={EDITORIAL.paperWarm} strokeWidth="3.0" />
          <polygon points="584,90 600,83 600,97" fill={EDITORIAL.paperWarm} />
          <polygon points="790,90 774,83 774,97" fill={EDITORIAL.paperWarm} />

          <text
            x="687"
            y="156"
            fill={EDITORIAL.paperWarm}
            fontFamily={FONTS.condensed}
            fontSize="62"
            fontWeight="700"
            letterSpacing="0.5"
            textAnchor="middle"
            style={{ filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.96))" }}
          >
            2,023 M
          </text>
          <text
            x="687"
            y="188"
            fill={EDITORIAL.paperWarm}
            fontFamily={FONTS.mono}
            fontSize="18.5"
            fontWeight="700"
            letterSpacing="2.2"
            textAnchor="middle"
            style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.96))" }}
          >
            WORLD RECORD SPAN
          </text>
        </g>
      </svg>

      {/* 4. Unified Tight Left 2-Tier Editorial Lockup cleanly seated inside sweeping storm sky negative space */}
      <div
        style={{
          position: "absolute",
          left: 42,
          top: 136,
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
            width: 446,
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
              filter: "drop-shadow(0 8px 20px rgba(0, 0, 0, 0.80))",
            }}
          />
          <span
            style={{
              position: "relative",
              fontFamily: FONTS.display,
              fontSize: 21,
              fontWeight: 700,
              letterSpacing: 2.3,
              color: EDITORIAL.paperWarm,
              textTransform: "uppercase",
              textShadow: "0 2px 8px rgba(0, 0, 0, 0.55)",
              whiteSpace: "nowrap",
            }}
          >
            300 KM/H TYPHOON PROOF
          </span>
        </div>

        {/* Tier 2: Monumental Bold Condensed Warm Cream Display Headline */}
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 108,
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
          <div>WON&apos;T SNAP</div>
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
