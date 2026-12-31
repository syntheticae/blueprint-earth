import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Ep01 Thumbnail Concept V1 — Zine Risograph Editorial Collage (1280x720).
 * Inspired by Starlink Editorial Collage + The Power of Politics.
 * Pure Blueprint Navy (#0E2A4D), Pitch Black (#111318), Warm Archival Cream (#F2EDE4).
 * Zero tilted HTML boxes, zero blurry digital drop-shadows, real photographic ground & engraving.
 */
export const Ep01ThumbV1_ZineCollage: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paperWarm, overflow: "hidden" }}>
      {/* 1. Authentic Fibrous Warm Archival Paper Stock */}
      <Img
        src={staticFile("media/ep01_v3/paper_texture_warm.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "contrast(1.05) brightness(1.01)",
        }}
      />

      {/* 2. Architectural Halftone Dots, Local Drafting Grid Behind Headline & Solid Navy Graphic Block */}
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <pattern id="v1LocalGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(14,42,77,0.16)" strokeWidth="1" />
          </pattern>
          <pattern id="v1Halftone" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.45" fill="rgba(14,42,77,0.22)" />
          </pattern>
        </defs>

        {/* Local square drafting grid ONLY behind left monumental typography (Power of Politics move) */}
        <rect x="34" y="136" width="582" height="284" fill="url(#v1LocalGrid)" />
        <rect
          x="34"
          y="136"
          width="582"
          height="284"
          fill="none"
          stroke="rgba(14,42,77,0.22)"
          strokeWidth="1"
        />

        {/* Risograph halftone dot accent strips (Starlink zine texture) */}
        <rect x="640" y="22" width="160" height="96" fill="url(#v1Halftone)" />
        <rect x="1152" y="22" width="106" height="240" fill="url(#v1Halftone)" />

        {/* Solid Blueprint Navy Graphic Backdrop Slab anchoring top-right satellite collage */}
        <rect x="928" y="32" width="296" height="318" fill={EDITORIAL.blueprintNavy} />

        {/* Subtle print registration crosshairs */}
        <g stroke={EDITORIAL.paperInk} strokeWidth="1.5" opacity="0.65">
          <line x1="598" y1="32" x2="614" y2="32" />
          <line x1="606" y1="24" x2="606" y2="40" />
          <line x1="1216" y1="366" x2="1232" y2="366" />
          <line x1="1224" y1="358" x2="1224" y2="374" />
        </g>
      </svg>

      {/* 3. Copperplate Engraved Atlantic Earth Globe (clean circular matte, ZERO square box!) */}
      <div
        style={{
          position: "absolute",
          left: 515,
          top: 94,
          width: 470,
          height: 470,
          mixBlendMode: "multiply",
          opacity: 0.94,
        }}
      >
        <Img
          src={staticFile("media/ep01_thumbs/v1_globe_clean.png")}
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>

      {/* Crisp Blueprint Navy Subsea Fiber Arcs inked across the Engraved Atlantic */}
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <path
          d="M 636 254 Q 748 196 864 238"
          fill="none"
          stroke={EDITORIAL.blueprintNavy}
          strokeWidth="4.5"
        />
        <path
          d="M 622 290 Q 752 248 880 282"
          fill="none"
          stroke={EDITORIAL.blueprintNavy}
          strokeWidth="3.2"
          strokeDasharray="9 6"
        />
        <path
          d="M 664 342 Q 778 364 892 318"
          fill="none"
          stroke={EDITORIAL.blueprintNavy}
          strokeWidth="2.8"
        />
        <circle cx="636" cy="254" r="6" fill={EDITORIAL.blueprintNavy} />
        <circle cx="864" cy="238" r="6" fill={EDITORIAL.blueprintNavy} />
        <circle cx="622" cy="290" r="5" fill={EDITORIAL.paperInk} />
        <circle cx="880" cy="282" r="5.5" fill={EDITORIAL.paperInk} />
      </svg>

      {/* 4. Full-Bleed Leica Monochrome Seabed Armored Cable (Bottom Half Grounded Edge-to-Edge!) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 410,
          overflow: "hidden",
          WebkitMaskImage:
            "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.08) 12%, rgba(0,0,0,0.94) 24%, black 32%)",
          maskImage:
            "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.08) 12%, rgba(0,0,0,0.94) 24%, black 32%)",
        }}
      >
        <Img
          src={staticFile("media/ep01_thumbs/v1_seabed_cable_mono.jpg")}
          style={{
            position: "absolute",
            left: -40,
            bottom: 0,
            width: 1320,
            height: 742,
            objectFit: "cover",
            filter: "contrast(1.22) brightness(0.96)",
            mixBlendMode: "multiply",
          }}
        />
      </div>

      {/* Crisp Blueprint Navy Graphic Edge Bar anchoring bottom-left corner */}
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: 18,
          height: 330,
          backgroundColor: EDITORIAL.blueprintNavy,
        }}
      />

      {/* 5. Hand-Cut Monochrome Satellite Sticker overlapping Top-Right Navy Slab + Tight Editorial Cross */}
      <div
        style={{
          position: "absolute",
          right: 34,
          top: 32,
          width: 318,
          transform: "rotate(-10deg)",
        }}
      >
        <Img
          src={staticFile("media/ep01_thumbs/v1_satellite_risograph.png")}
          style={{ width: "100%", height: "auto" }}
        />
        <svg
          width="318"
          height="185"
          viewBox="0 0 318 185"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <line x1="88" y1="36" x2="232" y2="146" stroke={EDITORIAL.paperWarm} strokeWidth="14" />
          <line x1="232" y1="36" x2="88" y2="146" stroke={EDITORIAL.paperWarm} strokeWidth="14" />
          <line x1="88" y1="36" x2="232" y2="146" stroke={EDITORIAL.paperInk} strokeWidth="8" />
          <line x1="232" y1="36" x2="88" y2="146" stroke={EDITORIAL.paperInk} strokeWidth="8" />
        </svg>
      </div>

      {/* Micro Satellite Stat Stamp inside Top-Right Navy Block */}
      <div
        style={{
          position: "absolute",
          right: 78,
          top: 234,
          backgroundColor: EDITORIAL.paperInk,
          color: EDITORIAL.paperWarm,
          fontFamily: FONTS.mono,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: 1.8,
          padding: "5px 12px",
        }}
      >
        &lt; 1% VIA SPACE
      </div>

      {/* 6. Grounded High-Contrast Monochrome Cable-Laying Ship (Zero jagged white outline — fused directly into ocean!) */}
      <div
        style={{
          position: "absolute",
          right: -46,
          bottom: 24,
          width: 660,
          WebkitMaskImage: "linear-gradient(180deg, black 0%, black 78%, rgba(0,0,0,0.45) 94%, transparent 100%)",
          maskImage: "linear-gradient(180deg, black 0%, black 78%, rgba(0,0,0,0.45) 94%, transparent 100%)",
        }}
      >
        <Img
          src={staticFile("media/ep01_v3/cable_ship_cutout.png")}
          style={{
            width: "100%",
            height: "auto",
            filter: "grayscale(100%) contrast(1.28) brightness(0.94)",
          }}
        />
      </div>

      {/* Top-Right Edge Minimal Blueprint Earth Archival Tag (100% clear of YouTube bottom-right duration badge!) */}
      <div
        style={{
          position: "absolute",
          right: 56,
          top: 294,
          fontFamily: FONTS.mono,
          fontSize: 13.5,
          fontWeight: 700,
          letterSpacing: 2.2,
          color: EDITORIAL.paperWarm,
          opacity: 0.86,
        }}
      >
        8,000M · 17MM GLASS
      </div>

      {/* 7. Top-Left Micro Editorial Zine Callout (Starlink exact hierarchy) */}
      <div
        style={{
          position: "absolute",
          left: 44,
          top: 28,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 5,
        }}
      >
        <div
          style={{
            backgroundColor: EDITORIAL.blueprintNavy,
            color: EDITORIAL.paperWarm,
            fontFamily: FONTS.mono,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 1.2,
            padding: "3px 10px 4px 10px",
          }}
        >
          $10 TRILLION / DAY
        </div>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 16,
            fontWeight: 700,
            lineHeight: 1.25,
            color: EDITORIAL.paperInk,
          }}
        >
          moves through cables the width of a garden hose.
        </div>
        <div style={{ display: "flex", marginTop: 4 }}>
          <div style={{ width: 42, height: 6, backgroundColor: EDITORIAL.paperInk }} />
          <div style={{ width: 42, height: 6, backgroundColor: EDITORIAL.blueprintNavy }} />
        </div>
      </div>

      {/* 8. Monumental Raw 2-Tone Condensed Display Type on Archival Grid (ZERO boxes, ZERO tilt!) */}
      <div
        style={{
          position: "absolute",
          left: 42,
          top: 134,
          display: "flex",
          flexDirection: "column",
          gap: 0,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 142,
            fontWeight: 700,
            lineHeight: 0.9,
            letterSpacing: -3,
            textTransform: "uppercase",
            display: "flex",
            gap: 18,
          }}
        >
          <span style={{ color: EDITORIAL.blueprintNavy }}>99%</span>
          <span style={{ color: EDITORIAL.paperInk }}>NOT</span>
        </div>
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 142,
            fontWeight: 700,
            lineHeight: 0.92,
            letterSpacing: -3,
            textTransform: "uppercase",
            display: "flex",
            gap: 18,
          }}
        >
          <span style={{ color: EDITORIAL.paperInk }}>IN</span>
          <span style={{ color: EDITORIAL.blueprintNavy }}>SPACE</span>
        </div>
      </div>

      {/* 9. Whole-Frame Physical Folded Poster Crease & Ink Grain Unifier */}
      <Img
        src={staticFile("media/ep01_thumbs/folded_poster_overlay.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          mixBlendMode: "overlay",
          opacity: 0.28,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(ellipse at 50% 48%, transparent 62%, rgba(14,18,26,0.22) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
