import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Ep01 Thumbnail Concept V2.2 — Folded Poster Torn-Paper Depth Cinema (1280x720).
 * Unified 35mm Tri-X photojournalistic maritime plate (weathered cable-laying ship stern +
 * massive plunging armored submarine cable entering churning North Atlantic waves — ZERO pasted CG cutouts!).
 * Monumental Blueprint Navy (#0E2A4D) "8KM DEEP" multiply-fused into the real pale overcast storm sky
 * directly BEHIND the gantry crane & ship silhouette (Alexander 1917 x WORSE craft),
 * anchored by an organic fractal hand-torn cream deckle edge + Blueprint Navy bottom bar + folded poster creases.
 */
export const Ep01ThumbV2_FoldedDepth: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#D8D5CE", overflow: "hidden" }}>
      {/* 1. Full Untouched Authentic 35mm Tri-X Cable Ship + Plunging Armored Cable Photograph */}
      <Img
        src={staticFile("media/ep01_thumbs/v2_real_ship_cable_full.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "contrast(1.06)",
        }}
      />

      {/* Subtle Warm Cream Paper Tint Over Upper Overcast Sky (unifies with Blueprint Earth cream DNA) */}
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

      {/* Subtle Vintage Newspaper Micro-Sliver at Top-Left Margin (WORSE documentary print touch) */}
      <div
        style={{
          position: "absolute",
          left: 26,
          top: 20,
          width: 250,
          fontFamily: FONTS.serif,
          fontSize: 12.5,
          lineHeight: 1.38,
          color: EDITORIAL.paperInk,
          opacity: 0.62,
          pointerEvents: "none",
        }}
      >
        99% of intercontinental data and $10 trillion daily never touch a satellite in space.
      </div>

      {/* 2. Monumental Depth-Layered Typography Multiply-Fused Into Sky BEHIND Real Ship & Crane! */}
      <div
        style={{
          position: "absolute",
          top: 26,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          pointerEvents: "none",
        }}
      >
        {/* Crisp Pitch-Black Editorial Serif Kicker Above Giant Letters */}
        <div
          style={{
            fontFamily: FONTS.serif,
            fontSize: 42,
            fontWeight: 700,
            letterSpacing: 0.4,
            color: EDITORIAL.paperInk,
            marginBottom: -12,
            zIndex: 2,
          }}
        >
          99% of the Internet is
        </div>

        {/* Colossal Blueprint Navy Print Letters Multiply-Fused Into Real Storm Clouds Behind Gantry */}
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 292,
            fontWeight: 700,
            lineHeight: 0.85,
            letterSpacing: -7,
            textTransform: "uppercase",
            color: EDITORIAL.blueprintNavy,
            mixBlendMode: "multiply",
            opacity: 0.92,
            userSelect: "none",
          }}
        >
          8KM DEEP
        </div>
      </div>

      {/* 3. Exact Same Photograph's Foreground Matte (Gantry A-Frame, Crewman, Hull, Plunging Cable & Ocean) */}
      <Img
        src={staticFile("media/ep01_thumbs/v2_ship_cable_fg.png")}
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

      {/* 4. Organic Multi-Octave Hand-Torn Cream Paper Edge + Solid Blueprint Navy Lower Band
             Shifted down slightly so the plunging armored cable splashing into waves stays 100% clear! */}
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

      {/* Crisp Editorial Spec Strip Safely Left-of-Center (100% clear of YouTube bottom-right timestamp!) */}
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
        <span>17MM ARMORED GLASS</span>
        <span style={{ opacity: 0.45 }}>//</span>
        <span>800 ATM</span>
        <span style={{ opacity: 0.45 }}>//</span>
        <span>$10T DAILY</span>
      </div>

      {/* 5. Physical Folded Poster Cross-Crease, Ink Scuffs & 35mm Film Grain Unifier */}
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
