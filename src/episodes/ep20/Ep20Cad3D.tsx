import React, { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CadBlueprintEdges, CadCalloutOverlay, CadModel3D, V10_COLORS, type CadCallout } from "../../components/v10";

/**
 * 1. Sculpted 3D Pratt & Whitney J58 Translating Shock-Cone Inlet & 6 Bleed-Bypass Tubes (Ch05):
 * Built strictly from LatheGeometry pointed spike + contoured circular cowl + 6 CatmullRomCurve3
 * TubeGeometry external bleed ducts + translucent Mach oblique shockwave cone + traveling flow beads.
 * Zero primitive box/sphere blocks; single-pass --gl=swangle safe (`dpr={1}`).
 */
const J58ShockConeInletMesh: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const rotY = -0.38 + t * 0.56;
  const spikeSlideX = interpolate(t, [0.1, 0.85], [-0.42, 0.24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rotorSpin = frame * 0.14;
  const flowPhase = (frame % 44) / 44;

  const { spikeGeo, cowlGeo, coreGeo, nozzleGeo, shockConeGeo, bypassTubes, bypassCurves } = useMemo(() => {
    // Pointed conical titanium translating shock spike (LatheGeometry rotated along X)
    const spikePts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.18, 0.45),
      new THREE.Vector2(0.42, 1.05),
      new THREE.Vector2(0.58, 1.55),
      new THREE.Vector2(0.52, 2.05),
      new THREE.Vector2(0.36, 2.55),
      new THREE.Vector2(0.0, 2.55),
    ];
    const sp = new THREE.LatheGeometry(spikePts, 28);
    sp.rotateZ(-Math.PI / 2);

    // Outer circular supersonic inlet cowl lip & nacelle wall (openEnded hollow lathe shell)
    const cowlPts = [
      new THREE.Vector2(0.92, 0.0),
      new THREE.Vector2(0.98, 0.12),
      new THREE.Vector2(1.06, 0.8),
      new THREE.Vector2(1.04, 1.75),
      new THREE.Vector2(0.94, 1.75),
      new THREE.Vector2(0.92, 0.85),
      new THREE.Vector2(0.86, 0.14),
      new THREE.Vector2(0.92, 0.0),
    ];
    const cw = new THREE.LatheGeometry(cowlPts, 32);
    cw.rotateZ(-Math.PI / 2);

    // Core axial compressor & afterburner barrel
    const corePts = [
      new THREE.Vector2(0.76, 0.0),
      new THREE.Vector2(0.8, 0.7),
      new THREE.Vector2(0.72, 1.6),
      new THREE.Vector2(0.84, 2.65),
      new THREE.Vector2(0.76, 3.2),
    ];
    const cr = new THREE.LatheGeometry(corePts, 28);
    cr.rotateZ(-Math.PI / 2);

    // Variable ejector exhaust nozzle flaps
    const nozPts = [
      new THREE.Vector2(0.78, 0.0),
      new THREE.Vector2(0.9, 0.55),
      new THREE.Vector2(0.82, 0.92),
    ];
    const nz = new THREE.LatheGeometry(nozPts, 24);
    nz.rotateZ(-Math.PI / 2);

    // Translucent Mach 3.2 oblique shock cone anchored at spike tip
    const shPts = [
      new THREE.Vector2(0.01, 0.0),
      new THREE.Vector2(0.98, 1.55),
    ];
    const sh = new THREE.LatheGeometry(shPts, 28);
    sh.rotateZ(-Math.PI / 2);

    // 6 external stainless bleed-bypass tubes wrapping around compressor -> afterburner
    const tubes: THREE.TubeGeometry[] = [];
    const curves: THREE.CatmullRomCurve3[] = [];
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const rIn = 0.78;
      const rOut = 1.06;
      const c = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.35, Math.cos(ang) * rIn, Math.sin(ang) * rIn),
        new THREE.Vector3(0.05, Math.cos(ang) * rOut, Math.sin(ang) * rOut),
        new THREE.Vector3(1.15, Math.cos(ang) * rOut, Math.sin(ang) * rOut),
        new THREE.Vector3(1.95, Math.cos(ang) * 0.88, Math.sin(ang) * 0.88),
      ]);
      curves.push(c);
      tubes.push(new THREE.TubeGeometry(c, 32, 0.09, 12, false));
    }

    return {
      spikeGeo: sp,
      cowlGeo: cw,
      coreGeo: cr,
      nozzleGeo: nz,
      shockConeGeo: sh,
      bypassTubes: tubes,
      bypassCurves: curves,
    };
  }, []);

  return (
    <group rotation={[0.16, rotY, 0]} position={[0.1, -0.08, 0]}>
      {/* Translating Titanium Inlet Spike + Attached Oblique Shock Cone */}
      <group position={[-2.95 + spikeSlideX, 0, 0]}>
        <mesh geometry={spikeGeo}>
          <meshStandardMaterial color="#F5C84B" emissive="#C89B54" emissiveIntensity={0.4} roughness={0.38} metalness={0.45} />
          <CadBlueprintEdges color="#F8FAFD" />
        </mesh>
        <mesh geometry={shockConeGeo}>
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#1A67B8"
            emissiveIntensity={0.45}
            transparent
            opacity={0.22}
            depthWrite={false}
            side={2}
          />
          <CadBlueprintEdges color="#38BDF8" />
        </mesh>
      </group>

      {/* Supersonic Inlet Cowl Lip */}
      <mesh geometry={cowlGeo} position={[-1.95, 0, 0]}>
        <meshStandardMaterial color="#1A67B8" emissive="#0F3E7E" emissiveIntensity={0.38} roughness={0.48} metalness={0.35} transparent opacity={0.82} />
        <CadBlueprintEdges color="#F8FAFD" />
      </mesh>

      {/* Main J58 Compressor & Afterburner Core */}
      <mesh geometry={coreGeo} position={[-0.45, 0, 0]}>
        <meshStandardMaterial color="#0F3E7E" emissive="#0A2D60" emissiveIntensity={0.36} roughness={0.5} metalness={0.4} />
        <CadBlueprintEdges color="rgba(248,250,253,0.72)" />
      </mesh>

      {/* Spinning Compressor Stage Ring */}
      <group position={[-0.38, 0, 0]} rotation={[rotorSpin, 0, 0]}>
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.74, 0.045, 10, 24]} />
          <meshStandardMaterial color="#F8FAFD" emissive="#38BDF8" emissiveIntensity={0.45} />
        </mesh>
      </group>

      {/* 6 External Bleed-Bypass Tubes */}
      {bypassTubes.map((tg, idx) => (
        <mesh key={idx} geometry={tg}>
          <meshStandardMaterial color="#D9E6F5" emissive="#2578D0" emissiveIntensity={0.35} roughness={0.35} metalness={0.5} />
          <CadBlueprintEdges color="#FFFFFF" />
        </mesh>
      ))}

      {/* Variable Ejector Exhaust Nozzle */}
      <mesh geometry={nozzleGeo} position={[2.68, 0, 0]}>
        <meshStandardMaterial color={V10_COLORS.crimsonPillBg} emissive="#FF5C5C" emissiveIntensity={0.34} roughness={0.42} metalness={0.35} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>

      {/* Traveling Bypass Airflow Beads */}
      {bypassCurves.map((c, idx) => {
        const pt = c.getPoint((flowPhase + idx * 0.16) % 1);
        return (
          <mesh key={idx} position={[pt.x, pt.y, pt.z]}>
            <octahedronGeometry args={[0.085, 1]} />
            <meshStandardMaterial color="#FFFFFF" emissive="#38BDF8" emissiveIntensity={0.95} />
          </mesh>
        );
      })}
    </group>
  );
};

