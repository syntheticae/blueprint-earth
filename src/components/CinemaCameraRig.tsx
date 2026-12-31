import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  random,
  Solid,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Video } from "@remotion/media";
import { lightLeak } from "@remotion/effects/light-leak";
import { BP_COLORS, FONTS } from "../design/tokens";
import { formatBlueprintCaps } from "./v10/siText";

export type CameraMotionPreset =
  | "dolly-in"
  | "dolly-out"
  | "slow-dolly"
  | "pan-right"
  | "pan-left"
  | "dive-down"
  | "rise-up"
  | "tension-push";

export type LightingMode = "daylight" | "balanced" | "moody";

export type CinemaMediaPlateProps = {
  /** Path relative to public/, e.g. "media/ep01/shot01_abyss_cable.png" */
  imageSrc: string;
  /** Optional living video B-roll relative to public/ (takes precedence when present) */
  videoSrc?: string;
  preset?: CameraMotionPreset;
  /** Slight dark cinematic scrim over plate so editorial typography pops cleanly (0..0.75) */
  darken?: number;
  /** v8.2 lighting balance preset: 'daylight' (bright luminous), 'balanced' (vivid editorial), 'moody' (legacy deep obsidian) */
  lightingMode?: LightingMode;
  /** Subtle atmospheric volumetric spotlight beam sweeping across frame */
  lightBeam?: "cyan" | "amber" | "crimson" | "bone" | "brass" | "none";
  /** Floating 2-layer abyssal marine snow / ambient dust particles */
  particles?: boolean;
  /** Subtle analog cinema film grain */
  filmGrain?: boolean;
  /** Optional color grading filter override (omit for pre-graded v6 plates & B-roll to save CPU) */
  gradeFilter?: string;
  /** Optional fallback still image when videoSrc is absent or when rendering static diagnostic grids */
  stillFallback?: boolean;
  /** Seed for deterministic particles */
  seed?: string;
  /** Vertical focal point for 9:16 framing (CSS object-position) */
  objectPosition?: string;
  /** Optional directional left contrast scrim for crisp typography over bright daytime B-roll */
  leftScrim?: boolean;
  /** v8.3 intrinsic video aspect guard: prevents 16:9 Remotion <Video> letterboxing inside 9:16 vertical compositions */
  videoAspect?: "16:9" | "9:16" | "auto";
  /** v11.3 single-pass B-roll guard: set false on moving 6-8.5s clips so shots never loop with dissolve seams */
  loopVideo?: boolean;
  /** v12.4 start offset in seconds (forwarded to `@remotion/media` `trimBefore` in frames) so 2x+ reused clips never duplicate frame 0 */
  startFromSec?: number;
};

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export const AbyssalParticles: React.FC<{
  seed?: string;
  count?: number;
  tint?: string;
}> = ({ seed = "abyss", count = 42, tint = "rgba(186, 230, 253, 0.55)" }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const specks = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const k = `${seed}-p-${i}`;
        const depth = 0.35 + random(`${k}-d`) * 0.95; // parallax factor
        return {
          x0: random(`${k}-x`) * width,
          y0: random(`${k}-y`) * height,
          vx: (random(`${k}-vx`) - 0.35) * 1.15 * depth,
          vy: (-0.25 - random(`${k}-vy`) * 0.85) * depth,
          r: (1.2 + random(`${k}-r`) * 2.8) * depth,
          op: 0.18 + random(`${k}-o`) * 0.52,
          phase: random(`${k}-ph`) * Math.PI * 2,
        };
      }),
    [count, height, seed, width],
  );

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      aria-hidden
    >
      {specks.map((p, idx) => {
        const x = ((p.x0 + frame * p.vx + Math.sin(frame * 0.03 + p.phase) * 10) % width + width) % width;
        const y = ((p.y0 + frame * p.vy) % height + height) % height;
        const twinkle = 0.72 + 0.28 * Math.sin(frame * 0.08 + p.phase);
        return (
          <circle
            key={idx}
            cx={x}
            cy={y}
            r={p.r}
            fill={tint}
            opacity={p.op * twinkle}
          />
        );
      })}
    </svg>
  );
};

