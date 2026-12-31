import React, { useEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { noise3D } from "@remotion/noise";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export type FieldMode = "gravity-well" | "wave-interference" | "magnetic-flux" | "stress-bend";

export type Blueprint3DFieldStageProps = {
  mode: FieldMode;
  eyebrow?: string;
  title?: string;
  formula?: string;
  metricTag?: string;
  accent?: string;
  lineColor?: string;
  bgColor?: string;
  vertical?: boolean;
};

const CameraOrbit: React.FC<{ progress: number; vertical: boolean }> = ({ progress, vertical }) => {
  const { camera } = useThree();
  const yaw = interpolate(progress, [0, 1], [-0.42, 0.36], CLAMP);
  const pitch = vertical ? 0.56 : interpolate(progress, [0, 1], [0.48, 0.36], CLAMP);
  const dist = vertical ? 11.4 : interpolate(progress, [0, 1], [8.6, 7.4], CLAMP);
  camera.position.set(
    Math.sin(yaw) * Math.cos(pitch) * dist,
    Math.sin(pitch) * dist + 0.6,
    Math.cos(yaw) * Math.cos(pitch) * dist,
  );
  camera.lookAt(0, vertical ? -0.45 : 0.28, 0);
  return null;
};

const DeformableFieldMesh: React.FC<{
  mode: FieldMode;
  frame: number;
  lineColor: string;
  accent: string;
}> = ({ mode, frame, lineColor, accent }) => {
  const segs = 34;
  const size = 9.0;
  const t = frame * 0.04;

  const { geometry, linePositions } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(size, size, segs, segs);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position as THREE.BufferAttribute;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const r = Math.sqrt(x * x + z * z);
      let y = 0;
      if (mode === "gravity-well") {
        const pulse = 1.0 + 0.08 * Math.sin(t * 2.0);
        y = -2.2 * pulse * Math.exp(-0.24 * r * r) + 0.16 * noise3D("gw", x * 0.28, z * 0.28, t * 0.35);
      } else if (mode === "wave-interference") {
        const d1 = Math.sqrt((x + 1.8) ** 2 + z ** 2);
        const d2 = Math.sqrt((x - 1.8) ** 2 + z ** 2);
        y = 0.58 * Math.sin(d1 * 2.1 - t * 2.6) * Math.exp(-0.14 * d1) + 0.58 * Math.sin(d2 * 2.1 - t * 2.6) * Math.exp(-0.14 * d2);
      } else if (mode === "magnetic-flux") {
        const dipole = (x * x - z * z) / Math.max(1.2, r * r + 1.0);
        y = 1.25 * dipole * Math.exp(-0.16 * r) + 0.22 * noise3D("mf", x * 0.35, z * 0.35, t * 0.6);
      } else {
        // stress-bend beam curvature
        y = -0.095 * x * x + 0.35 * Math.sin(x * 0.85 - t * 1.8) * Math.exp(-0.18 * z * z);
      }
      pos.setY(i, y);
    }
    pos.needsUpdate = true;

    // Lightweight quad-grid LineSegments (crisper than triangle diagonal wireframes!)
    const row = segs + 1;
    const pts: number[] = [];
    for (let rz = 0; rz < row; rz++) {
      for (let cx = 0; cx < row; cx++) {
        const idx = rz * row + cx;
        const x0 = pos.getX(idx);
        const y0 = pos.getY(idx);
        const z0 = pos.getZ(idx);
        if (cx + 1 < row) {
          const idxR = rz * row + (cx + 1);
          pts.push(x0, y0, z0, pos.getX(idxR), pos.getY(idxR), pos.getZ(idxR));
        }
        if (rz + 1 < row) {
          const idxD = (rz + 1) * row + cx;
          pts.push(x0, y0, z0, pos.getX(idxD), pos.getY(idxD), pos.getZ(idxD));
        }
      }
    }
    return { geometry: geo, linePositions: new Float32Array(pts) };
  }, [mode, t]);

  const gridGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    return g;
  }, [linePositions]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      gridGeo.dispose();
    };
  }, [geometry, gridGeo]);

  // Accent beacon marker showing peak stress / core singularity / dipole node
  const markerY =
    mode === "gravity-well"
      ? 0.28 + Math.sin(t * 2.2) * 0.1
      : mode === "wave-interference"
        ? 0.34 + Math.sin(t * 2.6) * 0.14
        : mode === "magnetic-flux"
          ? 0.52
          : 0.42 + Math.sin(t * 1.8) * 0.12;

  return (
    <group>
      {/* Subtle occluded base surface so rear lines gain genuine 3D depth separation */}
      <mesh geometry={geometry} position={[0, -0.02, 0]}>
        <meshBasicMaterial color="#0A1829" transparent opacity={0.78} side={THREE.DoubleSide} />
      </mesh>
      <lineSegments geometry={gridGeo}>
        <lineBasicMaterial color={lineColor} transparent opacity={0.86} />
      </lineSegments>

      {/* Crisp geometric focal ring (single-pass wireframe torus, never plastic sphere) */}
      <mesh position={[0, markerY, 0]} rotation={[Math.PI / 2, 0, t * 0.5]}>
        <torusGeometry args={[mode === "gravity-well" ? 0.85 : 0.62, 0.032, 8, 42]} />
        <meshBasicMaterial color={accent} />
      </mesh>
      <mesh position={[0, markerY, 0]} rotation={[Math.PI / 2 + 0.42, t * 0.4, 0]}>
        <torusGeometry args={[mode === "gravity-well" ? 1.18 : 0.92, 0.018, 6, 42]} />
        <meshBasicMaterial color={EDITORIAL.boneWhite} transparent opacity={0.58} />
      </mesh>
    </group>
  );
};

