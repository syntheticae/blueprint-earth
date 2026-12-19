/**
 * Blueprint Earth v6 — Continuous World Camera Stage (implements `.agents/skills/cinematic-camera`).
 *
 * Builds ONE unified 2.2x–2.5x world canvas and glides a single camera across focal coordinates
 * `(fx, fy, zoom)` so diagrams, blueprints, and cutouts share spatial reality instead of popping in a void.
 */

import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL } from "../../design/tokens";
import { CameraKeyframe, interpolateCameraKeyframes } from "./cameraMath";

export { interpolateCameraKeyframes };
export type { CameraKeyframe };

export type ContinuousCameraStageProps = {
  worldWidth?: number;
  worldHeight?: number;
  keyframes: CameraKeyframe[];
  backgroundColor?: string;
  showBlueprintGrid?: boolean;
  gridColor?: string;
  children: React.ReactNode;
};

export const ContinuousCameraStage: React.FC<ContinuousCameraStageProps> = ({
  worldWidth = 4200,
  worldHeight = 2200,
  keyframes,
  backgroundColor = EDITORIAL.obsidian,
  showBlueprintGrid = true,
  gridColor = "rgba(244, 241, 234, 0.05)",
  children,
}) => {
  const frame = useCurrentFrame();
  const { width: viewW, height: viewH } = useVideoConfig();
  const { fx, fy, zoom } = interpolateCameraKeyframes(frame, keyframes);

  return (
    <AbsoluteFill style={{ backgroundColor, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          width: worldWidth,
          height: worldHeight,
          transform: `translate3d(${viewW / 2 - fx}px, ${viewH / 2 - fy}px, 0) scale(${zoom})`,
          transformOrigin: `${fx}px ${fy}px`,
          backgroundImage: showBlueprintGrid
            ? [
                `linear-gradient(${gridColor} 1px, transparent 1px)`,
                `linear-gradient(90deg, ${gridColor} 1px, transparent 1px)`,
              ].join(", ")
            : undefined,
          backgroundSize: showBlueprintGrid ? "96px 96px" : undefined,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