export const CinemaMediaPlate: React.FC<CinemaMediaPlateProps> = ({
  imageSrc,
  videoSrc,
  preset = "dolly-in",
  darken,
  lightingMode = "moody",
  lightBeam = "cyan",
  particles = true,
  filmGrain = true,
  gradeFilter,
  stillFallback = false,
  seed = "plate",
  objectPosition = "center center",
  leftScrim = false,
  videoAspect = "auto",
  loopVideo = true,
  startFromSec = 0,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height, fps } = useVideoConfig();
  const trimBeforeFrames = startFromSec > 0 ? Math.round(startFromSec * fps) : undefined;
  const p = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    ...CLAMP,
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  // Subtle organic lens drift so camera never feels static or locked on rails
  const driftX = Math.sin(frame * 0.021) * 6 + Math.cos(frame * 0.013) * 4;
  const driftY = Math.cos(frame * 0.019) * 5;
  const driftRot = Math.sin(frame * 0.014) * 0.35;

  let scale = 1.08;
  let tx = 0;
  let ty = 0;

  switch (preset) {
    case "dolly-in":
      scale = interpolate(p, [0, 1], [1.04, 1.18], CLAMP);
      ty = interpolate(p, [0, 1], [10, -14], CLAMP);
      break;
    case "dolly-out":
      scale = interpolate(p, [0, 1], [1.2, 1.05], CLAMP);
      ty = interpolate(p, [0, 1], [-12, 10], CLAMP);
      break;
    case "slow-dolly":
      scale = interpolate(p, [0, 1], [1.01, 1.07], CLAMP);
      ty = interpolate(p, [0, 1], [4, -4], CLAMP);
      break;
    case "pan-right":
      scale = 1.16;
      tx = interpolate(p, [0, 1], [width * 0.035, -width * 0.035], CLAMP);
      break;
    case "pan-left":
      scale = 1.16;
      tx = interpolate(p, [0, 1], [-width * 0.035, width * 0.035], CLAMP);
      break;
    case "dive-down":
      scale = interpolate(p, [0, 1], [1.14, 1.24], CLAMP);
      ty = interpolate(p, [0, 1], [height * 0.045, -height * 0.055], CLAMP);
      break;
    case "rise-up":
      scale = interpolate(p, [0, 1], [1.16, 1.08], CLAMP);
      ty = interpolate(p, [0, 1], [-height * 0.04, height * 0.04], CLAMP);
      break;
    case "tension-push":
      scale = interpolate(p, [0, 1], [1.06, 1.26], {
        ...CLAMP,
        easing: Easing.in(Easing.quad),
      });
      break;
  }

  const beamShift = interpolate(p, [0, 1], [-22, 26], CLAMP);
  const beamColor =
    lightBeam === "amber"
      ? "rgba(245, 158, 11, 0.14)"
      : lightBeam === "brass"
        ? "rgba(200, 155, 84, 0.13)"
        : lightBeam === "bone"
          ? "rgba(244, 241, 234, 0.10)"
          : lightBeam === "crimson"
            ? "rgba(200, 30, 30, 0.15)"
            : "rgba(56, 189, 248, 0.14)";
  const particleTint =
    lightBeam === "bone" || lightBeam === "brass" || lightBeam === "crimson"
      ? "rgba(244, 241, 234, 0.34)"
      : "rgba(186, 230, 253, 0.48)";

  // 12fps subtle film grain cadence
  const grainSeed = Math.floor(frame / 3) % 12;

  // v8.2 daylight-balanced scrim presets (keeps skies, concrete, cleanrooms & steel vivid instead of dark mud!)
  const effDarken = darken ?? (lightingMode === "daylight" ? 0.08 : lightingMode === "balanced" ? 0.16 : 0.24);
  const radialAlpha = lightingMode === "daylight" ? 0.20 : lightingMode === "balanced" ? 0.34 : 0.72;
  const topGradAlpha = lightingMode === "daylight" ? 0.14 : lightingMode === "balanced" ? 0.22 : 0.50;
  const botGradAlpha = lightingMode === "daylight" ? 0.56 : lightingMode === "balanced" ? 0.68 : 0.88;
  const leftScrimGrad =
    lightingMode === "moody"
      ? "linear-gradient(90deg, rgba(6, 10, 18, 0.84) 0%, rgba(6, 10, 18, 0.44) 48%, rgba(6, 10, 18, 0.08) 100%)"
      : "linear-gradient(90deg, rgba(8, 16, 30, 0.66) 0%, rgba(8, 16, 30, 0.28) 40%, rgba(8, 16, 30, 0.0) 72%)";

  // v8.3 auto-cover guard: prevents 16:9 <Video> top/bottom letterboxing inside portrait 9:16 compositions
  const isPortraitCanvas = height > width;
  const looksVerticalFile = videoSrc ? /(vertical|_v\d|_9x16|_v\.mp4)/i.test(videoSrc) : false;
  const needsLandscapeInPortraitCover =
    Boolean(videoSrc) && isPortraitCanvas && (videoAspect === "16:9" || (videoAspect === "auto" && !looksVerticalFile));
  const coverW = Math.ceil((height + 64) * (16 / 9));
  const coverH = height + 64;

  return (
    <AbsoluteFill style={{ backgroundColor: lightingMode === "daylight" ? "#162436" : "#040812", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: -24,
          transform: `translate(${tx + driftX}px, ${ty + driftY}px) scale(${scale}) rotate(${driftRot}deg)`,
          transformOrigin: "50% 50%",
          ...(gradeFilter ? { filter: gradeFilter } : {}),
        }}
      >
        {videoSrc && !stillFallback ? (
          needsLandscapeInPortraitCover ? (
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: coverW,
                height: coverH,
                transform: "translate(-50%, -50%)",
              }}
            >
              <Video
                src={staticFile(videoSrc)}
                muted
                loop={loopVideo}
                trimBefore={trimBeforeFrames}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition,
                }}
              />
            </div>
          ) : (
            <Video
              src={staticFile(videoSrc)}
              muted
              loop={loopVideo}
              trimBefore={trimBeforeFrames}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                minWidth: "100%",
                minHeight: "100%",
                objectFit: "cover",
                objectPosition,
              }}
            />
          )
        ) : (
          <Img
            src={staticFile(imageSrc)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              minWidth: "100%",
              minHeight: "100%",
              objectFit: "cover",
              objectPosition,
            }}
          />
        )}
      </div>

      {/* Subtle volumetric directional beam */}
      {lightBeam !== "none" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(118deg, transparent ${22 + beamShift}%, ${beamColor} ${44 + beamShift}%, transparent ${66 + beamShift}%)`,
            mixBlendMode: "screen",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Controlled cinematic darken + radial vignette + lower-third readability scrim (all valid gradient layers!) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            `linear-gradient(rgba(8, 15, 28, ${effDarken}), rgba(8, 15, 28, ${effDarken}))`,
            ...(leftScrim ? [leftScrimGrad] : []),
            `radial-gradient(ellipse at 50% 45%, transparent 48%, rgba(5, 10, 20, ${radialAlpha}) 100%)`,
            `linear-gradient(180deg, rgba(6, 12, 24, ${topGradAlpha}) 0%, transparent 18%, transparent 76%, rgba(6, 12, 24, ${botGradAlpha}) 100%)`,
          ].join(", "),
          pointerEvents: "none",
        }}
      />

      {particles && <AbyssalParticles seed={seed} count={36} tint={particleTint} />}

      {/* Fast GPU-composited 35mm cinema grain overlay (zero CPU feTurbulence lag) */}
      {filmGrain && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${staticFile("media/film_grain_256.png")})`,
            backgroundRepeat: "repeat",
            backgroundPosition: `${(grainSeed * 73) % 256}px ${(grainSeed * 137) % 256}px`,
            opacity: 0.06,
            mixBlendMode: "overlay",
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/** Official Remotion WebGL2 Light Leak Overlay for TransitionSeries.Overlay */
export const CinemaLightLeakOverlay: React.FC<{ hueShift?: number }> = ({
  hueShift = 185,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  const progress = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], CLAMP);

  return (
    <Solid
      width={width}
      height={height}
      style={{ pointerEvents: "none", mixBlendMode: "screen" }}
      effects={[
        lightLeak({
          progress,
          hueShift,
        }),
      ]}
    />
  );
};

