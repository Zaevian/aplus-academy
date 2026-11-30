"use client";

import { useState } from "react";
import {
  answersMatch,
  ohmsVoltage,
  powerFromCurrentAndResistance,
  rcChargingVolts,
  rlChargingAmps,
  seriesResistance,
  theveninDivider,
  twoLoopMeshCurrents,
  voltageDivider,
} from "@/lib/electrical/circuits";
import { coulombForceOnSecond, pointChargeField } from "@/lib/electrical/math";
import { phasorDivide, polarOf, resonantOmega, seriesImpedance, seriesNetReactance, sineRmsFromPeak } from "@/lib/electrical/ac";
import { bipolarSquareRms, meterLoadedVolts } from "@/lib/electrical/measure";
import { frequencyFromSpeed, mechanicalPower, powerAngle } from "@/lib/electrical/generation";
import { idealSecondaryVoltage, referredImpedance, slip, slipFrequencyHz } from "@/lib/electrical/machines";
import { shortLineDrop } from "@/lib/electrical/lines";
import { resistiveCurrent, resistiveDrop } from "@/lib/electrical/building";
import { chargeHours, chargerFeederCurrent, tripEnergyWh } from "@/lib/electrical/vehicle";
import { boltedFaultPu, faultAmperes, threePhaseCurrentBase } from "@/lib/electrical/faults";
import { CITY_DEFAULTS, cityModel } from "@/lib/electrical/city";
import { stateOfCharge } from "@/lib/electrical/storage";
import { buckCurrentRipple, buckVoltage, inverterFundamentalPeak, singleDiodeCurrent } from "@/lib/electrical/converters";
import { completeElectricalLab } from "@/lib/electrical-progress";
import { SECOND } from "@/lib/electrical/second-cases";
import { Button } from "@/components/ui/button";

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block text-sm">
      {label}
      <input
        className="mt-1 min-h-11 w-full rounded-md border bg-background px-3"
        inputMode="decimal"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function CaseSwitch({ alt, onChange }: { alt: boolean; onChange: (value: boolean) => void }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Lab case">
      <button type="button" className="min-h-11 rounded-md border px-3" aria-pressed={!alt} onClick={() => onChange(false)}>
        First case
      </button>
      <button type="button" className="min-h-11 rounded-md border px-3" aria-pressed={alt} onClick={() => onChange(true)}>
        Second case
      </button>
    </div>
  );
}

