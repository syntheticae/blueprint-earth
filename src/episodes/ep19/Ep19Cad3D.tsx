import React, { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CadBlueprintEdges, CadCalloutOverlay, CadModel3D, V10_COLORS, type CadCallout } from "../../components/v10";

/**
 * 1. Sculpted 3D Twin-Branch Olszewski Gravity Siphon Arch (Ch05 / Short2):
 * Built strictly from smooth CatmullRomCurve3 TubeGeometries + LatheGeometry flared bell-mouth intakes,
 * flanged bolted couplings, crest air-bleed dome, contoured bathymetry rim, and traveling flow beads.
 */
const OlszewskiSiphonArchMesh: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const rotY = -0.34 + t * 0.44;
  const flowPhase = (frame % 48) / 48;

  const { branchAGeo, branchBGeo, mainArchGeo, bellGeo, flangeRingPts, flowPoints } = useMemo(() => {
    const curveA = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-3.3, -1.55, 0.72),
      new THREE.Vector3(-2.1, -1.5, 0.65),
      new THREE.Vector3(-0.85, -1.25, 0.32),
      new THREE.Vector3(0.05, -0.55, 0.0),
    ]);
    const curveB = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.95, -1.48, -0.78),
      new THREE.Vector3(-1.85, -1.42, -0.68),
      new THREE.Vector3(-0.78, -1.18, -0.3),
      new THREE.Vector3(0.05, -0.55, 0.0),
    ]);
    const mainCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, -0.56, 0.0),
      new THREE.Vector3(0.72, 0.48, 0.0),
      new THREE.Vector3(1.38, 1.06, 0.0),
      new THREE.Vector3(2.05, 0.88, 0.0),
      new THREE.Vector3(2.85, -0.32, 0.0),
      new THREE.Vector3(3.45, -0.78, 0.0),
    ]);

    // Sculpted LatheGeometry flared bell-mouth intake cone
    const bellPts = [
      new THREE.Vector2(0.18, 0.0),
      new THREE.Vector2(0.19, 0.14),
      new THREE.Vector2(0.24, 0.28),
      new THREE.Vector2(0.35, 0.4),
      new THREE.Vector2(0.42, 0.46),
      new THREE.Vector2(0.38, 0.46),
      new THREE.Vector2(0.21, 0.25),
      new THREE.Vector2(0.16, 0.0),
    ];

    const flPts = [
      curveA.getPoint(0.45),
      curveB.getPoint(0.45),
      mainCurve.getPoint(0.12),
      mainCurve.getPoint(0.46),
      mainCurve.getPoint(0.84),
    ];

    const fPts: THREE.Vector3[] = [];
    for (let i = 0; i < 6; i++) {
      const u = (i / 6) % 1;
      fPts.push(mainCurve.getPoint(u));
    }

    return {
      branchAGeo: new THREE.TubeGeometry(curveA, 40, 0.15, 16, false),
      branchBGeo: new THREE.TubeGeometry(curveB, 40, 0.15, 16, false),
      mainArchGeo: new THREE.TubeGeometry(mainCurve, 56, 0.19, 18, false),
      bellGeo: new THREE.LatheGeometry(bellPts, 24),
      flangeRingPts: flPts,
      flowPoints: mainCurve,
    };
  }, []);

  // Contoured curved shoreline sill surface built with Lathe-style extruded curve profile
  const sillGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-3.9, -2.0);
    shape.lineTo(-3.9, -1.72);
    shape.quadraticCurveTo(-1.2, -1.78, 0.4, -0.5);
    shape.quadraticCurveTo(1.35, 0.82, 2.05, 0.56);
    shape.quadraticCurveTo(2.9, -0.42, 3.85, -1.05);
    shape.lineTo(3.85, -2.0);
    shape.closePath();
    const g = new THREE.ExtrudeGeometry(shape, { depth: 2.3, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 3 });
    g.translate(0, 0, -1.15);
    return g;
  }, []);

  return (
    <group rotation={[0.14, rotY, 0]} position={[0, -0.15, 0]}>
      {/* Sculpted curved lakebed & eastern shoreline sill terrain */}
      <mesh geometry={sillGeo}>
        <meshStandardMaterial color="#0F3E7E" emissive="#0A2D60" emissiveIntensity={0.34} roughness={0.86} transparent opacity={0.72} />
        <CadBlueprintEdges color="rgba(248,250,253,0.44)" />
      </mesh>

      {/* Translucent 475m Lake Water Surface Plane over left basin */}
      <mesh position={[-1.4, 0.52, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.8, 2.35, 10, 4]} />
        <meshStandardMaterial color="#38BDF8" emissive="#1A67B8" emissiveIntensity={0.32} transparent opacity={0.32} side={2} />
        <CadBlueprintEdges color="#F8FAFD" />
      </mesh>

      {/* Translucent Thermocline Density Plane inside basin */}
      <mesh position={[-1.65, -0.48, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.2, 2.25, 8, 4]} />
        <meshStandardMaterial color="#F5C84B" emissive="#C89B54" emissiveIntensity={0.28} transparent opacity={0.22} side={2} />
        <CadBlueprintEdges color={V10_COLORS.brass} />
      </mesh>

      {/* Twin 40cm Steel Siphon Branches + Curved Shoreline Arch */}
      <mesh geometry={branchAGeo}>
        <meshStandardMaterial color="#2578D0" emissive="#1456A6" emissiveIntensity={0.42} roughness={0.45} metalness={0.35} />
        <CadBlueprintEdges color="#F8FAFD" />
      </mesh>
      <mesh geometry={branchBGeo}>
        <meshStandardMaterial color="#2578D0" emissive="#1456A6" emissiveIntensity={0.42} roughness={0.45} metalness={0.35} />
        <CadBlueprintEdges color="#F8FAFD" />
      </mesh>
      <mesh geometry={mainArchGeo}>
        <meshStandardMaterial color="#F5C84B" emissive="#C89B54" emissiveIntensity={0.38} roughness={0.42} metalness={0.4} />
        <CadBlueprintEdges color="#F8FAFD" />
      </mesh>

      {/* Sculpted Flared Bell-Mouth Intakes at 25.3m Deep Floor */}
      <mesh geometry={bellGeo} position={[-3.32, -1.55, 0.72]} rotation={[0, 0, Math.PI / 2]}>
        <meshStandardMaterial color="#F5C84B" emissive="#C89B54" emissiveIntensity={0.44} roughness={0.4} metalness={0.45} />
        <CadBlueprintEdges color="#F8FAFD" />
      </mesh>
      <mesh geometry={bellGeo} position={[-2.97, -1.48, -0.78]} rotation={[0, 0, Math.PI / 2]}>
        <meshStandardMaterial color="#F5C84B" emissive="#C89B54" emissiveIntensity={0.44} roughness={0.4} metalness={0.45} />
        <CadBlueprintEdges color="#F8FAFD" />
      </mesh>

      {/* Bolted Torus Flange Couplings along Curved Branches */}
      {flangeRingPts.map((pt, idx) => (
        <mesh key={idx} position={[pt.x, pt.y, pt.z]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.23, 0.045, 10, 20]} />
          <meshStandardMaterial color="#F8FAFD" emissive="#D7E6F8" emissiveIntensity={0.35} roughness={0.45} />
        </mesh>
      ))}

      {/* Crest Air-Bleed Dome Valve Assembly at Peak Arch */}
      <group position={[1.42, 1.35, 0]}>
        <mesh>
          <latheGeometry
            args={[
              [
                new THREE.Vector2(0.0, 0.0),
                new THREE.Vector2(0.2, 0.0),
                new THREE.Vector2(0.22, 0.16),
                new THREE.Vector2(0.15, 0.34),
                new THREE.Vector2(0.06, 0.42),
                new THREE.Vector2(0.0, 0.44),
              ],
              20,
            ]}
          />
          <meshStandardMaterial color={V10_COLORS.crimsonPillBg} emissive="#FF5C5C" emissiveIntensity={0.42} roughness={0.4} />
          <CadBlueprintEdges color="#FFFFFF" />
        </mesh>
      </group>

      {/* Animated Luminous Flow Beads Traveling Up & Over the Gravity Siphon */}
      {[0, 0.2, 0.4, 0.6, 0.8].map((off, idx) => {
        const pt = flowPoints.getPoint((flowPhase + off) % 1);
        return (
          <mesh key={idx} position={[pt.x, pt.y + 0.24, pt.z]}>
            <octahedronGeometry args={[0.09, 1]} />
            <meshStandardMaterial color="#FFFFFF" emissive="#38BDF8" emissiveIntensity={0.9} />
          </mesh>
        );
      })}
    </group>
  );
};

export const OlszewskiSiphonArchCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const callouts: CadCallout[] = vertical
    ? [
        { id: "intake", tx: 295, ty: 1125, lx: 80, ly: 1225, label: "25.3 M FLARED INTAKE", sublabel: "SKIMS ANOXIC FLOOR", revealFrame: 6 },
        { id: "crest", tx: 660, ty: 780, lx: 560, ly: 525, label: "CREST AIR-BLEED VALVE", sublabel: "KEPT < 7M BAROMETRIC CAP", accent: "crimson", revealFrame: 28 },
        { id: "drop", tx: 825, ty: 1030, lx: 560, ly: 1225, label: "−5.0 M VALLEY DROP", sublabel: "300 L/S PEAK • 0 W MOTORS", revealFrame: 50 },
      ]
    : [
        { id: "intake", tx: 615, ty: 730, lx: 82, ly: 760, label: "25.3 M FLARED BELL-MOUTHS", sublabel: "TWIN 40 CM BRANCHES ON FLOOR", revealFrame: 6 },
        { id: "thermo", tx: 820, ty: 560, lx: 82, ly: 310, label: "THERMOCLINE INTACT", sublabel: "CALM VELOCITY PREVENTS MIXING", revealFrame: 34 },
        { id: "crest", tx: 1165, ty: 385, lx: 1475, ly: 230, label: "LOW CREST + BLEED VALVE", sublabel: "PREVENTS METHANE AIR LOCK", accent: "crimson", revealFrame: 62 },
        { id: "outfall", tx: 1585, ty: 610, lx: 1475, ly: 755, label: "JEZERNICA −5.0 M HEAD", sublabel: "300 L/S PEAK • ZERO MOTORS", revealFrame: 90 },
      ];

  return (
    <AbsoluteFill>
      <CadModel3D
        eyebrow="3D HYDRAULIC ARCHITECTURE"
        title="1982 OLSZEWSKI TWIN GRAVITY SIPHON"
        drawingNumber="CAD 19-01 // 2,856 M"
        cameraFrom={vertical ? [0.6, 3.3, 12.6] : [0.9, 2.5, 8.6]}
        cameraTo={vertical ? [1.2, 2.7, 11.8] : [1.8, 2.0, 7.9]}
        target={[0.15, -0.25, 0]}
        fov={vertical ? 38 : 34}
        vertical={vertical}
      >
        <OlszewskiSiphonArchMesh />
      </CadModel3D>
      <CadCalloutOverlay callouts={callouts} vertical={vertical} />
    </AbsoluteFill>
  );
};

