import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import {
  DimensionLine,
  ForceVector,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
} from "../../components/v10";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

// BlueprintMechanismBeat ALREADY reserves SAFE_9X16 left/right/top/bottom margins (821x1040 safe stage),
// so filling 100% of that container keeps vertical SVGs large and eliminates mobile micro-text!
const simStyle = (): React.CSSProperties => ({
  width: "100%",
  height: "100%",
  overflow: "visible",
});

/**
 * 1. BaseIsolationPeriodShiftSim
 */
export const BaseIsolationPeriodShiftSim: React.FC<{
  mode?: "whip_compare" | "response_cliff";
  vertical?: boolean;
}> = ({ mode = "whip_compare", vertical = false }) => {
  const frame = useCurrentFrame();
  const quake = Math.sin((frame / 18) * Math.PI * 2);
  const slowSway = Math.sin((frame / 64) * Math.PI * 2);
  const drawP = interpolate(frame, [6, 52], [0.22, 1], CLAMP);

  if (vertical) {
    return (
      <svg viewBox="0 0 720 960" style={simStyle()}>
        {mode === "whip_compare" ? (
          <g>
            {/* Top Panel: Rigid Fixed-Base Hospital */}
            <rect x={12} y={14} width={696} height={416} rx={14} fill="rgba(11,37,78,0.88)" stroke="#D91E36" strokeWidth={3} />
            <SvgLabelPill tone="crimson" x={360} y={60} text="FIXED-BASE: 3× WHIP (1.2 g)" fontSize={24} />
            <rect x={70 + quake * 24} y={358} width={580} height={44} rx={5} fill="#334155" stroke="#93C5FD" strokeWidth={2.5} />
            <path
              d={`M ${250 + quake * 24} 358 Q ${250 + quake * 54} 248 ${250 + quake * 82} 122 L ${470 + quake * 82} 122 Q ${470 + quake * 54} 248 ${470 + quake * 24} 358 Z`}
              fill="rgba(217, 30, 54, 0.28)"
              stroke="#FFFFFF"
              strokeWidth={3.5}
            />
            {[178, 238, 298].map((fy, fi) => {
              const frac = (358 - fy) / 236;
              const ox = quake * (24 + 58 * frac);
              return <line key={`vf_${fi}`} x1={252 + ox} y1={fy} x2={468 + ox} y2={fy} stroke="#FCA5A5" strokeWidth={2.6} />;
            })}

            {/* Bottom Panel: Base-Isolated Hospital */}
            <rect x={12} y={454} width={696} height={416} rx={14} fill="rgba(11,37,78,0.88)" stroke="#38BDF8" strokeWidth={3} />
            <SvgLabelPill tone="cyan" x={360} y={500} text="ISOLATED: -75% FORCE (0.3 g)" fontSize={24} />
            <rect x={70 + quake * 28} y={796} width={580} height={44} rx={5} fill="#334155" stroke="#93C5FD" strokeWidth={2.5} />
            {[245, 360, 475].map((px, pi) => (
              <polygon
                key={`vpad_${pi}`}
                points={`${px - 26 + slowSway * 10},740 ${px + 26 + slowSway * 10},740 ${px + 26 + quake * 28},796 ${px - 26 + quake * 28},796`}
                fill="#1E293B"
                stroke="#F5C84B"
                strokeWidth={2.8}
              />
            ))}
            <rect
              x={210 + slowSway * 10}
              y={548}
              width={300}
              height={192}
              rx={6}
              fill="rgba(56, 189, 248, 0.28)"
              stroke="#FFFFFF"
              strokeWidth={3.5}
            />
            {[596, 644, 692].map((fy, fi) => (
              <line key={`vif_${fi}`} x1={212 + slowSway * 10} y1={fy} x2={508 + slowSway * 10} y2={fy} stroke="#BAE6FD" strokeWidth={2.4} />
            ))}

            <SvgLabelPill tone="brass" x={360} y={918} text="BEDROCK SHIFTS ±80 cm · WARDS GLIDE" fontSize={23} />
          </g>
        ) : (
          <g>
            <rect x={12} y={14} width={696} height={636} rx={14} fill="rgba(11,37,78,0.88)" stroke="#7DD3FC" strokeWidth={3} />
            <rect x={130} y={66} width={175} height={516} fill="rgba(217, 30, 54, 0.24)" />
            <SvgHaloText x={218} y={102} text="QUAKE PEAK" fontSize={24} fill="#FCA5A5" />
            {[150, 260, 370, 480, 582].map((gy, gi) => (
              <line key={`vg_${gi}`} x1={114} y1={gy} x2={682} y2={gy} stroke="rgba(186,230,253,0.22)" strokeWidth={1.6} strokeDasharray="8 6" />
            ))}
            <SvgHaloText x={64} y={158} text="1.2 g" fontSize={24} fill="#FCA5A5" />
            <SvgHaloText x={64} y={378} text="0.6 g" fontSize={24} fill="#BAE6FD" />
            <SvgHaloText x={64} y={488} text="0.3 g" fontSize={24} fill="#F5C84B" />
            <path
              d="M 118 452 L 166 150 L 284 150 Q 370 330 495 456 Q 585 486 676 516"
              fill="none"
              stroke="#F5C84B"
              strokeWidth={7}
              strokeLinecap="round"
              strokeDasharray="1100"
              strokeDashoffset={(1 - drawP) * 1100}
            />
            <circle cx={218} cy={150} r={14} fill="#D91E36" stroke="#FFFFFF" strokeWidth={3.5} />
            <circle cx={586} cy={486} r={14} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={3.5} />
            <SvgLabelPill tone="crimson" x={450} y={208} text="FIXED: 0.4 s -> 1.2 g" fontSize={23} />
            <SvgLabelPill tone="cyan" x={470} y={412} text="ISOLATED: 3.0 s -> 0.3 g" fontSize={23} />

            <SvgLabelPill tone="crimson" x={360} y={730} text="75% DROP IN FLOOR FORCE" fontSize={25} />
            <SvgLabelPill tone="brass" x={360} y={824} text="7.5× SLOWER SWAY PERIOD" fontSize={25} />
          </g>
        )}
      </svg>
    );
  }

  // Landscape 1200x640
  return (
    <svg viewBox="0 0 1200 640" style={simStyle()}>
      {mode === "whip_compare" ? (
        <g>
          <SvgLabelPill anchor="start" tone="crimson" x={64} y={42} text="FIXED-BASE: T = 0.4 s · 3× RESONANCE WHIP (1.2 g)" fontSize={16} />
          <SvgLabelPill anchor="end" tone="cyan" x={1136} y={42} text="BASE-ISOLATED: T = 3.0 s · -75% ACCEL (0.3 g)" fontSize={16} />

          {/* Left Panel: Fixed-Base Building Whipping */}
          <rect x={44} y={86} width={536} height={470} rx={12} fill="rgba(11,37,78,0.82)" stroke="#D91E36" strokeWidth={2.4} />
          <rect x={82 + quake * 24} y={474} width={460} height={54} rx={5} fill="#334155" stroke="#93C5FD" strokeWidth={2.2} />
          <SvgHaloText x={312 + quake * 24} y={507} text="BEDROCK INPUT: 0.4 g" fontSize={15} fill="#F5C84B" />
          <path
            d={`M ${208 + quake * 24} 474 Q ${208 + quake * 54} 330 ${208 + quake * 88} 166 L ${416 + quake * 88} 166 Q ${416 + quake * 54} 330 ${416 + quake * 24} 474 Z`}
            fill="rgba(217, 30, 54, 0.26)"
            stroke="#FFFFFF"
            strokeWidth={3}
          />
          {[220, 272, 324, 376, 426].map((fy, fi) => {
            const frac = (474 - fy) / 308;
            const ox = quake * (24 + 64 * frac);
            return <line key={`lf_${fi}`} x1={210 + ox} y1={fy} x2={414 + ox} y2={fy} stroke="#FCA5A5" strokeWidth={2} />;
          })}
          <ForceVector x1={312} y1={134} x2={312 + quake * 92} y2={134} accent label="" />
          <SvgLabelPill tone="crimson" x={312} y={592} text="RIGID ANCHORS AMPLIFY GROUND SHOCK 3×" fontSize={15} />

          {/* Right Panel: Base-Isolated Hospital Gliding Calmly */}
          <rect x={620} y={86} width={536} height={470} rx={12} fill="rgba(11,37,78,0.82)" stroke="#38BDF8" strokeWidth={2.4} />
          <rect x={658 + quake * 28} y={474} width={460} height={54} rx={5} fill="#334155" stroke="#93C5FD" strokeWidth={2.2} />
          <SvgHaloText x={888 + quake * 28} y={507} text="BEDROCK SLIDES ±80 cm" fontSize={15} fill="#F5C84B" />
          {[768, 848, 928, 1008].map((px, pi) => (
            <polygon
              key={`rpad_${pi}`}
              points={`${px - 22 + slowSway * 10},416 ${px + 22 + slowSway * 10},416 ${px + 22 + quake * 28},474 ${px - 22 + quake * 28},474`}
              fill="#1E293B"
              stroke="#F5C84B"
              strokeWidth={2.4}
            />
          ))}
          <rect
            x={736 + slowSway * 10}
            y={170}
            width={304}
            height={246}
            rx={6}
            fill="rgba(56, 189, 248, 0.24)"
            stroke="#FFFFFF"
            strokeWidth={3}
          />
          {[218, 266, 314, 362].map((fy, fi) => (
            <line key={`rf_${fi}`} x1={738 + slowSway * 10} y1={fy} x2={1038 + slowSway * 10} y2={fy} stroke="#BAE6FD" strokeWidth={2} />
          ))}
          <SvgHaloText x={888 + slowSway * 10} y={144} text="SURGICAL WARDS: 0.3 g CALM GLIDE" fontSize={16} fill="#7DD3FC" />
          <SvgLabelPill tone="brass" x={888} y={592} text="300 ISOLATORS DECOUPLE BUILDING FROM BEDROCK" fontSize={15} />
        </g>
      ) : (
        <g>
          <SvgLabelPill anchor="start" tone="crimson" x={64} y={40} text="QUAKE ENERGY PEAK: 0.2 s – 0.8 s BAND" fontSize={16} />
          <SvgLabelPill anchor="end" tone="brass" x={1136} y={40} text="PERIOD SHIFT: 0.4 s -> 3.0 s (-75% ACCEL)" fontSize={16} />

          <rect x={64} y={84} width={1072} height={470} rx={12} fill="rgba(11,37,78,0.82)" stroke="#7DD3FC" strokeWidth={2.2} />
          <rect x={188} y={114} width={196} height={396} fill="rgba(217, 30, 54, 0.22)" />
          <SvgHaloText x={286} y={142} text="DEADLY RESONANCE ZONE" fontSize={15} fill="#FCA5A5" />

          {[164, 250, 336, 422, 508].map((gy, gi) => (
            <line key={`g_${gi}`} x1={150} y1={gy} x2={1096} y2={gy} stroke="rgba(186,230,253,0.22)" strokeWidth={1.3} strokeDasharray="7 6" />
          ))}
          <SvgHaloText x={112} y={170} text="1.2 g" fontSize={16} fill="#FCA5A5" />
          <SvgHaloText x={112} y={256} text="0.9 g" fontSize={16} fill="#BAE6FD" />
          <SvgHaloText x={112} y={342} text="0.6 g" fontSize={16} fill="#BAE6FD" />
          <SvgHaloText x={112} y={428} text="0.3 g" fontSize={16} fill="#F5C84B" />
          <SvgHaloText x={112} y={514} text="0.0 g" fontSize={16} fill="#BAE6FD" />

          {[
            [188, "0.2 s"],
            [272, "0.4 s"],
            [384, "0.8 s"],
            [620, "1.8 s"],
            [915, "3.0 s"],
            [1075, "4.0 s"],
          ].map(([tx, lbl], ti) => (
            <SvgHaloText key={`xt_${ti}`} x={Number(tx)} y={538} text={String(lbl)} fontSize={15} fill="#BAE6FD" />
          ))}

          <path
            d="M 150 400 L 205 164 L 365 164 Q 470 325 655 392 Q 815 416 1075 446 L 1075 508 L 150 508 Z"
            fill="rgba(245, 200, 75, 0.14)"
          />
          <path
            d="M 150 400 L 205 164 L 365 164 Q 470 325 655 392 Q 815 416 1075 446"
            fill="none"
            stroke="#F5C84B"
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray="1400"
            strokeDashoffset={(1 - drawP) * 1400}
          />

          <circle cx={272} cy={164} r={11} fill="#D91E36" stroke="#FFFFFF" strokeWidth={3} />
          <circle cx={915} cy={422} r={11} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={3} />
          <ForceVector x1={300} y1={194} x2={882} y2={406} accent={false} label="" />

          <SvgLabelPill tone="crimson" x={515} y={178} text="RIGID HOSPITAL: 0.4 s -> 1.2 g WHIP" fontSize={15} />
          <SvgLabelPill tone="cyan" x={845} y={356} text="ISOLATED HOSPITAL: 3.0 s -> 0.3 g" fontSize={15} />
          <SvgLabelPill tone="navy" x={600} y={596} text="STRETCHING PERIOD 7.5× DODGES THE EARTHQUAKE'S PEAK ENERGY BAND" fontSize={16} />
        </g>
      )}
    </svg>
  );
};

