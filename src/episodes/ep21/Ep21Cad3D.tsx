import React, { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CadBlueprintEdges, CadCalloutOverlay, CadModel3D, type CadCallout } from "../../components/v10";

/**
 * 1. Sculpted 3D Hyperboloid Doubly-Ruled Thin-Shell Cutaway (Ch02 / Ch06 / Short1):
 * LatheGeometry 235-degree open cutaway hyperboloid shell + thickened top stiffening cornice ring
 * + 14 explicit STRAIGHT diagonal ruled steel rebar generator rods crisscrossing the open cutaway gap
 * + 14 exterior aerodynamic vertical meridian ribs + 18 diagonal concrete V-columns around the base.
 * Single-pass --gl=swangle safe (`dpr={1}`).
 */
const HyperboloidRuledMesh: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const rotY = -0.55 + t * 0.72;
  const plumePhase = (frame % 48) / 48;

  const { shellGeo, corniceGeo, rebarGeos, vStrutGeos, ribGeos } = useMemo(() => {
    const a = 0.92;
    const yWaist = 0.55;
    const c = 1.65;
    const rAt = (y: number) => a * Math.sqrt(1 + Math.pow((y - yWaist) / c, 2));

    const pts: THREE.Vector2[] = [];
    const steps = 26;
    const yMin = -1.95;
    const yMax = 2.05;
    for (let i = 0; i <= steps; i++) {
      const y = yMin + (i / steps) * (yMax - yMin);
      pts.push(new THREE.Vector2(rAt(y), y));
    }
    for (let i = steps; i >= 0; i--) {
      const y = yMin + (i / steps) * (yMax - yMin);
      pts.push(new THREE.Vector2(Math.max(0.1, rAt(y) - 0.085), y));
    }
    const shell = new THREE.LatheGeometry(pts, 40, Math.PI * 0.34, Math.PI * 1.32);

    const rTop = rAt(yMax);
    const cornice = new THREE.TorusGeometry(rTop - 0.03, 0.082, 12, 48);
    cornice.rotateX(Math.PI / 2);

    const rebars: THREE.TubeGeometry[] = [];
    const uMin = (yMin - yWaist) / c;
    const uMax = (yMax - yWaist) / c;
    const rodAngles = [-0.52, -0.24, 0.04, 0.32, 0.6, 0.88, 1.16];
    for (const th of rodAngles) {
      for (const sign of [1, -1]) {
        const p0 = new THREE.Vector3(
          a * (Math.cos(th) - sign * uMin * Math.sin(th)),
          yMin,
          a * (Math.sin(th) + sign * uMin * Math.cos(th)),
        );
        const p1 = new THREE.Vector3(
          a * (Math.cos(th) - sign * uMax * Math.sin(th)),
          yMax,
          a * (Math.sin(th) + sign * uMax * Math.cos(th)),
        );
        rebars.push(new THREE.TubeGeometry(new THREE.LineCurve3(p0, p1), 4, 0.025, 6, false));
      }
    }

    const struts: THREE.TubeGeometry[] = [];
    const rBot = rAt(yMin);
    const rFoot = rBot + 0.16;
    const yFoot = -2.52;
    const nV = 18;
    for (let i = 0; i < nV; i++) {
      const a0 = (i / nV) * Math.PI * 2;
      const aL = ((i - 0.42) / nV) * Math.PI * 2;
      const aR = ((i + 0.42) / nV) * Math.PI * 2;
      const foot = new THREE.Vector3(Math.cos(a0) * rFoot, yFoot, Math.sin(a0) * rFoot);
      const topL = new THREE.Vector3(Math.cos(aL) * rBot, yMin, Math.sin(aL) * rBot);
      const topR = new THREE.Vector3(Math.cos(aR) * rBot, yMin, Math.sin(aR) * rBot);
      struts.push(new THREE.TubeGeometry(new THREE.LineCurve3(foot, topL), 2, 0.042, 6, false));
      struts.push(new THREE.TubeGeometry(new THREE.LineCurve3(foot, topR), 2, 0.042, 6, false));
    }

    const ribs: THREE.TubeGeometry[] = [];
    for (let i = 0; i < 14; i++) {
      const th = Math.PI * 0.38 + (i / 13) * Math.PI * 1.24;
      const rPts: THREE.Vector3[] = [];
      for (let k = 0; k <= 12; k++) {
        const y = yMin + (k / 12) * (yMax - yMin);
        const r = rAt(y) + 0.03;
        rPts.push(new THREE.Vector3(Math.sin(th) * r, y, Math.cos(th) * r));
      }
      ribs.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rPts), 16, 0.018, 5, false));
    }

    return { shellGeo: shell, corniceGeo: cornice, rebarGeos: rebars, vStrutGeos: struts, ribGeos: ribs };
  }, []);

  return (
    <group rotation={[0.14, rotY, 0]} position={[0, vertical ? 0.55 : -0.55, 0]}>
      <mesh geometry={shellGeo}>
        <meshStandardMaterial color="#1A67B8" emissive="#0F3E7E" emissiveIntensity={0.40} roughness={0.48} metalness={0.25} side={2} />
        <CadBlueprintEdges color="#F8FAFD" />
      </mesh>

      <mesh geometry={corniceGeo} position={[0, 2.05, 0]}>
        <meshStandardMaterial color="#F5C84B" emissive="#C89B54" emissiveIntensity={0.38} roughness={0.38} metalness={0.42} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>

      {rebarGeos.map((rg, idx) => (
        <mesh key={idx} geometry={rg}>
          <meshStandardMaterial color="#F5C84B" emissive="#D99B26" emissiveIntensity={0.48} roughness={0.32} metalness={0.55} />
        </mesh>
      ))}

      {ribGeos.map((rb, idx) => (
        <mesh key={idx} geometry={rb}>
          <meshStandardMaterial color="#D9E6F5" emissive="#38BDF8" emissiveIntensity={0.30} />
        </mesh>
      ))}

      {vStrutGeos.map((vg, idx) => (
        <mesh key={idx} geometry={vg}>
          <meshStandardMaterial color="#D9E6F5" emissive="#1A67B8" emissiveIntensity={0.28} roughness={0.55} />
        </mesh>
      ))}

      {[0, 0.33, 0.66].map((off, idx) => {
        const ph = (plumePhase + off) % 1;
        const y = -1.6 + ph * 3.2;
        const r = 0.56 + (1 - Math.abs(ph - 0.62)) * 0.2;
        const op = Math.sin(ph * Math.PI) * 0.52;
        return (
          <mesh key={idx} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[r, 0.024, 8, 28]} />
            <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.65} transparent opacity={op} />
          </mesh>
        );
      })}
    </group>
  );
};

