import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CadBlueprintEdges, CadModel3D, V10_COLORS } from "../../components/v10";

export const BrakeDrumMesh: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const rotY = -0.55 + t * 0.65;
  const expandScale = 1.0 + t * 0.12;

  return (
    <group rotation={[0.22, rotY, 0]} position={[0, -0.2, 0]}>
      {/* Open-ended expanding cast-iron outer brake drum cutaway (half-arc shell so interior shoes are visible!) */}
      <mesh scale={[expandScale, 1, expandScale]}>
        <cylinderGeometry args={[2.15, 2.15, 1.35, 36, 1, true, 0, Math.PI * 1.45]} />
        <meshStandardMaterial color="#163A66" roughness={0.8} side={2} />
        <CadBlueprintEdges />
      </mesh>
      {/* Thermal redline expansion ring on heated drum rim */}
      <mesh position={[0, 0.66, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[expandScale, expandScale, 1]}>
        <torusGeometry args={[2.15, 0.05, 10, 42, Math.PI * 1.45]} />
        <meshStandardMaterial color={V10_COLORS.crimson} roughness={0.5} />
        <CadBlueprintEdges accent />
      </mesh>
      {/* Two internal curved friction shoes trying to reach the growing iron drum */}
      {[-0.65, 0.65].map((xOff, i) => (
        <mesh key={i} position={[xOff * (1 + t * 0.08), 0, 0]} rotation={[0, i === 0 ? Math.PI * 0.72 : -Math.PI * 0.28, 0]}>
          <cylinderGeometry args={[1.68, 1.68, 1.0, 20, 1, true, 0, Math.PI * 0.72]} />
          <meshStandardMaterial color="#0E2A4D" roughness={0.85} side={2} />
          <CadBlueprintEdges color={V10_COLORS.brass} />
        </mesh>
      ))}
      {/* Central axle hub + S-cam drive shaft */}
      <mesh>
        <cylinderGeometry args={[0.55, 0.55, 1.85, 20]} />
        <meshStandardMaterial color="#163A66" roughness={0.75} />
        <CadBlueprintEdges />
      </mesh>
      <mesh position={[0, 0, 1.25]} rotation={[Math.PI / 2, 0, t * 0.8]}>
        <boxGeometry args={[0.42, 0.24, 1.2]} />
        <meshStandardMaterial color={V10_COLORS.crimson} roughness={0.6} />
        <CadBlueprintEdges accent />
      </mesh>
    </group>
  );
};

