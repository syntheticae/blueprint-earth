import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { CinemaMediaPlate, CinemaMinimalHud } from "../../components/CinemaCameraRig";
import {
  ScaleComparator,
  StepMechanismStage,
} from "../../components/v6";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * Ep11 Simulator #5 (Dual-Mode 16:9 + 9:16):
 *   - "far3394-containment": FAR 33.94 Redline Fan Blade-Off Explosive Detonation Test — animated supersonic
 *     blade release, 10-millisecond braided composite / ribbed titanium containment ring flex wave, and
 *     mandatory 15-second unbalanced run-down with ZERO fire & ZERO wing-pylon separation.
 */
export const BladeOffContainmentSim: React.FC<{
  vertical?: boolean;
}> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [4, Math.max(48, durationInFrames - 16)], [0, 1], CLAMP);
  const phase2 = vertical ? interpolate(frame, [durationInFrames * 0.48, durationInFrames * 0.56], [0, 1], CLAMP) : 0;
  const shiftY = vertical ? interpolate(frame, [0, durationInFrames], [10, -18], CLAMP) : 0;

  // Detonation occurs at progress 0.25 -> blade strikes armored case at 0.42 -> elastic ring flex wave absorbs shock
  const released = progress >= 0.25;
  const impact = progress >= 0.42;
  const rotorRot = frame * (impact ? 5.2 : 11.5);
  const flyDist = released ? interpolate(progress, [0.25, 0.42], [0, 74], CLAMP) : 0;
  const ringFlex = impact ? Math.sin((progress - 0.42) * 34) * Math.exp(-(progress - 0.42) * 4.5) * 14 : 0;
  const msTimer = released ? (interpolate(progress, [0.25, 0.72], [0, 10.0], CLAMP)).toFixed(1) : "0.0";

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
        <CinemaMediaPlate
          imageSrc="media/ep11/blade_off_test_cell_plate_blur.jpg"
          preset="dolly-in"
          darken={0.60}
          lightBeam="none"
          particles={false}
          seed="ep11-sim5-v"
        />
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            right: SAFE_9X16.right,
            top: 405,
            transform: `translateY(${shiftY.toFixed(1)}px)`,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ backgroundColor: "rgba(9,13,20,0.94)", border: `1px solid ${impact ? EDITORIAL.oxidizedBrass : EDITORIAL.signalCrimson}`, padding: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, marginBottom: 8 }}>
                <span style={{ color: EDITORIAL.crimsonText }}>FAR 33.94 REDLINE DETONATION</span>
                <span style={{ color: EDITORIAL.boneWhite }}>T + {msTimer} MS</span>
              </div>
              <svg width="790" height="330" viewBox="0 0 790 330" style={{ display: "block", width: "100%", height: "auto" }}>
                {/* Armored Braided Composite / Ribbed Titanium Containment Case */}
                <ellipse
                  cx={248}
                  cy={165}
                  rx={136 + ringFlex}
                  ry={136 - ringFlex * 0.6}
                  fill="rgba(14,42,77,0.34)"
                  stroke={impact ? EDITORIAL.oxidizedBrass : EDITORIAL.boneWhite}
                  strokeWidth={11}
                />
                {/* Spinning hub & remaining intact blades */}
                <g transform={`translate(248, 165) rotate(${rotorRot.toFixed(1)})`}>
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => {
                    if (idx === 0 && released) return null;
                    return (
                      <rect
                        key={deg}
                        x={-7}
                        y={-114}
                        width={14}
                        height={88}
                        rx={3}
                        fill="rgba(200,210,225,0.82)"
                        transform={`rotate(${deg})`}
                      />
                    );
                  })}
                  <circle r={32} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.oxidizedBrass} strokeWidth={3} />
                </g>
                {/* Detached blade slamming cleanly into armored containment barrel */}
                {released && (
                  <g transform={`translate(${248 + flyDist * 1.08}, ${165 - 48 - flyDist * 0.42}) rotate(${impact ? 76 : 38})`}>
                    <rect x={-8} y={-40} width={16} height={80} rx={3} fill={EDITORIAL.signalCrimson} stroke={EDITORIAL.boneWhite} strokeWidth={2} />
                  </g>
                )}
                {impact && (
                  <circle cx={332} cy={88} r={22} fill="rgba(200,30,30,0.42)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
                )}

                {/* Right containment telemetry */}
                <g transform="translate(432, 24)">
                  <rect width={338} height={282} fill="rgba(12,18,30,0.96)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={1.6} />
                  <text x={18} y={36} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>CONTAINMENT TELEMETRY</text>
                  <text x={18} y={76} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={38} fontWeight={700}>
                    {impact ? "BLADE TRAPPED" : "2,510 RPM REDLINE"}
                  </text>
                  <line x1={18} y1={94} x2={320} y2={94} stroke="rgba(244,241,234,0.16)" />
                  <text x={18} y={128} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={12.5} fontWeight={700}>TIP SPEED: SUPERSONIC</text>
                  <text x={18} y={162} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={12.5}>CAPTURE TIME: &lt; 10 MS</text>
                  <text x={18} y={196} fill="#7DD3FC" fontFamily={FONTS.mono} fontSize={12.5}>ZERO CABIN BREACH</text>
                  <text x={18} y={230} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12.5} fontWeight={700}>15S UNBALANCED RUN: PASS</text>
                </g>
              </svg>
            </div>

            <div
              style={{
                backgroundColor: "rgba(9,13,20,0.94)",
                border: `1.5px solid ${phase2 > 0.2 ? EDITORIAL.oxidizedBrass : "rgba(244,241,234,0.22)"}`,
                padding: "16px 18px",
                opacity: interpolate(frame, [10, 26], [0, 1], CLAMP),
              }}
            >
              <ScaleComparator
                title="CONTAINMENT IMPACT BENCHMARKS"
                width="100%"
                enterFrame={14}
                items={[
                  { label: "Armored Composite Catcher Ring", metric: "< 10 ms stop", ratio: 1.0, highlight: true },
                  { label: "Mandatory Post-Blast Unbalanced Run", metric: "15.0 seconds", ratio: 0.78, highlight: true },
                  { label: "Cabin / Fuel Tank Penetration Allowed", metric: "0 fragments", ratio: 0.06 },
                ]}
              />
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <CinemaMediaPlate
        imageSrc="media/ep11/blade_off_test_cell_plate_blur.jpg"
        preset="slow-dolly"
        darken={0.60}
        lightBeam="bone"
        particles={false}
        seed="ep11-sim5-h"
      />
      <CinemaMinimalHud
        leftText="CERTIFICATION LAW // 14 CFR 33.94 FAN BLADE-OFF TEST"
        rightText="EXPLOSIVE ROOT DETONATION AT 100% REDLINE"
        accent={EDITORIAL.signalCrimson}
      />

      <div style={{ position: "absolute", left: 76, right: 76, top: 132, display: "flex", gap: 36, alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.crimsonText }}>
            BLADE-OFF CONTAINMENT RING SIMULATOR
          </div>
          <div style={{ fontFamily: FONTS.condensed, fontSize: 56, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94, marginTop: 4 }}>
            CONTAINING A SUPERSONIC BLADE IN 10 MS
          </div>

          <div style={{ marginTop: 18, backgroundColor: "rgba(9,13,20,0.94)", border: "1px solid rgba(244,241,234,0.22)", padding: "18px 22px" }}>
            <svg width="1100" height="395" viewBox="0 0 1100 395" style={{ display: "block", width: "100%", height: "auto" }}>
              {/* Braided composite + titanium containment barrel */}
              <ellipse
                cx={290}
                cy={198}
                rx={164 + ringFlex}
                ry={164 - ringFlex * 0.6}
                fill="rgba(14,42,77,0.34)"
                stroke={impact ? EDITORIAL.oxidizedBrass : EDITORIAL.boneWhite}
                strokeWidth={13}
              />
              <g transform={`translate(290, 198) rotate(${rotorRot.toFixed(1)})`}>
                {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg, idx) => {
                  if (idx === 0 && released) return null;
                  return (
                    <rect
                      key={deg}
                      x={-8}
                      y={-138}
                      width={16}
                      height={104}
                      rx={3}
                      fill="rgba(210,220,235,0.86)"
                      transform={`rotate(${deg})`}
                    />
                  );
                })}
                <circle r={40} fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.oxidizedBrass} strokeWidth={3.5} />
              </g>
              {released && (
                <g transform={`translate(${290 + flyDist * 1.25}, ${198 - 58 - flyDist * 0.45}) rotate(${impact ? 78 : 34})`}>
                  <rect x={-9} y={-48} width={18} height={96} rx={3} fill={EDITORIAL.signalCrimson} stroke={EDITORIAL.boneWhite} strokeWidth={2.2} />
                </g>
              )}
              {impact && (
                <circle cx={388} cy={104} r={28} fill="rgba(200,30,30,0.44)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={3} />
              )}

              {/* Right Telemetry Panel */}
              <g transform="translate(510, 26)">
                <rect width={564} height={340} fill="rgba(11,17,28,0.96)" stroke={impact ? EDITORIAL.oxidizedBrass : EDITORIAL.signalCrimson} strokeWidth={2} />
                <text x={24} y={38} fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={13.5} fontWeight={700} letterSpacing={2}>
                  TEST CELL CHRONOGRAPH // T + {msTimer} MS
                </text>
                <text x={24} y={88} fill={EDITORIAL.boneWhite} fontFamily={FONTS.condensed} fontSize={42} fontWeight={700}>
                  {impact ? "CONTAINED INSIDE NACELLE" : "EXPLOSIVE CHARGE ARMED"}
                </text>
                <line x1={24} y1={112} x2={526} y2={112} stroke="rgba(244,241,234,0.16)" />
                <text x={24} y={148} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={14} fontWeight={700}>
                  01 // RELEASE: OUTERMOST ROOT GROOVE AT 2,510 RPM
                </text>
                <text x={24} y={188} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={13.5}>
                  02 // KINETIC ENERGY: COMPACT CAR AT HIGHWAY SPEED
                </text>
                <text x={24} y={228} fill="#7DD3FC" fontFamily={FONTS.mono} fontSize={13.5}>
                  03 // BARREL FLEX: BRAIDED COMPOSITE / RIBBED TITANIUM
                </text>
                <text x={24} y={268} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13.5} fontWeight={700}>
                  04 // MANDATORY SURVIVAL: 15 SECONDS · ZERO FIRE
                </text>
                <text x={24} y={312} fill="rgba(244,241,234,0.72)" fontFamily={FONTS.mono} fontSize={12.5}>
                  PROVEN ON ROLLS-ROYCE TRENT 900 (2004) &amp; GE9X (2016–2026)
                </text>
              </g>
            </svg>
          </div>
        </div>

        <div style={{ width: 540, marginTop: 80, display: "flex", flexDirection: "column", gap: 18 }}>
          <ScaleComparator
            title="NEXT-GEN FUEL EFFICIENCY LEAP"
            width="100%"
            enterFrame={14}
            items={[
              { label: "2030s Open-Fan + CMC Architecture", metric: "-20% fuel burn", ratio: 1.0, highlight: true },
              { label: "GE9X 10:1 High-Bypass + 100+ CMCs", metric: "-10% vs GE90", ratio: 0.72, highlight: true },
              { label: "1990s High-Bypass Baseline", metric: "Baseline", ratio: 0.45 },
            ]}
          />
          <div style={{ backgroundColor: "rgba(14,42,77,0.92)", borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`, padding: "18px 22px" }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: EDITORIAL.oxidizedBrass, letterSpacing: 2 }}>
              A BULLETPROOF CATCHER'S MITT
            </div>
            <div style={{ fontFamily: FONTS.body, fontSize: 16, color: EDITORIAL.boneWhite, marginTop: 6, lineHeight: 1.45 }}>
              Instead of rigid steel that shatters under shock, braided composite and ribbed titanium barrels deform elastically to trap every blade shard cleanly inside the casing.
            </div>
          </div>
        </div>
      </div>

      <StepMechanismStage
        steps={[
          { code: "TEST 01", title: "REDLINE BLAST", detail: "Root charge at 100% RPM" },
          { code: "TEST 02", title: "10 MS CATCH", detail: "Braided case absorbs shock" },
          { code: "TEST 03", title: "15S RUN-DOWN", detail: "Zero fire · mounts intact" },
        ]}
        accentColor={EDITORIAL.signalCrimson}
      />
    </AbsoluteFill>
  );
};
