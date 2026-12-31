import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BlueprintPaper,
  CadBlueprintEdges,
  CadModel3D,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
  V10_FONTS,
  easeInOutCubic,
} from "../../components/v10";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/* ==========================================================================
 * Shared High-Contrast Solid Dark Blueprint Callout Pill (Opaque by frame 3)
 * Guarantees razor-sharp legibility on both obsidian-lab & photoreal stages
 * (zero faint blue-on-blue fade-in artifacts).
 * ========================================================================== */
type CutawayCallout = {
  id: string;
  ax: number;
  ay: number;
  bx: number;
  by: number;
  bw: number;
  title: string;
  sublabel: string;
  accent?: "brass" | "cyan" | "crimson";
};

const CutawayCalloutLayer: React.FC<{
  callouts: CutawayCallout[];
  vertical?: boolean;
}> = ({ callouts, vertical = false }) => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [0, 4], [0.88, 1], CLAMP);
  const bh = vertical ? 84 : 74;

  return (
    <g opacity={op}>
      {callouts.map((c) => {
        const isCrimson = c.accent === "crimson";
        const isCyan = c.accent === "cyan";
        const stroke = isCrimson ? "#FFFFFF" : isCyan ? "#38BDF8" : "#F5C84B";
        const fill = isCrimson ? "#B91C2E" : "#081222";
        const subFill = isCrimson ? "#FEF08A" : isCyan ? "#BAE6FD" : "#F5C84B";
        const dotFill = isCrimson ? "#D91E36" : isCyan ? "#38BDF8" : "#F5C84B";
        // Anchor leader line to nearest horizontal edge of callout box
        const lx = c.ax < c.bx ? c.bx : c.ax > c.bx + c.bw ? c.bx + c.bw : c.bx + c.bw * 0.5;
        const ly = c.ay < c.by ? c.by : c.ay > c.by + bh ? c.by + bh : c.by + bh * 0.5;

        return (
          <g key={c.id}>
            <line
              x1={c.ax}
              y1={c.ay}
              x2={lx}
              y2={ly}
              stroke={dotFill}
              strokeWidth={vertical ? 3.2 : 2.8}
              strokeDasharray="8 6"
            />
            <circle cx={c.ax} cy={c.ay} r={vertical ? 9 : 8} fill={dotFill} stroke="#FFFFFF" strokeWidth={2.4} />
            <rect
              x={c.bx}
              y={c.by}
              width={c.bw}
              height={bh}
              rx={7}
              fill={fill}
              stroke={stroke}
              strokeWidth={2.2}
            />
            <text
              x={c.bx + 18}
              y={c.by + (vertical ? 35 : 31)}
              fill="#FFFFFF"
              fontFamily={V10_FONTS.mono}
              fontSize={vertical ? 23 : 19}
              fontWeight={800}
              letterSpacing="0.04em"
            >
              {c.title}
            </text>
            <text
              x={c.bx + 18}
              y={c.by + (vertical ? 65 : 57)}
              fill={subFill}
              fontFamily={V10_FONTS.mono}
              fontSize={vertical ? 19 : 15.5}
              fontWeight={700}
              letterSpacing="0.03em"
            >
              {c.sublabel}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/* ==========================================================================
 * 1. Photoreal 2.5D Carbon-Fiber Venturi Underfloor & Titanium Skid Plank
 *    - v12.5 Photoreal 2.5D Cutaway Law: replaces low-poly box primitives with
 *      our bespoke transparent RGBA carbon underfloor hardware specimen
 *      (`cutout_venturi_floor.png`) / cutaway (`plate_03_venturi_cutaway_25d.jpg`)
 *      on an obsidian-lab illuminated drafting table, paired with animated
 *      Bernoulli flow streamlines and solid dark high-contrast callout pills.
 * ========================================================================== */

const FLOOR_CALLOUTS_16X9_VENTURI: CutawayCallout[] = [
  {
    id: "inlet_fences",
    ax: 675,
    ay: 465,
    bx: 84,
    by: 176,
    bw: 430,
    title: "CARBON INLET FENCES",
    sublabel: "SCOOP CLEAN AIR INTO TUNNELS",
    accent: "cyan",
  },
  {
    id: "venturi_throat",
    ax: 990,
    ay: 485,
    bx: 1388,
    by: 176,
    bw: 448,
    title: "VENTURI THROAT (-ΔP)",
    sublabel: "60% OF TOTAL DOWNFORCE",
    accent: "brass",
  },
  {
    id: "titanium_plank",
    ax: 915,
    ay: 575,
    bx: 84,
    by: 816,
    bw: 448,
    title: "10 mm TITANIUM PLANK",
    sublabel: "9 mm FIA MIN · 1 mm WEAR CAP",
    accent: "crimson",
  },
  {
    id: "rear_diffuser",
    ax: 1265,
    ay: 590,
    bx: 1388,
    by: 816,
    bw: 448,
    title: "UPSWEPT DIFFUSER",
    sublabel: "SMOOTH PRESSURE RECOVERY",
    accent: "cyan",
  },
];

const FLOOR_CALLOUTS_16X9_PLANK: CutawayCallout[] = [
  {
    id: "plank_ref",
    ax: 1120,
    ay: 660,
    bx: 84,
    by: 176,
    bw: 468,
    title: "10 mm TITANIUM SKID PLANK",
    sublabel: "FIA LASER-MEASURED AFTER RACE",
    accent: "brass",
  },
  {
    id: "wear_cap",
    ax: 960,
    ay: 710,
    bx: 1368,
    by: 176,
    bw: 468,
    title: "1 mm MAX WEAR TOLERANCE",
    sublabel: "UNDER 9 mm = DISQUALIFICATION",
    accent: "crimson",
  },
  {
    id: "choke_gap",
    ax: 760,
    ay: 735,
    bx: 84,
    by: 830,
    bw: 468,
    title: "4 mm THROAT CHOKE FLOOR",
    sublabel: "TRIGGERS 6–8 Hz PORPOISING",
    accent: "cyan",
  },
  {
    id: "edge_raise",
    ax: 1380,
    ay: 685,
    bx: 1368,
    by: 830,
    bw: 468,
    title: "2023 FIA +15 mm FLOOR EDGE",
    sublabel: "BLEEDS EXCESS STALL PRESSURE",
    accent: "brass",
  },
];

const FLOOR_CALLOUTS_9X16: CutawayCallout[] = [
  {
    id: "venturi_v",
    ax: 480,
    ay: 720,
    bx: 58,
    by: 220,
    bw: 770,
    title: "SCULPTED VENTURI THROAT (-ΔP)",
    sublabel: "60% DOWNFORCE · HALF THE DRAG",
    accent: "cyan",
  },
  {
    id: "plank_v",
    ax: 520,
    ay: 845,
    bx: 58,
    by: 1185,
    bw: 770,
    title: "10 mm TITANIUM SKID PLANK",
    sublabel: "9 mm MIN · 4 mm PORPOISE CHOKE",
    accent: "crimson",
  },
];

export const F1VenturiFloorCad3D: React.FC<{
  vertical?: boolean;
  focus?: "venturi_throat" | "titanium_plank";
  showTelemetry?: boolean;
}> = ({ vertical = false, focus = "venturi_throat" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const rotY = focus === "titanium_plank" ? 4 - t * 8 : -5 + t * 10;
  const zoom = 1.0 + t * 0.06;
  const dash = -frame * 6;

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#121A26", overflow: "hidden" }}>
        <BlueprintPaper tone="obsidian-lab" vertical />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: 1200,
          }}
        >
          <Img
            src={staticFile("media/ep37/cutout_venturi_floor.png")}
            style={{
              width: 960,
              height: 560,
              objectFit: "contain",
              marginTop: -120,
              transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 28px 42px rgba(2,8,18,0.85))",
            }}
          />
        </div>
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <path
            d="M 70 810 C 300 795 560 855 980 735"
            fill="none"
            stroke="#38BDF8"
            strokeWidth={5}
            strokeDasharray="22 12"
            strokeDashoffset={dash}
          />
          <CutawayCalloutLayer callouts={FLOOR_CALLOUTS_9X16} vertical />
        </svg>
      </AbsoluteFill>
    );
  }

  const isPlank = focus === "titanium_plank";
  return (
    <AbsoluteFill style={{ backgroundColor: "#121A26", overflow: "hidden" }}>
      <BlueprintPaper tone="obsidian-lab" />

      {isPlank ? (
        <>
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `scale(${(1.06 + t * 0.07).toFixed(3)})`,
              transformOrigin: "56% 64%",
            }}
          >
            <Img
              src={staticFile("media/ep37/plate_03_venturi_cutaway_25d.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(14,22,34,0.82) 0%, rgba(14,22,34,0.12) 26%, rgba(14,22,34,0.15) 72%, rgba(14,22,34,0.86) 100%)",
            }}
          />
        </>
      ) : (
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
            src={staticFile("media/ep37/cutout_venturi_floor.png")}
            style={{
              width: 1120,
              height: 630,
              objectFit: "contain",
              transform: `rotateX(6deg) rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 30px 48px rgba(2,8,18,0.85))",
            }}
          />
        </div>
      )}

      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {/* Header Technical Strip */}
        <text
          x={84}
          y={94}
          fill={V10_COLORS.brass}
          fontFamily={V10_FONTS.mono}
          fontSize={19}
          fontWeight={800}
          letterSpacing={2}
        >
          {isPlank
            ? "2.5D HARDWARE INSPECTION · TITANIUM SKID PLANK & 1 mm FIA WEAR CAP"
            : "2.5D HARDWARE CUTAWAY · TWIN CARBON VENTURI SUCTION TUNNELS"}
        </text>
        <line x1={84} y1={112} x2={1836} y2={112} stroke="rgba(125,211,252,0.34)" strokeWidth={1.5} />

        {/* Animated Underfloor Bernoulli Streamlines */}
        <path
          d={isPlank ? "M 220 752 C 620 762 960 792 1420 704 C 1580 672 1700 638 1820 608" : "M 320 520 C 660 505 960 560 1280 540 C 1440 530 1560 490 1660 462"}
          fill="none"
          stroke="#38BDF8"
          strokeWidth={5}
          strokeDasharray="24 14"
          strokeDashoffset={dash}
        />
        <path
          d={isPlank ? "M 260 790 C 660 798 1000 822 1450 738 C 1600 708 1710 676 1830 648" : "M 340 582 C 680 572 980 622 1295 596 C 1455 582 1575 544 1675 516"}
          fill="none"
          stroke="#F5C84B"
          strokeWidth={3.2}
          strokeDasharray="18 14"
          strokeDashoffset={dash * 0.85}
        />

        <CutawayCalloutLayer callouts={isPlank ? FLOOR_CALLOUTS_16X9_PLANK : FLOOR_CALLOUTS_16X9_VENTURI} />
      </svg>
    </AbsoluteFill>
  );
};

/* ==========================================================================
 * 2. Photoreal 2.5D Multi-Element Front Wing & Outwash Vortex Stage
 *    - Built on bespoke transparent RGBA `cutout_front_wing.png` over
 *      obsidian-lab drafting grid + animated SVG outwash vortex helices +
 *      solid dark `#081222` callout boxes (zero amateur low-poly boxes).
 * ========================================================================== */

const WING_CALLOUTS_16X9: CutawayCallout[] = [
  {
    id: "slot_gaps",
    ax: 780,
    ay: 535,
    bx: 84,
    by: 176,
    bw: 438,
    title: "4-ELEMENT SLOT GAPS",
    sublabel: "RE-ENERGIZE BOUNDARY LAYER",
    accent: "cyan",
  },
  {
    id: "endplate",
    ax: 1350,
    ay: 505,
    bx: 1396,
    by: 176,
    bw: 440,
    title: "ARCHED ENDPLATES",
    sublabel: "KICK FRONT TIRE WAKE OUTWARD",
    accent: "brass",
  },
  {
    id: "nose_mount",
    ax: 960,
    ay: 445,
    bx: 84,
    by: 818,
    bw: 438,
    title: "CARBON NOSE CONE",
    sublabel: "CHANNELS CLEAN UNDERFLOOR AIR",
    accent: "crimson",
  },
  {
    id: "outwash_vortex",
    ax: 1470,
    ay: 590,
    bx: 1396,
    by: 818,
    bw: 440,
    title: "OUTWASH VORTICES",
    sublabel: "INVISIBLE AIR SKIRTS SEAL FLOOR",
    accent: "cyan",
  },
];

const WING_CALLOUTS_9X16: CutawayCallout[] = [
  {
    id: "slot_v",
    ax: 440,
    ay: 750,
    bx: 58,
    by: 220,
    bw: 770,
    title: "4-FLAP SLOT-GAP CASCADE",
    sublabel: "PREVENTS STEEP AIRFOIL STALL",
    accent: "cyan",
  },
  {
    id: "vortex_v",
    ax: 760,
    ay: 810,
    bx: 58,
    by: 1185,
    bw: 770,
    title: "OUTWASH VORTEX AIR CURTAIN",
    sublabel: "SHIELDS FLOOR FROM TIRE WAKE",
    accent: "brass",
  },
];

export const F1FrontWingVortexCad3D: React.FC<{
  vertical?: boolean;
  showTelemetry?: boolean;
}> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = easeInOutCubic(frame / Math.max(1, durationInFrames - 1));
  const rotY = -5 + t * 10;
  const zoom = 1.0 + t * 0.06;
  const dash = -frame * 6;
  const spin = frame * 7;

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#121A26", overflow: "hidden" }}>
        <BlueprintPaper tone="obsidian-lab" vertical />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: 1200,
          }}
        >
          <Img
            src={staticFile("media/ep37/cutout_front_wing.png")}
            style={{
              width: 960,
              height: 440,
              objectFit: "contain",
              marginTop: -120,
              transform: `rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
              filter: "drop-shadow(0 28px 42px rgba(2,8,18,0.85))",
            }}
          />
        </div>
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <path
            d="M 100 845 C 320 795 620 795 920 845"
            fill="none"
            stroke="#38BDF8"
            strokeWidth={5}
            strokeDasharray="22 12"
            strokeDashoffset={dash}
          />
          <CutawayCalloutLayer callouts={WING_CALLOUTS_9X16} vertical />
        </svg>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#121A26", overflow: "hidden" }}>
      <BlueprintPaper tone="obsidian-lab" />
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
          src={staticFile("media/ep37/cutout_front_wing.png")}
          style={{
            width: 1180,
            height: 520,
            objectFit: "contain",
            transform: `rotateX(5deg) rotateY(${rotY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`,
            filter: "drop-shadow(0 30px 48px rgba(2,8,18,0.88))",
          }}
        />
      </div>

      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {/* Header Technical Strip */}
        <text
          x={84}
          y={94}
          fill={V10_COLORS.brass}
          fontFamily={V10_FONTS.mono}
          fontSize={19}
          fontWeight={800}
          letterSpacing={2}
        >
          2.5D HARDWARE CUTAWAY · 4-ELEMENT FRONT WING & OUTWASH VORTEX GENERATORS
        </text>
        <line x1={84} y1={112} x2={1836} y2={112} stroke="rgba(125,211,252,0.34)" strokeWidth={1.5} />

        {/* Left & Right Animated Outwash Vortex Ribbons Trailing Off Wing Endplates */}
        <path
          d="M 415 560 C 310 530 250 615 160 585 C 125 572 105 552 88 540"
          fill="none"
          stroke="#38BDF8"
          strokeWidth={5}
          strokeDasharray="18 10"
          strokeDashoffset={dash}
        />
        <path
          d="M 1485 560 C 1585 528 1645 612 1740 582 C 1780 570 1805 552 1830 540"
          fill="none"
          stroke="#38BDF8"
          strokeWidth={5}
          strokeDasharray="18 10"
          strokeDashoffset={dash}
        />
        {[0, 1, 2].map((vi) => (
          <React.Fragment key={`vring_${vi}`}>
            <ellipse
              cx={340 - vi * 66}
              cy={565 + (vi % 2 === 0 ? -12 : 14)}
              rx={18 + vi * 7}
              ry={36 + vi * 10}
              fill="none"
              stroke={vi === 0 ? "#F5C84B" : "#38BDF8"}
              strokeWidth={3}
              strokeDasharray="14 8"
              strokeDashoffset={-spin - vi * 18}
            />
            <ellipse
              cx={1560 + vi * 66}
              cy={565 + (vi % 2 === 0 ? -12 : 14)}
              rx={18 + vi * 7}
              ry={36 + vi * 10}
              fill="none"
              stroke={vi === 0 ? "#F5C84B" : "#38BDF8"}
              strokeWidth={3}
              strokeDasharray="14 8"
              strokeDashoffset={spin + vi * 18}
            />
          </React.Fragment>
        ))}

        <CutawayCalloutLayer callouts={WING_CALLOUTS_16X9} />
      </svg>
    </AbsoluteFill>
  );
};

/* ==========================================================================
 * 3. Photoreal 2.5D Hardware Cutaway Stage (`VenturiCutaway25D`)
 *    - Built on bespoke Nano Banana `plate_03_venturi_cutaway_25d.jpg`
 *      layered with crisp animated vector streamlines and solid pills.
 * ========================================================================== */

export const VenturiCutaway25D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const zoom = interpolate(frame, [0, durationInFrames], [1.02, 1.09], CLAMP);
  const dash = -frame * 6;
  const fade = interpolate(frame, [0, 8], [0.85, 1], CLAMP);

  if (vertical) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#121A26", overflow: "hidden" }}>
        <BlueprintPaper tone="obsidian-lab" vertical />
        <div
          style={{
            position: "absolute",
            top: 340,
            left: -140,
            width: 1360,
            height: 765,
            transform: `scale(${zoom})`,
            transformOrigin: "center center",
          }}
        >
          <Img
            src={staticFile("media/ep37/plate_03_venturi_cutaway_25d.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
        <svg
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: fade }}
        >
          <path
            d="M 80 865 C 290 875 490 912 690 892 C 810 880 910 830 1015 790"
            fill="none"
            stroke="#38BDF8"
            strokeWidth={6}
            strokeDasharray="24 14"
            strokeDashoffset={dash}
          />
          <SvgLabelPill tone="cyan" x={450} y={248} text="SCULPTED CARBON VENTURI TUNNELS" fontSize={22} />
          <SvgLabelPill tone="brass" x={450} y={1185} text="10 mm TITANIUM SKID PLANK · 60% DOWNFORCE" fontSize={21} />
          <SvgHaloText x={450} y={1248} text="LOW-PRESSURE THROAT PULLS CHASSIS TO ASPHALT" fontSize={20} fill="#BAE6FD" />
        </svg>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#121A26", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoom})`,
          transformOrigin: "54% 55%",
        }}
      >
        <Img
          src={staticFile("media/ep37/plate_03_venturi_cutaway_25d.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(18,26,38,0.72) 0%, rgba(18,26,38,0.08) 24%, rgba(18,26,38,0.12) 76%, rgba(18,26,38,0.82) 100%)",
        }}
      />
      <svg
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: fade }}
      >
        <path
          d="M 240 742 C 560 748 860 788 1190 762 C 1390 746 1540 676 1730 622"
          fill="none"
          stroke="#38BDF8"
          strokeWidth={5.5}
          strokeDasharray="24 14"
          strokeDashoffset={dash}
        />
        <path
          d="M 260 780 C 580 786 880 822 1210 794 C 1410 778 1560 710 1740 660"
          fill="none"
          stroke="#F5C84B"
          strokeWidth={3.5}
          strokeDasharray="18 14"
          strokeDashoffset={dash * 0.85}
        />

        <line x1={820} y1={720} x2={520} y2={235} stroke="#38BDF8" strokeWidth={3} strokeDasharray="8 6" />
        <circle cx={820} cy={720} r={9} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={2.5} />
        <SvgLabelPill tone="cyan" x={420} y={205} text="INLET FENCES -> VENTURI THROAT" fontSize={18} />

        <line x1={1200} y1={735} x2={1450} y2={235} stroke="#F5C84B" strokeWidth={3} strokeDasharray="8 6" />
        <circle cx={1200} cy={735} r={9} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={2.5} />
        <SvgLabelPill tone="brass" x={1470} y={205} text="10 mm BRUSHED TITANIUM PLANK" fontSize={18} />

        <line x1={1545} y1={635} x2={1555} y2={890} stroke="#D91E36" strokeWidth={3} strokeDasharray="8 6" />
        <circle cx={1545} cy={635} r={9} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2.5} />
        <SvgLabelPill tone="crimson" x={1455} y={915} text="MULTI-CHANNEL REAR DIFFUSER" fontSize={18} />

        <text
          x={110}
          y={104}
          fill={V10_COLORS.brass}
          fontFamily={V10_FONTS.mono}
          fontSize={18}
          fontWeight={700}
          letterSpacing={2}
        >
          PHOTOREAL 2.5D FLOOR CUTAWAY · BERNOULLI SUCTION ARCHITECTURE
        </text>
      </svg>
    </AbsoluteFill>
  );
};

/* ==========================================================================
 * 4. Mathematical 3D Pressure-Field Reference Rig (Retains CadModel3D export
 *    for optional telemetry stages without low-poly vehicle box primitives).
 * ========================================================================== */
export const VenturiPressureFieldCad3D: React.FC<{ vertical?: boolean }> = ({ vertical = false }) => (
  <CadModel3D vertical={vertical} cameraFrom={[-2.2, 2.8, 6.2]} cameraTo={[2.0, 2.4, 5.8]} target={[0, 0, 0]} fov={34}>
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[4.6, 2.2, 16, 8]} />
      <meshStandardMaterial color="#0F2A4A" roughness={0.35} metalness={0.5} />
      <CadBlueprintEdges color="#38BDF8" />
    </mesh>
  </CadModel3D>
);
