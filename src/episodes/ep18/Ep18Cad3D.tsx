import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CadBlueprintEdges, CadModel3D, V10_COLORS } from "../../components/v10";

/**
 * 1. Tilted 5.5° Hollow Marble Cylinder Cutaway (Ch01 / Ch02):
 * Open-ended 250° outer marble facade + hollow 7.4m inner core + 3m ring footing + south stress band.
 */
export const PisaHollowCylinderMesh: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  // Orient open 110-degree cutaway notch directly toward front-right camera ([7.6, 3.2, 9.4])
  const rotY = -0.35 + t * 0.42;
  const tiltRad = -(5.5 * Math.PI) / 180;
  const thetaStart = Math.PI * 0.62;
  const thetaLen = Math.PI * 1.44;

  return (
    <group rotation={[0.12, rotY, 0]} position={[0, -0.55, 0]}>
      {/* Ground plane reference disc */}
      <mesh position={[0, -1.78, 0]}>
        <cylinderGeometry args={[3.1, 3.1, 0.14, 36]} />
        <meshStandardMaterial color="#0F3E7E" emissive="#0F3E7E" emissiveIntensity={0.22} roughness={0.9} transparent opacity={0.76} />
        <CadBlueprintEdges color="rgba(248,250,253,0.48)" />
      </mesh>

      {/* Tilted 14,500-ton hollow cylinder architectural cutaway */}
      <group position={[0, -1.7, 0]} rotation={[0, 0, tiltRad]}>
        {/* Shallow 3m wide foundation ring (19.58m diameter, cut open in front) */}
        <mesh position={[0, 0.21, 0]}>
          <cylinderGeometry args={[1.64, 1.64, 0.42, 32, 1, true, thetaStart, thetaLen]} />
          <meshStandardMaterial color="#2375CC" emissive="#1A67B8" emissiveIntensity={0.4} roughness={0.72} side={2} />
          <CadBlueprintEdges color={V10_COLORS.brass} />
        </mesh>

        {/* Outer marble cylinder shell (cut open toward front camera revealing 7.4m hollow shaft!) */}
        <mesh position={[0, 2.25, 0]}>
          <cylinderGeometry args={[1.28, 1.32, 3.68, 32, 1, true, thetaStart, thetaLen]} />
          <meshStandardMaterial color="#1E6EC4" emissive="#1456A6" emissiveIntensity={0.36} roughness={0.68} side={2} />
          <CadBlueprintEdges color="#F8FAFD" />
        </mesh>

        {/* Inner 7.37m hollow core cylinder (bright exposed architectural shaft) */}
        <mesh position={[0, 2.25, 0]}>
          <cylinderGeometry args={[0.66, 0.66, 3.68, 28, 1, true]} />
          <meshStandardMaterial color="#0A2D60" emissive="#0F3E7E" emissiveIntensity={0.38} roughness={0.78} side={2} />
          <CadBlueprintEdges color={V10_COLORS.brass} />
        </mesh>

        {/* Two solid radial cutaway end-cap walls showing 2.44 m marble/rubble wall thickness */}
        {[thetaStart, thetaStart + thetaLen].map((ang, idx) => {
          const midR = 0.98;
          const wallW = 0.64;
          const x = Math.sin(ang) * midR;
          const z = Math.cos(ang) * midR;
          return (
            <mesh key={idx} position={[x, 2.25, z]} rotation={[0, ang + Math.PI / 2, 0]}>
              <boxGeometry args={[wallW, 3.68, 0.06]} />
              <meshStandardMaterial color="#F5C84B" emissive="#C89B54" emissiveIntensity={0.42} roughness={0.55} />
              <CadBlueprintEdges color="#F8FAFD" />
            </mesh>
          );
        })}

        {/* 6 External Romanesque loggia cornice rings (exact same thetaStart/thetaLen as outer shell — zero front cutaway bridging) */}
        {[0.8, 1.35, 1.9, 2.45, 3.0, 3.55].map((yPos, idx) => (
          <mesh key={idx} position={[0, yPos, 0]}>
            <cylinderGeometry args={[1.35, 1.35, 0.085, 36, 1, false, thetaStart, thetaLen]} />
            <meshStandardMaterial color="#3689DE" emissive="#1F6CC2" emissiveIntensity={0.44} roughness={0.58} side={2} />
            <CadBlueprintEdges color="#F8FAFD" />
          </mesh>
        ))}

        {/* Vertical Romanesque arcade columns around the intact outer galleries */}
        {Array.from({ length: 12 }, (_, cIdx) => {
          const ang = thetaStart + 0.14 + (cIdx / 11) * (thetaLen - 0.28);
          const cx = Math.sin(ang) * 1.32;
          const cz = Math.cos(ang) * 1.32;
          return (
            <mesh key={cIdx} position={[cx, 2.25, cz]}>
              <cylinderGeometry args={[0.032, 0.032, 3.1, 6]} />
              <meshStandardMaterial color="#F8FAFD" emissive="#D7E6F8" emissiveIntensity={0.45} roughness={0.5} />
            </mesh>
          );
        })}

        {/* Top bell chamber cylinder */}
        <mesh position={[0, 4.35, 0]}>
          <cylinderGeometry args={[0.96, 0.96, 0.62, 24, 1, true]} />
          <meshStandardMaterial color="#2375CC" emissive="#1A67B8" emissiveIntensity={0.4} roughness={0.65} side={2} />
          <CadBlueprintEdges color={V10_COLORS.brass} />
        </mesh>

        {/* Exposed front-right south spiral stairwell crimson stress zone */}
        <mesh position={[0.72, 1.32, 0.62]} rotation={[0, 0.45, 0]}>
          <boxGeometry args={[0.38, 1.48, 0.44]} />
          <meshStandardMaterial color={V10_COLORS.crimson} emissive="#FF5C5C" emissiveIntensity={0.45} roughness={0.45} />
          <CadBlueprintEdges accent />
        </mesh>
      </group>
    </group>
  );
};

