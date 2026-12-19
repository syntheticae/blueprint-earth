import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { SubmarineCableCutaway3D } from "../../three/SubmarineCableCutaway3D";
import { BP_COLORS, FONTS } from "../../design/tokens";

export const Ep01Thumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#060B15",
        overflow: "hidden",
      }}
    >
      {/* Photoreal Abyssal Seafloor Backdrop */}
      <Img
        src={staticFile("media/ep01/shot01_abyss_cable.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "brightness(0.55) contrast(1.15) saturate(1.1)",
        }}
      />

      {/* Directional Contrast Scrim for High-CTR Left Typography */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(95deg, rgba(4,9,18,0.92) 0%, rgba(4,9,18,0.72) 48%, rgba(4,9,18,0.22) 100%)",
        }}
      />

      {/* Giant 3D Cutaway Hero Right-Center */}
      <div style={{ position: "absolute", right: 0, top: -10, width: 820, height: 740 }}>
        <SubmarineCableCutaway3D
          width={820}
          height={740}
          explodeProgress={0.92}
          orbitYaw={0.48}
          orbitPitch={0.25}
          cameraDist={4.85}
          lookAtX={0.56}
          laserPulse={true}
        />
      </div>

      {/* Left High-CTR Typography Stack */}
      <div
        style={{
          position: "absolute",
          left: 56,
          top: 66,
          bottom: 58,
          width: 570,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignSelf: "flex-start",
            alignItems: "center",
            gap: 10,
            backgroundColor: "rgba(239,68,68,0.18)",
            border: `2px solid ${BP_COLORS.crimson}`,
            borderRadius: 10,
            padding: "8px 18px",
            fontFamily: FONTS.mono,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 2,
            color: BP_COLORS.crimsonSoft,
          }}
        >
          800 ATM PRESSURE • 17MM WIDE
        </div>

        <div>
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 126,
              fontWeight: 700,
              lineHeight: 0.92,
              letterSpacing: -3,
              color: BP_COLORS.amberSoft,
              textShadow: "0 10px 36px rgba(245,158,11,0.45), 0 4px 12px rgba(0,0,0,0.95)",
            }}
          >
            8 KM
          </div>
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 82,
              fontWeight: 700,
              lineHeight: 0.98,
              letterSpacing: -2,
              color: BP_COLORS.ink,
              textShadow: "0 8px 28px rgba(0,0,0,0.95)",
              marginTop: 8,
            }}
          >
            UNDERWATER
          </div>
          <div
            style={{
              marginTop: 22,
              display: "inline-block",
              backgroundColor: BP_COLORS.cyan,
              color: "#060B15",
              fontFamily: FONTS.display,
              fontSize: 34,
              fontWeight: 700,
              padding: "10px 22px",
              borderRadius: 8,
              letterSpacing: 0.6,
            }}
          >
            99% OF THE INTERNET
          </div>
        </div>

        <div style={{ fontFamily: FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: BP_COLORS.slate }}>
          BLUEPRINT EARTH // EP01
        </div>
      </div>
    </AbsoluteFill>
  );
};
