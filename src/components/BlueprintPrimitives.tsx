import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BP_COLORS, EDITORIAL, FONTS } from "../design/tokens";
import { formatBlueprintCaps } from "./v10/siText";

export type WordCue = {
  word: string;
  startSec: number;
  endSec: number;
};

export const BlueprintGridStage: React.FC<{
  chapterCode: string;
  telemetryRight?: string;
  accentColor?: string;
  children: React.ReactNode;
}> = ({ chapterCode, telemetryRight = "DEPTH // 8,000M", accentColor = BP_COLORS.cyan, children }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isVertical = height > width;
  const gridShift = (frame * 0.22) % 80;

  return (
    <AbsoluteFill style={{ backgroundColor: BP_COLORS.bg, overflow: "hidden" }}>
      {/* Technical Drafting Blueprint Grid */}
      <svg
        width={width}
        height={height}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <pattern id="bpMinorGrid" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform={`translate(${gridShift}, ${gridShift * 0.5})`}>
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke={BP_COLORS.gridMinor} strokeWidth="1" />
          </pattern>
          <pattern id="bpMajorGrid" width="80" height="80" patternUnits="userSpaceOnUse" patternTransform={`translate(${gridShift}, ${gridShift * 0.5})`}>
            <rect width="80" height="80" fill="url(#bpMinorGrid)" />
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke={BP_COLORS.gridMajor} strokeWidth="1" />
          </pattern>
        </defs>
        <rect width={width} height={height} fill="url(#bpMajorGrid)" />
      </svg>

      {/* Subtle Studio Spotlight & Edge Vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 44%, rgba(56,189,248,0.08) 0%, rgba(11,18,32,0.18) 54%, rgba(5,9,18,0.82) 100%)",
          pointerEvents: "none",
        }}
      />

      {children}

      {/* Top Editorial Telemetry Bar */}
      <div
        style={{
          position: "absolute",
          top: isVertical ? 148 : 30,
          left: isVertical ? 60 : 64,
          right: isVertical ? 60 : 64,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          pointerEvents: "none",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: accentColor,
              boxShadow: `0 0 12px ${accentColor}`,
            }}
          />
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: isVertical ? 18 : 16,
              fontWeight: 700,
              letterSpacing: 2.2,
              color: BP_COLORS.ink,
              opacity: 0.88,
            }}
          >
            BLUEPRINT EARTH <span style={{ color: accentColor }}>//</span> {chapterCode}
          </span>
        </div>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: isVertical ? 17 : 15,
            fontWeight: 500,
            letterSpacing: 1.8,
            color: BP_COLORS.slate,
            backgroundColor: "rgba(11,18,32,0.72)",
            border: `1px solid ${BP_COLORS.panelBorder}`,
            borderRadius: 6,
            padding: "6px 12px",
          }}
        >
          {telemetryRight}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const BlueprintLogoMark: React.FC<{
  fadeOutStartFrame?: number;
  editorial?: boolean;
}> = ({ fadeOutStartFrame, editorial = false }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isVertical = height > width;
  const opacity =
    fadeOutStartFrame !== undefined
      ? interpolate(frame, [fadeOutStartFrame, fadeOutStartFrame + 16], [0.88, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0.88;

  if (opacity <= 0.01) return null;

  const ringColor = editorial ? EDITORIAL.boneWhite : BP_COLORS.cyan;
  const gridColor = editorial ? EDITORIAL.mutedStone : BP_COLORS.cyanSoft;
  const dotColor = editorial ? EDITORIAL.signalCrimson : BP_COLORS.amber;
  const textColor = editorial ? EDITORIAL.mutedStone : BP_COLORS.slate;

  return (
    <div
      style={{
        position: "absolute",
        bottom: isVertical ? 225 : 30,
        right: isVertical ? 60 : 64,
        display: "flex",
        alignItems: "center",
        gap: 10,
        opacity,
        pointerEvents: "none",
      }}
    >
      <svg width={30} height={30} viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="14" fill="rgba(9,13,20,0.82)" stroke={ringColor} strokeWidth="1.8" />
        <ellipse cx="16" cy="16" rx="7" ry="14" fill="none" stroke={gridColor} strokeWidth="1.1" opacity="0.65" />
        <line x1="2" y1="16" x2="30" y2="16" stroke={gridColor} strokeWidth="1.1" opacity="0.65" />
        <circle cx="16" cy="16" r="3" fill={dotColor} />
      </svg>
      <span
        style={{
          fontFamily: FONTS.mono,
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: 2.2,
          color: textColor,
        }}
      >
        BLUEPRINT EARTH
      </span>
    </div>
  );
};

export const ChapterTitleCard: React.FC<{
  chapterNum: string;
  title: string;
  subtitle: string;
  accentColor?: string;
}> = ({ chapterNum, title, subtitle, accentColor = BP_COLORS.cyan }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const lineW = interpolate(frame, [4, 26], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const fadeOut = interpolate(frame, [62, 82], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: 120,
        opacity: fadeOut,
        background: "radial-gradient(circle at 50% 50%, rgba(15,28,50,0.92) 0%, rgba(6,11,21,0.98) 100%)",
      }}
    >
      <div style={{ maxWidth: 1280, width: "100%", transform: `translateY(${(1 - pop) * 28}px)` }}>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 4,
            color: accentColor,
            marginBottom: 18,
          }}
        >
          CHAPTER {chapterNum}
        </div>
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 78,
            fontWeight: 700,
            lineHeight: 1.06,
            color: BP_COLORS.ink,
            letterSpacing: -1.5,
            marginBottom: 24,
          }}
        >
          {title}
        </div>
        <div
          style={{
            width: `${lineW}%`,
            height: 3,
            background: `linear-gradient(90deg, ${accentColor} 0%, rgba(56,189,248,0.08) 100%)`,
            marginBottom: 22,
          }}
        />
        <div
          style={{
            fontFamily: FONTS.body,
            fontSize: 28,
            fontWeight: 400,
            color: BP_COLORS.slate,
            lineHeight: 1.4,
          }}
        >
          {subtitle}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const KineticStatCard: React.FC<{
  label: string;
  value: string;
  detail: string;
  accentColor?: string;
  enterFrame?: number;
  style?: React.CSSProperties;
}> = ({ label, value, detail, accentColor = BP_COLORS.cyan, enterFrame = 0, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - enterFrame);
  const progress = spring({ frame: local, fps, config: { damping: 16, stiffness: 130 } });

  return (
    <div
      style={{
        backgroundColor: BP_COLORS.panel,
        border: `1.5px solid ${accentColor}66`,
        borderTop: `4px solid ${accentColor}`,
        borderRadius: 12,
        padding: "22px 26px",
        boxShadow: "0 18px 42px rgba(0,0,0,0.48)",
        opacity: frame < enterFrame ? 0 : progress,
        transform: `translateY(${(1 - progress) * 20}px)`,
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: 2,
          color: accentColor,
          marginBottom: 8,
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: FONTS.display,
          fontSize: 52,
          fontWeight: 700,
          color: BP_COLORS.ink,
          lineHeight: 1.05,
          marginBottom: 8,
        }}
      >
        {value}
      </div>
      <div style={{ fontFamily: FONTS.body, fontSize: 19, color: BP_COLORS.slate, lineHeight: 1.35 }}>
        {detail}
      </div>
    </div>
  );
};