// Exact perspective-projected targets for cam=(0.2, 0.5, 10.6), target=(0, -0.45, 0), gPos=(0, -0.55, 0)
const HYPERBOLOID_CALLOUTS_16X9: CadCallout[] = [
  { id: "cornice", tx: 851, ty: 214, lx: 84, ly: 245, label: "STIFFENING CORNICE", sublabel: "TOP RIM ANTI-OVALIZATION RING", revealFrame: 6 },
  { id: "rebar", tx: 1087, ty: 507, lx: 1470, ly: 295, label: "STRAIGHT DIAGONAL REBAR", sublabel: "DOUBLY-RULED CROSSING LINES", accent: "brass", revealFrame: 34 },
  { id: "shell", tx: 790, ty: 617, lx: 84, ly: 730, label: "20 CM HYPERBOLIC SKIN", sublabel: "1:1,000 RATIO · K < 0 SADDLE", revealFrame: 62 },
  { id: "vstruts", tx: 1171, ty: 945, lx: 1470, ly: 760, label: "OPEN BASE V-COLUMNS", sublabel: "40,000 TONS OVER OPEN INTAKE", accent: "crimson", revealFrame: 90 },
];

// Exact perspective-projected targets for cam=(0.1, 0.4, 15.6), target=(0, -0.25, 0), gPos=(0, 0.55, 0)
// All boxes strictly within SAFE_9X16 (x in 58..880, right rail cleared > 905px, zero mesh overlap)
const HYPERBOLOID_CALLOUTS_9X16: CadCallout[] = [
  { id: "cornice", tx: 442, ty: 417, lx: 58, ly: 430, label: "CORNICE RING", sublabel: "STIFFENS 200 M TOP RIM", revealFrame: 6 },
  { id: "rebar", tx: 660, ty: 750, lx: 590, ly: 500, label: "STRAIGHT REBAR", sublabel: "TWO CROSSING LINE FAMILIES", accent: "brass", revealFrame: 28 },
  { id: "vstruts", tx: 365, ty: 1235, lx: 58, ly: 1050, label: "OPEN V-COLUMNS", sublabel: "20 CM SHELL · 1:1,000 RATIO", accent: "crimson", revealFrame: 52 },
];

