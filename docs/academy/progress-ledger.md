# Progress ledger

This is the handoff log for later coding sessions. Read it before changing routes, progress storage, or Electrical content. The curriculum map is the reserved outline. `coverage.json` is the status of each reserved topic. The roadmap is the phase contract.

Statuses in `coverage.json`: `planned`, `authored`, `reviewed`, `live`. A topic is `live` only after the phase that publishes it has been verified on production.

## Decisions already made

Recorded 2026-11-30 from Zae:

1. Redirects start as 307. Switch to 308 in a later pull request, after production has been verified. Phase 15 makes that switch.
2. The Electrical card is visible and marked "In development" until Level 1 is real. Then it links through.
3. Internal achievement ranks, in order: Electrical Novice, Electrical Fundamentals Student, Electronics Technician, Electrical Systems Technician, Power Systems Specialist, Electrical Engineering Student, Advanced Engineering Learner, Power Systems Engineering Specialist, Senior Engineering Knowledge, Electrical Systems Mastery. The UI must say they are internal achievement ranks, not titles or licenses.
4. Level 13 stays.
5. Correct the README cloud claim. Do not build auth.
6. A+ content stays in place. The registry points at it.
7. Certification prep does not gate rank 10.
8. Production origin stays https://aplus-academy-gules.vercel.app. The platform brand is Academy.

## Log

### 2026-11-30 — Phase 0 audit and plan

- **Shipped:** `docs/academy/audit.md`, `architecture.md`, `electrical-curriculum-map.md`, `roadmap.md`. Then, in the same pull request, the roadmap was rewritten so every phase has objectives, required features, curriculum modules, implementation tasks, testing requirements, educational accuracy checks, acceptance criteria, and dependencies. Rank names were set to the list above. `coverage.json` lists 14 levels, 83 modules, 213 lessons, and 22 labs, all `planned`.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/32
- **Merge commit:** `aef4081228de0afe6c542dc30c901887748ad446` on `master` (squash of PR 32).
- **Baseline:** at `343a490`, `pnpm test` passed 161 tests in 23 files. CI on the plan pull request was green. Playwright was not run. No application code changed in that pull request.
- **Next at the time of that merge:** Phase 1, the platform restructure.
- **Open issues left by Phase 0:** the README and Foundation lesson still claimed a cloud merge; redirects and the Dexie version 2 copy were specified and not implemented. Cloud sync stays unimplemented on purpose.

### 2026-11-30 — Phase 1 platform restructure

- **Shipped:** `/` is the Academy landing page. A+ routes live under `/a-plus`. Old A+ URLs 307 to the new paths. Dexie stays named `aplus-academy` and bumps to version 2, copying the `local` progress row to `a-plus` without changing content ids. The Electrical card is visible and marked "In development", with no link. The README and the Foundation lesson no longer claim that sign-in merges progress. No auth was added. A+ content files stayed in `src/content/`. Electrical coverage rows stay `planned`.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/33
- **Merge commit:** `88f801bb9d0c2baa4136cd99c00c5c4c185a071e`
- **Checks:** `pnpm test` 171 tests, `pnpm typecheck`, `pnpm verify:content`, and Playwright (landing, 307 deep link, onboarding, resume, null TTS body). Production at https://aplus-academy-gules.vercel.app on 2026-11-30: `/` returns 200 and shows Academy, A+ Academy, Electrical Academy, and "In development", with no `/electrical` link. The old lesson 1 URL returns 307 to `/a-plus/course/core-1/domain-1/1-1-laptop-hardware/laptop-battery-keyboard`. `/a-plus/start`, `/a-plus/practice`, `/a-plus/exam`, and that lesson return 200. The lesson heading is "Laptop serviceability, batteries, and keyboards". `POST /api/tts` with a JSON null body returns 400.
- **Next:** Phase 2. Author all 15 Level 1 lessons to the 20-part standard, plus `EL-LAB-OHM`, `EL-LAB-SERIES-PARALLEL`, and `EL-LAB-KCL`. Do not publish empty later levels. Do not switch redirects to 308 in that pull request.
- **Open issues:** 308 redirects wait for a later pull request. Internal rank names are documented and not shown until Electrical mastery ships. Cloud sync stays unimplemented on purpose. Progress still exists only in IndexedDB on this origin.

### 2026-11-30 — Phase 2 Electrical Level 1