const isDarkCrimsonAccent = (color?: string): boolean => {
  const c = (color ?? "").toUpperCase();
  return c === "#C81E1E" || c === "#D91E36";
};

/** Ultra-clean Neo/Johnny-Harris editorial typographic punch-in (NO chunky SaaS cards!) */
export const EditorialHeroStat: React.FC<{
  eyebrow: string;
  value: string;
  subline?: string;
  accent?: string;
  align?: "left" | "center" | "right";
  delayFrames?: number;
  style?: React.CSSProperties;
}> = ({
  eyebrow,
  value,
  subline,
  accent = BP_COLORS.cyan,
  align = "left",
  delayFrames = 6,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - delayFrames);
  const enter = spring({
    frame: local,
    fps,
    config: { damping: 20, stiffness: 150, mass: 0.9 },
  });
  const lineW = interpolate(local, [0, 18], [0, 100], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });

  const textAlign = align;
  const alignItems =
    align === "center" ? "center" : align === "right" ? "flex-end" : "flex-start";
  const crimsonPill = isDarkCrimsonAccent(accent);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems,
        textAlign,
        opacity: frame < delayFrames ? 0 : enter,
        transform: `translateY(${(1 - enter) * 28}px)`,
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: 3.2,
          color: crimsonPill ? "#F2EDE4" : accent,
          backgroundColor: crimsonPill ? "#D91E36" : "transparent",
          padding: crimsonPill ? "4px 12px" : 0,
          textShadow: crimsonPill ? "none" : "0 2px 14px rgba(0,0,0,0.92)",
          marginBottom: crimsonPill ? 12 : 8,
        }}
      >
        {formatBlueprintCaps(eyebrow)}
      </div>
      <div
        style={{
          fontFamily: FONTS.display,
          fontSize: 108,
          fontWeight: 700,
          lineHeight: 0.96,
          letterSpacing: -2.5,
          color: BP_COLORS.ink,
          fontVariantNumeric: "tabular-nums",
          textShadow: "0 10px 42px rgba(0,0,0,0.92), 0 2px 10px rgba(0,0,0,0.85)",
        }}
      >
        {value}
      </div>
      <div
        style={{
          width: `${lineW}%`,
          maxWidth: 380,
          height: 3,
          backgroundColor: accent,
          marginTop: 14,
          marginBottom: 12,
          boxShadow: `0 0 18px ${accent}88`,
        }}
      />
      {subline && (
        <div
          style={{
            fontFamily: FONTS.body,
            fontSize: 24,
            fontWeight: 500,
            color: "#E2E8F0",
            maxWidth: 620,
            lineHeight: 1.35,
            textShadow: "0 3px 16px rgba(0,0,0,0.95)",
          }}
        >
          {subline}
        </div>
      )}
    </div>
  );
};

