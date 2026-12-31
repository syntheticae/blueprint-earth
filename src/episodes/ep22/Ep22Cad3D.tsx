import React, { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CadBlueprintEdges, CadCalloutOverlay, CadModel3D, type CadCallout } from "../../components/v10";

/**
 * 1. Sculpted 3D GPS Block III Spacecraft Bus & 12-Element L-Band Helical Array (Ch01 / Ch04 / Short1):
 * Multi-part sculpted octagonal Kapton spacecraft bus, dual 3-panel articulated solar wings with yoke trusses,
 * circular L-band antenna deck with 12 individual conical helical radiator elements, reaction-control thruster cones,
 * and propagating L1/L2 RF timing wavefront rings. Single-pass --gl=swangle safe (`dpr={1}`).
 */
const GpsBlockIIISatelliteMesh: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const rotY = -0.42 + t * 0.65;
  const rfPhase = (frame % 44) / 44;

  const { busGeo, dishPlateGeo, helixItems, yokeGeos, thrusterPositions } = useMemo(() => {
    const bus = new THREE.CylinderGeometry(1.18, 1.18, 1.85, 8);
    const dishPlate = new THREE.CylinderGeometry(0.92, 0.96, 0.14, 32);

    const helices: Array<{ x: number; z: number; h: number }> = [];
    // Inner ring of 4 + outer ring of 8 helical antennas
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      helices.push({ x: Math.cos(a) * 0.34, z: Math.sin(a) * 0.34, h: 0.44 });
    }
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      helices.push({ x: Math.cos(a) * 0.68, z: Math.sin(a) * 0.68, h: 0.38 });
    }

    const yokes: THREE.TubeGeometry[] = [];
    for (const side of [-1, 1]) {
      const hub = new THREE.Vector3(side * 1.12, 0, 0);
      const topJ = new THREE.Vector3(side * 1.72, 0.54, 0);
      const botJ = new THREE.Vector3(side * 1.72, -0.54, 0);
      yokes.push(new THREE.TubeGeometry(new THREE.LineCurve3(hub, topJ), 2, 0.045, 6, false));
      yokes.push(new THREE.TubeGeometry(new THREE.LineCurve3(hub, botJ), 2, 0.045, 6, false));
      yokes.push(new THREE.TubeGeometry(new THREE.LineCurve3(topJ, botJ), 2, 0.04, 6, false));
    }

    const thrusters: Array<[number, number, number]> = [
      [0.82, 0.98, 0.82],
      [-0.82, 0.98, 0.82],
      [0.82, 0.98, -0.82],
      [-0.82, 0.98, -0.82],
    ];

    return { busGeo: bus, dishPlateGeo: dishPlate, helixItems: helices, yokeGeos: yokes, thrusterPositions: thrusters };
  }, []);

  return (
    <group rotation={[0.28, rotY, -0.14]} position={[0, vertical ? 0.35 : -0.18, 0]} scale={vertical ? 0.56 : 0.86}>
      {/* Octagonal Gold Kapton Bus */}
      <mesh geometry={busGeo}>
        <meshStandardMaterial color="#D99B26" emissive="#8A5A10" emissiveIntensity={0.42} roughness={0.34} metalness={0.68} />
        <CadBlueprintEdges color="#FFF3C4" />
      </mesh>

      {/* Recessed Internal Atomic Clock Payload Window on Front Bus Face */}
      <mesh position={[0, 0.05, 1.14]}>
        <boxGeometry args={[0.92, 0.72, 0.12]} />
        <meshStandardMaterial color="#0F3E7E" emissive="#1A67B8" emissiveIntensity={0.55} roughness={0.28} metalness={0.5} />
        <CadBlueprintEdges color="#F5C84B" />
      </mesh>
      <mesh position={[0, 0.05, 1.22]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.16, 0.16, 0.56, 20]} />
        <meshStandardMaterial color="#F5C84B" emissive="#F5C84B" emissiveIntensity={0.7} roughness={0.2} metalness={0.6} />
      </mesh>

      {/* Circular Nadir L-Band Helical Antenna Deck (pointing downward toward Earth) */}
      <group position={[0, -1.0, 0]}>
        <mesh geometry={dishPlateGeo}>
          <meshStandardMaterial color="#C8D7E8" emissive="#1A67B8" emissiveIntensity={0.26} roughness={0.35} metalness={0.65} />
          <CadBlueprintEdges color="#FFFFFF" />
        </mesh>
        {helixItems.map((hx, idx) => (
          <mesh key={idx} position={[hx.x, -hx.h / 2 - 0.04, hx.z]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.085, hx.h, 10]} />
            <meshStandardMaterial color="#F5C84B" emissive="#D99B26" emissiveIntensity={0.45} roughness={0.28} metalness={0.7} />
          </mesh>
        ))}
      </group>

      {/* Attitude Control Thruster Nozzles */}
      {thrusterPositions.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <coneGeometry args={[0.11, 0.24, 12]} />
          <meshStandardMaterial color="#9BB6D6" emissive="#1456A6" emissiveIntensity={0.3} roughness={0.4} metalness={0.75} />
        </mesh>
      ))}

      {/* Articulated Solar Wing Yoke Trusses */}
      {yokeGeos.map((yg, idx) => (
        <mesh key={idx} geometry={yg}>
          <meshStandardMaterial color="#E2ECF7" emissive="#38BDF8" emissiveIntensity={0.22} roughness={0.4} metalness={0.7} />
        </mesh>
      ))}

      {/* Left & Right 3-Segment Photovoltaic Solar Wings */}
      {[-1, 1].map((side) => (
        <group key={side}>
          {[0, 1, 2].map((seg) => (
            <mesh key={seg} position={[side * (2.34 + seg * 1.18), 0, 0]}>
              <boxGeometry args={[1.08, 1.38, 0.06]} />
              <meshStandardMaterial color="#10366E" emissive="#1A67B8" emissiveIntensity={0.36} roughness={0.25} metalness={0.55} />
              <CadBlueprintEdges color="#7DD3FC" />
            </mesh>
          ))}
        </group>
      ))}

      {/* Animated L1/L2 Downlink RF Timing Wavefront Rings */}
      {[0, 0.33, 0.66].map((off, idx) => {
        const ph = (rfPhase + off) % 1;
        const y = -1.45 - ph * 1.75;
        const r = 0.55 + ph * 1.55;
        const op = Math.sin(ph * Math.PI) * 0.65;
        return (
          <mesh key={idx} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[r, 0.025, 8, 32]} />
            <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.78} transparent opacity={op} />
          </mesh>
        );
      })}
    </group>
  );
};

