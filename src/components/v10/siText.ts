/**
 * Blueprint Earth v12.4 — SI-Unit-Safe Display Typography & Text Width Estimators.
 *
 * Pure zero-dependency helpers (Node 22 erasable-TS & --gl=swangle safe) that replace
 * destructive CSS `textTransform: "uppercase"` and `.toUpperCase()` across all v10/v11/v6
 * components so scientific units (`mHz` vs `MHz`, `μs`, `ns`, `ms`, `GHz`, `0.06 g`, `±14 m`,
 * `Rb-87`, `H2O`, `Δt`) NEVER silently corrupt into wrong physics.
 */

/**
 * Protected scientific tokens whose exact input casing MUST be preserved when uppercasing
 * blueprint display headlines, eyebrows, axis tags, and technical callouts.
 *
 * Ordered longest/most-specific first so compound units (`km/h`, `m/s²`, `μs/day`) match
 * before shorter prefixes. Ambiguous single-letter units (`m`, `s`, `g`, `h`, `d`) are ONLY
 * matched in numeric or slash-rate context so ordinary English words (`a`, `am`, `pm`, `bar`)
 * still uppercase normally.
 */
const PROTECTED_SI_TOKEN_RX = new RegExp(
  [
    // Greek micro prefix + any unit suffix (NEVER allow JS to turn μ/µ into Μ!)
    String.raw`[μµ][A-Za-zΩ]+(?:\/[A-Za-z0-9²³]+)?`,
    // Standalone Greek micro, wavelength lambda (λ/2, λ), angle theta (θ), resistivity rho (ρ), angular velocity omega (ω)
    String.raw`[μµλθρω](?:\/\d+)?`,
    // Delta + single-letter physics variable (e.g. Δt, Δv, Δx, Δf, ΔP, ΔT)
    String.raw`Δ[a-zA-Z]`,
    // Chemical formulas, semiconductor compounds, RF bands, phosphors, dopants & radioisotopes (case-sensitive!)
    String.raw`\b(?:Rb|Cs|Sr|Si|Ti|Al|Fe|Cu|Au|Ag|Pt|He|Ne|Ar|Kr|Xe|Li|Na|Mg|Ca|Ba|Pb|Hg|Zn|Ni|Cr|Mn|Co|Zr|Nb|Mo|Ta|Re|Ir|Os|Th|Pu|Am|Be|Cl|Br|Ge|Ga|In|Sn|Bi|Ra)-\d+\b`,
    String.raw`\b(?:YAG:Ce|Mg-GaN|p-GaN|n-GaN|p-type|n-type|p-Type|n-Type|Ni-Cr-Mo|Ni-Al-Cu|Cu-Ni|Ku-band|Ka-band|Ku-Band|Ka-Band|SiGe|H2O|CO2|SO2|NO2|CH4|H2S|NH3|O2|VOCs|SiO2|Fe2O3|CaCO3|NaCl|Al2O3|InGaN|AlGaN|GaN|AlN|SiC|ZnSe|GaAs|GaP|Mg-H|SF6|C4F8|He-Ne|H2|N2)\b`,
    String.raw`\b(?:CH₄|CO₂|H₂S|H₂O|O₂|Al₂O₃|SiO₂|SF₆|C₄F₈)(?=\b|[\s.,;:)/×+\-]|$)`,
    // Unambiguous exact mixed-case chemical element symbols & charge carrier notations
    String.raw`\b(?:Mg|Ce|Zn|Ga|Ge|Fe|Cu|Au|Ag|Pt|Ti|Zr|Ca|Na|Li|Cl|Pb|Hg|Sr|Cs|Rb|Si|Ne|Ku|Ka)\b`,
    String.raw`(?:\+h|\be-|e⁻)`,
    // Trig / log mathematical functions (e.g. sin(E), cos(θ), tan(x), ln(x))
    String.raw`\b(?:sin|cos|tan|log|ln)(?=\()`,
    // Physics lowercase equation variables before operators (e.g. c = 30, e ≤ 0.02, d = c)
    String.raw`\b[cde](?=\s*(?:=|≤|≥|<|>|≈))`,
    // Compound SI rates with slash (exact scientific lowercase/mixed case preserved, incl. lm/W, L/day, L/s, L/min, N/mm², °C/bar, hops/s, deg/h, rad/s, °/h, °/s)
    String.raw`°[CFK]?\/(?:h|s|min|bar)\b`,
    String.raw`\b(?:km|cm|mm|nm|m³|m²|m|kg|g|t|L|mL|lm|W|kW|MW|GW|N|kN|J|kJ|MJ|ms|ns|ps|s|hops|jumps|deg|rad)\/(?:h|min|s²|s|d|day|ha|ns|ms|mm²|m²|m³|cm²|km|W|bar)\b`,
    // Standalone superscript area/volume/density & torque/moment SI units (e.g. "MILLION m³", "100 km²", "180 MN·m", "Ω·cm")
    String.raw`\b(?:km²|km³|cm²|cm³|cm⁻²|cm⁻³|mm²|mm³|m²|m³|m⁻²|m⁻³)(?=\b|[\s.,;:)/×+\-]|$)`,
    String.raw`(?:Ω[·\-](?:cm|m)|\b(?:MN|kN|GN|N)[·\-]m)\b`,
    // Unicode-terminated resistance units (Ω is non-ASCII, so \b fails after Ω)
    String.raw`\b(?:mΩ|kΩ|MΩ)(?=\b|[\s.,;:)/×+\-]|$)`,
    // Explicit multi-character SI, RF, telecom, photometric & mechanical units (unambiguous — never ordinary English words)
    String.raw`\b(?:mHz|kHz|MHz|GHz|THz|Hz|ms|ns|ps|fs|km|cm|mm|nm|kg|mg|ng|mW|kW|MW|GW|TW|kWh|MWh|GWh|kPa|MPa|GPa|hPa|Pa|mbar|kJ|MJ|GJ|kN|MN|GN|keV|MeV|GeV|TeV|eV|dBi|dBm|dBW|dBA|dB|kbps|Mbps|Gbps|Tbps|mV|kV|MV|mA|kA|aF|fF|pF|nF|mH|mL|dL|kL|pH|ppm|ppb|rpm|psi|mmol|hp|atm|lm)\b`,
    // Parenthesized SI axis/title units (e.g. "(pm)", "(nm)", "(μm)", "(aF)", "(mbar)", "(°/s)")
    String.raw`\((?:pm|nm|mm|cm|km|fm|ms|ns|ps|fs|aF|fF|pF|nF|Hz|kHz|MHz|GHz|THz|mbar|bar|Pa|kPa|MPa|GPa|eV|keV|MeV|GeV|dB|ppm|ppb|rpm)\)`,
    // Temperature units
    String.raw`°[CFK]\b`,
    // Numeric-adjacent single/short lowercase units (e.g. 0.06 g, ±14 m, 300+ m, 5 min, 5-min, 10⁻⁹ s, 200 m, 80 mil, 1 ha, 3 bar, 20 kt; excludes ambiguous am/pm clock suffixes)
    String.raw`(?<=[\d⁰¹²³⁴⁵⁶⁷⁸⁹]\+?[\s\-]?)(?:min|fm|dm|hm|ha|mil|bar|atm|hp|mol|kt|kn|[mgsht])\b`,
    // Slash-preceded single-letter denominator (e.g. "30 cm / ns" or "11.4 km / d" or "299,792 km / s")
    String.raw`(?<=\/\s?)(?:ns|ms|ps|s|d|h|m|g)\b`,
  ].join("|"),
  "g",
);