- **Shipped:** `/electrical` with all 15 Level 1 lessons in the 20-part structure, conceptual and graded checks, and labs `EL-LAB-OHM`, `EL-LAB-SERIES-PARALLEL`, and `EL-LAB-KCL`. Lab numbers come from `src/lib/electrical/circuits.ts`. Electrical progress is Dexie row `electrical`. The landing card links to `/electrical`. Coverage for Level 1, its five modules, 15 lessons, and three labs is `live`.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/35
- **Merge commit:** `41a7fed85f47c74a42d924fdf6d5d7f5062e3973`
- **Production:** https://aplus-academy-gules.vercel.app on 2026-11-30. `/electrical` and `/electrical/lessons/charge-and-the-coulomb` and `/electrical/labs/ohm` return 200. `/` links to `/electrical` and does not say "In development". A+ lesson 1, `/a-plus/practice`, and `/a-plus/exam` return 200. The old lesson 1 URL returns 307 to `/a-plus`. `POST /api/tts` with a JSON null body returns 400.
- **Next:** Phase 3, DC circuits only: Level 2 modules M01–M03, labs `EL-LAB-THEVENIN` and `EL-LAB-TRANSIENT`. No AC lesson routes. Rank 2 stays locked.
- **Open issues:** 308 redirects still wait. Ranks other than Electrical Novice are not implemented. Cloud sync is still absent.

### 2026-11-30 — Phase 3 DC circuits

- **Shipped:** Level 2 modules M01–M03, eleven lessons in the 20-part structure, labs `EL-LAB-THEVENIN` and `EL-LAB-TRANSIENT`. AC modules `EL-L02-M04` through `EL-L02-M06` have no routes. Rank 2 is not awarded. Coverage for the three modules, eleven lessons, and two labs is `live`. The Level 2 row itself stays `planned` because AC is unpublished.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/37
- **Merge commit:** `371679d6767f868fc0d9f79262720e6552cdb073`
- **Production:** https://aplus-academy-gules.vercel.app on 2026-11-30. `/electrical` returns 200 and names Kirchhoff, Thévenin, and the unpublished AC modules. `/electrical/lessons/kirchhoff-current-law`, `/electrical/labs/thevenin`, and `/electrical/labs/transient` return 200. A guessed AC lesson URL returns 404. `/` links to `/electrical`. A+ lesson 1, `/a-plus/practice`, and `/a-plus/exam` return 200. The old lesson 1 URL returns 307 to `/a-plus`. `POST /api/tts` with a JSON null body returns 400.
- **Next:** Phase 4, all 18 Level 3 lessons, `EL-LAB-COULOMB`, formula and unit tools only for published relations, Rank 3 on `EL-L03-M07-L01`. The algebra on-ramp stays reachable from `EL-L01-M02-L01` without Level 2. Do not publish AC.
- **Open issues:** 308 redirects still wait. Rank 2 stays locked until the Level 2 capstone. Cloud sync is still absent.

### 2026-11-30 — Phase 4 math and physics

- **Shipped:** All 18 Level 3 lessons, lab `EL-LAB-COULOMB`, the formula library, and unit tools for prefix conversion, DC power and energy, slope, and sample mean and spread. RMS and per-unit tools are not published. Rank 3, Electronics Technician, is recorded only after a clean pass of `EL-L03-M07-L01`. The algebra on-ramp prerequisite is `EL-L01-M02-L01` alone. AC modules stay unpublished. Rank 2 is not awarded. Coverage for Level 3, its seven modules, 18 lessons, and the Coulomb lab is `live`.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/39
- **Merge commit:** `c410dd8d33ad54691c9bbfc8a59d17584957559d`
- **Production:** https://aplus-academy-gules.vercel.app on 2026-11-30. `/electrical`, `/electrical/formulas`, `/electrical/tools`, `/electrical/labs/coulomb`, and `/electrical/lessons/solving-for-one-variable` return 200. The formula page names Coulomb's law and says RMS and per-unit are not published. A guessed AC lesson URL returns 404. A+ lesson 1, `/a-plus/practice`, and `/a-plus/exam` return 200. The old lesson 1 URL returns 307 to `/a-plus`. `POST /api/tts` with a JSON null body returns 400.
- **Next:** Phase 5, AC circuits: `EL-L02-M04` through `EL-L02-M06`, labs `EL-LAB-PHASOR` and `EL-LAB-RLC`, Rank 2 only after the Level 2 capstone. Gate the first AC lesson on `EL-L03-M03-L02`.
- **Open issues:** 308 redirects still wait. Rank 2 stays locked until that capstone is published. Cloud sync is still absent.

### 2026-11-30 — Phase 5 AC circuits