// Perspective-projected targets for cam=(-0.4, 0.7, 11.4), target=(0, -0.25, 0)
const GPS_SAT_CALLOUTS_16X9: CadCallout[] = [
  { id: "solar", tx: 665, ty: 445, lx: 84, ly: 225, label: "SOLAR ARRAY WINGS", sublabel: "POWERS 3 REDUNDANT CLOCKS", revealFrame: 6 },
  { id: "kapton", tx: 1016, ty: 412, lx: 1470, ly: 235, label: "GOLD KAPTON SHIELD", sublabel: "THERMAL STABILITY AT 20,200 KM", accent: "brass", revealFrame: 34 },
  { id: "rafs", tx: 952, ty: 530, lx: 84, ly: 730, label: "RUBIDIUM ATOMIC CORE", sublabel: "DETUNED −4.57 mHz PRE-LAUNCH", accent: "crimson", revealFrame: 62 },
  { id: "helix", tx: 970, ty: 695, lx: 1470, ly: 730, label: "12-ELEMENT L-BAND ARRAY", sublabel: "10.23 MHz EARTH-LOCKED PULSE", revealFrame: 90 },
];

// Vertical callouts strictly within SAFE_9X16 (x in 58..880), exact Three.js projected hardware targets
const GPS_SAT_CALLOUTS_9X16: CadCallout[] = [
  { id: "solar", tx: 238, ty: 858, lx: 58, ly: 460, label: "SOLAR WINGS", sublabel: "20,200 KM ORBITAL POWER", revealFrame: 6 },
  { id: "kapton", tx: 545, ty: 912, lx: 590, ly: 495, label: "ATOMIC CORE", sublabel: "DETUNED −4.57 mHz", accent: "brass", revealFrame: 28 },
  { id: "helix", tx: 520, ty: 1020, lx: 58, ly: 1140, label: "L-BAND HELIX", sublabel: "10.23 MHz DOWNLINK", accent: "crimson", revealFrame: 52 },
];