export function OhmLab({ labId }: { labId: string }) {
  const [alt, setAlt] = useState(false);
  const [voltage, setVoltage] = useState("");
  const [power, setPower] = useState("");
  const [message, setMessage] = useState("2 A through 5 Ω. Enter the voltage and the power.");
  const expectedV = ohmsVoltage(alt ? SECOND.ohm.amps : 2, alt ? SECOND.ohm.ohms : 5);
  const expectedP = powerFromCurrentAndResistance(alt ? SECOND.ohm.amps : 2, alt ? SECOND.ohm.ohms : 5);
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        const vOk = answersMatch(Number(voltage), expectedV, 0.05);
        const pOk = answersMatch(Number(power), expectedP, 0.05);
        if (vOk && pOk) {
          setMessage("Those match V = IR and P = I²R.");
          void completeElectricalLab(labId);
          return;
        }
        setMessage("Not yet. Voltage is current times resistance. Power is current squared times resistance.");
      }}
    >
      <p className="text-sm">{message}</p>
      <CaseSwitch alt={alt} onChange={(next) => { setAlt(next); setVoltage(""); setPower(""); setMessage(next ? SECOND.ohm.prompt : "2 A through 5 Ω. Enter the voltage and the power."); }} />
      <Field label="Voltage in volts" value={voltage} onChange={setVoltage} />
      <Field label="Power in watts" value={power} onChange={setPower} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function SeriesParallelLab({ labId }: { labId: string }) {
  const [alt, setAlt] = useState(false);
  const [series, setSeries] = useState("");
  const [bottom, setBottom] = useState("");
  const first = "Add 2 Ω and 4 Ω. Then put that pair across 12 V as top 2 Ω and bottom 4 Ω, and enter the bottom voltage.";
  const [message, setMessage] = useState(first);
  const pair = alt ? SECOND.series.resistors : ([2, 4] as const);
  const source = alt ? SECOND.series.source : 12;
  const expectedR = seriesResistance([...pair]);
  const expectedV = voltageDivider(source, pair[0], pair[1]).acrossBottomV;
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        const rOk = answersMatch(Number(series), expectedR, 0.05);
        const vOk = answersMatch(Number(bottom), expectedV, 0.05);
        if (rOk && vOk) {
          setMessage("Series sum and divider match the tested functions.");
          void completeElectricalLab(labId);
          return;
        }
        setMessage("Not yet. Resistances in series add. The bottom voltage is 12 times 4 divided by 6.");
      }}
    >
      <p className="text-sm">{message}</p>
      <CaseSwitch alt={alt} onChange={(next) => { setAlt(next); setSeries(""); setBottom(""); setMessage(next ? SECOND.series.prompt : first); }} />
      <Field label="Series total in ohms" value={series} onChange={setSeries} />
      <Field label="Bottom voltage in volts" value={bottom} onChange={setBottom} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function TheveninLab({ labId }: { labId: string }) {
  const [alt, setAlt] = useState(false);
  const [vth, setVth] = useState("");
  const [rth, setRth] = useState("");
  const first = "12 V, 6 Ω in series with the source, 3 Ω from the output node to ground. Load removed. Enter Vth and Rth.";
  const [message, setMessage] = useState(first);
  const expected = theveninDivider(alt ? SECOND.thevenin.source : 12, alt ? SECOND.thevenin.series : 6, alt ? SECOND.thevenin.shunt : 3);
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        const ok =
          answersMatch(Number(vth), expected.vTh, 0.05) &&
          answersMatch(Number(rth), expected.rTh, 0.05);
        if (ok) {
          setMessage("Those match the open-circuit voltage and the parallel resistance with the source shorted.");
          void completeElectricalLab(labId);
          return;
        }
        setMessage("Not yet. Vth is 12 times 3/9. Rth is 6 Ω in parallel with 3 Ω.");
      }}
    >
      <p className="text-sm">{message}</p>
      <CaseSwitch alt={alt} onChange={(next) => { setAlt(next); setVth(""); setRth(""); setMessage(next ? SECOND.thevenin.prompt : first); }} />
      <Field label="Vth in volts" value={vth} onChange={setVth} />
      <Field label="Rth in ohms" value={rth} onChange={setRth} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function TransientLab({ labId }: { labId: string }) {
  const [capacitor, setCapacitor] = useState("");
  const [inductor, setInductor] = useState("");
  const [message, setMessage] = useState(
    "At t = 1 s: capacitor voltage for 10 V, 1000 Ω, 1000 μF, from 0 V. Inductor current for 10 V, 5 Ω, 5 H, from 0 A.",
  );
  const expectedV = rcChargingVolts(10, 1000, 0.001, 1);
  const expectedI = rlChargingAmps(10, 5, 5, 1);
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        const ok =
          answersMatch(Number(capacitor), expectedV, 0.05) &&
          answersMatch(Number(inductor), expectedI, 0.05);
        if (ok) {
          setMessage("Those match 10(1 − e^{−1}) volts and 2(1 − e^{−1}) amperes.");
          void completeElectricalLab(labId);
          return;
        }
        setMessage("Not yet. Both time constants are 1 s. You are about 63 percent of the way to the final value.");
      }}
    >
      <p className="text-sm">{message}</p>
      <Field label="Capacitor voltage in volts" value={capacitor} onChange={setCapacitor} />
      <Field label="Inductor current in amperes" value={inductor} onChange={setInductor} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function KclLab({ labId }: { labId: string }) {
  const [i1, setI1] = useState("");
  const [i2, setI2] = useState("");
  const [message, setMessage] = useState(
    "10 V source, 4 Ω in mesh 1, shared 2 Ω, 6 Ω in mesh 2, no second source. Enter I1 and I2 in amperes.",
  );
  const expected = twoLoopMeshCurrents({ v1: 10, v2: 0, r1: 4, r2: 6, r3: 2 });
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        const ok =
          answersMatch(Number(i1), expected.i1, 0.02) &&
          answersMatch(Number(i2), expected.i2, 0.02);
        if (ok) {
          setMessage("Those mesh currents match the tested solution.");
          void completeElectricalLab(labId);
          return;
        }
        setMessage("Not yet. Check the signs of the shared resistor and solve the two voltage loops again.");
      }}
    >
      <p className="text-sm">{message}</p>
      <Field label="I1 in amperes" value={i1} onChange={setI1} />
      <Field label="I2 in amperes" value={i2} onChange={setI2} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function CoulombLab({ labId }: { labId: string }) {
  const [force, setForce] = useState("");
  const [field, setField] = useState("");
  const [message, setMessage] = useState(
    "Charge 1 and charge 2 are each 1 µC. Charge 2 sits 1 m to the right of charge 1. Enter the force on charge 2 in newtons (positive means repulsion) and the field of charge 1 at that point in newtons per coulomb (positive means outward).",
  );
  const expectedForce = coulombForceOnSecond(1e-6, 1e-6, 1);
  const expectedField = pointChargeField(1e-6, 1);
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        const ok =
          answersMatch(Number(force), expectedForce.newtonX, 0.0002) &&
          answersMatch(Number(field), expectedField, 20);
        if (ok) {
          setMessage("Those match k q1 q2 / r² and k q / r² with k = 8.99×10⁹. Zero separation would have been refused.");
          void completeElectricalLab(labId);
          return;
        }
        setMessage("Not yet. Each charge is 10⁻⁶ C, and the separation is squared.");
      }}
    >
      <p className="text-sm">{message}</p>
      <Field label="Force on charge 2 in newtons" value={force} onChange={setForce} />
      <Field label="Field of charge 1 in newtons per coulomb" value={field} onChange={setField} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function PhasorLab({ labId }: { labId: string }) {
  const [magnitude, setMagnitude] = useState("");
  const [angle, setAngle] = useState("");
  const [message, setMessage] = useState(
    "10 V RMS at angle 0 across 3 Ω in series with 4 Ω of inductive reactance. Enter the RMS current magnitude and its angle in radians. A lag is negative.",
  );
  const current = polarOf(phasorDivide({ re: 10, im: 0 }, seriesImpedance(3, 4, 0)));
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        const ok =
          answersMatch(Number(magnitude), current.magnitude, 0.05) &&
          answersMatch(Number(angle), current.angleRad, 0.02);
        if (ok) {
          setMessage("Magnitude 2 A, lagging. RMS is not the peak, and 3 + 4 is not the impedance magnitude.");
          void completeElectricalLab(labId);
          return;
        }
        setMessage("Not yet. The impedance magnitude is 5 Ω, and the current lags.");
      }}
    >
      <p className="text-sm">{message}</p>
      <Field label="Current magnitude in amperes RMS" value={magnitude} onChange={setMagnitude} />
      <Field label="Current angle in radians" value={angle} onChange={setAngle} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function RlcLab({ labId }: { labId: string }) {
  const [omega, setOmega] = useState("");
  const [reactance, setReactance] = useState("");
  const [message, setMessage] = useState(
    "Ideal L = 1 H and C = 1 F. Enter the resonant ω0, then XL − XC at ω = 2 rad/s.",
  );
  const expectedOmega = resonantOmega(1, 1);
  const expectedReactance = seriesNetReactance(2, 1, 1);
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        const ok =
          answersMatch(Number(omega), expectedOmega, 0.01) &&
          answersMatch(Number(reactance), expectedReactance, 0.05);
        if (ok) {
          setMessage("ω0 is 1 rad/s. At twice that frequency the net reactance is 1.5 Ω. Ideal L and C are the model.");
          void completeElectricalLab(labId);
          return;
        }
        setMessage("Not yet. ω0 = 1/√(LC). At ω = 2, subtract 1/(ωC) from ωL.");
      }}
    >
      <p className="text-sm">{message}</p>
      <Field label="Resonant ω0 in radians per second" value={omega} onChange={setOmega} />
      <Field label="Net reactance at ω = 2 in ohms" value={reactance} onChange={setReactance} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function MeterLab({ labId }: { labId: string }) {
  const [reading, setReading] = useState("");
  const [message, setMessage] = useState(
    "10 V open circuit, 1000 Ω inside the source, 1000 Ω voltmeter. Enter the voltage at the meter.",
  );
  const expected = meterLoadedVolts(10, 1000, 1000);
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        if (answersMatch(Number(reading), expected, 0.05)) {
          setMessage("5 V. The meter and the source resistance are a divider. That is not the open-circuit 10 V.");
          void completeElectricalLab(labId);
          return;
        }
        setMessage("Not yet. Equal resistances split the 10 V in half.");
      }}
    >
      <p className="text-sm">{message}</p>
      <Field label="Meter voltage in volts" value={reading} onChange={setReading} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function ScopeLab({ labId }: { labId: string }) {
  const [sine, setSine] = useState("");
  const [square, setSquare] = useState("");
  const [message, setMessage] = useState(
    "Enter the RMS of a sine with peak 10 V, and the RMS of a bipolar square wave of amplitude 10 V.",
  );
  const expectedSine = sineRmsFromPeak(10);
  const expectedSquare = bipolarSquareRms(10);
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        const ok =
          answersMatch(Number(sine), expectedSine, 0.05) &&
          answersMatch(Number(square), expectedSquare, 0.05);
        if (ok) {
          setMessage("The sine is 10/√2 V. The square wave is 10 V. The sine factor does not apply to both.");
          void completeElectricalLab(labId);
          return;
        }
        setMessage("Not yet. A bipolar square wave keeps its amplitude. A sine does not.");
      }}
    >
      <p className="text-sm">{message}</p>
      <Field label="Sine RMS in volts" value={sine} onChange={setSine} />
      <Field label="Square-wave RMS in volts" value={square} onChange={setSquare} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function GeneratorLab({ labId }: { labId: string }) {
  const [frequency, setFrequency] = useState("");
  const [power, setPower] = useState("");
  const [anglePower, setAnglePower] = useState("");
  const [message, setMessage] = useState(
    "1800 rpm and 4 poles. 10 N·m at 100 rad/s. Pmax of 100 W at 30 degrees. Enter hertz, shaft watts, and the steady angle power. This curve is not a transient-stability simulator.",
  );
  const expectedF = frequencyFromSpeed(1800, 4);
  const expectedP = mechanicalPower(10, 100);
  const expectedAngle = powerAngle(100, Math.PI / 6);
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        const ok =
          answersMatch(Number(frequency), expectedF, 0.05) &&
          answersMatch(Number(power), expectedP, 0.5) &&
          answersMatch(Number(anglePower), expectedAngle, 0.5);
        if (ok) {
          setMessage("60 Hz, 1000 W, and 50 W. The sine is a steady power-angle curve, not a swing simulation.");
          void completeElectricalLab(labId);
          return;
        }
        setMessage("Not yet. f = n p / 120, P = τ ω, and P = Pmax sin δ with δ in radians.");
      }}
    >
      <p className="text-sm">{message}</p>
      <Field label="Frequency in hertz" value={frequency} onChange={setFrequency} />
      <Field label="Shaft power in watts" value={power} onChange={setPower} />
      <Field label="Power at 30 degrees in watts" value={anglePower} onChange={setAnglePower} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function TransformerLab({ labId }: { labId: string }) {
  const [voltage, setVoltage] = useState("");
  const [impedance, setImpedance] = useState("");
  const [message, setMessage] = useState(
    "120 V on 100 primary turns and 10 secondary turns. A 2 Ω resistor is on the secondary. Enter the ideal secondary voltage and the impedance referred to the primary.",
  );
  const expectedV = idealSecondaryVoltage(120, 100, 10);
  const expectedZ = referredImpedance(100, 10, 2);
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        const ok = answersMatch(Number(voltage), expectedV, 0.05) && answersMatch(Number(impedance), expectedZ, 0.5);
        if (ok) {
          setMessage("12 V, and 200 Ω on the primary. The square of the turns ratio is required.");
          void completeElectricalLab(labId);
          return;
        }
        setMessage("Not yet. V2 = V1 × N2/N1, and Z' = a² Z.");
      }}
    >
      <p className="text-sm">{message}</p>
      <Field label="Secondary voltage in volts" value={voltage} onChange={setVoltage} />
      <Field label="Referred impedance in ohms" value={impedance} onChange={setImpedance} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function MotorLab({ labId }: { labId: string }) {
  const [slipValue, setSlipValue] = useState("");
  const [frequency, setFrequency] = useState("");
  const [message, setMessage] = useState(
    "Synchronous speed 1800 rpm, rotor 1710 rpm, line 60 Hz. Enter the slip and the slip frequency in hertz. This lab does not connect a motor and does not open a current transformer.",
  );
  const expectedSlip = slip(1800, 1710);
  const expectedFrequency = slipFrequencyHz(60, expectedSlip);
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        const ok =
          answersMatch(Number(slipValue), expectedSlip, 0.001) &&
          answersMatch(Number(frequency), expectedFrequency, 0.05);
        if (ok) {
          setMessage("Slip 0.05 and 3 Hz. Nothing in this lab connects a motor or opens a current transformer.");
          void completeElectricalLab(labId);
          return;
        }
        setMessage("Not yet. Slip is the speed gap divided by synchronous speed. Slip frequency is slip times 60 Hz.");
      }}
    >
      <p className="text-sm">{message}</p>
      <Field label="Slip" value={slipValue} onChange={setSlipValue} />
      <Field label="Slip frequency in hertz" value={frequency} onChange={setFrequency} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function LineLab({ labId }: { labId: string }) {
  const [alt, setAlt] = useState(false);
  const [magnitude, setMagnitude] = useState("");
  const first = "Receiving voltage 100 V, 10 A at 0.8 lag, R = 0.5 Ω, X = 0.5 Ω. Enter the sending-end magnitude. Use the exact series model, not the 7 V approximation.";
  const [message, setMessage] = useState(first);
  const expected = shortLineDrop({
    receivingV: 100,
    currentA: alt ? SECOND.line.current : 10,
    resistanceOhm: 0.5,
    reactanceOhm: 0.5,
    lagRad: Math.acos(0.8),
  });
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        if (answersMatch(Number(magnitude), expected.sendingMagnitude, 0.05)) {
          setMessage("That matches the magnitude of 107 + j1 volts. The 7 V figure is the approximation.");
          void completeElectricalLab(labId);
          return;
        }
        setMessage("Not yet. Add IZ to 100 V and take the magnitude. 7 V is the approximation.");
      }}
    >
      <p className="text-sm">{message}</p>
      <CaseSwitch alt={alt} onChange={(next) => { setAlt(next); setMagnitude(""); setMessage(next ? SECOND.line.prompt : first); }} />
      <Field label="Sending magnitude in volts" value={magnitude} onChange={setMagnitude} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function BatteryLab({ labId }: { labId: string }) {
  const [soc, setSoc] = useState("");
  const [message, setMessage] = useState(
    "Start at 0.8, discharge 20 A for 2 hours, capacity 100 Ah. Enter the clamped state of charge. This lab does not open a pack.",
  );
  const expected = stateOfCharge({ start: 0.8, currentA: 20, hours: 2, capacityAh: 100 });
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        if (answersMatch(Number(soc), expected, 0.001)) {
          setMessage("0.4. Counting stopped at the clamp only if the result had left 0 to 1. Nothing here opens a pack.");
          void completeElectricalLab(labId);
          return;
        }
        setMessage("Not yet. Subtract current times hours, divided by ampere-hours, from 0.8.");
      }}
    >
      <p className="text-sm">{message}</p>
      <Field label="State of charge" value={soc} onChange={setSoc} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function BuckLab({ labId }: { labId: string }) {
  const [voltage, setVoltage] = useState("");
  const [ripple, setRipple] = useState("");
  const [message, setMessage] = useState(
    "12 V input, duty 0.5, period 10 µs, inductance 100 µH. Enter the ideal output voltage and the inductor current ripple.",
  );
  const expectedV = buckVoltage(12, 0.5);
  const expectedI = buckCurrentRipple({ inputVoltage: 12, duty: 0.5, periodS: 1e-5, inductanceH: 1e-4 });
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        const ok = answersMatch(Number(voltage), expectedV, 0.01) && answersMatch(Number(ripple), expectedI, 0.01);
        if (ok) {
          setMessage("6 V and 0.3 A. Resistance and discontinuous current were left out.");
          void completeElectricalLab(labId);
          return;
        }
        setMessage("Not yet. Output is duty times input. Ripple is (Vin − Vout) D T / L.");
      }}
    >
      <p className="text-sm">{message}</p>
      <Field label="Output voltage in volts" value={voltage} onChange={setVoltage} />
      <Field label="Current ripple in amperes" value={ripple} onChange={setRipple} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function InverterLab({ labId }: { labId: string }) {
  const [peak, setPeak] = useState("");
  const [message, setMessage] = useState(
    "Linear full-bridge model, modulation index 0.8, DC link 100 V. Enter the fundamental peak. This is not an RMS value, and the model stops above an index of 1.",
  );
  const expected = inverterFundamentalPeak(0.8, 100);
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        if (answersMatch(Number(peak), expected, 0.05)) {
          setMessage("80 V peak. The same number is not an RMS, and an index above 1 is outside this model.");
          void completeElectricalLab(labId);
          return;
        }
        setMessage("Not yet. Peak is modulation index times the DC link.");
      }}
    >
      <p className="text-sm">{message}</p>
      <Field label="Fundamental peak in volts" value={peak} onChange={setPeak} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function PvLab({ labId }: { labId: string }) {
  const [current, setCurrent] = useState("");
  const [message, setMessage] = useState(
    "Single-diode set: photocurrent 0.8 A, saturation 1e-7 A, thermal voltage 0.04 V. Enter the current at 0 V. This is not an array design.",
  );
  const expected = singleDiodeCurrent({ voltage: 0, photoCurrentA: 0.8, saturationA: 1e-7, thermalVoltage: 0.04 });
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        if (answersMatch(Number(current), expected, 0.001)) {
          setMessage("0.8 A. At zero voltage the exponential term vanishes and the photocurrent remains.");
          void completeElectricalLab(labId);
          return;
        }
        setMessage("Not yet. At 0 V the current is the photocurrent of this set.");
      }}
    >
      <p className="text-sm">{message}</p>
      <Field label="Current at 0 V, in amperes" value={current} onChange={setCurrent} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function FeederLab({ labId }: { labId: string }) {
  const [alt, setAlt] = useState(false);
  const [current, setCurrent] = useState("");
  const [drop, setDrop] = useState("");
  const first = "2400 W at 240 V through 0.2 Ω. Enter the resistive current and the drop. This is not a code verdict and it does not build a feeder.";
  const [message, setMessage] = useState(first);
  const watts = alt ? SECOND.feeder.watts : 2400;
  const expectedI = resistiveCurrent(watts, 240);
  const expectedV = resistiveDrop(expectedI, 0.2);
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        const ok = answersMatch(Number(current), expectedI, 0.05) && answersMatch(Number(drop), expectedV, 0.05);
        if (ok) {
          setMessage("10 A and 2 V. The percent is not a code pass or a code failure.");
          void completeElectricalLab(labId);
          return;
        }
        setMessage("Not yet. Current is power over voltage. Drop is current times 0.2 Ω.");
      }}
    >
      <p className="text-sm">{message}</p>
      <CaseSwitch alt={alt} onChange={(next) => { setAlt(next); setCurrent(""); setDrop(""); setMessage(next ? SECOND.feeder.prompt : first); }} />
      <Field label="Current in amperes" value={current} onChange={setCurrent} />
      <Field label="Drop in volts" value={drop} onChange={setDrop} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function EvLab({ labId }: { labId: string }) {
  const [alt, setAlt] = useState(false);
  const [energy, setEnergy] = useState("");
  const [hours, setHours] = useState("");
  const [current, setCurrent] = useState("");
  const first = "20 kW for 1.5 hours, then a 10 kW charger, on a 240 V feeder at unity power factor. Enter energy in kWh, charge time in hours, and feeder current in amperes. This lab does not connect a vehicle.";
  const [message, setMessage] = useState(first);
  const trip = alt ? SECOND.ev.tripW : 20000;
  const duration = alt ? SECOND.ev.hours : 1.5;
  const charger = alt ? SECOND.ev.chargerW : 10000;
  const expectedKwh = tripEnergyWh(trip, duration) / 1000;
  const expectedHours = chargeHours(tripEnergyWh(trip, duration), charger);
  const expectedCurrent = chargerFeederCurrent(charger, 240, 1);
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        const ok =
          answersMatch(Number(energy), expectedKwh, 0.05) &&
          answersMatch(Number(hours), expectedHours, 0.05) &&
          answersMatch(Number(current), expectedCurrent, 0.1);
        if (ok) {
          setMessage("30 kWh, 3 hours, and about 41.7 A. Nothing here connects a vehicle.");
          void completeElectricalLab(labId);
          return;
        }
        setMessage("Not yet. Energy is power times time. Charge time is energy over charger power. Current is P / (V · pf).");
      }}
    >
      <p className="text-sm">{message}</p>
      <CaseSwitch alt={alt} onChange={(next) => { setAlt(next); setEnergy(""); setHours(""); setCurrent(""); setMessage(next ? SECOND.ev.prompt : first); }} />
      <Field label="Trip energy in kilowatt-hours" value={energy} onChange={setEnergy} />
      <Field label="Charge time in hours" value={hours} onChange={setHours} />
      <Field label="Feeder current in amperes" value={current} onChange={setCurrent} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function FaultLab({ labId }: { labId: string }) {
  const [alt, setAlt] = useState(false);
  const [pu, setPu] = useState("");
  const [kiloamperes, setKiloamperes] = useState("");
  const first = "1.0 pu voltage, 0.2 pu impedance, 100 MVA, 13.8 kV line-to-line. Enter the per-unit current and the kiloamperes. Bolted fault, infinite bus. This lab does not apply a fault.";
  const [message, setMessage] = useState(first);
  const expectedPu = boltedFaultPu(1, alt ? SECOND.fault.z : 0.2);
  const expectedKa = faultAmperes(expectedPu, threePhaseCurrentBase(100e6, 13800)) / 1000;
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        const ok = answersMatch(Number(pu), expectedPu, 0.05) && answersMatch(Number(kiloamperes), expectedKa, 0.1);
        if (ok) {
          setMessage("5 pu and about 20.9 kA. The fault was bolted and the bus was infinite. Nothing here applies a fault.");
          void completeElectricalLab(labId);
          return;
        }
        setMessage("Not yet. Per-unit current is voltage over impedance. Kiloamperes are that current times the three-phase base.");
      }}
    >
      <p className="text-sm">{message}</p>
      <CaseSwitch alt={alt} onChange={(next) => { setAlt(next); setPu(""); setKiloamperes(""); setMessage(next ? SECOND.fault.prompt : first); }} />
      <Field label="Fault current in per-unit" value={pu} onChange={setPu} />
      <Field label="Fault current in kiloamperes" value={kiloamperes} onChange={setKiloamperes} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function CityLab({ labId }: { labId: string }) {
  const [alt, setAlt] = useState(false);
  const [energy, setEnergy] = useState("");
  const [peak, setPeak] = useState("");
  const city = cityModel(alt ? { ...CITY_DEFAULTS, population: SECOND.cityPopulation } : CITY_DEFAULTS);
  const first = "Defaults: 200,000 people, 10 kWh per person per day, load factor 0.5, unity power factor, 13.8 kV, 0.05 Ω. Enter daily energy in kWh and peak power in kW. This model does not recommend a substation.";
  const [message, setMessage] = useState(first);
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        const ok =
          answersMatch(Number(energy), city.dailyEnergyKwh, 1) &&
          answersMatch(Number(peak), city.peakKw, 1);
        if (ok) {
          setMessage("2,000,000 kWh/day and about 166,667 kW peak. This model does not recommend a substation.");
          void completeElectricalLab(labId);
          return;
        }
        setMessage("Not yet. Daily energy is population times kWh per person. Peak is that energy over 24 hours, divided by the load factor.");
      }}
    >
      <p className="text-sm">{message}</p>
      <CaseSwitch alt={alt} onChange={(next) => { setAlt(next); setEnergy(""); setPeak(""); setMessage(next ? SECOND.cityPrompt : first); }} />
      <Field label="Daily energy in kilowatt-hours" value={energy} onChange={setEnergy} />
      <Field label="Peak power in kilowatts" value={peak} onChange={setPeak} />
      <Button type="submit">Check</Button>
    </form>
  );
}
