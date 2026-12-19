import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import { FlowStream, ForceVectorOverlay, StepMechanismStage } from "../../components/v6";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type HullSimMode = "hogging-sagging" | "bow-armor";

const HullSimBackdrop: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: EDITORIAL.obsidian,
      backgroundImage: [
        "radial-gradient(ellipse at 50% 48%, rgba(14, 42, 77, 0.56) 0%, rgba(9, 13, 20, 0.96) 76%)",
        "linear-gradient(rgba(244, 241, 234, 0.035) 1px, transparent 1px)",
        "linear-gradient(90deg, rgba(244, 241, 234, 0.035) 1px, transparent 1px)",
      ].join(", "),
      backgroundSize: "100% 100%, 64px 64px, 64px 64px",
      overflow: "hidden",
    }}
  >
    {children}
  </AbsoluteFill>
);

/**
 * Blueprint Earth EP06 Signature Physics Simulator #2:
 *   Mode A ("hogging-sagging"): 300m / 100,000-Ton Ship Hull Hogging & Sagging Structural Bending-Stress Simulator
 *     with live Bending Moment diagram, 100 t/m² slamming load vector, and midship keel yield fracture.
 *   Mode B ("bow-armor"): Reinforced Flare Bow Scantlings, Bulbous Bow Wave-Piercing Geometry, EH47 Steel & Watertight Crash Bulkhead.
 */
export const HullBendingStressSim: React.FC<{
  mode: HullSimMode;
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  if (mode === "bow-armor") {
    return <BowArmorSim vertical={vertical} />;
  }
  return <HoggingSaggingSim vertical={vertical} />;
};

