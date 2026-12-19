import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Ep03 Official Thumbnail — Archetype V3.2 (Tactile Torn-Paper Blueprint Reveal, 1280x720).
 * Alternates with Ep02 (V2.2 35mm Folded Depth) per Blueprint Earth's anti-monotony channel system.
 * Deep woven Blueprint Navy (#0E2A4D) heavy cotton cardstock physically ripped wide open revealing
 * the pitch-dark ASML EUV optical vacuum core (laser filament hitting 500,000°C tin plasma star,
 * machined copper/titanium collector, Carl Zeiss mirror housing & crystalline silicon wafer),
 * paired with Warm Archival Cream (#F2EDE4) letterpress poster typography + tilted Pitch Black "$380M" tag.
 */
export const Ep03ThumbnailV3_TornBlueprint: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.blueprintNavy, overflow: "hidden" }}>
      {/* 1. Macro Studio Plate: Physically Ripped Deep Blueprint Navy Cotton Paper + ASML EUV Vacuum Core */}
      <Img
        src={staticFile("media/ep03/ep03_v3_torn_navy_euv.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "contrast(1.06) saturate(1.04) brightness(0.97)",
        }}
      />

      {/* Subtle Architectural Vignette Deepening Lower Cardstock for Ultra-High Mobile Headline Contrast */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            "linear-gradient(180deg, rgba(8,16,30,0.42) 0%, transparent 18%, transparent 56%, rgba(8,20,38,0.52) 100%)",
            "radial-gradient(ellipse at 50% 42%, transparent 54%, rgba(5,11,22,0.52) 100%)",
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {/* 2. Restrained Top-Center Editorial Crest */}
      <div
        style={{
          position: "absolute",
          top: 24,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div style={{ width: 28, height: 1.5, backgroundColor: EDITORIAL.paperWarm, opacity: 0.55 }} />
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: 4.5,
            color: EDITORIAL.paperWarm,
            opacity: 0.88,
            textShadow: "0 2px 10px rgba(0,0,0,0.7)",
          }}
        >
          BLUEPRINT EARTH · EP 03
        </div>
        <div style={{ width: 28, height: 1.5, backgroundColor: EDITORIAL.paperWarm, opacity: 0.55 }} />
      </div>

      {/* 3. Monumental Museum-Poster Headline Printed onto Lower Textured Blueprint Navy Stock */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 24,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div style={{ position: "relative", display: "inline-flex", flexDirection: "column", alignItems: "center" }}>
          {/* Iconic Tilted Pitch-Black Tag Perched Cleanly on Top-Left Shoulder */}
          <div
            style={{
              position: "absolute",
              left: -68,
              top: 2,
              backgroundColor: EDITORIAL.paperInk,
              color: EDITORIAL.paperWarm,
              fontFamily: FONTS.mono,
              fontSize: 21,
              fontWeight: 700,
              letterSpacing: 1.4,
              padding: "4px 13px 5px 13px",
              transform: "rotate(-13deg)",
              boxShadow: "0 8px 18px rgba(0,0,0,0.62)",
              border: "1px solid rgba(242,237,228,0.24)",
              zIndex: 4,
            }}
          >
            $380M
          </div>

          {/* Monumental Solid Warm Cream Two-Line Poster Display Title */}
          <div
            style={{
              fontFamily: FONTS.condensed,
              fontSize: 108,
              fontWeight: 700,
              lineHeight: 0.89,
              letterSpacing: 2,
              color: EDITORIAL.paperWarm,
              textTransform: "uppercase",
              textAlign: "center",
              textShadow: "0 8px 28px rgba(4,10,20,0.55)",
              opacity: 0.95,
            }}
          >
            ONLY ONE
          </div>
          <div
            style={{
              fontFamily: FONTS.condensed,
              fontSize: 114,
              fontWeight: 700,
              lineHeight: 0.89,
              letterSpacing: 3,
              color: EDITORIAL.paperWarm,
              textTransform: "uppercase",
              textAlign: "center",
              textShadow: "0 8px 28px rgba(4,10,20,0.55)",
              opacity: 0.95,
            }}
          >
            COMPANY
          </div>
        </div>

        {/* Crisp Wide-Tracked Mono Subline */}
        <div
          style={{
            marginTop: 12,
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div style={{ width: 42, height: 2, backgroundColor: EDITORIAL.paperWarm, opacity: 0.5 }} />
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: 4.8,
              color: EDITORIAL.paperWarm,
              opacity: 0.9,
              textShadow: "0 2px 12px rgba(0,0,0,0.7)",
            }}
          >
            50,000 TIN EXPLOSIONS PER SECOND
          </div>
          <div style={{ width: 42, height: 2, backgroundColor: EDITORIAL.paperWarm, opacity: 0.5 }} />
        </div>
      </div>

      {/* 4. Paper Weave Bleed-Through Pass — Bonds Warm Cream Ink Into the Real Navy Cotton Fibers! */}
      <Img
        src={staticFile("media/ep03/ep03_v3_torn_navy_euv.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          mixBlendMode: "soft-light",
          opacity: 0.22,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${staticFile("media/film_grain_256.png")})`,
          backgroundRepeat: "repeat",
          opacity: 0.065,
          mixBlendMode: "overlay",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