- **Shipped:** `EL-L02-M04` through `EL-L02-M06`, eight lessons, labs `EL-LAB-PHASOR` and `EL-LAB-RLC`. The first AC lesson requires `EL-L02-M03-L04` and `EL-L03-M03-L02`. Rank 2, Electrical Fundamentals Student, is recorded only after a clean pass of `EL-L02-M06-L01`. RMS is in the formula library and the unit tools. Per-unit is not. Coverage for Level 2, the three AC modules, eight lessons, and two labs is `live`.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/41
- **Merge commit:** `a64f3051d4466d02b3700acffda5bbafd147c12d`
- **Production:** https://aplus-academy-gules.vercel.app on 2026-11-30. `/electrical`, `/electrical/lessons/sine-rms-frequency-phase`, `/electrical/labs/phasor`, `/electrical/labs/rlc`, `/electrical/formulas`, and `/electrical/tools` return 200. The formula page lists sine RMS and says per-unit is not listed. `/electrical/labs/coulomb` still returns 200. A+ lesson 1, `/a-plus/practice`, and `/a-plus/exam` return 200. The old lesson 1 URL returns 307 to `/a-plus`. `POST /api/tts` with a JSON null body returns 400.
- **Next:** Phase 6, measurement: `EL-L04-M01`, `EL-L04-M02`, `EL-L04-M03`, and `EL-L04-M05`, labs `EL-LAB-METER` and `EL-LAB-SCOPE`, Rank 4 on the Level 4 capstone. Leave `EL-L04-M04` unpublished.
- **Open issues:** 308 redirects still wait. Cloud sync is still absent. `EL-L04-M04` waits on the transformer lesson in Level 6.

### 2026-11-30 — Phase 6 measurement

- **Shipped:** Nine Level 4 lessons in `EL-L04-M01`, `EL-L04-M02`, `EL-L04-M03`, and `EL-L04-M05`. Labs `EL-LAB-METER` and `EL-LAB-SCOPE`. Rank 4, Electrical Systems Technician, only after a clean pass of `EL-L04-M05-L01`. `EL-L04-M04` has no route and is not required for the rank. Coverage for the four modules, nine lessons, and two labs is `live`. The Level 4 row stays `planned` because instrument transformers are unpublished.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/43
- **Merge commit:** `002b1674bcb8f2040986c5c3630fd118dc97bf41`
- **Production:** https://aplus-academy-gules.vercel.app on 2026-11-30. `/electrical`, `/electrical/lessons/ammeter-and-voltmeter`, `/electrical/labs/meter`, and `/electrical/labs/scope` return 200. A guessed instrument-transformer lesson URL returns 404. `/electrical/labs/phasor` still returns 200. A+ lesson 1, `/a-plus/practice`, and `/a-plus/exam` return 200. The old lesson 1 URL returns 307 to `/a-plus`. `POST /api/tts` with a JSON null body returns 400.
- **Next:** Phase 7, generation: all 14 Level 5 lessons, `EL-LAB-GENERATOR`, Rank 5 on the Level 5 capstone. Do not claim NABCEP PVA.
- **Open issues:** 308 redirects still wait. Cloud sync is still absent. `EL-L04-M04` still waits on Level 6.


### 2026-11-30 — Phase 7 generation

- **Shipped:** All 14 Level 5 lessons and lab `EL-LAB-GENERATOR`. Rank 5, Power Systems Specialist, only after a clean pass of `EL-L05-M05-L01`. The power-angle curve is a steady sine, not a transient-stability simulator. PV is a current source with a voltage limit, not a NABCEP design. Droop is a sharing rule, not a dispatch license. Coverage for Level 5, its five modules, 14 lessons, and the generator lab is `live`.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/45
- **Merge commit:** `5c4da34fb561c64cc1bc9f56aa50fc65c9ef53ee`
- **Production:** https://aplus-academy-gules.vercel.app on 2026-11-30. `/electrical`, `/electrical/lessons/mechanical-power`, and `/electrical/labs/generator` return 200. The generator lab names 1800 rpm and says the curve is not a transient-stability simulator. `/electrical/labs/meter` still returns 200. A+ lesson 1, `/a-plus/practice`, and `/a-plus/exam` return 200. The old lesson 1 URL returns 307 to `/a-plus`. `POST /api/tts` with a JSON null body returns 400.
- **Next:** Phase 8, machines: all 15 Level 6 lessons, `EL-L04-M04`, labs `EL-LAB-TRANSFORMER` and `EL-LAB-MOTOR`, Rank 6 on the Level 6 capstone. Rank 4 still does not require the instrument-transformer module.
- **Open issues:** 308 redirects still wait. Cloud sync is still absent.

### 2026-11-30 — Phase 8 machines

