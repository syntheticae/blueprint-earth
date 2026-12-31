import React, { useMemo } from "react";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import * as THREE from "three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { SAFE_9X16 } from "../../design/tokens";
import { BlueprintPaper } from "./BlueprintPaper";
import { computeCameraAtFrame, computeCameraTelemetry, type Vec3 } from "./calloutMath";
import { formatBlueprintCaps } from "./siText";
import { V10_COLORS, V10_FONTS } from "./tokens";

export type { Vec3 };

export type CadModel3DProps = {
  children: React.ReactNode;
  cameraFrom?: Vec3;
  cameraTo?: Vec3;
  target?: Vec3;
  fov?: number;
  clipPlane?: { normal: Vec3; constant: number };
  eyebrow?: string;
  title?: string;
  drawingNumber?: string;
  /** v12.4: Optional live CAD azimuth/elevation telemetry stamp synced to the camera rig */
  showTelemetry?: boolean;
  vertical?: boolean;
};

/** Monochrome bone-white or crimson CAD wireframe edge helper for Three.js meshes. */
export const CadBlueprintEdges: React.FC<{
  threshold?: number;
  accent?: boolean;
  color?: string;
}> = ({ threshold = 18, accent = false, color }) => (
  <Edges threshold={threshold} color={color ?? (accent ? V10_COLORS.crimson : V10_COLORS.line)} />
);

const DeterministicCameraRig: React.FC<{
  cameraFrom: Vec3;
  cameraTo: Vec3;
  target: Vec3;
  clipPlane?: { normal: Vec3; constant: number };
}> = ({ cameraFrom, cameraTo, target, clipPlane }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const { camera, gl } = useThree();
  const camPos = computeCameraAtFrame(cameraFrom, cameraTo, frame, durationInFrames);

  const activePlane = useMemo(() => {
    if (!clipPlane) return [];
    const n = new THREE.Vector3(...clipPlane.normal).normalize();
    return [new THREE.Plane(n, clipPlane.constant)];
  }, [clipPlane]);

  gl.localClippingEnabled = Boolean(clipPlane);
  gl.clippingPlanes = activePlane;

  camera.position.set(camPos[0], camPos[1], camPos[2]);
  camera.lookAt(target[0], target[1], target[2]);
  return null;
};

/**
 * Blueprint Earth v10/v12.4 — Generic Single-Pass ThreeCanvas CAD Shell over BlueprintPaper.
 * Enforces dpr={1}, deterministic shared camera lerp (`computeCameraAtFrame`), SI-safe headers,
 * optional live azimuth/elevation viewport telemetry, and zero forbidden effects.
 */
export const CadModel3D: React.FC<CadModel3DProps> = ({
  children,
  cameraFrom = [6.4, 3.2, 8.2],
  cameraTo = [5.1, 2.5, 6.8],
  target = [0, 0, 0],
  fov = 34,
  clipPlane,
  eyebrow = "3D CAD CUTAWAY",
  title,
  drawingNumber,
  showTelemetry = false,
  vertical = false,
}) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const telemetry = showTelemetry
    ? computeCameraTelemetry(computeCameraAtFrame(cameraFrom, cameraTo, frame, durationInFrames), target)
    : null;

  return (
    <BlueprintPaper vertical={vertical}>
      <div style={{ position: "absolute", inset: 0 }}>
        <ThreeCanvas
          width={width}
          height={height}
          dpr={1}
          camera={{ position: cameraFrom, fov, near: 0.1, far: 100 }}
          gl={{ antialias: true, alpha: true, localClippingEnabled: Boolean(clipPlane) }}
          style={{ backgroundColor: "transparent" }}
        >
          <ambientLight intensity={0.58} />
          <hemisphereLight args={["#E8F1FC", "#0A2550", 0.55]} />
          <directionalLight position={[8, 12, 6]} intensity={1.05} color="#F4F1EA" />
          <directionalLight position={[-6, 5, -7]} intensity={0.48} color="#B8D8FF" />
          <DeterministicCameraRig
            cameraFrom={cameraFrom}
            cameraTo={cameraTo}
            target={target}
            clipPlane={clipPlane}
          />
          {children}
        </ThreeCanvas>
      </div>

      {(title || drawingNumber || telemetry) && (
        <div
          style={{
            position: "absolute",
            top: vertical ? SAFE_9X16.top - 96 : 56,
            left: vertical ? SAFE_9X16.left : 76,
            right: vertical ? SAFE_9X16.right : 76,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            pointerEvents: "none",
          }}
        >
          <div>
            <div style={{ fontFamily: V10_FONTS.mono, fontSize: vertical ? 15 : 14, fontWeight: 700, letterSpacing: "0.12em", color: V10_COLORS.brass }}>
              {formatBlueprintCaps(eyebrow)}
            </div>
            {title && (
              <div style={{ marginTop: 6, fontFamily: V10_FONTS.condensed, fontSize: vertical ? 48 : 54, fontWeight: 700, lineHeight: 0.96, color: V10_COLORS.line }}>
                {formatBlueprintCaps(title)}
              </div>
            )}
          </div>
          {(drawingNumber || telemetry) && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
              {drawingNumber && (
                <div style={{ border: `1.5px solid ${V10_COLORS.lineMuted}`, background: V10_COLORS.boxBg, padding: "6px 12px", fontFamily: V10_FONTS.mono, fontSize: 13, letterSpacing: "0.08em", color: V10_COLORS.lineMuted, whiteSpace: "nowrap" }}>
                  {formatBlueprintCaps(drawingNumber)}
                </div>
              )}
              {telemetry && (
                <div
                  data-cad-telemetry="true"
                  style={{
                    border: `1.5px solid ${V10_COLORS.brass}`,
                    background: "rgba(10, 31, 58, 0.90)",
                    padding: "4px 10px",
                    fontFamily: V10_FONTS.mono,
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: V10_COLORS.brass,
                    fontVariantNumeric: "tabular-nums",
                    whiteSpace: "nowrap",
                  }}
                >
                  {telemetry.label}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </BlueprintPaper>
  );
};