/**
 * Uppercase display prose for architectural blueprints while preserving canonical SI unit
 * casing, Greek symbols (`μs`, `Δt`), isotopes (`Rb-87`), and numeric-trailing lowercase units
 * (`0.06 g`, `±14 m`, `10.23 MHz`, `−4.57 mHz`, `6.835 GHz`).
 */
export function formatBlueprintCaps(text: string): string {
  if (!text) return "";
  let out = "";
  let lastIndex = 0;
  PROTECTED_SI_TOKEN_RX.lastIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = PROTECTED_SI_TOKEN_RX.exec(text)) !== null) {
    if (match.index > lastIndex) {
      out += text.slice(lastIndex, match.index).toUpperCase();
    }
    // Preserve exact authored casing for the protected scientific token
    out += match[0];
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    out += text.slice(lastIndex).toUpperCase();
  }
  return out;
}

export type BlueprintFontKind = "mono" | "condensed" | "body";

const NARROW_CHARS_RX = /^[Il1.,:;!|'·\s-]$/;
const WIDE_CHARS_RX = /^[MW@#%&]$/;

/**
 * Conservative font-aware width estimator (in SVG/CSS px) for Blueprint Earth typography.
 * Calibrated to JetBrains Mono (`mono`), Oswald (`condensed`), and Inter (`body`) so SVG pills
 * and CAD callout boxes never clip or overflow their containers.
 */
export function estimateBlueprintTextWidth(
  text: string,
  fontSize: number,
  fontKind: BlueprintFontKind = "mono",
  letterSpacingEm = 0,
): number {
  if (!text || fontSize <= 0) return 0;

  let units = 0;
  if (fontKind === "mono") {
    units = text.length * 0.63;
  } else {
    const base = fontKind === "condensed" ? 0.54 : 0.59;
    for (const ch of text) {
      if (NARROW_CHARS_RX.test(ch)) {
        units += base * 0.56;
      } else if (WIDE_CHARS_RX.test(ch)) {
        units += base * 1.24;
      } else {
        units += base;
      }
    }
  }

  const trackingPx = Math.max(0, text.length - 1) * fontSize * letterSpacingEm;
  return Math.ceil(units * fontSize + trackingPx);
}