/**
 * 2. LrbShearHysteresisSim
 */
export const LrbShearHysteresisSim: React.FC<{
  mode?: "shim_bulge" | "hysteresis_loop";
  vertical?: boolean;
}> = ({ mode = "shim_bulge", vertical = false }) => {
  const frame = useCurrentFrame();
  const phase = (frame % 90) / 90;
  const shear = Math.sin(phase * Math.PI * 2);
  const crush = 0.5 + 0.5 * Math.sin((frame / 45) * Math.PI);

  if (vertical) {
    return (
      <svg viewBox="0 0 720 960" style={simStyle()}>
        {mode === "shim_bulge" ? (
          <g>
            {/* Top: Plain Rubber Bulges & Splits */}
            <rect x={12} y={10} width={696} height={372} rx={14} fill="rgba(11,37,78,0.88)" stroke="#D91E36" strokeWidth={3} />
            <SvgLabelPill tone="crimson" x={360} y={54} text="PLAIN RUBBER: BULGES & SPLITS" fontSize={24} />
            <ForceVector x1={360} y1={90} x2={360} y2={156} accent label="" />
            <path
              d={`M 186 ${166 + crush * 24} Q ${86 - crush * 36} 252 186 324 L 534 324 Q ${634 + crush * 36} 252 534 ${166 + crush * 24} Z`}
              fill="#1E293B"
              stroke="#D91E36"
              strokeWidth={4.5}
            />
            <path d="M 332 224 L 374 260 L 346 300" fill="none" stroke="#FCA5A5" strokeWidth={5.5} strokeLinecap="round" />
            <SvgHaloText x={360} y={362} text="500 t BALLOONS UNCONFINED SIDES" fontSize={24} fill="#FCA5A5" />

            {/* Bottom: 24 Bonded Steel Shims Lock Vertical Compression */}
            <rect x={12} y={404} width={696} height={380} rx={14} fill="rgba(11,37,78,0.88)" stroke="#38BDF8" strokeWidth={3} />
            <SvgLabelPill tone="cyan" x={360} y={448} text="24 STEEL SHIMS: 1,000× STIFF" fontSize={24} />
            {Array.from({ length: 7 }, (_, i) => {
              const frac = i / 6;
              const y = 498 + i * 30;
              const ox = shear * 54 * (1 - frac);
              return (
                <g key={`vs_${i}`}>
                  <rect x={176 + ox} y={y} width={368} height={18} rx={3} fill="#1E293B" stroke="#7DD3FC" strokeWidth={2} />
                  <rect x={176 + ox} y={y + 18} width={368} height={9} rx={1} fill="#E2E8F0" />
                </g>
              );
            })}
            <polygon
              points={`${326 + shear * 54},498 ${394 + shear * 54},498 394,708 326,708`}
              fill="#F5C84B"
              stroke="#FFFFFF"
              strokeWidth={3}
            />
            <SvgHaloText x={360} y={756} text="ZERO VERTICAL BULGE · SHEARS SMOOTH" fontSize={24} fill="#7DD3FC" />

            <SvgLabelPill tone="brass" x={360} y={832} text="1,000× VERT-TO-HORIZ RATIO" fontSize={24} />
          </g>
        ) : (
          <g>
            {/* Bilinear Hysteresis Loop (Portrait Full-Stage Bold, generous clearance above karaoke!) */}
            <rect x={12} y={10} width={696} height={592} rx={14} fill="rgba(11,37,78,0.88)" stroke="#7DD3FC" strokeWidth={3} />
            <line x1={360} y1={42} x2={360} y2={572} stroke="rgba(186,230,253,0.45)" strokeWidth={2.5} />
            <line x1={48} y1={310} x2={672} y2={310} stroke="rgba(186,230,253,0.45)" strokeWidth={2.5} />
            <SvgHaloText x={495} y={74} text="+SHEAR FORCE" fontSize={24} fill="#BAE6FD" />
            <SvgHaloText x={604} y={290} text="+80 cm" fontSize={24} fill="#F5C84B" />
            <SvgHaloText x={118} y={290} text="-80 cm" fontSize={24} fill="#F5C84B" />

            {/* Pure Elastic Dashed Line */}
            <line x1={116} y1={438} x2={604} y2={182} stroke="#94A3B8" strokeWidth={3.5} strokeDasharray="10 8" />

            {/* Fat Lead-Rubber Hysteresis Parallelogram */}
            <polygon
              points="116,512 196,262 604,108 524,358"
              fill="rgba(217, 30, 54, 0.36)"
              stroke="#F5C84B"
              strokeWidth={6.5}
              strokeLinejoin="round"
            />
            {(() => {
              const pts = [
                [116, 512],
                [196, 262],
                [604, 108],
                [524, 358],
              ];
              const seg = Math.floor(phase * 4) % 4;
              const lt = (phase * 4) % 1;
              const p0 = pts[seg];
              const p1 = pts[(seg + 1) % 4];
              const dx = p0[0] + (p1[0] - p0[0]) * lt;
              const dy = p0[1] + (p1[1] - p0[1]) * lt;
              return <circle cx={dx} cy={dy} r={14} fill="#FFFFFF" stroke="#D91E36" strokeWidth={4.5} />;
            })()}
            <SvgHaloText x={360} y={318} text="30% ENERGY -> HEAT" fontSize={28} fill="#FFFFFF" />
            <SvgHaloText x={515} y={536} text="PLAIN RUBBER (0%)" fontSize={22} fill="#CBD5E1" />

            <SvgLabelPill tone="crimson" x={360} y={664} text="10 MPa LEAD YIELD STOPS BOUNCE" fontSize={24} />
            <SvgLabelPill tone="brass" x={360} y={744} text="RIGID IN WIND · SELF-HEALS AT 20°C" fontSize={24} />
          </g>
        )}
      </svg>
    );
  }

  // Landscape 1200x640
  return (
    <svg viewBox="0 0 1200 640" style={simStyle()}>
      {mode === "shim_bulge" ? (
        <g>
          <SvgLabelPill anchor="start" tone="crimson" x={64} y={42} text="PLAIN RUBBER BLOCK: BULGES & TEARS AT 500 t" fontSize={16} />
          <SvgLabelPill anchor="end" tone="cyan" x={1136} y={42} text="24 STEEL SHIMS: 1,000× VERTICAL STIFFNESS" fontSize={16} />

          <rect x={44} y={86} width={536} height={470} rx={12} fill="rgba(11,37,78,0.82)" stroke="#D91E36" strokeWidth={2.4} />
          <ForceVector x1={312} y1={118} x2={312} y2={208} accent label="" />
          <SvgHaloText x={312} y={114} text="500 t COLUMN LOAD" fontSize={16} fill="#FCA5A5" />
          <rect x={162} y={214 + crush * 42} width={300} height={24} rx={3} fill="#CBD5E1" stroke="#FFFFFF" strokeWidth={2} />
          <path
            d={`M 186 ${238 + crush * 42} Q ${86 - crush * 44} 352 186 456 L 438 456 Q ${538 + crush * 44} 352 438 ${238 + crush * 42} Z`}
            fill="#1E293B"
            stroke="#D91E36"
            strokeWidth={3.5}
          />
          <path d="M 294 316 L 326 356 L 302 406" fill="none" stroke="#FCA5A5" strokeWidth={4.5} strokeLinecap="round" />
          <rect x={162} y={456} width={300} height={24} rx={3} fill="#CBD5E1" stroke="#FFFFFF" strokeWidth={2} />
          <SvgLabelPill tone="crimson" x={312} y={592} text="SIDEWAYS BULGE SPLITS PLAIN RUBBER OPEN" fontSize={15} />

          <rect x={620} y={86} width={536} height={470} rx={12} fill="rgba(11,37,78,0.82)" stroke="#38BDF8" strokeWidth={2.4} />
          <ForceVector x1={888} y1={118} x2={888} y2={182} accent={false} label="" />
          <SvgHaloText x={888} y={114} text="500 t LOAD · ZERO BULGE" fontSize={16} fill="#7DD3FC" />
          <rect x={734 + shear * 54} y={194} width={308} height={24} rx={3} fill="#CBD5E1" stroke="#FFFFFF" strokeWidth={2} />
          {Array.from({ length: 9 }, (_, i) => {
            const frac = i / 8;
            const y = 218 + i * 26;
            const ox = shear * 54 * (1 - frac);
            return (
              <g key={`ls_${i}`}>
                <rect x={754 + ox} y={y} width={268} height={17} rx={2} fill="#1E293B" stroke="#7DD3FC" strokeWidth={1.6} />
                <rect x={754 + ox} y={y + 17} width={268} height={8} rx={1} fill="#E2E8F0" />
              </g>
            );
          })}
          <polygon
            points={`${862 + shear * 54},218 ${914 + shear * 54},218 914,454 862,454`}
            fill="#F5C84B"
            stroke="#FFFFFF"
            strokeWidth={2.6}
          />
          <rect x={734} y={454} width={308} height={24} rx={3} fill="#CBD5E1" stroke="#FFFFFF" strokeWidth={2} />
          <SvgHaloText x={888} y={518} text="STEEL SHIMS CLAMP BULGE · DECK-OF-CARDS SHEAR" fontSize={15} fill="#F5C84B" />
          <SvgLabelPill tone="brass" x={888} y={592} text="1,000× VERTICAL-TO-HORIZONTAL STIFFNESS RATIO" fontSize={15} />
        </g>
      ) : (
        <g>
          <SvgLabelPill anchor="start" tone="crimson" x={64} y={40} text="HYSTERESIS AREA = 30% QUAKE ENERGY -> HEAT" fontSize={16} />
          <SvgLabelPill anchor="end" tone="cyan" x={1136} y={40} text="PURE LEAD RECRYSTALLIZES AT 20°C" fontSize={16} />

          {/* Left Plot: Force-Displacement Hysteresis Loop (ZERO text touching any stroke!) */}
          <rect x={52} y={84} width={688} height={470} rx={12} fill="rgba(11,37,78,0.84)" stroke="#7DD3FC" strokeWidth={2.4} />
          <line x1={396} y1={112} x2={396} y2={526} stroke="rgba(186,230,253,0.4)" strokeWidth={2} />
          <line x1={88} y1={320} x2={704} y2={320} stroke="rgba(186,230,253,0.4)" strokeWidth={2} />
          <SvgHaloText x={478} y={132} text="+SHEAR FORCE" fontSize={16} fill="#BAE6FD" />
          <SvgHaloText x={656} y={302} text="+80 cm" fontSize={16} fill="#F5C84B" />
          <SvgHaloText x={136} y={302} text="-80 cm" fontSize={16} fill="#F5C84B" />

          {/* Elastic Rubber Dashed Reference + Clean Open-Space Callout Bottom-Right */}
          <line x1={152} y1={432} x2={640} y2={208} stroke="#94A3B8" strokeWidth={3} strokeDasharray="8 6" />
          <line x1={554} y1={460} x2={486} y2={284} stroke="rgba(203,213,225,0.55)" strokeWidth={1.6} strokeDasharray="4 4" />
          <circle cx={486} cy={284} r={4.5} fill="#CBD5E1" />
          <SvgHaloText x={568} y={482} text="PLAIN RUBBER (0% DAMP)" fontSize={15} fill="#CBD5E1" />

          <polygon
            points="152,484 224,274 640,156 568,366"
            fill="rgba(217, 30, 54, 0.34)"
            stroke="#F5C84B"
            strokeWidth={5.5}
            strokeLinejoin="round"
          />
          {(() => {
            const pts = [
              [152, 484],
              [224, 274],
              [640, 156],
              [568, 366],
            ];
            const seg = Math.floor(phase * 4) % 4;
            const lt = (phase * 4) % 1;
            const p0 = pts[seg];
            const p1 = pts[(seg + 1) % 4];
            const dx = p0[0] + (p1[0] - p0[0]) * lt;
            const dy = p0[1] + (p1[1] - p0[1]) * lt;
            return <circle cx={dx} cy={dy} r={11} fill="#FFFFFF" stroke="#D91E36" strokeWidth={4} />;
          })()}
          <SvgHaloText x={396} y={326} text="DISSIPATED HEAT" fontSize={19} fill="#FFFFFF" />

          {/* Right Panel: Lead Crystal Grain Yield & 20°C Recrystallization */}
          <rect x={768} y={84} width={380} height={470} rx={12} fill="rgba(11,37,78,0.84)" stroke="#F5C84B" strokeWidth={2.4} />
          <SvgHaloText x={958} y={126} text="99.9% PURE LEAD CORE" fontSize={18} fill="#F5C84B" />
          {Array.from({ length: 5 }, (_, row) =>
            Array.from({ length: 6 }, (_, col) => {
              const gx = 828 + col * 52 + shear * (row - 2) * 8;
              const gy = 186 + row * 48;
              return (
                <circle
                  key={`atom_${row}_${col}`}
                  cx={gx}
                  cy={gy}
                  r={11}
                  fill={Math.abs(shear) > 0.55 ? "#F59E0B" : "#7DD3FC"}
                  stroke="#FFFFFF"
                  strokeWidth={2}
                />
              );
            }),
          )}
          <SvgLabelPill tone="crimson" x={958} y={448} text="YIELDS PLASTICALLY AT 10 MPa" fontSize={15} />
          <SvgLabelPill tone="cyan" x={958} y={508} text="SELF-HEALS AT 20°C ROOM TEMP" fontSize={15} />
          <SvgLabelPill tone="navy" x={600} y={596} text="RIGID IN 150 km/h WIND · PLASTIC ENERGY SINK IN M9.0 QUAKES" fontSize={16} />
        </g>
      )}
    </svg>
  );
};

