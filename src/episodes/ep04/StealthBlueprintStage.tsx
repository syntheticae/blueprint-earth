import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL, FONTS } from "../../design/tokens";
import {
  CameraKeyframe,
  ContinuousCameraStage,
  FlowStream,
  ForceVectorOverlay,
} from "../../components/v6";

export type StealthBlueprintMode = "edge-alignment" | "tailless-fbw";

/**
 * EP04 Continuous World Camera Stage.
 * - 16:9 uses a 4200x2200 unified Blueprint Navy architectural drafting table.
 * - 9:16 uses a dedicated portrait-safe ContinuousCameraStage canvas (1600x2200) keeping every
 *   schematic card, callout, and wingtip drag-rudder strictly clear of the 175px Reels right rail
 *   and bottom karaoke subtitle zone.
 */
export const StealthBlueprintStage: React.FC<{
  mode: StealthBlueprintMode;
  vertical?: boolean;
}> = ({ mode, vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const d = Math.max(90, durationInFrames);

  // Live 40 Hz micro-actuation oscillation on wingtip clamshell split drag-rudders
  const leftSplitOpen = 14 + Math.sin(frame * 0.24) * 10;
  const rightSplitOpen = 14 + Math.cos(frame * 0.24) * 9;

  if (vertical) {
    // Portrait-safe ContinuousCameraStage world (1600x2200):
    // Viewport is 1080x1920 with right safe rail >= 175px (safe x in viewport: [68..905], center ~486).
    // Box spans wx=[430..1190] (center 810), so fx=[865..905] at zoom=[0.90..0.96] keeps sx strictly inside [72..865]!
    const vertKeyframes: CameraKeyframe[] = [
      { frame: 0, fx: 882, fy: 1095, zoom: 0.92 },
      { frame: Math.round(d * 0.35), fx: 868, fy: 1082, zoom: 0.96 },
      { frame: Math.round(d * 0.7), fx: 902, fy: 1108, zoom: 0.96 },
      { frame: d, fx: 882, fy: 1095, zoom: 0.93 },
    ];

    return (
      <AbsoluteFill style={{ backgroundColor: EDITORIAL.blueprintNavy }}>
        <ContinuousCameraStage
          worldWidth={1600}
          worldHeight={2200}
          keyframes={vertKeyframes}
          backgroundColor="#0A1B33"
          gridColor="rgba(244, 241, 234, 0.075)"
        >
          <svg width={1600} height={2200} viewBox="0 0 1600 2200">
            {/* Compact Portrait Blueprint Border strictly inside safe 9:16 margins (wx=[430..1190], wy=[540..1430]) */}
            <rect
              x={430}
              y={540}
              width={760}
              height={890}
              fill="rgba(14,42,77,0.34)"
              stroke="rgba(244,241,234,0.22)"
              strokeWidth={2}
            />
            <text
              x={458}
              y={582}
              fill={EDITORIAL.oxidizedBrass}
              fontFamily={FONTS.mono}
              fontSize={18}
              fontWeight={700}
              letterSpacing={2.5}
            >
              TAILLESS FLY-BY-WIRE // 40 HZ CONTROL
            </text>

            {/* Symmetrical Flying-Wing Planform scaled cleanly inside wx=[475..1145] */}
            <polygon
              points="810,636 1145,830 1114,884 955,794 904,872 858,832 810,878 762,832 716,872 665,794 506,884 475,830"
              fill="rgba(14,42,77,0.78)"
              stroke={EDITORIAL.boneWhite}
              strokeWidth={3.5}
            />
            <line
              x1={810}
              y1={614}
              x2={810}
              y2={910}
              stroke="rgba(244,241,234,0.24)"
              strokeWidth={1.5}
              strokeDasharray="10 8"
            />

            {/* Animated Wingtip Clamshell Split Drag-Rudders */}
            <g transform="translate(514, 858) rotate(29)">
              <rect
                x={-32}
                y={-9 - leftSplitOpen * 0.45}
                width={64}
                height={9}
                fill={EDITORIAL.crimsonText}
                stroke={EDITORIAL.boneWhite}
                strokeWidth={1.8}
              />
              <rect
                x={-32}
                y={leftSplitOpen * 0.45}
                width={64}
                height={9}
                fill={EDITORIAL.oxidizedBrass}
                stroke={EDITORIAL.boneWhite}
                strokeWidth={1.8}
              />
            </g>
            <g transform="translate(1106, 858) rotate(-29)">
              <rect
                x={-32}
                y={-9 - rightSplitOpen * 0.45}
                width={64}
                height={9}
                fill={EDITORIAL.oxidizedBrass}
                stroke={EDITORIAL.boneWhite}
                strokeWidth={1.8}
              />
              <rect
                x={-32}
                y={rightSplitOpen * 0.45}
                width={64}
                height={9}
                fill={EDITORIAL.crimsonText}
                stroke={EDITORIAL.boneWhite}
                strokeWidth={1.8}
              />
            </g>

            {/* Control Bus Signal Streams from Center Voting Core to Both Wingtip Clamshells */}
            <FlowStream d="M 772 788 L 635 814 L 544 852" color={EDITORIAL.oxidizedBrass} width={4} speedPxPerFrame={5.2} />
            <FlowStream d="M 848 788 L 985 814 L 1076 852" color={EDITORIAL.oxidizedBrass} width={4} speedPxPerFrame={5.2} />
            <FlowStream d="M 810 808 L 810 1020" color={EDITORIAL.boneWhite} width={3.5} speedPxPerFrame={4.8} />

            {/* Clean Force Vectors with Non-Colliding Labels strictly inside wx=[460..1160] */}
            <ForceVectorOverlay
              x1={524}
              y1={902}
              x2={486}
              y2={966}
              label="DRAG YAW LEFT"
              color={EDITORIAL.crimsonText}
              enterFrame={14}
              labelDx={34}
              labelDy={28}
              textAnchor="start"
            />
            <ForceVectorOverlay
              x1={1096}
              y1={902}
              x2={1134}
              y2={966}
              label="SPLIT RUDDER"
              color={EDITORIAL.oxidizedBrass}
              enterFrame={26}
              labelDx={-34}
              labelDy={28}
              textAnchor="end"
            />

            {/* Portrait-Safe Callout Card 1: 4x Voting FBW Core (wx=[460..1160] -> viewport sx=[72..838], >240px right clearance!) */}
            <rect
              x={460}
              y={1035}
              width={700}
              height={130}
              fill="rgba(9,13,20,0.92)"
              stroke={EDITORIAL.oxidizedBrass}
              strokeWidth={2}
            />
            <text
              x={488}
              y={1082}
              fill={EDITORIAL.oxidizedBrass}
              fontFamily={FONTS.mono}
              fontSize={20}
              fontWeight={700}
              letterSpacing={2}
            >
              4× VOTING FLY-BY-WIRE CORE
            </text>
            <text
              x={488}
              y={1132}
              fill={EDITORIAL.boneWhite}
              fontFamily={FONTS.condensed}
              fontSize={42}
              fontWeight={700}
            >
              40 HZ // 25 MS CONTINUOUS LOOP
            </text>

            {/* Portrait-Safe Callout Card 2: Gust-Load Alleviation (fully clear of karaoke captions!) */}
            <rect
              x={460}
              y={1195}
              width={700}
              height={118}
              fill="rgba(9,13,20,0.92)"
              stroke="rgba(244,241,234,0.45)"
              strokeWidth={1.8}
            />
            <text
              x={488}
              y={1242}
              fill={EDITORIAL.boneWhite}
              fontFamily={FONTS.mono}
              fontSize={20}
              fontWeight={700}
              letterSpacing={1.8}
            >
              GUST-LOAD ALLEVIATION (GLAS)
            </text>
            <text
              x={488}
              y={1284}
              fill={EDITORIAL.oxidizedBrass}
              fontFamily={FONTS.mono}
              fontSize={18}
              fontWeight={700}
            >
              ZERO VERTICAL TAILFIN REQUIRED
            </text>
          </svg>
        </ContinuousCameraStage>
      </AbsoluteFill>
    );
  }

  // 16:9 Widescreen ContinuousCameraStage (4200x2200)
  const edgeKeyframes: CameraKeyframe[] = [
    { frame: 0, fx: 2100, fy: 1080, zoom: 0.68 },
    { frame: Math.round(d * 0.32), fx: 1620, fy: 920, zoom: 1.12 },
    { frame: Math.round(d * 0.68), fx: 2580, fy: 1220, zoom: 1.14 },
    { frame: d, fx: 2100, fy: 1080, zoom: 0.80 },
  ];

  // Gentle spatial glide keeping both wingtip clamshell labels & nose cleanly clear of viewport edges & top HUD!
  const fbwKeyframes: CameraKeyframe[] = [
    { frame: 0, fx: 2100, fy: 1110, zoom: 0.68 },
    { frame: Math.round(d * 0.3), fx: 1840, fy: 1175, zoom: 0.78 },
    { frame: Math.round(d * 0.65), fx: 2360, fy: 1175, zoom: 0.78 },
    { frame: d, fx: 2100, fy: 1110, zoom: 0.74 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.blueprintNavy }}>
      <ContinuousCameraStage
        worldWidth={4200}
        worldHeight={2200}
        keyframes={mode === "edge-alignment" ? edgeKeyframes : fbwKeyframes}
        backgroundColor="#0A1B33"
        gridColor="rgba(244, 241, 234, 0.075)"
      >
        <svg width={4200} height={2200} viewBox="0 0 4200 2200">
          {/* Technical Drafting Title Border */}
          <rect x={420} y={280} width={3360} height={1680} fill="none" stroke="rgba(244,241,234,0.22)" strokeWidth={3} />
          <text x={470} y={350} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={26} fontWeight={700} letterSpacing={5}>
            {mode === "edge-alignment"
              ? "BLUEPRINT SHEET 02-A // PLANFORM EDGE-ALIGNMENT GEOMETRY (±33.5° PARALLEL AXES)"
              : "BLUEPRINT SHEET 05-B // TAILLESS FLY-BY-WIRE CONTROL ARCHITECTURE (40 HZ QUAD-VOTING)"}
          </text>

          {/* Giant Symmetrical B-2 Flying-Wing Planform Wireframe Centered at (2100, 1140) */}
          <polygon
            points="2100,620 3380,1320 3260,1510 2640,1175 2450,1470 2280,1315 2100,1490 1920,1315 1750,1470 1560,1175 940,1510 820,1320"
            fill="rgba(14,42,77,0.72)"
            stroke={EDITORIAL.boneWhite}
            strokeWidth={5}
          />
          {/* Internal Structural Ribs & Sawtooth Bay Doors */}
          <polygon points="1860,940 1940,885 2010,940 1940,995" fill="none" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
          <polygon points="2190,940 2260,885 2340,940 2260,995" fill="none" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2.5} />
          <line x1={2100} y1={540} x2={2100} y2={1600} stroke="rgba(244,241,234,0.24)" strokeWidth={2} strokeDasharray="14 10" />

          {mode === "edge-alignment" ? (
            <>
              <line x1={720} y1={1385} x2={2280} y2={520} stroke={EDITORIAL.oxidizedBrass} strokeWidth={3.5} strokeDasharray="16 12" />
              <line x1={1240} y1={1700} x2={2780} y2={845} stroke={EDITORIAL.oxidizedBrass} strokeWidth={3.5} strokeDasharray="16 12" />
              <line x1={3480} y1={1385} x2={1920} y2={520} stroke={EDITORIAL.boneWhite} strokeWidth={2.5} strokeDasharray="16 12" opacity={0.6} />

              <FlowStream d="M 1180 690 L 1540 925 L 1160 1190" color={EDITORIAL.oxidizedBrass} width={7} speedPxPerFrame={5.5} />
              <FlowStream d="M 3020 690 L 2660 925 L 3040 1190" color={EDITORIAL.oxidizedBrass} width={7} speedPxPerFrame={5.5} />

              <g transform="translate(1280, 790)">
                <rect x={0} y={0} width={440} height={110} fill="rgba(9,13,20,0.9)" stroke={EDITORIAL.oxidizedBrass} strokeWidth={2} />
                <text x={22} y={40} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={20} fontWeight={700}>
                  PARALLEL LEADING EDGE (33.5°)
                </text>
                <text x={22} y={78} fill={EDITORIAL.boneWhite} fontFamily={FONTS.body} fontSize={20}>
                  Every bay seam aligns to 2 shared axes
                </text>
              </g>
              <g transform="translate(2420, 1320)">
                <rect x={0} y={0} width={470} height={110} fill="rgba(9,13,20,0.9)" stroke={EDITORIAL.boneWhite} strokeWidth={2} />
                <text x={22} y={40} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={20} fontWeight={700}>
                  SAWTOOTH W-TRAILING EDGE
                </text>
                <text x={22} y={78} fill={EDITORIAL.mutedStone} fontFamily={FONTS.body} fontSize={20}>
                  Eliminates broad rear-aspect radar spike
                </text>
              </g>
            </>
          ) : (
            <>
              {/* Left Wingtip Clamshell Split Drag-Rudder (animated!) */}
              <g transform="translate(960, 1405) rotate(29)">
                <rect x={-110} y={-24 - leftSplitOpen} width={210} height={24} fill={EDITORIAL.crimsonText} stroke={EDITORIAL.boneWhite} strokeWidth={3} />
                <rect x={-110} y={leftSplitOpen} width={210} height={24} fill={EDITORIAL.oxidizedBrass} stroke={EDITORIAL.boneWhite} strokeWidth={3} />
              </g>
              {/* Right Wingtip Clamshell Split Drag-Rudder */}
              <g transform="translate(3240, 1405) rotate(-29)">
                <rect x={-100} y={-24 - rightSplitOpen} width={210} height={24} fill={EDITORIAL.oxidizedBrass} stroke={EDITORIAL.boneWhite} strokeWidth={3} />
                <rect x={-100} y={rightSplitOpen} width={210} height={24} fill={EDITORIAL.crimsonText} stroke={EDITORIAL.boneWhite} strokeWidth={3} />
              </g>

              {/* Quad-Redundant Flight Control Bus Core */}
              <rect x={1960} y={1020} width={280} height={150} rx={8} fill="#090D14" stroke={EDITORIAL.oxidizedBrass} strokeWidth={3.5} />
              <text x={2100} y={1080} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={22} fontWeight={700} textAnchor="middle">
                4× VOTING FBW
              </text>
              <text x={2100} y={1122} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={20} textAnchor="middle">
                40 HZ // 25 MS LOOP
              </text>

              <FlowStream d="M 1960 1105 L 1460 1220 L 1040 1380" color={EDITORIAL.oxidizedBrass} width={6} speedPxPerFrame={6.5} />
              <FlowStream d="M 2240 1105 L 2740 1220 L 3160 1380" color={EDITORIAL.oxidizedBrass} width={6} speedPxPerFrame={6.5} />
              <FlowStream d="M 2100 1170 L 2100 1450" color={EDITORIAL.boneWhite} width={5} speedPxPerFrame={5.8} />

              {/* Explicitly offset ForceVectorOverlay labels so arrows NEVER cut across text */}
              <ForceVectorOverlay
                x1={1180}
                y1={1470}
                x2={1055}
                y2={1565}
                label="ASYMMETRIC DRAG YAW"
                color={EDITORIAL.crimsonText}
                enterFrame={20}
                labelDx={168}
                labelDy={52}
                textAnchor="start"
              />
              <ForceVectorOverlay
                x1={3020}
                y1={1470}
                x2={3145}
                y2={1565}
                label="SPLIT CLAMSHELL RUDDER"
                color={EDITORIAL.oxidizedBrass}
                enterFrame={50}
                labelDx={-225}
                labelDy={52}
                textAnchor="end"
              />

              {/* Center Gust-Load Alleviation Surface Callout */}
              <g transform="translate(1860, 1520)">
                <rect x={0} y={0} width={480} height={96} fill="rgba(9,13,20,0.9)" stroke={EDITORIAL.boneWhite} strokeWidth={2} />
                <text x={240} y={40} fill={EDITORIAL.boneWhite} fontFamily={FONTS.mono} fontSize={20} fontWeight={700} textAnchor="middle">
                  GUST-LOAD ALLEVIATION (GLAS)
                </text>
                <text x={240} y={74} fill={EDITORIAL.oxidizedBrass} fontFamily={FONTS.mono} fontSize={18} textAnchor="middle">
                  ZERO VERTICAL TAILFIN REQUIRED
                </text>
              </g>
            </>
          )}
        </svg>
      </ContinuousCameraStage>
    </AbsoluteFill>
  );
};