- **Shipped:** All 15 Level 6 lessons, the two instrument-transformer lessons in `EL-L04-M04`, and labs `EL-LAB-TRANSFORMER` and `EL-LAB-MOTOR`. Referred impedance is Z' = a² Z. One induction torque point is tested on the stated circuit. The motor lab does not connect a motor. No lab control opens a current-transformer secondary. Rank 6, Electrical Engineering Student, only after a clean pass of `EL-L06-M06-L01`. Rank 4 still does not require `EL-L04-M04`. Coverage for Level 4, Level 6, the new modules and lessons, and the two labs is `live`.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/47
- **Merge commit:** `856c9340cf5c47b6f80e8ec25c61e80d5d3c06a2`
- **Production:** https://aplus-academy-gules.vercel.app on 2026-11-30. `/electrical`, `/electrical/labs/transformer`, `/electrical/labs/motor`, and `/electrical/lessons/why-a-current-transformer` return 200. The motor lab says it does not connect a motor and does not open a current transformer. `/electrical/labs/generator` still returns 200. A+ lesson 1, `/a-plus/practice`, and `/a-plus/exam` return 200. The old lesson 1 URL returns 307 to `/a-plus`. `POST /api/tts` with a JSON null body returns 400.
- **Next:** Phase 9, transmission and distribution: all 16 Level 7 lessons, `EL-LAB-LINE`, Rank 7 on the Level 7 capstone, and encyclopedia entries for concepts whose lessons are published.
- **Open issues:** 308 redirects still wait. Cloud sync is still absent. Wye and delta remain wiring, not a protection credential. Per-unit is still unpublished until Phase 9.

### 2026-11-30 — Phase 9 transmission

- **Shipped:** All 15 Level 7 lessons that the curriculum map and coverage file reserve, lab `EL-LAB-LINE`, per-unit in the formula library and unit tools, a knowledge tree of published prerequisites, and an encyclopedia entry for every published concept taken from that lesson's definitions part. The worked short-line magnitude and the per-unit repeat agree. Rank 7, Advanced Engineering Learner, only after a clean pass of `EL-L07-M06-L01`. The NESC lesson is not a lineworker or operator credential. Coverage for Level 7, its six modules, 15 lessons, and the line lab is `live`.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/49
- **Merge commit:** `881ee98a5e4eb8481b118ff11a24fa430eaac78d`
- **Production:** https://aplus-academy-gules.vercel.app on 2026-11-30. `/`, `/electrical`, `/electrical/labs/line`, `/electrical/lessons/short-line-drop`, `/electrical/lessons/nesc-awareness`, `/electrical/tree`, `/electrical/encyclopedia`, and `/electrical/formulas` return 200. The line lab names 100 V, 0.8 lag, and says the result is not the 7 V approximation. The formula page lists `Zbase = Vbase² / Sbase`. The home page names Level 7 and Advanced Engineering Learner. A guessed lesson slug returns 404. A+ lesson 1, `/a-plus/practice`, and `/a-plus/exam` return 200. The old `/course/laptop-serviceability` URL returns 307 toward `/a-plus`. `POST /api/tts` with a JSON null body returns 400.
- **Next:** Phase 10, storage and power electronics: all 15 Level 8 lessons, all 15 Level 9 lessons, labs `EL-LAB-BATTERY`, `EL-LAB-BUCK`, `EL-LAB-INVERTER`, and `EL-LAB-PV`, Rank 8 only after both capstones, and original PVA and ESIP prep items that do not gate the rank.
- **Open issues:** 308 redirects still wait. Cloud sync is still absent. The roadmap text says 16 Level 7 lessons; the map and coverage reserve 15, and those 15 are the ones published. Rank 8 is not yet recorded.

### 2026-11-30 — Phase 10 storage and converters

- **Shipped:** All 15 Level 8 lessons and all 15 Level 9 lessons. Labs `EL-LAB-BATTERY`, `EL-LAB-BUCK`, `EL-LAB-INVERTER`, and `EL-LAB-PV`. Coulomb counting clamps to 0 and 1. The buck example is 6 V and 0.3 A. The boost example is 30 V and duty 1 is refused. The inverter fundamental is 80 V peak in the linear model. The single-diode set carries 0.8 A at 0 V. Rank 8, Power Systems Engineering Specialist, only after clean passes of both `EL-L08-M06-L01` and `EL-L09-M06-L01`. Original PVA and ESIP prep items are tagged `prep-item`, cite the public NABCEP pages, and do not gate the rank. No pack is opened. Coverage for Levels 8 and 9, their twelve modules, 30 lessons, and four labs is `live`.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/51
- **Merge commit:** `9ce62e66d2c58d7c0180c8338ed3f26e8a81dd52`
- **Production:** https://aplus-academy-gules.vercel.app on 2026-11-30, checked before the building slice reached production. `/electrical` names Level 8, Level 9, and Power Systems Engineering Specialist. `/electrical/labs/battery`, `/electrical/labs/buck`, `/electrical/labs/inverter`, `/electrical/labs/pv`, `/electrical/prep`, `/electrical/lessons/buck-converter`, and `/electrical/formulas` return 200. The battery lab says it does not open a pack. Prep says the certifications are not licenses to install. The formula page lists `Vout = D Vin` and still lists `Zbase`. `/electrical/lessons/service-feeder-branch` returned 404 at that check. A+ lesson 1, `/a-plus/practice`, and `/a-plus/exam` return 200. The old lesson URL returns 307. `POST /api/tts` with a JSON null body returns 400.
- **Next:** Phase 11, building electrical, which is the following log entry.
- **Open issues:** 308 redirects still wait. Cloud sync is still absent. Rank 9 stays locked.

