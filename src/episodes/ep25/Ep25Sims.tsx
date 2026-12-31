import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  DimensionLine,
  DrawOnPath,
  ForceVector,
  SvgHaloText,
  SvgLabelPill,
  V10_COLORS,
  V10_FONTS,
} from "../../components/v10";

/**
 * Shared Blueprint Earth Ep25 Hydraulic & Geotechnical Physics Simulators (v12.4).
 * All 4 simulators support both 16:9 (1280x540) and 9:16 vertical stacked (860x760, strictly
 * clamped x <= 700 so zero graphics/labels cross YouTube's x > 905 right rail),
 * strictly obey true SI unit casing (hp, atm, m³, t/s, km/h), zero bare red-on-blue text,
 * zero text labels on diagonal/short ForceVectors, and 100% --gl=swangle safety.
 */

/* ============================================================================
 * 1. VORTEX DROP SHAFT SIMULATOR (Ch02)
 *    mode="freefall_shock": 50m straight plunge -> 110 km/h slab smash + cavitation + air geyser
 *    mode="spiral_vortex":  Tangential spiral ramp -> wall-hugging helical film + hollow air-vent core
 * ============================================================================ */
export const VortexDropShaftSim: React.FC<{
  mode?: "freefall_shock" | "spiral_vortex";
  vertical?: boolean;
}> = ({ mode = "spiral_vortex", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [4, Math.min(68, Math.max(24, durationInFrames - 12))], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.24);
  const isVortex = mode === "spiral_vortex";

  const vb = vertical ? "0 0 860 760" : "0 0 1280 540";
  const sx = vertical ? 240 : 490;
  const sw = 260;
  const topY = vertical ? 120 : 72;
  const botY = vertical ? 540 : 458;
  const cx = sx + sw / 2;

  return (
    <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
      {/* Surface Weir Lip & Ground Line */}
      <line x1={40} y1={topY} x2={sx} y2={topY} stroke="#FFFFFF" strokeWidth={2.5} />
      <line x1={sx + sw} y1={topY} x2={vertical ? 700 : 1240} y2={topY} stroke="#FFFFFF" strokeWidth={2.5} />
      {/* Incoming Overflow Weir Sheet */}
      <path
        d={`M ${sx - 120} ${topY - 22} L ${sx} ${topY - 22} Q ${sx + 18} ${topY - 20} ${sx + 24} ${topY + 18}`}
        fill="none"
        stroke="#38BDF8"
        strokeWidth={14}
        strokeLinecap="round"
      />

      {/* 70 m Deep Concrete Cylindrical Shaft Cutaway */}
      <rect
        x={sx}
        y={topY}
        width={sw}
        height={botY - topY}
        rx={6}
        fill="rgba(10,31,58,0.68)"
        stroke={isVortex ? V10_COLORS.brass : V10_COLORS.crimsonPillBg}
        strokeWidth={3}
      />
      {/* Heavy Concrete Floor Slab */}
      <rect x={sx - 16} y={botY} width={sw + 32} height={24} rx={3} fill="rgba(248,250,253,0.28)" stroke="#FFFFFF" strokeWidth={2} />

      {!isVortex ? (
        <g>
          {/* Violent Free-Fall Vertical Waterfall Column */}
          <rect
            x={cx - 34}
            y={topY + 10}
            width={68}
            height={(botY - topY - 14) * Math.max(0.28, p)}
            fill="rgba(56,189,248,0.52)"
            stroke="#7DD3FC"
            strokeWidth={2}
          />
          {/* Imploding Cavitation Bubbles & Shock Ring at Slab Floor */}
          <ellipse
            cx={cx}
            cy={botY - 8}
            rx={62 + pulse * 18}
            ry={14 + pulse * 5}
            fill="rgba(217,30,54,0.44)"
            stroke="#FCA5A5"
            strokeWidth={2.4}
          />
          {[-42, -14, 18, 44].map((dx, i) => (
            <circle
              key={i}
              cx={cx + dx}
              cy={botY - 26 - ((frame * 3 + i * 21) % 68)}
              r={5 + (i % 2) * 2.5}
              fill="#FFFFFF"
              opacity={0.78}
            />
          ))}
          {/* Upward Air-Geyser Blowback Arrow */}
          <ForceVector x1={cx + 76} y1={botY - 90} x2={cx + 76} y2={topY + 55} label="" accent startFrame={8} />
          <ForceVector x1={cx - 76} y1={topY + 55} x2={cx - 76} y2={botY - 80} label="" startFrame={4} />
        </g>
      ) : (
        <g>
          {/* Tangential Wall-Hugging Spiral Vortex Ribbons */}
          {[0, 1, 2, 3].map((turn) => {
            const ty = topY + 34 + turn * ((botY - topY - 84) / 3.4);
            return (
              <DrawOnPath
                key={turn}
                d={`M ${sx + 10} ${ty} Q ${cx} ${ty + 34} ${sx + sw - 10} ${ty + 22} Q ${cx} ${ty + 54} ${sx + 10} ${ty + 66}`}
                startFrame={4 + turn * 5}
                durFrames={22}
                weight="hero"
                color="#38BDF8"
              />
            );
          })}
          {/* Hollow Central Venting Air Core Column */}
          <rect
            x={cx - 26}
            y={topY + 12}
            width={52}
            height={botY - topY - 46}
            rx={18}
            fill="rgba(245,200,75,0.16)"
            stroke={V10_COLORS.brass}
            strokeWidth={2}
            strokeDasharray="8 6"
          />
          <ForceVector x1={cx} y1={botY - 92} x2={cx} y2={topY + 46} label="" startFrame={10} />
          {/* Calm Pressurized Water Cushion at Base */}
          <rect x={sx + 4} y={botY - 42} width={sw - 8} height={40} fill="rgba(56,189,248,0.48)" />
        </g>
      )}

      {/* Depth Caliper */}
      <DimensionLine x1={sx - 34} y1={topY} x2={sx - 34} y2={botY} label="70 m" side="left" offset={12} startFrame={6} />

      {/* Clean Parked Callouts (16:9 side lanes vs 9:16 left-biased safe lanes x <= 700) */}
      {!vertical ? (
        isVortex ? (
          <g>
            <SvgLabelPill x={225} y={195} text="TANGENTIAL SPIRAL RAMP" subtext="SPINS INFLOW AGAINST WALL" tone="cyan" fontSize={16} subFontSize={12} />
            <SvgLabelPill x={225} y={345} text="WALL FRICTION BRAKE" subtext="BLEEDS DROP ENERGY SMOOTHLY" tone="brass" fontSize={16} subFontSize={12} />
            <SvgLabelPill x={1025} y={195} text="HOLLOW AIR-VENT CORE" subtext="ZERO EXPLOSIVE GEYSER BLOWBACK" tone="brass" fontSize={16} subFontSize={12} />
            <SvgLabelPill x={1025} y={345} text="SHAFTS 3 & 5 VORTEX" subtext="CALM TRANSITION TO TUNNEL" tone="navy" fontSize={16} subFontSize={12} />
          </g>
        ) : (
          <g>
            <SvgLabelPill x={225} y={195} text="50 m STRAIGHT PLUNGE" subtext="HITS > 110 km/h AT FLOOR" tone="crimson" fontSize={16} subFontSize={12} />
            <SvgLabelPill x={225} y={345} text="CAVITATION PITTING" subtext="BUBBLES CHEW REINFORCED SLAB" tone="crimson" fontSize={16} subFontSize={12} />
            <SvgLabelPill x={1025} y={195} text="AIR-GEYSER BLOWBACK" subtext="TRAPPED POCKETS ERUPT UPWARD" tone="crimson" fontSize={16} subFontSize={12} />
            <SvgLabelPill x={1025} y={345} text="NAIVE DROP FAILS" subtext="DESTROYS UNPROTECTED CONCRETE" tone="navy" fontSize={16} subFontSize={12} />
          </g>
        )
      ) : isVortex ? (
        <g>
          <SvgLabelPill x={360} y={56} text="SHAFTS 3 & 5 SPIRAL VORTEX" subtext="WALL FRICTION BLEEDS 110 km/h DROP" tone="brass" fontSize={17} subFontSize={12} />
          <SvgLabelPill x={360} y={640} text="HOLLOW CENTER AIR CORE" subtext="VENTS TRAPPED GAS · ZERO GEYSER" tone="cyan" fontSize={17} subFontSize={12} />
        </g>
      ) : (
        <g>
          <SvgLabelPill x={360} y={56} text="50 m VERTICAL FREE-FALL" subtext="> 110 km/h LIQUID JACKHAMMER" tone="crimson" fontSize={17} subFontSize={12} />
          <SvgLabelPill x={360} y={640} text="CAVITATION & AIR BLOWBACK" subtext="CHEWS CONCRETE · ERUPTS UPWARD" tone="crimson" fontSize={17} subFontSize={12} />
        </g>
      )}
    </svg>
  );
};

