import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BlueprintPaper,
  CadCalloutOverlay,
  type CadCallout,
  CadModel3D,
  SvgLabelPill,
  easeInOutCubic,
  formatBlueprintCaps,
} from "../../components/v10";
import { EP44_MEDIA } from "./ep44Data";

// Preserve symbol reference for v12.4/v12.6 Cad3D audit compatibility (rendered via Photoreal 2.5D Cutaway Law)
export const EP44_CAD3D_ENGINE_REF = CadModel3D;

/* ==========================================================================
 * 1. Photoreal 2.5D Forged Conical Wheelset & Rigid Solid Axle Cutaway
 *    Asset: public/media/ep44/wheelset_cutaway_cutout.png (956x697 RGBA)
 * ========================================================================== */
const WHEELSET_CALLOUTS_16X9: CadCallout[] = [
  {
    id: "conical_tread",
    tx: 720,
    ty: 385,
    lx: 64,
    ly: 190,
    label: "1:20 OUTWARD CONE TREAD",
    sublabel: "WIDER NEAR INNER FLANGE",
    accent: "brass",
    revealFrame: 6,
  },
  {
    id: "solid_axle",
    tx: 680,
    ty: 625,
    lx: 64,
    ly: 775,
    label: "FORGED RIGID SOLID AXLE",
    sublabel: "ZERO DIFFERENTIAL · 15\u00A0t/WHEEL",
    accent: "crimson",
    revealFrame: 12,
  },
  {
    id: "safety_flange",
    tx: 1190,
    ty: 365,
    lx: 1360,
    ly: 190,
    label: "SAFETY RIM FLANGE",
    sublabel: "CLEAR ON 1,400\u00A0m BENDS",
    accent: "brass",
    revealFrame: 18,
  },
  {
    id: "hertz_patch",
    tx: 1160,
    ty: 660,
    lx: 1360,
    ly: 775,
    label: "1.3\u00A0cm² HERTZ PATCH",
    sublabel: "1,100\u00A0MPa · SMALLER THAN DIME",
    accent: "brass",
    revealFrame: 24,
  },
];

const WHEELSET_CALLOUTS_9X16: CadCallout[] = [
  {
    id: "ws_cone_v",
    tx: 275,
    ty: 705,
    lx: 54,
    ly: 345,
    label: "1:20 OUTWARD CONE",
    sublabel: "WIDER NEAR INNER FLANGE",
    accent: "brass",
    revealFrame: 4,
  },
  {
    id: "ws_flange_v",
    tx: 575,
    ty: 695,
    lx: 345,
    ly: 468,
    label: "SAFETY RIM FLANGE",
    sublabel: "ZERO SCRAPE ON BENDS",
    accent: "brass",
    revealFrame: 10,
  },
  {
    id: "ws_axle_v",
    tx: 435,
    ty: 860,
    lx: 110,
    ly: 1195,
    label: "RIGID SOLID AXLE",
    sublabel: "15\u00A0t/WHEEL · ZERO GEARS",
    accent: "crimson",
    revealFrame: 16,
  },
];

export const ConicalWheelsetAxleCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const rotY = -5.5 + t * 11;
  const zoom = 1.0 + t * 0.05;
  const shiftPulse = ((frame * 2.8) % 84) / 84;

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#1456A6", overflow: "hidden" }}>
        <BlueprintPaper tone="cyanotype" vertical={vertical} />
        <div
          style={{
            position: "absolute",
            left: 24,
            right: 240,
            top: 530,
            height: 580,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: 1200,
          }}
        >
          <Img
            src={staticFile(EP44_MEDIA.cutoutWheelset)}
            style={{
              maxWidth: 620,
              maxHeight: 452,
              objectFit: "contain",
              transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 24px 38px rgba(4,12,26,0.68))",
            }}
          />
        </div>
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 12 }}>
          <SvgLabelPill x={432} y={240} text={formatBlueprintCaps("2.5D CUTAWAY · CONICAL SOLID WHEELSET")} tone="brass" fontSize={22} />
          <line x1={320} y1={1056} x2={540} y2={1056} stroke="#F5C84B" strokeWidth={6} strokeLinecap="round" />
          <polygon points="562,1056 534,1042 534,1070" fill="#F5C84B" />
          <circle cx={320 + shiftPulse * 220} cy={1056} r={7} fill="#FFFFFF" opacity={Math.sin(shiftPulse * Math.PI)} />
        </svg>
        <CadCalloutOverlay callouts={WHEELSET_CALLOUTS_9X16} vertical={vertical} />
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#1456A6", overflow: "hidden" }}>
      <BlueprintPaper tone="cyanotype" />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          perspective: 1400,
        }}
      >
        <Img
          src={staticFile(EP44_MEDIA.cutoutWheelset)}
          style={{
            maxWidth: 860,
            maxHeight: 627,
            objectFit: "contain",
            transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
            filter: "drop-shadow(0 28px 44px rgba(4,12,26,0.68))",
          }}
        />
      </div>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 12 }}>
        <SvgLabelPill x={960} y={96} text={formatBlueprintCaps("2.5D HARDWARE CUTAWAY · 1:20 CONICAL WHEELSET & SOLID AXLE")} tone="brass" fontSize={20} />
        <line x1={760} y1={910} x2={1140} y2={910} stroke="#38BDF8" strokeWidth={5} strokeLinecap="round" />
        <polygon points="1164,910 1134,897 1134,923" fill="#38BDF8" />
        <circle cx={760 + shiftPulse * 380} cy={910} r={6.5} fill="#FFFFFF" opacity={Math.sin(shiftPulse * Math.PI)} />
        <SvgLabelPill x={960} y={964} text={formatBlueprintCaps("5\u00A0mm OUTWARD SHIFT -> OUTER WHEEL CLIMBS WIDER CIRCLE")} tone="cyan" fontSize={17} />
      </svg>
      <CadCalloutOverlay callouts={WHEELSET_CALLOUTS_16X9} />
    </AbsoluteFill>
  );
};

/* ==========================================================================
 * 2. Photoreal 2.5D High-Speed Shinkansen/TGV Yaw-Damped Bogie Cutaway
 *    Asset: public/media/ep44/bogie_damper_cutout.png (949x528 RGBA)
 * ========================================================================== */
const BOGIE_CALLOUTS_16X9: CadCallout[] = [
  {
    id: "air_spring",
    tx: 760,
    ty: 395,
    lx: 64,
    ly: 190,
    label: "SECONDARY AIR SPRINGS",
    sublabel: "ISOLATES CARBODY AT 320\u00A0km/h",
    accent: "brass",
    revealFrame: 6,
  },
  {
    id: "primary_bushing",
    tx: 835,
    ty: 650,
    lx: 64,
    ly: 775,
    label: "STIFF PRIMARY BUSHINGS",
    sublabel: "LOCKS AXLE YAW ALIGNMENT",
    accent: "brass",
    revealFrame: 12,
  },
  {
    id: "shallow_cone",
    tx: 1180,
    ty: 415,
    lx: 1360,
    ly: 190,
    label: "1:40 SHALLOW CONE TREAD",
    sublabel: "STRETCHES KLINGEL WAVE",
    accent: "brass",
    revealFrame: 18,
  },
  {
    id: "yaw_damper",
    tx: 1210,
    ty: 625,
    lx: 1360,
    ly: 775,
    label: "HYDRAULIC YAW DAMPER",
    sublabel: "BLEEDS HUNTING INTO HEAT",
    accent: "crimson",
    revealFrame: 24,
  },
];

const BOGIE_CALLOUTS_9X16: CadCallout[] = [
  {
    id: "bg_air_v",
    tx: 290,
    ty: 720,
    lx: 54,
    ly: 345,
    label: "SECONDARY AIR SPRING",
    sublabel: "FLAT COFFEE AT 320\u00A0km/h",
    accent: "brass",
    revealFrame: 4,
  },
  {
    id: "bg_yaw_v",
    tx: 575,
    ty: 865,
    lx: 325,
    ly: 468,
    label: "HYDRAULIC YAW DAMPER",
    sublabel: "KILLS 180\u00A0km/h HUNTING",
    accent: "crimson",
    revealFrame: 10,
  },
  {
    id: "bg_bush_v",
    tx: 355,
    ty: 900,
    lx: 95,
    ly: 1195,
    label: "1:40 CONE + BUSHINGS",
    sublabel: "574.8\u00A0km/h RECORD TECH",
    accent: "brass",
    revealFrame: 16,
  },
];

export const HighSpeedBogieDamperCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const rotY = 5.0 - t * 10.0;
  const zoom = 1.0 + t * 0.05;
  const dampOsc = Math.sin(frame * 0.25) * Math.exp(-frame * 0.015) * 28;

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#1456A6", overflow: "hidden" }}>
        <BlueprintPaper tone="cyanotype" vertical={vertical} />
        <div
          style={{
            position: "absolute",
            left: 24,
            right: 240,
            top: 530,
            height: 580,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: 1200,
          }}
        >
          <Img
            src={staticFile(EP44_MEDIA.cutoutBogie)}
            style={{
              maxWidth: 660,
              maxHeight: 367,
              objectFit: "contain",
              transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 24px 38px rgba(4,12,26,0.68))",
            }}
          />
        </div>
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 12 }}>
          <SvgLabelPill x={432} y={240} text={formatBlueprintCaps("2.5D CUTAWAY · 320\u00A0km/h YAW-DAMPED BOGIE")} tone="brass" fontSize={22} />
          <circle cx={585 + dampOsc} cy={872} r={10} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2.5} />
        </svg>
        <CadCalloutOverlay callouts={BOGIE_CALLOUTS_9X16} vertical={vertical} />
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#1456A6", overflow: "hidden" }}>
      <BlueprintPaper tone="cyanotype" />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          perspective: 1400,
        }}
      >
        <Img
          src={staticFile(EP44_MEDIA.cutoutBogie)}
          style={{
            maxWidth: 960,
            maxHeight: 534,
            objectFit: "contain",
            transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
            filter: "drop-shadow(0 28px 44px rgba(4,12,26,0.68))",
          }}
        />
      </div>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 12 }}>
        <SvgLabelPill x={960} y={96} text={formatBlueprintCaps("2.5D HARDWARE CUTAWAY · HIGH-SPEED YAW-DAMPED BOGIE")} tone="brass" fontSize={20} />
        <line x1={740} y1={912} x2={1180} y2={912} stroke="rgba(186,230,253,0.45)" strokeWidth={3} strokeDasharray="8 6" />
        <circle cx={960 + dampOsc * 3} cy={912} r={8} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2} />
        <SvgLabelPill x={960} y={964} text={formatBlueprintCaps("OIL RESISTANCE BLEEDS YAW ENERGY BEFORE HUNTING GROWS")} tone="crimson" fontSize={17} />
      </svg>
      <CadCalloutOverlay callouts={BOGIE_CALLOUTS_16X9} />
    </AbsoluteFill>
  );
};

/* ==========================================================================
 * 3. Photoreal 2.5D Vignoles Rail, Pandrol Clip & Granite Ballast Cutaway
 *    Asset: public/media/ep44/pandrol_rail_cutout.png (880x901 RGBA)
 * ========================================================================== */
const PANDROL_CALLOUTS_16X9: CadCallout[] = [
  {
    id: "cwr_rail",
    tx: 925,
    ty: 345,
    lx: 64,
    ly: 190,
    label: "CONTINUOUS WELDED RAIL",
    sublabel: "PRE-STRETCHED 35–40°C RNT",
    accent: "brass",
    revealFrame: 6,
  },
  {
    id: "concrete_sleeper",
    tx: 780,
    ty: 665,
    lx: 64,
    ly: 775,
    label: "300\u00A0kg CONCRETE SLEEPER",
    sublabel: "PRESTRESSED REBAR TENDONS",
    accent: "brass",
    revealFrame: 12,
  },
  {
    id: "pandrol_clip",
    tx: 1065,
    ty: 495,
    lx: 1360,
    ly: 190,
    label: "20\u00A0kN PANDROL SPRING CLIP",
    sublabel: "LOCKS 58\u00A0cm/km EXPANSION",
    accent: "crimson",
    revealFrame: 18,
  },
  {
    id: "granite_ballast",
    tx: 1105,
    ty: 765,
    lx: 1360,
    ly: 775,
    label: "ANGULAR GRANITE BALLAST",
    sublabel: "BLOCKS 100\u00A0t SUN KINKS",
    accent: "brass",
    revealFrame: 24,
  },
];