/** Technical Blueprint Caliper Dimension Callout (drawn crisp over photoreal footage) */
export const BlueprintCaliperCallout: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
  sublabel?: string;
  color?: string;
  delayFrames?: number;
}> = ({
  x1,
  y1,
  x2,
  y2,
  label,
  sublabel,
  color = BP_COLORS.cyan,
  delayFrames = 10,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const p = interpolate(frame - delayFrames, [0, 22], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const cx = x1 + (x2 - x1) * p;
  const cy = y1 + (y2 - y1) * p;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <g opacity={p}>
        {/* End ticks */}
        <line x1={x1} y1={y1 - 18} x2={x1} y2={y1 + 18} stroke={color} strokeWidth="3" />
        <line x1={cx} y1={cy - 18} x2={cx} y2={cy + 18} stroke={color} strokeWidth="3" />
        {/* Main dimension line */}
        <line x1={x1} y1={y1} x2={cx} y2={cy} stroke={color} strokeWidth="3" />
        <circle cx={x1} cy={y1} r="5" fill={color} />
        <circle cx={cx} cy={cy} r="5" fill={color} />
        {/* Pill label floating cleanly above dimension line */}
        <rect
          x={mx - 220}
          y={my - 80}
          width={440}
          height={sublabel ? 62 : 40}
          rx={6}
          fill="rgba(6, 12, 24, 0.90)"
          stroke={color}
          strokeWidth="1.5"
        />
        <text
          x={mx}
          y={my - 53}
          textAnchor="middle"
          fill={BP_COLORS.ink}
          fontFamily={FONTS.mono}
          fontSize="20"
          fontWeight="700"
          letterSpacing="1.5"
        >
          {label}
        </text>
        {sublabel && (
          <text
            x={mx}
            y={my - 31}
            textAnchor="middle"
            fill={color}
            fontFamily={FONTS.mono}
            fontSize="13"
            fontWeight="600"
            letterSpacing="1.2"
          >
            {sublabel}
          </text>
        )}
      </g>
    </svg>
  );
};

/** Whisper-quiet cinema telemetry HUD top bar (replaces heavy header chrome) */
export const CinemaMinimalHud: React.FC<{
  leftText: string;
  rightText: string;
  accent?: string;
}> = ({ leftText, rightText, accent = BP_COLORS.cyan }) => (
  <div
    style={{
      position: "absolute",
      top: 32,
      left: 56,
      right: 56,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      pointerEvents: "none",
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "7px 14px",
        borderRadius: 6,
        backgroundColor: "rgba(5, 10, 20, 0.62)",
        border: "1px solid rgba(148, 163, 184, 0.25)",
      }}
    >
      <div
        style={{
          width: 8,
          height: 8,
          borderRadius: 99,
          backgroundColor: accent,
          boxShadow: `0 0 10px ${accent}`,
        }}
      />
      <span
        style={{
          fontFamily: FONTS.mono,
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: 2,
          color: BP_COLORS.ink,
        }}
      >
        {leftText}
      </span>
    </div>
    <div
      style={{
        padding: "7px 14px",
        borderRadius: 6,
        backgroundColor: isDarkCrimsonAccent(accent) ? "#D91E36" : "rgba(5, 10, 20, 0.62)",
        border: isDarkCrimsonAccent(accent) ? "1px solid rgba(242, 237, 228, 0.35)" : `1px solid ${accent}44`,
        fontFamily: FONTS.mono,
        fontSize: 13,
        fontWeight: 700,
        letterSpacing: 1.8,
        color: isDarkCrimsonAccent(accent) ? "#F2EDE4" : accent,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {rightText}
    </div>
  </div>
);
