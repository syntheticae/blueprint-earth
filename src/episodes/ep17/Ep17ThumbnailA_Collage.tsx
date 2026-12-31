import React from "react";
import { EDITORIAL } from "../../design/tokens";
import { BespokeThumbnailV2 } from "../../components/v9";

/**
 * Ep17 Bespoke Thumbnail V2 (`XRayGlowCutaway` archetype — Cycle-3 Step 3!).
 * - Strictly 3 words (`WHY IT SINKS`), 0% word overlap with 52-char title
 *   ("How Loose Gravel Stops a 40-Ton Truck Without Brakes").
 * - Real daylight photo (never navy blueprint thumbnail).
 * - Reticle pinned to buried front tire & pebble bow-wave at (820, 465),
 *   keeping bottom-right YouTube 320px duration pill (x>=1040, y>=610) 100% clear.
 */
export const Ep17ThumbnailA_Collage: React.FC = () => {
  return (
    <BespokeThumbnailV2
      archetype="XRayGlowCutaway"
      primaryImageSrc="media/ep17/thumb_truck_gravel_ramp_hero.jpg"
      headline="WHY IT SINKS"
      accent={EDITORIAL.oxidizedBrass}
      focalX={820}
      focalY={465}
    />
  );
};
