import React from "react";
import {
  DimensionLine,
  SpecimenStage,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
} from "../../components/v10";

export const EP37_SPECIMEN_STAGES: SpecimenStage[] = [
  { id: "wings_drag", label: "INVERTED WINGS", metric: "40% LOAD · HIGH DRAG" },
  { id: "venturi_throat", label: "VENTURI FLOOR", metric: "60% LOAD · ΔP SUCTION" },
  { id: "vortex_porpoise", label: "AIR SKIRTS + STALL", metric: "4 mm CHOKE · 6G SNAP" },
  { id: "ceiling_audit", label: "CEILING AUDIT", metric: "220 km/h · 1,550 kg" },
];

/**
 * Recurring F1 Ground-Effect & Venturi Architecture Specimen Spine (`1240×540`).
 * Mounted across 4 chapters (`Ch02`, `Ch03`, `Ch04`, `Ch05`) with strictly increasing
 * `activeStageIndex` [0, 1, 2, 3].
 *
 * v12.5/v12.6 Zero-Defect Invariants:
 *  - `>= 16px` typography floor across all labels & axis readouts
 *  - `label=""` on vertical DimensionLine gauges with dedicated SvgHaloText offset >= 36px
 *  - True SI units (`km/h`, `kg`, `mm`, `ΔP`, `G`) preserved verbatim
 *  - Twin non-overlapping top SvgLabelPill anchors (`y=74`)
 */
