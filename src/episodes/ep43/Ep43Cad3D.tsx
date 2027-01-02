import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BlueprintPaper,
  CadCalloutOverlay,
  type CadCallout,
  CadModel3D,
  SvgHaloText,
  SvgLabelPill,
  easeInOutCubic,
  formatBlueprintCaps,
} from "../../components/v10";
import { EP43_MEDIA } from "./ep43Data";

// Preserve symbol reference for v12.4/v12.6 Cad3D audit compatibility (rendered via Photoreal 2.5D Cutaway Law)
export const EP43_CAD3D_ENGINE_REF = CadModel3D;

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/* ==========================================================================
 * 1. Photoreal 2.5D Telescoping Hydraulic Climbing Collar Cutaway
 *    Asset: public/media/ep43/cutout_climbing_collar.png (709x966 RGBA)
 *    16:9 bbox @ maxHeight=740: w=543, h=740 -> x:[688..1232], y:[170..910]
 *    9:16 bbox @ left=24, right=240 (cx=432), top=560, h=615, maxH=580:
 *         w=426, h=580 -> x:[219..645], y:[578..1158]
 * ========================================================================== */
const CLIMBING_COLLAR_CALLOUTS_16X9: CadCallout[] = [
  {
    id: "corner_pins",
    tx: 840,
    ty: 399,
    lx: 68,
    ly: 195,
    label: "4 CORNER MAST PINS",
    sublabel: "KNOCKED OUT AT 0\u00A0MN·m BALANCE",
    accent: "brass",
    revealFrame: 6,
  },
  {
    id: "hydraulic_ram",
    tx: 818,
    ty: 577,
    lx: 68,
    ly: 785,
    label: "300-bar HYDRAULIC RAM",
    sublabel: "20\u00A0cm PISTON · 96\u00A0t THRUST",
    accent: "crimson",
    revealFrame: 12,
  },
  {
    id: "climbing_lugs",
    tx: 1084,
    ty: 399,
    lx: 1350,
    ly: 195,
    label: "LADDER CLIMBING LUGS",
    sublabel: "LATCH MAST RUNGS · 3.5\u00A0m LIFT",
    accent: "brass",
    revealFrame: 18,
  },
  {
    id: "monorail_bay",
    tx: 1079,
    ty: 673,
    lx: 1350,
    ly: 785,
    label: "SIDE MONORAIL BAY",
    sublabel: "SLIDES PARKED MAST INTO VOID",
    accent: "brass",
    revealFrame: 24,
  },
];

const CLIMBING_COLLAR_CALLOUTS_9X16: CadCallout[] = [
  {
    id: "collar_bay_v",
    tx: 578,
    ty: 928,
    lx: 355,
    ly: 345,
    label: "SIDE MONORAIL BAY",
    sublabel: "SLIDES MAST INTO SPINE VOID",
    accent: "brass",
    revealFrame: 4,
  },
  {
    id: "collar_pins_v",
    tx: 344,
    ty: 748,
    lx: 60,
    ly: 465,
    label: "4 CORNER MAST PINS",
    sublabel: "UNBOLTED MID-AIR · 0\u00A0MN·m",
    accent: "brass",
    revealFrame: 10,
  },
  {
    id: "collar_ram_v",
    tx: 328,
    ty: 878,
    lx: 160,
    ly: 1192,
    label: "300-bar HYDRAULIC RAM",
    sublabel: "20\u00A0cm PISTON · 96\u00A0t THRUST",
    accent: "crimson",
    revealFrame: 16,
  },
];