export const GpsBlockIIISatelliteCad3D: React.FC<{
  vertical?: boolean;
  eyebrow?: string;
  title?: string;
  drawingNumber?: string;
}> = ({
  vertical = false,
  eyebrow = "3D ORBITAL SPACECRAFT CUTAWAY",
  title = "GPS BLOCK III TIMING BUS · 20,200 KM",
  drawingNumber = "CAD 22-01 // NAVSTAR",
}) => (
  <AbsoluteFill>
    <CadModel3D
      eyebrow={eyebrow}
      title={title}
      drawingNumber={drawingNumber}
      cameraFrom={vertical ? [-0.25, 0.55, 19.2] : [-0.45, 0.72, 11.4]}
      cameraTo={vertical ? [0.25, 0.45, 18.6] : [0.55, 0.52, 10.8]}
      target={vertical ? [0, -0.1, 0] : [0, -0.25, 0]}
      fov={vertical ? 38 : 36}
      vertical={vertical}
    >
      <GpsBlockIIISatelliteMesh vertical={vertical} />
    </CadModel3D>
    <CadCalloutOverlay
      callouts={vertical ? GPS_SAT_CALLOUTS_9X16 : GPS_SAT_CALLOUTS_16X9}
      vertical={vertical}
    />
  </AbsoluteFill>
);

/**
 * 2. Sculpted 3D Rubidium Atomic Frequency Standard (RAFS) Cutaway (Ch05 / Short2):
 * Open cutaway machined mu-metal/aluminum enclosure, coaxial glowing amber Rubidium-87 glass vapor cell,
 * twin copper microwave cavity solenoid coils (6.835 GHz), optical rubidium pump lamp collar,
 * precision gold SMA coaxial RF output connectors, and oscillating 6.835 GHz standing-wave rings.
 */
const RubidiumAtomicClockMesh: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const rotY = -0.52 + t * 0.78;
  const wavePhase = (frame % 32) / 32;

  const { coilGeos, connectorYs } = useMemo(() => {
    const coils: THREE.TorusGeometry[] = [];
    for (let i = 0; i < 6; i++) {
      coils.push(new THREE.TorusGeometry(0.68, 0.055, 10, 32));
    }
    const conns: Array<[number, number, number]> = [
      [1.82, -0.35, 0.48],
      [1.82, -0.35, -0.48],
      [-1.82, -0.35, 0.48],
    ];
    return { coilGeos: coils, connectorYs: conns };
  }, []);

  return (
    <group rotation={[0.32, rotY, 0]} position={[0, vertical ? 0.35 : -0.25, 0]} scale={vertical ? 0.78 : 0.94}>
      {/* Open-Top Machined Shielded Base Plate & Side Walls */}
      <mesh position={[0, -0.78, 0]}>
        <boxGeometry args={[3.5, 0.24, 2.55]} />
        <meshStandardMaterial color="#4A6B94" emissive="#0F3E7E" emissiveIntensity={0.35} roughness={0.38} metalness={0.68} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>
      {/* Rear Shield Wall */}
      <mesh position={[0, 0.08, -1.16]}>
        <boxGeometry args={[3.5, 1.5, 0.22]} />
        <meshStandardMaterial color="#385B88" emissive="#0F3E7E" emissiveIntensity={0.35} roughness={0.38} metalness={0.65} />
        <CadBlueprintEdges color="#D9E6F5" />
      </mesh>
      {/* Left & Right Side Walls */}
      {[-1.64, 1.64].map((sx) => (
        <mesh key={sx} position={[sx, 0.08, 0]}>
          <boxGeometry args={[0.22, 1.5, 2.55]} />
          <meshStandardMaterial color="#385B88" emissive="#0F3E7E" emissiveIntensity={0.35} roughness={0.38} metalness={0.65} />
          <CadBlueprintEdges color="#D9E6F5" />
        </mesh>
      ))}

      {/* Central Glowing Amber Rubidium-87 Borosilicate Vapor Cell */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 0.05, 0.12]}>
        <cylinderGeometry args={[0.46, 0.46, 2.05, 28]} />
        <meshStandardMaterial color="#F5C84B" emissive="#D99B26" emissiveIntensity={0.78} roughness={0.18} metalness={0.22} transparent opacity={0.88} />
        <CadBlueprintEdges color="#FFF7D6" />
      </mesh>
      {/* Inner Excited Rb-87 Plasma Core Filament */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 0.05, 0.12]}>
        <cylinderGeometry args={[0.18, 0.18, 1.88, 18]} />
        <meshStandardMaterial color="#FFFFFF" emissive="#F5C84B" emissiveIntensity={0.95} />
      </mesh>

      {/* Twin Copper Microwave Cavity Solenoid Coils (6.835 GHz Hyperfine Resonance) */}
      {coilGeos.map((cg, idx) => {
        const xPos = idx < 3 ? -0.92 + idx * 0.16 : 0.60 + (idx - 3) * 0.16;
        return (
          <mesh key={idx} geometry={cg} position={[xPos, 0.05, 0.12]} rotation={[0, Math.PI / 2, 0]}>
            <meshStandardMaterial color="#D97736" emissive="#9A4512" emissiveIntensity={0.42} roughness={0.28} metalness={0.78} />
          </mesh>
        );
      })}

      {/* Gold SMA Coaxial RF Output Ports */}
      {connectorYs.map((pos, idx) => (
        <mesh key={idx} position={pos} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.14, 0.14, 0.36, 16]} />
          <meshStandardMaterial color="#F5C84B" emissive="#B47A12" emissiveIntensity={0.4} roughness={0.25} metalness={0.85} />
        </mesh>
      ))}

      {/* Animated 6.835 GHz Microwave Resonance Rings Inside Vapor Cell */}
      {[0, 0.5].map((off, idx) => {
        const ph = (wavePhase + off) % 1;
        const x = -0.85 + ph * 1.7;
        const op = Math.sin(ph * Math.PI) * 0.85;
        return (
          <mesh key={idx} position={[x, 0.05, 0.12]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.56, 0.032, 8, 28]} />
            <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.9} transparent opacity={op} />
          </mesh>
        );
      })}
    </group>
  );
};

