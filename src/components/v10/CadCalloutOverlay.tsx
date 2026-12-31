import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  clampCalloutBox,
  computeCalloutElbow,
  projectCadPoint3D,
  type CadCameraRigConfig,
  type CadGroupTransform,
  type Vec3,
} from "./calloutMath";
import { estimateBlueprintTextWidth, formatBlueprintCaps } from "./siText";
import { V10_COLORS, V10_FONTS } from "./tokens";

export type CadCallout = {
  id: string;
  /** Target point on the 3D model in 1920x1080 (or 1080x1920 when vertical) coords (optional when anchor3D is provided) */
  tx?: number;
  ty?: number;
  /** v12.4: Optional 3D local/world anchor point projected dynamically per frame via `cameraRig` (eliminates manual tx/ty guesswork!) */
  anchor3D?: Vec3;
  /** Label anchor top-left corner */
  lx: number;
  ly: number;
  label: string;
  sublabel: string;
  accent?: "brass" | "crimson";
  revealFrame: number;
};

export type CadCalloutOverlayProps = {
  callouts: CadCallout[];
  vertical?: boolean;
  /** v12.4: Matching CadModel3D camera rig used to dynamically project `anchor3D` callouts */
  cameraRig?: CadCameraRigConfig;
  /** v12.4: Optional static or frame-animated mesh group transform matching the Three.js `<group>` */
  groupTransform?: CadGroupTransform | ((frame: number, durationInFrames: number) => CadGroupTransform);
  /** v12.4: Auto-clamp label cards inside SAFE_16X9 / SAFE_9X16 bounds (lx + boxW <= 905 on 9:16; default true) */
  clampToSafeArea?: boolean;
};

/**
 * Blueprint Earth v12.4 — Shared Animated 3D CAD Leader-Line & Callout Overlay.
 * Supports deterministic live 3D-to-2D projection (`anchor3D` + `cameraRig`), center-based elbow routing
 * (`computeCalloutElbow`), safe-area box clamping (`clampCalloutBox`), auto-fit card widths,
 * SI-unit-safe caps (`formatBlueprintCaps`), marching-ants leaders, and expanding target reticles.
 */
export const CadCalloutOverlay: React.FC<CadCalloutOverlayProps> = ({
  callouts,
  vertical = false,
  cameraRig,
  groupTransform,
  clampToSafeArea = true,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const w = vertical ? 1080 : 1920;
  const h = vertical ? 1920 : 1080;
  const activeGroupTransform =
    typeof groupTransform === "function" ? groupTransform(frame, durationInFrames) : groupTransform;

  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 14 }}
    >
      {callouts.map((c, idx) => {
        const p = interpolate(frame, [c.revealFrame, c.revealFrame + 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        if (p <= 0.02) return null;

        let targetX = c.tx ?? w * 0.5;
        let targetY = c.ty ?? h * 0.5;
        if (c.anchor3D && cameraRig) {
          const projected = projectCadPoint3D({
            point3D: c.anchor3D,
            cameraFrom: cameraRig.cameraFrom,
            cameraTo: cameraRig.cameraTo,
            target: cameraRig.target,
            fov: cameraRig.fov,
            frame,
            durationInFrames,
            width: w,
            height: h,
            groupTransform: activeGroupTransform,
          });
          if (!projected.visible) return null;
          targetX = projected.tx;
          targetY = projected.ty;
        }

        const isCrimson = c.accent === "crimson";
        const strokeHex = isCrimson ? "#FFFFFF" : V10_COLORS.brass;
        const dotFill = isCrimson ? V10_COLORS.crimsonPillBg : V10_COLORS.brass;
        const labelFontSize = vertical ? 21 : 18;
        const subFontSize = vertical ? 18 : 16;
        const displayLabel = formatBlueprintCaps(c.label);
        const displaySublabel = formatBlueprintCaps(c.sublabel);
        const minW = vertical ? 390 : 380;
        const maxW = vertical ? 540 : 560;
        const neededW =
          Math.max(
            estimateBlueprintTextWidth(displayLabel, labelFontSize, "mono"),
            estimateBlueprintTextWidth(displaySublabel, subFontSize, "mono"),
          ) + 34;
        const boxW = Math.min(maxW, Math.max(minW, neededW));
        const boxH = vertical ? 84 : 74;
        const { lx, ly } = clampToSafeArea
          ? clampCalloutBox(c.lx, c.ly, boxW, boxH, vertical)
          : { lx: c.lx, ly: c.ly };

        const { anchorX, elbowX } = computeCalloutElbow(lx, boxW, targetX, 18);
        const elbowY = ly + boxH / 2;
        const curX = elbowX + (targetX - elbowX) * p;
        const curY = elbowY + (targetY - elbowY) * p;
        const ang = Math.atan2(targetY - elbowY, targetX - elbowX);
        const ah = 11;
        const p1x = curX - Math.cos(ang - 0.42) * ah;
        const p1y = curY - Math.sin(ang - 0.42) * ah;
        const p2x = curX - Math.cos(ang + 0.42) * ah;
        const p2y = curY - Math.sin(ang + 0.42) * ah;

        const localAge = Math.max(0, frame - c.revealFrame);
        const dashOffset = -(localAge * 0.85);
        const pulseCycle = ((localAge + idx * 11) % 36) / 36;
        const landingGlow = interpolate(localAge, [0, 12, 34], [0, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <g key={c.id} opacity={Math.min(1, p * 1.4)}>
            <line
              x1={anchorX}
              y1={elbowY}
              x2={elbowX}
              y2={elbowY}
              stroke={strokeHex}
              strokeWidth={2.4}
            />
            <line
              x1={elbowX}
              y1={elbowY}
              x2={curX}
              y2={curY}
              stroke={strokeHex}
              strokeWidth={2.4}
              strokeDasharray="7 4"
              strokeDashoffset={dashOffset.toFixed(1)}
            />
            {p > 0.45 && (
              <polygon
                points={`${curX},${curY} ${p1x},${p1y} ${p2x},${p2y}`}
                fill={dotFill}
              />
            )}
            {p > 0.9 && (
              <circle
                cx={targetX}
                cy={targetY}
                r={6 + pulseCycle * 16}
                fill="none"
                stroke={dotFill}
                strokeWidth={2}
                opacity={(1 - pulseCycle) * 0.78}
              />
            )}
            <circle cx={targetX} cy={targetY} r={6} fill={dotFill} stroke="#FFFFFF" strokeWidth={2} />

            <rect
              x={lx}
              y={ly}
              width={boxW}
              height={boxH}
              rx={4}
              fill={isCrimson ? V10_COLORS.crimsonPillBg : "rgba(10, 31, 58, 0.94)"}
              stroke={landingGlow > 0.2 ? "#FFFFFF" : isCrimson ? "#FFFFFF" : V10_COLORS.brass}
              strokeWidth={2.2 + landingGlow * 1.4}
            />
            <text
              x={lx + 16}
              y={ly + (vertical ? 34 : 30)}
              fontFamily={V10_FONTS.mono}
              fontSize={labelFontSize}
              fontWeight={700}
              fill={isCrimson ? "#FFFFFF" : V10_COLORS.brass}
            >
              {displayLabel}
            </text>
            <text
              x={lx + 16}
              y={ly + (vertical ? 64 : 56)}
              fontFamily={V10_FONTS.mono}
              fontSize={subFontSize}
              fontWeight={600}
              fill="#FFFFFF"
            >
              {displaySublabel}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