/** Mode A: Animated 300m Hull Hogging -> Sagging -> Keel Snap Bending-Moment Simulator */
const HoggingSaggingSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  // Phase 1 (0..0.38): HOGGING (center perched on crest, bow & stern unsupported)
  // Phase 2 (0.38..0.82): SAGGING (bow & stern on two 30m crests, midship unsupported over deep trough)
  // Phase 3 (0.80..1.00): STRUCTURAL KEEL YIELD FRACTURE
  const stateBlend = interpolate(p, [0.30, 0.62], [-1, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) }); // -1 = hogging, +1 = sagging
  const fracture = interpolate(p, [0.76, 0.90], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });

  const xMin = vertical ? 64 : 110;
  const xMax = vertical ? 895 : 1240;
  const shipMidX = (xMin + xMax) / 2;
  const shipHalfL = vertical ? 320 : 410;
  const waterBaseY = vertical ? 1055 : 535;
  const hullBaseY = vertical ? 965 : 445;

  // Dynamic wave profile beneath the 300m hull:
  // When stateBlend = -1 (Hogging): single peak under midship; when +1 (Sagging): two 30m peaks at bow & stern with deep empty hole midship!
  const waveSamples = 120;
  const wavePts: [number, number][] = [];
  for (let i = 0; i <= waveSamples; i++) {
    const u = i / waveSamples;
    const x = xMin + u * (xMax - xMin);
    const dx = (x - shipMidX) / shipHalfL; // -1 at stern, 0 at midship, +1 at bow
    const hogProfile = Math.cos(dx * Math.PI) * (vertical ? 105 : 115);
    const sagProfile = -Math.cos(dx * Math.PI) * (vertical ? 128 : 138);
    const yOff = interpolate(stateBlend, [-1, 1], [hogProfile, sagProfile], CLAMP);
    const ripple = Math.sin(u * 26 - frame * 0.14) * 5;
    wavePts.push([x, waterBaseY - yOff + ripple]);
  }
  const waveLine = wavePts.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const waveFill = `${waveLine} L ${xMax} ${vertical ? 1270 : 710} L ${xMin} ${vertical ? 1270 : 710} Z`;

  // Elastic + plastic hull deflection curve (center bends UP during hogging, DOWN during sagging + cracks!)
  const bendPx = stateBlend * (vertical ? 26 : 30) + fracture * (vertical ? 34 : 38);
  const hullDepth = vertical ? 72 : 82;

  const sternX = shipMidX - shipHalfL;
  const bowX = shipMidX + shipHalfL;
  const midDeckY = hullBaseY + bendPx;
  const endDeckY = hullBaseY - bendPx * 0.48;
  const crackGap = fracture * 18;

  // Live engineering telemetry values
  const bendingGNm = interpolate(Math.abs(stateBlend), [0, 1], [3.4, 14.8], CLAMP) + fracture * 3.6;
  const stressPct = Math.min(148, Math.round(interpolate(p, [0.05, 0.78], [42, 138], CLAMP)));
  const isSagging = stateBlend > 0.1;

  // Bending moment diagram panel coordinates (underneath wave tank on 16:9)
  const bmY0 = vertical ? 1370 : 760;

  return (
    <HullSimBackdrop>
      <svg
        width="100%"
        height="100%"
        viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Ocean Water Mass beneath Hull */}
        <path d={waveFill} fill="rgba(14, 42, 77, 0.62)" />
        <path d={waveLine} fill="none" stroke={EDITORIAL.steelBlue} strokeWidth={3.5} />

        {/* Empty Trough Hazard Highlight when Midship hangs unsupported in Sagging */}
        {isSagging && (
          <g opacity={interpolate(stateBlend, [0.1, 0.7], [0, 1], CLAMP)}>
            <ellipse
              cx={shipMidX}
              cy={hullBaseY + hullDepth + 70}
              rx={vertical ? 195 : 175}
              ry={44}
              fill="rgba(200, 30, 30, 0.16)"
              stroke={EDITORIAL.signalCrimson}
              strokeWidth={1.8}
              strokeDasharray="6 6"
            />
            <text
              x={shipMidX}
              y={hullBaseY + hullDepth + 75}
              fill={EDITORIAL.crimsonText}
              fontFamily={FONTS.mono}
              fontSize={13}
              fontWeight={700}
              textAnchor="middle"
            >
              UNSUPPORTED MIDSHIP KEEL OVER TROUGH
            </text>
          </g>
        )}

        {/* 300m 100,000-Ton Steel Hull Girder (Left & Right halves separate at midship fracture!) */}
        <g>
          {/* Left Half (Stern -> Midship) */}
          <path
            d={`M ${sternX} ${endDeckY} Q ${(sternX + shipMidX) / 2} ${(endDeckY + midDeckY) / 2} ${shipMidX - crackGap} ${midDeckY} L ${shipMidX - crackGap * 0.4} ${midDeckY + hullDepth} Q ${(sternX + shipMidX) / 2} ${(endDeckY + midDeckY) / 2 + hullDepth} ${sternX + 26} ${endDeckY + hullDepth} Z`}
            fill="#141F2E"
            stroke={fracture > 0.2 ? EDITORIAL.signalCrimson : EDITORIAL.boneWhite}
            strokeWidth={3}
          />
          {/* Aft Superstructure Bridge Tower */}
          <rect
            x={sternX + 44}
            y={endDeckY - 68}
            width={62}
            height={68}
            fill="#1E293B"
            stroke={EDITORIAL.boneWhite}
            strokeWidth={2}
          />
          {/* Container Stacks Left */}
          {[0, 1, 2].map((c) => (
            <rect
              key={`cl-${c}`}
              x={sternX + 132 + c * (vertical ? 56 : 74)}
              y={endDeckY - 30 + c * (bendPx * 0.16)}
              width={vertical ? 48 : 64}
              height={28}
              fill={c % 2 === 0 ? EDITORIAL.blueprintNavy : "#2A3647"}
              stroke="rgba(244,241,234,0.4)"
              strokeWidth={1.2}
            />
          ))}

          {/* Right Half (Midship -> Flared Bow) */}
          <path
            d={`M ${shipMidX + crackGap} ${midDeckY} Q ${(shipMidX + bowX) / 2} ${(midDeckY + endDeckY) / 2} ${bowX + 24} ${endDeckY - 12} L ${bowX - 18} ${endDeckY + hullDepth} Q ${(shipMidX + bowX) / 2} ${(midDeckY + endDeckY) / 2 + hullDepth} ${shipMidX + crackGap * 0.4} ${midDeckY + hullDepth} Z`}
            fill="#141F2E"
            stroke={fracture > 0.2 ? EDITORIAL.signalCrimson : EDITORIAL.boneWhite}
            strokeWidth={3}
          />
          {/* Container Stacks Right */}
          {[0, 1, 2].map((c) => (
            <rect
              key={`cr-${c}`}
              x={shipMidX + 26 + c * (vertical ? 56 : 74)}
              y={midDeckY - 28 - c * (bendPx * 0.16)}
              width={vertical ? 48 : 64}
              height={28}
              fill={c % 2 === 1 ? EDITORIAL.blueprintNavy : "#2A3647"}
              stroke="rgba(244,241,234,0.4)"
              strokeWidth={1.2}
            />
          ))}

          {/* Midship Stress Concentration Heat Zone + Jagged Yield Crack */}
          <ellipse
            cx={shipMidX}
            cy={midDeckY + hullDepth / 2}
            rx={48}
            ry={hullDepth * 0.65}
            fill={EDITORIAL.signalCrimson}
            fillOpacity={0.14 + Math.abs(stateBlend) * 0.24 + fracture * 0.28}
          />
          {fracture > 0.08 && (
            <path
              d={`M ${shipMidX - 4} ${midDeckY - 6} L ${shipMidX + 9} ${midDeckY + hullDepth * 0.34} L ${shipMidX - 8} ${midDeckY + hullDepth * 0.68} L ${shipMidX + 5} ${midDeckY + hullDepth + 8}`}
              fill="none"
              stroke={EDITORIAL.boneWhite}
              strokeWidth={4}
              strokeLinecap="round"
            />
          )}
        </g>

        {/* Buoyancy Upward Thrust Vectors & Gravity Midship Crush Vector */}
        {isSagging ? (
          <>
            <ForceVectorOverlay
              x1={sternX + 40}
              y1={endDeckY + hullDepth + 95}
              x2={sternX + 40}
              y2={endDeckY + hullDepth + 12}
              label="CREST LIFT"
              color={EDITORIAL.oxidizedBrass}
              enterFrame={Math.round(durationInFrames * 0.42)}
            />
            <ForceVectorOverlay
              x1={bowX - (vertical ? 58 : 24)}
              y1={endDeckY + hullDepth + 95}
              x2={bowX - (vertical ? 58 : 24)}
              y2={endDeckY + hullDepth + 12}
              label={vertical ? "" : "100 T/M² SLAM"}
              color={EDITORIAL.signalCrimson}
              enterFrame={Math.round(durationInFrames * 0.44)}
              labelDx={16}
              labelDy={18}
              textAnchor="start"
            />
            {vertical && (
              <text
                x={bowX - 58}
                y={endDeckY + hullDepth + 124}
                fill={EDITORIAL.boneWhite}
                fontFamily={FONTS.mono}
                fontSize={16}
                fontWeight={700}
                letterSpacing={1.4}
                textAnchor="middle"
              >
                100 T/M² SLAM
              </text>
            )}
            <ForceVectorOverlay
              x1={shipMidX}
              y1={midDeckY - 122}
              x2={shipMidX}
              y2={midDeckY - 14}
              label="100,000T GRAVITY"
              color={EDITORIAL.signalCrimson}
              enterFrame={Math.round(durationInFrames * 0.46)}
            />
          </>
        ) : (
          <>
            <ForceVectorOverlay
              x1={shipMidX}
              y1={midDeckY + hullDepth + 95}
              x2={shipMidX}
              y2={midDeckY + hullDepth + 14}
              label="MIDSHIP CREST LIFT"
              color={EDITORIAL.oxidizedBrass}
              enterFrame={10}
            />
            <ForceVectorOverlay
              x1={bowX - 20}
              y1={endDeckY - 102}
              x2={bowX - 20}
              y2={endDeckY - 14}
              label="BOW DROP"
              color={EDITORIAL.boneWhite}
              enterFrame={14}
              labelDx={-14}
              textAnchor="end"
            />
          </>
        )}

        {/* Live Bending Moment Curve Diagram Directly Beneath Tank (16:9) */}
        {!vertical && (
          <g>
            <rect x={xMin} y={bmY0 - 60} width={xMax - xMin} height={112} fill="rgba(9, 13, 20, 0.85)" stroke="rgba(244,241,234,0.18)" />
            <line x1={xMin} y1={bmY0} x2={xMax} y2={bmY0} stroke="rgba(244,241,234,0.25)" strokeDasharray="6 6" />
            <path
              d={`M ${sternX} ${bmY0} Q ${shipMidX} ${bmY0 + stateBlend * 52} ${bowX} ${bmY0}`}
              fill="rgba(200, 30, 30, 0.22)"
              stroke={fracture > 0.2 ? EDITORIAL.signalCrimson : EDITORIAL.oxidizedBrass}
              strokeWidth={3.5}
            />
            <text x={xMin + 16} y={bmY0 - 38} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
              HULL-GIRDER BENDING MOMENT CURVE // {isSagging ? "SAGGING (KEEL TENSION)" : "HOGGING (DECK TENSION)"}
            </text>
            <text x={xMax - 16} y={bmY0 - 38} fill={fracture > 0.2 ? EDITORIAL.crimsonText : EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12} fontWeight={700} textAnchor="end">
              {fracture > 0.2 ? "CRITICAL: KEEL YIELD EXCEEDED" : "300M STEEL BOX-GIRDER LOAD"}
            </text>
          </g>
        )}

        {/* Dimension Callout */}
        <text x={xMin} y={vertical ? 630 : 172} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={14} fontWeight={700} letterSpacing={2.2}>
          STRUCTURAL FAILURE MECHANISM // 300-METER HULL GIRDER
        </text>
      </svg>

      {/* Live Structural Stress Telemetry HUD */}
      <div
        style={{
          position: "absolute",
          right: vertical ? 175 : 80,
          left: vertical ? 68 : undefined,
          top: vertical ? 372 : 165,
          width: vertical ? undefined : 540,
          backgroundColor: "rgba(9, 13, 20, 0.90)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderLeft: `4px solid ${EDITORIAL.signalCrimson}`,
          padding: vertical ? "16px 20px" : "24px 28px",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.8, color: EDITORIAL.crimsonText, marginBottom: 10 }}>
          {fracture > 0.2 ? "STRUCTURAL FRACTURE // KEEL SNAP" : isSagging ? "PHASE 2 // VIOLENT SAGGING" : "PHASE 1 // CREST HOGGING"}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: vertical ? "10px 18px" : "18px 24px" }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>BENDING MOMENT</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 46 : 60, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {bendingGNm.toFixed(1)} <span style={{ fontSize: 20, color: EDITORIAL.oxidizedBrass }}>GN·M</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>STEEL YIELD RATIO</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 46 : 60, fontWeight: 700, color: stressPct > 100 ? EDITORIAL.crimsonText : EDITORIAL.boneWhite, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
              {stressPct}<span style={{ fontSize: 24 }}>%</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>SLAMMING LOAD</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 44 : 56, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              100 <span style={{ fontSize: 20, color: EDITORIAL.crimsonText }}>T/M²</span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: EDITORIAL.mutedStone }}>VESSEL MASS</div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: vertical ? 44 : 56, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.95 }}>
              100K <span style={{ fontSize: 20, color: EDITORIAL.mutedStone }}>TONS</span>
            </div>
          </div>
        </div>
      </div>

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.signalCrimson}
          steps={[
            { code: "STRESS 01", title: "HOGGING PEAK", detail: "Midship balances on 30m crest; bow & stern hang in air" },
            { code: "STRESS 02", title: "TROUGH PLUNGE", detail: "Bow dives into flanking hole before hull can recover" },
            { code: "STRESS 03", title: "SAGGING BRIDGE", detail: "Two crests lift bow & stern while keel spans empty void" },
            { code: "STRESS 04", title: "KEEL FRACTURE", detail: "Bending moment crosses steel yield; hull snaps in two" },
          ]}
        />
      )}
    </HullSimBackdrop>
  );
};

