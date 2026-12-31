import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useCurrentFrame, useVideoConfig } from "remotion";

export type CableCutawayProps = {
  explodeProgress?: number; // 0 = assembled, 1 = stepped concentric cutaway peel-back
  orbitYaw?: number;
  orbitPitch?: number;
  cameraDist?: number;
  lookAtX?: number;
  laserPulse?: boolean;
  showRepeater?: boolean;
  ambientParticles?: boolean;
  width?: number;
  height?: number;
};

const CameraRig: React.FC<{ yaw: number; pitch: number; dist: number; lookAtX: number }> = ({
  yaw,
  pitch,
  dist,
  lookAtX,
}) => {
  const { camera } = useThree();
  const x = lookAtX + Math.sin(yaw) * Math.cos(pitch) * dist;
  const y = Math.sin(pitch) * dist + 0.14;
  const z = Math.cos(yaw) * Math.cos(pitch) * dist;
  camera.position.set(x, y, z);
  camera.lookAt(lookAtX, 0.0, 0);
  return null;
};

/** 3D abyssal suspended dust / marine snow particles for genuine 3D parallax depth */
const Abyssal3DParticles: React.FC<{ frame: number }> = ({ frame }) => {
  const positions = useMemo(() => {
    const count = 90;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random spread around the cable volume
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233 + 1.7) * 43758.5453;
      const s3 = Math.sin(i * 39.425 + 4.3) * 43758.5453;
      const rx = s1 - Math.floor(s1);
      const ry = s2 - Math.floor(s2);
      const rz = s3 - Math.floor(s3);
      arr[i * 3] = (rx - 0.5) * 9.5;
      arr[i * 3 + 1] = (ry - 0.5) * 4.5;
      arr[i * 3 + 2] = (rz - 0.5) * 6.5;
    }
    return arr;
  }, []);

  return (
    <points position={[0, Math.sin(frame * 0.015) * 0.18, 0]} rotation={[0, frame * 0.0025, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.042}
        color="#BAE6FD"
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
};

const SubmarineCableMesh: React.FC<{
  explodeProgress: number;
  frame: number;
  laserPulse: boolean;
  showRepeater: boolean;
}> = ({ explodeProgress, frame, laserPulse, showRepeater }) => {
  const e = Math.max(0, Math.min(1, explodeProgress));

  const fiberAngles = useMemo(
    () => Array.from({ length: 6 }, (_, i) => (i * Math.PI * 2) / 6),
    [],
  );

  // Concentric stepped lengths along X axis
  const jacketLen = 2.65 - e * 1.15;
  const steelLen = 2.65 - e * 0.62;
  const polyLen = 2.65 - e * 0.22;
  const copperLen = 2.65 + e * 0.25;
  const gelLen = 2.65 + e * 0.65;
  const fiberLen = 2.65 + e * 1.24;

  // Helical steel armor wires using true 3D TubeGeometry coils (lightweight: 16 strands x 22 segs)
  const helicalSteelGeos = useMemo(() => {
    const geos: THREE.TubeGeometry[] = [];
    const wireCount = 16;
    const radius = 0.375;
    const turns = 0.68;
    const startX = -1.45;
    for (let i = 0; i < wireCount; i++) {
      const baseAngle = (i * Math.PI * 2) / wireCount;
      const pts: THREE.Vector3[] = [];
      const steps = 22;
      for (let s = 0; s <= steps; s++) {
        const u = s / steps;
        const x = startX + u * steelLen;
        const ang = baseAngle + u * turns * Math.PI * 2;
        pts.push(new THREE.Vector3(x, Math.sin(ang) * radius, Math.cos(ang) * radius));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      geos.push(new THREE.TubeGeometry(curve, 22, 0.044, 7, false));
    }
    return geos;
  }, [steelLen]);

  return (
    <group rotation={[frame * 0.004, 0, 0]}>
      {/* 1. Outer High-Density Polyethylene Abrasion Jacket */}
      <group position={[-1.45 + jacketLen / 2, 0, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
          <cylinderGeometry args={[0.485, 0.485, jacketLen, 44]} />
          <meshStandardMaterial color="#0D1320" roughness={0.52} metalness={0.25} />
        </mesh>
        {/* Subtle molded ridge rings along jacket */}
        {[-0.35, 0.0, 0.35].map((off, i) => (
          <mesh key={i} position={[off * jacketLen, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.492, 0.492, 0.035, 44]} />
            <meshStandardMaterial color="#1E293B" roughness={0.4} metalness={0.35} />
          </mesh>
        ))}
        <mesh position={[jacketLen / 2 + 0.007, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <ringGeometry args={[0.415, 0.488, 44]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={0.62}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* 2. True Helical High-Tensile Galvanized Steel Armor Strands */}
      <group>
        {helicalSteelGeos.map((geo, idx) => (
          <mesh key={idx} geometry={geo} castShadow receiveShadow>
            <meshStandardMaterial
              color={idx % 2 === 0 ? "#CBD5E1" : "#94A3B8"}
              roughness={0.24}
              metalness={0.92}
            />
          </mesh>
        ))}
      </group>

      {/* 3. Polycarbonate High-Voltage Insulation Sheath */}
      <group position={[-1.45 + polyLen / 2, 0, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.31, 0.31, polyLen, 36]} />
          <meshStandardMaterial color="#1E293B" roughness={0.34} metalness={0.28} />
        </mesh>
        <mesh position={[polyLen / 2 + 0.007, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <ringGeometry args={[0.252, 0.312, 36]} />
          <meshStandardMaterial
            color="#94A3B8"
            emissive="#38BDF8"
            emissiveIntensity={0.25}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* 4. Brushed Copper Conductor Vault (10,000V–15,000V DC Power) */}
      <group position={[-1.45 + copperLen / 2, 0, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.245, 0.245, copperLen, 36]} />
          <meshStandardMaterial
            color="#D97706"
            emissive="#F59E0B"
            emissiveIntensity={0.25 + 0.14 * Math.sin(frame * 0.2)}
            roughness={0.2}
            metalness={0.94}
          />
        </mesh>
        <mesh position={[copperLen / 2 + 0.007, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <ringGeometry args={[0.172, 0.248, 36]} />
          <meshStandardMaterial
            color="#FDE68A"
            emissive="#F59E0B"
            emissiveIntensity={0.78}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* 5. Pressurized Petroleum Jelly / Aluminum Water-Block Core */}
      <group position={[-1.45 + gelLen / 2, 0, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.165, 0.165, gelLen, 28]} />
          <meshStandardMaterial
            color="#0284C7"
            emissive="#0EA5E9"
            emissiveIntensity={0.35}
            roughness={0.14}
            metalness={0.15}
            transparent
            opacity={0.74}
          />
        </mesh>
      </group>

      {/* 6. Ultra-Pure Silica Glass Optical Fiber Strands + Racing Multi-Photon Pulses */}
      <group position={[-1.45 + fiberLen / 2, 0, 0]}>
        {fiberAngles.map((ang, idx) => {
          const glow = laserPulse ? 1.25 + 0.85 * Math.sin(frame * 0.28 + idx * 1.1) : 0.7;
          const fy = Math.sin(ang) * 0.072;
          const fz = Math.cos(ang) * 0.072;
          const pulseU = ((frame * 0.045 + idx * 0.17) % 1);
          const px = -fiberLen / 2 + pulseU * fiberLen;

          return (
            <group key={idx}>
              <mesh position={[0, fy, fz]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.017, 0.017, fiberLen, 12]} />
                <meshStandardMaterial
                  color="#E0F2FE"
                  emissive={idx % 2 === 0 ? "#38BDF8" : "#F59E0B"}
                  emissiveIntensity={glow}
                  roughness={0.08}
                />
              </mesh>
              {laserPulse && (
                <mesh position={[px, fy, fz]}>
                  <sphereGeometry args={[0.036, 12, 12]} />
                  <meshStandardMaterial
                    color="#FFFFFF"
                    emissive={idx % 2 === 0 ? "#7DD3FC" : "#FDE68A"}
                    emissiveIntensity={3.2}
                  />
                </mesh>
              )}
            </group>
          );
        })}
        {/* Central King-Wire */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.022, 0.022, fiberLen - 0.08, 12]} />
          <meshStandardMaterial color="#E2E8F0" roughness={0.28} metalness={0.9} />
        </mesh>
      </group>

      {/* Optional Optical Repeater Torpedo Capsule (Chapter 4) */}
      {showRepeater && (
        <group position={[-0.75, 0, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.64, 0.64, 1.45, 36]} />
            <meshStandardMaterial color="#B45309" roughness={0.26} metalness={0.88} />
          </mesh>
          <mesh position={[0.88, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.48, 0.64, 0.34, 36]} />
            <meshStandardMaterial color="#92400E" roughness={0.32} metalness={0.85} />
          </mesh>
          <mesh position={[-0.88, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.64, 0.48, 0.34, 36]} />
            <meshStandardMaterial color="#92400E" roughness={0.32} metalness={0.85} />
          </mesh>
          <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.654, 0.654, 0.12, 36]} />
            <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.8} />
          </mesh>
        </group>
      )}
    </group>
  );
};

export const SubmarineCableCutaway3D: React.FC<CableCutawayProps> = ({
  explodeProgress = 0.85,
  orbitYaw = 0.45,
  orbitPitch = 0.24,
  cameraDist = 4.2,
  lookAtX = 0.36,
  laserPulse = true,
  showRepeater = false,
  ambientParticles = true,
  width,
  height,
}) => {
  const frame = useCurrentFrame();
  const cfg = useVideoConfig();
  const w = width ?? cfg.width;
  const h = height ?? cfg.height;

  return (
    <ThreeCanvas
      width={w}
      height={h}
      shadows
      dpr={1}
      camera={{ position: [1.8, 1.1, 3.8], fov: 36, near: 0.1, far: 40 }}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.24,
      }}
      style={{ background: "transparent" }}
    >
      <fog attach="fog" args={["#040914", 4.8, 12.5]} />
      <ambientLight intensity={0.42} color="#BAE6FD" />
      <directionalLight
        position={[4.5, 6.5, 5.2]}
        intensity={2.4}
        color="#F8FAFC"
        castShadow
        shadow-mapSize={[512, 512]}
      />
      <directionalLight position={[-5, -2.5, -4]} intensity={1.35} color="#38BDF8" />
      <pointLight position={[2.2, 0.7, 1.8]} color="#F59E0B" intensity={3.2} distance={9} decay={1.6} />
      <pointLight position={[1.4, -1.2, -1.6]} color="#0EA5E9" intensity={2.2} distance={8} decay={1.6} />
      <CameraRig yaw={orbitYaw} pitch={orbitPitch} dist={cameraDist} lookAtX={lookAtX} />
      {ambientParticles && <Abyssal3DParticles frame={frame} />}
      <SubmarineCableMesh
        explodeProgress={explodeProgress}
        frame={frame}
        laserPulse={laserPulse}
        showRepeater={showRepeater}
      />
    </ThreeCanvas>
  );
};
