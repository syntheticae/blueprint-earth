import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Ep03 Official Thumbnail — Precision Cleanroom Architectural Monolith (1280x720).
 * Bespoke art direction matched organically to ASML EUV semiconductor engineering
 * (zero torn paper, zero grunge — clinical Class-1 cleanroom photography + Swiss editorial precision),
 * unified strictly with Blueprint Earth's Blueprint Navy (#0E2A4D), Pitch Black (#111318),
 * and Warm Archival Cream (#F2EDE4) palette.
 */
export const Ep03Thumbnail_CleanroomMonolith: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080D16", overflow: "hidden" }}>
      {/* 1. Full-Bleed Class-1 Cleanroom Architectural Photograph of ASML EUV Open Vacuum Core */}
      <Img
        src={staticFile("media/ep03/ep03_cleanroom_monolith.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "contrast(1.06)",
        }}
      />

      {/* Deepen Left Cleanroom Wall Gently Toward Blueprint Navy / Obsidian for Crisp Swiss Contrast */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(90deg, rgba(8,18,34,0.86) 0%, rgba(11,24,46,0.72) 34%, rgba(8,14,24,0.16) 46%, transparent 58%)",
          pointerEvents: "none",
        }}
      />

      {/* 2. Subtle Precision Optical Metrology Reticle Locked onto the 500,000°C Tin Plasma Spark (x=946, y=384) */}
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <pattern id="ep03LeftMicroGrid" width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M 36 0 L 0 0 0 36" fill="none" stroke="rgba(242,237,228,0.045)" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Subtle drafting grid confined strictly to left architectural wall */}
        <rect x="0" y="0" width="490" height="720" fill="url(#ep03LeftMicroGrid)" />

        {/* Crisp left vertical structural hairline rule */}
        <line x1="36" y1="48" x2="36" y2="672" stroke="rgba(242,237,228,0.22)" strokeWidth="1.5" />
        <rect x="33" y="48" width="7" height="38" fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.paperWarm} strokeWidth="1" />

        {/* Precision optical crosshair framing the live tin plasma star inside the vacuum bay */}
        <g opacity="0.82">
          <circle
            cx="946"
            cy="384"
            r="34"
            fill="none"
            stroke={EDITORIAL.paperWarm}
            strokeWidth="1.4"
            strokeDasharray="6 5"
          />
          <line x1="946" y1="336" x2="946" y2="352" stroke={EDITORIAL.paperWarm} strokeWidth="1.5" />
          <line x1="946" y1="416" x2="946" y2="432" stroke={EDITORIAL.paperWarm} strokeWidth="1.5" />
          <line x1="898" y1="384" x2="914" y2="384" stroke={EDITORIAL.paperWarm} strokeWidth="1.5" />
          <line x1="978" y1="384" x2="994" y2="384" stroke={EDITORIAL.paperWarm} strokeWidth="1.5" />
        </g>

        {/* Subtle technical telemetry leader pointing cleanly to the plasma reticle (100% inside vacuum bay!) */}
        <polyline
          points="972,358 1002,324 1098,324"
          fill="none"
          stroke={EDITORIAL.paperWarm}
          strokeWidth="1.4"
          opacity="0.72"
        />
        <circle cx="972" cy="358" r="3" fill={EDITORIAL.paperWarm} />
      </svg>

      {/* Subtle Crisp Telemetry Micro-Tag Cleanly Inside Dark Vacuum Bay */}
      <div
        style={{
          position: "absolute",
          left: 992,
          top: 294,
          fontFamily: FONTS.mono,
          fontSize: 12.5,
          fontWeight: 700,
          letterSpacing: 1.5,
          color: EDITORIAL.paperWarm,
          backgroundColor: "rgba(11,16,26,0.84)",
          padding: "3px 8px",
          borderLeft: `2.5px solid ${EDITORIAL.paperWarm}`,
          pointerEvents: "none",
        }}
      >
        500,000°C PLASMA
      </div>

      {/* 3. Swiss Industrial Editorial Typography Block on Left Dark Cleanroom Wall (x=62..474 — 0% overlap!) */}
      <div
        style={{
          position: "absolute",
          left: 62,
          top: 86,
          width: 416,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        {/* Solid Blueprint Navy Eyebrow Specification Tag */}
        <div
          style={{
            backgroundColor: EDITORIAL.blueprintNavy,
            borderLeft: `4px solid ${EDITORIAL.paperWarm}`,
            padding: "7px 16px 8px 14px",
            marginBottom: 22,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 2.6,
              color: EDITORIAL.paperWarm,
              display: "block",
            }}
          >
            $380M MACHINE
          </span>
        </div>

        {/* Monumental Flush-Left Condensed Warm Cream Display Title */}
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 112,
            fontWeight: 700,
            lineHeight: 0.9,
            letterSpacing: -1.5,
            color: EDITORIAL.paperWarm,
            textTransform: "uppercase",
          }}
        >
          ONLY ONE
        </div>
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 112,
            fontWeight: 700,
            lineHeight: 0.92,
            letterSpacing: -1.5,
            color: EDITORIAL.paperWarm,
            textTransform: "uppercase",
          }}
        >
          COMPANY
        </div>

        {/* Clean Precision Hairline Accent */}
        <div
          style={{
            width: 88,
            height: 4,
            backgroundColor: EDITORIAL.paperWarm,
            marginTop: 22,
            marginBottom: 18,
          }}
        />

        {/* Crisp Bold Subline (Zero serif, high-impact mobile readability) */}
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 27,
            fontWeight: 700,
            lineHeight: 1.24,
            letterSpacing: 0.6,
            color: EDITORIAL.paperWarm,
            opacity: 0.94,
            textTransform: "uppercase",
          }}
        >
          POWERS EVERY AI CHIP
          <br />
          ON EARTH.
        </div>
      </div>

      {/* 4. Minimal Bottom-Left Channel Signature (100% clear of YouTube bottom-right 8:09 pill!) */}
      <div
        style={{
          position: "absolute",
          left: 62,
          bottom: 42,
          display: "flex",
          alignItems: "center",
          gap: 14,
          fontFamily: FONTS.mono,
          fontSize: 14,
          fontWeight: 700,
          letterSpacing: 2.2,
          color: EDITORIAL.paperWarm,
        }}
      >
        <span
          style={{
            backgroundColor: EDITORIAL.blueprintNavy,
            color: EDITORIAL.paperWarm,
            padding: "4px 11px",
            border: "1px solid rgba(242,237,228,0.28)",
          }}
        >
          BLUEPRINT EARTH
        </span>
        <span style={{ opacity: 0.72 }}>13.5 NM · EUV</span>
      </div>
    </AbsoluteFill>
  );
};