export const GravelTroughMesh: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const truckZ = -1.6 + t * 2.2;
  const sinkY = 0.25 - t * 0.42;

  return (
    <group rotation={[0, -0.42 + t * 0.28, 0]} position={[0, -0.35, 0]}>
      {/* Concrete trough floor */}
      <mesh position={[0, -0.68, 0]}>
        <boxGeometry args={[3.4, 0.24, 6.2]} />
        <meshStandardMaterial color="#0E2A4D" roughness={0.9} />
        <CadBlueprintEdges />
      </mesh>
      {/* Left & right retaining walls */}
      {[-1.6, 1.6].map((x) => (
        <mesh key={x} position={[x, 0.05, 0]}>
          <boxGeometry args={[0.24, 1.35, 6.2]} />
          <meshStandardMaterial color="#163A66" roughness={0.85} />
          <CadBlueprintEdges />
        </mesh>
      ))}
      {/* Tapered 1m pea-gravel fill mass */}
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[2.92, 0.88, 6.0]} />
        <meshStandardMaterial color="#13345B" roughness={0.95} transparent opacity={0.74} />
        <CadBlueprintEdges color={V10_COLORS.brass} />
      </mesh>
      {/* Under-bed perforated drainage pipe */}
      <mesh position={[0, -0.45, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 6.1, 14]} />
        <meshStandardMaterial color={V10_COLORS.brass} roughness={0.6} />
        <CadBlueprintEdges color={V10_COLORS.line} />
      </mesh>
      {/* Dual heavy truck tires sinking 50 cm into gravel */}
      {[-0.85, 0.85].map((x) => (
        <mesh key={x} position={[x, sinkY + 0.55, truckZ]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.58, 0.58, 0.44, 24]} />
          <meshStandardMaterial color="#0A1F3A" roughness={0.75} />
          <CadBlueprintEdges />
        </mesh>
      ))}
      {/* Axle bar connecting sunken tires */}
      <mesh position={[0, sinkY + 0.55, truckZ]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.12, 0.12, 2.2, 12]} />
        <meshStandardMaterial color="#163A66" roughness={0.7} />
        <CadBlueprintEdges />
      </mesh>
      {/* Displaced granular bow-wave pebble mounds piling cleanly in front of sinking tires */}
      {[-0.85, 0.85].map((x) => (
        <group key={`wave-${x}`} position={[x, 0.28, truckZ + 0.68]}>
          <mesh position={[0, 0.12 + t * 0.12, 0]} rotation={[0.18, 0.4, 0]}>
            <coneGeometry args={[0.42, 0.44 + t * 0.28, 7]} />
            <meshStandardMaterial color={V10_COLORS.crimson} roughness={0.75} />
            <CadBlueprintEdges accent />
          </mesh>
          {[
            [-0.22, 0.14, 0.26, 0.11],
            [0.2, 0.22, 0.22, 0.1],
            [0.02, 0.36 + t * 0.18, 0.16, 0.09],
            [-0.14, 0.28 + t * 0.12, -0.18, 0.09],
          ].map(([px, py, pz, r], idx) => (
            <mesh key={idx} position={[px, py, pz]} rotation={[t * 1.2 + idx, idx * 0.7, 0]}>
              <dodecahedronGeometry args={[r, 0]} />
              <meshStandardMaterial color={idx % 2 === 0 ? V10_COLORS.brass : V10_COLORS.crimson} roughness={0.7} />
              <CadBlueprintEdges color={idx % 2 === 0 ? V10_COLORS.brass : V10_COLORS.crimson} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
};

export const DragnetBenderMesh: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(24, durationInFrames - 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const pullX = t * 1.4;

  return (
    <group rotation={[0.15, -0.3 + t * 0.35, 0]} position={[0, -0.2, 0]}>
      {/* Galvanized base plate housing */}
      <mesh position={[0, -0.55, 0]}>
        <boxGeometry args={[5.4, 0.2, 2.2]} />
        <meshStandardMaterial color="#0E2A4D" roughness={0.85} />
        <CadBlueprintEdges />
      </mesh>
      {/* 5 staggered steel bending pins */}
      {[-1.5, -0.75, 0, 0.75, 1.5].map((px, idx) => (
        <mesh key={idx} position={[px, 0.15, idx % 2 === 0 ? -0.34 : 0.34]}>
          <cylinderGeometry args={[0.2, 0.2, 1.25, 16]} />
          <meshStandardMaterial color={idx === 2 ? V10_COLORS.crimson : "#163A66"} roughness={0.65} />
          <CadBlueprintEdges accent={idx === 2} />
        </mesh>
      ))}
      {/* Coiled steel alloy spool on left */}
      <mesh position={[-2.35, 0.15, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.65 - t * 0.12, 0.65 - t * 0.12, 0.85, 24]} />
        <meshStandardMaterial color="#163A66" roughness={0.7} />
        <CadBlueprintEdges color={V10_COLORS.brass} />
      </mesh>
      {/* Alloy steel tape exiting right under tension */}
      <mesh position={[1.9 + pullX * 0.35, 0.15, 0]}>
        <boxGeometry args={[1.6 + pullX * 0.7, 0.72, 0.08]} />
        <meshStandardMaterial color={V10_COLORS.crimson} roughness={0.55} />
        <CadBlueprintEdges accent />
      </mesh>
    </group>
  );
};

export const BrakeDrumCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => (
  <CadModel3D
    eyebrow="3D THERMAL CUTAWAY"
    title="EXPANDING CAST-IRON DRUM"
    drawingNumber="CAD 17-01"
    cameraFrom={vertical ? [6.6, 3.8, 8.8] : [5.8, 3.1, 7.2]}
    cameraTo={vertical ? [5.4, 3.1, 7.5] : [4.6, 2.5, 5.9]}
    target={[0, -0.1, 0]}
    vertical={vertical}
  >
    <BrakeDrumMesh />
  </CadModel3D>
);

export const GravelTroughCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => (
  <CadModel3D
    eyebrow="3D ARRESTER CUTAWAY"
    title="50 CM AXLE SINK & BOW WAVE"
    drawingNumber="CAD 17-02"
    cameraFrom={vertical ? [7.6, 4.6, 9.4] : [6.5, 3.9, 7.8]}
    cameraTo={vertical ? [6.4, 3.8, 8.1] : [5.2, 3.2, 6.4]}
    target={[0, -0.1, 0.2]}
    vertical={vertical}
  >
    <GravelTroughMesh />
  </CadModel3D>
);

export const DragnetHousingCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => (
  <CadModel3D
    eyebrow="3D ENERGY ABSORBER"
    title="STEEL TAPE PIN BENDER"
    drawingNumber="CAD 17-03"
    cameraFrom={vertical ? [7.2, 4.2, 8.6] : [5.8, 3.4, 7.2]}
    cameraTo={vertical ? [6.0, 3.4, 7.4] : [4.8, 2.7, 6.0]}
    target={[0, 0, 0]}
    vertical={vertical}
  >
    <DragnetBenderMesh />
  </CadModel3D>
);
