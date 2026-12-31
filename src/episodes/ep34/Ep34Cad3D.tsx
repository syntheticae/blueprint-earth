import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import {
  CadBlueprintEdges,
  CadCalloutOverlay,
  CadModel3D,
  easeInOutCubic,
  type CadCallout,
  type CadCameraRigConfig,
  type CadGroupTransform,
} from "../../components/v10";

/**
 * 1. Sculpted 3D EMALS Linear Induction Motor Trough & Titanium Launch Shuttle CAD
 *    - focus="stator_wave": Cuts open the 90 m carrier steel deck slot revealing 16 paired copper
 *      stator coil packs with an animated 4 m active traveling-wave pulse sliding along the trough.
 *    - focus="shuttle_blade": Tighter focus on the cable-free aluminum-copper armature blade gliding
 *      inside the 1 cm air gap with the forged titanium tow yoke projecting through the deck slot.
 *
 * v12.5 Draft-1 Zero-Defect Calibration:
 *  - Portrait 9:16 camera calibrated at z=13.0->12.6, target.x=+0.30, pos.x=-0.15, scale=0.54
 *    so sculpted geometry stays x <= 790px (zero right-rail invasion).
 *  - Portrait 9:16 callouts stacked cleanly on left at lx=64, ly=220 / 435 / 1230 (zero overlap).
 *  - Forwards vertical={vertical} to CadModel3D per Check #19.
 */
const EMALS_RIG_16X9_WAVE: CadCameraRigConfig = {
  cameraFrom: [-3.2, 2.9, 8.6],
  cameraTo: [2.4, 2.5, 8.2],
  target: [0, -0.04, 0],
  fov: 35,
};

const EMALS_RIG_16X9_SHUTTLE: CadCameraRigConfig = {
  cameraFrom: [2.8, 2.4, 7.8],
  cameraTo: [-2.2, 2.2, 7.6],
  target: [0, 0.02, 0],
  fov: 34,
};

const EMALS_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [-0.5, 3.2, 13.0],
  cameraTo: [0.7, 2.8, 12.6],
  target: [0.3, -0.06, 0],
  fov: 38,
};

const emalsGroupTransform =
  (vertical: boolean, focus: "stator_wave" | "shuttle_blade") =>
  (frame: number, durationInFrames: number): CadGroupTransform => {
    const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
    const yaw = focus === "stator_wave" ? -0.34 + t * 0.54 : 0.36 - t * 0.54;
    return {
      rotation: [0.16, yaw, 0],
      position: [vertical ? -0.15 : 0, vertical ? -0.12 : -0.18, 0],
      scale: vertical ? 0.54 : 0.84,
    };
  };

