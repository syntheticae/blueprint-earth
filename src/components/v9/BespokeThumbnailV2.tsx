import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { fitText } from "@remotion/layout-utils";
import { EDITORIAL, FONTS } from "../../design/tokens";

export const THUMBNAIL_V2_ARCHETYPES = [
  "VisualParadoxSplit",
  "XRayGlowCutaway",
  "ImpossibleScaleArrow",
] as const;

export type ThumbnailV2Archetype = (typeof THUMBNAIL_V2_ARCHETYPES)[number];

export type BespokeThumbnailV2Props = {
  archetype: ThumbnailV2Archetype;
  primaryImageSrc: string;
  /** Optional contrast/secondary frame used by `VisualParadoxSplit`. */
  secondaryImageSrc?: string;
  /** Strictly 0–4 punchy words (never repeat the full video title!). */
  headline: string;
  /** Optional tiny 1–2 word sub-tag (zero boxed white borders!). */
  subTag?: string;
  accent?: string;
  /** Focal glow/arrow target coordinate inside 1280x720 frame. */
  focalX?: number;
  focalY?: number;
  /** Optional arrow tail coordinate for `ImpossibleScaleArrow`. */
  arrowStartX?: number;
  arrowStartY?: number;
};

/**
 * Blueprint Earth v9.0 — Bespoke High-CTR Thumbnail V2 (0–4 Words Max, Zero Boxed Stickers).
 *
 * Retires the repetitive Ep13/Ep14 ribbon + white-border metric box template.
 * Rotates across 3 distinct visual-mystery archetypes locked to Blueprint Earth's
 * brand palette (Navy #0E2A4D, Pitch Black #111318, Warm Cream #F2EDE4 + 1 accent),
 * keeping YouTube's bottom-right 140x44px duration badge (`x >= 1040, y >= 610`) 100% clear.
 */
