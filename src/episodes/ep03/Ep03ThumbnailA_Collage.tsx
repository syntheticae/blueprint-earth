import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Ep03 Thumbnail Concept A — Banner-Harmonized Warm Editorial Blueprint Collage (1280x720).
 * Matches Blueprint Earth's official Brand DNA (Ep01ThumbnailA_Collage.tsx):
 * - Warm Archival Cream drafting paper (#F2EDE4)
 * - Blueprint Navy (#0E2A4D) for Strip 1, eyebrow & architectural drafting grid/globe
 * - Pitch Black (#111318) for Strip 2 (Warm Cream #F2EDE4 lettering on BOTH strips, >13:1 contrast)
 * - Signal Crimson (#D91E36) reserved strictly for focal EUV laser trajectory / plasma target accents
 * - 1 monochrome hero cutout (ASML EUV Scanner) + 1 photoreal macro specimen cutout (300mm Silicon Wafer)
 * - 1 typewriter micro-note with clean negative-space breathing room.
 */
export const Ep03ThumbnailA_Collage: React.FC = () => {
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

      {/* Blueprint Navy Architectural Drafting Grid + Halftone Optical Wafer/Globe + Crimson EUV Laser Path */}
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <pattern id="ep03HalftoneDots" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="1.4" fill="rgba(14,42,77,0.12)" />
          </pattern>
          <pattern id="ep03ThumbGrid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(14,42,77,0.065)" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Subtle architectural drafting grid matching channel banner */}
        <rect x="22" y="22" width="1236" height="676" fill="url(#ep03ThumbGrid)" />
        <rect
          x="22"
          y="22"
          width="1236"
          height="676"
          fill="none"
          stroke="rgba(14,42,77,0.28)"
          strokeWidth="1.5"
        />

        {/* Blueprint Navy Halftone Optical Aperture & Precision Globe Rings (Right Backdrop) */}
        <circle
          cx="930"
          cy="355"
          r="292"
          fill="url(#ep03HalftoneDots)"
          stroke="rgba(14,42,77,0.30)"
          strokeWidth="2"
        />
        <circle
          cx="930"
          cy="355"
          r="210"
          fill="none"
          stroke="rgba(14,42,77,0.20)"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <ellipse
          cx="930"
          cy="355"
          rx="160"
          ry="292"
          fill="none"
          stroke="rgba(14,42,77,0.20)"
          strokeWidth="1.5"
        />
        <line x1="638" y1="355" x2="1222" y2="355" stroke="rgba(14,42,77,0.24)" strokeWidth="1.5" />
        <line x1="930" y1="63" x2="930" y2="647" stroke="rgba(14,42,77,0.24)" strokeWidth="1.5" />

        {/* Focal Signal Crimson EUV 13.5nm Laser Optical Bounce Path & Target Reticle */}
        <polyline
          points="1178,112 958,186 822,140 890,320"
          fill="none"
          stroke={EDITORIAL.collageRed}
          strokeWidth="4.5"
          strokeDasharray="11 7"
        />
        <line
          x1="1178"
          y1="112"
          x2="958"
          y2="186"
          stroke={EDITORIAL.collageRed}
          strokeWidth="5"
        />
        {/* Plasma ignition reticle at upper-right optical focus */}
        <circle cx="1178" cy="112" r="22" fill="none" stroke={EDITORIAL.collageRed} strokeWidth="3.5" />
        <circle cx="1178" cy="112" r="7" fill={EDITORIAL.collageRed} />
        <circle cx="958" cy="186" r="8" fill={EDITORIAL.paperInk} stroke={EDITORIAL.collageRed} strokeWidth="3.5" />
        <circle cx="822" cy="140" r="7" fill={EDITORIAL.collageRed} />

        {/* Subtle technical wavelength tag cleanly above top navy globe arc (y=63) */}
        <text
          x="1002"
          y="56"
          fill={EDITORIAL.blueprintNavy}
          fontFamily={FONTS.mono}
          fontSize="16"
          fontWeight="700"
          letterSpacing="2"
        >
          13.5 NM // EUV
        </text>
      </svg>

      {/* Monochrome Halftone-Print Hero ASML EUV Machine Cutout (Right Subject) */}
      <div
        style={{
          position: "absolute",
          right: -30,
          bottom: 20,
          width: 630,
          transform: "rotate(-1.0deg)",
        }}
      >
        <Img
          src={staticFile("media/ep03/euv_scanner_cutout.png")}
          style={{
            width: "100%",
            height: "auto",
            filter:
              "grayscale(100%) contrast(1.26) brightness(0.96) drop-shadow(0 22px 28px rgba(17,19,24,0.44))",
          }}
        />
      </div>

      {/* Photoreal Macro 300mm Silicon Wafer Specimen Cutout (Bottom-Left Margin, clean breathing room!) */}
      <div
        style={{
          position: "absolute",
          left: 34,
          bottom: -74,
          width: 450,
          transform: "rotate(-3.2deg)",
        }}
      >
        <Img
          src={staticFile("media/ep03/silicon_wafer_cutout.png")}
          style={{
            width: "100%",
            height: "auto",
            filter:
              "contrast(1.16) saturate(0.84) drop-shadow(0 18px 24px rgba(17,19,24,0.46))",
          }}
        />
      </div>

      {/* Left Focal Editorial Headline Stack — Harmonized Blueprint Navy + Pitch Black */}
      <div
        style={{
          position: "absolute",
          left: 62,
          top: 66,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 14,
        }}
      >
        {/* Minimal Dossier Kicker in Blueprint Navy */}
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
          BLUEPRINT EARTH // ASML EUV
        </div>

        {/* Strip 1: Blueprint Navy (#0E2A4D) + Warm Cream Text */}
        <div
          style={{
            backgroundColor: EDITORIAL.blueprintNavy,
            padding: "8px 26px 12px 24px",
            transform: "rotate(-1.5deg)",
            boxShadow: "0 14px 28px rgba(14,42,77,0.28)",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.condensed,
              fontSize: 88,
              fontWeight: 700,
              lineHeight: 0.94,
              letterSpacing: -1,
              color: EDITORIAL.paperWarm,
              textTransform: "uppercase",
              display: "block",
            }}
          >
            ONLY 1 COMPANY
          </span>
        </div>

        {/* Strip 2: Pitch-Black Ink (#111318) + Warm Cream Text */}
        <div
          style={{
            backgroundColor: EDITORIAL.paperInk,
            padding: "8px 28px 12px 26px",
            transform: "rotate(0.8deg)",
            boxShadow: "0 16px 32px rgba(17,19,24,0.30)",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.condensed,
              fontSize: 94,
              fontWeight: 700,
              lineHeight: 0.92,
              letterSpacing: -1,
              color: EDITORIAL.paperWarm,
              textTransform: "uppercase",
              display: "block",
            }}
          >
            $380M MACHINE
          </span>
        </div>

        {/* Authentic Typewriter Micro-Note */}
        <div
          style={{
            marginTop: 6,
            maxWidth: 530,
            fontFamily: FONTS.mono,
            fontSize: 20,
            fontWeight: 700,
            lineHeight: 1.38,
            color: EDITORIAL.paperInk,
          }}
        >
          50,000 tin explosions/sec print every AI chip on Earth.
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