export const HyperboloidRuledCad3D: React.FC<{
  vertical?: boolean;
  eyebrow?: string;
  title?: string;
  drawingNumber?: string;
}> = ({
  vertical = false,
  eyebrow = "3D HYPERBOLOID OF ONE SHEET",
  title = "DOUBLY-RULED 20 CM CONCRETE SHELL",
  drawingNumber = "CAD 21-01 // K < 0",
}) => (
  <AbsoluteFill>
    <CadModel3D
      eyebrow={eyebrow}
      title={title}
      drawingNumber={drawingNumber}
      cameraFrom={vertical ? [-0.15, 0.48, 15.8] : [-0.2, 0.58, 10.8]}
      cameraTo={vertical ? [0.35, 0.32, 15.2] : [0.55, 0.42, 10.3]}
      target={vertical ? [0, -0.25, 0] : [0, -0.45, 0]}
      fov={vertical ? 38 : 36}
      vertical={vertical}
    >
      <HyperboloidRuledMesh vertical={vertical} />
    </CadModel3D>
    <CadCalloutOverlay
      callouts={vertical ? HYPERBOLOID_CALLOUTS_9X16 : HYPERBOLOID_CALLOUTS_16X9}
      vertical={vertical}
    />
  </AbsoluteFill>
);

/**
 * 2. Sculpted 3D Evaporative Spray-Nozzle & Corrugated Film-Fill Heat Exchanger Cutaway (Ch03 / Short2):
 * Anti-toy industrial CAD detail: steel-flanged central condenser water riser with bolted collar rings,
 * 8 radial spray distribution headers fitted with 16 downward conical brass splash nozzles,
 * translucent evaporative mist cones, 3 stacked multi-rib PVC film-fill honeycomb cutaway decks,
 * perimeter base V-columns, cold-water basin ring, and rising buoyant H2O vapor rings.
 */