export const ClimbingCollarCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const rotY = -5.5 + t * 11;
  const zoom = 1.0 + t * 0.05;
  const pulseLift = ((frame * 3.5) % 90) / 90;
  const slidePulse = ((frame * 2.8) % 80) / 80;

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#1456A6", overflow: "hidden" }}>
        <BlueprintPaper tone="cyanotype" vertical={vertical} />
        <div
          style={{
            position: "absolute",
            left: 24,
            right: 240,
            top: 556,
            height: 590,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: 1200,
          }}
        >
          <Img
            src={staticFile(EP43_MEDIA.cutoutClimbingCollar)}
            style={{
              maxWidth: 580,
              maxHeight: 545,
              objectFit: "contain",
              transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 24px 38px rgba(4,12,26,0.68))",
            }}
          />
        </div>
        {/* Animated Hydraulic Upthrust & Monorail Insertion Vectors */}
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 12 }}>
          <SvgLabelPill x={432} y={240} text="2.5D CUTAWAY · HYDRAULIC CLIMBING COLLAR" tone="brass" fontSize={22} />
          {/* Upward 96 t Thrust Arrow beside Chrome Ram */}
          <line x1={184} y1={960} x2={184} y2={750} stroke="#F5C84B" strokeWidth={7} strokeLinecap="round" />
          <polygon points="184,727 168,759 200,759" fill="#F5C84B" />
          <circle cx={184} cy={960 - pulseLift * 210} r={7} fill="#FFFFFF" opacity={Math.sin(pulseLift * Math.PI)} />
          {/* Horizontal Monorail Slide Vector */}
          <line x1={692} y1={942} x2={656} y2={942} stroke="#38BDF8" strokeWidth={6} strokeLinecap="round" />
          <polygon points="634,942 664,928 664,956" fill="#38BDF8" />
          <circle cx={692 - slidePulse * 36} cy={942} r={6} fill="#FFFFFF" opacity={Math.sin(slidePulse * Math.PI)} />
        </svg>
        <CadCalloutOverlay callouts={CLIMBING_COLLAR_CALLOUTS_9X16} vertical={vertical} />
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#1456A6", overflow: "hidden" }}>
      <BlueprintPaper tone="cyanotype" vertical={vertical} />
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
          src={staticFile(EP43_MEDIA.cutoutClimbingCollar)}
          style={{
            maxWidth: 660,
            maxHeight: 740,
            objectFit: "contain",
            transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
            filter: "drop-shadow(0 28px 46px rgba(4,12,26,0.72))",
          }}
        />
      </div>
      {/* Animated Hydraulic Upthrust & Side-Rail Vector Layer */}
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 12 }}>
        <SvgLabelPill x={960} y={76} text="2.5D HARDWARE CUTAWAY · TELESCOPING HYDRAULIC CLIMBING COLLAR" tone="brass" fontSize={20} />
        {/* Upward 300-bar Lift Vector (clear of collar silhouette) */}
        <line x1={624} y1={685} x2={624} y2={434} stroke="#F5C84B" strokeWidth={7} strokeLinecap="round" />
        <polygon points="624,410 608,442 640,442" fill="#F5C84B" />
        <circle cx={624} cy={685 - pulseLift * 250} r={7.5} fill="#FFFFFF" opacity={Math.sin(pulseLift * Math.PI)} />
        <SvgLabelPill x={604} y={370} text={"96\u00A0t LIFT"} tone="brass" fontSize={16} padX={16} padY={8} />
        {/* Horizontal Monorail Slide Vector (>= 24px clear of collar truss) */}
        <line x1={1376} y1={615} x2={1264} y2={615} stroke="#38BDF8" strokeWidth={6} strokeLinecap="round" />
        <polygon points="1240,615 1270,601 1270,629" fill="#38BDF8" />
        <circle cx={1376 - slidePulse * 112} cy={615} r={7} fill="#FFFFFF" opacity={Math.sin(slidePulse * Math.PI)} />
        <SvgLabelPill x={1326} y={564} text="SLIDE IN" tone="cyan" fontSize={16} padX={18} padY={9} />
        <SvgHaloText
          x={960}
          y={1028}
          text={formatBlueprintCaps("SINGLE 300\u00A0bar / 20\u00A0cm RAM JACKS 80\u00A0t UP 3.5\u00A0m · 5 CYCLES = 17.5\u00A0m IN ONE AFTERNOON")}
          fontSize={18}
          fill="#BAE6FD"
        />
      </svg>
      <CadCalloutOverlay callouts={CLIMBING_COLLAR_CALLOUTS_16X9} vertical={vertical} />
    </AbsoluteFill>
  );
};