/** Mode B: Reinforced Flare Bow Overhang, Bulbous Bow Wave-Piercing & Watertight Crash Bulkhead Simulator */
const BowArmorSim: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  const highlightStage = Math.min(3, Math.floor(p * 4));
  const cx = vertical ? 500 : 590;
  const cy = vertical ? 960 : 480;

  return (
    <HullSimBackdrop>
      <svg
        width="100%"
        height="100%"
        viewBox={vertical ? "0 0 1080 1920" : "0 0 1920 1080"}
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Waterline Datum */}
        <line
          x1={vertical ? 70 : 120}
          y1={cy + 95}
          x2={vertical ? 900 : 1260}
          y2={cy + 95}
          stroke={EDITORIAL.steelBlue}
          strokeWidth={2}
          strokeDasharray="10 8"
        />

        {/* Sculpted Extreme-Weather Bow Cross-Section (Flared Overhang + Bulbous Bow + Crash Bulkheads!) */}
        <path
          d={`M ${cx - 420} ${cy - 170} L ${cx + 250} ${cy - 170} C ${cx + 150} ${cy - 85}, ${cx + 125} ${cy + 10}, ${cx + 185} ${cy + 95} C ${cx + 240} ${cy + 145}, ${cx + 210} ${cy + 205}, ${cx + 105} ${cy + 205} L ${cx - 420} ${cy + 205} Z`}
          fill="rgba(14, 42, 77, 0.72)"
          stroke={EDITORIAL.boneWhite}
          strokeWidth={4}
        />

        {/* 1) 80mm EH47 Crack-Arresting Upper Deck Sheer Strake Band */}
        <rect
          x={cx - 420}
          y={cy - 170}
          width={640}
          height={24}
          fill={highlightStage === 1 ? EDITORIAL.oxidizedBrass : "rgba(200, 155, 84, 0.45)"}
          stroke={EDITORIAL.boneWhite}
          strokeWidth={1.8}
        />
        <text x={cx - 200} y={cy - 186} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
          80MM EH47 STEEL SHEER STRAKE
        </text>

        {/* 2) Double-Hull Watertight Collision / Crash Bulkheads */}
        {[cx - 40, cx - 220].map((bx, i) => (
          <g key={i}>
            <rect
              x={bx}
              y={cy - 146}
              width={22}
              height={351}
              fill={highlightStage === 2 ? EDITORIAL.signalCrimson : "rgba(244, 241, 234, 0.25)"}
              stroke={EDITORIAL.boneWhite}
              strokeWidth={2}
            />
          </g>
        ))}
        <text x={cx - 119} y={cy + 30} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="middle">
          CRASH BULKHEAD
        </text>
        <text x={cx - 119} y={cy + 50} fill={EDITORIAL.mutedStone} fontFamily={FONTS.mono} fontSize={11} fontWeight={700} textAnchor="middle">
          WATERTIGHT VOID
        </text>

        {/* 3) 45mm Laminated Storm Bridge Glazing Shield */}
        <rect
          x={cx - 365}
          y={cy - 285}
          width={145}
          height={115}
          fill="#162130"
          stroke={EDITORIAL.boneWhite}
          strokeWidth={3}
        />
        <line
          x1={cx - 220}
          y1={cy - 265}
          x2={cx - 220}
          y2={cy - 195}
          stroke={highlightStage === 3 ? EDITORIAL.oxidizedBrass : EDITORIAL.boneWhite}
          strokeWidth={8}
        />
        <text x={cx - 292} y={cy - 302} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={13} fontWeight={700} textAnchor="middle">
          45MM ARMORED BRIDGE GLASS
        </text>

        {/* Animated Green-Water Impact Deflected Outward by Flared Bow Geometry */}
        <FlowStream
          d={`M ${cx + 470} ${cy + 30} Q ${cx + 250} ${cy + 15} ${cx + 165} ${cy - 40} Q ${cx + 225} ${cy - 125} ${cx + 385} ${cy - 210}`}
          color={EDITORIAL.boneWhite}
          width={6}
          speedPxPerFrame={5.8}
          dashArray="20 12"
        />
        <FlowStream
          d={`M ${cx + 470} ${cy + 145} Q ${cx + 280} ${cy + 155} ${cx + 215} ${cy + 135} Q ${cx + 235} ${cy + 225} ${cx + 350} ${cy + 255}`}
          color={EDITORIAL.oxidizedBrass}
          width={5}
          speedPxPerFrame={5.0}
          dashArray="16 12"
        />

        <ForceVectorOverlay
          x1={cx + 200}
          y1={cy - 65}
          x2={cx + 340}
          y2={cy - 165}
          label=""
          color={EDITORIAL.oxidizedBrass}
          enterFrame={16}
        />
        <text
          x={cx + 398}
          y={cy - 185}
          fill={EDITORIAL.boneWhite}
          fontFamily={FONTS.mono}
          fontSize={15}
          fontWeight={700}
          letterSpacing={1.4}
          textAnchor="start"
        >
          FLARE DEFLECTS GREEN WATER
        </text>
        <ForceVectorOverlay
          x1={cx + 430}
          y1={cy + 125}
          x2={cx + 235}
          y2={cy + 125}
          label=""
          color={EDITORIAL.boneWhite}
          enterFrame={34}
        />
        <text
          x={cx + 355}
          y={cy + 82}
          fill={EDITORIAL.boneWhite}
          fontFamily={FONTS.mono}
          fontSize={15}
          fontWeight={700}
          letterSpacing={1.4}
          textAnchor="middle"
        >
          BULBOUS BOW DAMPS PITCH
        </text>
      </svg>

      {/* Right Marine Armor Telemetry Card (16:9) */}
      {!vertical && (
        <div
          style={{
            position: "absolute",
            right: 80,
            top: 155,
            width: 495,
            backgroundColor: "rgba(9, 13, 20, 0.90)",
            border: "1px solid rgba(244, 241, 234, 0.18)",
            borderTop: `3px solid ${EDITORIAL.oxidizedBrass}`,
            padding: "24px 28px",
          }}
        >
          <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.8, color: EDITORIAL.oxidizedBrass, marginBottom: 14 }}>
            EXTREME-WEATHER NAVAL ARCHITECTURE
          </div>
          {[
            { k: "FLARED BOW ANGLE", v: "32°–40°", note: "Kicks vertical water momentum outward" },
            { k: "DECK SHEER STRAKE", v: "80MM EH47", note: "Crack-arresting high-tensile steel" },
            { k: "COLLISION BULKHEAD", v: "DOUBLE HULL", note: "Seals ocean if forward bow floods" },
            { k: "BRIDGE GLAZING", v: "45MM LAMINATE", note: "Rated vs 25m green-water smash" },
          ].map((row) => (
            <div key={row.k} style={{ marginBottom: 14, paddingBottom: 12, borderBottom: "1px solid rgba(244,241,234,0.12)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONTS.mono, fontSize: 13 }}>
                <span style={{ color: EDITORIAL.mutedStone }}>{row.k}</span>
                <span style={{ color: EDITORIAL.boneWhite, fontWeight: 700 }}>{row.v}</span>
              </div>
              <div style={{ fontFamily: FONTS.body, fontSize: 14, color: "rgba(244,241,234,0.78)", marginTop: 3 }}>
                {row.note}
              </div>
            </div>
          ))}
        </div>
      )}

      {!vertical && (
        <StepMechanismStage
          accentColor={EDITORIAL.oxidizedBrass}
          steps={[
            { code: "DEFENSE 01", title: "FLARED OVERHANG", detail: "Curved upper bow throws rising green water clear of hatches" },
            { code: "DEFENSE 02", title: "EH47 ARREST STEEL", detail: "80mm crack-arresting deck girders halt fatigue fractures" },
            { code: "DEFENSE 03", title: "CRASH BULKHEAD", detail: "Watertight forward wall isolates bow impact damage" },
            { code: "DEFENSE 04", title: "STORM GLAZING", detail: "45mm laminated bridge glass & steel deadlights shield crew" },
          ]}
        />
      )}
    </HullSimBackdrop>
  );
};