export const BespokeThumbnailV2: React.FC<BespokeThumbnailV2Props> = ({
  archetype,
  primaryImageSrc,
  secondaryImageSrc,
  headline,
  subTag,
  accent = EDITORIAL.oxidizedBrass,
  focalX = 860,
  focalY = 360,
  arrowStartX = 560,
  arrowStartY = 230,
}) => {
  const words = headline.trim().split(/\s+/).filter(Boolean).slice(0, 4);
  const shortHeadline = words.join(" ").toUpperCase();
  const fitted = fitText({
    fontFamily: FONTS.condensed,
    text: shortHeadline || "IMPOSSIBLE",
    withinWidth: archetype === "VisualParadoxSplit" ? 960 : 620,
  });
  const fontSize = Math.max(
    88,
    Math.min(archetype === "VisualParadoxSplit" ? 152 : 168, Math.round(fitted.fontSize)),
  );

  if (archetype === "VisualParadoxSplit") {
    return (
      <AbsoluteFill style={{ backgroundColor: EDITORIAL.paperInk, overflow: "hidden" }}>
        {/* Left half */}
        <div style={{ position: "absolute", inset: 0, clipPath: "polygon(0% 0%, 54% 0%, 46% 100%, 0% 100%)" }}>
          <Img src={staticFile(primaryImageSrc)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        {/* Right half */}
        <div style={{ position: "absolute", inset: 0, clipPath: "polygon(54% 0%, 100% 0%, 100% 100%, 46% 100%)" }}>
          <Img
            src={staticFile(secondaryImageSrc ?? primaryImageSrc)}
            style={{ width: "100%", height: "100%", objectFit: "cover", filter: secondaryImageSrc ? undefined : "grayscale(1) contrast(1.22)" }}
          />
          {!secondaryImageSrc && (
            <AbsoluteFill style={{ backgroundColor: "rgba(14, 42, 77, 0.34)" }} />
          )}
        </div>
        {/* Clean contrast band behind giant 0–4 word mystery headline */}
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(11,15,24,0.84) 0%, rgba(11,15,24,0.62) 28%, rgba(11,15,24,0.06) 48%, rgba(11,15,24,0.36) 100%)",
          }}
        />
        {/* Crisp diagonal razor divider starting cleanly below headline + subTag (zero text strike-through!) */}
        <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: "absolute", inset: 0 }}>
          <line x1={656} y1={246} x2={589} y2={720} stroke={accent} strokeWidth={8} strokeLinecap="round" />
          <circle cx={656} cy={246} r={6} fill={accent} />
        </svg>
        <div style={{ position: "absolute", top: 36, left: 54, right: 54, textAlign: "center" }}>
          <div
            style={{
              fontFamily: FONTS.condensed,
              fontSize,
              fontWeight: 700,
              lineHeight: 0.9,
              color: EDITORIAL.paperWarm,
              textShadow: "0 12px 36px rgba(0,0,0,0.96)",
              letterSpacing: -1,
            }}
          >
            {shortHeadline}
          </div>
          {subTag && (
            <div
              style={{
                marginTop: 10,
                fontFamily: FONTS.mono,
                fontSize: 36,
                fontWeight: 700,
                letterSpacing: 5,
                color: accent,
                textShadow: "0 4px 18px rgba(0,0,0,1), 0 0 10px rgba(0,0,0,0.92)",
                textTransform: "uppercase",
              }}
            >
              {subTag}
            </div>
          )}
        </div>
      </AbsoluteFill>
    );
  }

  if (archetype === "XRayGlowCutaway") {
    return (
      <AbsoluteFill style={{ backgroundColor: EDITORIAL.paperInk, overflow: "hidden" }}>
        <Img src={staticFile(primaryImageSrc)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <AbsoluteFill
          style={{
            background: "linear-gradient(90deg, rgba(14,42,77,0.82) 0%, rgba(14,42,77,0.32) 48%, rgba(17,19,24,0.12) 100%)",
          }}
        />
        {/* Clean X-Ray hairline metrology reticle pinned to internal focal point (ZERO boxes!) */}
        <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: "absolute", inset: 0 }}>
          <circle cx={focalX} cy={focalY} r={88} fill="none" stroke={accent} strokeWidth={4} strokeDasharray="12 10" />
          <circle cx={focalX} cy={focalY} r={14} fill={accent} />
          <line x1={focalX} y1={Math.max(40, focalY - 140)} x2={focalX} y2={focalY - 96} stroke={EDITORIAL.paperWarm} strokeWidth={4} />
          <line x1={focalX} y1={focalY + 96} x2={focalX} y2={Math.min(585, focalY + 140)} stroke={EDITORIAL.paperWarm} strokeWidth={4} />
        </svg>
        <div style={{ position: "absolute", left: 56, top: "50%", transform: "translateY(-50%)", maxWidth: 610 }}>
          <div
            style={{
              fontFamily: FONTS.condensed,
              fontSize,
              fontWeight: 700,
              lineHeight: 0.9,
              color: EDITORIAL.paperWarm,
              textShadow: "0 14px 40px rgba(0,0,0,0.92)",
              letterSpacing: -1.5,
            }}
          >
            {shortHeadline}
          </div>
          {subTag && (
            <div
              style={{
                marginTop: 14,
                fontFamily: FONTS.mono,
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: 3.6,
                color: accent,
                textShadow: "0 4px 18px rgba(0,0,0,0.96)",
                textTransform: "uppercase",
              }}
            >
              {subTag}
            </div>
          )}
        </div>
      </AbsoluteFill>
    );
  }

  // `ImpossibleScaleArrow`
  const midX = (arrowStartX + focalX) / 2;
  const midY = Math.min(arrowStartY, focalY) - 70;
  const headAng = Math.atan2(focalY - midY, focalX - midX);
  const hx1 = focalX - 30 * Math.cos(headAng - 0.5);
  const hy1 = focalY - 30 * Math.sin(headAng - 0.5);
  const hx2 = focalX - 30 * Math.cos(headAng + 0.5);
  const hy2 = focalY - 30 * Math.sin(headAng + 0.5);

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paperInk, overflow: "hidden" }}>
      <Img src={staticFile(primaryImageSrc)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <AbsoluteFill
        style={{
          background: "linear-gradient(125deg, rgba(17,19,24,0.82) 0%, rgba(17,19,24,0.22) 52%, rgba(17,19,24,0.08) 100%)",
        }}
      />
      <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: "absolute", inset: 0 }}>
        <path
          d={`M ${arrowStartX} ${arrowStartY} Q ${midX} ${midY} ${focalX} ${focalY}`}
          fill="none"
          stroke={accent}
          strokeWidth={11}
          strokeLinecap="round"
        />
        <polygon points={`${focalX},${focalY} ${hx1},${hy1} ${hx2},${hy2}`} fill={accent} />
      </svg>
      <div style={{ position: "absolute", top: 64, left: 56, maxWidth: 620 }}>
        <div
          style={{
            fontFamily: FONTS.condensed,
            fontSize,
            fontWeight: 700,
            lineHeight: 0.9,
            color: EDITORIAL.paperWarm,
            textShadow: "0 14px 42px rgba(0,0,0,0.95)",
            letterSpacing: -1.5,
          }}
        >
          {shortHeadline}
        </div>
        {subTag && (
          <div
            style={{
              marginTop: 12,
              fontFamily: FONTS.mono,
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: 3.4,
              color: accent,
              textShadow: "0 4px 18px rgba(0,0,0,0.96)",
              textTransform: "uppercase",
            }}
          >
            {subTag}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
