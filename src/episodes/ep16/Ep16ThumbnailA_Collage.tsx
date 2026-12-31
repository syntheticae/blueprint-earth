import React from "react";
import { BespokeThumbnailV2 } from "../../components/v9";
import { EDITORIAL } from "../../design/tokens";

/**
 * Ep16 Bespoke High-CTR Thumbnail V2 (`VisualParadoxSplit` archetype — rotating from Ep15's `ImpossibleScaleArrow`).
 *
 * - Strictly 4 editorial words combined: "STUCK AT ZERO" (3) + "59.3HZ" (1) — ZERO verbatim repetition
 *   of the 53-char title ("Why Power Plants Can't Restart After a Total Blackout").
 * - Pixel-aligned Manhattan skyline diagonally split across golden energized power (left) vs
 *   100% pitch-black total blackout (right), razor-clean oxidized-brass split line, zero boxed stickers,
 *   and 100% clear of YouTube's bottom-right 140x44px duration badge at 320px mobile width.
 */
export const Ep16ThumbnailA_Collage: React.FC = () => {
  return (
    <BespokeThumbnailV2
      archetype="VisualParadoxSplit"
      primaryImageSrc="media/ep16/ep16_thumb_lit_aligned.jpg"
      secondaryImageSrc="media/ep16/ep16_thumb_dark_blackout.jpg"
      headline="STUCK AT ZERO"
      subTag="59.3HZ"
      accent={EDITORIAL.oxidizedBrass}
    />
  );
};