export const J58ShockConeInletCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const callouts: CadCallout[] = vertical
    ? [
        { id: "spike", tx: 225, ty: 950, lx: 76, ly: 580, label: "66 CM SLIDING SPIKE", sublabel: "RETRACTS MACH 1.6 -> 3.2", revealFrame: 6 },
        { id: "bleed", tx: 545, ty: 862, lx: 560, ly: 520, label: "6 BLEED-BYPASS TUBES", sublabel: "20% AIR SKIPS TURBINE CORE", revealFrame: 32 },
        { id: "nozzle", tx: 810, ty: 955, lx: 540, ly: 1200, label: "54% INLET THRUST", sublabel: "RAMJET MODE AT MACH 3.2", accent: "crimson", revealFrame: 58 },
      ]
    : [
        { id: "spike", tx: 560, ty: 545, lx: 84, ly: 245, label: "66 CM TRANSLATING SPIKE", sublabel: "PINS OBLIQUE SHOCK ON LIP", revealFrame: 6 },
        { id: "throat", tx: 765, ty: 615, lx: 84, ly: 750, label: "40× RAM COMPRESSION", sublabel: "SLOWS AIR BELOW MACH 0.5", revealFrame: 34 },
        { id: "bypass", tx: 1035, ty: 382, lx: 1470, ly: 235, label: "6 EXTERNAL BLEED TUBES", sublabel: "20% STAGE-4 AIR TO BURNER", revealFrame: 62 },
        { id: "nozzle", tx: 1355, ty: 565, lx: 1470, ly: 750, label: "54% INLET · 17% CORE", sublabel: "TURBORAMJET AT MACH 3.2", accent: "crimson", revealFrame: 90 },
      ];

  return (
    <AbsoluteFill>
      <CadModel3D
        eyebrow="3D PROPULSION ARCHITECTURE"
        title="PRATT & WHITNEY J58 TURBORAMJET"
        drawingNumber="CAD 20-01 // MACH 3.2"
        cameraFrom={vertical ? [0.1, 2.3, 17.6] : [0.5, 1.9, 8.2]}
        cameraTo={vertical ? [0.7, 1.9, 16.8] : [1.6, 1.4, 7.6]}
        target={[0.05, -0.05, 0]}
        fov={vertical ? 38 : 34}
        vertical={vertical}
      >
        <J58ShockConeInletMesh />
      </CadModel3D>
      <CadCalloutOverlay callouts={callouts} vertical={vertical} />
    </AbsoluteFill>
  );
};

