import React from "react";
import {
  SpecimenSpine,
  type SpecimenStage,
  SvgHaloText,
  SvgLabelPill,
  V10_FONTS,
  formatBlueprintCaps,
} from "../../components/v10";

export const EP44_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "conical_wheelset", label: "CONICAL WHEELSET", metric: "1:20 TAPER · 1,400\u00A0m" },
  { id: "contact_patch", label: "HERTZ CONTACT PATCH", metric: "1.3\u00A0cm² · 1,100\u00A0MPa" },
  { id: "bogie_damper", label: "YAW-DAMPED BOGIE", metric: "1:40 CONE · 320\u00A0km/h" },
  { id: "welded_rail", label: "WELDED RAIL RIBBON", metric: "20\u00A0kN · 35–40°C RNT" },
  { id: "steel_ceiling", label: "SYSTEM LIMITS", metric: "4% GRADE · 400\u00A0km/h" },
];

type StageRowSpec = {
  idx: number;
  title: string;
  zone: string;
  detail: string;
  badge: string;
  nodeX: number;
  rowY: number;
};

const STAGE_ROWS: StageRowSpec[] = [
  {
    idx: 0,
    title: "01 · CONICAL WHEELSET",
    zone: "TREAD",
    detail: "RIGID AXLE · 1:20 OUTWARD TAPER · 5\u00A0mm SHIFT",
    badge: "ZERO GEARS",
    nodeX: 162,
    rowY: 122,
  },
  {
    idx: 1,
    title: "02 · HERTZ CONTACT PATCH",
    zone: "1.3\u00A0cm²",
    detail: "15\u00A0t / WHEEL · 1,100\u00A0MPa · 0.001 DRAG",
    badge: "10× LESS DRAG",
    nodeX: 230,
    rowY: 186,
  },
  {
    idx: 2,
    title: "03 · YAW-DAMPED BOGIE",
    zone: "BOGIE",
    detail: "1:40 CONE + STIFF BUSHINGS + HYDRAULIC DAMPER",
    badge: "320\u00A0km/h",
    nodeX: 298,
    rowY: 250,
  },
  {
    idx: 3,
    title: "04 · CONTINUOUS WELDED RAIL",
    zone: "TRACK",
    detail: "20\u00A0kN PANDROL · 300\u00A0kg SLEEPER · BALLAST",
    badge: "35–40°C RNT",
    nodeX: 366,
    rowY: 314,
  },
  {
    idx: 4,
    title: "05 · STEEL SYSTEM LIMITS",
    zone: "CEILING",
    detail: "4% GRADE -> RACK · 400\u00A0km/h -> MAGLEV",
    badge: "40% FREIGHT",
    nodeX: 422,
    rowY: 378,
  },
];

const STAGE_SUMMARIES = [
  "1:20 OUTWARD CONICAL TREAD STEERS A RIGID SOLID AXLE AROUND A 1,400\u00A0m CURVE WITHOUT FLANGE CONTACT",
  "15\u00A0t PER WHEEL SQUISHES INTO 1.3\u00A0cm² (1,100\u00A0MPa) — CUTTING ROLLING DRAG 10× BELOW RUBBER TIRES",
  "1:40 SHALLOW CONES + HYDRAULIC YAW DAMPERS KILL 180\u00A0km/h KLINGEL HUNTING ALL THE WAY TO 574.8\u00A0km/h",
  "PRE-STRETCHED CWR (35–40°C RNT) + 20\u00A0kN PANDROL CLIPS TRAP 58\u00A0cm/km EXPANSION INSIDE GRANITE BALLAST",
  "STEEL-ON-STEEL HAULS 40% OF LONG-DISTANCE FREIGHT UNTIL 4% GRADES OR 400\u00A0km/h AERO DRAG TAKE OVER",
] as const;