/**
 * 2. Sculpted 3D Glacial Basin & Thermal Stratification Bowl (Ch02 / Short1):
 * Contoured LatheGeometry glacial kettle bowl + central Bled Island shoal spire + translucent
 * 24°C upper epilimnion disc + brass thermocline divider + 30.1m dark anoxic pocket.
 */
const GlacialBasinLayersMesh: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const rotY = -0.5 + t * 0.52;
  const ringHeave = Math.sin((frame / 30) * Math.PI * 1.2) * 0.04;

  const { basinShellGeo, islandGeo } = useMemo(() => {
    // Open 240-degree sculpted glacial bowl cutaway profile facing front camera
    const pts = [
      new THREE.Vector2(0.02, -1.62),
      new THREE.Vector2(1.15, -1.58),
      new THREE.Vector2(2.1, -1.32),
      new THREE.Vector2(2.75, -0.52),
      new THREE.Vector2(3.15, 0.42),
      new THREE.Vector2(3.45, 0.56),
    ];
    const islPts = [
      new THREE.Vector2(0.0, 0.92),
      new THREE.Vector2(0.22, 0.62),
      new THREE.Vector2(0.42, 0.42),
      new THREE.Vector2(0.68, -0.35),
      new THREE.Vector2(0.95, -1.48),
    ];
    return {
      basinShellGeo: new THREE.LatheGeometry(pts, 36, Math.PI * 0.55, Math.PI * 1.48),
      islandGeo: new THREE.LatheGeometry(islPts, 20),
    };
  }, []);

  return (
    <group rotation={[0.2, rotY, 0]} position={[0, -0.08, 0]}>
      {/* Sculpted Open-Cutaway Glacial Limestone Basin */}
      <mesh geometry={basinShellGeo}>
        <meshStandardMaterial color="#0F3E7E" emissive="#0A2D60" emissiveIntensity={0.35} roughness={0.85} side={2} />
        <CadBlueprintEdges color="#F8FAFD" />
      </mesh>

      {/* Central Bled Island Submerged Ridge & Spire */}
      <mesh geometry={islandGeo} position={[-0.25, 0.0, 0.0]}>
        <meshStandardMaterial color="#1E6EC4" emissive="#1456A6" emissiveIntensity={0.42} roughness={0.72} />
        <CadBlueprintEdges color={V10_COLORS.brass} />
      </mesh>

      {/* Warm 24°C Top Water Layer (997 kg/m³) */}
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[3.02, 2.86, 0.36, 36, 1, false, Math.PI * 0.55, Math.PI * 1.48]} />
        <meshStandardMaterial color="#38BDF8" emissive="#1A67B8" emissiveIntensity={0.38} transparent opacity={0.48} side={2} />
        <CadBlueprintEdges color="#F8FAFD" />
      </mesh>

      {/* Brass Thermocline Density Ring Wall */}
      <mesh position={[0, -0.02 + ringHeave, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.76, 0.055, 10, 48, Math.PI * 1.48]} />
        <meshStandardMaterial color={V10_COLORS.brass} emissive="#F5C84B" emissiveIntensity={0.62} roughness={0.35} />
      </mesh>

      {/* Cold 4°C Anoxic Deep Hypolimnion Volume (1,000 kg/m³) */}
      <mesh position={[0, -0.78, 0]}>
        <cylinderGeometry args={[2.56, 1.45, 1.38, 32, 1, false, Math.PI * 0.55, Math.PI * 1.48]} />
        <meshStandardMaterial color={V10_COLORS.crimsonPillBg} emissive="#991B1B" emissiveIntensity={0.42} transparent opacity={0.46} side={2} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>
    </group>
  );
};

