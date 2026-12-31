import React, { useEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { Edges } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export type CutawayPreset =
  | "borehole-strata"
  | "turbine-ring"
  | "pressure-vessel"
  | "bridge-box-girder"
  | "coil-torus";

export type Blueprint3DCutawayStageProps = {
  preset: CutawayPreset;
  eyebrow?: string;
  title?: string;
  labels?: string[];
  accent?: string;
  bgColor?: string;
  vertical?: boolean;
};

const CutawayCamera: React.FC<{ progress: number; vertical: boolean }> = ({ progress, vertical }) => {
  const { camera } = useThree();
  const yaw = interpolate(progress, [0, 1], [-0.55, 0.45], CLAMP);
  const pitch = vertical ? 0.34 : 0.30;
  const dist = vertical ? 14.8 : interpolate(progress, [0, 1], [9.4, 8.2], CLAMP);
  camera.position.set(
    Math.sin(yaw) * Math.cos(pitch) * dist,
    Math.sin(pitch) * dist,
    Math.cos(yaw) * Math.cos(pitch) * dist,
  );
  camera.lookAt(0, vertical ? -0.82 : 0, 0);
  return null;
};

const CadCutawayAssembly: React.FC<{
  preset: CutawayPreset;
  cutProgress: number;
  accent: string;
}> = ({ preset, cutProgress, accent }) => {
  // Single animated clipping plane slicing open the CAD outer shell smoothly
  const clipPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0), []);
  clipPlane.constant = interpolate(cutProgress, [0, 1], [2.4, -0.05], CLAMP);

  useEffect(() => {
    // Nothing unmanaged to dispose here; plane is plain value object
  }, [clipPlane]);

  if (preset === "coil-torus") {
    return (
      <group>
        <mesh>
          <torusGeometry args={[1.65, 0.56, 16, 42]} />
          <meshBasicMaterial color="#0D223E" transparent opacity={0.76} depthWrite={false} side={THREE.DoubleSide} clippingPlanes={[clipPlane]} />
          <Edges threshold={12} color={EDITORIAL.boneWhite} />
        </mesh>
        <mesh>
          <torusGeometry args={[1.65, 0.24, 12, 36]} />
          <meshBasicMaterial color={accent} transparent opacity={0.92} />
          <Edges threshold={16} color="#FDE68A" />
        </mesh>
      </group>
    );
  }

  if (preset === "bridge-box-girder") {
    return (
      <group rotation={[0, 0, 0]}>
        <mesh>
          <boxGeometry args={[4.4, 0.72, 2.2]} />
          <meshBasicMaterial color="#0E2A4D" transparent opacity={0.8} depthWrite={false} side={THREE.DoubleSide} clippingPlanes={[clipPlane]} />
          <Edges threshold={15} color={EDITORIAL.boneWhite} />
        </mesh>
        {[-0.8, 0, 0.8].map((zOff) => (
          <mesh key={zOff} position={[0, 0, zOff]}>
            <boxGeometry args={[4.3, 0.54, 0.12]} />
            <meshBasicMaterial color={accent} transparent opacity={0.78} />
            <Edges threshold={15} color="#F4F1EA" />
          </mesh>
        ))}
      </group>
    );
  }

  if (preset === "turbine-ring") {
    return (
      <group rotation={[0, 0, Math.PI / 2]}>
        <mesh>
          <cylinderGeometry args={[1.75, 1.75, 2.6, 28, 1, true]} />
          <meshBasicMaterial color="#0E2A4D" transparent opacity={0.62} depthWrite={false} side={THREE.DoubleSide} clippingPlanes={[clipPlane]} />
          <Edges threshold={12} color={EDITORIAL.boneWhite} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[1.05, 1.05, 2.9, 20, 1, true]} />
          <meshBasicMaterial color="#183254" transparent opacity={0.88} depthWrite={false} side={THREE.DoubleSide} />
          <Edges threshold={14} color={accent} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.38, 0.38, 3.3, 14]} />
          <meshBasicMaterial color={accent} />
          <Edges threshold={14} color={EDITORIAL.boneWhite} />
        </mesh>
      </group>
    );
  }

  // `borehole-strata` & `pressure-vessel` architectural cutaway stack (crisp monochrome open-ended CAD Edges)
  const outerH = preset === "borehole-strata" ? 3.4 : 2.5;
  return (
    <group>
      <mesh>
        <cylinderGeometry args={[1.55, 1.55, outerH, 24, 1, true]} />
        <meshBasicMaterial color="#0D2038" transparent opacity={0.62} depthWrite={false} side={THREE.DoubleSide} clippingPlanes={[clipPlane]} />
        <Edges threshold={12} color={EDITORIAL.boneWhite} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.92, 0.92, outerH + 0.14, 20, 1, true]} />
        <meshBasicMaterial color="#14365D" transparent opacity={0.82} depthWrite={false} side={THREE.DoubleSide} clippingPlanes={[clipPlane]} />
        <Edges threshold={14} color="#38BDF8" />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.36, 0.36, outerH + 0.50, 16]} />
        <meshBasicMaterial color={accent} />
        <Edges threshold={16} color="#FDE68A" />
      </mesh>
    </group>
  );
};