/**
 * 3. FrictionPendulumConcaveSim
 */
export const FrictionPendulumConcaveSim: React.FC<{
  mode?: "torsion_vs_sync" | "concave_lift";
  vertical?: boolean;
}> = ({ mode = "torsion_vs_sync", vertical = false }) => {
  const frame = useCurrentFrame();
  const swingHeavy = Math.sin((frame / 54) * Math.PI * 2);
  const swingLight = Math.sin((frame / 30) * Math.PI * 2);
  const swingSync = Math.sin((frame / 48) * Math.PI * 2);

  if (vertical) {
    const sx = swingSync * 165;
    const liftY = (sx * sx) / 310;
    return (
      <svg viewBox="0 0 720 960" style={simStyle()}>
        {mode === "torsion_vs_sync" ? (
          <g>
            {/* Top: Rubber Pads Twist Uneven Wings */}
            <rect x={12} y={10} width={696} height={372} rx={14} fill="rgba(11,37,78,0.88)" stroke="#D91E36" strokeWidth={3} />
            <SvgLabelPill tone="crimson" x={360} y={54} text="PLAIN RUBBER: MASS TWISTS SLAB" fontSize={24} />
            <rect x={64 + swingHeavy * 28} y={114} width={274} height={192} rx={8} fill="rgba(217,30,54,0.34)" stroke="#FFFFFF" strokeWidth={3.2} />
            <SvgHaloText x={201 + swingHeavy * 28} y={200} text="500 t MRI" fontSize={28} fill="#FFFFFF" />
            <SvgHaloText x={201 + swingHeavy * 28} y={242} text="SLOW SWAY" fontSize={22} fill="#FCA5A5" />
            <rect x={392 + swingLight * 36} y={148} width={264} height={158} rx={8} fill="rgba(148,163,184,0.34)" stroke="#FFFFFF" strokeWidth={3.2} />
            <SvgHaloText x={524 + swingLight * 36} y={222} text="200 t GLASS" fontSize={28} fill="#FFFFFF" />
            <SvgHaloText x={524 + swingLight * 36} y={264} text="FAST SNAP" fontSize={22} fill="#F5C84B" />
            <SvgHaloText x={360} y={356} text="OUT-OF-PHASE SWAY CRACKS GIRDERS" fontSize={23} fill="#FCA5A5" />

            {/* Bottom: Friction Pendulums Sync Both Wings at 4.0 s */}
            <rect x={12} y={404} width={696} height={380} rx={14} fill="rgba(11,37,78,0.88)" stroke="#38BDF8" strokeWidth={3} />
            <SvgLabelPill tone="cyan" x={360} y={448} text="PENDULUM: BOTH SYNC AT 4.0 s" fontSize={24} />
            <g transform={`translate(${(swingSync * 34).toFixed(1)}, 0)`}>
              <rect x={76} y={504} width={284} height={192} rx={8} fill="rgba(56,189,248,0.32)" stroke="#FFFFFF" strokeWidth={3.2} />
              <SvgHaloText x={218} y={590} text="500 t MRI" fontSize={28} fill="#FFFFFF" />
              <SvgHaloText x={218} y={634} text="T = 4.0 s" fontSize={25} fill="#F5C84B" />
              <rect x={360} y={538} width={284} height={158} rx={8} fill="rgba(245,200,75,0.28)" stroke="#FFFFFF" strokeWidth={3.2} />
              <SvgHaloText x={502} y={612} text="200 t GLASS" fontSize={28} fill="#FFFFFF" />
              <SvgHaloText x={502} y={656} text="T = 4.0 s" fontSize={25} fill="#F5C84B" />
            </g>
            <SvgHaloText x={360} y={756} text="T = 2π·√(R/g) · MASS CANCELS" fontSize={25} fill="#F5C84B" />

            <SvgLabelPill tone="brass" x={360} y={832} text="ZERO TORSIONAL TWIST" fontSize={25} />
          </g>
        ) : (
          <g>
            <rect x={12} y={10} width={696} height={588} rx={14} fill="rgba(11,37,78,0.88)" stroke="#7DD3FC" strokeWidth={3} />
            <line x1={360} y1={62} x2={360 + sx} y2={446 - liftY} stroke="rgba(245,200,75,0.55)" strokeWidth={2.8} strokeDasharray="10 8" />
            <circle cx={360} cy={62} r={9} fill="#F5C84B" />
            <SvgHaloText x={360} y={108} text="DISH RADIUS R = 4.0 m" fontSize={26} fill="#F5C84B" />

            <path d="M 52 408 Q 360 564 668 408 L 668 548 L 52 548 Z" fill="#475569" stroke="#E2E8F0" strokeWidth={3.5} />
            <path d="M 52 408 Q 360 564 668 408" fill="none" stroke="#38BDF8" strokeWidth={7} />

            <g transform={`translate(${(360 + sx).toFixed(1)}, ${(448 - liftY).toFixed(1)})`}>
              <rect x={-64} y={-28} width={128} height={54} rx={12} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={3.5} />
              <rect x={-74} y={-140} width={148} height={104} rx={7} fill="rgba(56,189,248,0.34)" stroke="#FFFFFF" strokeWidth={3.2} />
              <SvgHaloText x={0} y={-80} text="100,000 t" fontSize={24} fill="#FFFFFF" />
            </g>

            <ForceVector x1={360 + sx} y1={232 - liftY} x2={360} y2={232} accent label="" />
            <SvgHaloText x={360} y={186} text={`GRAVITY LIFT +${Math.round(liftY * 0.8)} mm`} fontSize={25} fill="#F5C84B" />

            <SvgLabelPill tone="crimson" x={360} y={664} text="PTFE FRICTION BURNS ENERGY" fontSize={25} />
            <SvgLabelPill tone="brass" x={360} y={746} text="GRAVITY PULLS BACK TO ZERO" fontSize={25} />
          </g>
        )}
      </svg>
    );
  }

  // Landscape 1200x640
  const lsx = swingSync * 220;
  const llift = (lsx * lsx) / 680;
  return (
    <svg viewBox="0 0 1200 640" style={simStyle()}>
      {mode === "torsion_vs_sync" ? (
        <g>
          <SvgLabelPill anchor="start" tone="crimson" x={64} y={42} text="RUBBER PADS: T DEPENDS ON MASS -> TWIST" fontSize={16} />
          <SvgLabelPill anchor="end" tone="cyan" x={1136} y={42} text="FRICTION PENDULUM: T = 2π·√(R/g) = 4.0 s" fontSize={16} />

          <rect x={44} y={86} width={536} height={470} rx={12} fill="rgba(11,37,78,0.82)" stroke="#D91E36" strokeWidth={2.4} />
          <rect x={92 + swingHeavy * 26} y={180} width={205} height={240} rx={6} fill="rgba(217,30,54,0.3)" stroke="#FFFFFF" strokeWidth={2.6} />
          <SvgHaloText x={194 + swingHeavy * 26} y={292} text="500 t MRI" fontSize={18} fill="#FFFFFF" />
          <SvgHaloText x={194 + swingHeavy * 26} y={322} text="SLOW SWAY" fontSize={15} fill="#FCA5A5" />
          <rect x={324 + swingLight * 36} y={240} width={205} height={180} rx={6} fill="rgba(148,163,184,0.3)" stroke="#FFFFFF" strokeWidth={2.6} />
          <SvgHaloText x={426 + swingLight * 36} y={325} text="200 t GLASS" fontSize={18} fill="#FFFFFF" />
          <SvgHaloText x={426 + swingLight * 36} y={355} text="FAST SNAP" fontSize={15} fill="#F5C84B" />
          <SvgHaloText x={312} y={492} text="UNEQUAL MASS WRINGS FLOOR SLABS LIKE A TOWEL" fontSize={15} fill="#FCA5A5" />
          <SvgLabelPill tone="crimson" x={312} y={592} text="TORSIONAL TWIST CRACKS TRANSFER GIRDERS" fontSize={15} />

          <rect x={620} y={86} width={536} height={470} rx={12} fill="rgba(11,37,78,0.82)" stroke="#38BDF8" strokeWidth={2.4} />
          <g transform={`translate(${(swingSync * 36).toFixed(1)}, 0)`}>
            <rect x={682} y={180} width={205} height={240} rx={6} fill="rgba(56,189,248,0.28)" stroke="#FFFFFF" strokeWidth={2.6} />
            <SvgHaloText x={784} y={292} text="500 t MRI" fontSize={18} fill="#FFFFFF" />
            <SvgHaloText x={784} y={322} text="T = 4.0 s" fontSize={16} fill="#F5C84B" />
            <rect x={887} y={240} width={205} height={180} rx={6} fill="rgba(245,200,75,0.25)" stroke="#FFFFFF" strokeWidth={2.6} />
            <SvgHaloText x={989} y={325} text="200 t GLASS" fontSize={18} fill="#FFFFFF" />
            <SvgHaloText x={989} y={355} text="T = 4.0 s" fontSize={16} fill="#F5C84B" />
          </g>
          <SvgHaloText x={888} y={492} text="DISH CURVATURE R = 4.0 m LOCKS BOTH WINGS TOGETHER" fontSize={15} fill="#7DD3FC" />
          <SvgLabelPill tone="brass" x={888} y={592} text="MASS DROPS COMPLETELY OUT OF PENDULUM PERIOD" fontSize={15} />
        </g>
      ) : (
        <g>
          <SvgLabelPill anchor="start" tone="brass" x={64} y={40} text="CONCAVE STAINLESS BOWL · RADIUS R = 4.0 m" fontSize={16} />
          <SvgLabelPill anchor="end" tone="cyan" x={1136} y={40} text="GRAVITY RESTORING FORCE: F = W · (x / R)" fontSize={16} />

          <rect x={64} y={84} width={1072} height={470} rx={12} fill="rgba(11,37,78,0.84)" stroke="#7DD3FC" strokeWidth={2.4} />
          <line x1={600} y1={116} x2={600 + lsx} y2={428 - llift} stroke="rgba(245,200,75,0.55)" strokeWidth={2.2} strokeDasharray="8 6" />
          <circle cx={600} cy={116} r={7} fill="#F5C84B" />
          <SvgHaloText x={600} y={146} text="SPHERICAL CURVATURE CENTER (R = 4.0 m)" fontSize={15} fill="#F5C84B" />

          <path d="M 190 388 Q 600 546 1010 388 L 1010 512 L 190 512 Z" fill="#475569" stroke="#E2E8F0" strokeWidth={3} />
          <path d="M 190 388 Q 600 546 1010 388" fill="none" stroke="#38BDF8" strokeWidth={6} />

          <g transform={`translate(${(600 + lsx).toFixed(1)}, ${(436 - llift).toFixed(1)})`}>
            <rect x={-56} y={-24} width={112} height={44} rx={10} fill="#D99B26" stroke="#FFFFFF" strokeWidth={3} />
            <rect x={-50} y={20} width={100} height={10} rx={3} fill="#FFFFFF" />
            <rect x={-94} y={-122} width={188} height={94} rx={6} fill="rgba(56,189,248,0.3)" stroke="#FFFFFF" strokeWidth={2.6} />
            <SvgHaloText x={0} y={-70} text="100,000 t LOAD" fontSize={17} fill="#FFFFFF" />
          </g>
          <ForceVector x1={600 + lsx} y1={276 - llift} x2={600} y2={276} accent label="" />
          <SvgLabelPill tone="crimson" x={600} y={596} text="SLIDING FRICTION BURNS ENERGY · GRAVITY PULLS HOSPITAL BACK TO ZERO" fontSize={16} />
        </g>
      )}
    </svg>
  );
};