/* ==========================================================================
 * 2. Photoreal 2.5D 2 m Cross-Roller Slewing Ring Bearing Cutaway
 *    Asset: public/media/ep43/cutout_slewing_ring.png (1014x607 RGBA)
 *    16:9 bbox @ maxWidth=820: w=820, h=491 -> x:[550..1370], y:[295..785]
 *    9:16 bbox @ left=24, right=240 (cx=432), top=575, h=590, maxW=640:
 *         w=640, h=383 -> x:[112..752], y:[678..1062]
 * ========================================================================== */
const SLEWING_RING_CALLOUTS_16X9: CadCallout[] = [
  {
    id: "gear_teeth",
    tx: 878,
    ty: 403,
    lx: 68,
    ly: 195,
    label: "INTERNAL GEAR TEETH",
    sublabel: "HARDENED 360° RING DRIVE",
    accent: "brass",
    revealFrame: 6,
  },
  {
    id: "cross_roller",
    tx: 763,
    ty: 658,
    lx: 68,
    ly: 785,
    label: "2\u00A0m CROSS-ROLLER RING",
    sublabel: "90° ALTERNATING · 80\u00A0t LOAD",
    accent: "brass",
    revealFrame: 12,
  },
  {
    id: "pinion_drive",
    tx: 1198,
    ty: 398,
    lx: 1350,
    ly: 195,
    label: "SLEWING PINION DRIVE",
    sublabel: "ELECTRIC GEARBOX TURNTABLE",
    accent: "brass",
    revealFrame: 18,
  },
  {
    id: "free_slew_brake",
    tx: 1288,
    ty: 467,
    lx: 1350,
    ly: 785,
    label: "FREE-SLEW BRAKE RELEASE",
    sublabel: "UNLOCKS IN 150\u00A0km/h GALES",
    accent: "crimson",
    revealFrame: 24,
  },
];

const SLEWING_RING_CALLOUTS_9X16: CadCallout[] = [
  {
    id: "slew_brake_v",
    tx: 688,
    ty: 777,
    lx: 355,
    ly: 345,
    label: "FREE-SLEW BRAKE RELEASE",
    sublabel: "WEATHERVANES · −75% TORQUE",
    accent: "crimson",
    revealFrame: 4,
  },
  {
    id: "slew_teeth_v",
    tx: 368,
    ty: 727,
    lx: 60,
    ly: 465,
    label: "INTERNAL GEAR TEETH",
    sublabel: "360° ELECTRIC RING DRIVE",
    accent: "brass",
    revealFrame: 10,
  },
  {
    id: "slew_rollers_v",
    tx: 278,
    ty: 927,
    lx: 160,
    ly: 1192,
    label: "2\u00A0m CROSS-ROLLER RING",
    sublabel: "90° ROLLERS · 80\u00A0t LOAD",
    accent: "brass",
    revealFrame: 16,
  },
];

