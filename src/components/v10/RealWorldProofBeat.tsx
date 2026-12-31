import React from "react";
import { AbsoluteFill } from "remotion";
import { SAFE_9X16 } from "../../design/tokens";
import { CinemaMediaPlate } from "../CinemaCameraRig";
import { CircularMagnifierLoupe } from "../v9/ScientificEvidenceOverlay";
import { computeReuseStartSec } from "./calloutMath";
import { formatBlueprintCaps } from "./siText";
import { V10_COLORS, V10_FONTS, V10_STROKE } from "./tokens";

export { computeReuseStartSec };

export type RealWorldProofBeatProps = {
  videoSrc?: string;
  imageSrc: string;
  fieldStamp?: string;
  loupe?: Omit<Parameters<typeof CircularMagnifierLoupe>[0], "imageSrc">;
  preset?: "dolly-in" | "dolly-out";
  seed?: string;
  vertical?: boolean;
  /** v11.3: false by default so single-pass 6-8.5s B-roll plays once cleanly without looping seams. */
  loopVideo?: boolean;
  /** v12.4: Optional start offset in seconds (mapped to `@remotion/media` `trimBefore`) so 2x+ reused clips never replay frame 0. */
  startFromSec?: number;
  /** Optional transient v11 overlays (BrollStickerCallout, BrollFloatingChart, BrollMarkerHighlight, BrollKineticStatPill). */
  children?: React.ReactNode;
};

/**
 * World 3 Typed Wrapper — Daylight Full-HD Real-World Proof footage/photo + optional loupe, v11 overlays & stamp.
 * Hard-capped in audit_v82_pacing.py so static photos never turn episodes into slideshows.
 */
export const RealWorldProofBeat: React.FC<RealWorldProofBeatProps> = ({
  videoSrc,
  imageSrc,
  fieldStamp,
  loupe,
  preset = "dolly-in",
  seed = "v10-proof",
  vertical = false,
  loopVideo = false,
  startFromSec,
  children,
}) => {
  return (
    <AbsoluteFill data-world="real-world-proof" style={{ overflow: "hidden", backgroundColor: "#0E2440" }}>
      <CinemaMediaPlate
        videoSrc={videoSrc}
        imageSrc={imageSrc}
        lightingMode="daylight"
        preset={preset}
        seed={seed}
        loopVideo={loopVideo}
        startFromSec={startFromSec}
      />

      {loupe && <CircularMagnifierLoupe imageSrc={imageSrc} {...loupe} />}

      {children}

      {fieldStamp && (
        <div
          style={{
            position: "absolute",
            top: vertical ? SAFE_9X16.top - 96 : 48,
            left: vertical ? SAFE_9X16.left : 68,
            background: "rgba(10, 31, 58, 0.84)",
            border: `${V10_STROKE.hairline}px solid ${V10_COLORS.lineMuted}`,
            borderLeft: `4px solid ${V10_COLORS.brass}`,
            padding: "8px 14px",
            fontFamily: V10_FONTS.mono,
            fontSize: vertical ? 14 : 15,
            fontWeight: 700,
            letterSpacing: "0.09em",
            color: V10_COLORS.line,
            pointerEvents: "none",
          }}
        >
          {formatBlueprintCaps(fieldStamp)}
        </div>
      )}
    </AbsoluteFill>
  );
};