/**
 * Blueprint Earth v9.0 — 3D Technical CAD Cutaway Stage (`@react-three/drei` `<Edges />` + `clippingPlanes`).
 *
 * Strictly scientific architectural wireframe aesthetic (never shiny plastic toy cylinders!),
 * single-pass WebGL (`dpr={1}`) with zero bloom / ContactShadows / HDRI for fast `--gl=swangle`.
 */
export const Blueprint3DCutawayStage: React.FC<Blueprint3DCutawayStageProps> = ({
  preset,
  eyebrow,
  title,
  labels = [],
  accent = EDITORIAL.oxidizedBrass,
  bgColor = "#081222",
  vertical = false,
}) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const cutProgress = interpolate(frame, [6, Math.min(72, Math.max(24, durationInFrames - 10))], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor, overflow: "hidden" }}>
      <ThreeCanvas
        width={width}
        height={height}
        dpr={1}
        camera={{ fov: 36, near: 0.1, far: 60, position: [3.2, 2.2, 6.2] }}
        gl={{ antialias: true, alpha: false, localClippingEnabled: true }}
        style={{ backgroundColor: bgColor }}
      >
        <color attach="background" args={[bgColor]} />
        <CutawayCamera progress={progress} vertical={vertical} />
        <CadCutawayAssembly preset={preset} cutProgress={cutProgress} accent={accent} />
      </ThreeCanvas>

      {(eyebrow || title) && (
        <div
          style={{
            position: "absolute",
            top: vertical ? 178 : 62,
            left: vertical ? SAFE_9X16.left : 92,
            right: vertical ? SAFE_9X16.right : 92,
            pointerEvents: "none",
          }}
        >
          {eyebrow && (
            <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 3.2, color: accent }}>
              {eyebrow}
            </div>
          )}
          {title && (
            <div
              style={{
                marginTop: 6,
                fontFamily: FONTS.condensed,
                fontSize: vertical ? 60 : 74,
                fontWeight: 700,
                lineHeight: 0.94,
                color: EDITORIAL.boneWhite,
                textTransform: "uppercase",
              }}
            >
              {title}
            </div>
          )}
        </div>
      )}

      {/* Up to 3 clean floating architectural labels */}
      {labels.length > 0 && (
        <div
          style={{
            position: "absolute",
            ...(vertical
              ? {
                  left: SAFE_9X16.left,
                  right: SAFE_9X16.right,
                  bottom: 655,
                  backgroundColor: "rgba(8, 18, 34, 0.86)",
                  borderLeft: `3px solid ${accent}`,
                  padding: "10px 16px",
                }
              : { right: 92, bottom: 110 }),
            display: "flex",
            flexDirection: "column",
            gap: 10,
            pointerEvents: "none",
          }}
        >
          {labels.slice(0, 3).map((lbl, idx) => (
            <div
              key={lbl}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                opacity: interpolate(frame, [2 + idx * 4, 14 + idx * 4], [0, 1], CLAMP),
              }}
            >
              <span style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, color: accent }}>
                {`0${idx + 1}`}
              </span>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: 1.8,
                  color: EDITORIAL.boneWhite,
                }}
              >
                {lbl}
              </span>
            </div>
          ))}
        </div>
      )}
    </AbsoluteFill>
  );
};