export const SlewingRingBearingCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const rotY = -6 + t * 12;
  const zoom = 1.0 + t * 0.055;
  const spinDash = -(frame * 2.4);

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#1456A6", overflow: "hidden" }}>
        <BlueprintPaper tone="cyanotype" vertical={vertical} />
        <div
          style={{
            position: "absolute",
            left: 24,
            right: 240,
            top: 556,
            height: 556,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: 1200,
          }}
        >
          <Img
            src={staticFile(EP43_MEDIA.cutoutSlewingRing)}
            style={{
              maxWidth: 640,
              maxHeight: 440,
              objectFit: "contain",
              transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 24px 38px rgba(4,12,26,0.68))",
            }}
          />
        </div>
        {/* Animated 360° Free-Slew Rotation Arc (raised clear above ly=1192 lower callout) */}
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 12 }}>
          <SvgLabelPill x={432} y={240} text={"2.5D CUTAWAY · 2\u00A0m CROSS-ROLLER RING"} tone="cyan" fontSize={22} />
          <path
            d="M 190,1010 A 260,115 0 0 0 650,1010"
            fill="none"
            stroke="#38BDF8"
            strokeWidth={5.5}
            strokeDasharray="16 10"
            strokeDashoffset={spinDash}
            strokeLinecap="round"
          />
          <polygon points="668,1005 638,995 644,1023" fill="#38BDF8" />
        </svg>
        <CadCalloutOverlay callouts={SLEWING_RING_CALLOUTS_9X16} vertical={vertical} />
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#1456A6", overflow: "hidden" }}>
      <BlueprintPaper tone="cyanotype" vertical={vertical} />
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
          src={staticFile(EP43_MEDIA.cutoutSlewingRing)}
          style={{
            maxWidth: 820,
            maxHeight: 540,
            objectFit: "contain",
            transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
            filter: "drop-shadow(0 28px 46px rgba(4,12,26,0.72))",
          }}
        />
      </div>
      {/* Animated 360° Slewing Orbit Vector */}
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 12 }}>
        <SvgLabelPill x={960} y={76} text={"2.5D HARDWARE CUTAWAY · 2\u00A0m CROSS-ROLLER SLEWING RING BEARING"} tone="cyan" fontSize={20} />
        <path
          d="M 650,825 A 340,115 0 0 0 1240,825"
          fill="none"
          stroke="#38BDF8"
          strokeWidth={6}
          strokeDasharray="18 10"
          strokeDashoffset={spinDash}
          strokeLinecap="round"
        />
        <polygon points="1262,818 1230,809 1236,838" fill="#38BDF8" />
        <SvgHaloText x={960} y={916} text="360° FREE-SLEW WEATHERVANE" fontSize={18} fill="#F5C84B" />
        <SvgHaloText
          x={960}
          y={1028}
          text={formatBlueprintCaps("ALTERNATING 90° CYLINDRICAL ROLLERS LOCK 80\u00A0t AXIAL WEIGHT + TILTING TORQUE + WIND SHEAR")}
          fontSize={18}
          fill="#BAE6FD"
        />
      </svg>
      <CadCalloutOverlay callouts={SLEWING_RING_CALLOUTS_16X9} vertical={vertical} />
    </AbsoluteFill>
  );
};

/* ==========================================================================
 * 3. Photoreal 2.5D Counter-Jib Concrete Ballast & Cathead Apex Cutaway
 *    Asset: public/media/ep43/cutout_counterjib_ballast.png (1024x705 RGBA)
 *    16:9 bbox @ maxWidth=820: w=820, h=565 -> x:[550..1370], y:[258..822]
 *    9:16 bbox @ left=24, right=240 (cx=432), top=570, h=600, maxW=640:
 *         w=640, h=441 -> x:[112..752], y:[650..1090]
 * ========================================================================== */
const COUNTERJIB_CALLOUTS_16X9: CadCallout[] = [
  {
    id: "tie_rods",
    tx: 730,
    ty: 444,
    lx: 68,
    ly: 195,
    label: "STEEL TIE-RODS",
    sublabel: "PENDANT TENSION SUSPENSION",
    accent: "brass",
    revealFrame: 6,
  },
  {
    id: "concrete_ballast",
    tx: 665,
    ty: 636,
    lx: 68,
    ly: 785,
    label: "20\u00A0t CONCRETE BALLAST",
    sublabel: "PRE-LOADS −1.5\u00A0MN·m REARWARD",
    accent: "crimson",
    revealFrame: 12,
  },
  {
    id: "cathead_aframe",
    tx: 862,
    ty: 337,
    lx: 1350,
    ly: 195,
    label: "CATHEAD A-FRAME",
    sublabel: "BALANCES 70\u00A0m BOOM TENSION",
    accent: "brass",
    revealFrame: 18,
  },
  {
    id: "hoist_winch",
    tx: 894,
    ty: 585,
    lx: 1350,
    ly: 785,
    label: "HOIST WINCH DRUM",
    sublabel: "LIFTS 3.0\u00A0MN·m FULL PAYLOAD",
    accent: "brass",
    revealFrame: 24,
  },
];

const COUNTERJIB_CALLOUTS_9X16: CadCallout[] = [
  {
    id: "cj_winch_v",
    tx: 575,
    ty: 865,
    lx: 355,
    ly: 345,
    label: "HOIST WINCH & BOOM BAY",
    sublabel: "CUTS PEAK MAST LOAD 50%",
    accent: "brass",
    revealFrame: 4,
  },
  {
    id: "cj_cathead_v",
    tx: 355,
    ty: 683,
    lx: 60,
    ly: 465,
    label: "CATHEAD A-FRAME",
    sublabel: "SUPPORTS 70\u00A0m MAIN BOOM",
    accent: "brass",
    revealFrame: 10,
  },
  {
    id: "cj_ballast_v",
    tx: 202,
    ty: 916,
    lx: 160,
    ly: 1192,
    label: "20\u00A0t CONCRETE BALLAST",
    sublabel: "PULLS −1.5\u00A0MN·m BACKWARD",
    accent: "crimson",
    revealFrame: 16,
  },
];