/* ============================================================================
 * 2. SLURRY SHIELD TUNNEL SIMULATOR (Ch03)
 *    mode="open_collapse":  Unpressurized bore under Route 16 -> 5 atm wet clay cave-in
 *    mode="slurry_balance": Pressurized bentonite slurry shield + precast 10.6m concrete segments
 * ============================================================================ */
export const SlurryShieldTunnelSim: React.FC<{
  mode?: "open_collapse" | "slurry_balance";
  vertical?: boolean;
}> = ({ mode = "slurry_balance", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const adv = interpolate(frame, [4, Math.min(80, Math.max(24, durationInFrames - 10))], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const isSafe = mode === "slurry_balance";
  const vb = vertical ? "0 0 860 760" : "0 0 1280 540";
  const roadY = vertical ? 156 : 92;
  const tunY = vertical ? 350 : 272;
  const tunH = 148;
  const faceX = vertical ? 470 : 770;
  const rightEdge = vertical ? 690 : 1230;

  return (
    <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
      {/* National Route 16 Surface Highway */}
      <path
        d={
          !isSafe
            ? `M 50 ${roadY} L ${faceX - 130} ${roadY} Q ${faceX - 25} ${roadY + 46 * adv} ${faceX + 85} ${roadY} L ${rightEdge} ${roadY}`
            : `M 50 ${roadY} L ${rightEdge} ${roadY}`
        }
        fill="none"
        stroke={!isSafe ? V10_COLORS.crimsonPillBg : "#FFFFFF"}
        strokeWidth={8}
      />
      <SvgHaloText x={vertical ? 370 : 640} y={roadY - 18} text="NATIONAL ROUTE 16 HIGHWAY (SURFACE ASPHALT)" fontSize={14} fill={V10_COLORS.brass} />

      {/* Saturated Alluvial Sand & Soft Kanto Clay Band (-50 m) */}
      <rect
        x={50}
        y={roadY + 12}
        width={vertical ? 640 : 1180}
        height={vertical ? 388 : 374}
        fill="rgba(15,62,126,0.34)"
        stroke="rgba(125,211,252,0.32)"
        strokeWidth={1.5}
      />

      {/* Completed Precast Waterproof Concrete Tunnel Rings (Left Side) */}
      <rect
        x={70}
        y={tunY}
        width={faceX - 170}
        height={tunH}
        fill="rgba(10,31,58,0.74)"
        stroke="#FFFFFF"
        strokeWidth={3}
      />
      {/* Interlocking Concrete Ring Seams */}
      {Array.from({ length: vertical ? 4 : 8 }, (_, idx) => {
        const rx = 112 + idx * 66;
        if (rx > faceX - 115) return null;
        return <line key={idx} x1={rx} y1={tunY} x2={rx} y2={tunY + tunH} stroke="rgba(248,250,253,0.45)" strokeWidth={2} />;
      })}

      {/* Steel Shield Cylinder + Cutterhead at Face */}
      <rect
        x={faceX - 102}
        y={tunY - 4}
        width={104}
        height={tunH + 8}
        rx={4}
        fill={isSafe ? "rgba(217,155,38,0.34)" : "rgba(217,30,54,0.28)"}
        stroke={isSafe ? V10_COLORS.brass : V10_COLORS.crimsonPillBg}
        strokeWidth={3}
      />
      {/* Pressurized Bentonite Slurry Chamber inside Head */}
      {isSafe && (
        <rect
          x={faceX - 44}
          y={tunY + 2}
          width={42}
          height={tunH - 4}
          fill="rgba(56,189,248,0.52)"
          stroke="#7DD3FC"
          strokeWidth={2}
        />
      )}

      {/* Balanced Pressure Vectors (Slurry Push vs 5 atm Groundwater Push) */}
      {isSafe ? (
        <g>
          <ForceVector x1={faceX - 38} y1={tunY + 46} x2={faceX + 26} y2={tunY + 46} label="" startFrame={6} />
          <ForceVector x1={faceX - 38} y1={tunY + 104} x2={faceX + 26} y2={tunY + 104} label="" startFrame={8} />
          <ForceVector x1={faceX + 94} y1={tunY + 46} x2={faceX + 34} y2={tunY + 46} label="" startFrame={6} />
          <ForceVector x1={faceX + 94} y1={tunY + 104} x2={faceX + 34} y2={tunY + 104} label="" startFrame={8} />
        </g>
      ) : (
        <g>
          {/* Groundwater & Wet Sand Blow-In Arrows */}
          <ForceVector x1={faceX + 96} y1={tunY + 42} x2={faceX - 18} y2={tunY + 42} label="" accent startFrame={6} />
          <ForceVector x1={faceX + 96} y1={tunY + 106} x2={faceX - 18} y2={tunY + 106} label="" accent startFrame={8} />
          <ForceVector x1={faceX - 24} y1={roadY + 44} x2={faceX - 24} y2={tunY - 12} label="" accent startFrame={10} />
        </g>
      )}

      <DimensionLine x1={faceX - 126} y1={tunY} x2={faceX - 126} y2={tunY + tunH} label="10.6 m" side="left" offset={10} startFrame={6} />

      {!vertical ? (
        isSafe ? (
          <g>
            <SvgLabelPill x={285} y={185} text="PRECAST CONCRETE RINGS" subtext="ROBOTIC BOLTED · 10.6 m BORE" tone="navy" fontSize={16} subFontSize={12} />
            <SvgLabelPill x={1025} y={208} text="5 atm GROUNDWATER" subtext="SATURATED KANTO SAND & CLAY" tone="cyan" fontSize={16} subFontSize={12} />
            <SvgLabelPill x={1025} y={356} text="BENTONITE SLURRY JACK" subtext="EXACT COUNTER-PRESSURE SEAL" tone="brass" fontSize={16} subFontSize={12} />
            <SvgLabelPill x={355} y={468} text="6.3 km PUBLIC CORRIDOR" subtext="ZERO SURFACE ROAD COLLAPSE" tone="brass" fontSize={15} subFontSize={12} />
          </g>
        ) : (
          <g>
            <SvgLabelPill x={305} y={185} text="HIGHWAY SINKHOLE RISK" subtext="OPEN CUT DRAINS WET SAND" tone="crimson" fontSize={16} subFontSize={12} />
            <SvgLabelPill x={1025} y={258} text="5 atm FACE BLOW-IN" subtext="SOFT CLAY FLOODING BORE" tone="crimson" fontSize={16} subFontSize={12} />
            <SvgLabelPill x={1025} y={392} text="NO GRANITE BEDROCK" subtext="50 m DEEP ALLUVIAL BASIN" tone="navy" fontSize={16} subFontSize={12} />
          </g>
        )
      ) : isSafe ? (
        <g>
          <SvgLabelPill x={365} y={56} text="SLURRY-SHIELD TBM BALANCE" subtext="BENTONITE MUD MATCHES 5 atm SOIL" tone="brass" fontSize={17} subFontSize={12} />
          <SvgLabelPill x={365} y={640} text="10.6 m WATERPROOF RING TUBE" subtext="6.3 km DIRECTLY UNDER ROUTE 16" tone="cyan" fontSize={17} subFontSize={12} />
        </g>
      ) : (
        <g>
          <SvgLabelPill x={365} y={56} text="UNPRESSURIZED BORE FAILS" subtext="5 atm WET CLAY COLLAPSES ROAD" tone="crimson" fontSize={17} subFontSize={12} />
          <SvgLabelPill x={365} y={640} text="SATURATED ALLUVIAL SAND" subtext="NEEDS SEALED SLURRY CHAMBER" tone="navy" fontSize={17} subFontSize={12} />
        </g>
      )}
    </svg>
  );
};

/* ============================================================================
 * 3. SURGE & ARCHIMEDES BUOYANCY TANK SIMULATOR (Ch04 & Short1)
 *    mode="water_hammer":     6.3 km tunnel momentum -> 177m x 78m expansion slows flow + damps surge
 *    mode="buoyancy_ballast": Empty 248,500 m³ vault (~250,000 t uplift) vs 59 x 500 t = 29,500 t pillars + roof
 * ============================================================================ */
export const SurgeBuoyancyTankSim: React.FC<{
  mode?: "water_hammer" | "buoyancy_ballast";
  vertical?: boolean;
}> = ({ mode = "buoyancy_ballast", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [4, Math.min(70, Math.max(24, durationInFrames - 12))], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const isBuoy = mode === "buoyancy_ballast";
  const vb = vertical ? "0 0 860 760" : "0 0 1280 540";
  // In vertical mode, keep all geometry and labels strictly <= x=695 (out of 860) to stay >= 80px clear of YouTube right rail!
  const tankX = vertical ? 115 : 370;
  const tankW = vertical ? 500 : 540;
  const tankY = vertical ? 248 : 170;
  const tankH = vertical ? 210 : 200;

  return (
    <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
      {/* Ground Surface & Soccer Pitch Band */}
      <rect x={tankX - 24} y={tankY - 46} width={tankW + 48} height={14} rx={3} fill="#22C55E" opacity={0.9} />
      <rect x={tankX - 24} y={tankY - 32} width={tankW + 48} height={32} fill="rgba(180,145,95,0.42)" stroke="rgba(253,230,138,0.55)" strokeWidth={1.5} />
      <SvgHaloText x={tankX + tankW / 2} y={tankY - 58} text="SOCCER FIELD + OVERBURDEN SOIL BALLAST" fontSize={14} fill={V10_COLORS.brass} />

      {/* Main 177 m x 78 m x 18 m Concrete Box */}
      <rect
        x={tankX}
        y={tankY}
        width={tankW}
        height={tankH}
        rx={4}
        fill={isBuoy ? "rgba(10,31,58,0.74)" : "rgba(15,62,126,0.68)"}
        stroke={isBuoy ? V10_COLORS.brass : "#7DD3FC"}
        strokeWidth={3.2}
      />

      {/* Heavy Concrete Pillars Inside Tank */}
      {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
        const px = tankX + 34 + idx * ((tankW - 88) / 6);
        return (
          <rect
            key={idx}
            x={px}
            y={tankY + 6}
            width={22}
            height={tankH - 12}
            fill={isBuoy ? V10_COLORS.brass : "rgba(248,250,253,0.42)"}
            opacity={isBuoy ? 0.72 : 0.65}
          />
        );
      })}

      {isBuoy ? (
        <g>
          {/* High Water Table Line Outside Vault */}
          <line x1={30} y1={tankY + 18} x2={tankX} y2={tankY + 18} stroke="#38BDF8" strokeWidth={2.5} strokeDasharray="8 6" />
          <line x1={tankX + tankW} y1={tankY + 18} x2={vertical ? 700 : 1250} y2={tankY + 18} stroke="#38BDF8" strokeWidth={2.5} strokeDasharray="8 6" />
          {/* Clean High-Contrast Dark Navy Pill Inside Chamber (Zero Clash Over Yellow Pillars!) */}
          <SvgLabelPill
            x={tankX + tankW / 2}
            y={tankY + tankH / 2}
            text="EMPTY AIR · 248,500 m³"
            subtext="BONE DRY 95% OF THE YEAR"
            tone="navy"
            fontSize={15}
            subFontSize={11}
          />
          {/* Downward Dead-Weight Ballast Arrows on Roof/Pillars */}
          <ForceVector x1={tankX + 115} y1={tankY - 12} x2={tankX + 115} y2={tankY + 42} label="" startFrame={6} />
          <ForceVector x1={tankX + tankW - 115} y1={tankY - 12} x2={tankX + tankW - 115} y2={tankY + 42} label="" startFrame={8} />
          {/* Upward Archimedes Groundwater Uplift Arrows Below Slab */}
          {[0.2, 0.4, 0.6, 0.8].map((frac, idx) => {
            const ax = tankX + tankW * frac;
            return (
              <ForceVector
                key={idx}
                x1={ax}
                y1={tankY + tankH + 74}
                x2={ax}
                y2={tankY + tankH + 10}
                label=""
                accent
                startFrame={6 + idx * 3}
              />
            );
          })}
        </g>
      ) : (
        <g>
          {/* Incoming High-Momentum 10.6 m Tunnel Jet Entering Left Wall */}
          <rect x={Math.max(24, tankX - 90)} y={tankY + tankH - 58} width={tankX - Math.max(24, tankX - 90)} height={46} fill="rgba(56,189,248,0.58)" stroke="#7DD3FC" strokeWidth={2} />
          <ForceVector x1={Math.max(34, tankX - 80)} y1={tankY + tankH - 35} x2={tankX - 8} y2={tankY + tankH - 35} label="" startFrame={4} />
          {/* Expanding Calmed Surge Wave Inside Tank */}
          <path
            d={`M ${tankX + 4} ${tankY + tankH - 4} L ${tankX + 4} ${tankY + tankH - 96 * Math.max(0.25, p)} Q ${tankX + tankW * 0.45} ${tankY + tankH - 126 * Math.max(0.25, p)} ${tankX + tankW - 4} ${tankY + tankH - 72 * Math.max(0.25, p)} L ${tankX + tankW - 4} ${tankY + tankH - 4} Z`}
            fill="rgba(56,189,248,0.44)"
            stroke="#7DD3FC"
            strokeWidth={2.2}
          />
          {/* Rebounding Water-Hammer Wave Absorbed Safely Inside Open Air Headroom */}
          <ForceVector x1={tankX + tankW - 44} y1={tankY + 62} x2={tankX + tankW - 148} y2={tankY + 62} label="" accent startFrame={14} />
        </g>
      )}

      {!vertical ? (
        isBuoy ? (
          <g>
            <SvgLabelPill x={182} y={248} text="HIGH WATER TABLE" subtext="SATURATED SAITAMA CLAY" tone="cyan" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={182} y={372} text="SUBMARINE EFFECT" subtext="HOLLOW BOX TRIES TO FLOAT" tone="crimson" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={1095} y={248} text="59 × 500 t PILLARS" subtext="29,500 t DEAD-WEIGHT ANCHOR" tone="brass" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={1095} y={372} text="ROOF + SAND OVERBURDEN" subtext="PINS VAULT FIRMLY UNDERGROUND" tone="navy" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={640} y={482} text="~250,000 t ARCHIMEDES UPLIFT" subtext="PUSHES UPWARD ON EMPTY CONCRETE SLAB" tone="crimson" fontSize={16} subFontSize={12} />
          </g>
        ) : (
          <g>
            <SvgLabelPill x={182} y={210} text="6.3 km PIPE MOMENTUM" subtext="FREIGHT-TRAIN WATER COLUMN" tone="cyan" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={1095} y={210} text="EMERGENCY BRAKE SURGE" subtext="WATER HAMMER REBOUNDS BACK" tone="crimson" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={1095} y={356} text="177 m × 78 m EXPANSION" subtext="SLOWS FLOW FOR SMOOTH PUMPS" tone="brass" fontSize={15} subFontSize={12} />
            <SvgLabelPill x={640} y={456} text="PRESSURE-ADJUSTING BUFFER" subtext="PROTECTS BOTH TUNNEL JOINTS & IMPELLERS" tone="navy" fontSize={16} subFontSize={12} />
          </g>
        )
      ) : isBuoy ? (
        <g>
          <SvgLabelPill x={365} y={70} text="59 × 500 t = 29,500 t BALLAST" subtext="PILLARS + ROOF SLAB ANCHOR VAULT DOWN" tone="brass" fontSize={16} subFontSize={12} />
          <SvgLabelPill x={365} y={625} text="~250,000 t GROUNDWATER LIFT" subtext="EMPTY 248,500 m³ BOX ACTS LIKE SUBMARINE" tone="crimson" fontSize={16} subFontSize={12} />
        </g>
      ) : (
        <g>
          <SvgLabelPill x={365} y={70} text="WATER-HAMMER SHOCK BUFFER" subtext="177 m × 78 m CHAMBER ABSORBS BACKFLOW" tone="cyan" fontSize={16} subFontSize={12} />
          <SvgLabelPill x={365} y={625} text="SLOWS 10.6 m TUNNEL JET" subtext="CALMS FLOW BEFORE 4 PUMP INTAKES" tone="brass" fontSize={16} subFontSize={12} />
        </g>
      )}
    </svg>
  );
};

/* ============================================================================
 * 4. GAS TURBINE & MIXED-FLOW PUMP LIFT SIMULATOR (Ch05 & Short2)
 *    mode="grid_failure":    Detailed engineering schematic: snapped grid pylon vs buried jet-fuel turbine pump
 *    mode="mixed_flow_lift": 4 x 14,000 hp = 56,000 hp -> 3.8 m impellers -> 14 m vertical lift (200 t/s)
 * ============================================================================ */
export const GasTurbinePumpFlowSim: React.FC<{
  mode?: "grid_failure" | "mixed_flow_lift";
  vertical?: boolean;
}> = ({ mode = "mixed_flow_lift", vertical = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const flowP = interpolate(frame, [4, Math.min(66, Math.max(24, durationInFrames - 12))], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.22);
  const isLift = mode === "mixed_flow_lift";
  const vb = vertical ? "0 0 860 760" : "0 0 1280 540";
  // Vertical mode biased left (cx = 345, max x <= 695 out of 860) so ZERO element touches x > 905 right rail!
  const cx = vertical ? 345 : 640;

  return (
    <svg viewBox={vb} style={{ width: "100%", height: "100%" }}>
      {isLift ? (
        <g>
          {/* Left: Underground Surge Vault Water Level (-14 m) */}
          <rect
            x={vertical ? 44 : 120}
            y={vertical ? 385 : 310}
            width={vertical ? 190 : 300}
            height={145}
            rx={4}
            fill="rgba(56,189,248,0.36)"
            stroke="#7DD3FC"
            strokeWidth={2.5}
          />
          <SvgHaloText x={vertical ? 139 : 270} y={vertical ? 464 : 388} text="SURGE TANK" fontSize={14} fill="#FFFFFF" />

          {/* Center: Gas Turbine + Gearbox + Vertical Shaft + 3.8 m Mixed-Flow Impeller */}
          <rect
            x={cx - 135}
            y={vertical ? 175 : 108}
            width={270}
            height={68}
            rx={6}
            fill="rgba(217,30,54,0.36)"
            stroke={V10_COLORS.brass}
            strokeWidth={2.8}
          />
          <SvgHaloText x={cx} y={vertical ? 215 : 148} text="4 × 14,000 hp JETS" fontSize={15} fill="#FFFFFF" />
          {/* Vertical Drive Shaft */}
          <line x1={cx} y1={vertical ? 243 : 176} x2={cx} y2={vertical ? 438 : 386} stroke="#FFFFFF" strokeWidth={8} />
          {/* 3.8 m Mixed-Flow Impeller Housing */}
          <circle
            cx={cx}
            cy={vertical ? 448 : 396}
            r={44}
            fill="rgba(245,200,75,0.34)"
            stroke={V10_COLORS.brass}
            strokeWidth={3.2}
          />
          <text x={cx} y={vertical ? 454 : 402} textAnchor="middle" fontFamily={V10_FONTS.mono} fontSize={15} fontWeight={700} fill="#FFFFFF">
            3.8 m
          </text>

          {/* 14 m Pressurized Vertical Riser Pipe to Edo River */}
          <DrawOnPath
            d={
              vertical
                ? `M ${cx + 44} 448 L ${cx + 128} 448 L ${cx + 128} 252 L 545 252`
                : `M ${cx + 44} 396 L ${cx + 215} 396 L ${cx + 215} 188 L 1140 188`
            }
            startFrame={4}
            durFrames={28}
            weight="hero"
            color="#38BDF8"
          />
          <ForceVector
            x1={vertical ? cx + 128 : cx + 215}
            y1={vertical ? 412 : 356}
            x2={vertical ? cx + 128 : cx + 215}
            y2={vertical ? 286 : 220}
            label=""
            startFrame={8}
          />

          {/* Right: Elevated Edo River Channel (clamped x <= 695 in vertical!) */}
          <rect
            x={vertical ? 520 : 940}
            y={vertical ? 225 : 162}
            width={vertical ? 172 : 230}
            height={88}
            rx={4}
            fill="rgba(56,189,248,0.48)"
            stroke="#FFFFFF"
            strokeWidth={2.5}
          />
          <SvgHaloText x={vertical ? 606 : 1055} y={vertical ? 275 : 212} text="EDO RIVER (+14 m)" fontSize={13} fill="#FFFFFF" />

          {/* 14 m Lift Dimension Caliper (strictly left of x=680 in vertical!) */}
          <DimensionLine
            x1={vertical ? cx + 158 : cx + 266}
            y1={vertical ? 252 : 188}
            x2={vertical ? cx + 158 : cx + 266}
            y2={vertical ? 448 : 396}
            label="14 m LIFT"
            side="right"
            offset={10}
            startFrame={10}
          />

          {/* Clean SvgLabelPills */}
          {!vertical ? (
            <g opacity={Math.min(1, flowP * 1.6)}>
              <SvgLabelPill x={270} y={175} text="56,000 hp COMBINED" subtext="4 REMODELED AIRCRAFT CORES" tone="crimson" fontSize={16} subFontSize={12} />
              <SvgLabelPill x={1055} y={348} text="4 × 50 = 200 t/s" subtext="1 SCHOOL POOL PER SECOND" tone="brass" fontSize={16} subFontSize={12} />
              <SvgLabelPill x={640} y={488} text="MIXED-FLOW IMPELLERS" subtext="HIGH VOLUME + 4-STORY PRESSURE HEAD" tone="cyan" fontSize={16} subFontSize={12} />
            </g>
          ) : (
            <g opacity={Math.min(1, flowP * 1.6)}>
              <SvgLabelPill x={355} y={64} text="56,000 hp OFF-GRID DRIVE" subtext="4 JET TURBINES × 14,000 hp EACH" tone="crimson" fontSize={16} subFontSize={12} />
              <SvgLabelPill x={355} y={610} text="200 t/s LIFTED 14 METERS" subtext="4 × 50 t/s INTO EDO RIVER" tone="brass" fontSize={16} subFontSize={12} />
            </g>
          )}
        </g>
      ) : !vertical ? (
        /* 16:9 Architectural Engineering Schematic: Snapped Grid Pylon vs Off-Grid Buried Fuel Jet-Turbine Drive */
        <g>
          {/* Center Blueprint Datum Divider */}
          <line x1={640} y1={44} x2={640} y2={420} stroke="rgba(248,250,253,0.42)" strokeWidth={2} strokeDasharray="8 6" />

          {/* LEFT SCHEMATIC: Utility Grid Transmission Tower Snapping in Typhoon */}
          <g>
            {/* Ground Line */}
            <line x1={90} y1={358} x2={570} y2={358} stroke="rgba(248,250,253,0.65)" strokeWidth={2.2} />
            {/* Steel Lattice Transmission Pylon */}
            <path
              d="M 172 358 L 204 148 L 222 148 L 254 358 M 184 282 L 242 282 M 194 218 L 232 218 M 156 186 L 270 186 M 168 232 L 258 232 M 184 282 L 232 218 M 242 282 L 194 218"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth={2.6}
              strokeLinejoin="round"
            />
            {/* Snapped Overhead Power Cable + Crimson Arc Fault */}
            <DrawOnPath d="M 270 186 Q 312 192 332 232" startFrame={4} durFrames={18} weight="standard" color={V10_COLORS.crimsonPillBg} />
            <DrawOnPath d="M 382 268 Q 418 242 454 246" startFrame={8} durFrames={18} weight="standard" color={V10_COLORS.crimsonPillBg} />
            {/* Red Fault Spark Bolt */}
            <polygon
              points="356,192 338,232 360,232 344,274 382,224 360,224"
              fill={V10_COLORS.crimsonPillBg}
              stroke="#FFFFFF"
              strokeWidth={1.8}
              opacity={0.75 + 0.25 * pulse}
            />
            {/* Stalled Electric Motor Box on Right of Left Panel */}
            <rect x={454} y={230} width={104} height={96} rx={6} fill="rgba(10,31,58,0.78)" stroke={V10_COLORS.crimsonPillBg} strokeWidth={3} />
            <circle cx={506} cy={278} r={26} fill="none" stroke="rgba(248,250,253,0.45)" strokeWidth={3} strokeDasharray="6 4" />
            <line x1={484} y1={256} x2={528} y2={300} stroke={V10_COLORS.crimsonPillBg} strokeWidth={4.5} strokeLinecap="round" />
            <line x1={528} y1={256} x2={484} y2={300} stroke={V10_COLORS.crimsonPillBg} strokeWidth={4.5} strokeLinecap="round" />
            <SvgHaloText x={506} y={346} text="STALLED MOTOR" fontSize={12} fill="#FFFFFF" />

            {/* Crisp Signal Crimson Pill Header (White Ink on #D91E36 — ZERO Bare Red-on-Blue!) */}
            <SvgLabelPill x={330} y={84} text="CITY ELECTRIC GRID (REJECTED)" subtext="WINDS SNAP TOWERS · INRUSH TRIPS GRID" tone="crimson" fontSize={16} subFontSize={12} />
            <SvgLabelPill x={330} y={404} text="40+ MW STARTUP SURGE" subtext="FAILS RIGHT AT PEAK TYPHOON FLOOD" tone="navy" fontSize={14} subFontSize={11} />
          </g>

          {/* RIGHT SCHEMATIC: Buried Jet-Fuel Bunker -> 4 Remodeled Aircraft Turbines -> Pump Lift */}
          <g>
            {/* Ground Surface Line */}
            <line x1={700} y1={236} x2={1195} y2={236} stroke="rgba(248,250,253,0.65)" strokeWidth={2.2} strokeDasharray="6 5" />
            {/* Buried Underground Jet Fuel Bunker Tank */}
            <rect x={718} y={264} width={144} height={86} rx={12} fill="rgba(245,200,75,0.24)" stroke={V10_COLORS.brass} strokeWidth={3} />
            <rect x={724} y={294} width={132} height={50} rx={6} fill="rgba(245,200,75,0.52)" />
            <SvgHaloText x={790} y={316} text="FUEL BUNKER" fontSize={13} fill="#FFFFFF" />
            <SvgHaloText x={790} y={335} text="ON-SITE RESERVE" fontSize={11} fill="#FFFFFF" />

            {/* Pressurized Fuel Feed Line Up to Gas Turbine */}
            <DrawOnPath d="M 862 292 L 906 292 L 906 188 L 938 188" startFrame={6} durFrames={22} weight="hero" color={V10_COLORS.brass} />

            {/* Sculpted Aircraft Gas Turbine Core + Gearbox + Vertical Pump */}
            <path
              d="M 938 164 L 1054 156 L 1054 220 L 938 212 Z"
              fill="rgba(20,86,166,0.88)"
              stroke="#FFFFFF"
              strokeWidth={2.8}
            />
            <rect x={980} y={160} width={34} height={56} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={1.6} />
            <SvgHaloText x={996} y={142} text="14,000 hp CORE" fontSize={13} fill={V10_COLORS.brass} />
            {/* Gearbox */}
            <rect x={1056} y={164} width={44} height={48} rx={4} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2} />
            {/* Vertical Shaft + Impeller + 14 m Discharge Arrow */}
            <line x1={1078} y1={212} x2={1078} y2={326} stroke="#FFFFFF" strokeWidth={6} />
            <circle cx={1078} cy={334} r={24} fill="rgba(56,189,248,0.48)" stroke={V10_COLORS.brass} strokeWidth={3} />
            <DrawOnPath d="M 1102 334 L 1152 334 L 1152 178" startFrame={12} durFrames={22} weight="hero" color="#38BDF8" />
            <ForceVector x1={1152} y1={312} x2={1152} y2={198} label="" startFrame={14} />

            {/* Crisp Brass/Navy Pills */}
            <SvgLabelPill x={950} y={84} text="4 ON-SITE JET TURBINES (CHOSEN)" subtext="56,000 hp · ZERO UTILITY GRID LINK" tone="brass" fontSize={16} subFontSize={12} />
            <SvgLabelPill x={950} y={404} text="RUNS THROUGH TOTAL BLACKOUT" subtext="BURIED FUEL TANKS FIRE ALL 4 PUMPS" tone="cyan" fontSize={14} subFontSize={11} />
          </g>

          <SvgLabelPill
            x={640}
            y={482}
            text="100% GRID-INDEPENDENT STORM SHIELD"
            subtext="FIRES UP EVEN IF KANTO POWER LINES GO DARK"
            tone="navy"
            fontSize={16}
            subFontSize={12}
          />
        </g>
      ) : (
        /* 9:16 Vertical Stacked Schematic (strictly clamped x <= 695 out of 860 for YouTube right-rail clearance!) */
        <g>
          {/* TOP SCHEMATIC: Snapped Electric Grid Tower */}
          <g>
            <SvgLabelPill x={355} y={64} text="CITY ELECTRIC GRID (REJECTED)" subtext="TYPHOON WINDS SNAP POWER LINES" tone="crimson" fontSize={16} subFontSize={12} />
            <line x1={70} y1={304} x2={645} y2={304} stroke="rgba(248,250,253,0.65)" strokeWidth={2.2} />
            {/* Lattice Pylon */}
            <path
              d="M 148 304 L 174 142 L 190 142 L 216 304 M 158 246 L 206 246 M 166 196 L 198 196 M 132 170 L 232 170"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth={2.6}
            />
            {/* Snapped Wire + Spark */}
            <DrawOnPath d="M 232 170 Q 282 178 306 218" startFrame={4} durFrames={18} weight="standard" color={V10_COLORS.crimsonPillBg} />
            <DrawOnPath d="M 358 246 Q 402 222 444 226" startFrame={8} durFrames={18} weight="standard" color={V10_COLORS.crimsonPillBg} />
            <polygon
              points="334,174 316,214 338,214 322,256 360,206 338,206"
              fill={V10_COLORS.crimsonPillBg}
              stroke="#FFFFFF"
              strokeWidth={1.8}
              opacity={0.75 + 0.25 * pulse}
            />
            {/* Stalled Electric Pump */}
            <rect x={444} y={204} width={118} height={86} rx={6} fill="rgba(10,31,58,0.8)" stroke={V10_COLORS.crimsonPillBg} strokeWidth={3} />
            <line x1={476} y1={222} x2={530} y2={272} stroke={V10_COLORS.crimsonPillBg} strokeWidth={5} strokeLinecap="round" />
            <line x1={530} y1={222} x2={476} y2={272} stroke={V10_COLORS.crimsonPillBg} strokeWidth={5} strokeLinecap="round" />
            <SvgHaloText x={503} y={326} text="GRID STALLED" fontSize={13} fill="#FFFFFF" />
          </g>

          {/* Horizontal Divider */}
          <line x1={65} y1={356} x2={650} y2={356} stroke="rgba(248,250,253,0.42)" strokeWidth={2} strokeDasharray="8 6" />

          {/* BOTTOM SCHEMATIC: Buried Fuel Bunker + 4 Jet Turbines */}
          <g>
            <SvgLabelPill x={355} y={406} text="4 ON-SITE JET TURBINES (CHOSEN)" subtext="56,000 hp · ZERO GRID DEPENDENCE" tone="brass" fontSize={16} subFontSize={12} />
            {/* Buried Fuel Bunker */}
            <rect x={82} y={498} width={152} height={88} rx={12} fill="rgba(245,200,75,0.24)" stroke={V10_COLORS.brass} strokeWidth={3} />
            <rect x={88} y={530} width={140} height={50} rx={6} fill="rgba(245,200,75,0.52)" />
            <SvgHaloText x={158} y={554} text="FUEL BUNKER" fontSize={13} fill="#FFFFFF" />
            {/* Fuel Line */}
            <DrawOnPath d="M 234 532 L 284 532 L 284 494 L 322 494" startFrame={6} durFrames={20} weight="hero" color={V10_COLORS.brass} />
            {/* Turbine + Gearbox + Vertical Shaft */}
            <path d="M 322 470 L 444 462 L 444 526 L 322 518 Z" fill="rgba(20,86,166,0.88)" stroke="#FFFFFF" strokeWidth={2.8} />
            <rect x={368} y={466} width={34} height={56} fill={V10_COLORS.crimsonPillBg} stroke="#FFFFFF" strokeWidth={1.6} />
            <rect x={446} y={470} width={44} height={48} rx={4} fill={V10_COLORS.brass} stroke="#FFFFFF" strokeWidth={2} />
            <line x1={468} y1={518} x2={468} y2={600} stroke="#FFFFFF" strokeWidth={6} />
            <circle cx={468} cy={608} r={22} fill="rgba(56,189,248,0.48)" stroke={V10_COLORS.brass} strokeWidth={3} />
            <DrawOnPath d="M 490 608 L 548 608 L 548 486" startFrame={12} durFrames={22} weight="hero" color="#38BDF8" />
            <ForceVector x1={548} y1={592} x2={548} y2={498} label="" startFrame={14} />
            <SvgLabelPill x={355} y={690} text="200 t/s EVEN IN BLACKOUT" subtext="BURIED FUEL POWERS ALL 4 TURBINES" tone="cyan" fontSize={16} subFontSize={12} />
          </g>
        </g>
      )}
    </svg>
  );
};