const EmalsTrackShuttleMesh: React.FC<{
  vertical?: boolean;
  focus?: "stator_wave" | "shuttle_blade";
}> = ({ vertical = false, focus = "stator_wave" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = emalsGroupTransform(vertical, focus)(frame, durationInFrames);
  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  // Shuttle glides deterministically forward along the 90 m trough model (-1.35 -> +1.35)
  const sweep = (frame % 96) / 96;
  const shuttleX = -1.35 + sweep * 2.7;

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Left & Right Non-Skid Carrier Steel Flight-Deck Flanges flanking center deck slot */}
      <mesh position={[0, 0.72, -0.82]}>
        <boxGeometry args={[4.8, 0.16, 1.22]} />
        <meshStandardMaterial color="#334155" roughness={0.78} metalness={0.42} />
        <CadBlueprintEdges color="#CBD5E1" />
      </mesh>
      <mesh position={[0, 0.72, 0.82]}>
        <boxGeometry args={[4.8, 0.16, 1.22]} />
        <meshStandardMaterial color="#334155" roughness={0.78} metalness={0.42} />
        <CadBlueprintEdges color="#CBD5E1" />
      </mesh>

      {/* Recessed Machined Aluminum-Alloy Twin Stator Trough Housing */}
      <mesh position={[0, -0.34, 0]}>
        <boxGeometry args={[4.72, 0.24, 1.48]} />
        <meshStandardMaterial color="#475569" roughness={0.48} metalness={0.72} />
        <CadBlueprintEdges color="#7DD3FC" />
      </mesh>
      {[-0.58, 0.58].map((zSide, si) => (
        <mesh key={`wall_${si}`} position={[0, 0.18, zSide]}>
          <boxGeometry args={[4.72, 0.84, 0.22]} />
          <meshStandardMaterial color="#64748B" roughness={0.42} metalness={0.76} />
          <CadBlueprintEdges color="#E2E8F0" />
        </mesh>
      ))}

      {/* 16 Paired Segmented Copper Stator Coil Packs with Active 4 m Traveling Magnetic Wave */}
      {Array.from({ length: 16 }, (_, idx) => {
        const cx = -2.1 + idx * 0.28;
        const dist = Math.abs(cx - shuttleX);
        const active = Math.max(0, 1 - dist / 0.78);
        const coilColor = active > 0.35 ? "#F5C84B" : "#C26D2D";
        const emColor = active > 0.35 ? "#F59E0B" : "#7C2D12";
        const emInt = 0.2 + active * 0.85;
        return (
          <group key={`coilpair_${idx}`} position={[cx, 0.14, 0]}>
            <mesh position={[0, 0, -0.38]}>
              <boxGeometry args={[0.19, 0.52, 0.18]} />
              <meshStandardMaterial
                color={coilColor}
                emissive={emColor}
                emissiveIntensity={emInt}
                roughness={0.28}
                metalness={0.84}
              />
            </mesh>
            <mesh position={[0, 0, 0.38]}>
              <boxGeometry args={[0.19, 0.52, 0.18]} />
              <meshStandardMaterial
                color={coilColor}
                emissive={emColor}
                emissiveIntensity={emInt}
                roughness={0.28}
                metalness={0.84}
              />
            </mesh>
          </group>
        );
      })}

      {/* Hall-Effect Position Sensor Rail along upper inner slot lip */}
      <mesh position={[0, 0.56, -0.34]}>
        <boxGeometry args={[4.6, 0.06, 0.08]} />
        <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.5} roughness={0.24} metalness={0.6} />
      </mesh>

      {/* Moving Cable-Free Aluminum-Copper Armature Blade & Forged Titanium Launch Shuttle Yoke */}
      <group position={[shuttleX, 0.14, 0]}>
        {/* Solid Aluminum-Copper Armature Blade riding inside 1 cm air gap */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.92, 0.44, 0.14]} />
          <meshStandardMaterial color="#E2E8F0" emissive="#38BDF8" emissiveIntensity={0.28} roughness={0.24} metalness={0.92} />
          <CadBlueprintEdges color="#FFFFFF" />
        </mesh>
        {/* Copper Eddy-Current Conductor Strips on Armature Face */}
        {[-0.08, 0.08].map((zs, zi) => (
          <mesh key={`armcu_${zi}`} position={[0, 0, zs]}>
            <boxGeometry args={[0.84, 0.3, 0.03]} />
            <meshStandardMaterial color="#EA580C" emissive="#C2410C" emissiveIntensity={0.45} roughness={0.28} metalness={0.86} />
          </mesh>
        ))}
        {/* Vertical Titanium Shank rising through deck slot */}
        <mesh position={[0, 0.52, 0]}>
          <boxGeometry args={[0.42, 0.62, 0.12]} />
          <meshStandardMaterial color="#94A3B8" roughness={0.32} metalness={0.86} />
          <CadBlueprintEdges color="#FFFFFF" />
        </mesh>
        {/* Above-Deck Forged Titanium Tow Shuttle & Nose-Gear Launch Bar Cradle */}
        <mesh position={[0.04, 0.88, 0]}>
          <boxGeometry args={[0.66, 0.18, 0.28]} />
          <meshStandardMaterial color="#CBD5E1" roughness={0.28} metalness={0.88} />
          <CadBlueprintEdges color="#F5C84B" />
        </mesh>
        {/* Crimson Holdback Release Pin Indicator */}
        <mesh position={[-0.22, 0.94, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.055, 0.055, 0.34, 14]} />
          <meshStandardMaterial color="#D91E36" emissive="#991B1B" emissiveIntensity={0.5} roughness={0.3} metalness={0.6} />
        </mesh>
      </group>
    </group>
  );
};

