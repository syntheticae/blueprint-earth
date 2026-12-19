import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Ep02 Thumbnail Concept A — Banner-Harmonized Editorial Blueprint Collage (1280x720).
 * Matches Blueprint Earth's official Brand DNA & Ep01ThumbnailA_Collage.tsx 100%:
 * - Warm Archival Cream drafting paper (#F2EDE4)
 * - Blueprint Navy (#0E2A4D) Strip 1 + eyebrow + subtle architectural drafting grid & globe
 * - Pitch Black (#111318) Strip 2 (Warm Cream lettering on BOTH strips, >13:1 contrast)
 * - Signal Crimson (#D91E36) strictly for focal gravity-step elevation route + crossed-out water pump slash
 * - 1 Monochrome Hero Cutout (Neopanamax Container Ship) + 1 Photoreal Macro Specimen (Riveted Miter Gate & Valve)
 * - 1 Typewriter Micro-Note. ZERO neon yellow/cyan circus.
 */
export const Ep02ThumbnailA_Collage: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paperWarm, overflow: "hidden" }}>
      {/* Warm Fibrous Archival Drafting Paper Base */}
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

      {/* Subtle Halftone Blueprint Globe + Stepped Signal Crimson Panama Elevation Staircase */}
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <pattern id="ep02Halftone" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="1.4" fill="rgba(14,42,77,0.12)" />
          </pattern>
          <pattern id="ep02ThumbGrid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(14,42,77,0.065)" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Subtle architectural drafting grid & crisp Blueprint Navy registration frame */}
        <rect x="22" y="22" width="1236" height="676" fill="url(#ep02ThumbGrid)" />
        <rect
          x="22"
          y="22"
          width="1236"
          height="676"
          fill="none"
          stroke="rgba(14,42,77,0.28)"
          strokeWidth="1.5"
        />

        {/* Monochrome Blueprint Navy Halftone Architectural Globe (Right Backdrop) */}
        <circle cx="915" cy="365" r="295" fill="url(#ep02Halftone)" stroke="rgba(14,42,77,0.30)" strokeWidth="2" />
        <ellipse cx="915" cy="365" rx="165" ry="295" fill="none" stroke="rgba(14,42,77,0.22)" strokeWidth="1.5" />
        <ellipse cx="915" cy="365" rx="295" ry="120" fill="none" stroke="rgba(14,42,77,0.20)" strokeWidth="1.5" />
        <line x1="620" y1="365" x2="1210" y2="365" stroke="rgba(14,42,77,0.24)" strokeWidth="1.5" />
        <line x1="915" y1="70" x2="915" y2="660" stroke="rgba(14,42,77,0.24)" strokeWidth="1.5" />

        {/* Subtle Blueprint Navy Isthmus Mountain Ridge Contour Silhouette behind Ship */}
        <path
          d="M 605 465 L 690 360 L 760 322 L 860 302 L 995 302 L 1095 340 L 1225 465"
          fill="rgba(14,42,77,0.06)"
          stroke="rgba(14,42,77,0.28)"
          strokeWidth="2"
        />

        {/* Crisp Signal Crimson 3-Step Gravity Lock Elevation Staircase (+0m -> +26m Gatun Summit) */}
        <polyline
          points="615,435 675,435 675,382 735,382 735,330 795,330 795,280 1055,280 1055,330 1110,330 1110,382 1175,382"
          fill="none"
          stroke={EDITORIAL.collageRed}
          strokeWidth="5"
          strokeLinejoin="miter"
        />
        <line
          x1="640"
          y1="280"
          x2="1170"
          y2="280"
          stroke={EDITORIAL.collageRed}
          strokeWidth="2.5"
          strokeDasharray="10 8"
          opacity="0.72"
        />
        {/* Summit & Lock Elevation Nodes */}
        <circle cx="675" cy="435" r="7" fill={EDITORIAL.collageRed} />
        <circle cx="795" cy="280" r="8" fill={EDITORIAL.paperInk} stroke={EDITORIAL.collageRed} strokeWidth="3.5" />
        <circle cx="1055" cy="280" r="7" fill={EDITORIAL.collageRed} />
      </svg>

      {/* Monochrome Tilted Centrifugal Water Pump Cutout (Upper-Right) with Bold Crimson X Slash */}
      <div
        style={{
          position: "absolute",
          right: 78,
          top: 32,
          width: 268,
          transform: "rotate(7deg)",
        }}
      >
        <Img
          src={staticFile("media/ep02/ep02_cutout_water_pump.png")}
          style={{
            width: "100%",
            height: "auto",
            filter: "grayscale(100%) contrast(1.26) drop-shadow(0 14px 20px rgba(17,19,24,0.34))",
          }}
        />
        <svg
          width="270"
          height="215"
          viewBox="0 0 270 215"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <line x1="28" y1="22" x2="242" y2="188" stroke={EDITORIAL.collageRed} strokeWidth="14" strokeLinecap="round" />
          <line x1="242" y1="22" x2="28" y2="188" stroke={EDITORIAL.collageRed} strokeWidth="14" strokeLinecap="round" />
        </svg>
      </div>

      {/* Monochrome Halftone-Print Neopanamax Container Ship Cutout (Hero Right Subject) */}
      <div
        style={{
          position: "absolute",
          right: -18,
          bottom: 52,
          width: 710,
          transform: "rotate(-2.2deg)",
        }}
      >
        <Img
          src={staticFile("media/ep02/ep02_cutout_container_ship.png")}
          style={{
            width: "100%",
            height: "auto",
            filter:
              "grayscale(100%) contrast(1.28) brightness(0.95) drop-shadow(0 24px 28px rgba(17,19,24,0.44))",
          }}
        />
      </div>

      {/* Photoreal Macro Engineering Specimen: Riveted Miter Gate & Bronze Culvert Valve (Bottom-Left Margin) */}
      <div
        style={{
          position: "absolute",
          left: -58,
          bottom: -22,
          width: 590,
          transform: "rotate(-2.4deg)",
        }}
      >
        <Img
          src={staticFile("media/ep02/ep02_cutout_miter_gate.png")}
          style={{
            width: "100%",
            height: "auto",
            filter:
              "grayscale(68%) contrast(1.22) drop-shadow(0 18px 24px rgba(17,19,24,0.48))",
          }}
        />
      </div>

      {/* Left Focal Editorial Headline Stack — Blueprint Navy Strip 1 + Pitch Black Strip 2 (>13:1 Contrast) */}
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 68,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 14,
        }}
      >
        {/* Dossier Kicker in Blueprint Navy */}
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
          BLUEPRINT EARTH // PANAMA CANAL
        </div>

        {/* Blueprint Navy Strip 1 */}
        <div
          style={{
            backgroundColor: EDITORIAL.blueprintNavy,
            padding: "8px 28px 12px 26px",
            transform: "rotate(-1.6deg)",
            boxShadow: "0 14px 28px rgba(14,42,77,0.28)",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.condensed,
              fontSize: 108,
              fontWeight: 700,
              lineHeight: 0.92,
              letterSpacing: -1,
              color: EDITORIAL.paperWarm,
              textTransform: "uppercase",
              display: "block",
            }}
          >
            ZERO PUMPS
          </span>
        </div>

        {/* Pitch-Black Ink Strip 2 */}
        <div
          style={{
            backgroundColor: EDITORIAL.paperInk,
            padding: "8px 28px 12px 26px",
            transform: "rotate(0.8deg)",
            boxShadow: "0 16px 32px rgba(17,19,24,0.32)",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.condensed,
              fontSize: 106,
              fontWeight: 700,
              lineHeight: 0.92,
              letterSpacing: -1,
              color: EDITORIAL.paperWarm,
              textTransform: "uppercase",
              display: "block",
            }}
          >
            26M UPHILL
          </span>
        </div>

        {/* Authentic Typewriter Micro-Note */}
        <div
          style={{
            marginTop: 6,
            maxWidth: 485,
            fontFamily: FONTS.mono,
            fontSize: 20,
            fontWeight: 700,
            lineHeight: 1.38,
            color: EDITORIAL.paperInk,
          }}
        >
          How gravity lifts 100,000-ton ships over Panama’s mountains.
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