const CoolingSprayFillMesh: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const rotY = -0.45 + t * 0.68;
  const risePhase = (frame % 42) / 42;

  const { basinGeo, fillDeckGeos, armGeos, nozzleItems, flangeYs, riserGeo, shellSkirtGeo, baseStrutGeos } = useMemo(() => {
    const basin = new THREE.CylinderGeometry(2.15, 2.24, 0.34, 40);
    const fill1 = new THREE.CylinderGeometry(1.94, 1.98, 0.28, 36, 1, false, Math.PI * 0.28, Math.PI * 1.44);
    const fill2 = new THREE.CylinderGeometry(1.90, 1.94, 0.28, 36, 1, false, Math.PI * 0.28, Math.PI * 1.44);
    const fill3 = new THREE.CylinderGeometry(1.86, 1.90, 0.24, 36, 1, false, Math.PI * 0.28, Math.PI * 1.44);
    const riser = new THREE.CylinderGeometry(0.21, 0.25, 2.45, 24);

    const arms: THREE.TubeGeometry[] = [];
    const nozzles: Array<{ x: number; z: number }> = [];
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const p0 = new THREE.Vector3(0, 0.62, 0);
      const p1 = new THREE.Vector3(Math.cos(ang) * 1.82, 0.62, Math.sin(ang) * 1.82);
      arms.push(new THREE.TubeGeometry(new THREE.LineCurve3(p0, p1), 2, 0.056, 10, false));
      // Two precision downward conical splash nozzles per spray arm (16 total)
      for (const rad of [0.95, 1.55]) {
        nozzles.push({ x: Math.cos(ang) * rad, z: Math.sin(ang) * rad });
      }
    }

    // Diagonal structural support columns connecting cold basin to lower fill deck
    const struts: THREE.TubeGeometry[] = [];
    for (let i = 0; i < 12; i++) {
      const a0 = (i / 12) * Math.PI * 2;
      const a1 = ((i + 0.5) / 12) * Math.PI * 2;
      const p0 = new THREE.Vector3(Math.cos(a0) * 2.02, -1.48, Math.sin(a0) * 2.02);
      const p1 = new THREE.Vector3(Math.cos(a1) * 1.96, -0.92, Math.sin(a1) * 1.96);
      struts.push(new THREE.TubeGeometry(new THREE.LineCurve3(p0, p1), 2, 0.036, 6, false));
    }

    // Capped translucent upper concrete chimney neck (yMax=1.85 so it NEVER touches 16:9 headline!)
    const neckPts = [
      new THREE.Vector2(2.06, -0.78),
      new THREE.Vector2(1.74, 0.45),
      new THREE.Vector2(1.48, 1.35),
      new THREE.Vector2(1.52, 1.85),
    ];
    const skirt = new THREE.LatheGeometry(neckPts, 36, Math.PI * 0.36, Math.PI * 1.28);

    return {
      basinGeo: basin,
      fillDeckGeos: [fill1, fill2, fill3],
      armGeos: arms,
      nozzleItems: nozzles,
      flangeYs: [-1.15, -0.52, 0.12, 0.62],
      riserGeo: riser,
      shellSkirtGeo: skirt,
      baseStrutGeos: struts,
    };
  }, []);

  return (
    <group rotation={[0.24, rotY, 0]} position={[0, vertical ? 0.35 : -0.75, 0]}>
      {/* Cold Water Collection Basin */}
      <mesh geometry={basinGeo} position={[0, -1.62, 0]}>
        <meshStandardMaterial color="#0A2D60" emissive="#1456A6" emissiveIntensity={0.45} roughness={0.35} />
        <CadBlueprintEdges color="#38BDF8" />
      </mesh>

      {/* Perimeter Support Struts around Open Air Intake */}
      {baseStrutGeos.map((sg, idx) => (
        <mesh key={idx} geometry={sg}>
          <meshStandardMaterial color="#D9E6F5" emissive="#1A67B8" emissiveIntensity={0.28} roughness={0.5} />
        </mesh>
      ))}

      {/* 3 Stacked Corrugated PVC Film-Fill Honeycomb Cutaway Layers */}
      <mesh geometry={fillDeckGeos[0]} position={[0, -0.78, 0]}>
        <meshStandardMaterial color="#1A67B8" emissive="#0F3E7E" emissiveIntensity={0.38} roughness={0.5} />
        <CadBlueprintEdges color="#F5C84B" />
      </mesh>
      <mesh geometry={fillDeckGeos[1]} position={[0, -0.42, 0]}>
        <meshStandardMaterial color="#1456A6" emissive="#0A2D60" emissiveIntensity={0.38} roughness={0.5} />
        <CadBlueprintEdges color="#38BDF8" />
      </mesh>
      <mesh geometry={fillDeckGeos[2]} position={[0, -0.10, 0]}>
        <meshStandardMaterial color="#1A67B8" emissive="#0F3E7E" emissiveIntensity={0.36} roughness={0.5} />
        <CadBlueprintEdges color="#F8FAFD" />
      </mesh>

      {/* Sculpted Central Hot 42°C Condenser Water Riser with Bolted Flange Collars */}
      <mesh geometry={riserGeo} position={[0, -0.45, 0]}>
        <meshStandardMaterial color="#8B1E2D" emissive="#5C111C" emissiveIntensity={0.45} roughness={0.38} metalness={0.48} />
        <CadBlueprintEdges color="#F8FAFD" />
      </mesh>
      {flangeYs.map((fy, idx) => (
        <mesh key={idx} position={[0, fy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.27, 0.048, 8, 24]} />
          <meshStandardMaterial color="#D9E6F5" emissive="#38BDF8" emissiveIntensity={0.25} roughness={0.35} metalness={0.62} />
        </mesh>
      ))}
      {/* Central Distribution Header Hub Cap */}
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.34, 0.36, 0.22, 24]} />
        <meshStandardMaterial color="#F5C84B" emissive="#B78328" emissiveIntensity={0.38} roughness={0.35} metalness={0.55} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>

      {/* Radial Spray Distribution Headers + 16 Downward Conical Splash Nozzles + Evaporative Spray Cones */}
      {armGeos.map((ag, idx) => (
        <mesh key={idx} geometry={ag}>
          <meshStandardMaterial color="#F5C84B" emissive="#C89B54" emissiveIntensity={0.38} roughness={0.34} metalness={0.52} />
        </mesh>
      ))}
      {nozzleItems.map((nz, idx) => (
        <group key={idx} position={[nz.x, 0.50, nz.z]}>
          {/* Machined Brass Spray Nozzle */}
          <mesh rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.055, 0.14, 10]} />
            <meshStandardMaterial color="#F5C84B" emissive="#D99B26" emissiveIntensity={0.45} metalness={0.6} roughness={0.3} />
          </mesh>
          {/* Translucent Fine Water Spray Mist Cone down onto Film Fill */}
          <mesh position={[0, -0.28, 0]}>
            <coneGeometry args={[0.22, 0.44, 12, 1, true]} />
            <meshStandardMaterial color="#7DD3FC" emissive="#38BDF8" emissiveIntensity={0.55} transparent opacity={0.22} side={2} depthWrite={false} />
          </mesh>
        </group>
      ))}

      {/* Upper Translucent Hyperboloid Chimney Neck Cutaway */}
      <mesh geometry={shellSkirtGeo}>
        <meshStandardMaterial
          color="#1A67B8"
          emissive="#0F3E7E"
          emissiveIntensity={0.35}
          transparent
          opacity={0.42}
          depthWrite={false}
          side={2}
        />
        <CadBlueprintEdges color="#F8FAFD" />
      </mesh>

      {/* Rising Buoyant H2O Vapor Rings Accelerating Through Pinched Throat */}
      {[0, 0.33, 0.66].map((off, idx) => {
        const ph = (risePhase + off) % 1;
        const y = 0.72 + ph * 1.15;
        const r = 0.96 - ph * 0.22;
        const op = Math.sin(ph * Math.PI) * 0.72;
        return (
          <mesh key={idx} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[r, 0.032, 8, 30]} />
            <meshStandardMaterial color="#FFFFFF" emissive="#38BDF8" emissiveIntensity={0.75} transparent opacity={op} />
          </mesh>
        );
      })}
    </group>
  );
};

