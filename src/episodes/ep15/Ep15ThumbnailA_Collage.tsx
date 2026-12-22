import React from "react";
import { BespokeThumbnailV2 } from "../../components/v9";
import { EDITORIAL } from "../../design/tokens";

/**
 * Ep15 Bespoke High-CTR Thumbnail V2 (`ImpossibleScaleArrow` archetype).
 *
 * - Strictly 3 words ("IT EATS CONCRETE") — ZERO verbatim repetition of the 53-char title
 *   ("Why Tiny Water Bubbles Can Break a 200-Meter Mega-Dam").
 * - Zero opaque boxed stickers or ribbons.
 * - Curved oxidized-brass arrow sweeps cleanly from left headline directly into the violent
 *   roaring spillway chute on the right, keeping YouTube's bottom-right 140x44px pill 100% clear.
 */
export const Ep15ThumbnailA_Collage: React.FC = () => {
  return (
    <BespokeThumbnailV2
      archetype="ImpossibleScaleArrow"
      primaryImageSrc="media/ep15/ep15_thumb_hero.jpg"
      headline="IT EATS CONCRETE"
      subTag="6.5MM"
      accent={EDITORIAL.oxidizedBrass}
      arrowStartX={305}
      arrowStartY={252}
      focalX={930}
      focalY={395}
    />
  );
};