export const DepthScaleGauge: React.FC<{
  targetDepthMeters: number;
  maxDepthMeters?: number;
  heightPx?: number;
}> = ({ targetDepthMeters, maxDepthMeters = 8500, heightPx = 700 }) => {
  const pct = Math.max(0, Math.min(1, targetDepthMeters / maxDepthMeters));
  const atm = Math.round(1 + targetDepthMeters / 10);
  const landmarks = [
    { m: 0, label: "SEA LEVEL (0m)" },
    { m: 828, label: "BURJ KHALIFA (828m)" },
    { m: 3800, label: "RMS TITANIC (3,800m)" },
    { m: 5000, label: "ABYSSAL PLAIN (5,000m)" },
    { m: 8000, label: "DEEPEST CABLES (8,000m)" },
  ];

  return (
    <div
      style={{
        position: "relative",
        width: 340,
        height: heightPx,
        backgroundColor: "rgba(7, 20, 38, 0.88)",
        border: `1.5px solid ${BP_COLORS.panelBorder}`,
        borderRadius: 14,
        padding: "20px 24px",
        boxSizing: "border-box",
      }}
    >
      <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 2, color: BP_COLORS.cyan, marginBottom: 14 }}>
        BATHYMETRIC PROFILE
      </div>
      <div style={{ position: "relative", height: heightPx - 110, width: "100%" }}>
        {/* Vertical ruler spine */}
        <div
          style={{
            position: "absolute",
            left: 18,
            top: 0,
            bottom: 0,
            width: 3,
            backgroundColor: "rgba(56, 189, 248, 0.25)",
          }}
        />
        {/* Filled active depth bar */}
        <div
          style={{
            position: "absolute",
            left: 17,
            top: 0,
            height: `${pct * 100}%`,
            width: 5,
            background: `linear-gradient(180deg, ${BP_COLORS.cyan} 0%, ${BP_COLORS.amber} 65%, ${BP_COLORS.crimson} 100%)`,
            boxShadow: `0 0 14px ${BP_COLORS.cyanGlow}`,
          }}
        />
        {landmarks.map((lm) => {
          const yPct = (lm.m / maxDepthMeters) * 100;
          const active = targetDepthMeters >= lm.m - 120;
          return (
            <div
              key={lm.m}
              style={{
                position: "absolute",
                top: `${yPct}%`,
                left: 10,
                right: 0,
                transform: "translateY(-50%)",
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 18,
                  height: 2,
                  backgroundColor: active ? BP_COLORS.amber : BP_COLORS.slate,
                }}
              />
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  fontWeight: active ? 700 : 500,
                  color: active ? BP_COLORS.ink : BP_COLORS.slate,
                }}
              >
                {lm.label}
              </span>
            </div>
          );
        })}
      </div>
      <div
        style={{
          marginTop: 12,
          paddingTop: 10,
          borderTop: `1px solid ${BP_COLORS.panelBorder}`,
          display: "flex",
          justifyContent: "space-between",
          fontFamily: FONTS.mono,
          fontSize: 16,
          fontWeight: 700,
        }}
      >
        <span style={{ color: BP_COLORS.amber }}>{Math.round(targetDepthMeters).toLocaleString()} M</span>
        <span style={{ color: BP_COLORS.crimson }}>{atm} ATM</span>
      </div>
    </div>
  );
};

