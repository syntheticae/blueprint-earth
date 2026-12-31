import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BlueprintPaper,
  CadBlueprintEdges,
  CadCalloutOverlay,
  CadModel3D,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
  V10_FONTS,
  easeInOutCubic,
  type CadCallout,
  type CadCameraRigConfig,
  type CadGroupTransform,
} from "../../components/v10";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * 1. Sculpted 3D Cutaway Lead-Rubber Seismic Base Isolator Bearing (LRB) CAD
 *    - focus="shims_load": Shows heavy bolted steel flanges + 11 alternating laminated natural-rubber
 *      and brushed stainless-steel shim plates clamping vertical compression under 500 t load.
 *    - focus="lead_shear": Actively shears the upper flange and laminated stack sideways across
 *      the central 99.9% pure lead core glowing warm copper as it yields at 10 MPa into heat.
 *
 * v12.5 Polish Calibration:
 *  - Portrait 9:16 strictly 2 crisp non-crossing callouts (lx=64, ly=215 & ly=1275, x_max<=534 << 860)
 *    with raised 3D mesh (y=+0.16, scale=0.64) so bottom box has generous clearance below concrete base.
 */
const LRB_RIG_16X9_LOAD: CadCameraRigConfig = {
  cameraFrom: [-3.1, 2.7, 8.2],
  cameraTo: [2.2, 2.4, 7.9],
  target: [0, 0.0, 0],
  fov: 35,
};

const LRB_RIG_16X9_SHEAR: CadCameraRigConfig = {
  cameraFrom: [2.8, 2.4, 7.9],
  cameraTo: [-2.2, 2.2, 7.7],
  target: [0, 0.0, 0],
  fov: 35,
};

const LRB_RIG_9X16: CadCameraRigConfig = {
  cameraFrom: [-0.45, 2.8, 12.2],
  cameraTo: [0.55, 2.5, 11.8],
  target: [0.22, -0.02, 0],
  fov: 37,
};

const lrbGroupTransform =
  (vertical: boolean, focus: "shims_load" | "lead_shear") =>
  (frame: number, durationInFrames: number): CadGroupTransform => {
    const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
    const yaw = focus === "shims_load" ? -0.32 + t * 0.52 : 0.34 - t * 0.52;
    return {
      rotation: [0.15, yaw, 0],
      position: [vertical ? -0.1 : 0, vertical ? 0.16 : -0.12, 0],
      scale: vertical ? 0.64 : 0.88,
    };
  };

