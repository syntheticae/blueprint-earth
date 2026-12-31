/**
 * Blueprint Earth v6 — 6 GPU-Fast Zero-Blur Editorial Transitions
 *
 * Replaces slow full-frame CSS blur() loops (whipPan/zoomBlur/pushThrough) with crisp
 * transform/clipPath/opacity presentations that cut software --gl=swangle render time
 * while delivering top-channel documentary visual momentum.
 */

import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { EDITORIAL } from "../../design/tokens";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export type MatchCutZoomProps = {
  /** Zoom anchor as CSS transformOrigin, e.g. "50% 50%" or "65% 42%" */
  origin?: string;
  exitScale?: number;
};

const MatchCutZoomPresentation: React.FC<
  TransitionPresentationComponentProps<MatchCutZoomProps>
> = ({ children, presentationProgress: p, presentationDirection, passedProps }) => {
  const { origin = "50% 50%", exitScale = 2.35 } = passedProps;
  const entering = presentationDirection === "entering";
  const eased = interpolate(p, [0, 1], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });

  if (!entering) {
    return (
      <AbsoluteFill
        style={{
          transformOrigin: origin,
          transform: `scale(${interpolate(eased, [0, 1], [1, exitScale], CLAMP)})`,
          opacity: interpolate(eased, [0.42, 0.72], [1, 0], CLAMP),
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill
      style={{
        transformOrigin: origin,
        transform: `scale(${interpolate(eased, [0.25, 1], [0.74, 1], CLAMP)})`,
        opacity: interpolate(eased, [0.25, 0.55], [0, 1], CLAMP),
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export function matchCutZoom(
  props: MatchCutZoomProps = {},
): TransitionPresentation<MatchCutZoomProps> {
  return { component: MatchCutZoomPresentation, props };
}

export type ShutterIrisWipeProps = {
  centerX?: string;
  centerY?: string;
};

const ShutterIrisWipePresentation: React.FC<
  TransitionPresentationComponentProps<ShutterIrisWipeProps>
> = ({ children, presentationProgress: p, presentationDirection, passedProps }) => {
  const { centerX = "50%", centerY = "50%" } = passedProps;
  const entering = presentationDirection === "entering";
  const eased = interpolate(p, [0, 1], [0, 1], { ...CLAMP, easing: Easing.bezier(0.76, 0, 0.24, 1) });

  if (!entering) {
    return (
      <AbsoluteFill style={{ transform: `scale(${interpolate(eased, [0, 1], [1, 1.04], CLAMP)})` }}>
        {children}
      </AbsoluteFill>
    );
  }
  const radius = interpolate(eased, [0, 1], [0, 125], CLAMP);
  return (
    <AbsoluteFill style={{ clipPath: `circle(${radius}% at ${centerX} ${centerY})` }}>
      {children}
    </AbsoluteFill>
  );
};

export function shutterIrisWipe(
  props: ShutterIrisWipeProps = {},
): TransitionPresentation<ShutterIrisWipeProps> {
  return { component: ShutterIrisWipePresentation, props };
}

export type ArchitecturalSplitPushProps = {
  direction?: "left" | "right" | "up" | "down";
  ruleColor?: string;
};

const ArchitecturalSplitPushPresentation: React.FC<
  TransitionPresentationComponentProps<ArchitecturalSplitPushProps>
> = ({ children, presentationProgress: p, presentationDirection, passedProps }) => {
  const { direction = "left", ruleColor = EDITORIAL.oxidizedBrass } = passedProps;
  const entering = presentationDirection === "entering";
  const eased = interpolate(p, [0, 1], [0, 1], { ...CLAMP, easing: Easing.bezier(0.72, 0, 0.22, 1) });
  const horiz = direction === "left" || direction === "right";
  const sign = direction === "left" || direction === "up" ? -1 : 1;
  const pct = entering ? (1 - eased) * -100 * sign : eased * 100 * sign;

  return (
    <AbsoluteFill
      style={{
        transform: horiz ? `translate3d(${pct}%, 0, 0)` : `translate3d(0, ${pct}%, 0)`,
        boxShadow: entering ? `${sign * -3}px 0 0 ${ruleColor}` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export function architecturalSplitPush(
  props: ArchitecturalSplitPushProps = {},
): TransitionPresentation<ArchitecturalSplitPushProps> {
  return { component: ArchitecturalSplitPushPresentation, props };
}

export type HardBeatFlashCutProps = {
  flashColor?: string;
};

const HardBeatFlashCutPresentation: React.FC<
  TransitionPresentationComponentProps<HardBeatFlashCutProps>
> = ({ children, presentationProgress: p, presentationDirection, passedProps }) => {
  const { flashColor = EDITORIAL.obsidian } = passedProps;
  const entering = presentationDirection === "entering";
  const cutPassed = p >= 0.48;
  const flashOpacity = p > 0.36 && p < 0.64 ? 1 - Math.abs(p - 0.5) / 0.14 : 0;

  return (
    <AbsoluteFill style={{ opacity: entering ? (cutPassed ? 1 : 0) : cutPassed ? 0 : 1 }}>
      {children}
      {entering && flashOpacity > 0 && (
        <AbsoluteFill style={{ backgroundColor: flashColor, opacity: flashOpacity * 0.85, pointerEvents: "none" }} />
      )}
    </AbsoluteFill>
  );
};

export function hardBeatFlashCut(
  props: HardBeatFlashCutProps = {},
): TransitionPresentation<HardBeatFlashCutProps> {
  return { component: HardBeatFlashCutPresentation, props };
}

export type BlueprintFoldRevealProps = {
  axis?: "Y" | "X";
};

const BlueprintFoldRevealPresentation: React.FC<
  TransitionPresentationComponentProps<BlueprintFoldRevealProps>
> = ({ children, presentationProgress: p, presentationDirection, passedProps }) => {
  const { axis = "Y" } = passedProps;
  const entering = presentationDirection === "entering";
  const eased = interpolate(p, [0, 1], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });

  if (!entering) {
    const deg = interpolate(eased, [0, 0.55], [0, -88], CLAMP);
    return (
      <AbsoluteFill
        style={{
          perspective: 1800,
          transformOrigin: axis === "Y" ? "0% 50%" : "50% 0%",
          transform: `perspective(1800px) rotate${axis}(${deg}deg)`,
          opacity: eased < 0.55 ? 1 : 0,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }
  const deg = interpolate(eased, [0.42, 1], [88, 0], CLAMP);
  return (
    <AbsoluteFill
      style={{
        transformOrigin: axis === "Y" ? "100% 50%" : "50% 100%",
        transform: `perspective(1800px) rotate${axis}(${deg}deg)`,
        opacity: eased > 0.42 ? 1 : 0,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export function blueprintFoldReveal(
  props: BlueprintFoldRevealProps = {},
): TransitionPresentation<BlueprintFoldRevealProps> {
  return { component: BlueprintFoldRevealPresentation, props };
}

export type DirectionalMaskSweepProps = {
  slantPct?: number;
};

const DirectionalMaskSweepPresentation: React.FC<
  TransitionPresentationComponentProps<DirectionalMaskSweepProps>
> = ({ children, presentationProgress: p, presentationDirection, passedProps }) => {
  const { slantPct = 14 } = passedProps;
  const entering = presentationDirection === "entering";
  const eased = interpolate(p, [0, 1], [0, 1], { ...CLAMP, easing: Easing.bezier(0.76, 0, 0.24, 1) });

  if (!entering) {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }
  const lead = interpolate(eased, [0, 1], [-slantPct, 100 + slantPct], CLAMP);
  const topX = Math.max(0, Math.min(100, lead));
  const botX = Math.max(0, Math.min(100, lead - slantPct));
  return (
    <AbsoluteFill style={{ clipPath: `polygon(0% 0%, ${topX}% 0%, ${botX}% 100%, 0% 100%)` }}>
      {children}
    </AbsoluteFill>
  );
};

export function directionalMaskSweep(
  props: DirectionalMaskSweepProps = {},
): TransitionPresentation<DirectionalMaskSweepProps> {
  return { component: DirectionalMaskSweepPresentation, props };
}

export type WhipPanSlideProps = {
  direction?: "left" | "right" | "up" | "down";
};

const WhipPanSlidePresentation: React.FC<
  TransitionPresentationComponentProps<WhipPanSlideProps>
> = ({ children, presentationProgress: p, presentationDirection, passedProps }) => {
  const { direction = "left" } = passedProps;
  const entering = presentationDirection === "entering";
  // Exponential whip acceleration in the middle with snappy landing (zero CSS blur!)
  const eased = interpolate(p, [0, 1], [0, 1], { ...CLAMP, easing: Easing.bezier(0.85, 0, 0.15, 1) });
  const horiz = direction === "left" || direction === "right";
  const sign = direction === "left" || direction === "up" ? -1 : 1;
  const offsetPct = entering ? (1 - eased) * -100 * sign : eased * 100 * sign;
  const stretch = 1 + Math.sin(eased * Math.PI) * 0.04;

  return (
    <AbsoluteFill
      style={{
        transform: horiz
          ? `translate3d(${offsetPct}%, 0, 0) scaleX(${stretch.toFixed(4)})`
          : `translate3d(0, ${offsetPct}%, 0) scaleY(${stretch.toFixed(4)})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export function whipPanSlide(
  props: WhipPanSlideProps = {},
): TransitionPresentation<WhipPanSlideProps> {
  return { component: WhipPanSlidePresentation, props };
}

export type SplitShutterRevealProps = {
  axis?: "horizontal" | "vertical";
};

const SplitShutterRevealPresentation: React.FC<
  TransitionPresentationComponentProps<SplitShutterRevealProps>
> = ({ children, presentationProgress: p, presentationDirection, passedProps }) => {
  const { axis = "horizontal" } = passedProps;
  const entering = presentationDirection === "entering";
  const eased = interpolate(p, [0, 1], [0, 1], { ...CLAMP, easing: Easing.bezier(0.76, 0, 0.24, 1) });

  if (!entering) {
    return (
      <AbsoluteFill style={{ transform: `scale(${interpolate(eased, [0, 1], [1, 1.03], CLAMP)})` }}>
        {children}
      </AbsoluteFill>
    );
  }
  const insetPct = interpolate(eased, [0, 1], [50, 0], CLAMP);
  const clipPath =
    axis === "horizontal"
      ? `inset(0% ${insetPct.toFixed(2)}% 0% ${insetPct.toFixed(2)}%)`
      : `inset(${insetPct.toFixed(2)}% 0% ${insetPct.toFixed(2)}% 0%)`;
  return <AbsoluteFill style={{ clipPath }}>{children}</AbsoluteFill>;
};

export function splitShutterReveal(
  props: SplitShutterRevealProps = {},
): TransitionPresentation<SplitShutterRevealProps> {
  return { component: SplitShutterRevealPresentation, props };
}