/**
 * Blueprint Earth v9.0 — 3D Deformable Scientific Wireframe Field Stage.
 *
 * Single-pass WebGL quad-grid surface driven strictly by Remotion `useCurrentFrame()`
 * + `@remotion/noise` (zero ContactShadows, zero HDRI, zero bloom -> fast `--gl=swangle`!).
 * Inspired by Warp Drive's deformable spacetime mesh for physics/engineering peaks.
 */
export const Blueprint3DFieldStage: React.FC<Blueprint3DFieldStageProps> = ({
  mode,
  eyebrow,
  title,
  formula,
  metricTag,
  accent = EDITORIAL.oxidizedBrass,
  lineColor = "#DCE8F4",
  bgColor = "#060B15",
  vertical = false,
}) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor, overflow: "hidden" }}>
      <ThreeCanvas
        width={width}
        height={height}
        dpr={1}
        camera={{ fov: 38, near: 0.1, far: 80, position: [0, 4.5, 8.2] }}
        gl={{ antialias: true, alpha: false }}
        style={{ backgroundColor: bgColor }}
      >
        <color attach="background" args={[bgColor]} />
        <fog attach="fog" args={[bgColor, 8.5, 22]} />
        <CameraOrbit progress={progress} vertical={vertical} />
        <DeformableFieldMesh mode={mode} frame={frame} lineColor={lineColor} accent={accent} />
      </ThreeCanvas>

      {/* Clean minimal editorial typography (v11 header collision guard when title + formula > 34 chars) */}
      {(() => {
        const stackFormula = !vertical && Boolean(title && formula && title.length + formula.length > 34);
        return (
          <>
            {(eyebrow || title) && (
              <div
                style={{
                  position: "absolute",
                  top: vertical ? 178 : 62,
                  left: vertical ? SAFE_9X16.left : 92,
                  right: vertical ? SAFE_9X16.right : stackFormula ? 92 : 420,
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
                      fontSize: vertical ? 62 : 76,
                      fontWeight: 700,
                      lineHeight: 0.94,
                      color: EDITORIAL.boneWhite,
                      textTransform: "uppercase",
                      textShadow: "0 6px 26px rgba(0,0,0,0.8)",
                    }}
                  >
                    {title}
                  </div>
                )}
                {stackFormula && formula && (
                  <div
                    style={{
                      marginTop: 10,
                      fontFamily: FONTS.serif,
                      fontStyle: "italic",
                      fontSize: 30,
                      color: EDITORIAL.boneWhite,
                      opacity: 0.9,
                    }}
                  >
                    {formula}
                  </div>
                )}
              </div>
            )}

            {formula && !stackFormula && (
              <div
                style={{
                  position: "absolute",
                  top: vertical ? 335 : 82,
                  ...(vertical ? { left: SAFE_9X16.left } : { right: 92 }),
                  fontFamily: FONTS.serif,
                  fontStyle: "italic",
                  fontSize: vertical ? 28 : 34,
                  color: EDITORIAL.boneWhite,
                  opacity: 0.9,
                  pointerEvents: "none",
                }}
              >
                {formula}
              </div>
            )}
          </>
        );
      })()}

      {metricTag && (
        <div
          style={{
            position: "absolute",
            left: vertical ? SAFE_9X16.left : 92,
            bottom: vertical ? 610 : 74,
            backgroundColor: "rgba(6, 11, 21, 0.84)",
            borderLeft: `4px solid ${accent}`,
            padding: "8px 18px",
            fontFamily: FONTS.mono,
            fontSize: vertical ? 18 : 20,
            fontWeight: 700,
            letterSpacing: 2.2,
            color: EDITORIAL.boneWhite,
            pointerEvents: "none",
          }}
        >
          {metricTag}
        </div>
      )}
    </AbsoluteFill>
  );
};
