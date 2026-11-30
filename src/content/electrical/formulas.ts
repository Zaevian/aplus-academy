export type FormulaEntry = {
  id: string;
  expression: string;
  symbols: string;
  units: string;
  lessonId: string;
};

/**
 * Relations whose deriving lesson is published. Per-unit is absent until that lesson exists.
 */
export const FORMULAS: readonly FormulaEntry[] = [
  {
    id: "ohm",
    expression: "V = I R",
    symbols: "V voltage, I current, R resistance",
    units: "volt, ampere, ohm",
    lessonId: "EL-L01-M02-L02",
  },
  {
    id: "power",
    expression: "P = V I = I² R",
    symbols: "P power, V voltage, I current, R resistance",
    units: "watt, volt, ampere, ohm",
    lessonId: "EL-L01-M02-L03",
  },
  {
    id: "energy",
    expression: "W = P t",
    symbols: "W energy, P power, t time",
    units: "joule, watt, second",
    lessonId: "EL-L01-M02-L03",
  },
  {
    id: "series",
    expression: "R_series = R1 + R2 + …",
    symbols: "R resistance of each series element",
    units: "ohm",
    lessonId: "EL-L01-M03-L02",
  },
  {
    id: "divider",
    expression: "V_bottom = V_source × R_bottom / (R_top + R_bottom)",
    symbols: "V voltage, R resistance",
    units: "volt, ohm",
    lessonId: "EL-L01-M03-L04",
  },
  {
    id: "mesh",
    expression: "(r1 + r3) I1 − r3 I2 = v1; −r3 I1 + (r2 + r3) I2 = v2",
    symbols: "I mesh current, r resistance, v source voltage",
    units: "ampere, ohm, volt",
    lessonId: "EL-L02-M01-L03",
  },
  {
    id: "thevenin",
    expression: "Vth across the shunt; Rth = series || shunt with the ideal source shorted",
    symbols: "Vth open-circuit voltage, Rth resistance seen by the load",
    units: "volt, ohm",
    lessonId: "EL-L02-M02-L03",
  },
  {
    id: "rc",
    expression: "v(t) = V (1 − e^{−t/RC}), from 0 V",
    symbols: "v capacitor voltage, V step, R resistance, C capacitance, t time",
    units: "volt, ohm, farad, second",
    lessonId: "EL-L02-M03-L02",
  },
  {
    id: "rms",
    expression: "sine RMS = peak / √2",
    symbols: "peak is the crest of a sine, not the RMS value",
    units: "the same unit as the peak",
    lessonId: "EL-L02-M04-L01",
  },
  {
    id: "impedance",
    expression: "Z = R + j(XL − XC)",
    symbols: "R resistance, XL inductive reactance, XC capacitive reactance",
    units: "ohm",
    lessonId: "EL-L02-M04-L02",
  },
  {
    id: "ac-power",
    expression: "S = Vrms Irms; P = S cos θ; Q = S sin θ",
    symbols: "S apparent power, P real power, Q reactive power, θ voltage lead over current",
    units: "volt-ampere, watt, var",
    lessonId: "EL-L02-M04-L04",
  },
  {
    id: "resonance",
    expression: "ω0 = 1/√(LC)",
    symbols: "ω0 resonant frequency of ideal L and C",
    units: "radian per second, henry, farad",
    lessonId: "EL-L02-M05-L01",
  },
  {
    id: "rl",
    expression: "i(t) = (V/R) (1 − e^{−t R/L}), from 0 A",
    symbols: "i inductor current, V step, R resistance, L inductance, t time",
    units: "ampere, volt, ohm, henry, second",
    lessonId: "EL-L02-M03-L04",
  },
  {
    id: "prefix",
    expression: "SI value = prefixed number × factor (k = 10³, m = 10⁻³, µ = 10⁻⁶, M = 10⁶)",
    symbols: "the factor belongs to the prefix, not to the unit name",
    units: "the SI unit of the quantity",
    lessonId: "EL-L03-M01-L02",
  },
  {
    id: "slope",
    expression: "slope = (y2 − y1) / (x2 − x1)",
    symbols: "x and y are the graph axes, with their own units",
    units: "units of y per unit of x",
    lessonId: "EL-L03-M01-L03",
  },
  {
    id: "dot",
    expression: "a · b = ax bx + ay by",
    symbols: "a and b are plane vectors",
    units: "product of the two vector units",
    lessonId: "EL-L03-M02-L03",
  },
  {
    id: "complex-product",
    expression: "(a + jb)(c + jd) = (ac − bd) + j(ad + bc)",
    symbols: "j is the imaginary unit, j² = −1",
    units: "same unit on both factors",
    lessonId: "EL-L03-M03-L02",
  },
  {
    id: "euler",
    expression: "e^{jθ} = cos θ + j sin θ",
    symbols: "θ in radians",
    units: "dimensionless",
    lessonId: "EL-L03-M03-L03",
  },
  {
    id: "rc-ode",
    expression: "RC dv/dt + v = V",
    symbols: "v capacitor voltage, V step source, R resistance, C capacitance",
    units: "volt on every term",
    lessonId: "EL-L03-M04-L03",
  },
  {
    id: "coulomb",
    expression: "F = k q1 q2 / r², k = 8.99×10⁹",
    symbols: "F force on charge 2, q charge, r separation",
    units: "newton, coulomb, meter",
    lessonId: "EL-L03-M05-L01",
  },
  {
    id: "wire-field",
    expression: "B = μ0 I / (2π r)",
    symbols: "B field magnitude of a long straight wire, I current, r distance from the center",
    units: "tesla, ampere, meter",
    lessonId: "EL-L03-M05-L02",
  },
  {
    id: "sample-mean",
    expression: "mean = (x1 + … + xn) / n",
    symbols: "xi are readings of one quantity",
    units: "the unit of the readings",
    lessonId: "EL-L03-M06-L01",
  },
  {
    id: "meter-loading",
    expression: "V_meter = V · Rm / (Rs + Rm)",
    symbols: "V open-circuit voltage, Rs source resistance, Rm meter resistance",
    units: "volt, ohm",
    lessonId: "EL-L04-M01-L02",
  },
  {
    id: "square-rms",
    expression: "bipolar square RMS = amplitude; sine RMS = peak / √2",
    symbols: "amplitude is the constant level of a ±A square wave",
    units: "the unit of the wave",
    lessonId: "EL-L04-M02-L02",
  },
  {
    id: "power-uncertainty",
    expression: "δ(VI) = hypot(I·δV, V·δI)",
    symbols: "independent uncertainties on a product",
    units: "watt when V is in volts and I is in amperes",
    lessonId: "EL-L04-M03-L02",
  },
  {
    id: "shaft-power",
    expression: "P = τ ω",
    symbols: "τ torque, ω angular speed",
    units: "watt, newton-meter, radian per second",
    lessonId: "EL-L05-M01-L01",
  },
  {
    id: "sync-frequency",
    expression: "f = n p / 120",
    symbols: "n rotational speed, p number of poles",
    units: "hertz, revolution per minute",
    lessonId: "EL-L05-M02-L02",
  },
  {
    id: "power-angle",
    expression: "P = Pmax sin δ",
    symbols: "δ rotor angle in radians. Steady relation, not a transient-stability simulation",
    units: "watt, radian",
    lessonId: "EL-L05-M02-L03",
  },
];