/**
 * 2. North-Side Soil Under-Excavation 3D Cutaway (Ch04 / Short1):
 * 19.6m ring footing resting over translucent Pancone clay with 5 angled 168mm steel auger pipes
 * extracting soil strictly underneath the raised NORTH (left) side as tower tilts smoothly upright!
 */
export const NorthUnderExcavationMesh: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const rotY = -0.5 + t * 0.48;
  const tiltDeg = 6.2 - t * 2.2;
  const tiltRad = -(tiltDeg * Math.PI) / 180;

  return (
    <group rotation={[0.16, rotY, 0]} position={[0, -0.45, 0]}>
      {/* Horizon B Pancone clay cutaway block */}
      <mesh position={[0, -1.25, 0]}>
        <boxGeometry args={[6.2, 1.75, 3.6]} />
        <meshStandardMaterial color="#0F3E7E" roughness={0.9} transparent opacity={0.74} />
        <CadBlueprintEdges color="rgba(248,250,253,0.48)" />
      </mesh>
      {/* Horizon A upper estuarine silt slab */}
      <mesh position={[0, -0.18, 0]}>
        <boxGeometry args={[6.2, 0.38, 3.6]} />
        <meshStandardMaterial color="#1A67B8" roughness={0.85} transparent opacity={0.62} />
        <CadBlueprintEdges color={V10_COLORS.brass} />
      </mesh>

      {/* Tilted Tower Lower Drum + Ring Footing */}
      <group position={[0.25, 0.05, 0]} rotation={[0, 0, tiltRad]}>
        <mesh position={[0, 0.14, 0]}>
          <cylinderGeometry args={[1.65, 1.65, 0.38, 32]} />
          <meshStandardMaterial color="#1F6CC2" roughness={0.75} />
          <CadBlueprintEdges />
        </mesh>
        <mesh position={[0, 1.65, 0]}>
          <cylinderGeometry args={[1.25, 1.28, 2.65, 28, 1, true, 0, Math.PI * 1.65]} />
          <meshStandardMaterial color="#1456A6" roughness={0.7} side={2} />
          <CadBlueprintEdges />
        </mesh>
        {/* 900-ton lead ingot temporary counterweight on North edge */}
        <mesh position={[-1.45, 0.56, 0]}>
          <boxGeometry args={[0.56, 0.44, 1.35]} />
          <meshStandardMaterial color={V10_COLORS.brass} roughness={0.6} />
          <CadBlueprintEdges color={V10_COLORS.line} />
        </mesh>
      </group>

      {/* 5 Inclined 168mm Steel Auger Extraction Pipes under NORTH (left) rim */}
      {[-0.95, -0.48, 0, 0.48, 0.95].map((zOff, idx) => (
        <group key={idx} position={[-1.55 + t * 0.16, -0.48, zOff]} rotation={[0, 0, -0.58]}>
          <mesh>
            <cylinderGeometry args={[0.075, 0.075, 2.55, 12]} />
            <meshStandardMaterial color={V10_COLORS.brass} roughness={0.45} />
            <CadBlueprintEdges color={V10_COLORS.line} />
          </mesh>
          {/* Extracted micro-cavity void under north foundation */}
          <mesh position={[0, -1.25, 0]}>
            <sphereGeometry args={[0.17 + t * 0.04, 12, 10]} />
            <meshStandardMaterial color={V10_COLORS.crimson} roughness={0.5} />
            <CadBlueprintEdges accent />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/**
 * 3. Seismic Pancone Clay Cushion DSSI Cutaway (Ch06 / Short2):
 * Stiff marble tower rocking gently over compliant Pancone clay strata as seismic waves roll past.
 */
export const SeismicClayCushionMesh: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slowRock = Math.sin(t * Math.PI * 2.5) * 0.032;
  const waveShift = Math.sin(t * Math.PI * 6) * 0.22;

  return (
    <group rotation={[0.18, -0.45 + t * 0.4, 0]} position={[0, -0.4, 0]}>
      {/* Deep Bedrock + Seismic Wave Slabs */}
      {[-2.2, -1.1, 0, 1.1, 2.2].map((xPos, idx) => (
        <mesh
          key={idx}
          position={[xPos + waveShift * (idx % 2 === 0 ? 1 : -0.8), -1.35, 0]}
        >
          <boxGeometry args={[0.98, 0.65, 3.6]} />
          <meshStandardMaterial color={idx === 2 ? "#1F6CC2" : "#0F3E7E"} roughness={0.85} />
          <CadBlueprintEdges color={idx === 2 ? V10_COLORS.brass : V10_COLORS.line} />
        </mesh>
      ))}

      {/* Soft Pancone Clay Isolation Cushion */}
      <mesh position={[0, -0.52, 0]} scale={[1.0 + Math.abs(slowRock) * 1.4, 1.0 - Math.abs(slowRock), 1]}>
        <cylinderGeometry args={[2.45, 2.65, 0.92, 32]} />
        <meshStandardMaterial color="#1A67B8" roughness={0.8} transparent opacity={0.78} />
        <CadBlueprintEdges color={V10_COLORS.brass} />
      </mesh>

      {/* Stiff Marble Tower Slowly Rocking (Detuned Period > 1.0s) */}
      <group position={[0, 0.0, 0]} rotation={[0, 0, -0.07 + slowRock]}>
        <mesh position={[0, 1.75, 0]}>
          <cylinderGeometry args={[1.08, 1.16, 3.45, 28]} />
          <meshStandardMaterial color="#1456A6" roughness={0.7} />
          <CadBlueprintEdges />
        </mesh>
        <mesh position={[0, 3.72, 0]}>
          <cylinderGeometry args={[0.82, 0.82, 0.56, 20]} />
          <meshStandardMaterial color="#1F6CC2" roughness={0.65} />
          <CadBlueprintEdges color={V10_COLORS.brass} />
        </mesh>
      </group>
    </group>
  );
};

export const PisaHollowCylinderCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => (
  <CadModel3D
    eyebrow="3D ARCHITECTURAL CUTAWAY"
    title="14,500-TON HOLLOW MARBLE RING"
    drawingNumber="CAD 18-01"
    cameraFrom={vertical ? [8.4, 3.6, 10.2] : [7.6, 3.2, 9.4]}
    cameraTo={vertical ? [7.4, 3.1, 9.0] : [6.7, 2.8, 8.2]}
    target={[0, 0.85, 0]}
    vertical={vertical}
  >
    <PisaHollowCylinderMesh />
  </CadModel3D>
);

export const NorthUnderExcavationCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => (
  <CadModel3D
    eyebrow="3D GEOTECHNICAL EXTRACTION"
    title="41 INCLINED NORTH AUGER TUBES"
    drawingNumber="CAD 18-02"
    cameraFrom={vertical ? [7.4, 3.6, 9.2] : [6.2, 3.1, 7.6]}
    cameraTo={vertical ? [6.2, 2.9, 8.0] : [5.1, 2.5, 6.2]}
    target={[-0.2, -0.1, 0]}
    vertical={vertical}
  >
    <NorthUnderExcavationMesh />
  </CadModel3D>
);

export const SeismicClayCushionCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => (
  <CadModel3D
    eyebrow="3D SEISMIC ISOLATION"
    title="SOFT CLAY NATURAL DAMPER"
    drawingNumber="CAD 18-03"
    cameraFrom={vertical ? [7.2, 3.4, 9.0] : [6.0, 2.8, 7.4]}
    cameraTo={vertical ? [6.1, 2.8, 7.8] : [4.9, 2.3, 6.1]}
    target={[0, 0.4, 0]}
    vertical={vertical}
  >
    <SeismicClayCushionMesh />
  </CadModel3D>
);
