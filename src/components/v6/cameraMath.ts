/**
 * Pure keyframe interpolation math for ContinuousCameraStage (Node-testable, zero React/Remotion runtime dependency).
 */

export type CameraKeyframe = {
  frame: number;
  fx: number;
  fy: number;
  zoom: number;
};

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function interpolateCameraKeyframes(
  frame: number,
  keyframes: CameraKeyframe[],
): { fx: number; fy: number; zoom: number } {
  if (keyframes.length === 0) {
    return { fx: 960, fy: 540, zoom: 1 };
  }
  const sorted = [...keyframes].sort((a, b) => a.frame - b.frame);
  if (frame <= sorted[0].frame) {
    return { fx: sorted[0].fx, fy: sorted[0].fy, zoom: sorted[0].zoom };
  }
  const last = sorted[sorted.length - 1];
  if (frame >= last.frame) {
    return { fx: last.fx, fy: last.fy, zoom: last.zoom };
  }

  for (let i = 0; i < sorted.length - 1; i++) {
    const a = sorted[i];
    const b = sorted[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      const span = Math.max(1, b.frame - a.frame);
      const t = easeInOutCubic((frame - a.frame) / span);
      return {
        fx: a.fx + (b.fx - a.fx) * t,
        fy: a.fy + (b.fy - a.fy) * t,
        zoom: a.zoom + (b.zoom - a.zoom) * t,
      };
    }
  }
  return { fx: last.fx, fy: last.fy, zoom: last.zoom };
}
