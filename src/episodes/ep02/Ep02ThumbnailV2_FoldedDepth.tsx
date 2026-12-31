import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Ep02 Official Thumbnail — Full-Bleed Architectural 35mm Canal Poster (1280x720).
 * Zero paper grunge, zero torn bottom band, zero disconnected bottom bar.
 * Unified tight typography lockup at top-left/center: colossal sky-masked Blueprint Navy "ZERO PUMPS"
 * behind the towering Neopanamax container ship, with an organic brushed Blueprint Navy ribbon
 * "LIFTING 100,000 TONS" glued directly underneath "ZERO", plus a crisp vertical "+26M" elevation
 * arrow on the dark lock wall demonstrating the massive gravity lift above the lower canal basin.
 */
export const Ep02ThumbnailV2_FoldedDepth: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080D16", overflow: "hidden" }}>
      {/* 1. Full-Bleed 35mm Tri-X Panama Canal Lock & Towering Container Ship Photograph */}
      <Img
        src={staticFile("media/ep02/ep02_v2_panama_full.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "contrast(1.16) brightness(0.96)",
        }}
      />

      {/* Subtle Warm Cream Tint on Upper Overcast Sky */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(180deg, rgba(242,237,228,0.20) 0%, rgba(242,237,228,0.04) 44%, transparent 62%)",
          mixBlendMode: "multiply",
          pointerEvents: "none",
        }}
      />

      {/* 2. Colossal Blueprint Navy "ZERO PUMPS" Multiply-Fused Into Overcast Sky BEHIND Ship & Walls */}
      <div
        style={{
          position: "absolute",
          top: 8,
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
            fontSize: 214,
            fontWeight: 700,
            lineHeight: 0.85,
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
          filter: "contrast(1.16) brightness(0.96)",
          pointerEvents: "none",
        }}
      />

      {/* Cinematic Deep Blueprint Navy Shadow Toning on Lower Lock Chamber (adds rich depth vs flat greyscale!) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(180deg, transparent 34%, rgba(14,42,77,0.34) 72%, rgba(8,18,36,0.62) 100%)",
          mixBlendMode: "multiply",
          pointerEvents: "none",
        }}
      />

      {/* 4. Tightly Glued Organic Brushed Blueprint Navy Ribbon DIRECTLY Beneath "ZERO" (Unified Lockup!) */}
      <div
        style={{
          position: "absolute",
          left: 28,
          top: 194,
          width: 486,
          height: 62,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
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
            filter: "drop-shadow(0 8px 18px rgba(0,0,0,0.42))",
          }}
        />
        <span
          style={{
            position: "relative",
            fontFamily: FONTS.display,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: 2.2,
            color: EDITORIAL.paperWarm,
            textTransform: "uppercase",
            textShadow: "0 2px 6px rgba(0,0,0,0.45)",
          }}
        >
          LIFTING 100,000 TONS
        </span>
      </div>

      {/* 5. Crisp Vertical Architectural Elevation Measurement ("+26M ↑") Bridging Lower Basin Up to Ship Hull! */}
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <filter id="ep02ArrowShadow" x="-20%" y="-10%" width="140%" height="120%">
            <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#000000" floodOpacity="0.85" />
          </filter>
        </defs>
        <g filter="url(#ep02ArrowShadow)">
          {/* Upper horizontal waterline datum aligned cleanly to elevated ship hull */}
          <line x1="518" y1="306" x2="578" y2="306" stroke={EDITORIAL.paperWarm} strokeWidth="3.5" />
          {/* Lower horizontal waterline datum aligned cleanly to dark lower lock basin */}
          <line x1="518" y1="600" x2="578" y2="600" stroke={EDITORIAL.paperWarm} strokeWidth="3.5" />
          {/* Vertical dashed architectural elevation shaft */}
          <line
            x1="548"
            y1="316"
            x2="548"
            y2="594"
            stroke={EDITORIAL.paperWarm}
            strokeWidth="3.2"
            strokeDasharray="10 7"
          />
          {/* Crisp bold upward arrowhead */}
          <polyline
            points="533,332 548,310 563,332"
            fill="none"
            stroke={EDITORIAL.paperWarm}
            strokeWidth="4.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </g>
      </svg>

      {/* Bold "+26M" Elevation Badge Anchored Cleanly Along the Vertical Elevation Shaft */}
      <div
        style={{
          position: "absolute",
          left: 562,
          top: 428,
          backgroundColor: EDITORIAL.blueprintNavy,
          border: `2px solid ${EDITORIAL.paperWarm}`,
          padding: "5px 15px 6px 15px",
          boxShadow: "0 10px 24px rgba(0,0,0,0.75)",
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 46,
            fontWeight: 700,
            lineHeight: 0.92,
            letterSpacing: 1,
            color: EDITORIAL.paperWarm,
            display: "block",
          }}
        >
          +26M
        </span>
      </div>

      {/* Subtle Cinema Vignette Framing (Zero paper grunge) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(ellipse at 54% 48%, transparent 58%, rgba(6,10,18,0.44) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