const EMALS_CALLOUTS_16X9: CadCallout[] = [
  {
    id: "e_yoke",
    anchor3D: [0.0, 0.92, 0.0],
    lx: 1290,
    ly: 195,
    label: "FORGED STEEL SHUTTLE",
    sublabel: "ZERO TRAILING CABLES · 350 kN LOAD",
    accent: "brass",
    revealFrame: 2,
  },
  {
    id: "e_coils",
    anchor3D: [0.75, 0.14, 0.44],
    lx: 1290,
    ly: 690,
    label: "4 m ACTIVE STATOR WAVE",
    sublabel: "SEGMENTED COPPER COILS · 3-PHASE",
    accent: "crimson",
    revealFrame: 4,
  },
  {
    id: "e_gap",
    anchor3D: [-0.95, 0.56, -0.34],
    lx: 78,
    ly: 690,
    label: "1 cm AIR GAP + 1 ms HALL",
    sublabel: "EDDY-CURRENT LORENTZ THRUST",
    accent: "brass",
    revealFrame: 6,
  },
];

const EMALS_CALLOUTS_9X16: CadCallout[] = [
  {
    id: "ve_yoke",
    anchor3D: [0.0, 0.92, 0.0],
    lx: 64,
    ly: 215,
    label: "CABLE-FREE SHUTTLE · 1 cm GAP",
    sublabel: "4 m TRAVELING COPPER WAVE",
    accent: "brass",
    revealFrame: 2,
  },
  {
    id: "ve_hall",
    anchor3D: [-0.92, 0.56, -0.34],
    lx: 64,
    ly: 1215,
    label: "1 ms HALL CLOSED LOOP",
    sublabel: "FLAT 3.0 g · ±5 km/h ACCURACY",
    accent: "crimson",
    revealFrame: 4,
  },
];

export const EmalsTrackShuttleCad3D: React.FC<{
  vertical?: boolean;
  focus?: "stator_wave" | "shuttle_blade";
}> = ({ vertical = false, focus = "stator_wave" }) => {
  const rig = vertical
    ? EMALS_RIG_9X16
    : focus === "shuttle_blade"
      ? EMALS_RIG_16X9_SHUTTLE
      : EMALS_RIG_16X9_WAVE;
  const callouts = vertical ? EMALS_CALLOUTS_9X16 : EMALS_CALLOUTS_16X9;

  return (
    <AbsoluteFill>
      <CadModel3D
        vertical={vertical}
        cameraFrom={rig.cameraFrom}
        cameraTo={rig.cameraTo}
        target={rig.target}
        fov={rig.fov}
      >
        <EmalsTrackShuttleMesh vertical={vertical} focus={focus} />
      </CadModel3D>
      <CadCalloutOverlay
        vertical={vertical}
        cameraRig={rig}
        groupTransform={emalsGroupTransform(vertical, focus)}
        callouts={callouts}
      />
    </AbsoluteFill>
  );
};

/**
 * 2. Sculpted 3D Below-Deck 6,400 rpm Disc-Alternator Flywheel Energy Storage CAD
 *    - Cutaway cylindrical vacuum steel containment vessel exposing the spinning carbon-steel
 *      disc rotor, braided-copper axial-flux stator coils, bottom magnetic bearing pedestal,
 *      and armored high-current cycloconverter busbar stack.
 */
const FW_RIG_16X9_CHARGE: CadCameraRigConfig = {
  cameraFrom: [-3.1, 2.8, 8.5],
  cameraTo: [2.2, 2.4, 8.2],
  target: [0, -0.02, 0],
  fov: 35,
};

const FW_RIG_16X9_DUMP: CadCameraRigConfig = {
  cameraFrom: [3.0, 2.6, 8.2],
  cameraTo: [-2.1, 2.2, 7.9],
  target: [0, -0.02, 0],
  fov: 35,
};

const FW_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [-0.5, 3.1, 13.0],
  cameraTo: [0.7, 2.7, 12.6],
  target: [0.3, -0.04, 0],
  fov: 38,
};

const fwGroupTransform =
  (vertical: boolean, focus: "rotor_charge" | "pulse_dump") =>
  (frame: number, durationInFrames: number): CadGroupTransform => {
    const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
    const yaw = focus === "pulse_dump" ? 0.34 - t * 0.52 : -0.34 + t * 0.52;
    return {
      rotation: [0.15, yaw, 0],
      position: [vertical ? -0.15 : 0, vertical ? -0.1 : -0.14, 0],
      scale: vertical ? 0.56 : 0.85,
    };
  };

