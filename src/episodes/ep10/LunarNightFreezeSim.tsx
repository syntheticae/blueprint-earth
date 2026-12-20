import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS, SAFE_9X16 } from "../../design/tokens";
import { CinemaMediaPlate, CinemaMinimalHud } from "../../components/CinemaCameraRig";
import {
  LiveTelemetryWaveform,
  OrbitalIlluminationArc,
  StepMechanismStage,
} from "../../components/v6";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

const LUNAR_TEMP_SAMPLES = [
  118, 120, 114, 96, 62, 18, -42, -98, -138, -162, -174, -180, -182, -184, -185, -180, -164, -92, 48, 112,
];

/**
 * Ep10 Simulator #1 (Dual-Mode 16:9 + 9:16):
 *   - "synodic-terminator": v7.4 OrbitalIlluminationArc showing 29.53-Earth-day rotation splitting
 *     the Moon into 14.7 days of +120C noon sun and 354 uninterrupted hours of -180C darkness.
 *   - "cryo-crash-curve": LiveTelemetryWaveform showing nearly 300C vacuum thermal collapse
 *     the instant the sun drops below the horizon (with mid-beat visual shift for kinetic pacing).
 */
export const LunarNightFreezeSim: React.FC<{
  mode: "synodic-terminator" | "cryo-crash-curve";
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const midProgress = interpolate(frame, [0, durationInFrames], [0, 1], CLAMP);
  const cardShiftY = vertical ? interpolate(midProgress, [0, 0.5, 1], [14, -6, -24], CLAMP) : 0;

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
        <CinemaMediaPlate
          imageSrc={mode === "synodic-terminator" ? "media/ep10/empty_cislunar_orbit_dark.jpg" : "media/ep10/lunar_lander_freeze_plate.jpg"}
          videoSrc={mode === "synodic-terminator" ? "media/ep10/broll_v03_lunar_shadow_4k_v.mp4" : undefined}
          preset="dolly-in"
          darken={0.62}
          lightBeam="none"
          particles={false}
          seed={`ep10-sim1-v-${mode}`}
        />
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            right: SAFE_9X16.right,
            top: 410,
            transform: `translateY(${cardShiftY.toFixed(1)}px)`,
          }}
        >
          {mode === "synodic-terminator" ? (
            <div style={{ backgroundColor: "rgba(9,13,20,0.88)", border: "1px solid rgba(244,241,234,0.22)", padding: 14 }}>
              <OrbitalIlluminationArc mode="diurnal" width={790} height={355} />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: 14,
                  paddingTop: 12,
                  borderTop: "1px solid rgba(244,241,234,0.16)",
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  fontWeight: 700,
                }}
              >
                <span style={{ color: EDITORIAL.oxidizedBrass }}>DAY: 14.7 EARTH DAYS (+120°C)</span>
                <span style={{ color: EDITORIAL.crimsonText }}>NIGHT: 354 HRS (-180°C)</span>
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  backgroundColor: midProgress >= 0.48 ? "rgba(42,10,16,0.92)" : "rgba(14,42,77,0.92)",
                  borderLeft: `4px solid ${midProgress >= 0.48 ? EDITORIAL.signalCrimson : EDITORIAL.oxidizedBrass}`,
                  padding: "10px 16px",
                  fontFamily: FONTS.mono,
                  fontSize: 13.5,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  color: midProgress >= 0.48 ? EDITORIAL.crimsonText : EDITORIAL.oxidizedBrass,
                }}
              >
                <span>
                  {midProgress >= 0.48
                    ? "PHASE 02 // 354-HR VACUUM FREEZE (-180°C)"
                    : "PHASE 01 // UNFILTERED NOON PEAK (+120°C)"}
                </span>
                <span style={{ color: EDITORIAL.boneWhite }}>
                  {midProgress >= 0.48 ? "SOLAR: 0 W" : "1,361 W/M²"}
                </span>
              </div>
              <LiveTelemetryWaveform
                title="EQUATORIAL LUNAR SURFACE TEMPERATURE (29.5-DAY CYCLE)"
                unit="°C"
                samples={LUNAR_TEMP_SAMPLES}
                threshold={-120}
                thresholdLabel="LI-ION ELECTROLYTE FREEZE"
                accentColor={EDITORIAL.oxidizedBrass}
                width={790}
                height={265}
              />
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 14,
                }}
              >
                <div
                  style={{
                    backgroundColor: "rgba(14,42,77,0.92)",
                    borderLeft: `4px solid ${EDITORIAL.oxidizedBrass}`,
                    border: midProgress < 0.48 ? `1px solid ${EDITORIAL.oxidizedBrass}` : "1px solid rgba(244,241,234,0.12)",
                    padding: "14px 16px",
                    opacity: midProgress < 0.48 ? 1 : 0.72,
                  }}
                >
                  <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: EDITORIAL.oxidizedBrass, fontWeight: 700 }}>LUNAR NOON</div>
                  <div style={{ fontFamily: FONTS.condensed, fontSize: 46, color: EDITORIAL.boneWhite, fontWeight: 700 }}>+120°C</div>
                  <div style={{ fontFamily: FONTS.body, fontSize: 15, color: "rgba(244,241,234,0.82)" }}>1,361 W/m² unfiltered sun</div>
                </div>
                <div
                  style={{
                    backgroundColor: "rgba(26,10,16,0.94)",
                    borderLeft: `4px solid ${EDITORIAL.signalCrimson}`,
                    border: midProgress >= 0.48 ? `1.5px solid ${EDITORIAL.signalCrimson}` : "1px solid rgba(244,241,234,0.12)",
                    padding: "14px 16px",
                    opacity: midProgress >= 0.48 ? 1 : 0.78,
                  }}
                >
                  <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: EDITORIAL.crimsonText, fontWeight: 700 }}>LUNAR MIDNIGHT</div>
                  <div style={{ fontFamily: FONTS.condensed, fontSize: 46, color: EDITORIAL.boneWhite, fontWeight: 700 }}>-180°C</div>
                  <div style={{ fontFamily: FONTS.body, fontSize: 15, color: "rgba(244,241,234,0.82)" }}>-230°C inside polar craters</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      <CinemaMediaPlate
        imageSrc={mode === "synodic-terminator" ? "media/ep10/empty_cislunar_orbit_dark.jpg" : "media/ep10/lunar_lander_freeze_plate.jpg"}
        preset="slow-dolly"
        darken={0.62}
        lightBeam="bone"
        particles={false}
        seed={`ep10-sim1-h-${mode}`}
      />
      <CinemaMinimalHud
        leftText={mode === "synodic-terminator" ? "ORBITAL MECHANICS // 29.53-DAY SYNODIC ROTATION" : "CRYOGENIC VACUUM COLLAPSE // ZERO ATMOSPHERE"}
        rightText={mode === "synodic-terminator" ? "354 CONTINUOUS HOURS OF DARKNESS" : "300°C THERMAL SWING EVERY MONTH"}
        accent={mode === "synodic-terminator" ? EDITORIAL.oxidizedBrass : EDITORIAL.signalCrimson}
      />

      {mode === "synodic-terminator" ? (
        <>
          <div style={{ position: "absolute", left: 76, top: 132, right: 76 }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.oxidizedBrass }}>
              ORBITAL ILLUMINATION SIMULATOR
            </div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: 56, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.96, marginTop: 4 }}>
              ONE LUNAR NIGHT = 14.7 EARTH DAYS
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              left: 76,
              top: 238,
              backgroundColor: "rgba(9,13,20,0.86)",
              border: "1px solid rgba(244,241,234,0.20)",
              padding: "16px 22px",
            }}
          >
            <OrbitalIlluminationArc mode="diurnal" width={1040} height={380} />
          </div>
          <div style={{ position: "absolute", right: 76, top: 238, width: 650, display: "flex", flexDirection: "column", gap: 18 }}>
            <LiveTelemetryWaveform
              title="SOLAR IRRADIANCE VS TEMPERATURE DROP"
              unit="°C"
              samples={LUNAR_TEMP_SAMPLES}
              threshold={-120}
              thresholdLabel="HARDWARE FREEZE LIMIT"
              accentColor={EDITORIAL.oxidizedBrass}
              width={650}
              height={230}
            />
            <div style={{ backgroundColor: "rgba(14,42,77,0.90)", borderLeft: `4px solid ${EDITORIAL.signalCrimson}`, padding: "16px 20px" }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2.2, color: EDITORIAL.crimsonText }}>
                WHY ROBOTIC LANDERS DIE AT SUNSET
              </div>
              <div style={{ fontFamily: FONTS.body, fontSize: 17, color: EDITORIAL.boneWhite, marginTop: 6, lineHeight: 1.4 }}>
                Without an atmospheric thermal blanket, surface heat radiates straight into 3-Kelvin deep space — cracking solder joints and freezing batteries solid within hours.
              </div>
            </div>
          </div>
        </>
      ) : (
        <div style={{ position: "absolute", left: 76, right: 76, top: 146, display: "flex", gap: 36, alignItems: "flex-start" }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 3, color: EDITORIAL.crimsonText }}>
              THERMAL SHOCK TELEMETRY
            </div>
            <div style={{ fontFamily: FONTS.condensed, fontSize: 64, fontWeight: 700, color: EDITORIAL.boneWhite, lineHeight: 0.94, marginTop: 6 }}>
              +120°C TO -180°C IN VACUUM
            </div>
            <div style={{ marginTop: 24 }}>
              <LiveTelemetryWaveform
                title="29.53-DAY LUNAR EQUATORIAL TEMPERATURE PROFILE"
                unit="°C"
                samples={LUNAR_TEMP_SAMPLES}
                threshold={-120}
                thresholdLabel="CRYOGENIC FAILURE ZONE"
                accentColor={EDITORIAL.oxidizedBrass}
                width={980}
                height={310}
              />
            </div>
          </div>
          <div style={{ width: 640, display: "flex", flexDirection: "column", gap: 16, marginTop: 34 }}>
            {[
              { code: "01 // SUNLIGHT", val: "1,361 W/M²", desc: "36% stronger solar flux than Earth noon — zero clouds or dust storms.", col: EDITORIAL.oxidizedBrass },
              { code: "02 // EQUATOR NIGHT", val: "-180°C", desc: "354 straight hours of darkness freezes standard lithium electrolytes solid.", col: EDITORIAL.signalCrimson },
              { code: "03 // POLAR CRATERS", val: "-230°C", desc: "Permanently shadowed basins plunge colder than the surface of Pluto.", col: "#38BDF8" },
            ].map((card) => (
              <div
                key={card.code}
                style={{
                  backgroundColor: "rgba(9,13,20,0.88)",
                  borderLeft: `4px solid ${card.col}`,
                  padding: "16px 20px",
                }}
              >
                <div style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 2, color: card.col }}>{card.code}</div>
                <div style={{ fontFamily: FONTS.condensed, fontSize: 44, fontWeight: 700, color: EDITORIAL.boneWhite }}>{card.val}</div>
                <div style={{ fontFamily: FONTS.body, fontSize: 16, color: "rgba(244,241,234,0.84)", marginTop: 4 }}>{card.desc}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <StepMechanismStage
        steps={[
          { code: "PHASE 01", title: "14.7 DAYS SUN", detail: "+120°C peak baking panels" },
          { code: "PHASE 02", title: "SUNSET DROP", detail: "Zero atmosphere retains heat" },
          { code: "PHASE 03", title: "354-HR FREEZE", detail: "-180°C kills solar & batteries" },
        ]}
        accentColor={EDITORIAL.oxidizedBrass}
      />
    </AbsoluteFill>
  );
};
