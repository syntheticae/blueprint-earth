import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../design/tokens";

const BRAND_NAVY = "#0E2A4D";

/**
 * 1:1 Channel Avatar Logo Option A (1024x1024) — Blueprint Earth (Full-Bleed Architectural Blueprint Tile)
 * Deep Blueprint Navy drafting grid + giant Warm Cream BLUEPRINT + Pitch Black EARTH strip.
 * Zero globe clutter, maximum contrast in circular crops on BOTH Light Mode and Dark Mode UI.
 */
export const BlueprintLogo1x1: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND_NAVY,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Subtle architectural blueprint grid & drafting crosshairs */}
      <svg
        width={1024}
        height={1024}
        viewBox="0 0 1024 1024"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <pattern id="bp-grid-navy" width="64" height="64" patternUnits="userSpaceOnUse">
            <path
              d="M 64 0 L 0 0 0 64"
              fill="none"
              stroke="rgba(242,237,228,0.085)"
              strokeWidth="1.5"
            />
          </pattern>
        </defs>
        <rect width="1024" height="1024" fill="url(#bp-grid-navy)" />
        {/* Subtle circular drafting ring inside YouTube/FB circular mask */}
        <circle
          cx="512"
          cy="512"
          r="456"
          fill="none"
          stroke="rgba(242,237,228,0.20)"
          strokeWidth="2.5"
          strokeDasharray="12 10"
        />
        {/* Cardinal registration ticks */}
        <line x1="512" y1="36" x2="512" y2="86" stroke="rgba(242,237,228,0.40)" strokeWidth="3" />
        <line x1="512" y1="938" x2="512" y2="988" stroke="rgba(242,237,228,0.40)" strokeWidth="3" />
        <line x1="36" y1="512" x2="86" y2="512" stroke="rgba(242,237,228,0.40)" strokeWidth="3" />
        <line x1="938" y1="512" x2="988" y2="512" stroke="rgba(242,237,228,0.40)" strokeWidth="3" />
      </svg>

      {/* Pure Typography Lockup — tightly centered inside circular safe diameter */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          zIndex: 2,
          marginTop: -6,
        }}
      >
        {/* Minimal crimson drafting precision bar */}
        <div
          style={{
            width: 84,
            height: 7,
            backgroundColor: EDITORIAL.collageRed,
            marginBottom: 8,
          }}
        />

        <span
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 166,
            fontWeight: 700,
            lineHeight: 0.88,
            letterSpacing: 3.5,
            color: EDITORIAL.paperWarm,
            display: "block",
            textShadow: "0 10px 26px rgba(6, 16, 30, 0.45)",
          }}
        >
          BLUEPRINT
        </span>

        <div
          style={{
            backgroundColor: EDITORIAL.paperInk,
            padding: "9px 52px 14px 52px",
            transform: "rotate(-1.1deg)",
            boxShadow: "0 18px 36px rgba(5, 12, 24, 0.48)",
            border: "2px solid rgba(242, 237, 228, 0.14)",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.condensed,
              fontSize: 162,
              fontWeight: 700,
              lineHeight: 0.88,
              letterSpacing: 7,
              color: EDITORIAL.paperWarm,
              display: "block",
            }}
          >
            EARTH
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * 1:1 Channel Avatar Logo Option B (1024x1024) — Blueprint Earth (Warm Archival Paper Stacked Strips)
 * Direct visual twin of the channel banner: Warm Cream drafting paper + Blueprint Navy BLUEPRINT + Pitch Black EARTH.
 */