// Exact perspective-projected targets for cam=(0.2, 0.85, 10.8), target=(0, -0.55, 0), gPos=(0, -0.75, 0)
const SPRAY_CALLOUTS_16X9: CadCallout[] = [
  { id: "updraft", tx: 1065, ty: 366, lx: 1470, ly: 255, label: "BUOYANT H2O UPDRAFT", sublabel: "25,000 KG/S · ZERO ELECTRIC FANS", revealFrame: 6 },
  { id: "spray", tx: 771, ty: 485, lx: 84, ly: 285, label: "42°C SPRAY HEADERS", sublabel: "16 NOZZLES · ISOLATED WATER", accent: "crimson", revealFrame: 34 },
  { id: "fill", tx: 1198, ty: 668, lx: 1470, ly: 735, label: "PVC FILM-FILL PACK", sublabel: "CORRUGATED SHEETS · 2% EVAP", accent: "brass", revealFrame: 62 },
  { id: "basin", tx: 724, ty: 880, lx: 84, ly: 760, label: "30°C COOLED BASIN", sublabel: "98% WATER CHILLED & RECYCLED", revealFrame: 90 },
];

// Exact perspective-projected targets for cam=(0.1, 0.75, 15.8), target=(0, -0.25, 0), gPos=(0, 0.35, 0)
// All boxes strictly within SAFE_9X16 (x in 58..880, right rail cleared > 905px)
const SPRAY_CALLOUTS_9X16: CadCallout[] = [
  { id: "updraft", tx: 625, ty: 605, lx: 590, ly: 430, label: "H2O UPDRAFT", sublabel: "25 TONS/SEC · 0 FANS", revealFrame: 6 },
  { id: "spray", tx: 335, ty: 743, lx: 58, ly: 495, label: "42°C SPRAY DECK", sublabel: "CLEAN CONDENSER WATER", accent: "crimson", revealFrame: 28 },
  { id: "fill", tx: 705, ty: 943, lx: 590, ly: 1165, label: "PVC FILM FILL", sublabel: "2% EVAP CHILLS 98%", accent: "brass", revealFrame: 52 },
];

export const CoolingSprayFillCad3D: React.FC<{
  vertical?: boolean;
  eyebrow?: string;
  title?: string;
  drawingNumber?: string;
}> = ({
  vertical = false,
  eyebrow = "3D HEAT-EXCHANGE CUTAWAY",
  title = "SPRAY DECK · PVC FILM FILL · BUOYANT NECK",
  drawingNumber = "CAD 21-02 // 2,000 MW",
}) => (
  <AbsoluteFill>
    <CadModel3D
      eyebrow={eyebrow}
      title={title}
      drawingNumber={drawingNumber}
      cameraFrom={vertical ? [-0.15, 0.82, 16.0] : [-0.2, 0.92, 11.0]}
      cameraTo={vertical ? [0.35, 0.68, 15.4] : [0.55, 0.78, 10.5]}
      target={vertical ? [0, -0.25, 0] : [0, -0.55, 0]}
      fov={vertical ? 38 : 36}
      vertical={vertical}
    >
      <CoolingSprayFillMesh vertical={vertical} />
    </CadModel3D>
    <CadCalloutOverlay
      callouts={vertical ? SPRAY_CALLOUTS_9X16 : SPRAY_CALLOUTS_16X9}
      vertical={vertical}
    />
  </AbsoluteFill>
);
