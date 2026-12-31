import React from "react";
import { BespokeThumbnailV2 } from "../../components/v9";
import { EDITORIAL } from "../../design/tokens";

/**
 * Ep20 Bespoke Real-Photo Thumbnail — XRayGlowCutaway Archetype (v12).
 * Real sunlit Beale AFB desert runway SR-71 Blackbird photo with metallic drip pan beneath the wing belly.
 * Strictly 3 crisp words ("SEALS AT 300°C", zero tiny subTag clutter at 160px), 0% overlap with the
 * 46-char title ("The Mach 3.2 Jet Built to Leak Fuel on Runways"), metrology reticle pinned directly
 * onto the leaking wing-belly seam & drip zone (705, 510), 100% clear of YouTube's bottom-right 320px pill.
 */
export const Ep20ThumbnailA_Collage: React.FC = () => {
  return (
    <BespokeThumbnailV2
      archetype="XRayGlowCutaway"
      primaryImageSrc="media/ep20/plate_01_sr71_runway.jpg"
      headline="SEALS AT 300°C"
      subTag=""
      accent={EDITORIAL.oxidizedBrass}
      focalX={700}
      focalY={545}
    />
  );
};
