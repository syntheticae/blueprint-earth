import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Ep02 Official Thumbnail — Full-Bleed Architectural 35mm Canal Poster (1280x720).
 * Zero paper grunge, zero torn paper band, zero folded creases, zero serif clutter.
 * 100% full-bleed gritty 35mm Tri-X Panama Canal lock & towering Neopanamax container ship,
 * colossal Deep Blueprint Navy (#0E2A4D) "ZERO PUMPS" sky-masked behind the ship & lock walls,
 * and bold clean uppercase subline anchored cleanly below over the dark lower lock gates/water.
 */
export const Ep02ThumbnailV2_FoldedDepth: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0E14", overflow: "hidden" }}>
      {/* 1. Full-Bleed 100% Untouched 35mm Tri-X Panama Canal Lock & Container Ship Photograph */}
      <Img
        src={staticFile("media/ep02/ep02_v2_panama_full.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "contrast(1.08)",
        }}
      />

      {/* Subtle Warm Cream Architectural Tint Only on Pale Overcast Sky */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(180deg, rgba(242,237,228,0.18) 0%, rgba(242,237,228,0.04) 48%, transparent 65%)",
          mixBlendMode: "multiply",
          pointerEvents: "none",
        }}
      />

      {/* 2. Colossal Blueprint Navy "ZERO PUMPS" Multiply-Fused Into Overcast Sky BEHIND Ship & Walls */}
      <div
        style={{
          position: "absolute",
          top: 12,
          left: 34,
          width: 1020,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 218,
            fontWeight: 700,
            lineHeight: 0.86,
            letterSpacing: -5,
            textTransform: "uppercase",
            color: EDITORIAL.blueprintNavy,
            mixBlendMode: "multiply",
            opacity: 0.94,
            userSelect: "none",
            whiteSpace: "nowrap",
          }}
        >
          ZERO PUMPS
        </div>
      </div>

      {/* 3. Exact Same Photograph's Surgical Foreground Matte (Container Ship, Antennas, Concrete Lock Walls & Water) */}
      <Img
        src={staticFile("media/ep02/ep02_v2_panama_fg.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "contrast(1.08)",
          pointerEvents: "none",
        }}
      />

      {/* Subtle Bottom Dark Depth Scrim So Bold Subline Below Reads Effortlessly on Mobile */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 210,
          backgroundImage:
            "linear-gradient(180deg, rgba(8,12,20,0) 0%, rgba(8,12,20,0.68) 62%, rgba(6,10,16,0.92) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* 4. Bold Clean Subline Placed Below "ZERO PUMPS" Over Dark Lower Canal Basin (100% clear of 8:32 badge!) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 34,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          pointerEvents: "none",
        }}
      >
        {/* Solid Blueprint Navy High-Contrast Anchor Strip with Ultra-Bold Warm Cream Type */}
        <div
          style={{
            backgroundColor: EDITORIAL.blueprintNavy,
            borderTop: `2.5px solid ${EDITORIAL.paperWarm}`,
            padding: "10px 30px 11px 30px",
            boxShadow: "0 14px 34px rgba(0,0,0,0.72)",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.display,
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: 3.2,
              lineHeight: 1.0,
              color: EDITORIAL.paperWarm,
              textTransform: "uppercase",
              display: "block",
            }}
          >
            LIFTING 100,000 TONS 26M UPHILL
          </span>
        </div>
      </div>

      {/* Subtle Cinema Edge Framing Vignette (Zero paper grunge / zero fold creases) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(ellipse at 50% 48%, transparent 64%, rgba(6,10,16,0.32) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
