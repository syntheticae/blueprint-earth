import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { EDITORIAL } from "../../design/tokens";
import {
  BlueprintMechanismBeat,
  CadBlueprintEdges,
  CadModel3D,
  CalloutTag,
  DimensionLine,
  DraftingDeskCompareBeat,
  DrawOnPath,
  ForceVector,
  MechanismPanel,
  RealWorldProofBeat,
  ShortsParadoxHookV10,
  SpecimenSpine,
  V10_COLORS,
} from "./index";

const DemoSpillwayMesh: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = -0.35 + (frame / 60) * 0.16;
  return (
    <group rotation={[0, rot, 0]} position={[0, -0.5, 0]}>
      {/* Main concrete spillway chute body */}
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[4.4, 0.9, 2.2]} />
        <meshStandardMaterial color="#163A66" roughness={0.85} metalness={0.05} />
        <CadBlueprintEdges />
      </mesh>
      {/* Left & right training walls */}
      {[-1.02, 1.02].map((z) => (
        <mesh key={z} position={[0, 0.98, z]}>
          <boxGeometry args={[4.4, 0.62, 0.18]} />
          <meshStandardMaterial color="#0E2A4D" roughness={0.85} />
          <CadBlueprintEdges />
        </mesh>
      ))}
      {/* Single crimson cavitation erosion zone (<= 15% area) */}
      <mesh position={[0.65, 0.72, 0]}>
        <boxGeometry args={[0.92, 0.16, 0.78]} />
        <meshStandardMaterial color={V10_COLORS.crimson} roughness={0.6} />
        <CadBlueprintEdges accent />
      </mesh>
    </group>
  );
};

const DamCrossSectionSvg: React.FC<{ highlightPit?: boolean }> = ({ highlightPit = false }) => (
  <svg viewBox="0 0 1200 560" style={{ width: "100%", height: "100%" }}>
    {/* Reservoir water line */}
    <DrawOnPath d="M 180 150 L 380 150" startFrame={2} durFrames={20} color={V10_COLORS.lineMuted} dasharray="12 10" />
    {/* Dam profile */}
    <DrawOnPath
      d="M 380 90 L 450 90 L 480 260 L 660 440 L 1060 440 L 1060 490 L 320 490 L 380 90 Z"
      startFrame={0}
      durFrames={28}
      weight="hero"
      fill="rgba(22,58,102,0.58)"
    />
    {/* Dimension pulled safely clear left of the dam slope */}
    <DimensionLine x1={230} y1={90} x2={230} y2={490} label="216 M HEAD" startFrame={10} durFrames={18} offset={-82} />
    {/* Micro-bump & cavitation force vector stopping cleanly above concrete surface */}
    <ForceVector x1={575} y1={225} x2={682} y2={394} label="500 M/S JET" accent startFrame={12} durFrames={18} />
    {highlightPit && (
      <path
        d="M 650 440 Q 710 492 770 440"
        fill={V10_COLORS.crimsonGlow}
        stroke={V10_COLORS.crimson}
        strokeWidth={4}
      />
    )}
  </svg>
);

