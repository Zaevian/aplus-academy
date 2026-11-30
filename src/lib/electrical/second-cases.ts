/** Second lab inputs. The first case in each lab stays the published numbers. */

export const SECOND = {
  ohm: { amps: 3, ohms: 4, prompt: "3 A through 4 Ω. Enter the voltage and the power." },
  series: {
    resistors: [3, 6] as const,
    source: 18,
    prompt: "Add 3 Ω and 6 Ω. Then put that pair across 18 V as top 3 Ω and bottom 6 Ω, and enter the bottom voltage.",
  },
  thevenin: { source: 18, series: 6, shunt: 3, prompt: "18 V, 6 Ω in series with the source, 3 Ω from the output node to ground. Load removed. Enter Vth and Rth." },
  transient: {
    prompt: "At t = 1 s: capacitor voltage for 5 V, 1000 Ω, 1000 μF, from 0 V. Inductor current for 10 V, 10 Ω, 10 H, from 0 A.",
  },
  kcl: { v1: 20, r1: 4, r2: 6, r3: 2, prompt: "20 V source, 4 Ω in mesh 1, shared 2 Ω, 6 Ω in mesh 2, no second source. Enter I1 and I2 in amperes." },
  coulomb: { q: 2e-6, r: 1, prompt: "Charge 1 and charge 2 are each 2 µC. Charge 2 sits 1 m to the right of charge 1. Enter the force on charge 2 in newtons and the field of charge 1 at that point." },
  phasor: { volts: 20, r: 6, x: 8, prompt: "20 V RMS at angle 0 across 6 Ω in series with 8 Ω of inductive reactance. Enter the RMS current magnitude and its angle in radians. A lag is negative." },
  rlc: { l: 4, c: 1, omega: 1, prompt: "Ideal L = 4 H and C = 1 F. Enter the resonant ω0, then XL − XC at ω = 1 rad/s." },
  meter: { source: 12, rs: 2000, rm: 1000, prompt: "12 V open circuit, 2000 Ω inside the source, 1000 Ω voltmeter. Enter the voltage at the meter." },
  scope: { peak: 5, prompt: "Enter the RMS of a sine with peak 5 V, and the RMS of a bipolar square wave of amplitude 5 V." },
  generator: { rpm: 1200, poles: 6, torque: 5, omega: 100, pmax: 80, prompt: "1200 rpm and 6 poles. 5 N·m at 100 rad/s. Pmax of 80 W at 30 degrees. Enter hertz, shaft watts, and the steady angle power." },
  transformer: { v: 240, n1: 200, n2: 20, z: 2, prompt: "240 V on 200 primary turns and 20 secondary turns. A 2 Ω resistor is on the secondary. Enter the ideal secondary voltage and the impedance referred to the primary." },
  motor: { sync: 1800, rotor: 1620, line: 60, prompt: "Synchronous speed 1800 rpm, rotor 1620 rpm, line 60 Hz. Enter the slip and the slip frequency in hertz." },
  line: { current: 5, prompt: "Receiving voltage 100 V, 5 A at 0.8 lag, R = 0.5 Ω, X = 0.5 Ω. Enter the sending-end magnitude. Use the exact series model." },
  battery: { start: 0.6, current: 10, hours: 2, capacity: 100, prompt: "Start at 0.6, discharge 10 A for 2 hours, capacity 100 Ah. Enter the clamped state of charge. This lab does not open a pack." },
  buck: { vin: 24, duty: 0.25, period: 1e-5, l: 1e-4, prompt: "24 V input, duty 0.25, period 10 µs, inductance 100 µH. Enter the ideal output voltage and the inductor current ripple." },
  inverter: { m: 0.5, dc: 100, prompt: "Linear full-bridge model, modulation index 0.5, DC link 100 V. Enter the fundamental peak." },
  pv: { photo: 0.4, prompt: "Single-diode set: photocurrent 0.4 A, saturation 1e-7 A, thermal voltage 0.04 V. Enter the current at 0 V." },
  feeder: { watts: 1200, volts: 240, ohms: 0.2, prompt: "1200 W at 240 V through 0.2 Ω. Enter the resistive current and the drop. This is not a code verdict and it does not build a feeder." },
  ev: { tripW: 10000, hours: 2, chargerW: 10000, volts: 240, prompt: "10 kW for 2 hours, then a 10 kW charger, on a 240 V feeder at unity power factor. Enter energy in kWh, charge time in hours, and feeder current." },
  fault: { z: 0.25, prompt: "1.0 pu voltage, 0.25 pu impedance, 100 MVA, 13.8 kV line-to-line. Enter the per-unit current and the kiloamperes. This lab does not apply a fault." },
  cityPopulation: 100_000,
  cityPrompt: "100,000 people, 10 kWh per person per day, load factor 0.5. Enter daily energy in kWh and peak power in kW. This model does not recommend a substation.",
} as const;
