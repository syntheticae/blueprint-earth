import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type XRayCalloutPoint = {
  /** Normalized horizontal position (0..1) */
  xFrac: number;
  /** Normalized vertical position (0..1) */
  yFrac: number;
  label: string;
  spec: string;
  accent?: "brass" | "crimson";
};

export type XRayLoupeWipeProps = {
  /** Closed exterior ASML cleanroom hardware plate */
  exteriorSrc: string;
  /** Matching internal architectural X-ray / blueprint cutaway plate */
  xraySrc: string;
  /** Wipe choreography mode */
  mode?: "split-wipe" | "loupe-lens";
  /** Optional callout points revealed live as the brass straightedge or loupe passes them */
  callouts?: XRayCalloutPoint[];
  /** Custom label printed along the brass drafting bar / loupe telemetry tag */
  loupeBadge?: string;
  /** Live internal animated optical schematic overlay inside revealed area */
  schematicMode?: "tin-plasma" | "bragg-path" | "full-euv" | "none";
  /** Direction for split-wipe */
  sweepFrom?: number;
  sweepTo?: number;
  /** Portrait 9:16 tuning */
  vertical?: boolean;
};

/**
 * Project normalized 16:9 image coordinates (0..1) through the exact CSS `object-fit: cover`
 * transform of a box sized `(boxW, boxH)` so every SVG node stays pixel-locked on both 16:9 & 9:16.
 */
function projectCover(fx: number, fy: number, boxW: number, boxH: number): [number, number] {
  const srcW = 1920;
  const srcH = 1080;
  const scale = Math.max(boxW / srcW, boxH / srcH);
  const renderedW = srcW * scale;
  const renderedH = srcH * scale;
  const ox = (boxW - renderedW) / 2;
  const oy = (boxH - renderedH) / 2;
  return [ox + fx * renderedW, oy + fy * renderedH];
}

/**
 * Crisp vector engineering schematic overlay composited ONLY inside the X-Ray revealed region.
 * Mounted inside the exact same transformed `inset: -24` wrapper as `<Img objectFit="cover">`
 * so every mirror bounce, wafer ellipse, CO2 laser, and plasma reticle stays pixel-locked!
 */