export const GlacialBasinLayersCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const callouts: CadCallout[] = vertical
    ? [
        { id: "warm", tx: 345, ty: 785, lx: 76, ly: 520, label: "24°C TOP LAYER", sublabel: "997 KG/M³ · FLOATS ON TOP", revealFrame: 6 },
        { id: "wall", tx: 710, ty: 915, lx: 560, ly: 1170, label: "THERMOCLINE LID", sublabel: "BLOCKS WIND & OXYGEN", accent: "crimson", revealFrame: 28 },
        { id: "deep", tx: 485, ty: 1030, lx: 76, ly: 1170, label: "30.1 M ANOXIC FLOOR", sublabel: "4°C · 1,000 KG/M³ SEALED", revealFrame: 50 },
      ]
    : [
        { id: "warm", tx: 725, ty: 410, lx: 112, ly: 280, label: "24°C SUNLIT TOP (0–8 M)", sublabel: "997 KG/M³ · FLOATS LIKE OIL", revealFrame: 6 },
        { id: "wall", tx: 1160, ty: 535, lx: 1475, ly: 340, label: "THERMOCLINE DENSITY WALL", sublabel: "STOPS ALPINE WIND MIXING", accent: "crimson", revealFrame: 34 },
        { id: "deep", tx: 1010, ty: 685, lx: 1475, ly: 705, label: "30.1 M HYPOLIMNION", sublabel: "4°C · 1,000 KG/M³ · 0 MG/L O₂", revealFrame: 62 },
      ];

  return (
    <AbsoluteFill>
      <CadModel3D
        eyebrow="3D THERMAL STRATIFICATION CUTAWAY"
        title="LAKE BLED 30.1-METER GLACIAL BOWL"
        drawingNumber={vertical ? "CAD 19" : "CAD 19-02 // 25.7M M³"}
        cameraFrom={vertical ? [0.3, 4.8, 15.2] : [0.6, 3.1, 8.2]}
        cameraTo={vertical ? [-0.5, 4.2, 14.4] : [-0.8, 2.5, 7.6]}
        target={vertical ? [0, -0.35, 0] : [0, -0.25, 0]}
        fov={vertical ? 38 : 34}
        vertical={vertical}
      >
        <GlacialBasinLayersMesh />
      </CadModel3D>
      <CadCalloutOverlay callouts={callouts} vertical={vertical} />
    </AbsoluteFill>
  );
};