### 2026-11-30 — Phase 11 building electrical

- **Shipped:** All 16 Level 10 lessons and lab `EL-LAB-FEEDER`. The resistive example is 2400 W at 240 V, which is 10 A, and 10 A through 0.2 Ω, which is 2 V. Lessons name NFPA 70, NFPA 70E, NFPA 497, and NFPA 499 as documents to open. The PE specification's NFPA 70-2020 edition is named, and the lessons say an adopted edition can differ. No ampacity table, boundary distance, or hazardous-location classification is given. The capstone does not award Rank 9 and does not qualify the learner to install or to classify a hazardous location. Coverage for Level 10, its six modules, 16 lessons, and the feeder lab is `live`.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/52
- **Merge commit:** `26ef620505ac51fde56aa7b2637ae7fd077cfcf9`
- **Production:** https://aplus-academy-gules.vercel.app on 2026-11-30. `/electrical` names Level 10 and says the capstone does not award Rank 9 or qualify the learner to install or to classify a hazardous location. `/electrical/labs/feeder` returns 200 and names 2400 W at 240 V through 0.2 Ω, and says the result is not a code verdict. `/electrical/lessons/service-feeder-branch` and `/electrical/lessons/nec-arrangement` return 200. `/electrical/lessons/building-capstone` returns 200 and stays closed until its prerequisites. `/electrical/lessons/tractive-force` returns 404. `/electrical/labs/battery` and `/electrical/labs/line` still return 200. The formula page lists `I = P / V` and `Vdrop = I R`. A+ lesson 1, `/a-plus/practice`, and `/a-plus/exam` return 200. The old lesson URL returns 307. `POST /api/tts` with a JSON null body returns 400.
- **Next:** Phase 12, electric vehicles: all 11 Level 11 lessons and `EL-LAB-EV`. Rank 9 stays locked.
- **Open issues:** 308 redirects still wait. Cloud sync is still absent. Rank 9 stays locked. Sandbox, flashcards, the rest of the certification center, and the Level 14 capstone are still unpublished.

### 2026-11-30 — Phase 12 electric vehicles

- **Shipped:** All 11 Level 11 lessons and lab `EL-LAB-EV`. The locked set is 20 kW for 1.5 h = 30 kWh, 30 kWh at 10 kW = 3 h, and 10 kW at 240 V and unity power factor ≈ 41.7 A. Vehicle-to-grid calls the Level 9 inverter peak. Charging is stated as watts and amperes. Rank 9 is not awarded by this slice. Coverage for Level 11, its five modules, 11 lessons, and the vehicle lab is `live`.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/55
- **Merge commit:** `1e5bde65df8c501b88f20b124bc758d4b6046f04`
- **Production:** https://aplus-academy-gules.vercel.app on 2026-11-30, checked before the advanced-power deploy. `/electrical` names Level 11, Rank 9, and Senior Engineering Knowledge. `/electrical/labs/ev` returns 200 and names 20 kW, 1.5 hours, 10 kW, 240 V, unity power factor, and says the lab does not connect a vehicle. `/electrical/lessons/tractive-force` returns 200. `/electrical/lessons/bolted-three-phase-fault` returned 404 at that check. A+ lesson 1, `/a-plus/practice`, and `/a-plus/exam` return 200. The old lesson URL returns 307. `POST /api/tts` with a JSON null body returns 400.
- **Next:** Phase 13, advanced power, which is the following log entry.
- **Open issues:** 308 redirects still wait. Cloud sync is still absent. Rank 9 stays locked until Level 13 ships.

### 2026-11-30 — Phase 13 advanced power