const LrbBearingMesh: React.FC<{
  vertical?: boolean;
  focus?: "shims_load" | "lead_shear";
}> = ({ vertical = false, focus = "shims_load" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tr = lrbGroupTransform(vertical, focus)(frame, durationInFrames);
  const rot = tr.rotation ?? [0, 0, 0];
  const pos = tr.position ?? [0, 0, 0];
  const sc = typeof tr.scale === "number" ? tr.scale : 1;

  const shearPhase = Math.sin((frame / 90) * Math.PI * 2);
  const maxShear = focus === "lead_shear" ? 0.42 : 0.14;
  const topOffsetX = shearPhase * maxShear;
  const leadGlow = focus === "lead_shear" ? 0.42 + 0.42 * Math.abs(shearPhase) : 0.24;

  const layers = 11;
  const stackHeight = 1.68;
  const layerStep = stackHeight / layers;

  return (
    <group rotation={rot} position={pos} scale={sc}>
      {/* Bottom Concrete Pedestal Cap */}
      <mesh position={[0, -1.32, 0]}>
        <boxGeometry args={[3.4, 0.34, 3.4]} />
        <meshStandardMaterial color="#64748B" emissive="#1E3A5F" emissiveIntensity={0.32} roughness={0.68} metalness={0.2} />
        <CadBlueprintEdges color="#93C5FD" />
      </mesh>

      {/* Bottom Bolted Galvanized Steel Mounting Flange */}
      <mesh position={[0, -1.04, 0]}>
        <boxGeometry args={[2.95, 0.22, 2.95]} />
        <meshStandardMaterial color="#CBD5E1" emissive="#1E3A5F" emissiveIntensity={0.28} roughness={0.34} metalness={0.78} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>
      {[
        [-1.18, -1.18],
        [1.18, -1.18],
        [-1.18, 1.18],
        [1.18, 1.18],
      ].map(([bx, bz], bi) => (
        <mesh key={`bbolt_${bi}`} position={[bx, -0.86, bz]}>
          <cylinderGeometry args={[0.11, 0.11, 0.2, 6]} />
          <meshStandardMaterial color="#E2E8F0" emissive="#38BDF8" emissiveIntensity={0.24} roughness={0.28} metalness={0.85} />
        </mesh>
      ))}

      {/* 11 Alternating Vulcanized Rubber & Steel Shim Layers (270-degree cutaway cylinder exposing lead core) */}
      {Array.from({ length: layers }, (_, idx) => {
        const frac = (idx + 0.5) / layers;
        const y = -0.88 + frac * stackHeight;
        const sx = topOffsetX * frac;
        const isSteel = idx % 2 === 1;
        return (
          <mesh key={`lyr_${idx}`} position={[sx, y, 0]} rotation={[0, Math.PI * 0.25, 0]}>
            <cylinderGeometry
              args={[
                isSteel ? 1.14 : 1.18,
                isSteel ? 1.14 : 1.18,
                isSteel ? layerStep * 0.36 : layerStep * 0.72,
                32,
                1,
                false,
                0,
                Math.PI * 1.5,
              ]}
            />
            <meshStandardMaterial
              color={isSteel ? "#DCE7F5" : "#334155"}
              emissive={isSteel ? "#38BDF8" : "#1E3A5F"}
              emissiveIntensity={isSteel ? 0.26 : 0.36}
              roughness={isSteel ? 0.26 : 0.62}
              metalness={isSteel ? 0.86 : 0.28}
            />
            {isSteel && <CadBlueprintEdges color="#FFFFFF" />}
          </mesh>
        );
      })}

      {/* Central 99.9% Pure Solid Lead Energy-Dissipating Plug */}
      <mesh
        position={[topOffsetX * 0.5, -0.04, 0]}
        rotation={[0, 0, -Math.atan2(topOffsetX, stackHeight)]}
      >
        <cylinderGeometry args={[0.38, 0.38, stackHeight + 0.16, 24]} />
        <meshStandardMaterial
          color={focus === "lead_shear" ? "#F5C84B" : "#CBD5E1"}
          emissive={focus === "lead_shear" ? "#D97706" : "#38BDF8"}
          emissiveIntensity={leadGlow}
          roughness={0.28}
          metalness={0.84}
        />
        <CadBlueprintEdges color="#FEF3C7" />
      </mesh>

      {/* Upper Bolted Galvanized Steel Mounting Flange + Hospital Column Base */}
      <group position={[topOffsetX, 0, 0]}>
        <mesh position={[0, 0.94, 0]}>
          <boxGeometry args={[2.95, 0.22, 2.95]} />
          <meshStandardMaterial color="#CBD5E1" emissive="#1E3A5F" emissiveIntensity={0.28} roughness={0.34} metalness={0.78} />
          <CadBlueprintEdges color="#FFFFFF" />
        </mesh>
        {[
          [-1.18, -1.18],
          [1.18, -1.18],
          [-1.18, 1.18],
          [1.18, 1.18],
        ].map(([bx, bz], bi) => (
          <mesh key={`tbolt_${bi}`} position={[bx, 0.78, bz]}>
            <cylinderGeometry args={[0.11, 0.11, 0.2, 6]} />
            <meshStandardMaterial color="#E2E8F0" emissive="#38BDF8" emissiveIntensity={0.24} roughness={0.28} metalness={0.85} />
          </mesh>
        ))}
        <mesh position={[0, 1.46, 0]}>
          <boxGeometry args={[2.1, 0.82, 2.1]} />
          <meshStandardMaterial color="#94A3B8" emissive="#1E3A5F" emissiveIntensity={0.3} roughness={0.62} metalness={0.22} />
          <CadBlueprintEdges color="#E2E8F0" />
        </mesh>
      </group>
    </group>
  );
};

const LRB_CALLOUTS_16X9: CadCallout[] = [
  {
    id: "lrb_shims",
    anchor3D: [1.05, 0.28, 0.35],
    lx: 1290,
    ly: 210,
    label: "24 BONDED STEEL SHIMS",
    sublabel: "3 mm PLATES · 1,000× VERTICAL STIFFNESS",
    accent: "brass",
    revealFrame: 2,
  },
  {
    id: "lrb_lead",
    anchor3D: [0.0, -0.04, 0.38],
    lx: 1290,
    ly: 685,
    label: "99.9% PURE LEAD CORE",
    sublabel: "YIELDS AT 10 MPa · HEALS AT 20°C",
    accent: "crimson",
    revealFrame: 4,
  },
  {
    id: "lrb_rubber",
    anchor3D: [-1.1, -0.45, 0.3],
    lx: 78,
    ly: 685,
    label: "10 mm NATURAL RUBBER",
    sublabel: "SHEARS LIKE A DECK OF CARDS",
    accent: "brass",
    revealFrame: 6,
  },
];

const LRB_CALLOUTS_9X16: CadCallout[] = [
  {
    id: "vlrb_shims",
    anchor3D: [0.92, 0.36, 0.35],
    lx: 64,
    ly: 235,
    label: "24 STEEL SHIMS · 1,000×",
    sublabel: "CLAMPS 500 t BULGE",
    accent: "brass",
    revealFrame: 2,
  },
  {
    id: "vlrb_lead",
    anchor3D: [0.0, -0.08, 0.38],
    lx: 64,
    ly: 1275,
    label: "SELF-HEALING LEAD CORE",
    sublabel: "30% QUAKE ENERGY -> HEAT",
    accent: "crimson",
    revealFrame: 4,
  },
];

export const LrbBearingCad3D: React.FC<{
  vertical?: boolean;
  focus?: "shims_load" | "lead_shear";
}> = ({ vertical = false, focus = "shims_load" }) => {
  const rig = vertical
    ? LRB_RIG_9X16
    : focus === "lead_shear"
      ? LRB_RIG_16X9_SHEAR
      : LRB_RIG_16X9_LOAD;
  const callouts = vertical ? LRB_CALLOUTS_9X16 : LRB_CALLOUTS_16X9;

  return (
    <AbsoluteFill>
      <CadModel3D
        vertical={vertical}
        cameraFrom={rig.cameraFrom}
        cameraTo={rig.cameraTo}
        target={rig.target}
        fov={rig.fov}
      >
        <LrbBearingMesh vertical={vertical} focus={focus} />
      </CadModel3D>
      <CadCalloutOverlay
        vertical={vertical}
        cameraRig={rig}
        groupTransform={lrbGroupTransform(vertical, focus)}
        callouts={callouts}
      />
    </AbsoluteFill>
  );
};

/**
 * 2. v12.5 Photoreal 2.5D Animated Triple Friction Pendulum Cutaway Stage
 *    Upgraded per v12.5 Photoreal Cutaway vs Low-Poly CAD Law: replaces low-poly Three.js torus/puck
 *    with our museum-grade photoreal CNC-machined stainless-steel concave cutaway (`cutout_friction_pendulum.png`)
 *    gliding dynamically along a curved R = 4.0 m spherical arc with animated vector leaders
 *    (strictly <= 2 bold callouts well inside x <= 840 in 9:16; 3 crisp callouts in 16:9).
 */
export const FrictionPendulumCad3D: React.FC<{
  vertical?: boolean;
  focus?: "concave_dish" | "slider_glide";
}> = ({ vertical = false, focus = "concave_dish" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const swing = Math.sin((frame / 72) * Math.PI * 2);
  const glideAmp = focus === "slider_glide" ? (vertical ? 38 : 66) : (vertical ? 22 : 40);
  const gx = swing * glideAmp;
  const liftY = (gx * gx) / (vertical ? 110 : 190);
  const zoom = interpolate(frame, [0, Math.max(45, durationInFrames - 1)], [1.0, 1.045], CLAMP);

  if (vertical) {
    return (
      <BlueprintPaper vertical tone="obsidian-lab">
        {/* Header safely inside SAFE_9X16 (x <= 860) */}
        <div style={{ position: "absolute", top: 152, left: 64, right: 205, zIndex: 5 }}>
          <div
            style={{
              fontFamily: V10_FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: V10_COLORS.brass,
            }}
          >
            TRIPLE FRICTION PENDULUM · CUTAWAY
          </div>
          <div
            style={{
              fontFamily: V10_FONTS.condensed,
              fontSize: 52,
              fontWeight: 700,
              lineHeight: 0.96,
              color: "#FFFFFF",
              marginTop: 6,
            }}
          >
            R = 4.0 m MASS-BLIND DISH
          </div>
        </div>

        {/* Photoreal Hardware Cutaway gliding along spherical gravity arc */}
        <div
          style={{
            position: "absolute",
            top: 430,
            left: 44,
            width: 820,
            height: 620,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `translate3d(${gx.toFixed(1)}px, ${(-liftY).toFixed(1)}px, 0) scale(${zoom.toFixed(4)})`,
          }}
        >
          <Img
            src={staticFile("media/ep35/cutout_friction_pendulum.png")}
            style={{
              width: 760,
              height: 520,
              objectFit: "contain",
              filter: "drop-shadow(0 24px 44px rgba(2,8,20,0.75))",
            }}
          />
        </div>

        {/* Strictly 2 Bold Non-Crossing Vector Callouts (ALL x <= 840, y <= 1300!) */}
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10 }}
        >
          {/* Animated Spherical Curvature Arc & Radius Line */}
          <path
            d="M 110 960 Q 454 1110 798 960"
            fill="none"
            stroke="#38BDF8"
            strokeWidth={4.5}
            strokeDasharray="12 8"
          />
          <line
            x1={454}
            y1={365}
            x2={454 + gx}
            y2={740 - liftY}
            stroke="rgba(245,200,75,0.52)"
            strokeWidth={2.4}
            strokeDasharray="8 6"
          />
          <circle cx={454} cy={365} r={8} fill="#F5C84B" />

          {/* Callout 1 (Top-Left, x=64..574, y=350..438) */}
          <line x1={380} y1={438} x2={475 + gx} y2={620 - liftY} stroke="#F5C84B" strokeWidth={3} strokeDasharray="8 5" />
          <circle cx={475 + gx} cy={620 - liftY} r={8} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2.5} />
          <rect x={64} y={350} width={520} height={88} rx={6} fill="rgba(10,31,58,0.94)" stroke="#F5C84B" strokeWidth={2.5} />
          <text x={84} y={388} fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill="#F5C84B">
            R = 4.0 m CONCAVE DISH
          </text>
          <text x={84} y={420} fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={600} fill="#FFFFFF">
            500 t &amp; 200 t WINGS SYNC AT 4.0 s
          </text>

          {/* Callout 2 (Bottom-Left, x=64..594, y=1140..1228 — well above karaoke lane & clear of x=905!) */}
          <line x1={340} y1={1140} x2={454 + gx} y2={765 - liftY} stroke="#FFFFFF" strokeWidth={3} strokeDasharray="8 5" />
          <circle cx={454 + gx} cy={765 - liftY} r={8} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2.5} />
          <rect x={64} y={1140} width={540} height={88} rx={6} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2.5} />
          <text x={84} y={1178} fontFamily={V10_FONTS.mono} fontSize={22} fontWeight={700} fill="#FFFFFF">
            PTFE SLIDER + GRAVITY RETURN
          </text>
          <text x={84} y={1210} fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={600} fill="#FFFFFF">
            ZERO TORSIONAL TWIST
          </text>
        </svg>
      </BlueprintPaper>
    );
  }

  // Landscape 1920x1080 Photoreal 2.5D Cutaway Stage
  return (
    <BlueprintPaper tone="obsidian-lab">
      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: 54,
          left: 76,
          right: 76,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          zIndex: 5,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: V10_FONTS.mono,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: V10_COLORS.brass,
            }}
          >
            TRIPLE FRICTION PENDULUM · MACHINED STAINLESS CUTAWAY
          </div>
          <div
            style={{
              fontFamily: V10_FONTS.condensed,
              fontSize: 58,
              fontWeight: 700,
              lineHeight: 0.96,
              color: "#FFFFFF",
              marginTop: 6,
            }}
          >
            {focus === "slider_glide" ? "GRAVITY GLIDES 100,000 t BACK TO ZERO" : "NESTED R = 4.0 m CONCAVE BOWLS"}
          </div>
        </div>
        <div
          style={{
            border: "1.5px solid rgba(255,255,255,0.4)",
            background: "rgba(10,31,58,0.85)",
            padding: "6px 14px",
            fontFamily: V10_FONTS.mono,
            fontSize: 14,
            fontWeight: 700,
            color: "#BAE6FD",
          }}
        >
          BPE-35-TFP
        </div>
      </div>

      {/* Hero Photoreal Cutaway gliding smoothly on spherical dish path */}
      <div
        style={{
          position: "absolute",
          top: 215,
          left: 410,
          width: 1100,
          height: 620,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `translate3d(${gx.toFixed(1)}px, ${(-liftY).toFixed(1)}px, 0) scale(${zoom.toFixed(4)})`,
        }}
      >
        <Img
          src={staticFile("media/ep35/cutout_friction_pendulum.png")}
          style={{
            width: 880,
            height: 540,
            objectFit: "contain",
            filter: "drop-shadow(0 28px 54px rgba(2,8,20,0.78))",
          }}
        />
      </div>

      {/* Precision Curvature Vector & 3 Crisp Architectural Callouts */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10 }}
      >
        {/* Spherical Dish Arc & Radius Gauge */}
        <path
          d="M 470 790 Q 960 950 1450 790"
          fill="none"
          stroke="#38BDF8"
          strokeWidth={4.5}
          strokeDasharray="14 8"
        />
        <line
          x1={960}
          y1={196}
          x2={960 + gx}
          y2={530 - liftY}
          stroke="rgba(245,200,75,0.55)"
          strokeWidth={2.5}
          strokeDasharray="8 6"
        />
        <circle cx={960} cy={196} r={7} fill="#F5C84B" />
        <SvgHaloText x={960} y={182} text="CURVATURE CENTER (R = 4.0 m)" fontSize={16} fill="#F5C84B" />

        {/* Callout 1: Top-Right — Concave Bowl */}
        <line x1={1340} y1={276} x2={1145 + gx} y2={425 - liftY} stroke="#F5C84B" strokeWidth={2.8} strokeDasharray="8 5" />
        <circle cx={1145 + gx} cy={425 - liftY} r={7} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2.5} />
        <rect x={1340} y={232} width={500} height={84} rx={5} fill="rgba(10,31,58,0.94)" stroke="#F5C84B" strokeWidth={2.2} />
        <text x={1358} y={266} fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#F5C84B">
          R = 4.0 m CONCAVE STAINLESS BOWL
        </text>
        <text x={1358} y={296} fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={600} fill="#FFFFFF">
          T = 2π·√(R/g) = 4.0 s · MASS-BLIND
        </text>

        {/* Callout 2: Bottom-Right — Articulated PTFE Slider */}
        <line x1={1340} y1={720} x2={985 + gx} y2={535 - liftY} stroke="#FFFFFF" strokeWidth={2.8} strokeDasharray="8 5" />
        <circle cx={985 + gx} cy={535 - liftY} r={7} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2.5} />
        <rect x={1340} y={678} width={500} height={84} rx={5} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={2.2} />
        <text x={1358} y={712} fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#FFFFFF">
          PTFE ARTICULATED SLIDER PUCK
        </text>
        <text x={1358} y={742} fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={600} fill="#FFFFFF">
          MULTI-STAGE FRICTION ENERGY DAMPING
        </text>

        {/* Callout 3: Bottom-Left — Gravity Self-Centering */}
        <line x1={550} y1={720} x2={765 + gx} y2={625 - liftY} stroke="#38BDF8" strokeWidth={2.8} strokeDasharray="8 5" />
        <circle cx={765 + gx} cy={625 - liftY} r={7} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2.5} />
        <rect x={80} y={678} width={470} height={84} rx={5} fill="rgba(10,31,58,0.94)" stroke="#38BDF8" strokeWidth={2.2} />
        <text x={98} y={712} fontFamily={V10_FONTS.mono} fontSize={19} fontWeight={700} fill="#7DD3FC">
          GRAVITY SELF-CENTERING ARC
        </text>
        <text x={98} y={742} fontFamily={V10_FONTS.mono} fontSize={16} fontWeight={600} fill="#FFFFFF">
          PULLS ALL 100,000 t BACK TO ZERO
        </text>

        <SvgLabelPill tone="navy" x={960} y={968} text="SPHERICAL BOWL LIFT CONVERTS SHAKING INTO HEAT · ZERO TORSIONAL TWIST" fontSize={17} />
      </svg>
    </BlueprintPaper>
  );
};
