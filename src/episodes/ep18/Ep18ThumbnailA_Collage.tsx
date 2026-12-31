import React from "react";
import { EDITORIAL } from "../../design/tokens";
import { BespokeThumbnailV2 } from "../../components/v9";

/**
 * Ep18 Bespoke Thumbnail V2 (`ImpossibleScaleArrow` archetype — rotating after Ep17 `XRayGlowCutaway`).
 * - Strictly 3 words (`DIG THIS SIDE`), 0% word overlap with 49-char curiosity-gap title
 *   ("Why the 14,500-Ton Leaning Tower Still Won't Fall").
 * - Sunlit real-photo editorial Leaning Tower of Pisa (zero navy blueprint thumbnail, zero boxes).
 * - Sweeping oxidized-brass arrow points directly beneath the raised north (left) foundation plinth
 *   at (635, 588), keeping YouTube's bottom-right 320px duration pill (x>=1040, y>=610) 100% clear.
 */
export const Ep18ThumbnailA_Collage: React.FC = () => {
  return (
    <BespokeThumbnailV2
      archetype="ImpossibleScaleArrow"
      primaryImageSrc="media/ep18/plate_pisa_hero_daylight.jpg"
      headline="DIG THIS SIDE"
      accent={EDITORIAL.oxidizedBrass}
      arrowStartX={350}
      arrowStartY={330}
      focalX={672}
      focalY={606}
    />
  );
};