- **Shipped:** All 16 Level 12 lessons and lab `EL-LAB-FAULT`. A bolted fault of 1.0 pu on 0.2 pu is 5 pu, about 20.9 kA on a 100 MVA, 13.8 kV base. The infinite bus and the bolted fault are named assumptions. Overcurrent, differential, and distance compare different quantities. The capstone does not award Rank 9 by itself and is not a relay-technician credential. Coverage for Level 12, its six modules, 16 lessons, and the fault lab is `live`.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/56
- **Merge commit:** `320dd6d8d6fb3d5e7656a643fe7f176edfac1f95`
- **Production:** https://aplus-academy-gules.vercel.app on 2026-11-30, checked before the Level 13 deploy. `/electrical` names Level 12 and says the capstone is not a relay-technician credential. `/electrical/labs/fault` returns 200 and names 0.2 pu, 100 MVA, 13.8 kV, a bolted fault, an infinite bus, and says the lab does not apply a fault. `/electrical/lessons/bolted-three-phase-fault` returns 200. `/electrical/lessons/sampling-nyquist` returned 404 at that check. `/electrical/labs/ev` still returns 200. A+ lesson 1 returns 200. The old lesson URL returns 307. `POST /api/tts` with a JSON null body returns 400.
- **Next:** Phase 14, Level 13 and Rank 9, which is the following log entry.
- **Open issues:** 308 redirects still wait. Cloud sync is still absent. Rank 9 waits on the Level 13 capstone together with the earlier gates.

### 2026-11-30 — Phase 14 generalist breadth and Rank 9

- **Shipped:** All 23 Level 13 lessons. Sampling at 8000 Hz has a Nyquist frequency of 4000 Hz, and 5000 Hz aliases to 3000 Hz. The ideal inverting gain of 20 kΩ and 2 kΩ is −10. The low-pass magnitude at ω τ = 1 is 1/√2. Computer networks stay pointed at A+ Academy. Rank 9, Senior Engineering Knowledge, is recorded only when the Level 10, 11, 12, and 13 capstones are complete and the feeder, vehicle, and fault labs are solved. Prep does not gate it. Level 14 has no route. Coverage for Level 13, its nine modules, and 23 lessons is `live`.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/57
- **Merge commit:** `26a0c9b705bb7c61ae8c14f988626b4f2254ee6c`
- **Production:** https://aplus-academy-gules.vercel.app on 2026-11-30. `/electrical` names Level 13 and Senior Engineering Knowledge. `/electrical/lessons/sampling-nyquist` returns 200 and names 4000 Hz. `/electrical/lessons/generalist-capstone` returns 200. `/electrical/lessons/present-worth` returns 404. `/electrical/labs/fault` still returns 200. The formula page lists the Nyquist relation. A+ lesson 1, `/a-plus/practice`, and `/a-plus/exam` return 200. The old lesson URL returns 307. `POST /api/tts` with a JSON null body returns 400.
- **Next:** Phase 15, the city sandbox, Rank 10, flashcards, and the remaining certification-prep items.
- **Open issues:** 308 redirects still wait. Cloud sync is still absent. Rank 10 stays locked. The sandbox does not exist yet.

### 2026-11-30 — Phase 15 judgment, sandbox, and permanent redirects

- **Shipped:** All 10 Level 14 lessons, lab `EL-LAB-CITY`, flashcards over every published retrieval seed, and original CETa, FE, and PE prep items alongside the existing PVA and ESIP items. The default city of 200,000 people at 10 kWh per person per day and load factor 0.5 uses 2,000,000 kWh/day and peaks near 166,667 kW. The sandbox does not recommend a substation. Rank 10, Electrical Systems Mastery, requires the city-plan lesson, the written defense, and the city lab. The sandbox number alone does not award it, and prep does not gate it. The rank is not a PE and not a senior job title. Old A+ URLs redirect with HTTP 308. Every reserved coverage row is `live`.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/61
- **Merge commit:** `c20702ad1e30265daebe389414452f868b412502`
- **Production:** https://aplus-academy-gules.vercel.app on 2026-11-30. `/electrical` names Level 14 and Electrical Systems Mastery, and says the rank is not a PE. `/electrical/labs/city` returns 200, names 200,000 people and 10 kWh, and says the model does not recommend a substation. `/electrical/flashcards` returns 200 and offers "I recalled it". `/electrical/prep` returns 200 and says an item is not an NCEES question. `/electrical/lessons/present-worth` and `/electrical/lessons/city-defense` return 200. `/electrical/tree`, `/electrical/encyclopedia`, and `/electrical/formulas` return 200. The formula page lists `P = F / (1 + i)^n`. An unknown lesson slug returns 404. A+ lesson 1, `/a-plus/practice`, and `/a-plus/exam` return 200. The old lesson URL returns 308 to `/a-plus`. `POST /api/tts` with a JSON null body returns 400.
- **Next:** Study-surface fixes: notes, theme, review, and the competency exam. Cloud sync stays out of scope.
- **Open issues:** Cloud sync is still absent, by the decision not to add auth.

### 2026-11-30 — Electrical notes and bookmarks