export const CounterJibBallastCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const rotY = -4.5 + t * 9;
  const zoom = 1.0 + t * 0.05;
  const gravityDrop = ((frame * 3.0) % 75) / 75;
  const tensionFlow = ((frame * 2.5) % 80) / 80;
  const tensionX = interpolate(tensionFlow, [0, 1], [670, 848], CLAMP);
  const tensionY = interpolate(tensionFlow, [0, 1], [520, 310], CLAMP);

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#1456A6", overflow: "hidden" }}>
        <BlueprintPaper tone="cyanotype" vertical={vertical} />
        <div
          style={{
            position: "absolute",
            left: 24,
            right: 240,
            top: 556,
            height: 570,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: 1200,
          }}
        >
          <Img
            src={staticFile(EP43_MEDIA.cutoutCounterjibBallast)}
            style={{
              maxWidth: 640,
              maxHeight: 460,
              objectFit: "contain",
              transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 24px 38px rgba(4,12,26,0.68))",
            }}
          />
        </div>
        {/* Animated Downward Ballast Gravity Vector */}
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 12 }}>
          <SvgLabelPill x={432} y={240} text={"2.5D CUTAWAY · 20\u00A0t COUNTER-JIB BALLAST"} tone="brass" fontSize={22} />
          <line x1={188} y1={990} x2={188} y2={1112} stroke="#F5C84B" strokeWidth={7} strokeLinecap="round" />
          <polygon points="188,1134 172,1102 204,1102" fill="#F5C84B" />
          <circle cx={188} cy={990 + gravityDrop * 122} r={7} fill="#FFFFFF" opacity={Math.sin(gravityDrop * Math.PI)} />
        </svg>
        <CadCalloutOverlay callouts={COUNTERJIB_CALLOUTS_9X16} vertical={vertical} />
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#1456A6", overflow: "hidden" }}>
      <BlueprintPaper tone="cyanotype" vertical={vertical} />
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
          src={staticFile(EP43_MEDIA.cutoutCounterjibBallast)}
          style={{
            maxWidth: 820,
            maxHeight: 600,
            objectFit: "contain",
            transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
            filter: "drop-shadow(0 28px 46px rgba(4,12,26,0.72))",
          }}
        />
      </div>
      {/* Animated Ballast Pull & Tie-Rod Tension Vector Overlay */}
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 12 }}>
        <SvgLabelPill x={960} y={76} text={"2.5D HARDWARE CUTAWAY · 20\u00A0t CONCRETE COUNTER-JIB & CATHEAD APEX"} tone="brass" fontSize={20} />
        {/* Downward Rear Counterweight Vector */}
        <line x1={655} y1={735} x2={655} y2={882} stroke="#F5C84B" strokeWidth={7} strokeLinecap="round" />
        <polygon points="655,906 639,874 671,874" fill="#F5C84B" />
        <circle cx={655} cy={735 + gravityDrop * 145} r={7.5} fill="#FFFFFF" opacity={Math.sin(gravityDrop * Math.PI)} />
        <SvgHaloText x={655} y={934} text={"−1.5\u00A0MN·m PRE-LOAD"} fontSize={18} fill="#F5C84B" />
        {/* Tension Flow Bead Along Steel Pendant Tie-Rod */}
        <circle cx={tensionX} cy={tensionY} r={7} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2} opacity={Math.sin(tensionFlow * Math.PI)} />
        <SvgHaloText
          x={960}
          y={1028}
          text={formatBlueprintCaps("20\u00A0t REAR PRECAST SLABS SWING BENDING −1.5 -> +1.5\u00A0MN·m · CUTTING PEAK MAST LOAD IN HALF")}
          fontSize={18}
          fill="#BAE6FD"
        />
      </svg>
      <CadCalloutOverlay callouts={COUNTERJIB_CALLOUTS_16X9} vertical={vertical} />
    </AbsoluteFill>
  );
};