export const BlueprintLogo1x1Paper: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: EDITORIAL.paperWarm,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg
        width={1024}
        height={1024}
        viewBox="0 0 1024 1024"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <pattern id="bp-grid-paper" width="56" height="56" patternUnits="userSpaceOnUse">
            <path
              d="M 56 0 L 0 0 0 56"
              fill="none"
              stroke="rgba(14,42,77,0.095)"
              strokeWidth="1.5"
            />
          </pattern>
        </defs>
        <rect width="1024" height="1024" fill="url(#bp-grid-paper)" />
        {/* Crisp blueprint navy border ring so avatar stays clearly defined on white Light Mode UI */}
        <circle
          cx="512"
          cy="512"
          r="462"
          fill="none"
          stroke={BRAND_NAVY}
          strokeWidth="6"
        />
        <circle
          cx="512"
          cy="512"
          r="444"
          fill="none"
          stroke="rgba(14,42,77,0.22)"
          strokeWidth="2"
          strokeDasharray="10 8"
        />
      </svg>

      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          zIndex: 2,
        }}
      >
        <div
          style={{
            backgroundColor: BRAND_NAVY,
            padding: "10px 34px 15px 34px",
            transform: "rotate(-1.3deg)",
            boxShadow: "0 16px 30px rgba(14, 42, 77, 0.28)",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.condensed,
              fontSize: 140,
              fontWeight: 700,
              lineHeight: 0.9,
              letterSpacing: 2.5,
              color: EDITORIAL.paperWarm,
              display: "block",
            }}
          >
            BLUEPRINT
          </span>
        </div>

        <div
          style={{
            backgroundColor: EDITORIAL.paperInk,
            padding: "10px 48px 15px 48px",
            transform: "rotate(1.1deg)",
            boxShadow: "0 16px 30px rgba(17, 19, 24, 0.26)",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.condensed,
              fontSize: 140,
              fontWeight: 700,
              lineHeight: 0.9,
              letterSpacing: 5,
              color: EDITORIAL.paperWarm,
              display: "block",
            }}
          >
            EARTH
          </span>
        </div>

        <div
          style={{
            width: 72,
            height: 6,
            backgroundColor: EDITORIAL.collageRed,
            marginTop: 6,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * YouTube Channel Banner (2560x1440) — Blueprint Earth (v3 Navy + Black Lockup)
 * Nano Banana architectural engraving collage (bridge, hydro turbine, compass, TBM, truss, launch tower)
 * with Blueprint Navy BLUEPRINT + Pitch Black EARTH strips inside YouTube's center 1546x423 mobile-safe frame.
 */
export const BlueprintBannerYouTube: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paperWarm, overflow: "hidden" }}>
      <Img
        src={staticFile("media/brand/brand_banner_art_nano.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* STRICT MOBILE-SAFE CENTER LOCKUP (inside 1546x423 -> x: 507..2053, y: 508..931) */}
      <div
        style={{
          position: "absolute",
          left: 560,
          right: 560,
          top: 528,
          height: 384,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 21,
            fontWeight: 700,
            letterSpacing: 6,
            color: BRAND_NAVY,
            borderBottom: `2.5px solid ${BRAND_NAVY}`,
            paddingBottom: 6,
            backgroundColor: "rgba(242, 237, 228, 0.78)",
            paddingLeft: 10,
            paddingRight: 10,
          }}
        >
          ENGINEERING DOCUMENTARIES
        </div>

        {/* Signature Two-Strip Editorial Lockup: Blueprint Navy + Pitch Black */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              backgroundColor: BRAND_NAVY,
              padding: "10px 34px 14px 34px",
              transform: "rotate(-1.1deg)",
              boxShadow: "0 18px 34px rgba(14,42,77,0.30)",
            }}
          >
            <span
              style={{
                fontFamily: FONTS.condensed,
                fontSize: 132,
                fontWeight: 700,
                lineHeight: 0.92,
                letterSpacing: 2,
                color: EDITORIAL.paperWarm,
                display: "block",
              }}
            >
              BLUEPRINT
            </span>
          </div>
          <div
            style={{
              backgroundColor: EDITORIAL.paperInk,
              padding: "10px 34px 14px 34px",
              transform: "rotate(1.0deg)",
              boxShadow: "0 18px 34px rgba(17,19,24,0.28)",
            }}
          >
            <span
              style={{
                fontFamily: FONTS.condensed,
                fontSize: 132,
                fontWeight: 700,
                lineHeight: 0.92,
                letterSpacing: 2,
                color: EDITORIAL.paperWarm,
                display: "block",
              }}
            >
              EARTH
            </span>
          </div>
        </div>

        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 4.5,
            color: EDITORIAL.paperInk,
            marginTop: 6,
            backgroundColor: "rgba(242, 237, 228, 0.80)",
            padding: "4px 14px",
          }}
        >
          HIDDEN ENGINEERING · IMPOSSIBLE SYSTEMS
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Facebook Page Cover (1640x624 @ 2x Retina for 820x312 desktop & 640x360 mobile center crop)
 * Uses the universal Nano Banana architectural engraving collage with Blueprint Navy + Pitch Black lockup
 * cleanly centered between side crosshairs and clear of Facebook's bottom-left profile avatar.
 */
export const BlueprintBannerFacebook: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paperWarm, overflow: "hidden" }}>
      <Img
        src={staticFile("media/brand/brand_banner_art_nano.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 48%",
        }}
      />

      {/* Soft cream editorial halo strictly over center band for 10:1 legibility */}
      <div
        style={{
          position: "absolute",
          left: 440,
          right: 440,
          top: 90,
          bottom: 90,
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(242,237,228,0.88) 45%, rgba(242,237,228,0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Centered Editorial Lockup (clears FB bottom-left avatar & fits mobile center crop cleanly) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: 4,
            color: BRAND_NAVY,
            borderBottom: `2px solid ${BRAND_NAVY}`,
            paddingBottom: 4,
          }}
        >
          ENGINEERING DOCUMENTARIES
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              backgroundColor: BRAND_NAVY,
              padding: "6px 20px 9px 20px",
              transform: "rotate(-1.2deg)",
              boxShadow: "0 12px 24px rgba(14,42,77,0.28)",
            }}
          >
            <span
              style={{
                fontFamily: FONTS.condensed,
                fontSize: 78,
                fontWeight: 700,
                lineHeight: 0.92,
                color: EDITORIAL.paperWarm,
                display: "block",
              }}
            >
              BLUEPRINT
            </span>
          </div>
          <div
            style={{
              backgroundColor: EDITORIAL.paperInk,
              padding: "6px 20px 9px 20px",
              transform: "rotate(1.0deg)",
              boxShadow: "0 12px 24px rgba(17,19,24,0.26)",
            }}
          >
            <span
              style={{
                fontFamily: FONTS.condensed,
                fontSize: 78,
                fontWeight: 700,
                lineHeight: 0.92,
                color: EDITORIAL.paperWarm,
                display: "block",
              }}
            >
              EARTH
            </span>
          </div>
        </div>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 14.5,
            fontWeight: 700,
            letterSpacing: 3,
            color: EDITORIAL.paperInk,
            marginTop: 2,
          }}
        >
          HIDDEN ENGINEERING · IMPOSSIBLE SYSTEMS
        </div>
      </div>
    </AbsoluteFill>
  );
};