export const ArchivalQuoteCard: React.FC<{
  badge: string;
  quote: string;
  attribution: string;
}> = ({ badge, quote, attribution }) => {
  const frame = useCurrentFrame();
  const bars = Array.from({ length: 24 }, (_, idx) => {
    const h = 10 + Math.abs(Math.sin(frame * 0.24 + idx * 0.65)) * 26;
    return h;
  });

  return (
    <div
      style={{
        backgroundColor: "rgba(15, 23, 42, 0.94)",
        border: `2px solid ${BP_COLORS.amber}`,
        borderRadius: 16,
        padding: "30px 36px",
        maxWidth: 920,
        boxShadow: "0 24px 64px rgba(0,0,0,0.68)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: 2.2,
            color: BP_COLORS.amber,
            backgroundColor: "rgba(245, 158, 11, 0.14)",
            border: `1px solid ${BP_COLORS.amber}`,
            borderRadius: 6,
            padding: "6px 12px",
          }}
        >
          {badge}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4, height: 38 }}>
          {bars.map((h, i) => (
            <div
              key={i}
              style={{
                width: 4,
                height: h,
                borderRadius: 2,
                backgroundColor: i % 3 === 0 ? BP_COLORS.amber : BP_COLORS.cyan,
              }}
            />
          ))}
        </div>
      </div>
      <div
        style={{
          fontFamily: FONTS.body,
          fontSize: 32,
          fontWeight: 600,
          fontStyle: "italic",
          color: BP_COLORS.ink,
          lineHeight: 1.45,
          marginBottom: 18,
        }}
      >
        “{quote}”
      </div>
      <div style={{ fontFamily: FONTS.mono, fontSize: 17, color: BP_COLORS.slate, letterSpacing: 1 }}>
        — {attribution}
      </div>
    </div>
  );
};