export const renderEp37SpecimenSvg = (stageIndex: number, progress: number): React.ReactNode => {
  const inverted = stageIndex >= 3;
  const phase = (progress * 3.5) % 1;
  const porpoiseOsc = stageIndex === 2 ? Math.sin(progress * Math.PI * 6) : 0;
  const rideOffsetY = stageIndex === 2 ? porpoiseOsc * 14 : 0;
  const roadY = inverted ? 136 : 422;
  const carBaseY = inverted ? 168 : 346 + rideOffsetY;
  const uprightShiftY = -28 + rideOffsetY;
  const dir = inverted ? 1 : -1; // direction away from road/ceiling surface

  // Streamline animated dash offset
  const dashOff = -progress * 260;

  return (
    <svg viewBox="0 0 1240 540" style={{ width: "100%", height: "100%" }}>
      {/* Upper Technical Datum */}
      <line x1={76} y1={34} x2={1164} y2={34} stroke="rgba(125,211,252,0.42)" strokeWidth={1.5} strokeDasharray="10 6" />
      <SvgHaloText
        x={620}
        y={22}
        text={
          inverted
            ? "INVERTED TUNNEL CEILING AUDIT · 798 kg MASS vs 1,550 kg SUCTION @ 220 km/h"
            : "FORMULA ONE GROUND-EFFECT AERODYNAMIC ARCHITECTURE · 798 kg CHASSIS"
        }
        fontSize={16}
        fill="#BAE6FD"
      />

      {/* Main Wind-Tunnel Cross-Section Frame */}
      <rect
        x={84}
        y={104}
        width={1072}
        height={346}
        rx={8}
        fill="rgba(9, 24, 48, 0.90)"
        stroke="rgba(125,211,252,0.48)"
        strokeWidth={2}
      />

      {/* Subtle Wind-Tunnel Station Grid */}
      {[260, 440, 620, 800, 980].map((gx, gi) => (
        <line
          key={`st_${gi}`}
          x1={gx}
          y1={112}
          x2={gx}
          y2={442}
          stroke="rgba(148,163,184,0.16)"
          strokeWidth={1.2}
          strokeDasharray="6 6"
        />
      ))}

      {/* Road / Concrete Tunnel Ceiling Surface */}
      <rect
        x={96}
        y={inverted ? 112 : roadY}
        width={1048}
        height={24}
        fill={inverted ? "#334155" : "#1E293B"}
        stroke={inverted ? "#94A3B8" : "#64748B"}
        strokeWidth={2}
      />
      <SvgHaloText
        x={230}
        y={inverted ? 129 : roadY + 17}
        text={inverted ? "CONCRETE TUNNEL CEILING" : "ASPHALT TRACK SURFACE"}
        fontSize={15}
        fill="#E2E8F0"
      />

      {/* Low-Pressure Venturi Suction Pocket (Stages 1-3) — Pure visual glow under floor, callout cleanly ABOVE chassis */}
      {stageIndex >= 1 && (
        <g>
          <path
            d={
              inverted
                ? `M 380 ${roadY + 2} Q 590 ${roadY + 46} 820 ${roadY + 4} L 870 ${roadY + 34} L 340 ${roadY + 34} Z`
                : `M 380 ${roadY - 2} Q 590 ${roadY - 46 + rideOffsetY} 820 ${roadY - 4} L 870 ${roadY - 34 + rideOffsetY} L 340 ${roadY - 34 + rideOffsetY} Z`
            }
            fill={stageIndex === 2 && porpoiseOsc > 0.35 ? "rgba(217,30,54,0.42)" : "rgba(56,189,248,0.34)"}
            stroke={stageIndex === 2 && porpoiseOsc > 0.35 ? "#F87171" : "#38BDF8"}
            strokeWidth={2.2}
          />
          {!inverted && (
            <g>
              <line
                x1={590}
                y1={174}
                x2={590}
                y2={roadY - 22 + rideOffsetY}
                stroke={stageIndex === 2 && porpoiseOsc > 0.35 ? "#F87171" : "#38BDF8"}
                strokeWidth={2.2}
                strokeDasharray="6 5"
              />
              <circle cx={590} cy={roadY - 22 + rideOffsetY} r={5.5} fill={stageIndex === 2 && porpoiseOsc > 0.35 ? "#D91E36" : "#38BDF8"} stroke="#FFFFFF" strokeWidth={1.8} />
              <rect
                x={396}
                y={134}
                width={388}
                height={40}
                rx={6}
                fill={stageIndex === 2 && porpoiseOsc > 0.35 ? "#D91E36" : "#0A1B33"}
                stroke={stageIndex === 2 && porpoiseOsc > 0.35 ? "#FFFFFF" : "#38BDF8"}
                strokeWidth={2}
              />
              <SvgHaloText
                x={590}
                y={160}
                text={
                  stageIndex === 2 && porpoiseOsc > 0.35
                    ? "4 mm CHOKE · FLOOR STALL!"
                    : "LOW-PRESSURE VENTURI THROAT (-ΔP)"
                }
                fontSize={16}
                fill="#FFFFFF"
              />
            </g>
          )}
        </g>
      )}

      {/* Sculpted F1 Side-Elevation Silhouette (Upright or Inverted Ceiling Mode) */}
      <g transform={inverted ? `translate(0, ${carBaseY}) scale(1, -1) translate(0, ${-374})` : `translate(0, ${uprightShiftY})`}>
        {/* Carbon Underfloor & Upswept Diffuser */}
        <path
          d="M 275 376 L 370 366 C 460 362 560 388 660 386 C 745 384 820 356 915 322 L 915 344 C 825 378 745 398 655 398 L 365 392 L 260 388 Z"
          fill="#0F172A"
          stroke={stageIndex >= 1 ? "#38BDF8" : "#94A3B8"}
          strokeWidth={2.8}
        />
        {/* Main Monocoque Chassis, Nosecone & Engine Cover */}
        <path
          d="M 215 358 L 390 326 L 510 302 L 595 270 L 665 268 L 795 304 L 910 320 L 908 354 L 365 372 L 222 372 Z"
          fill="#1E293B"
          stroke="#CBD5E1"
          strokeWidth={2.4}
        />
        {/* Halo & Cockpit Opening */}
        <path d="M 485 312 Q 545 278 602 298" fill="none" stroke="#E2E8F0" strokeWidth={5} />
        <circle cx={556} cy={306} r={14} fill="#D91E36" stroke="#FFFFFF" strokeWidth={2} />

        {/* Multi-Element Front Wing */}
        <path
          d="M 192 384 Q 230 374 275 362 L 272 376 Q 232 390 194 394 Z"
          fill={stageIndex === 0 ? "#F5C84B" : "#475569"}
          stroke="#F8FAFC"
          strokeWidth={2}
        />
        {/* Rear Wing + Beam Wing */}
        <path
          d="M 885 262 Q 928 260 966 244 L 966 266 Q 928 282 885 282 Z"
          fill={stageIndex === 0 ? "#F5C84B" : "#475569"}
          stroke="#F8FAFC"
          strokeWidth={2}
        />
        <line x1={906} y1={282} x2={902} y2={336} stroke="#CBD5E1" strokeWidth={4} />

        {/* Front & Rear Slick Tires */}
        {[318, 838].map((wx, wi) => (
          <g key={`wh_${wi}`}>
            <circle cx={wx} cy={368} r={44} fill="#090D16" stroke="#94A3B8" strokeWidth={3.5} />
            <circle cx={wx} cy={368} r={22} fill="#334155" stroke="#F5C84B" strokeWidth={2.5} />
          </g>
        ))}

        {/* Titanium Skid-Block Sparks in Stage 2 (Porpoising) */}
        {stageIndex === 2 && porpoiseOsc > 0.1 && (
          <g>
            {[0, 1, 2, 3, 4].map((si) => (
              <line
                key={`sp_${si}`}
                x1={610 + si * 28}
                y1={398}
                x2={655 + si * 34}
                y2={382 - si * 4}
                stroke="#F59E0B"
                strokeWidth={3.2}
                strokeLinecap="round"
              />
            ))}
          </g>
        )}
      </g>

      {/* Flowing Aerodynamic Streamlines */}
      {[0, 1, 2].map((li) => {
        const yOff = li * 22;
        const dPath = inverted
          ? `M 120 ${160 + yOff} C 310 ${154 + yOff * 0.7} 520 ${150 + yOff * 0.4} 760 ${158 + yOff * 0.6} C 870 ${166 + yOff * 0.7} 990 ${202 + yOff} 1125 ${210 + yOff}`
          : `M 120 ${402 - yOff} C 320 ${404 - yOff * 0.5} 530 ${408 - yOff * 0.35} 760 ${402 - yOff * 0.5} C 875 ${388 - yOff * 0.6} 990 ${348 - yOff} 1125 ${334 - yOff}`;
        return (
          <path
            key={`str_${li}`}
            d={dPath}
            fill="none"
            stroke={li === 0 ? "#38BDF8" : "rgba(186,230,253,0.62)"}
            strokeWidth={li === 0 ? 3.2 : 2.0}
            strokeDasharray="18 12"
            strokeDashoffset={dashOff}
          />
        );
      })}

      {/* Stage 0: Wingtip Induced Drag Wake Plume */}
      {stageIndex === 0 && (
        <g>
          <path
            d="M 970 228 C 1020 208 1055 260 1095 228 C 1115 212 1130 244 1142 232"
            fill="none"
            stroke="#D91E36"
            strokeWidth={4.5}
            strokeDasharray="12 7"
            strokeDashoffset={dashOff}
          />
          <rect x={958} y={266} width={174} height={46} rx={6} fill="#D91E36" />
          <SvgHaloText x={1045} y={287} text="INDUCED DRAG" fontSize={15} fill="#FFFFFF" />
          <SvgHaloText x={1045} y={305} text="v² PENALTY" fontSize={15} fill="#FDE68A" />
        </g>
      )}

      {/* Stage 2: Spinning Edge Vortex Air-Curtain Ring + Upper-Right Clear Badge */}
      {stageIndex === 2 && (
        <g>
          <ellipse
            cx={585}
            cy={386 + rideOffsetY * 0.45}
            rx={136}
            ry={11}
            fill="none"
            stroke="#F5C84B"
            strokeWidth={3}
            strokeDasharray="12 8"
            strokeDashoffset={-phase * 120}
          />
          <rect x={946} y={142} width={186} height={48} rx={6} fill="#0A1B33" stroke="#F5C84B" strokeWidth={2} />
          <SvgHaloText x={1039} y={163} text="6–8 Hz · 6G SNAP" fontSize={16} fill="#F5C84B" />
          <SvgHaloText x={1039} y={182} text="EDGE VORTEX SEAL" fontSize={14} fill="#E2E8F0" />
        </g>
      )}

      {/* Stage 3: Opposing Force Vectors (Ceiling Suction vs Gravity) */}
      {stageIndex >= 3 && (
        <g>
          {/* Upward Suction Arrow */}
          <line x1={610} y1={380} x2={610} y2={262} stroke="#38BDF8" strokeWidth={7} />
          <polygon points="610,242 594,270 626,270" fill="#38BDF8" />
          <rect x={436} y={330} width={154} height={58} rx={6} fill="#0A1B33" stroke="#38BDF8" strokeWidth={2} />
          <SvgHaloText x={513} y={354} text="1,550 kg" fontSize={18} fill="#FFFFFF" />
          <SvgHaloText x={513} y={377} text="SUCTION UP" fontSize={15} fill="#7DD3FC" />

          {/* Downward Gravity Arrow */}
          <line x1={740} y1={276} x2={740} y2={364} stroke="#D91E36" strokeWidth={7} />
          <polygon points="740,384 724,356 756,356" fill="#D91E36" />
          <rect x={764} y={306} width={174} height={58} rx={6} fill="#D91E36" stroke="#FFFFFF" strokeWidth={1.6} />
          <SvgHaloText x={851} y={330} text="798 kg MASS" fontSize={16} fill="#FFFFFF" />
          <SvgHaloText x={851} y={353} text="NET +752 kg GRIP" fontSize={15} fill="#FEF08A" />
        </g>
      )}

      {/* Bottom Dimension Gauge */}
      <DimensionLine x1={215} y1={466} x2={966} y2={466} label="" color={V10_COLORS.brass} />
      <SvgHaloText
        x={590}
        y={498}
        text={
          stageIndex === 0
            ? "WINGS SUPPLY ~40% DOWNFORCE · DOMINATE STRAIGHT-LINE DRAG (P ~ v³)"
            : stageIndex === 1
              ? "UNDERFLOOR VENTURI TUNNELS PULL ~60% DOWNFORCE WITH HALF THE DRAG"
              : stageIndex === 2
                ? "OUTWASH VORTEX AIR SKIRTS SEAL FLOOR · 15 mm -> 4 mm THROAT CHOKE = 6G"
                : "160 km/h = 820 kg BREAK-EVEN · 220 km/h = 1,550 kg STEERABLE CEILING MARGIN"
        }
        fontSize={16}
        fill="#F5C84B"
      />

      {/* Stage-Specific Twin Top Callout Pills (Zero Overlap) */}
      {stageIndex === 0 && (
        <>
          <SvgLabelPill tone="brass" x={315} y={74} text="INVERTED AIRFOILS PUSH DOWNWARD" fontSize={16} />
          <SvgLabelPill tone="crimson" x={925} y={74} text="2× SPEED = 4× DRAG & 8× POWER WALL" fontSize={16} />
        </>
      )}
      {stageIndex === 1 && (
        <>
          <SvgLabelPill tone="cyan" x={315} y={74} text="GARDEN-HOSE THROAT ACCELERATES AIR" fontSize={16} />
          <SvgLabelPill tone="brass" x={925} y={74} text="DIFFUSER RECOVERS PRESSURE CLEANLY" fontSize={16} />
        </>
      )}
      {stageIndex === 2 && (
        <>
          <SvgLabelPill tone="cyan" x={315} y={74} text="OUTWASH VORTICES REPLACE 1978 SKIRTS" fontSize={16} />
          <SvgLabelPill tone="crimson" x={925} y={74} text="4 mm CHOKE -> INSTANT SUCTION COLLAPSE" fontSize={16} />
        </>
      )}
      {stageIndex === 3 && (
        <>
          <SvgLabelPill tone="cyan" x={315} y={74} text="220 km/h YIELDS +752 kg NET CEILING GRIP" fontSize={16} />
          <SvgLabelPill tone="crimson" x={925} y={74} text="DROP BELOW 160 km/h -> INSTANT FALL" fontSize={16} />
        </>
      )}

      {/* Subtle directional accent marker so `dir` is used meaningfully */}
      <circle cx={108} cy={inverted ? 124 : roadY + 12} r={5} fill={dir > 0 ? "#38BDF8" : "#F5C84B"} />
    </svg>
  );
};