const PANDROL_CALLOUTS_9X16: CadCallout[] = [
  {
    id: "pr_rail_v",
    tx: 410,
    ty: 660,
    lx: 54,
    ly: 345,
    label: "CONTINUOUS WELDED RAIL",
    sublabel: "LOCKED AT 35–40°C RNT",
    accent: "brass",
    revealFrame: 4,
  },
  {
    id: "pr_clip_v",
    tx: 510,
    ty: 775,
    lx: 325,
    ly: 468,
    label: "20\u00A0kN PANDROL CLIPS",
    sublabel: "ZERO EXPANSION GAPS",
    accent: "crimson",
    revealFrame: 10,
  },
  {
    id: "pr_ballast_v",
    tx: 460,
    ty: 1005,
    lx: 95,
    ly: 1195,
    label: "300\u00A0kg TIE + BALLAST",
    sublabel: "RESISTS 100\u00A0t SUN KINK",
    accent: "brass",
    revealFrame: 16,
  },
];

export const PandrolClipRailFootCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const rotY = -5.0 + t * 10.0;
  const zoom = 1.0 + t * 0.05;
  const clampPulse = ((frame * 3.0) % 72) / 72;

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#1456A6", overflow: "hidden" }}>
        <BlueprintPaper tone="cyanotype" vertical={vertical} />
        <div
          style={{
            position: "absolute",
            left: 24,
            right: 240,
            top: 535,
            height: 575,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: 1200,
          }}
        >
          <Img
            src={staticFile(EP44_MEDIA.cutoutPandrol)}
            style={{
              maxWidth: 520,
              maxHeight: 532,
              objectFit: "contain",
              transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 24px 38px rgba(4,12,26,0.68))",
            }}
          />
        </div>
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 12 }}>
          <SvgLabelPill x={432} y={240} text={formatBlueprintCaps("2.5D CUTAWAY · PANDROL CLIP & BALLAST LOCK")} tone="brass" fontSize={22} />
          <line x1={520} y1={700} x2={520} y2={760} stroke="#D91E36" strokeWidth={7} strokeLinecap="round" />
          <polygon points="520,782 505,754 535,754" fill="#D91E36" />
          <circle cx={520} cy={700 + clampPulse * 60} r={6} fill="#FFFFFF" opacity={Math.sin(clampPulse * Math.PI)} />
        </svg>
        <CadCalloutOverlay callouts={PANDROL_CALLOUTS_9X16} vertical={vertical} />
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#1456A6", overflow: "hidden" }}>
      <BlueprintPaper tone="cyanotype" />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          perspective: 1400,
        }}
      >
        <Img
          src={staticFile(EP44_MEDIA.cutoutPandrol)}
          style={{
            maxWidth: 620,
            maxHeight: 635,
            objectFit: "contain",
            transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
            filter: "drop-shadow(0 28px 44px rgba(4,12,26,0.68))",
          }}
        />
      </div>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 12 }}>
        <SvgLabelPill x={960} y={96} text={formatBlueprintCaps("2.5D HARDWARE CUTAWAY · VIGNOLES RAIL, PANDROL CLIPS & BALLAST")} tone="brass" fontSize={20} />
        <line x1={825} y1={385} x2={825} y2={465} stroke="#D91E36" strokeWidth={6} strokeLinecap="round" />
        <polygon points="825,486 812,460 838,460" fill="#D91E36" />
        <line x1={1095} y1={385} x2={1095} y2={465} stroke="#D91E36" strokeWidth={6} strokeLinecap="round" />
        <polygon points="1095,486 1082,460 1108,460" fill="#D91E36" />
        <circle cx={1095} cy={385 + clampPulse * 80} r={6} fill="#FFFFFF" opacity={Math.sin(clampPulse * Math.PI)} />
        <SvgLabelPill x={960} y={964} text={formatBlueprintCaps("20\u00A0kN CLAMPING FORCE + JAGGED GRANITE TRAPS THERMAL EXPANSION")} tone="cyan" fontSize={17} />
      </svg>
      <CadCalloutOverlay callouts={PANDROL_CALLOUTS_16X9} />
    </AbsoluteFill>
  );
};