export const DocumentarySubtitles: React.FC<{
  words: WordCue[];
  mode?: "editorial16x9" | "karaoke9x16" | "none";
}> = ({ words, mode = "editorial16x9" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nowSec = frame / fps;

  if (mode === "none" || !words.length) return null;

  // Split overlong hyphenated compounds (e.g. "six-hundred-kilometer-per-hour") into crisp wrap-safe tokens
  const srcWords: WordCue[] = [];
  for (const w of words) {
    if (w.word.length > 14 && w.word.includes("-")) {
      const parts = w.word.split("-").filter(Boolean);
      const totalChars = Math.max(1, parts.reduce((acc, p) => acc + p.length, 0));
      const span = Math.max(0.06, w.endSec - w.startSec);
      let cur = w.startSec;
      for (const part of parts) {
        const seg = span * (part.length / totalChars);
        srcWords.push({
          word: part,
          startSec: Number(cur.toFixed(3)),
          endSec: Number((cur + seg).toFixed(3)),
        });
        cur += seg;
      }
    } else {
      srcWords.push(w);
    }
  }

  const maxChunk = mode === "karaoke9x16" ? 3 : 7;

  // v8.2 Zero-lag exact active-word lookup: switches on exact spoken startSec without +0.18s bleed
  let activeIdx = -1;
  for (let i = 0; i < srcWords.length; i++) {
    const w = srcWords[i];
    const nextStart = i + 1 < srcWords.length ? srcWords[i + 1].startSec : w.endSec + 0.35;
    const effectiveEnd = Math.min(w.endSec + 0.08, nextStart);
    if (nowSec >= w.startSec && nowSec < effectiveEnd) {
      activeIdx = i;
      break;
    }
  }
  if (activeIdx === -1) {
    // Bridge brief natural gaps (< 0.35s) strictly between spoken words without trailing into silence
    for (let i = srcWords.length - 1; i >= 0; i--) {
      if (nowSec >= srcWords[i].startSec && nowSec - srcWords[i].endSec < 0.32) {
        activeIdx = i;
        break;
      }
    }
  }
  if (activeIdx === -1) return null;

  // Punctuation & pause-aware phrase grouping (never joins end of sentence A with start of sentence B,
  // and in karaoke9x16 avoids stranding a lone 1-2 char article like "A" on the end of a chunk).
  const groups: Array<{ start: number; end: number }> = [];
  let gStart = 0;
  const danglingArticleRx = /^(?:a|an|the|to|of|in|on|at|or|by|is|up)$/i;
  for (let i = 0; i < srcWords.length; i++) {
    const len = i - gStart + 1;
    const wTxt = srcWords[i].word.trim();
    const endsSentence = /[.!?—]$/.test(wTxt);
    const nextGap = i + 1 < srcWords.length ? srcWords[i + 1].startSec - srcWords[i].endSec : 0;
    const hitPause = nextGap >= 0.36;
    const nextIsDanglingTail =
      mode === "karaoke9x16" &&
      len === maxChunk - 1 &&
      !endsSentence &&
      !hitPause &&
      i + 2 < srcWords.length &&
      danglingArticleRx.test(srcWords[i + 1].word.trim().replace(/[^a-z]/gi, ""));
    if (len >= maxChunk || nextIsDanglingTail || endsSentence || hitPause || i === srcWords.length - 1) {
      groups.push({ start: gStart, end: i + 1 });
      gStart = i + 1;
    }
  }
  const activeGroup = groups.find((g) => activeIdx >= g.start && activeIdx < g.end) ?? {
    start: Math.floor(activeIdx / maxChunk) * maxChunk,
    end: Math.min(srcWords.length, Math.floor(activeIdx / maxChunk) * maxChunk + maxChunk),
  };
  const groupStart = activeGroup.start;
  const slice = srcWords.slice(activeGroup.start, activeGroup.end);

  if (mode === "karaoke9x16") {
    return (
      <div
        style={{
          position: "absolute",
          bottom: 455,
          left: 60,
          right: 175,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(9, 15, 26, 0.78)",
            border: "1px solid rgba(244, 241, 234, 0.16)",
            borderRadius: 10,
            padding: "10px 24px",
            display: "inline-flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "8px 20px",
            textAlign: "center",
            boxShadow: "0 12px 32px rgba(0,0,0,0.45)",
          }}
        >
          {slice.map((w, idx) => {
            const isCurrent = groupStart + idx === activeIdx;
            return (
              <span
                key={`${groupStart + idx}-${w.word}`}
                style={{
                  fontFamily: FONTS.condensed,
                  fontSize: 56,
                  fontWeight: 700,
                  letterSpacing: 0.8,
                  textAlign: "center",
                  color: isCurrent ? "#E6C17A" : EDITORIAL.boneWhite,
                  textShadow: "0 3px 12px rgba(0,0,0,0.92)",
                  transform: isCurrent ? "scale(1.04)" : "scale(1)",
                }}
              >
                {formatBlueprintCaps(w.word)}
              </span>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        bottom: 44,
        left: 220,
        right: 220,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(9, 13, 20, 0.86)",
          border: "1px solid rgba(244, 241, 234, 0.18)",
          borderRadius: 6,
          padding: "10px 26px",
          display: "flex",
          gap: 8,
          flexWrap: "wrap",
          justifyContent: "center",
          boxShadow: "0 8px 28px rgba(0,0,0,0.55)",
        }}
      >
        {slice.map((w, idx) => {
          const isCurrent = groupStart + idx === activeIdx;
          return (
            <span
              key={`${groupStart + idx}-${w.word}`}
              style={{
                fontFamily: FONTS.body,
                fontSize: 27,
                fontWeight: isCurrent ? 700 : 500,
                color: isCurrent ? "#E6C17A" : EDITORIAL.boneWhite,
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
