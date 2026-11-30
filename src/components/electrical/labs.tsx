"use client";

import { useState } from "react";
import {
  answersMatch,
  ohmsVoltage,
  powerFromCurrentAndResistance,
  seriesResistance,
  twoLoopMeshCurrents,
  voltageDivider,
} from "@/lib/electrical/circuits";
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
