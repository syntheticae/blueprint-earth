import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Thumbnail Concept A — Warm Editorial Blueprint Collage (1280x720).
 * Harmonized 100% with Blueprint Earth's official Channel Banner & Logo Brand DNA:
 * Warm Archival Cream (#F2EDE4) drafting paper + Blueprint Navy (#0E2A4D) Strip 1
 * + Pitch Black (#111318) Strip 2 (both Warm Cream text, >13:1 contrast)
 * + Signal Crimson (#D91E36) reserved strictly for focal route/alert accents.
 */
export const Ep01ThumbnailA_Collage: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paperWarm, overflow: "hidden" }}>
      {/* Warm Fibrous Archival Paper Base */}
      <Img
        src={staticFile("media/ep01_v3/paper_texture_warm.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "contrast(1.04) brightness(1.01)",
        }}
      />

      {/* Subtle Halftone Architectural Globe + Thin Crimson Subsea Cable Arcs (Right Backdrop) */}
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <pattern id="halftoneDots" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="1.4" fill="rgba(14,42,77,0.12)" />
          </pattern>
          <pattern id="bpThumbGrid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(14,42,77,0.065)" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Subtle architectural drafting grid matching channel banner paper */}
        <rect x="22" y="22" width="1236" height="676" fill="url(#bpThumbGrid)" />

        {/* Subtle editorial frame border & registration ticks */}
        <rect
          x="22"
          y="22"
          width="1236"
          height="676"
          fill="none"
          stroke="rgba(14,42,77,0.28)"
          strokeWidth="1.5"
        />

        {/* Monochrome Halftone Globe */}
        <circle cx="915" cy="365" r="295" fill="url(#halftoneDots)" stroke="rgba(14,42,77,0.30)" strokeWidth="2" />
        <ellipse cx="915" cy="365" rx="165" ry="295" fill="none" stroke="rgba(14,42,77,0.22)" strokeWidth="1.5" />
        <ellipse cx="915" cy="365" rx="295" ry="120" fill="none" stroke="rgba(14,42,77,0.20)" strokeWidth="1.5" />
        <line x1="620" y1="365" x2="1210" y2="365" stroke="rgba(14,42,77,0.24)" strokeWidth="1.5" />
        <line x1="915" y1="70" x2="915" y2="660" stroke="rgba(14,42,77,0.24)" strokeWidth="1.5" />

        {/* Crisp Crimson Subsea Fiber Route Arcs */}
        <path
          d="M 655 275 Q 845 190 1070 305"
          fill="none"
          stroke={EDITORIAL.collageRed}
          strokeWidth="5"
          strokeDasharray="12 8"
        />
        <path
          d="M 640 345 Q 875 275 1135 375"
          fill="none"
          stroke={EDITORIAL.collageRed}
          strokeWidth="4"
        />
        <path
          d="M 690 420 Q 910 470 1165 340"
          fill="none"
          stroke={EDITORIAL.collageRed}
          strokeWidth="3.5"
          strokeDasharray="7 7"
        />
        {/* Hub Pins */}
        <circle cx="655" cy="275" r="7" fill={EDITORIAL.collageRed} />
        <circle cx="1070" cy="305" r="7" fill={EDITORIAL.collageRed} />
        <circle cx="1135" cy="375" r="8" fill={EDITORIAL.paperInk} stroke={EDITORIAL.collageRed} strokeWidth="3.5" />
      </svg>

      {/* Monochrome Tilted Satellite Cutout (Upper-Right) with Bold Crimson Editorial Slash */}
      <div
        style={{
          position: "absolute",
          right: 68,
          top: 38,
          width: 315,
          transform: "rotate(10deg)",
        }}
      >
        <Img
          src={staticFile("media/ep01_v3/satellite_cutout.png")}
          style={{
            width: "100%",
            height: "auto",
            filter: "grayscale(100%) contrast(1.24) drop-shadow(0 14px 20px rgba(17,19,24,0.32))",
          }}
        />
        <svg
          width="320"
          height="190"
          viewBox="0 0 320 190"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <line x1="42" y1="24" x2="274" y2="162" stroke={EDITORIAL.collageRed} strokeWidth="14" strokeLinecap="round" />
          <line x1="274" y1="24" x2="42" y2="162" stroke={EDITORIAL.collageRed} strokeWidth="14" strokeLinecap="round" />
        </svg>
      </div>

      {/* Monochrome Halftone-Print Cable Ship Cutout (Hero Right Subject) */}
      <div
        style={{
          position: "absolute",
          right: -28,
          bottom: 42,
          width: 720,
          transform: "rotate(-1.5deg)",
        }}
      >
        <Img
          src={staticFile("media/ep01_v3/cable_ship_cutout.png")}
          style={{
            width: "100%",
            height: "auto",
            filter:
              "grayscale(100%) contrast(1.28) brightness(0.95) drop-shadow(0 22px 26px rgba(17,19,24,0.42))",
          }}
        />
      </div>

      {/* Real Photoreal Cable Specimen Cutout Slicing Across Bottom-Left Margin (clean breathing room from ship bow) */}
      <div
        style={{
          position: "absolute",
          left: -95,
          bottom: -14,
          width: 710,
          transform: "rotate(-2.8deg)",
        }}
      >
        <Img
          src={staticFile("media/ep01_v3/cable_specimen_cutout.png")}
          style={{
            width: "100%",
            height: "auto",
            filter:
              "grayscale(82%) contrast(1.22) drop-shadow(0 18px 24px rgba(17,19,24,0.48))",
          }}
        />
      </div>

      {/* Left Focal Editorial Headline Stack — Harmonized with Banner: Blueprint Navy + Pitch Black */}
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 76,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 14,
        }}
      >
        {/* Minimal dossier kicker in Blueprint Navy matching banner eyebrow */}
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 3.2,
            color: EDITORIAL.blueprintNavy,
            borderBottom: `2.5px solid ${EDITORIAL.blueprintNavy}`,
            paddingBottom: 6,
          }}
        >
          BLUEPRINT EARTH // 99% UNDERWATER
        </div>

        {/* Blueprint Navy Strip 1 (Harmonized with Banner BLUEPRINT strip, >13:1 contrast) */}
        <div
          style={{
            backgroundColor: EDITORIAL.blueprintNavy,
            padding: "8px 26px 12px 24px",
            transform: "rotate(-1.6deg)",
            boxShadow: "0 14px 28px rgba(14,42,77,0.28)",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.condensed,
              fontSize: 98,
              fontWeight: 700,
              lineHeight: 0.94,
              letterSpacing: -1,
              color: EDITORIAL.paperWarm,
              textTransform: "uppercase",
              display: "block",
            }}
          >
            NOT SATELLITES
          </span>
        </div>

        {/* Pitch-Black Ink Strip 2 (Harmonized with Banner EARTH strip) */}
        <div
          style={{
            backgroundColor: EDITORIAL.paperInk,
            padding: "8px 28px 12px 26px",
            transform: "rotate(0.8deg)",
            boxShadow: "0 16px 32px rgba(17,19,24,0.3)",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.condensed,
              fontSize: 112,
              fontWeight: 700,
              lineHeight: 0.92,
              letterSpacing: -1,
              color: EDITORIAL.paperWarm,
              textTransform: "uppercase",
              display: "block",
            }}
          >
            8KM DEEP
          </span>
        </div>

        {/* Authentic Typewriter Micro-Note */}
        <div
          style={{
            marginTop: 8,
            maxWidth: 500,
            fontFamily: FONTS.mono,
            fontSize: 20,
            fontWeight: 700,
            lineHeight: 1.38,
            color: EDITORIAL.paperInk,
          }}
        >
          $10 trillion/day moves through 17mm cables on the ocean floor.
        </div>
      </div>

      {/* Subtle Edge Paper Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(ellipse at 50% 48%, transparent 62%, rgba(17,15,12,0.26) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