const InternalOpticalSchematicOverlay: React.FC<{
  mode: "tin-plasma" | "bragg-path" | "full-euv" | "none";
  boxW: number;
  boxH: number;
  frame: number;
}> = ({ mode, boxW, boxH, frame }) => {
  if (mode === "none") return null;

  const pulse = 0.55 + 0.45 * Math.sin(frame * 0.45);
  const dashOffset = -(frame * 3.2);

  // Exact pixel-matched normalized coordinates on euv_internal_xray_blueprint.jpg (1344x756, 16:9)
  const [cx, cy] = projectCover(0.5, 0.5, boxW, boxH);
  const [laserX, laserY] = projectCover(0.72, 0.565, boxW, boxH);
  const [plasmaX, plasmaY] = projectCover(0.573, 0.565, boxW, boxH);
  const [m1X, m1Y] = projectCover(0.478, 0.525, boxW, boxH);
  const [m2X, m2Y] = projectCover(0.506, 0.295, boxW, boxH);
  const [m3X, m3Y] = projectCover(0.417, 0.295, boxW, boxH);
  const [waferX, waferY] = projectCover(0.417, 0.578, boxW, boxH);

  return (
    <svg
      width={boxW}
      height={boxH}
      viewBox={`0 0 ${boxW} ${boxH}`}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      {/* Subtle architectural cyanotype blueprint registration grid */}
      <defs>
        <pattern id="xrayFineGrid" width="44" height="44" patternUnits="userSpaceOnUse">
          <path
            d="M 44 0 L 0 0 0 44"
            fill="none"
            stroke="rgba(244, 241, 234, 0.08)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width={boxW} height={boxH} fill="url(#xrayFineGrid)" />

      {/* CO2 Drive Laser + Tin Droplet Plasma Reticle */}
      {(mode === "tin-plasma" || mode === "full-euv") && (
        <g>
          {/* CO2 laser trajectory */}
          <line
            x1={laserX}
            y1={laserY}
            x2={plasmaX}
            y2={plasmaY}
            stroke={EDITORIAL.signalCrimson}
            strokeWidth={3.5}
            strokeDasharray="14 8"
            strokeDashoffset={dashOffset}
          />
          {/* Falling tin droplet stream (vertical precision dots) */}
          {[0, 1, 2, 3, 4].map((i) => {
            const dy = ((frame * 5.5 + i * 26) % 130) - 65;
            return (
              <circle
                key={i}
                cx={plasmaX}
                cy={plasmaY + dy}
                r={i === 2 ? 3.5 : 2.5}
                fill={EDITORIAL.boneWhite}
                opacity={0.78}
              />
            );
          })}
          {/* 50,000 Hz plasma ignition concentric rings */}
          <circle
            cx={plasmaX}
            cy={plasmaY}
            r={16 + pulse * 14}
            fill="none"
            stroke={EDITORIAL.oxidizedBrass}
            strokeWidth={2}
            opacity={0.85 - pulse * 0.3}
          />
          <circle
            cx={plasmaX}
            cy={plasmaY}
            r={7}
            fill={EDITORIAL.boneWhite}
            stroke={EDITORIAL.signalCrimson}
            strokeWidth={3}
          />
          {/* Target crosshairs */}
          <line x1={plasmaX - 36} y1={plasmaY} x2={plasmaX - 16} y2={plasmaY} stroke={EDITORIAL.oxidizedBrass} strokeWidth={1.8} />
          <line x1={plasmaX + 16} y1={plasmaY} x2={plasmaX + 36} y2={plasmaY} stroke={EDITORIAL.oxidizedBrass} strokeWidth={1.8} />
        </g>
      )}

      {/* Zeiss 10-Mirror Bragg Optical Reflection Path */}
      {(mode === "bragg-path" || mode === "full-euv") && (
        <g>
          <polyline
            points={`${plasmaX},${plasmaY} ${m1X},${m1Y} ${m2X},${m2Y} ${m3X},${m3Y} ${waferX},${waferY}`}
            fill="none"
            stroke={EDITORIAL.oxidizedBrass}
            strokeWidth={3.2}
            strokeDasharray="16 10"
            strokeDashoffset={dashOffset * 0.9}
          />
          {/* Mirror bounce nodes */}
          {[
            [m1X, m1Y],
            [m2X, m2Y],
            [m3X, m3Y],
          ].map(([mx, my], idx) => (
            <g key={idx}>
              <line
                x1={mx - 24}
                y1={my - 10}
                x2={mx + 24}
                y2={my + 10}
                stroke={EDITORIAL.boneWhite}
                strokeWidth={3.5}
                strokeLinecap="round"
              />
              <circle cx={mx} cy={my} r={5} fill={EDITORIAL.oxidizedBrass} />
            </g>
          ))}
          {/* Silicon wafer exposure focal target */}
          <ellipse
            cx={waferX}
            cy={waferY}
            rx={36}
            ry={11}
            fill="rgba(200, 155, 84, 0.2)"
            stroke={EDITORIAL.boneWhite}
            strokeWidth={2.2}
          />
        </g>
      )}

      {/* Subtle architectural center axis ticks */}
      <line
        x1={cx - 20}
        y1={cy}
        x2={cx + 20}
        y2={cy}
        stroke="rgba(244,241,234,0.28)"
        strokeWidth={1.2}
      />
      <line
        x1={cx}
        y1={cy - 20}
        x2={cx}
        y2={cy + 20}
        stroke="rgba(244,241,234,0.28)"
        strokeWidth={1.2}
      />
    </svg>
  );
};

/**
 * EP03 SIGNATURE CRAFT UPGRADE:
 * Blueprint-to-Photoreal X-Ray Loupe Wipe.
 *
 * A physical oxidized-brass drafting straightedge (`split-wipe`) or circular machined-brass
 * optical loupe (`loupe-lens`) glides across closed ASML cleanroom hardware to reveal the
 * internal CO2 laser, 50,000x/sec tin droplet plasma, and Zeiss Bragg mirror optical path
 * in real time — 100% GPU CSS clipPath & vector SVG (zero blur lag, strict 2-color restraint).
 */
export const XRayLoupeWipe: React.FC<XRayLoupeWipeProps> = ({
  exteriorSrc,
  xraySrc,
  mode = "split-wipe",
  callouts = [],
  loupeBadge = "X-RAY OPTICS SCAN // 13.5 NM",
  schematicMode = "full-euv",
  sweepFrom = 0.14,
  sweepTo = 0.86,
  vertical = false,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps, width, height } = useVideoConfig();

  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  // Gentle synchronized documentary camera push on BOTH matched layers simultaneously
  const camScale = interpolate(p, [0, 1], [1.03, 1.1], CLAMP);
  const camY = interpolate(p, [0, 1], [6, -8], CLAMP);

  // Split-wipe sweep progress (glides smoothly across hardware, pauses slightly for inspection)
  const wipeFrac = interpolate(
    p,
    [0.04, 0.78, 1.0],
    [sweepFrom, sweepTo, Math.min(0.92, sweepTo + 0.04)],
    { ...CLAMP, easing: Easing.bezier(0.28, 0.08, 0.22, 1) },
  );
  const wipeX = wipeFrac * width;

  // Loupe-lens inspection trajectory (glides across CO2 laser -> tin plasma -> Zeiss optics column -> wafer)
  const loupeRadius = vertical ? 215 : 235;
  const loupeX = vertical
    ? interpolate(p, [0, 0.35, 0.7, 1], [width * 0.72, width * 0.54, width * 0.44, width * 0.36], CLAMP)
    : interpolate(p, [0, 0.32, 0.66, 1], [width * 0.71, width * 0.57, width * 0.48, width * 0.42], CLAMP);
  const loupeY = vertical
    ? interpolate(p, [0, 0.35, 0.7, 1], [height * 0.56, height * 0.51, height * 0.36, height * 0.56], CLAMP)
    : interpolate(p, [0, 0.32, 0.66, 1], [height * 0.56, height * 0.56, height * 0.36, height * 0.57], CLAMP);

  const revealClip =
    mode === "split-wipe"
      ? `inset(0px ${Math.max(0, width - wipeX).toFixed(1)}px 0px 0px)`
      : `circle(${loupeRadius}px at ${loupeX.toFixed(1)}px ${loupeY.toFixed(1)}px)`;

  const grainSeed = Math.floor(frame / 3) % 12;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.obsidian, overflow: "hidden" }}>
      {/* BASE LAYER: Closed Photoreal ASML Cleanroom Exterior */}
      <div
        style={{
          position: "absolute",
          inset: -24,
          transform: `translate3d(0, ${camY.toFixed(2)}px, 0) scale(${camScale.toFixed(4)})`,
          transformOrigin: "50% 50%",
          filter: "saturate(0.62) contrast(1.12)",
        }}
      >
        <Img
          src={staticFile(exteriorSrc)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* Subtle cinema darken on exterior so revealed X-Ray pops with crisp architectural contrast */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            "linear-gradient(rgba(9, 13, 20, 0.24), rgba(9, 13, 20, 0.24))",
            "radial-gradient(ellipse at 50% 48%, transparent 45%, rgba(5, 8, 14, 0.68) 100%)",
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {/* REVEALED X-RAY BLUEPRINT LAYER (Synchronized Exact Clip!) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          clipPath: revealClip,
          WebkitClipPath: revealClip,
          willChange: "clip-path",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: -24,
            transform: `translate3d(0, ${camY.toFixed(2)}px, 0) scale(${(
              camScale * (mode === "loupe-lens" ? 1.04 : 1.0)
            ).toFixed(4)})`,
            transformOrigin:
              mode === "loupe-lens"
                ? `${((loupeX / width) * 100).toFixed(1)}% ${((loupeY / height) * 100).toFixed(1)}%`
                : "50% 50%",
            filter: "contrast(1.14) saturate(0.92)",
          }}
        >
          <Img
            src={staticFile(xraySrc)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <InternalOpticalSchematicOverlay
            mode={schematicMode}
            boxW={width + 48}
            boxH={height + 48}
            frame={frame}
          />
        </div>

        {/* Crisp Architectural Blueprint Tint */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(10, 24, 44, 0.24), rgba(10, 24, 44, 0.24))",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* PHYSICAL HARDWARE INSTRUMENT: Either Brass Vernier Straightedge OR Machined Brass Loupe */}
      {mode === "split-wipe" ? (
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: wipeX - 18,
            width: 36,
            pointerEvents: "none",
          }}
        >
          {/* Grounded shadow cast onto the closed cleanroom panels to the right */}
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: 18,
              width: 32,
              backgroundImage:
                "linear-gradient(90deg, rgba(0, 0, 0, 0.65) 0%, rgba(0, 0, 0, 0) 100%)",
            }}
          />
          {/* Oxidized Brass Vernier Straightedge Bar */}
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: 12,
              width: 11,
              backgroundImage:
                "linear-gradient(90deg, #7A5A28 0%, #D9B472 38%, #C89B54 68%, #5E431B 100%)",
              boxShadow: "0 0 18px rgba(0, 0, 0, 0.72)",
            }}
          />
          {/* Fine etched millimeter caliper ticks along the brass straightedge */}
          <svg
            width={36}
            height={height}
            viewBox={`0 0 36 ${height}`}
            style={{ position: "absolute", inset: 0 }}
          >
            {Array.from({ length: Math.floor(height / 24) }, (_, idx) => {
              const y = idx * 24 + 12;
              const isMajor = idx % 5 === 0;
              return (
                <line
                  key={idx}
                  x1={isMajor ? 2 : 7}
                  y1={y}
                  x2={12}
                  y2={y}
                  stroke={EDITORIAL.boneWhite}
                  strokeWidth={isMajor ? 1.8 : 1.0}
                  opacity={isMajor ? 0.85 : 0.42}
                />
              );
            })}
            {/* Crimson precision laser index diamond at vertical mid-point */}
            <polygon
              points={`17.5,${height * 0.5 - 9} 26,${height * 0.5} 17.5,${height * 0.5 + 9} 9,${height * 0.5}`}
              fill={EDITORIAL.signalCrimson}
              stroke={EDITORIAL.boneWhite}
              strokeWidth={1.5}
            />
          </svg>

          {/* Compact Brass Caliper Mode Tag — auto-flips left of bar before right edge to prevent clipping */}
          {(() => {
            const flipLeft = wipeX + 430 > width;
            return (
              <div
                style={{
                  position: "absolute",
                  bottom: vertical ? 650 : 138,
                  ...(flipLeft ? { right: 34 } : { left: 34 }),
                  whiteSpace: "nowrap",
                  backgroundColor: "rgba(9, 13, 20, 0.90)",
                  borderLeft: flipLeft ? "1px solid rgba(200, 155, 84, 0.38)" : `3.5px solid ${EDITORIAL.oxidizedBrass}`,
                  borderRight: flipLeft ? `3.5px solid ${EDITORIAL.oxidizedBrass}` : "1px solid rgba(200, 155, 84, 0.38)",
                  borderTop: "1px solid rgba(200, 155, 84, 0.38)",
                  borderBottom: "1px solid rgba(200, 155, 84, 0.38)",
                  padding: "7px 14px",
                  fontFamily: FONTS.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: 2,
                  color: EDITORIAL.boneWhite,
                  boxShadow: "0 10px 24px rgba(0,0,0,0.65)",
                }}
              >
                {loupeBadge}
              </div>
            );
          })()}
        </div>
      ) : (
        /* Circular Machined Oxidized-Brass Optical Drafting Loupe */
        <div
          style={{
            position: "absolute",
            left: loupeX - loupeRadius - 26,
            top: loupeY - loupeRadius - 26,
            width: (loupeRadius + 26) * 2,
            height: (loupeRadius + 26) * 2,
            pointerEvents: "none",
          }}
        >
          <svg
            width={(loupeRadius + 26) * 2}
            height={(loupeRadius + 26) * 2}
            viewBox={`0 0 ${(loupeRadius + 26) * 2} ${(loupeRadius + 26) * 2}`}
          >
            <defs>
              <linearGradient id="brassRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E6C687" />
                <stop offset="45%" stopColor="#B88942" />
                <stop offset="75%" stopColor="#6E4E1F" />
                <stop offset="100%" stopColor="#D7B26B" />
              </linearGradient>
            </defs>
            {(() => {
              const c = loupeRadius + 26;
              return (
                <g>
                  {/* Grounded dark outer housing shadow */}
                  <circle
                    cx={c + 6}
                    cy={c + 10}
                    r={loupeRadius + 10}
                    fill="none"
                    stroke="rgba(0, 0, 0, 0.65)"
                    strokeWidth={22}
                  />
                  {/* Machined dark titanium inner sleeve */}
                  <circle
                    cx={c}
                    cy={c}
                    r={loupeRadius + 3}
                    fill="none"
                    stroke="#171C26"
                    strokeWidth={8}
                  />
                  {/* Primary oxidized-brass machined outer bezel */}
                  <circle
                    cx={c}
                    cy={c}
                    r={loupeRadius + 11}
                    fill="none"
                    stroke="url(#brassRimGrad)"
                    strokeWidth={11}
                  />
                  {/* Fine hair-line inner lens specular arc (tactile glass curve) */}
                  <path
                    d={`M ${c - loupeRadius * 0.72} ${c - loupeRadius * 0.56} A ${loupeRadius - 8} ${loupeRadius - 8} 0 0 1 ${c + loupeRadius * 0.58} ${c - loupeRadius * 0.72}`}
                    fill="none"
                    stroke="rgba(244, 241, 234, 0.34)"
                    strokeWidth={3}
                    strokeLinecap="round"
                  />
                  {/* 36 etched degree ticks around the brass bezel */}
                  {Array.from({ length: 36 }, (_, idx) => {
                    const ang = (idx * 10 * Math.PI) / 180;
                    const isCard = idx % 9 === 0;
                    const r1 = loupeRadius + (isCard ? 4 : 7);
                    const r2 = loupeRadius + 16;
                    return (
                      <line
                        key={idx}
                        x1={c + Math.cos(ang) * r1}
                        y1={c + Math.sin(ang) * r1}
                        x2={c + Math.cos(ang) * r2}
                        y2={c + Math.sin(ang) * r2}
                        stroke={isCard ? EDITORIAL.signalCrimson : EDITORIAL.boneWhite}
                        strokeWidth={isCard ? 2.6 : 1.1}
                        opacity={isCard ? 0.95 : 0.55}
                      />
                    );
                  })}
                  {/* Precision reticle ticks inside lens edge */}
                  <line x1={c - 18} y1={c} x2={c - 7} y2={c} stroke={EDITORIAL.signalCrimson} strokeWidth={2} />
                  <line x1={c + 7} y1={c} x2={c + 18} y2={c} stroke={EDITORIAL.signalCrimson} strokeWidth={2} />
                  <line x1={c} y1={c - 18} x2={c} y2={c - 7} stroke={EDITORIAL.signalCrimson} strokeWidth={2} />
                  <line x1={c} y1={c + 7} x2={c} y2={c + 18} stroke={EDITORIAL.signalCrimson} strokeWidth={2} />
                </g>
              );
            })()}
          </svg>

          {/* Attached Precision Loupe Telemetry Plate */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              bottom: -16,
              transform: "translateX(-50%)",
              whiteSpace: "nowrap",
              backgroundColor: "rgba(9, 13, 20, 0.92)",
              border: `1.5px solid ${EDITORIAL.oxidizedBrass}`,
              padding: "6px 14px",
              fontFamily: FONTS.mono,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 2,
              color: EDITORIAL.boneWhite,
              boxShadow: "0 8px 22px rgba(0,0,0,0.72)",
            }}
          >
            {loupeBadge}
          </div>
        </div>
      )}

      {/* LIVE CALLOUTS: Unlock dynamically ONLY when genuinely inside revealed X-Ray zone */}
      {callouts.map((c, idx) => {
        const [bx, by] = projectCover(c.xFrac, c.yFrac, width + 48, height + 48);
        const px = bx - 24;
        const py = by - 24;
        const isUnlocked =
          mode === "split-wipe"
            ? wipeX >= px + 24
            : Math.hypot(loupeX - px, loupeY - py) <= loupeRadius * 0.88;
        const pop = isUnlocked
          ? spring({ frame: Math.max(0, frame - idx * 8), fps, config: { damping: 18, stiffness: 140 } })
          : 0;
        const borderAccent =
          c.accent === "crimson" ? EDITORIAL.signalCrimson : EDITORIAL.oxidizedBrass;
        const textAccent =
          c.accent === "crimson" ? EDITORIAL.crimsonText : EDITORIAL.oxidizedBrass;

        if (pop < 0.02) return null;

        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: px,
              top: py,
              opacity: pop,
              transform: `translate(-50%, -100%) translateY(${((1 - pop) * 14).toFixed(1)}px)`,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                backgroundColor: "rgba(9, 13, 20, 0.90)",
                borderLeft: `3.5px solid ${borderAccent}`,
                borderTop: "1px solid rgba(244,241,234,0.18)",
                borderRight: "1px solid rgba(244,241,234,0.18)",
                borderBottom: "1px solid rgba(244,241,234,0.18)",
                padding: "8px 14px",
                boxShadow: "0 12px 28px rgba(0,0,0,0.72)",
                whiteSpace: "nowrap",
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: 1.8,
                  color: EDITORIAL.boneWhite,
                }}
              >
                {c.label}
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 1.4,
                  color: textAccent,
                  marginTop: 3,
                }}
              >
                {c.spec}
              </div>
            </div>
            {/* Anchor pin stem */}
            <div
              style={{
                width: 2,
                height: 22,
                backgroundColor: borderAccent,
                margin: "0 auto",
              }}
            />
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 99,
                backgroundColor: EDITORIAL.boneWhite,
                border: `2.5px solid ${borderAccent}`,
                margin: "-2px auto 0 auto",
              }}
            />
          </div>
        );
      })}

      {/* Bottom subtitle legibility gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(180deg, rgba(6,9,14,0.45) 0%, transparent 18%, transparent 74%, rgba(6,9,14,0.86) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Fast GPU tiled film grain */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${staticFile("media/film_grain_256.png")})`,
          backgroundRepeat: "repeat",
          backgroundPosition: `${(grainSeed * 73) % 256}px ${(grainSeed * 137) % 256}px`,
          opacity: 0.055,
          mixBlendMode: "overlay",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
