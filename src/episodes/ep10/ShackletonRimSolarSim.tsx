import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { CinemaMediaPlate, CinemaMinimalHud } from "../../components/CinemaCameraRig";
import {
  ForceVectorOverlay,
  OrbitalIlluminationArc,
  ScaleComparator,
  StepMechanismStage,
} from "../../components/v6";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * Ep10 Simulator #4 (Dual-Mode 16:9 + 9:16):
 *   - "polar-rim-grazing": v7.4 OrbitalIlluminationArc(mode="polar-grazing") illustrating the Moon's
 *     1.5-degree axial tilt skimming Shackleton Crater's 86%-lit South Pole rim above a 4.2km deep -230C abyss.
 *   - "vertical-tower-shadow": Lunar South Pole LOLA illumination & self-shadowing geometry showing why
 *     flat panels fail at 0-degree grazing elevation, how 16m vertical towers rotate 360 degrees, and why
 *     distant crater rims still impose 100-160 hr winter blackouts.
 */
export const ShackletonRimSolarSim: React.FC<{
  mode: "polar-rim-grazing" | "vertical-tower-shadow";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const sweepDeg = (frame * 2.2) % 360;
  const shiftY = vertical ? interpolate(frame, [0, durationInFrames], [12, -20], CLAMP) : 0;

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
        <CinemaMediaPlate
          imageSrc="media/ep10/empty_shackleton_crater_rim.jpg"
          preset="slow-dolly"
          darken={0.60}
          lightBeam="none"
          particles={false}
          seed={`ep10-sim4-v-${mode}`}
        />
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            right: SAFE_9X16.right,
            top: 405,
            transform: `translateY(${shiftY.toFixed(1)}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{ backgroundColor: "rgba(9,13,20,0.90)", border: "1px solid rgba(244,241,234,0.22)", padding: 14 }}>
            <OrbitalIlluminationArc mode="polar-grazing" width={800} height={350} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div style={{ backgroundColor: "rgba(14,42,77,0.92)", borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`, padding: "14px 16px" }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: EDITORIAL.oxidizedBrass, fontWeight: 700 }}>SHACKLETON RIM</div>
              <div style={{ fontFamily: FONTS.condensed, fontSize: 44, color: EDITORIAL.boneWhite, fontWeight: 700 }}>86% SUNLIT</div>
              <div style={{ fontFamily: FONTS.body, fontSize: 14, color: "rgba(244,241,234,0.82)" }}>1.5° tilt grazing horizon</div>
            </div>
            <div style={{ backgroundColor: "rgba(30,12,18,0.92)", borderLeft: `4px solid ${EDITORIAL.signalCrimson}`, padding: "14px 16px" }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: EDITORIAL.crimsonText, fontWeight: 700 }}>WINTER ECLIPSE</div>
              <div style={{ fontFamily: FONTS.condensed, fontSize: 44, color: EDITORIAL.boneWhite, fontWeight: 700 }}>160 HRS DARK</div>
              <div style={{ fontFamily: FONTS.body, fontSize: 14, color: "rgba(244,241,234,0.82)" }}>Distant ridges kill solar</div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <CinemaMediaPlate
        imageSrc={mode === "polar-rim-grazing" ? "media/ep10/empty_shackleton_crater_rim.jpg" : "media/ep10/shackleton_vertical_solar_plate.jpg"}
        preset="slow-dolly"
        darken={0.58}
        lightBeam="bone"
        particles={false}
        seed={`ep10-sim4-h-${mode}`}
      />
      <CinemaMinimalHud
        leftText="LUNAR SOUTH POLE // 89.9°S SHACKLETON CRATER (21 KM × 4.2 KM)"
        rightText={mode === "polar-rim-grazing" ? "1.5° AXIAL TILT • 86% SUNLIT RIM" : "16M VERTICAL ARRAYS & SHADOW TRAP"}
        accent={EDITORIAL.oxidizedBrass}
      />

      {mode === "polar-rim-grazing" ? (
        <div style={{ position: "absolute", left: 76, right: 76, top: 134, display: "flex", gap: 36, alignItems: "flex-start" }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.oxidizedBrass }}>
              POLAR GRAZING GEOMETRY SIMULATOR
            </div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: 58, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94, marginTop: 4 }}>
              PEAKS OF NEAR-ETERNAL LIGHT
            </div>
            <div
              style={{
                marginTop: 18,
                backgroundColor: "rgba(9,13,20,0.90)",
                border: "1px solid rgba(244,241,234,0.22)",
                padding: "16px 20px",
              }}
            >
              <OrbitalIlluminationArc mode="polar-grazing" width={1080} height={390} />
            </div>
          </div>

          <div style={{ width: 540, marginTop: 84, display: "flex", flexDirection: "column", gap: 18 }}>
            <ScaleComparator
              title="ANNUAL ILLUMINATION COMPARISON"
              enterFrame={14}
              items={[
                { label: "Shackleton Rim Connecting Ridge", metric: "86% sunlit", ratio: 0.86, highlight: true },
                { label: "Lunar Equator (14.7d on / 14.7d off)", metric: "50% sunlit", ratio: 0.50 },
                { label: "Shackleton 4.2km Crater Floor", metric: "0% (Billions yr)", ratio: 0.03 },
              ]}
            />
            <div style={{ backgroundColor: "rgba(14,42,77,0.92)", borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`, padding: "16px 20px" }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: EDITORIAL.oxidizedBrass, letterSpacing: 2 }}>
                WHY EARTH POLES HAVE 6-MONTH WINTERS
              </div>
              <div style={{ fontFamily: FONTS.body, fontSize: 16, color: EDITORIAL.boneWhite, marginTop: 6, lineHeight: 1.4 }}>
                Earth tilts 23.5°, plunging its poles into half-year darkness. The Moon tilts just 1.5°, keeping the sun skimming continuously around Shackleton's rim like a lighthouse.
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ position: "absolute", left: 76, right: 76, top: 134, display: "flex", gap: 36 }}>
          {/* Left: Top-down LOLA South Pole Radar Sweep showing grazing shadow cone behind Tower A */}
          <div style={{ flex: 1, backgroundColor: "rgba(9,13,20,0.90)", border: "1px solid rgba(244,241,234,0.22)", padding: "20px 24px" }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 2.4, color: EDITORIAL.oxidizedBrass }}>
              LRO LASER ALTIMETRY // SOUTH POLE 360° SUN SWEEP & SELF-SHADOWING
            </div>
            <svg width="980" height="420" viewBox="0 0 980 420" style={{ display: "block", marginTop: 12 }}>
              {/* Concentric polar elevation rings (Shackleton Crater centered at 310, 215) */}
              {[160, 120, 80, 44].map((r, idx) => (
                <circle
                  key={idx}
                  cx={310}
                  cy={215}
                  r={r}
                  fill={idx === 2 ? "rgba(6,9,15,0.88)" : "none"}
                  stroke={idx === 1 ? EDITORIAL.oxidizedBrass : "rgba(244,241,234,0.20)"}
                  strokeWidth={idx === 1 ? 2.5 : 1.2}
                  strokeDasharray={idx === 0 ? "6 8" : undefined}
                />
              ))}
              {/* Rotating grazing sunlight vector */}
              <g transform={`translate(310, 215) rotate(${sweepDeg.toFixed(1)})`}>
                <line x1={-190} y1={0} x2={-118} y2={0} stroke={EDITORIAL.oxidizedBrass} strokeWidth={4} />
                <polygon points="-118,0 -132,-8 -132,8" fill={EDITORIAL.oxidizedBrass} />
                {/* Razor-black shadow cone cast behind ridge tower */}
                <polygon points="118,-10 198,-32 198,32 118,10" fill="rgba(200, 30, 30, 0.36)" stroke={EDITORIAL.signalCrimson} strokeWidth={1.5} />
              </g>
              <text x="310" y="212" textAnchor="middle" fill="#38BDF8" fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>SHACKLETON</text>
              <text x="310" y="230" textAnchor="middle" fill="rgba(244,241,234,0.74)" fontFamily={FONTS.mono} fontSize={11}>-230°C ICE FLOOR</text>
              <text x="310" y="34" textAnchor="middle" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={12} fontWeight={700}>
                SUN AZIMUTH ROTATES 360° EVERY 29.5 DAYS
              </text>

              {/* Right comparison: Flat ground panel vs 16m Vertical Tracking Tower */}
              <g transform="translate(565, 36)">
                <text x="0" y="18" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>FLAT PANEL AT 0° SUN = COS(88.5°) ≈ 2.6%</text>
                <rect x="0" y="34" width="380" height="86" fill="rgba(28,12,18,0.85)" stroke={EDITORIAL.signalCrimson} strokeWidth={1.6} />
                <line x1="26" y1="88" x2="354" y2="88" stroke={EDITORIAL.boneWhite} strokeWidth={5} />
                <ForceVectorOverlay x1={26} y1={72} x2={346} y2={76} label="GRAZING RAY MISSES FLAT CELL" color={EDITORIAL.signalCrimson} enterFrame={10} labelDy={-6} />

                <text x="0" y="166" fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={13} fontWeight={700}>16M VERTICAL TOWER = 100% INTERCEPT (UNTIL ECLIPSE)</text>
                <rect x="0" y="182" width="380" height="186" fill="rgba(14,42,77,0.85)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={1.8} />
                <line x1="112" y1="346" x2="112" y2="210" stroke={EDITORIAL.boneWhite} strokeWidth={5} />
                <rect x="100" y="216" width="24" height="106" fill={EDITORIAL.blueprintNavy} stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
                {/* Shadow cast onto Tower 2 */}
                <polygon points="124,216 364,216 364,346 124,346" fill="rgba(200,30,30,0.28)" />
                <line x1="242" y1="346" x2="242" y2="210" stroke="rgba(244,241,234,0.45)" strokeWidth={4} />
                <rect x="254" y="276" width="102" height="28" fill="rgba(9,13,20,0.88)" stroke={EDITORIAL.signalCrimson} strokeWidth={1.2} />
                <text x="305" y="294" textAnchor="middle" fill={EDITORIAL.crimsonText} fontFamily={FONTS.mono} fontSize={11.5} fontWeight={700}>BLOCKED: 0W</text>
              </g>
            </svg>
          </div>

          <div style={{ width: 560, display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ backgroundColor: "rgba(28,12,18,0.92)", borderLeft: `4px solid ${EDITORIAL.signalCrimson}`, padding: "20px 22px" }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: EDITORIAL.crimsonText, letterSpacing: 2 }}>
                THE MYTH OF ETERNAL SUNLIGHT
              </div>
              <div style={{ fontFamily: FONTS.condensed, fontSize: 52, fontWeight: 700, color: EDITORIAL.boneWhite, marginTop: 4 }}>
                100–160 HR WINTER BLACKOUTS
              </div>
              <div style={{ fontFamily: FONTS.body, fontSize: 16, color: "rgba(244,241,234,0.86)", marginTop: 6, lineHeight: 1.45 }}>
                Even on Shackleton's highest ridges, distant mountain walls eclipse the grazing sun for up to 6.5 straight days every lunar winter — still demanding massive backup power.
              </div>
            </div>
            <div style={{ backgroundColor: "rgba(14,42,77,0.92)", borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`, padding: "20px 22px" }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: EDITORIAL.oxidizedBrass, letterSpacing: 2 }}>
                TINY REAL ESTATE BOTTLENECK
              </div>
              <div style={{ fontFamily: FONTS.body, fontSize: 16, color: EDITORIAL.boneWhite, marginTop: 6, lineHeight: 1.45 }}>
                High-sunlight peaks are barely a few hundred meters wide. Placing one vertical solar farm behind another casts a razor-black shadow that cuts downstream arrays to zero watts.
              </div>
            </div>
          </div>
        </div>
      )}

      <StepMechanismStage
        steps={[
          { code: "POLAR 01", title: "1.5° TILT", detail: "Sun skims rim 360°" },
          { code: "POLAR 02", title: "16M VERTICAL", detail: "Hoists sails above boulders" },
          { code: "POLAR 03", title: "160-HR SHADOW", detail: "Distant peaks still eclipse" },
        ]}
        accentColor={EDITORIAL.oxidizedBrass}
      />
    </AbsoluteFill>
  );
};