const RUBIDIUM_CALLOUTS_16X9: CadCallout[] = [
  { id: "shield", tx: 760, ty: 380, lx: 84, ly: 225, label: "MU-METAL SHIELDING", sublabel: "BLOCKS ORBITAL MAGNETIC DRIFT", revealFrame: 6 },
  { id: "coils", tx: 1090, ty: 440, lx: 1470, ly: 245, label: "6.835 GHz MICROWAVE COIL", sublabel: "LOCKS RUBIDIUM-87 HYPERFINE", accent: "brass", revealFrame: 34 },
  { id: "vapor", tx: 930, ty: 535, lx: 84, ly: 730, label: "RUBIDIUM-87 VAPOR CELL", sublabel: "±2 NS / DAY QUANTUM PENDULUM", accent: "crimson", revealFrame: 62 },
  { id: "sma", tx: 1175, ty: 615, lx: 1470, ly: 730, label: "10.22999999543 MHz PORT", sublabel: "PRE-DETUNED −4.46E-10 OUTPUT", revealFrame: 90 },
];

const RUBIDIUM_CALLOUTS_9X16: CadCallout[] = [
  { id: "shield", tx: 278, ty: 730, lx: 58, ly: 430, label: "SHIELDED SHELL", sublabel: "ZERO MAGNETIC DRIFT", revealFrame: 6 },
  { id: "coils", tx: 650, ty: 865, lx: 590, ly: 480, label: "6.835 GHz COILS", sublabel: "RB-87 ATOMIC LOCK", accent: "brass", revealFrame: 28 },
  { id: "vapor", tx: 535, ty: 905, lx: 58, ly: 1110, label: "VAPOR CORE", sublabel: "DETUNED −4.57 mHz", accent: "crimson", revealFrame: 52 },
];

export const RubidiumAtomicClockCad3D: React.FC<{
  vertical?: boolean;
  eyebrow?: string;
  title?: string;
  drawingNumber?: string;
}> = ({
  vertical = false,
  eyebrow = "3D ATOMIC FREQUENCY STANDARD",
  title = "RUBIDIUM-87 VAPOR CORE · 6.835 GHz",
  drawingNumber = "CAD 22-02 // RAFS",
}) => (
  <AbsoluteFill>
    <CadModel3D
      eyebrow={eyebrow}
      title={title}
      drawingNumber={drawingNumber}
      cameraFrom={vertical ? [-0.25, 0.75, 13.8] : [-0.4, 0.85, 8.8]}
      cameraTo={vertical ? [0.35, 0.55, 13.2] : [0.5, 0.65, 8.3]}
      target={vertical ? [0, -0.05, 0] : [0, -0.15, 0]}
      fov={vertical ? 38 : 36}
      vertical={vertical}
    >
      <RubidiumAtomicClockMesh vertical={vertical} />
    </CadModel3D>
    <CadCalloutOverlay
      callouts={vertical ? RUBIDIUM_CALLOUTS_9X16 : RUBIDIUM_CALLOUTS_16X9}
      vertical={vertical}
    />
  </AbsoluteFill>
);
