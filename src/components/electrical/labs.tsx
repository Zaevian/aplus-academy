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
import { completeElectricalLab } from "@/lib/electrical-progress";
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

export function OhmLab({ labId }: { labId: string }) {
  const [voltage, setVoltage] = useState("");
  const [power, setPower] = useState("");
  const [message, setMessage] = useState("2 A through 5 Ω. Enter the voltage and the power.");
  const expectedV = ohmsVoltage(2, 5);
  const expectedP = powerFromCurrentAndResistance(2, 5);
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
      <Field label="Voltage in volts" value={voltage} onChange={setVoltage} />
      <Field label="Power in watts" value={power} onChange={setPower} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function SeriesParallelLab({ labId }: { labId: string }) {
  const [series, setSeries] = useState("");
  const [bottom, setBottom] = useState("");
  const [message, setMessage] = useState(
    "Add 2 Ω and 4 Ω. Then put that pair across 12 V as top 2 Ω and bottom 4 Ω, and enter the bottom voltage.",
  );
  const expectedR = seriesResistance([2, 4]);
  const expectedV = voltageDivider(12, 2, 4).acrossBottomV;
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
      <Field label="Series total in ohms" value={series} onChange={setSeries} />
      <Field label="Bottom voltage in volts" value={bottom} onChange={setBottom} />
      <Button type="submit">Check</Button>
    </form>
  );
}

export function TheveninLab({ labId }: { labId: string }) {
  const [vth, setVth] = useState("");
  const [rth, setRth] = useState("");
  const [message, setMessage] = useState(
    "12 V, 6 Ω in series with the source, 3 Ω from the output node to ground. Load removed. Enter Vth and Rth.",
  );
  const expected = theveninDivider(12, 6, 3);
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
  const [magnitude, setMagnitude] = useState("");
  const [message, setMessage] = useState(
    "Receiving voltage 100 V, 10 A at 0.8 lag, R = 0.5 Ω, X = 0.5 Ω. Enter the sending-end magnitude. Use the exact series model, not the 7 V approximation.",
  );
  const expected = shortLineDrop({
    receivingV: 100,
    currentA: 10,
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
      <Field label="Sending magnitude in volts" value={magnitude} onChange={setMagnitude} />
      <Button type="submit">Check</Button>
    </form>
  );
}
