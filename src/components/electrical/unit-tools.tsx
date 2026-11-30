"use client";

import { useState } from "react";
import { sineRmsFromPeak } from "@/lib/electrical/ac";
import { ohmsToPerUnit } from "@/lib/electrical/lines";
import { energyJoules, powerFromVoltageAndCurrent } from "@/lib/electrical/circuits";
import { sampleMean, sampleSpread, slope, toSi, type Prefix } from "@/lib/electrical/math";
import { Button } from "@/components/ui/button";

const PREFIXES: Prefix[] = ["p", "n", "u", "m", "k", "M", "G"];

export function UnitTools() {
  const [prefixValue, setPrefixValue] = useState("2.2");
  const [prefix, setPrefix] = useState<Prefix>("k");
  const [volts, setVolts] = useState("12");
  const [amps, setAmps] = useState("2");
  const [seconds, setSeconds] = useState("10");
  const [x1, setX1] = useState("0");
  const [y1, setY1] = useState("0");
  const [x2, setX2] = useState("2");
  const [y2, setY2] = useState("10");
  const [readings, setReadings] = useState("9.8, 10, 10.2");
  const [peak, setPeak] = useState("10");
  const [ohms, setOhms] = useState("0.5");
  const [note, setNote] = useState("Results come from the same functions as the lessons.");

  function show(label: string, value: number) {
    setNote(`${label}: ${value}`);
  }

  return (
    <div className="space-y-6 text-sm">
      <p>{note}</p>
      <form
        className="space-y-3 rounded-lg border p-3"
        onSubmit={(event) => {
          event.preventDefault();
          show(`SI value of ${prefixValue} ${prefix}`, toSi(Number(prefixValue), prefix));
        }}
      >
        <h2 className="font-semibold">Prefix to SI</h2>
        <p className="text-muted-foreground">k is 10³, m is 10⁻³, u is micro (10⁻⁶), M is 10⁶.</p>
        <input className="min-h-11 w-full rounded-md border px-3" aria-label="Prefixed number" value={prefixValue} onChange={(event) => setPrefixValue(event.target.value)} />
        <select className="min-h-11 w-full rounded-md border px-3" aria-label="Prefix" value={prefix} onChange={(event) => setPrefix(event.target.value as Prefix)}>
          {PREFIXES.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
        <Button type="submit">Convert</Button>
      </form>
      <form
        className="space-y-3 rounded-lg border p-3"
        onSubmit={(event) => {
          event.preventDefault();
          const power = powerFromVoltageAndCurrent(Number(volts), Number(amps));
          const energy = energyJoules(power, Number(seconds));
          setNote(`Power ${power} W. Energy ${energy} J.`);
        }}
      >
        <h2 className="font-semibold">Power and energy</h2>
        <p className="text-muted-foreground">P = V I and W = P t. This is not RMS power.</p>
        <input className="min-h-11 w-full rounded-md border px-3" value={volts} onChange={(event) => setVolts(event.target.value)} aria-label="Volts" />
        <input className="min-h-11 w-full rounded-md border px-3" value={amps} onChange={(event) => setAmps(event.target.value)} aria-label="Amperes" />
        <input className="min-h-11 w-full rounded-md border px-3" value={seconds} onChange={(event) => setSeconds(event.target.value)} aria-label="Seconds" />
        <Button type="submit">Compute power and energy</Button>
      </form>
      <form
        className="space-y-3 rounded-lg border p-3"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            show("Slope", slope(Number(x1), Number(y1), Number(x2), Number(y2)));
          } catch (error) {
            setNote(error instanceof Error ? error.message : "The slope could not be computed.");
          }
        }}
      >
        <h2 className="font-semibold">Slope</h2>
        <p className="text-muted-foreground">Two points. A vertical line is refused.</p>
        <input className="min-h-11 w-full rounded-md border px-3" value={x1} onChange={(event) => setX1(event.target.value)} aria-label="x1" />
        <input className="min-h-11 w-full rounded-md border px-3" value={y1} onChange={(event) => setY1(event.target.value)} aria-label="y1" />
        <input className="min-h-11 w-full rounded-md border px-3" value={x2} onChange={(event) => setX2(event.target.value)} aria-label="x2" />
        <input className="min-h-11 w-full rounded-md border px-3" value={y2} onChange={(event) => setY2(event.target.value)} aria-label="y2" />
        <Button type="submit">Compute slope</Button>
      </form>
      <form
        className="space-y-3 rounded-lg border p-3"
        onSubmit={(event) => {
          event.preventDefault();
          const values = readings.split(",").map((part) => Number(part.trim()));
          try {
            setNote(`Mean ${sampleMean(values)}. Sample spread ${sampleSpread(values)}.`);
          } catch (error) {
            setNote(error instanceof Error ? error.message : "The sample could not be summarized.");
          }
        }}
      >
        <h2 className="font-semibold">Sample mean and spread</h2>
        <p className="text-muted-foreground">
          Comma-separated readings. One reading has no spread. This tool does not price a single failure.
        </p>
        <input className="min-h-11 w-full rounded-md border px-3" aria-label="Readings" value={readings} onChange={(event) => setReadings(event.target.value)} />
        <Button type="submit">Summarize</Button>
      </form>
      <form
        className="space-y-3 rounded-lg border p-3"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            show("Sine RMS", sineRmsFromPeak(Number(peak)));
          } catch (error) {
            setNote(error instanceof Error ? error.message : "The RMS value could not be computed.");
          }
        }}
      >
        <h2 className="font-semibold">Sine RMS</h2>
        <p className="text-muted-foreground">Peak of a sine, in the same unit you want back. RMS is peak / √2, not the peak itself.</p>
        <input className="min-h-11 w-full rounded-md border px-3" aria-label="Sine peak" value={peak} onChange={(event) => setPeak(event.target.value)} />
        <Button type="submit">Convert peak to RMS</Button>
      </form>
      <form
        className="space-y-3 rounded-lg border p-3"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            show("Per-unit on a 100 V, 1000 VA base", ohmsToPerUnit(Number(ohms), 100, 1000));
          } catch (error) {
            setNote(error instanceof Error ? error.message : "The per-unit value could not be computed.");
          }
        }}
      >
        <h2 className="font-semibold">Per-unit impedance</h2>
        <p className="text-muted-foreground">Ohms on the worked 100 V, 1000 VA base. Zbase is V²/S.</p>
        <input className="min-h-11 w-full rounded-md border px-3" aria-label="Ohms" value={ohms} onChange={(event) => setOhms(event.target.value)} />
        <Button type="submit">Convert ohms to per-unit</Button>
      </form>
    </div>
  );
}