const FlywheelEnergyBankMesh: React.FC<{
  vertical?: boolean;
  focus?: "rotor_charge" | "pulse_dump";
}> = ({ vertical = false, focus = "rotor_charge" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = fwGroupTransform(vertical, focus)(frame, durationInFrames);
  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  const spinRad = frame * (focus === "pulse_dump" ? 0.22 : 0.32);
  const dumpPulse = 0.5 + 0.5 * Math.sin(frame * 0.3);

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Heavy Bolted Ship-Deck Pedestal Baseplate */}
      <mesh position={[0, -1.32, 0]}>
        <boxGeometry args={[3.9, 0.22, 3.2]} />
        <meshStandardMaterial color="#64748B" emissive="#1E3A5F" emissiveIntensity={0.28} roughness={0.48} metalness={0.55} />
        <CadBlueprintEdges color="#BAE6FD" />
      </mesh>

      {/* Cutaway Cylindrical Vacuum Containment Housing (220° open shell exposing internal rotor) */}
      <mesh position={[-0.35, -0.05, 0]} rotation={[0, -Math.PI * 0.65, 0]}>
        <cylinderGeometry args={[1.48, 1.48, 2.32, 32, 1, true, 0, Math.PI * 1.25]} />
        <meshStandardMaterial
          color="#7C90A8"
          emissive="#1E3A5F"
          emissiveIntensity={0.34}
          roughness={0.38}
          metalness={0.62}
          side={2}
        />
      </mesh>
      {/* Top & Bottom Vacuum Flange Rings */}
      {[-1.12, 1.08].map((fy, fi) => (
        <mesh key={`flange_${fi}`} position={[-0.35, fy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.48, 0.085, 10, 36]} />
          <meshStandardMaterial color="#CBD5E1" emissive="#334155" emissiveIntensity={0.22} roughness={0.3} metalness={0.75} />
        </mesh>
      ))}

      {/* Central Vertical Rotor Shaft + Bottom Magnetic Bearing Pedestal */}
      <mesh position={[-0.35, -0.92, 0]}>
        <cylinderGeometry args={[0.42, 0.52, 0.44, 24]} />
        <meshStandardMaterial color="#0284C7" emissive="#0369A1" emissiveIntensity={0.48} roughness={0.28} metalness={0.75} />
        <CadBlueprintEdges color="#7DD3FC" />
      </mesh>
      <mesh position={[-0.35, 0.04, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 2.28, 24]} />
        <meshStandardMaterial color="#E2E8F0" emissive="#334155" emissiveIntensity={0.24} roughness={0.22} metalness={0.85} />
      </mesh>

      {/* Spinning Stacked Carbon-Steel 6,400 rpm Disc Flywheel Rotor */}
      <group position={[-0.35, 0.06, 0]} rotation={[0, spinRad, 0]}>
        {[-0.44, 0.0, 0.44].map((dy, di) => (
          <group key={`disc_${di}`} position={[0, dy, 0]}>
            <mesh>
              <cylinderGeometry args={[1.18, 1.18, 0.26, 36]} />
              <meshStandardMaterial
                color={di === 1 ? "#F1F5F9" : "#CBD5E1"}
                emissive="#1E3A5F"
                emissiveIntensity={0.22}
                roughness={0.24}
                metalness={0.82}
              />
              <CadBlueprintEdges color="#7DD3FC" />
            </mesh>
            {/* Radial Balance Ribs / Spokes so spin velocity is unmistakable */}
            {[0, 1, 2, 3].map((ri) => (
              <mesh key={`rib_${ri}`} rotation={[0, (ri * Math.PI) / 4, 0]} position={[0, 0.14, 0]}>
                <boxGeometry args={[2.18, 0.03, 0.1]} />
                <meshStandardMaterial color="#F5C84B" emissive="#B45309" emissiveIntensity={0.34} roughness={0.3} metalness={0.8} />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* Braided-Copper Axial-Flux Stator Coil Ring */}
      <mesh position={[-0.35, -0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.28, 0.11, 12, 36]} />
        <meshStandardMaterial
          color="#EA580C"
          emissive={focus === "pulse_dump" ? "#F59E0B" : "#9A3412"}
          emissiveIntensity={focus === "pulse_dump" ? 0.56 + 0.35 * dumpPulse : 0.38}
          roughness={0.28}
          metalness={0.82}
        />
      </mesh>
      <mesh position={[-0.35, 0.28, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.28, 0.11, 12, 36]} />
        <meshStandardMaterial
          color="#EA580C"
          emissive={focus === "pulse_dump" ? "#F59E0B" : "#9A3412"}
          emissiveIntensity={focus === "pulse_dump" ? 0.56 + 0.35 * dumpPulse : 0.38}
          roughness={0.28}
          metalness={0.82}
        />
      </mesh>

      {/* Armored Three-Phase High-Current Copper Busbars into Solid-State Cycloconverter Cabinet */}
      {[-0.22, 0.02, 0.26].map((by, bi) => (
        <mesh key={`bus_${bi}`} position={[1.18, by, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.055, 0.055, 0.92, 12]} />
          <meshStandardMaterial
            color="#F59E0B"
            emissive={focus === "pulse_dump" ? "#D91E36" : "#B45309"}
            emissiveIntensity={focus === "pulse_dump" ? 0.54 + 0.35 * dumpPulse : 0.3}
            roughness={0.26}
            metalness={0.84}
          />
        </mesh>
      ))}

      {/* Solid-State Cycloconverter Power Cabinet */}
      <group position={[1.82, -0.18, 0]}>
        <mesh>
          <boxGeometry args={[0.92, 2.02, 1.18]} />
          <meshStandardMaterial color="#335C85" emissive="#1E3A5F" emissiveIntensity={0.34} roughness={0.38} metalness={0.55} />
          <CadBlueprintEdges color="#BAE6FD" />
        </mesh>
        {/* Solid-state IGBT pulse status bars */}
        {[-0.45, 0, 0.45].map((sy, si) => (
          <mesh key={`igbt_${si}`} position={[0, sy, 0.6]}>
            <boxGeometry args={[0.62, 0.16, 0.04]} />
            <meshStandardMaterial
              color={focus === "pulse_dump" ? "#D91E36" : "#38BDF8"}
              emissive={focus === "pulse_dump" ? "#FF2E4C" : "#0284C7"}
              emissiveIntensity={0.72}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
};

const FW_CALLOUTS_16X9: CadCallout[] = [
  {
    id: "fw_rotor",
    anchor3D: [-0.35, 0.48, 0.85],
    lx: 78,
    ly: 195,
    label: "6,400 -> 4,300 rpm ROTOR",
    sublabel: "DUMPS 55% KE IN 2.5 s (121 MJ)",
    accent: "brass",
    revealFrame: 2,
  },
  {
    id: "fw_bearing",
    anchor3D: [-0.35, -0.92, 0.45],
    lx: 78,
    ly: 690,
    label: "VACUUM MAGNETIC BEARING",
    sublabel: "45 s TRICKLE CHARGE (< 3 MW)",
    accent: "brass",
    revealFrame: 4,
  },
  {
    id: "fw_cyclo",
    anchor3D: [1.82, 0.18, 0.56],
    lx: 1290,
    ly: 220,
    label: "100 MW CYCLOCONVERTER",
    sublabel: "CHOPS DRIFTING AC -> 3-PHASE",
    accent: "crimson",
    revealFrame: 6,
  },
];

const FW_CALLOUTS_9X16: CadCallout[] = [
  {
    id: "vfw_rotor",
    anchor3D: [-0.35, 0.48, 0.85],
    lx: 64,
    ly: 225,
    label: "6,400 rpm STEEL ROTOR",
    sublabel: "45 s CHARGE · 121 MJ BANK",
    accent: "brass",
    revealFrame: 2,
  },
  {
    id: "vfw_cyclo",
    anchor3D: [1.82, -0.18, 0.56],
    lx: 64,
    ly: 1215,
    label: "100 MW PULSE DUMP",
    sublabel: "ISOLATES A1B NUCLEAR GRID",
    accent: "crimson",
    revealFrame: 4,
  },
];

export const FlywheelEnergyBankCad3D: React.FC<{
  vertical?: boolean;
  focus?: "rotor_charge" | "pulse_dump";
}> = ({ vertical = false, focus = "rotor_charge" }) => {
  const rig = vertical
    ? FW_RIG_9X16
    : focus === "pulse_dump"
      ? FW_RIG_16X9_DUMP
      : FW_RIG_16X9_CHARGE;
  const callouts = vertical ? FW_CALLOUTS_9X16 : FW_CALLOUTS_16X9;

  return (
    <AbsoluteFill>
      <CadModel3D
        vertical={vertical}
        cameraFrom={rig.cameraFrom}
        cameraTo={rig.cameraTo}
        target={rig.target}
        fov={rig.fov}
      >
        <FlywheelEnergyBankMesh vertical={vertical} focus={focus} />
      </CadModel3D>
      <CadCalloutOverlay
        vertical={vertical}
        cameraRig={rig}
        groupTransform={fwGroupTransform(vertical, focus)}
        callouts={callouts}
      />
    </AbsoluteFill>
  );
};