- **Shipped:** Electrical lesson notes and bookmarks stamp `academyId: "electrical"`. A+ writers still stamp `a-plus`. An existing A+ note, including one with no academy field, is not rewritten when an electrical note is added. `/electrical/notes` lists only electrical rows. The A+ notes page lists only A+ rows.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/63
- **Merge commit:** `5116e2bc2bbd4a13280f87f5ac2b5105bbcefe1a`
- **Production:** https://aplus-academy-gules.vercel.app on 2026-11-30. `/electrical/notes` returns 200 and says notes are marked as Electrical. `/electrical/lessons/charge-and-the-coulomb` shows Bookmark and Save note. `/a-plus/notes` returns 200.
- **Next:** Light and dark controls on Electrical.

### 2026-11-30 — Electrical light and dark controls

- **Shipped:** The Electrical header can set light, dark, or system theme. The choice uses the same theme setting as A+ settings.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/64
- **Merge commit:** `2b4a860e11486fc23f0c78e24c515c52cd9e66f2`
- **Production:** https://aplus-academy-gules.vercel.app on 2026-11-30. `/electrical` shows Light, Dark, and System. Choosing Dark adds the `dark` class on `html`. Choosing Light removes it.
- **Next:** Electrical review queue and competency exam.

### 2026-11-30 — Electrical review queue and competency exam

- **Shipped:** `/electrical/review` lists Electrical concepts that are due. `/electrical/exam` scores the graded check of each level capstone. That sitting is assisted and does not record the internal rank. A+ due concepts stay on `/a-plus/review`.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/65
- **Merge commit:** `a171585afe7fc4b02d90e2003a1c63c96ada1feb`
- **Production:** https://aplus-academy-gules.vercel.app on 2026-11-30. `/electrical/review` and `/electrical/exam` return 200. The exam page shows Score this sitting, and scoring says the sitting does not record the rank.
- **Next:** The completion audit in `docs/academy/completion-audit.md`.

### 2026-11-30 — Completion audit

- **Shipped:** `docs/academy/completion-audit.md`. The reserved curriculum stays 332 of 332 `live`. No coverage row changed in this entry.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/66
- **Merge commit:** `46bc6d14ecf850eeddc1df1091f861ab0a33f2cc`
- **Open issues:** Cloud sync and auth stay unimplemented on purpose. Progress remains in IndexedDB on this origin. The completion audit marked assessment quality Met while every exam choice list still showed the stored key first.

### 2026-11-30 — Electrical choice display

- **Shipped:** Lesson checks, retrieval, the competency exam, and the prep list share `displayedChoices`. It shuffles with `saltFromId`, the same salt A+ practice and the mock exam use. Stored keys stay `a`. The key is strictly the longest choice on 870 of 2130 questions (40.8%), so no distractor text was lengthened.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/67
- **Merge commit:** `f65b6398bef76741461eaa775c8df493c51003c3`
- **Production:** the first production build of that commit was refused with "Deployment rate limited — retry in 24 hours." The shuffle reached production in the next accepted build, #68 below. On that build, Level 1 graded item Q001 shows `10 A.` first and the key `80/44 A.` later. The key is first on 1 of 8 items.

### 2026-11-30 — Capstone depth and the short-line magnitude

- **Shipped:** Each level capstone has a second worked example, one more conceptual question, and two more graded questions. Ohm, series-parallel, Thévenin, line, feeder, vehicle, fault, and city labs have a second case on the same functions. The short-line magnitude of 107 + j1 V is about 107.005 V. Coverage ids are unchanged: 332 of 332 remain `live`.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/68
- **Merge commit:** `8fbfd18c8acf12996edb257dc9d8f29831cba481`
- **Production:** https://aplus-academy-gules.vercel.app on 2026-11-30. `/electrical/exam` returns 200 and its Level 1 order matches `displayedChoices`, including Q007 and Q008. `/electrical/lessons/level-1-capstone` includes the second series pair. `/electrical/lessons/short-line-drop` includes 107.005 V and does not teach 106.96 V as the drop. `/electrical/labs/ohm` shows First case and Second case. A+ lesson 1 returns 200. The old lesson URL returns 308.
- **Next:** Cloud sync stays out of scope. Further depth should stay within two or three pull requests a day so the Hobby build limit can accept the production deploy.

### 2026-12-01 — Longest-choice bias

- **Shipped:** One distractor was lengthened on 477 items where the keyed text was the longest or tied for longest. Keyed strings were not edited. The share is 543/2172 (25.0%). The display shuffle is unchanged. Coverage ids are unchanged.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/70
- **Merge commit:** `117e4bf26cb1833cdeb6291943b969ac8024c552`
- **Production:** https://aplus-academy-gules.vercel.app on 2026-12-01. `/electrical/exam` returns 200. Level 1 Q001 still shows `10 A.` first, not the key `80/44 A.`, and a distractor reads "That is not the quantity this stem asks for." A+ lesson 1 returns 200. The old lesson URL returns 308.