export const renderEp44SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const safeIdx = Math.max(0, Math.min(4, stageIndex));
  const pulse = 0.5 + 0.5 * Math.sin(progress * Math.PI * 6);
  const wheelShift = safeIdx === 0 ? Math.sin(progress * Math.PI * 2) * 8 : 0;
  const activeRow = STAGE_ROWS.find((r) => r.idx === safeIdx) ?? STAGE_ROWS[0];

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%", display: "block" }}>
      <line x1={68} y1={30} x2={1172} y2={30} stroke="rgba(125,211,252,0.44)" strokeWidth={1.6} strokeDasharray="10 6" />
      <SvgHaloText
        x={620}
        y={19}
        text={formatBlueprintCaps(`STEEL-ON-STEEL RAILWAY ARCHITECTURE · STAGE 0${safeIdx + 1} OF 05`)}
        fontSize={16}
        fill="#BAE6FD"
      />

      <rect
        x={68}
        y={46}
        width={1104}
        height={422}
        rx={10}
        fill="#0A2042"
        stroke="rgba(125,211,252,0.52)"
        strokeWidth={2.2}
      />

      {/* Left Architectural Wheelset-to-Ballast Cross-Section Bay (x: 88..464) */}
      <rect
        x={88}
        y={64}
        width={376}
        height={386}
        rx={8}
        fill="#0E2C59"
        stroke="rgba(125,211,252,0.34)"
        strokeWidth={1.6}
      />
      <SvgHaloText
        x={276}
        y={88}
        text={formatBlueprintCaps("WHEELSET & TRACK SECTION")}
        fontSize={16}
        fill="#F5C84B"
      />

      {/* Bogie H-Frame & Hydraulic Yaw Damper */}
      <rect
        x={124}
        y={128}
        width={304}
        height={42}
        rx={6}
        fill={safeIdx === 2 ? "rgba(217,30,54,0.28)" : "rgba(56,189,248,0.12)"}
        stroke={safeIdx === 2 ? "#F5C84B" : "#7DD3FC"}
        strokeWidth={safeIdx === 2 ? 3 : 1.8}
      />
      {/* Hydraulic Yaw Damper Cylinder */}
      <rect
        x={210}
        y={140}
        width={132}
        height={18}
        rx={5}
        fill={safeIdx === 2 ? "#D91E36" : "#1E4B8A"}
        stroke="#F2EDE4"
        strokeWidth={1.8}
      />
      <line x1={182} y1={149} x2={210} y2={149} stroke="#E2E8F0" strokeWidth={4} />
      <line x1={342} y1={149} x2={370} y2={149} stroke="#E2E8F0" strokeWidth={4} />

      {/* Solid Axle + Rim-to-Rim Outward-Tapering Conical Wheels */}
      <g transform={`translate(${wheelShift.toFixed(1)}, 0)`}>
        {/* Rigid Solid Steel Axle Bar */}
        <rect
          x={140}
          y={216}
          width={272}
          height={22}
          rx={4}
          fill={safeIdx === 0 ? "#F5C84B" : "#94A3B8"}
          stroke="#F2EDE4"
          strokeWidth={1.8}
        />
        {/* Left Conical Wheel (wider near inner flange on right, narrower outward on left) */}
        <polygon
          points="146,186 196,174 206,174 206,274 196,274 146,262"
          fill={safeIdx === 0 ? "rgba(245,200,75,0.38)" : "rgba(186,230,253,0.22)"}
          stroke={safeIdx === 0 ? "#F5C84B" : "#BAE6FD"}
          strokeWidth={2.4}
        />
        {/* Right Conical Wheel (wider near inner flange on left, narrower outward on right) */}
        <polygon
          points="346,174 356,174 406,186 406,262 356,274 346,274"
          fill={safeIdx === 0 ? "rgba(245,200,75,0.38)" : "rgba(186,230,253,0.22)"}
          stroke={safeIdx === 0 ? "#F5C84B" : "#BAE6FD"}
          strokeWidth={2.4}
        />
      </g>

      {/* Hertz Contact Patch Glows */}
      <ellipse
        cx={176 + wheelShift}
        cy={271}
        rx={safeIdx === 1 ? 14 + pulse * 5 : 9}
        ry={safeIdx === 1 ? 6 : 4}
        fill={safeIdx === 1 ? "#D91E36" : "#38BDF8"}
        stroke="#FFFFFF"
        strokeWidth={1.5}
      />
      <ellipse
        cx={376 + wheelShift}
        cy={271}
        rx={safeIdx === 1 ? 14 + pulse * 5 : 9}
        ry={safeIdx === 1 ? 6 : 4}
        fill={safeIdx === 1 ? "#D91E36" : "#38BDF8"}
        stroke="#FFFFFF"
        strokeWidth={1.5}
      />

      {/* Left & Right Canted Steel Rails (1:40 inward cant) */}
      <path d="M164 274 L188 274 L184 316 L196 322 L156 322 L168 316 Z" fill="#CBD5E1" stroke="#F2EDE4" strokeWidth={1.5} />
      <path d="M364 274 L388 274 L384 316 L396 322 L356 322 L368 316 Z" fill="#CBD5E1" stroke="#F2EDE4" strokeWidth={1.5} />

      {/* 300 kg Concrete Sleeper + Pandrol Clips */}
      <rect
        x={116}
        y={324}
        width={320}
        height={38}
        rx={4}
        fill={safeIdx === 3 ? "rgba(245,200,75,0.34)" : "rgba(148,163,184,0.28)"}
        stroke={safeIdx === 3 ? "#F5C84B" : "#94A3B8"}
        strokeWidth={safeIdx === 3 ? 2.6 : 1.6}
      />

      {/* Angular Granite Ballast Bed */}
      <polygon
        points="102,364 450,364 458,422 94,422"
        fill="rgba(56,189,248,0.12)"
        stroke="rgba(186,230,253,0.42)"
        strokeWidth={1.6}
      />
      {[128, 168, 208, 248, 288, 328, 368, 408].map((bx, i) => (
        <polygon
          key={bx}
          points={`${bx},${378 + (i % 2) * 14} ${bx + 18},${374 + (i % 2) * 12} ${bx + 24},${396 + (i % 2) * 10} ${bx + 4},${400 + (i % 2) * 10}`}
          fill="rgba(186,230,253,0.20)"
          stroke="rgba(186,230,253,0.46)"
          strokeWidth={1.2}
        />
      ))}

      <SvgLabelPill x={276} y={435} text={formatBlueprintCaps(activeRow.badge)} tone="crimson" fontSize={15} />

      {/* Right Stage Breakdown Ladder (x: 492..1152) */}
      {STAGE_ROWS.map((row) => {
        const isActive = row.idx === safeIdx;
        const isDone = row.idx < safeIdx;
        return (
          <g key={row.idx}>
            <rect
              x={492}
              y={row.rowY - 26}
              width={660}
              height={54}
              rx={8}
              fill={isActive ? "rgba(217,30,54,0.22)" : isDone ? "rgba(56,189,248,0.12)" : "rgba(15,62,126,0.34)"}
              stroke={isActive ? "#F5C84B" : isDone ? "rgba(125,211,252,0.58)" : "rgba(186,230,253,0.24)"}
              strokeWidth={isActive ? 2.6 : 1.4}
            />
            <circle
              cx={518}
              cy={row.rowY + 1}
              r={isActive ? 8 + pulse * 2.5 : 6}
              fill={isActive ? "#D91E36" : isDone ? "#38BDF8" : "rgba(186,230,253,0.36)"}
              stroke="#FFFFFF"
              strokeWidth={isActive ? 2 : 1.2}
            />
            <text
              x={538}
              y={row.rowY - 4}
              fontFamily={V10_FONTS.mono}
              fontSize={16}
              fontWeight={700}
              fill={isActive ? "#F5C84B" : "#F2EDE4"}
            >
              {formatBlueprintCaps(row.title)}
            </text>
            <text
              x={538}
              y={row.rowY + 18}
              fontFamily={V10_FONTS.mono}
              fontSize={15}
              fontWeight={600}
              fill={isActive ? "#FFFFFF" : "#BAE6FD"}
            >
              {formatBlueprintCaps(row.detail)}
            </text>
            <rect
              x={1016}
              y={row.rowY - 14}
              width={120}
              height={28}
              rx={5}
              fill={isActive ? "#D91E36" : "rgba(10,32,66,0.85)"}
              stroke={isActive ? "#FFFFFF" : "rgba(125,211,252,0.45)"}
              strokeWidth={1.4}
            />
            <text
              x={1076}
              y={row.rowY + 5}
              textAnchor="middle"
              fontFamily={V10_FONTS.mono}
              fontSize={15}
              fontWeight={700}
              fill="#FFFFFF"
            >
              {formatBlueprintCaps(row.zone)}
            </text>
          </g>
        );
      })}

      {/* Bottom Summary Strip */}
      <rect x={68} y={482} width={1104} height={42} rx={8} fill="#0F3E7E" stroke="rgba(245,200,75,0.55)" strokeWidth={1.8} />
      <text
        x={620}
        y={508}
        textAnchor="middle"
        fontFamily={V10_FONTS.mono}
        fontSize={15}
        fontWeight={700}
        fill="#F2EDE4"
      >
        {formatBlueprintCaps(STAGE_SUMMARIES[safeIdx])}
      </text>
    </svg>
  );
};

export const Ep44SpecimenBeat: React.FC<{
  activeStageIndex: number;
  headline?: string;
  vertical?: boolean;
}> = ({ activeStageIndex, headline, vertical = false }) => (
  <SpecimenSpine
    specimenCode="BPE-44"
    specimenName={headline ?? "STEEL-ON-STEEL SELF-STEERING ARCHITECTURE"}
    stages={EP44_SPECIMEN_STAGES}
    activeStageIndex={activeStageIndex}
    stressLevel={Math.min(1, (activeStageIndex + 1) / 5)}
    renderSpecimenSvg={renderEp44SpecimenSvg}
    vertical={vertical}
  />
);