/**
 * 2. Sculpted 3D Corrugated Titanium Wing Panel & Slip-Joint Seal (Ch03 / Short1):
 * Extruded sinusoidal wave-corrugated skin panels that visibly slide together along the thermal
 * slip-joint seam as temperature rises from 20°C tarmac to 300°C Mach 3 cruise.
 */
const CorrugatedTitaniumWingMesh: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const rotY = -0.45 + t * 0.52;
  const gapClose = interpolate(t, [0.15, 0.78], [0.24, 0.015], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flexScaleY = 1 + interpolate(t, [0.15, 0.78], [0, 0.16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const { wavePanelGeo, sparGeo, sealStripGeo } = useMemo(() => {
    const sh = new THREE.Shape();
    const len = 2.45;
    const steps = 40;
    sh.moveTo(0, 0);
    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * len;
      const y = Math.sin((i / steps) * Math.PI * 10) * 0.16;
      sh.lineTo(x, y);
    }
    for (let i = steps; i >= 0; i--) {
      const x = (i / steps) * len;
      const y = Math.sin((i / steps) * Math.PI * 10) * 0.16 - 0.07;
      sh.lineTo(x, y);
    }
    sh.closePath();
    const wp = new THREE.ExtrudeGeometry(sh, { depth: 2.6, bevelEnabled: false });
    wp.translate(0, 0, -1.3);

    // Sculpted I-beam spar cross-section under wet-wing tank bay
    const sp = new THREE.Shape();
    sp.moveTo(-2.7, -0.78);
    sp.lineTo(2.7, -0.78);
    sp.lineTo(2.7, -0.66);
    sp.lineTo(0.14, -0.66);
    sp.lineTo(0.14, -0.22);
    sp.lineTo(2.7, -0.22);
    sp.lineTo(2.7, -0.1);
    sp.lineTo(-2.7, -0.1);
    sp.lineTo(-2.7, -0.22);
    sp.lineTo(-0.14, -0.22);
    sp.lineTo(-0.14, -0.66);
    sp.lineTo(-2.7, -0.66);
    sp.closePath();
    const spar = new THREE.ExtrudeGeometry(sp, { depth: 0.18, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 });
    spar.translate(0, 0, -0.09);

    // Fluorosilicone slip-joint channel bead
    const sealCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.08, -1.32),
      new THREE.Vector3(0, -0.08, 0),
      new THREE.Vector3(0, -0.08, 1.32),
    ]);
    const seal = new THREE.TubeGeometry(sealCurve, 24, 0.085, 14, false);

    return { wavePanelGeo: wp, sparGeo: spar, sealStripGeo: seal };
  }, []);

  return (
    <group rotation={[0.34, rotY, -0.05]} position={[0, -0.1, 0]}>
      {/* Left Corrugated Titanium Skin Sheet */}
      <mesh geometry={wavePanelGeo} position={[-2.45 - gapClose, 0.18, 0]} scale={[1, flexScaleY, 1]}>
        <meshStandardMaterial color="#2578D0" emissive="#1456A6" emissiveIntensity={0.42} roughness={0.42} metalness={0.42} />
        <CadBlueprintEdges color="#F8FAFD" />
      </mesh>

      {/* Right Corrugated Titanium Skin Sheet */}
      <mesh geometry={wavePanelGeo} position={[gapClose, 0.18, 0]} scale={[1, flexScaleY, 1]}>
        <meshStandardMaterial color="#2578D0" emissive="#1456A6" emissiveIntensity={0.42} roughness={0.42} metalness={0.42} />
        <CadBlueprintEdges color="#F8FAFD" />
      </mesh>

      {/* Fluorosilicone Thermal Slip-Joint Channel */}
      <mesh geometry={sealStripGeo}>
        <meshStandardMaterial color="#F5C84B" emissive="#C89B54" emissiveIntensity={0.48} roughness={0.35} />
        <CadBlueprintEdges color="#FFFFFF" />
      </mesh>

      {/* Internal Titanium Wing Spars framing Wet-Wing Fuel Tank */}
      <mesh geometry={sparGeo} position={[0, 0, -0.95]}>
        <meshStandardMaterial color="#0F3E7E" emissive="#0A2D60" emissiveIntensity={0.34} roughness={0.55} />
        <CadBlueprintEdges color="rgba(248,250,253,0.62)" />
      </mesh>
      <mesh geometry={sparGeo} position={[0, 0, 0.95]}>
        <meshStandardMaterial color="#0F3E7E" emissive="#0A2D60" emissiveIntensity={0.34} roughness={0.55} />
        <CadBlueprintEdges color="rgba(248,250,253,0.62)" />
      </mesh>

      {/* Translucent JP-7 Wet-Wing Fuel Reservoir Layer */}
      <mesh position={[0, -0.46, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.1, 2.25, 8, 4]} />
        <meshStandardMaterial color="#38BDF8" emissive="#1A67B8" emissiveIntensity={0.35} transparent opacity={0.32} side={2} />
        <CadBlueprintEdges color="#38BDF8" />
      </mesh>
    </group>
  );
};

export const CorrugatedTitaniumWingCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const callouts: CadCallout[] = vertical
    ? [
        { id: "ribs", tx: 335, ty: 855, lx: 76, ly: 560, label: "ACCORDION TITANIUM", sublabel: "FLEXES UP · ZERO BUCKLE", revealFrame: 6 },
        { id: "seam", tx: 545, ty: 910, lx: 560, ly: 540, label: "THERMAL SLIP SEAM", sublabel: "SEALS TIGHT AT 300°C", accent: "crimson", revealFrame: 30 },
        { id: "tank", tx: 640, ty: 1050, lx: 540, ly: 1210, label: "WET-WING JP-7 BAY", sublabel: "NO RUBBER BLADDERS", revealFrame: 56 },
      ]
    : [
        { id: "ribs", tx: 660, ty: 485, lx: 84, ly: 245, label: "CORRUGATED WING SKIN", sublabel: "EXPANDS VERTICALLY AT 300°C", revealFrame: 6 },
        { id: "tank", tx: 715, ty: 675, lx: 84, ly: 750, label: "INTEGRAL WET-WING BAY", sublabel: "HOLLOW TITANIUM FUEL TANK", revealFrame: 34 },
        { id: "seam", tx: 965, ty: 525, lx: 1470, ly: 235, label: "FLUOROSILICONE SLIP SEAM", sublabel: "OPEN COLD · LOCKED MACH 3", accent: "crimson", revealFrame: 62 },
        { id: "growth", tx: 1245, ty: 610, lx: 1470, ly: 750, label: "+10 CM AIRFRAME GROWTH", sublabel: "ZERO RIVET SHEAR UNDER HEAT", revealFrame: 90 },
      ];

  return (
    <AbsoluteFill>
      <CadModel3D
        eyebrow="3D THERMAL STRUCTURE"
        title="CORRUGATED TITANIUM WET-WING SEAM"
        drawingNumber="CAD 20-02 // TI-B120"
        cameraFrom={vertical ? [-0.6, 3.8, 10.6] : [-0.8, 3.0, 7.6]}
        cameraTo={vertical ? [0.8, 3.2, 9.8] : [1.0, 2.5, 7.0]}
        target={[0, -0.15, 0]}
        fov={vertical ? 38 : 34}
        vertical={vertical}
      >
        <CorrugatedTitaniumWingMesh />
      </CadModel3D>
      <CadCalloutOverlay callouts={callouts} vertical={vertical} />
    </AbsoluteFill>
  );
};
