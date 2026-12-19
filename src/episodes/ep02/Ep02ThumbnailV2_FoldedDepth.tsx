import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Ep02 Official Thumbnail — Archetype V2.2 (35mm Photojournalistic Folded Depth Poster, 1280x720).
 * Alternates with Ep01 & Ep03 (V3.2 Torn Blueprint) per Blueprint Earth's anti-monotony channel system.
 * Unified 35mm Tri-X monochrome photograph of a towering Neopanamax container ship rising uphill
 * inside the Panama Canal locks above massive steel miter gates & spilling culvert water — ZERO pasted CG cutouts.
 * Colossal Blueprint Navy (#0E2A4D) "ZERO PUMPS" multiply-fused into the overcast storm sky BEHIND the ship,
 * anchored by an organic fractal hand-torn cream deckle edge + solid Blueprint Navy bar + folded poster creases.
 */
export const Ep02ThumbnailV2_FoldedDepth: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#D8D5CE", overflow: "hidden" }}>
      {/* 1. Unified Authentic 35mm Tri-X Panama Canal Lock & Container Ship Photograph (100% Untouched Original Frame!) */}
      <Img
        src={staticFile("media/ep02/ep02_v2_panama_full.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "contrast(1.06)",
        }}
      />

      {/* Subtle Warm Cream Paper Tint Over Upper Overcast Sky */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(180deg, rgba(242,237,228,0.22) 0%, rgba(242,237,228,0.06) 52%, transparent 72%)",
          mixBlendMode: "multiply",
          pointerEvents: "none",
        }}
      />

      {/* Subtle Vintage Newspaper Micro-Sliver at Top-Left Margin */}
      <div
        style={{
          position: "absolute",
          left: 26,
          top: 16,
          width: 218,
          fontFamily: FONTS.serif,
          fontSize: 11.5,
          lineHeight: 1.34,
          color: EDITORIAL.paperInk,
          opacity: 0.58,
          pointerEvents: "none",
        }}
      >
        Every ship climbs 26 meters above both oceans using rainwater alone.
      </div>

      {/* 2. Monumental Depth-Layered Typography Multiply-Fused Into Sky BEHIND Container Ship & Lock Walls */}
      <div
        style={{
          position: "absolute",
          top: 8,
          left: 34,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: 1005,
          pointerEvents: "none",
        }}
      >
        {/* Crisp Pitch-Black Editorial Serif Kicker Above Giant Letters */}
        <div
          style={{
            fontFamily: FONTS.serif,
            fontSize: 32,
            fontWeight: 700,
            letterSpacing: 0.3,
            color: EDITORIAL.paperInk,
            marginBottom: -8,
            zIndex: 2,
          }}
        >
          Lifting 100,000 Tons Uphill With
        </div>

        {/* Colossal Blueprint Navy Condensed Letters Slicing Cleanly Above & Behind Container Stack */}
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 204,
            fontWeight: 700,
            lineHeight: 0.88,
            letterSpacing: -5,
            textTransform: "uppercase",
            color: EDITORIAL.blueprintNavy,
            mixBlendMode: "multiply",
            opacity: 0.92,
            userSelect: "none",
            whiteSpace: "nowrap",
          }}
        >
          ZERO PUMPS
        </div>
      </div>

      {/* 3. Exact Same Photograph's Surgical Foreground Matte (100% Untouched Original Frame!) */}
      <Img
        src={staticFile("media/ep02/ep02_v2_panama_fg.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "contrast(1.06)",
          pointerEvents: "none",
        }}
      />

      {/* 4. Organic Multi-Octave Hand-Torn Cream Paper Edge + Solid Blueprint Navy Lower Band */}
      <Img
        src={staticFile("media/ep01_thumbs/v2_torn_paper_band.png")}
        style={{
          position: "absolute",
          left: 0,
          bottom: -24,
          width: 1280,
          height: 196,
          pointerEvents: "none",
        }}
      />

      {/* Crisp Editorial Spec Strip Safely Left-of-Center (100% clear of YouTube bottom-right 8:32 pill!) */}
      <div
        style={{
          position: "absolute",
          left: 40,
          bottom: 18,
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontFamily: FONTS.mono,
          fontSize: 17,
          fontWeight: 700,
          letterSpacing: 2.2,
          color: EDITORIAL.paperWarm,
        }}
      >
        <span
          style={{
            backgroundColor: EDITORIAL.paperWarm,
            color: EDITORIAL.blueprintNavy,
            padding: "4px 13px",
            letterSpacing: 2.5,
          }}
        >
          BLUEPRINT EARTH
        </span>
        <span>+26M ELEVATION</span>
        <span style={{ opacity: 0.45 }}>//</span>
        <span>200M LITERS</span>
        <span style={{ opacity: 0.45 }}>//</span>
        <span>100% GRAVITY</span>
      </div>

      {/* 5. Physical Folded Poster Cross-Crease, Ink Scuffs & 35mm Grain Unifier */}
      <Img
        src={staticFile("media/ep01_thumbs/folded_poster_overlay.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          mixBlendMode: "overlay",
          opacity: 0.36,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(ellipse at 50% 48%, transparent 62%, rgba(10,14,22,0.28) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