/**
 * 4. MoatUtilityFlexJointSim
 */
export const MoatUtilityFlexJointSim: React.FC<{
  mode?: "moat_plates" | "flex_ball_loop";
  vertical?: boolean;
}> = ({ mode = "moat_plates", vertical = false }) => {
  const frame = useCurrentFrame();
  const shift = Math.sin((frame / 54) * Math.PI * 2);
  const earthDx = shift * 44;
  const flowPhase = (frame % 36) / 36;

  if (vertical) {
    return (
      <svg viewBox="0 0 720 960" style={simStyle()}>
        {mode === "moat_plates" ? (
          <g>
            <rect x={12} y={10} width={696} height={592} rx={14} fill="rgba(11,37,78,0.88)" stroke="#7DD3FC" strokeWidth={3} />
            <g transform={`translate(${(earthDx * 0.85).toFixed(1)}, 0)`}>
              <rect x={44} y={208} width={174} height={356} rx={5} fill="#334155" stroke="#93C5FD" strokeWidth={2.8} />
              <SvgHaloText x={131} y={368} text="MOVING" fontSize={25} fill="#F5C84B" />
              <SvgHaloText x={131} y={406} text="STREET" fontSize={25} fill="#F5C84B" />
            </g>

            <rect x={262} y={208} width={128} height={356} fill="rgba(217,30,54,0.22)" stroke="#D91E36" strokeWidth={2.6} strokeDasharray="10 6" />
            <SvgHaloText x={326} y={148} text="100 cm" fontSize={26} fill="#F5C84B" />

            <line
              x1={218 + earthDx * 0.85}
              y1={206}
              x2={390}
              y2={206 - Math.max(0, earthDx) * 1.15}
              stroke="#F5C84B"
              strokeWidth={11}
              strokeLinecap="round"
            />

            <rect x={390} y={96} width={286} height={380} rx={7} fill="rgba(56,189,248,0.28)" stroke="#FFFFFF" strokeWidth={3.5} />
            <SvgHaloText x={533} y={268} text="FLOATING" fontSize={28} fill="#FFFFFF" />
            <SvgHaloText x={533} y={310} text="HOSPITAL" fontSize={28} fill="#FFFFFF" />
            <polygon
              points={`494,476 572,476 ${572 + earthDx * 0.85},564 ${494 + earthDx * 0.85},564`}
              fill="#1E293B"
              stroke="#F5C84B"
              strokeWidth={3}
            />

            <SvgLabelPill tone="crimson" x={360} y={664} text="100 cm MOAT = 80 + 20 cm MARGIN" fontSize={24} />
            <SvgLabelPill tone="brass" x={360} y={746} text="HINGED STEEL PLATES POP ASIDE" fontSize={24} />
          </g>
        ) : (
          <g>
            <rect x={12} y={10} width={696} height={592} rx={14} fill="rgba(11,37,78,0.88)" stroke="#7DD3FC" strokeWidth={3} />
            <rect x={44 + earthDx * 0.65} y={96} width={144} height={456} rx={5} fill="#334155" stroke="#93C5FD" strokeWidth={2.8} />
            <SvgHaloText x={116 + earthDx * 0.65} y={152} text="CITY" fontSize={24} fill="#F5C84B" />
            <SvgHaloText x={116 + earthDx * 0.65} y={186} text="MAIN" fontSize={24} fill="#F5C84B" />

            <rect x={532} y={96} width={144} height={456} rx={5} fill="rgba(56,189,248,0.28)" stroke="#FFFFFF" strokeWidth={2.8} />
            <SvgHaloText x={604} y={152} text="ICU" fontSize={24} fill="#FFFFFF" />
            <SvgHaloText x={604} y={186} text="CORE" fontSize={24} fill="#FFFFFF" />

            <path
              d={`M ${188 + earthDx * 0.65} 268 L ${266 + earthDx * 0.35} 268 C 292 480, 428 480, 454 268 L 532 268`}
              fill="none"
              stroke="#E2E8F0"
              strokeWidth={22}
              strokeLinecap="round"
            />
            <path
              d={`M ${188 + earthDx * 0.65} 268 L ${266 + earthDx * 0.35} 268 C 292 480, 428 480, 454 268 L 532 268`}
              fill="none"
              stroke="#38BDF8"
              strokeWidth={10}
              strokeDasharray="22 18"
              strokeDashoffset={-flowPhase * 80}
            />
            <circle cx={266 + earthDx * 0.35} cy={268} r={26} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={3.5} />
            <circle cx={454} cy={268} r={26} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={3.5} />
            <SvgHaloText x={360} y={512} text="360° SPHERICAL BALL JOINTS" fontSize={25} fill="#F5C84B" />

            <SvgLabelPill tone="cyan" x={360} y={664} text="SWIVELS ACROSS ±90 cm SHIFT" fontSize={24} />
            <SvgLabelPill tone="crimson" x={360} y={746} text="ZERO OXYGEN OR WATER LOSS" fontSize={24} />
          </g>
        )}
      </svg>
    );
  }

  // Landscape 1200x640
  return (
    <svg viewBox="0 0 1200 640" style={simStyle()}>
      {mode === "moat_plates" ? (
        <g>
          <SvgLabelPill anchor="start" tone="crimson" x={64} y={40} text="100 cm MOAT: 80 cm QUAKE + 20 cm MARGIN" fontSize={16} />
          <SvgLabelPill anchor="end" tone="brass" x={1136} y={40} text="SACRIFICIAL HINGED PLATES + HUNG ELEVATOR PIT" fontSize={16} />

          <rect x={56} y={84} width={1088} height={470} rx={12} fill="rgba(11,37,78,0.84)" stroke="#7DD3FC" strokeWidth={2.4} />
          {/* Moving Street Retaining Wall & Bedrock Left */}
          <g transform={`translate(${earthDx.toFixed(1)}, 0)`}>
            <rect x={92} y={248} width={220} height={276} rx={4} fill="#334155" stroke="#93C5FD" strokeWidth={2.4} />
            <rect x={92} y={474} width={1016} height={50} rx={4} fill="#1E293B" stroke="#93C5FD" strokeWidth={2.2} />
            <SvgHaloText x={202} y={358} text="SHAKING CITY" fontSize={18} fill="#F5C84B" />
            <SvgHaloText x={202} y={388} text="SIDEWALK ±80 cm" fontSize={16} fill="#F5C84B" />
          </g>

          {/* Open 100 cm Perimeter Concrete Moat — DimensionLine high & centered clear of wall & cover plate! */}
          <rect x={356} y={248} width={132} height={226} fill="rgba(217,30,54,0.18)" stroke="#D91E36" strokeWidth={2.2} strokeDasharray="8 6" />
          <DimensionLine x1={356} y1={174} x2={488} y2={174} label="100 cm" color={V10_COLORS.brass} />

          {/* Sacrificial Hinged Stainless Steel Cover Plate popping up cleanly */}
          <line
            x1={312 + earthDx}
            y1={246}
            x2={488}
            y2={246 - Math.max(0, earthDx) * 0.95}
            stroke="#F5C84B"
            strokeWidth={8}
            strokeLinecap="round"
          />

          {/* Calm Floating Hospital Superstructure + Hung Elevator Pit (clean centered text + >= 18px cm clearance!) */}
          <rect x={488} y={136} width={580} height={268} rx={6} fill="rgba(56,189,248,0.24)" stroke="#FFFFFF" strokeWidth={3} />
          <SvgHaloText x={682} y={258} text="100,000 t FLOATING HOSPITAL" fontSize={19} fill="#FFFFFF" />
          {/* Hung Steel Elevator Shaft hovering cleanly above moving bedrock */}
          <rect x={872} y={152} width={144} height={284} rx={4} fill="rgba(245,200,75,0.24)" stroke="#F5C84B" strokeWidth={2.8} strokeDasharray="7 4" />
          <SvgHaloText x={944} y={272} text="HUNG" fontSize={18} fill="#F5C84B" />
          <SvgHaloText x={944} y={300} text="ELEVATOR" fontSize={18} fill="#F5C84B" />
          <SvgHaloText x={944} y={328} text="PIT" fontSize={18} fill="#F5C84B" />
          <SvgHaloText x={944} y={462} text="60 cm AIR GAP" fontSize={18} fill="#7DD3FC" />

          {[560, 720].map((px, pi) => (
            <polygon
              key={`mpad_${pi}`}
              points={`${px - 28},404 ${px + 28},404 ${px + 28 + earthDx},474 ${px - 28 + earthDx},474`}
              fill="#1E293B"
              stroke="#F5C84B"
              strokeWidth={2.4}
            />
          ))}
          <SvgLabelPill tone="navy" x={600} y={596} text="PERIMETER MOAT PREVENTS SIDEWALK BATTERING-RAM IMPACT" fontSize={16} />
        </g>
      ) : (
        <g>
          <SvgLabelPill anchor="start" tone="cyan" x={64} y={40} text="ARTICULATED U-LOOP · ±90 cm 3D TRAVEL" fontSize={16} />
          <SvgLabelPill anchor="end" tone="crimson" x={1136} y={40} text="OXYGEN, FIRE MAINS & POWER STAY UNBROKEN" fontSize={16} />

          <rect x={56} y={84} width={1088} height={470} rx={12} fill="rgba(11,37,78,0.84)" stroke="#7DD3FC" strokeWidth={2.4} />
          <rect x={92 + earthDx * 0.8} y={142} width={176} height={370} rx={5} fill="#334155" stroke="#93C5FD" strokeWidth={2.4} />
          <SvgHaloText x={180 + earthDx * 0.8} y={316} text="CITY UTILITY" fontSize={18} fill="#F5C84B" />
          <SvgHaloText x={180 + earthDx * 0.8} y={346} text="WALL (±80 cm)" fontSize={16} fill="#F5C84B" />

          <rect x={932} y={142} width={176} height={370} rx={5} fill="rgba(56,189,248,0.28)" stroke="#FFFFFF" strokeWidth={2.4} />
          <SvgHaloText x={1020} y={316} text="FLOATING" fontSize={18} fill="#FFFFFF" />
          <SvgHaloText x={1020} y={346} text="HOSPITAL" fontSize={18} fill="#FFFFFF" />

          <path
            d={`M ${268 + earthDx * 0.8} 258 L ${424 + earthDx * 0.45} 258 C 468 486, 732 486, 776 258 L 932 258`}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth={22}
            strokeLinecap="round"
          />
          <path
            d={`M ${268 + earthDx * 0.8} 258 L ${424 + earthDx * 0.45} 258 C 468 486, 732 486, 776 258 L 932 258`}
            fill="none"
            stroke="#38BDF8"
            strokeWidth={9}
            strokeDasharray="22 18"
            strokeDashoffset={-flowPhase * 80}
          />
          <circle cx={424 + earthDx * 0.45} cy={258} r={26} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={3.2} />
          <circle cx={776} cy={258} r={26} fill="#F5C84B" stroke="#FFFFFF" strokeWidth={3.2} />
          <SvgHaloText x={424 + earthDx * 0.45} y={208} text="BALL JOINT A" fontSize={16} fill="#F5C84B" />
          <SvgHaloText x={776} y={208} text="BALL JOINT B" fontSize={16} fill="#F5C84B" />
          <SvgHaloText x={600} y={482} text="BRAIDED STAINLESS FLEX HOSE · 360° ARTICULATION" fontSize={17} fill="#7DD3FC" />

          <SvgLabelPill tone="brass" x={600} y={596} text="RIGID PIPES SNAP IN 0.5 s · BALL-JOINT U-LOOPS HOLD FULL PRESSURE" fontSize={16} />
        </g>
      )}
    </svg>
  );
};
