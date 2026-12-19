import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

/**
 * Thumbnail Concept B — Depth-Layered Moody Cinema (1280x720).
 * Elevates Alexander 1917 x WORSE ("Text Behind Subject").
 * Strict Palette Discipline: Desaturated Storm Slate + Bone White (#F4F1EA) + ONE Signal Crimson (#D91E36).
 */
export const Ep01ThumbnailB_Depth: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* LAYER 1: Moody Desaturated North Atlantic Storm Backdrop (ZERO duplicate ship!) */}
      <Img
        src={staticFile("media/ep01_v3/stormy_atlantic_sea.jpg")}
        style={{
          position: "absolute",
          inset: -16,
          width: "103%",
          height: "103%",
          objectFit: "cover",
          objectPosition: "50% 42%",
          filter: "saturate(0.55) contrast(1.14) brightness(0.78)",
        }}
      />

      {/* Atmospheric Depth Haze & Edge Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            "linear-gradient(180deg, rgba(6,9,14,0.62) 0%, rgba(6,9,14,0.18) 38%, rgba(6,9,14,0.52) 100%)",
            "radial-gradient(ellipse at 50% 44%, transparent 34%, rgba(4,7,12,0.86) 100%)",
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {/* LAYER 2: GIANT CONDENSED ARCHITECTURAL NUMERALS — PHYSICALLY BEHIND THE CABLE SHIP! */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 122,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            fontFamily: FONTS.condensed,
            fontSize: 350,
            fontWeight: 700,
            lineHeight: 0.86,
            letterSpacing: -6,
            color: EDITORIAL.boneWhite,
            opacity: 0.92,
            textShadow: "0 20px 55px rgba(0,0,0,0.72)",
            whiteSpace: "nowrap",
          }}
        >
          8,000M
        </span>
      </div>

      {/* LAYER 3A: RAZOR-SHARP FOREGROUND CABLE SHIP CUTOUT (OCCLUDES "8,000M"!) */}
      <div
        style={{
          position: "absolute",
          right: -12,
          bottom: -28,
          width: 960,
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("media/ep01_v3/cable_ship_cutout.png")}
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            filter:
              "contrast(1.14) saturate(0.84) drop-shadow(0 28px 46px rgba(0,0,0,0.92))",
          }}
        />
      </div>

      {/* LAYER 3B: PHOTOREAL 6-LAYER CABLE SPECIMEN SLICING FOREGROUND LOWER-LEFT */}
      <div
        style={{
          position: "absolute",
          left: -110,
          bottom: -8,
          width: 635,
          transform: "rotate(-10deg)",
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("media/ep01_v3/cable_specimen_cutout.png")}
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            filter:
              "contrast(1.14) saturate(0.88) drop-shadow(0 24px 36px rgba(0,0,0,0.96))",
          }}
        />
      </div>

      {/* LAYER 4: RESTRAINED TOP EDITORIAL HOOK (Strict Bone White + ONE Signal Crimson) */}
      <div
        style={{
          position: "absolute",
          top: 32,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 18,
            textShadow: "0 6px 26px rgba(0,0,0,0.95)",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.condensed,
              fontSize: 78,
              fontWeight: 700,
              letterSpacing: 3,
              lineHeight: 0.94,
              color: EDITORIAL.collageRed,
              textTransform: "uppercase",
            }}
          >
            NOT SATELLITES
          </span>
          <span
            style={{
              fontFamily: FONTS.condensed,
              fontSize: 54,
              fontWeight: 700,
              letterSpacing: 2,
              lineHeight: 0.94,
              color: EDITORIAL.boneWhite,
              opacity: 0.9,
            }}
          >
            // 99% UNDERWATER
          </span>
        </div>
      </div>

      {/* Subtle 35mm Cinema Film Grain */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${staticFile("media/film_grain_256.png")})`,
          backgroundRepeat: "repeat",
          opacity: 0.07,
          mixBlendMode: "overlay",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
