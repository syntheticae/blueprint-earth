export { V10_COLORS, V10_BLUEPRINT_TONES, V10_STROKE, V10_GRID, V10_FONTS, V10_WORLD_LIMITS } from "./tokens";
export type { BlueprintTone } from "./tokens";
export { formatBlueprintCaps, estimateBlueprintTextWidth } from "./siText";
export type { BlueprintFontKind } from "./siText";
export { SvgLabelPill, SvgHaloText } from "./SvgPrimitives";
export type { SvgLabelPillTone, SvgLabelPillProps, SvgHaloTextProps } from "./SvgPrimitives";
export { BlueprintPaper } from "./BlueprintPaper";
export type { BlueprintPaperProps } from "./BlueprintPaper";
export { DrawOnPath } from "./DrawOnPath";
export type { DrawOnPathProps } from "./DrawOnPath";
export { DimensionLine } from "./DimensionLine";
export type { DimensionLineProps } from "./DimensionLine";
export { ForceVector } from "./ForceVector";
export type { ForceVectorProps } from "./ForceVector";
export { CalloutTag } from "./CalloutTag";
export type { CalloutTagProps } from "./CalloutTag";
export { MechanismPanel } from "./MechanismPanel";
export type { MechanismMetric, MechanismPanelProps } from "./MechanismPanel";
export { CadModel3D, CadBlueprintEdges } from "./CadModel3D";
export type { Vec3, CadModel3DProps } from "./CadModel3D";
export { CadCalloutOverlay } from "./CadCalloutOverlay";
export type { CadCallout, CadCalloutOverlayProps } from "./CadCalloutOverlay";
export {
  computeCalloutElbow,
  easeInOutCubic,
  computeCameraAtFrame,
  computeCameraTelemetry,
  projectCadPoint3D,
  clampCalloutBox,
  computeReuseStartSec,
} from "./calloutMath";
export type {
  CalloutElbow,
  CadCameraRigConfig,
  CadGroupTransform,
  ProjectedPoint2D,
  ClampedBox2D,
} from "./calloutMath";
export { clampFoleyCue, MAX_FOLEY_FRAMES, MAX_FOLEY_VOLUME, MIN_FOLEY_FADE_FRAMES } from "./foleyMath";
export type { SceneFoleyCue, NormalizedFoleyCue } from "./foleyMath";
export { CinemaAudioBedV10 } from "./CinemaAudioBedV10";
export type { CinemaAudioBedV10Props } from "./CinemaAudioBedV10";
export { SpecimenSpine } from "./SpecimenSpine";
export type { SpecimenStage, SpecimenSpineProps } from "./SpecimenSpine";
export { BlueprintMechanismBeat } from "./BlueprintMechanismBeat";
export type { BlueprintMechanismBeatProps } from "./BlueprintMechanismBeat";
export { DraftingDeskCompareBeat } from "./DraftingDeskCompareBeat";
export type { DraftingDeskCompareBeatProps } from "./DraftingDeskCompareBeat";
export { RealWorldProofBeat } from "./RealWorldProofBeat";
export type { RealWorldProofBeatProps } from "./RealWorldProofBeat";
export { ShortsParadoxHookV10 } from "./ShortsParadoxHookV10";
export type { ShortsParadoxHookV10Props } from "./ShortsParadoxHookV10";

// Re-export existing v9 3D preset stages and v11 tactile / B-roll overlay kits for convenience
export { Blueprint3DCutawayStage, Blueprint3DFieldStage } from "../v9";
export {
  BrollStickerCallout,
  BrollFloatingChart,
  BrollMarkerHighlight,
  BrollKineticStatPill,
  BlueprintMapCanvas,
  BlueprintSplitFlap,
  BlueprintMarkerAnnotate,
  StagedBlueprintChart,
  BlueprintCompareBeat,
  BlueprintSpecCard,
  BlueprintBarChart,
  BlueprintVersusBeat,
  BlueprintHeadlineReveal,
  TelemetryLabelType,
} from "../v11";
export type {
  OverlayCorner,
  BrollStickerCalloutProps,
  BrollChartBar,
  BrollFloatingChartProps,
  BrollMarkerHighlightProps,
  BrollKineticStatPillProps,
  BlueprintMapPin,
  BlueprintMapArc,
  BlueprintMapCanvasProps,
  BlueprintSplitFlapProps,
  BlueprintMarkerAnnotateProps,
  StagedChartPoint,
  StagedChartSeries,
  StagedBlueprintChartProps,
  BlueprintCompareBeatProps,
  BlueprintSpecCardProps,
  BlueprintBarRow,
  BlueprintBarChartProps,
  BlueprintVersusCardSpec,
  BlueprintVersusBeatProps,
  BlueprintHeadlineRevealProps,
  TelemetryLabelTypeProps,
} from "../v11";