### 2026-12-01 — Level 12 protection choices

- **Shipped:** The four protection lessons, including fuse, breaker, and recloser, no longer use filler choices such as "is the lab", "set Rank 9", or "is 10 Ω". The near-duplicate "not specified" stems now ask different questions. The fuse lesson's worked example walks a temporary fault without assigning a shot count. Keyed facts are unchanged. Coverage ids are unchanged.
- **Pull request:** https://github.com/Zaevian/aplus-academy/pull/71
- **Merge commit:** `8aefb396cfcff9466243dd85f5f609b7e0559f98`
- **Production:** https://aplus-academy-gules.vercel.app on 2026-12-01. `/electrical/lessons/fuse-breaker-recloser` returns 200 and the worked example begins "No shot count. On a temporary fault". `/electrical/exam` still shows `10 A.` first on Level 1 Q001. A+ lesson 1 returns 200. The old lesson URL returns 308.
- **Next:** Cloud sync stays out of scope. Stay within two or three pull requests a day.

## How to resume

1. Read the newest log entry.
2. Read the phase you are about to implement in `roadmap.md`.
3. Do not publish a lesson whose `coverage.json` status is `planned` by mounting an empty page. Author it, then set `authored`, then `reviewed`, then `live` after production verification.
4. Stop before merge if A+ progress could be lost, A+ behavior would regress, CI cannot be made green safely, or a new decision only Zae can make appears.
5. After each phase: pull request, green CI, squash-merge, production check, then append a log entry and update coverage in the same breath as the work. If production fails, revert and write that in the log.

### 2026-12-05 — Electrical filler choices and three thin lessons

- **Shipped:** Filler wrong choices are gone from the Electrical question banks: "is Rank 9.", "a license.", "earns a credential.", "is the lab.", "is the trip.", and the giveaway tail "That is not the quantity this stem asks for." Each became a near-miss (wrong unit, dropped square, swapped formula, off by a factor, or a plausible wrong claim). Keyed strings were not edited, so stored keys stay "a" and the display shuffle is unchanged. The key is the longest choice on 529/2172 items (24.4%). Three thin lessons were rewritten with worked examples and calculation sets: EL-L09-M03-L01 (half- and full-bridge on a 400 V link, 4/π square-wave fundamental), EL-L11-M03-L03 (240 V RMS → 216.1 V average → boost to 400 V at D ≈ 0.46, 30 A wall and 18 A pack at 7.2 kW), and EL-L13-M06-L01 (G/(1 + GH), error, desensitivity, H ≠ 1, disturbance). Each still has 20 parts. No new lab. A guard test, `filler.test.ts`, fails if the filler returns. Coverage ids are unchanged.
- **Next:** About 50 other Electrical lessons still have a bare "No lab." in the lab part, and many meta items ("is not authorized") still pair with weak siblings such as "is Rank 8." or "is the sandbox." A feedback or onboard-charger lab can be a follow-up.

### 2026-12-07 — Electrical Level 8–13 depth and negation keys

- **Shipped:** Five thin lessons were rewritten with full worked derivations and a second practice set. EL-L08-M03-L03 sizes two stated jobs by depth of discharge, specific energy, and cycle life (Job A: LFP, 5.56 kWh, 46 kg, one pack; Job B: NMC, about 2.8 kg). EL-L09-M05-L01 evaluates the single-diode set (Voc ≈ 0.636 V, best sample near 0.53 V and 0.394 W, fill factor ≈ 0.77). EL-L09-M06-L01 adds the buck ripple, boost input current, named I²R and diode losses from stated values, and a 48 V/208 V/400 V second set. EL-L10-M05-L03 computes ½CV² and ½LI² against a stated 0.25 mJ ignition energy and still classifies nothing. EL-L13-M01-L03 tabulates |H| and phase at 50, 100, 200, 377, and 1000 rad/s, converts the corner to 15.9 Hz, and contrasts an RLC resonance at about 3162 rad/s. The other Level 8–13 lessons whose worked example, derivation, calculation set, or lab part was one line now carry numeric examples, and every bare "No lab." in Levels 8–13 is now a pointer to an existing lab or a calculation close. All 277 graded items in Levels 8–13 keyed as a bare negation ("is not authorized", "is not done", and so on) became discrimination questions with near-miss distractors. Stored keys stay "a". The key is the longest choice on 577/2172 items (26.6%). Every lesson still has 20 parts. `filler.test.ts` now also guards the five rewritten lessons and fails on a bare-negation key in Levels 8–13. Coverage ids are unchanged.
- **Next:** 125 negation-keyed items remain in Levels 1–7 and 14. The generic retrieval distractors in `author.ts` are unchanged.
