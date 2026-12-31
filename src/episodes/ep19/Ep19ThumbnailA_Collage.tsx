import React from "react";
import { BespokeThumbnailV2 } from "../../components/v9";
import { EDITORIAL } from "../../design/tokens";

/**
 * Ep19 Bespoke Real-Photo Thumbnail — VisualParadoxSplit Archetype (v12).
 * Left: pixel-aligned sunlit turquoise Lake Bled & Bled Island.
 * Right: 1970s crimson-red / olive cyanobacteria bloom choking the exact same basin.
 * Strictly 2 crisp words ("DEAD BELOW", tiny 25.3M sub-tag dropped for 160px mobile legibility),
 * 0% overlap with the 44-char title, and 100% clear of YouTube's bottom-right 140x44px pill at 320px.
 */
export const Ep19ThumbnailA_Collage: React.FC = () => {
  return (
    <BespokeThumbnailV2
      archetype="VisualParadoxSplit"
      primaryImageSrc="media/ep19/plate_01_bled_healthy.jpg"
      secondaryImageSrc="media/ep19/plate_02_bled_bloom.jpg"
      headline="DEAD BELOW"
      subTag=""
      accent={EDITORIAL.oxidizedBrass}
    />
  );
};
