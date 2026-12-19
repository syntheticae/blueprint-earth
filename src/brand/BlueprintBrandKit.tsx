import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../design/tokens";

/**
 * 1:1 Channel Avatar Logo (1024x1024) — Blueprint Earth
 * Engineered to stay razor-sharp and unmistakable even at 32x32px YouTube comment size.
 * Strict Concept A Palette: Warm Archival Cream (#F2EDE4) + Pitch Black (#111318) + ONE Signal Crimson (#D91E36).
 */
export const BlueprintLogo1x1: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paperWarm, overflow: "hidden" }}>
      <Img
        src={staticFile("media/ep01_v3/paper_texture_warm.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "contrast(1.05)",
        }}
      />

      {/* Precision Architectural Wireframe Globe & Meridian Emblem */}
      <svg
        width="1024"
        height="1024"
        viewBox="0 0 1024 1024"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <pattern id="logoHalftone" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="6" cy="6" r="2" fill="rgba(17,19,24,0.11)" />
          </pattern>
        </defs>

        {/* Subtle circular safe guide framing + halftone fill */}
        <circle cx="512" cy="512" r="420" fill="url(#logoHalftone)" stroke={EDITORIAL.paperInk} strokeWidth="22" />
        <circle cx="512" cy="512" r="365" fill="none" stroke="rgba(17,19,24,0.28)" strokeWidth="5" strokeDasharray="14 14" />

        {/* Architectural Latitude / Longitude Grid */}
        <ellipse cx="512" cy="512" rx="220" ry="420" fill="none" stroke={EDITORIAL.paperInk} strokeWidth="10" opacity="0.82" />
        <ellipse cx="512" cy="512" rx="420" ry="165" fill="none" stroke={EDITORIAL.paperInk} strokeWidth="10" opacity="0.82" />
        <line x1="92" y1="512" x2="932" y2="512" stroke={EDITORIAL.paperInk} strokeWidth="8" opacity="0.55" />
        <line x1="512" y1="92" x2="512" y2="932" stroke={EDITORIAL.paperInk} strokeWidth="8" opacity="0.55" />

        {/* Signature Crimson Subsea/Global Arc Crossing Emblem */}
        <path
          d="M 155 620 Q 512 225 870 430"
          fill="none"
          stroke={EDITORIAL.collageRed}
          strokeWidth="22"
          strokeLinecap="round"
        />
        <circle cx="195" cy="586" r="18" fill={EDITORIAL.collageRed} />
        <circle cx="842" cy="415" r="20" fill={EDITORIAL.paperInk} stroke={EDITORIAL.collageRed} strokeWidth="10" />

        {/* Bold Editorial Pitch-Black Center Stamp Backing for High-Contrast "BE" Monogram */}
        <rect
          x="266"
          y="366"
          width="492"
          height="292"
          fill={EDITORIAL.paperInk}
          transform="rotate(-2 512 512)"
        />
        {/* Crisp Crimson Top Accent Strip */}
        <rect
          x="266"
          y="334"
          width="492"
          height="32"
          fill={EDITORIAL.collageRed}
          transform="rotate(-2 512 512)"
        />
      </svg>

      {/* Razor-Sharp Condensed "BE" Monogram */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: "rotate(-2deg) translateY(8px)",
        }}
      >
        <span
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 270,
            fontWeight: 700,
            letterSpacing: 16,
            lineHeight: 0.88,
            color: EDITORIAL.paperWarm,
            paddingLeft: 16,
          }}
        >
          BE
        </span>
      </div>

      {/* Subtle Paper Edge Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 50% 50%, transparent 56%, rgba(17,15,12,0.22) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * YouTube Channel Banner (2560x1440) — Blueprint Earth
 * Mobile & Desktop safe core strictly inside center 1546x423 (x: 507..2053, y: 508..931).
 * Extended TV editorial collage artwork fills full 2560x1440.
 */
export const BlueprintBannerYouTube: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paperWarm, overflow: "hidden" }}>
      <Img
        src={staticFile("media/ep01_v3/paper_texture_warm.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "contrast(1.04)",
        }}
      />

      {/* Full-Canvas Architectural Grid + Halftone Globe + Crimson Global Routes */}
      <svg
        width="2560"
        height="1440"
        viewBox="0 0 2560 1440"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <pattern id="ytHalftone" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="5" r="1.6" fill="rgba(17,19,24,0.11)" />
          </pattern>
          <pattern id="ytDraftGrid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(17,19,24,0.06)" strokeWidth="1.5" />
          </pattern>
        </defs>

        <rect width="2560" height="1440" fill="url(#ytDraftGrid)" />
        <rect x="44" y="44" width="2472" height="1352" fill="none" stroke="rgba(17,19,24,0.2)" strokeWidth="2" />

        {/* Subtle Halftone Globe behind center-right */}
        <circle cx="1280" cy="720" r="470" fill="url(#ytHalftone)" stroke="rgba(17,19,24,0.22)" strokeWidth="2.5" />
        <ellipse cx="1280" cy="720" rx="250" ry="470" fill="none" stroke="rgba(17,19,24,0.18)" strokeWidth="2" />
        <ellipse cx="1280" cy="720" rx="470" ry="185" fill="none" stroke="rgba(17,19,24,0.18)" strokeWidth="2" />

        {/* Crimson Transoceanic Engineering Arcs curving cleanly above/below center title lockup */}
        <path d="M 180 860 Q 740 310 1280 420 T 2380 560" fill="none" stroke={EDITORIAL.collageRed} strokeWidth="6" strokeDasharray="16 12" />
        <path d="M 240 660 Q 940 1020 1620 820 T 2340 860" fill="none" stroke={EDITORIAL.collageRed} strokeWidth="4.5" />
        <circle cx="655" cy="485" r="10" fill={EDITORIAL.collageRed} />
        <circle cx="1925" cy="835" r="11" fill={EDITORIAL.paperInk} stroke={EDITORIAL.collageRed} strokeWidth="4" />
      </svg>

      {/* Left Flank Monochrome Engineering Cutouts (Cable Specimen + Repeater — Desktop/TV Framing) */}
      <div
        style={{
          position: "absolute",
          left: -70,
          top: 565,
          width: 780,
          transform: "rotate(-6deg)",
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("media/ep01_v3/cable_specimen_cutout.png")}
          style={{
            width: "100%",
            height: "auto",
            filter: "grayscale(88%) contrast(1.22) drop-shadow(0 22px 28px rgba(17,19,24,0.38))",
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 930,
          width: 680,
          transform: "rotate(4deg)",
          opacity: 0.9,
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("media/ep01_v4/repeater_cutout.png")}
          style={{
            width: "100%",
            height: "auto",
            filter: "grayscale(92%) contrast(1.2) drop-shadow(0 18px 24px rgba(17,19,24,0.34))",
          }}
        />
      </div>

      {/* Right Flank Monochrome Hero Cutout (Cable Ship + Satellite — clean breathing room from EARTH) */}
      <div
        style={{
          position: "absolute",
          right: -110,
          top: 505,
          width: 760,
          transform: "rotate(-1.5deg)",
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("media/ep01_v3/cable_ship_cutout.png")}
          style={{
            width: "100%",
            height: "auto",
            filter: "grayscale(100%) contrast(1.25) brightness(0.95) drop-shadow(0 24px 30px rgba(17,19,24,0.4))",
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          right: 220,
          top: 195,
          width: 410,
          transform: "rotate(12deg)",
          opacity: 0.88,
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("media/ep01_v3/satellite_cutout.png")}
          style={{
            width: "100%",
            height: "auto",
            filter: "grayscale(100%) contrast(1.2) drop-shadow(0 16px 22px rgba(17,19,24,0.32))",
          }}
        />
      </div>

      {/* STRICT MOBILE-SAFE CENTER LOCKUP (inside 1546x423 -> y: 508..931, x: 507..2053) */}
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
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 6,
            color: EDITORIAL.paperInk,
            borderBottom: `3px solid ${EDITORIAL.paperInk}`,
            paddingBottom: 6,
          }}
        >
          ENGINEERING DOCUMENTARIES
        </div>

        {/* Stacked Signature Concept A Strips */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              backgroundColor: EDITORIAL.paperInk,
              padding: "10px 36px 14px 36px",
              transform: "rotate(-1.2deg)",
              boxShadow: "0 18px 34px rgba(17,19,24,0.28)",
            }}
          >
            <span
              style={{
                fontFamily: FONTS.condensed,
                fontSize: 138,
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
              backgroundColor: EDITORIAL.collageRed,
              padding: "10px 36px 14px 36px",
              transform: "rotate(1.1deg)",
              boxShadow: "0 18px 34px rgba(17,19,24,0.24)",
            }}
          >
            <span
              style={{
                fontFamily: FONTS.condensed,
                fontSize: 138,
                fontWeight: 700,
                lineHeight: 0.92,
                letterSpacing: 2,
                color: EDITORIAL.paperInk,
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
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: 4.5,
            color: EDITORIAL.paperInk,
            marginTop: 6,
          }}
        >
          HIDDEN SYSTEMS · IMPOSSIBLE INFRASTRUCTURE
        </div>
      </div>

      {/* Subtle Paper Edge Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(ellipse at 50% 50%, transparent 58%, rgba(17,15,12,0.25) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Facebook Page Cover (1640x624 @ 2x Retina for 820x312 desktop & 640x360 mobile center crop)
 * Leaves bottom-left avatar area completely uncluttered.
 */
export const BlueprintBannerFacebook: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paperWarm, overflow: "hidden" }}>
      <Img
        src={staticFile("media/ep01_v3/paper_texture_warm.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "contrast(1.04)",
        }}
      />

      <svg
        width="1640"
        height="624"
        viewBox="0 0 1640 624"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <pattern id="fbHalftone" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="1.4" fill="rgba(17,19,24,0.12)" />
          </pattern>
        </defs>
        <rect x="24" y="24" width="1592" height="576" fill="none" stroke="rgba(17,19,24,0.22)" strokeWidth="2" />
        <circle cx="1180" cy="312" r="265" fill="url(#fbHalftone)" stroke="rgba(17,19,24,0.24)" strokeWidth="2" />
        <ellipse cx="1180" cy="312" rx="145" ry="265" fill="none" stroke="rgba(17,19,24,0.18)" strokeWidth="1.5" />
        <ellipse cx="1180" cy="312" rx="265" ry="105" fill="none" stroke="rgba(17,19,24,0.18)" strokeWidth="1.5" />
        <path d="M 140 535 Q 580 430 1160 280 T 1560 190" fill="none" stroke={EDITORIAL.collageRed} strokeWidth="5" strokeDasharray="12 10" />
        <circle cx="1160" cy="280" r="8" fill={EDITORIAL.collageRed} />
      </svg>

      {/* Right-side monochrome cable ship & cable specimen (leaving bottom-left avatar area 100% clear) */}
      <div
        style={{
          position: "absolute",
          right: -18,
          bottom: 24,
          width: 590,
          transform: "rotate(-1.2deg)",
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("media/ep01_v3/cable_ship_cutout.png")}
          style={{
            width: "100%",
            height: "auto",
            filter: "grayscale(100%) contrast(1.26) brightness(0.95) drop-shadow(0 18px 24px rgba(17,19,24,0.4))",
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          right: 540,
          bottom: -14,
          width: 470,
          transform: "rotate(-3deg)",
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("media/ep01_v3/cable_specimen_cutout.png")}
          style={{
            width: "100%",
            height: "auto",
            filter: "grayscale(85%) contrast(1.22) drop-shadow(0 14px 20px rgba(17,19,24,0.42))",
          }}
        />
      </div>

      {/* Center-Left Editorial Lockup (clears FB avatar bottom-left AND survives mobile center crop) */}
      <div
        style={{
          position: "absolute",
          left: 330,
          top: 120,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 14,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 4.5,
            color: EDITORIAL.paperInk,
            borderBottom: `2.5px solid ${EDITORIAL.paperInk}`,
            paddingBottom: 5,
          }}
        >
          ENGINEERING DOCUMENTARIES
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              backgroundColor: EDITORIAL.paperInk,
              padding: "8px 28px 12px 28px",
              transform: "rotate(-1.4deg)",
              boxShadow: "0 14px 26px rgba(17,19,24,0.28)",
            }}
          >
            <span
              style={{
                fontFamily: FONTS.condensed,
                fontSize: 108,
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
              backgroundColor: EDITORIAL.collageRed,
              padding: "8px 28px 12px 28px",
              transform: "rotate(1.1deg)",
              boxShadow: "0 14px 26px rgba(17,19,24,0.22)",
            }}
          >
            <span
              style={{
                fontFamily: FONTS.condensed,
                fontSize: 108,
                fontWeight: 700,
                lineHeight: 0.92,
                color: EDITORIAL.paperInk,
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
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 3.2,
            color: EDITORIAL.paperInk,
            marginTop: 4,
          }}
        >
          HIDDEN SYSTEMS · IMPOSSIBLE INFRASTRUCTURE
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(ellipse at 50% 50%, transparent 60%, rgba(17,15,12,0.24) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
