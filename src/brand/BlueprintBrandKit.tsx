import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EDITORIAL, FONTS } from "../design/tokens";

/**
 * 1:1 Channel Avatar Logo (1024x1024) — Blueprint Earth (v2 Universal Nano Banana Emblem)
 * Pure minimalist architectural drafting compass + globe + single crimson orbital sweep.
 * Zero episode-specific props, zero tiny text — razor-sharp from 4K down to 32x32px.
 */
export const BlueprintLogo1x1: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paperWarm, overflow: "hidden" }}>
      <Img
        src={staticFile("media/brand/brand_logo_v2_nano.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * YouTube Channel Banner (2560x1440) — Blueprint Earth (v2 Universal Engineering Collage)
 * Nano Banana architectural engraving collage (bridge, hydro turbine, compass, TBM, truss, launch tower)
 * with crisp typography strictly locked inside YouTube's center 1546x423 mobile-safe frame.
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
            color: EDITORIAL.paperInk,
            borderBottom: `2.5px solid ${EDITORIAL.paperInk}`,
            paddingBottom: 6,
            backgroundColor: "rgba(242, 237, 228, 0.72)",
            paddingLeft: 10,
            paddingRight: 10,
          }}
        >
          ENGINEERING DOCUMENTARIES
        </div>

        {/* Stacked Signature Concept A Editorial Strips */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              backgroundColor: EDITORIAL.paperInk,
              padding: "10px 34px 14px 34px",
              transform: "rotate(-1.1deg)",
              boxShadow: "0 18px 34px rgba(17,19,24,0.26)",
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
              backgroundColor: EDITORIAL.collageRed,
              padding: "10px 34px 14px 34px",
              transform: "rotate(1.0deg)",
              boxShadow: "0 18px 34px rgba(17,19,24,0.22)",
            }}
          >
            <span
              style={{
                fontFamily: FONTS.condensed,
                fontSize: 132,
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
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 4.5,
            color: EDITORIAL.paperInk,
            marginTop: 6,
            backgroundColor: "rgba(242, 237, 228, 0.78)",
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
 * Uses the universal Nano Banana architectural engraving collage with crisp center lockup
 * safely clear of Facebook's bottom-left profile avatar.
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
            color: EDITORIAL.paperInk,
            borderBottom: `2px solid ${EDITORIAL.paperInk}`,
            paddingBottom: 4,
          }}
        >
          ENGINEERING DOCUMENTARIES
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              backgroundColor: EDITORIAL.paperInk,
              padding: "6px 20px 9px 20px",
              transform: "rotate(-1.2deg)",
              boxShadow: "0 12px 24px rgba(17,19,24,0.24)",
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
              backgroundColor: EDITORIAL.collageRed,
              padding: "6px 20px 9px 20px",
              transform: "rotate(1.0deg)",
              boxShadow: "0 12px 24px rgba(17,19,24,0.20)",
            }}
          >
            <span
              style={{
                fontFamily: FONTS.condensed,
                fontSize: 78,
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
