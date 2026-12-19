import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { FlowStream, ForceVectorOverlay, ScaleComparator } from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

/**
 * Blueprint Earth Ep05 Signature Comparator:
 * 100-Nanosecond Pulsed Magnetic Fusion vs 23,000-Ton Steady-State Tokamak Scale Comparator.
 * Built with MechanismSimKit (`ScaleComparator`, `FlowStream`, `ForceVectorOverlay`).
 */
export const PulseVsTokamakComparator: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const pulsePop = interpolate(p, [0.35, 0.72], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: EDITORIAL.obsidian,
        backgroundImage: [
          "radial-gradient(ellipse at 32% 45%, rgba(14, 42, 77, 0.55) 0%, rgba(9, 13, 20, 0.96) 72%)",
          "linear-gradient(rgba(244, 241, 234, 0.035) 1px, transparent 1px)",
          "linear-gradient(90deg, rgba(244, 241, 234, 0.035) 1px, transparent 1px)",
        ].join(", "),
        backgroundSize: "100% 100%, 72px 72px, 72px 72px",
        overflow: "hidden",
      }}
    >
      {/* Animated Architectural Side-by-Side Scale Blueprint (Left half on 16:9, Lower half on 9:16) */}
      <svg
        width="100%"
        height="100%"
        viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
        style={{ position: "absolute", inset: 0 }}
      >
        {/* LEFT ARCHITECTURAL SILHOUETTE: 23,000-TON STEADY TOKAMAK CRYOSTAT */}
        <g transform={vertical ? "translate(46, 845) scale(0.75)" : "translate(110, 175)"}>
          <text x="275" y="-18" fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize="15" fontWeight="700" letterSpacing="2.5" textAnchor="middle">
            STEADY-STATE TOKAMAK (ITER CLASS)
          </text>
          {/* Outer 30m Cryostat Shell */}
          <rect x="45" y="12" width="460" height="510" rx="18" fill="rgba(14, 42, 77, 0.25)" stroke={EDITORIAL.mutedStone} strokeWidth="2.5" strokeDasharray="10 6" />
          {/* Toroidal D-Shaped Superconducting Coils */}
          <path
            d="M 110 85 C 110 35, 250 35, 250 110 L 250 430 C 250 495, 110 495, 110 445 Z"
            fill="rgba(168, 164, 155, 0.12)"
            stroke={EDITORIAL.boneWhite}
            strokeWidth="2.2"
          />
          <path
            d="M 440 85 C 440 35, 300 35, 300 110 L 300 430 C 300 495, 440 495, 440 445 Z"
            fill="rgba(168, 164, 155, 0.12)"
            stroke={EDITORIAL.boneWhite}
            strokeWidth="2.2"
          />
          {/* Low-Density Plasma Torus Cross-Sections with Slow Drift Instability */}
          <ellipse cx="182" cy={268 + Math.sin(frame * 0.11) * 7} rx="44" ry="82" fill="rgba(200, 155, 84, 0.22)" stroke={EDITORIAL.oxidizedBrass} strokeWidth="2" />
          <ellipse cx="368" cy={268 - Math.sin(frame * 0.11) * 7} rx="44" ry="82" fill="rgba(200, 155, 84, 0.22)" stroke={EDITORIAL.oxidizedBrass} strokeWidth="2" />
          <FlowStream d="M 140 268 Q 275 210 410 268" color={EDITORIAL.mutedStone} width={3.5} speedPxPerFrame={2.2} dashArray="12 14" />
          <text x="275" y="568" fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize="31" fontWeight="700" textAnchor="middle">
            23,000 TONS · 10 STORIES · $20B+
          </text>
        </g>

        {/* CENTER VS ARROW + RIGHT COMPACT 5MM PULSED LINER CALLOUT (strictly <= x=900 on 9:16) */}
        <g transform={vertical ? "translate(495, 845) scale(0.75)" : "translate(745, 175)"}>
          <text x="220" y="-18" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize="15" fontWeight="700" letterSpacing="2.5" textAnchor="middle">
            PULSED MAGNETIC PINCH TARGET
          </text>
          {/* Magnified Callout Box for 5mm Fuel Liner */}
          <rect x="35" y="95" width="370" height="340" rx="8" fill="rgba(9, 13, 20, 0.85)" stroke={EDITORIAL.oxidizedBrass} strokeWidth="2.5" />
          {/* Human Fingernail / Pencil-Eraser Scale Ring */}
          <circle cx="220" cy="265" r={interpolate(pulsePop, [0, 1], [118, 86], CLAMP)} fill="none" stroke="rgba(244,241,234,0.18)" strokeDasharray="6 6" strokeWidth="2" />
          {/* Collapsing 5mm Cylinder */}
          <rect
            x={220 - interpolate(pulsePop, [0, 1], [44, 14], CLAMP)}
            y="182"
            width={interpolate(pulsePop, [0, 1], [88, 28], CLAMP)}
            height="166"
            fill="rgba(242, 237, 228, 0.34)"
            stroke={EDITORIAL.boneWhite}
            strokeWidth="3"
          />
          <ForceVectorOverlay x1={70} y1={265} x2={175} y2={265} label="60 MA" color={EDITORIAL.signalCrimson} enterFrame={18} />
          <ForceVectorOverlay x1={370} y1={265} x2={265} y2={265} label="100 NS" color={EDITORIAL.signalCrimson} enterFrame={18} />
          <text x="220" y="472" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.condensed} fontSize="34" fontWeight="700" textAnchor="middle">
            5 MM LINER · 100 NANOSECONDS
          </text>
        </g>
      </svg>

      {/* Right-Hand ScaleComparator Panel (16:9) / Safe-Rail Centered Panel [68..905] (9:16) */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 78,
          left: vertical ? 68 : undefined,
          top: vertical ? 360 : 175,
          display: "flex",
          flexDirection: "column",
          alignItems: vertical ? "center" : "flex-start",
          gap: 20,
        }}
      >
        <div style={vertical ? { transform: "scale(1.12)", transformOrigin: "50% 0%" } : undefined}>
          <ScaleComparator
            title="100-NS PULSE VS STEADY TOKAMAK"
            enterFrame={14}
            items={[
              { label: "PEAK INSTANT POWER (290 TW VS GRID)", metric: "10× EARTH", ratio: 0.98, highlight: true },
              { label: "TRAPPED MAGNETIC FLUX (MAGLIF)", metric: "10,000+ T", ratio: 0.95, highlight: true },
              { label: "STEADY TOKAMAK COIL FIELD", metric: "12 TESLA", ratio: 0.14, highlight: false },
              { label: "CONFINEMENT WINDOW (PULSE VS STEADY)", metric: "0.0000001 S", ratio: 0.88, highlight: true },
              { label: "CORE FUEL TARGET SCALE", metric: "5 MM TUBE", ratio: 0.22, highlight: true },
            ]}
          />
        </div>

        {!vertical && (
          <div
            style={{
              width: 540,
              backgroundColor: "rgba(14, 42, 77, 0.82)",
              borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`,
              padding: "16px 22px",
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.5, color: EDITORIAL.oxidizedBrass }}>
              THE PARADIGM FLIP
            </div>
            <div style={{ fontFamily: FONTS.body, fontSize: 18, color: EDITORIAL.boneWhite, lineHeight: 1.4, marginTop: 6 }}>
              Instead of fighting plasma turbulence for minutes inside a $20B cathedral, pulsed fusion crushes plasma faster than instability can grow.
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