export const BpeV10Showcase16x9: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: V10_COLORS.paperEdge }}>
      {/* Beat 1 (f0-59): World 1 Living Blueprint Mechanism */}
      <Sequence from={0} durationInFrames={60}>
        <BlueprintMechanismBeat
          drawingNumber="DWG V10-01 // REV A"
          eyebrow="WORLD 1 · LIVING BLUEPRINT"
          headline="MICRO-BUMP TO CAVERN"
          overlays={
            <CalloutTag anchorX={1060} anchorY={765} boxX={1320} boxY={580} text="6.5 MM CALCITE LIP" accent startFrame={12} durFrames={14} />
          }
          mechanismPanel={
            <MechanismPanel
              eyebrow="PEAK IMPACT"
              title="CAVITATION IMPLOSION"
              position="top-right"
              accent
              startFrame={4}
              metrics={[
                { label: "BUMP HEIGHT", value: "6.5 MM" },
                { label: "JET SPEED", value: "500 M/S", accent: true },
                { label: "PRESSURE", value: "10,000 BAR", accent: true },
              ]}
            />
          }
        >
          <DamCrossSectionSvg highlightPit />
        </BlueprintMechanismBeat>
      </Sequence>

      {/* Beat 2 (f60-119): World 2 Bright Drafting Desk — side-by-side cards (no nested full-screen stage) */}
      <Sequence from={60} durationInFrames={60}>
        <DraftingDeskCompareBeat eyebrow="WORLD 2 · BRIGHT DRAFTING DESK" headline="NAIVE THICKNESS VS REAL PHYSICS" accent={EDITORIAL.signalCrimson}>
          <div style={{ width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "stretch" }}>
            <div style={{ backgroundColor: "#FFFFFF", border: `2px solid ${V10_COLORS.deskInk}`, padding: "44px 42px", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: 540 }}>
              <div>
                <div style={{ fontFamily: "monospace", fontSize: 16, fontWeight: 700, letterSpacing: "0.12em", color: V10_COLORS.paper }}>NAIVE FIX</div>
                <div style={{ marginTop: 12, fontSize: 54, fontWeight: 800, color: V10_COLORS.deskInk, lineHeight: 1.02, textTransform: "uppercase" }}>
                  2× THICKER WALL
                </div>
                <div style={{ marginTop: 22, fontSize: 28, color: V10_COLORS.deskMuted, lineHeight: 1.38 }}>
                  Adding concrete resists static river weight, but cavitation strikes at the boundary surface.
                </div>
              </div>
              <div style={{ marginTop: 32, paddingTop: 22, borderTop: "2px solid rgba(17,19,24,0.16)", display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "monospace", fontSize: 16, color: V10_COLORS.deskMuted }}>RESULT</span>
                <span style={{ fontFamily: "monospace", fontSize: 28, fontWeight: 700, color: V10_COLORS.deskInk }}>STILL FAILS</span>
              </div>
            </div>

            <div style={{ backgroundColor: V10_COLORS.paper, border: `3px solid ${V10_COLORS.crimson}`, padding: "44px 42px", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: 540 }}>
              <div>
                <div style={{ fontFamily: "monospace", fontSize: 16, fontWeight: 700, letterSpacing: "0.12em", color: V10_COLORS.crimsonText }}>REAL PHYSICS</div>
                <div style={{ marginTop: 12, fontSize: 54, fontWeight: 800, color: V10_COLORS.line, lineHeight: 1.02, textTransform: "uppercase" }}>
                  6.5 MM LIP → 10 M CAVERN
                </div>
                <div style={{ marginTop: 22, fontSize: 28, color: "rgba(244,241,234,0.78)", lineHeight: 1.38 }}>
                  Vapor bubbles collapse into 500 m/s micro-jets. Air slots break the vacuum before stone ever takes the hit.
                </div>
              </div>
              <div style={{ marginTop: 32, paddingTop: 22, borderTop: "2px solid rgba(244,241,234,0.22)", display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "monospace", fontSize: 16, color: V10_COLORS.brass }}>SCALE JUMP</span>
                <span style={{ fontFamily: "monospace", fontSize: 32, fontWeight: 700, color: V10_COLORS.crimsonText }}>1,500× LARGER</span>
              </div>
            </div>
          </div>
        </DraftingDeskCompareBeat>
      </Sequence>

      {/* Beat 3 (f120-179): World 3 Real-World Daylight Proof */}
      <Sequence from={120} durationInFrames={60}>
        <RealWorldProofBeat
          imageSrc="media/ep16/plate_substation_500kv_daylight.jpg"
          fieldStamp="WORLD 3 · REAL-WORLD PROOF • 500 KV YARD"
          seed="v10-showcase-w3"
          loupe={{
            targetX: 0.64,
            targetY: 0.56,
            loupeX: 0.25,
            loupeY: 0.44,
            loupeRadius: 155,
            zoom: 2.4,
            label: "BREAKER DETAIL",
            accent: V10_COLORS.brass,
          }}
        />
      </Sequence>

      {/* Beat 4 (f180-239): SpecimenSpine Recurring Signature Motif */}
      <Sequence from={180} durationInFrames={60}>
        <SpecimenSpine
          specimenCode="GLEN-1983"
          specimenName="SPILLWAY ELBOW ANATOMY"
          activeStageIndex={2}
          stressLevel={0.78}
          stages={[
            { id: "s1", label: "INTAKE", metric: "3,000 M3/S" },
            { id: "s2", label: "ACCELERATION", metric: "160 KM/H" },
            { id: "s3", label: "VAPOR CAVITY", metric: "0.023 BAR" },
            { id: "s4", label: "EROSION PIT", metric: "10 M DEEP" },
          ]}
          renderSpecimenSvg={() => <DamCrossSectionSvg highlightPit />}
        />
      </Sequence>

      {/* Beat 5 (f240-299): Generic CadModel3D Shell + local DemoSpillwayMesh */}
      <Sequence from={240} durationInFrames={60}>
        <CadModel3D
          eyebrow="SINGLE-PASS 3D CAD"
          title="SPILLWAY CHUTE CUTAWAY"
          drawingNumber="CAD-03 // SWANGLE"
          cameraFrom={[6.8, 3.8, 8.6]}
          cameraTo={[5.2, 2.9, 6.9]}
          target={[0.2, 0.1, 0]}
        >
          <DemoSpillwayMesh />
        </CadModel3D>
      </Sequence>
    </AbsoluteFill>
  );
};

export const BpeV10Showcase9x16: React.FC = () => {
  return (
    <ShortsParadoxHookV10
      imageSrc="media/ep15/plate_glen_canyon_crater.jpg"
      eyebrow="6.5 MM VS 216 M DAM"
      headline="3 COINS BROKE IT"
      forceLabel="CAVITATION JET"
      targetX={540}
      targetY={1045}
      variant="xray-wipe"
      blueprintOverlaySvg={
        <svg viewBox="0 0 900 1300" style={{ width: "86%", height: "72%" }}>
          <DrawOnPath d="M 120 420 L 280 420 L 420 720 L 780 720" startFrame={0} durFrames={30} weight="hero" />
          <DrawOnPath d="M 420 720 Q 540 830 660 720" startFrame={22} durFrames={18} weight="hero" color={V10_COLORS.crimson} />
          <DimensionLine x1={120} y1={370} x2={780} y2={370} label="SPILLWAY TUNNEL" startFrame={8} durFrames={20} offset={-28} />
        </svg>
      }
    />
  );
};
