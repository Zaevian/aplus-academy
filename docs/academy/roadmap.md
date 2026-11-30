# Development roadmap

Academy is one origin that holds several academies. A+ Academy keeps working. Electrical Academy grows only by publishing finished slices. This roadmap is the sequence. `progress-ledger.md` is the log of what actually shipped. `coverage.json` is the topic-by-topic status.

Each phase below has the same eight fields: objectives, required features, curriculum modules, implementation tasks, testing requirements, educational accuracy checks, acceptance criteria, and dependencies.

Sizes are scope, not a schedule. A+ content stays in `src/content/`. The registry points at it. Redirects in Phase 1 are HTTP 307. A later pull request switches them to 308 only after production has been verified. The product name on the landing page is Academy. The production origin stays https://aplus-academy-gules.vercel.app.

Resolved decisions, 2026-11-30:

1. Redirects start as 307. Permanent 308 is a later pull request, after production verification.
2. The Electrical card is visible and marked "In development" until Level 1 is real. Then it links through.
3. Internal achievement ranks use these names: 1 Electrical Novice, 2 Electrical Fundamentals Student, 3 Electronics Technician, 4 Electrical Systems Technician, 5 Power Systems Specialist, 6 Electrical Engineering Student, 7 Advanced Engineering Learner, 8 Power Systems Engineering Specialist, 9 Senior Engineering Knowledge, 10 Electrical Systems Mastery. The UI says they are internal achievement ranks, not titles or licenses.
4. Level 13 stays in the curriculum.
5. Phase 1 corrects the README cloud claim. Auth is not built.
6. A+ content files stay where they are.
7. Certification prep does not gate rank 10.
8. The production origin stays. Branding of the platform is Academy.

Do not declare the project complete until coverage, technical accuracy, interactive behavior, and assessment quality meet the acceptance criteria of every phase. The aim is a platform that can take a learner from no knowledge of electricity to advanced, multidisciplinary electrical engineering competence, with original material and tested mathematics.

## Phase 0. Audit and plan

### Objectives

Record the current A+ architecture, the multi-academy design, the Electrical curriculum, and this roadmap so later sessions can implement without rediscovering the codebase.

### Required features

Four planning documents, a coverage tracker, and a progress ledger. No application routes.

### Curriculum modules

None published. The Electrical map reserves 14 levels, 83 modules, 213 lessons, and 22 labs. Every topic starts as `planned` in `coverage.json`.

### Implementation tasks

Write `audit.md`, `architecture.md`, `electrical-curriculum-map.md`, and this file. Add `coverage.json` and `progress-ledger.md`. Record Zae's resolved decisions, including the rank names.

### Testing requirements

Run the existing Vitest suite on the audited commit and record the result in the ledger. No new runtime tests in this phase.

### Educational accuracy checks

Certification outlines are cited from the public PDFs and pages listed in the curriculum map, and each program is labeled certification prep, academic education, or licensure-exam prep. Rank names are the ones Zae set, with the internal-rank disclaimer.

### Acceptance criteria

The pull request contains only `docs/academy/`. A future session can see what shipped, the commit, and what is next by reading the ledger. Coverage lists every reserved lesson, module, level, and lab.

### Dependencies

The audited tree at `343a490` or later. No dependency on later phases.

## Phase 1. Platform restructure

### Objectives

Make `/` the Academy landing page, move A+ under `/a-plus` without changing its behavior, and establish the Electrical registry entry. Preserve every learner's IndexedDB progress.

### Required features

- Academy registry. A+ is available. Electrical is visible and marked "In development", with no link.
- Landing cards: description, difficulty range, published curriculum size, and this browser's progress.
- Full 307 redirect map from `architecture.md`, including deep links.
- Dexie version 2 on the existing database name `aplus-academy`: copy `local` to `a-plus`, rewrite stored hrefs, stamp `academyId`, leave content ids unchanged.
- Platform title Academy. A+ pages still identify CompTIA A+ V15.
- README no longer claims that sign-in merges progress.
- `/api/tts` stays unprefixed.

### Curriculum modules

No new curriculum. A+ Foundation, Core 1, and Core 2 stay as they are.

### Implementation tasks

- Add the registry and point it at the existing A+ content arrays.
- Move pages under `src/app/a-plus/`, leaving `src/app/api/tts` and a new `src/app/page.tsx`.
- Prefix navigation and path helpers.
- Add `migrateAplusHref` and the Dexie upgrade.
- Update unit tests and Playwright to the prefixed routes.
- Correct the README cloud paragraph and the Foundation lesson sentence that claims a merge, if that sentence is user-visible. The lesson is content; change only the false cloud sentence so learners are not told a backup exists.

### Testing requirements

- Existing Vitest suite, plus redirect-table tests, resume tests on migrated hrefs, and a version-1 progress fixture that becomes a version-2 `a-plus` row without duplicated completions.
- Second upgrade is a no-op.
- `restartCourse` clears A+ progress and keeps notes.
- `pnpm verify:content` passes.
- Playwright onboarding and opening-hero specs against `/a-plus`, including the old lesson 1 URL redirect.
- After merge: production checks that `/` is the landing page, an old deep link 307s to `/a-plus`, lesson 1, practice, and exam render there, and `POST /api/tts` with a null JSON body returns 400.

### Educational accuracy checks

A+ lesson text, questions, labs, and the internal-scoring disclaimer are unchanged apart from the false cloud-merge sentence. Electrical has no lesson URL. The landing card does not invent a published lesson count.

### Acceptance criteria

A learner with existing progress resumes the same lesson, with the same completions and the same due reviews. Core 2 domain 1 stays in the initial unlock set. Domain quizzes still require 100%. The Electrical card is visible, marked "In development", and is not a link. No `/electrical` route. If production fails these checks, revert.

### Dependencies

Phase 0. Production origin unchanged. No auth work.

## Phase 2. Electrical Level 1 and the first labs

### Objectives

Open Electrical Academy with a finished first level: from no prior study through Ohm's law, series-parallel circuits, a safety boundary, and a capstone. Publish the first three simulations.

### Required features

- `/electrical` home and lesson routes for the 15 Level 1 lessons only.
- 20-part progressive disclosure on every lesson.
- Labs `EL-LAB-OHM`, `EL-LAB-SERIES-PARALLEL`, and `EL-LAB-KCL`.
- Knowledge tree for Level 1 edges.
- Formula entries for the relations those lessons derive.
- Electrical accent tokens. Light and dark stay global.
- Rank 1, Electrical Novice, when `EL-L01-M05-L01` is passed unassisted.
- Landing card links to `/electrical` and counts 15 lessons and 3 labs.

### Curriculum modules

`EL-L01-M01` through `EL-L01-M05`.

### Implementation tasks

Author each lesson in full. Register the three lab engines in `LabHost`. Turn on Electrical verification for published ids. Set those coverage rows to `live` only after production verification. Mark them `authored` in the pull request and `reviewed` when the educational checks pass.

### Testing requirements

- Numeric vectors for each lab, including a wrong-answer case.
- Disclosure test: part 13 locks parts 14–16; an assisted part 17 does not complete the lesson.
- Prerequisite graph test for Level 1.
- A+ progress fixture still loads after an Electrical lesson is saved.
- `verify electrical` fails on a missing part, placeholder language, or a dangling prerequisite.

### Educational accuracy checks

Prose is original. Worked examples carry units. The safety module states what the course does not qualify the learner to do. Ohm's law and Kirchhoff examples match the lab functions. No "coming soon" page for Level 2.

### Acceptance criteria

A new visitor can finish Level 1, earn Electrical Novice, and see that label as an internal achievement rank. A+ behavior from Phase 1 still holds on production.

### Dependencies

Phase 1 merged and verified on production.

## Phase 3. DC circuits

### Objectives

Teach Kirchhoff's laws, equivalent circuits, and first-order transients as a finished slice. Do not pretend Level 2 is complete: AC modules wait on complex numbers.

### Required features

Lessons for `EL-L02-M01`, `EL-L02-M02`, and `EL-L02-M03`. Labs `EL-LAB-THEVENIN` and `EL-LAB-TRANSIENT`. A slice gate at the end of M03. No AC lesson URLs.

### Curriculum modules

`EL-L02-M01`, `EL-L02-M02`, `EL-L02-M03`.

### Implementation tasks

Author the 11 lessons to the 20-part standard. Implement the two engines. Extend the knowledge tree. Leave the Level 2 capstone unpublished.

### Testing requirements

Thévenin voltage and resistance match a hand-solved network. RC and RL curves match the closed form at several times. The slice gate stays shut until M01–M03 are complete. A+ and Level 1 progress tests still pass.

### Educational accuracy checks

Ideal-source limits are stated in the lesson, not only in the lab caption. Transient signs and time constants are checked against the formula in the lesson text.

### Acceptance criteria

The DC slice is finishable. Rank 2 is not awarded. Unpublished AC lessons have no routes.

### Dependencies

Phase 2. Level 1 capstone is the prerequisite of `EL-L02-M01-L01`.

## Phase 4. Math and physics

### Objectives

Give the formal mathematics the later levels use, including the algebra on-ramp that a Level 1 learner can open early.

### Required features

All 18 Level 3 lessons. `EL-LAB-COULOMB`. Formula library and unit tools limited to relations whose lessons are published. Rank 3, Electronics Technician, on the Level 3 capstone.

### Curriculum modules

`EL-L03-M01` through `EL-L03-M07`.

### Implementation tasks

Author the lessons. Implement Coulomb's law with a rejection of zero distance. Publish formula pages only for derived relations.

### Testing requirements

Coulomb vector for a known pair of charges. Algebra on-ramp is reachable from Level 1 without Level 2. Unit-tool results match the lab functions for the same inputs.

### Educational accuracy checks

Derivations keep units. The probability module does not claim a single failure follows a normal model. Calculus lessons re-derive the RC equation rather than quoting an unstated result.

### Acceptance criteria

Rank 3 is awarded only after `EL-L03-M07-L01`. The on-ramp edge matches the curriculum map.

### Dependencies

Phase 2 for the on-ramp's Level 1 prerequisite. Phase 3 for the calculus module's RC prerequisite (`EL-L02-M03-L02`).

## Phase 5. AC circuits

### Objectives

Finish Level 2: phasors, power, resonance, and the Level 2 capstone.

### Required features

`EL-L02-M04`, `EL-L02-M05`, `EL-L02-M06`. Labs `EL-LAB-PHASOR` and `EL-LAB-RLC`. Rank 2, Electrical Fundamentals Student.

### Curriculum modules

`EL-L02-M04` through `EL-L02-M06`.

### Implementation tasks

Author the 8 lessons. Gate `EL-L02-M04-L01` on `EL-L03-M03-L02`. Show that edge in the knowledge tree.

### Testing requirements

Phasor current magnitude and angle for one RLC set. Resonance at `ω0 = 1/sqrt(LC)` and one off-tune frequency. The AC module stays locked until complex numbers are complete.

### Educational accuracy checks

Real, reactive, and apparent power are distinguished. RMS is not described as peak. The resonance lesson names the model limit (ideal L and C).

### Acceptance criteria

Rank 2 appears only after the Level 2 capstone, not after Phase 3.

### Dependencies

Phases 3 and 4.

## Phase 6. Measurement

### Objectives

Teach how meters and oscilloscopes load and report a circuit, and award Rank 4 without waiting on transformers.

### Required features

`EL-L04-M01`, `EL-L04-M02`, `EL-L04-M03`, and `EL-L04-M05`. Labs `EL-LAB-METER` and `EL-LAB-SCOPE`. Rank 4, Electrical Systems Technician. `EL-L04-M04` stays unpublished.

### Curriculum modules

`EL-L04-M01`, `EL-L04-M02`, `EL-L04-M03`, `EL-L04-M05`.

### Implementation tasks

Author 9 lessons. Implement meter loading as a divider and RMS from samples against the closed form.

### Testing requirements

Meter reading matches source resistance in series with meter resistance. Sine and square-wave RMS match the closed forms. Rank 4 does not require Level 6.

### Educational accuracy checks

Accuracy, precision, and resolution are not used as synonyms. The lessons do not tell the learner to open live equipment.

### Acceptance criteria

The measurement capstone is reachable from Levels 2 and 3 only. Instrument transformers have no URL.

### Dependencies

Phase 5 for AC waveforms. Phase 4 for the probability prerequisite of the error module.

## Phase 7. Generation

### Objectives

Teach electromechanical generation, synchronous machines at this depth, and PV, wind, and water as sources.

### Required features

All 14 Level 5 lessons. `EL-LAB-GENERATOR`. Rank 5, Power Systems Specialist.

### Curriculum modules

`EL-L05-M01` through `EL-L05-M05`.

### Implementation tasks

Author the lessons. Implement `f = n·p/120` and `P = τ·ω`, plus a power-angle plot `P = Pmax·sin(δ)`.

### Testing requirements

Frequency-poles-speed and mechanical power vectors. The power-angle plot is not a transient stability simulator, and a test name says so.

### Educational accuracy checks

PV is a current source with a voltage limit, not a certification design. Droop is described as a sharing rule, not as an operator license. Product claims, if any manufacturer is named, are checked against that manufacturer's public specifications.

### Acceptance criteria

Rank 5 follows the Level 5 capstone. The lesson does not claim NABCEP PVA.

### Dependencies

Phase 5 (AC power) and Phase 4 (fields module).

## Phase 8. Machines

### Objectives

Teach transformers and rotating machines, and publish the delayed instrument-transformer module.

### Required features

All 15 Level 6 lessons, `EL-L04-M04`, `EL-LAB-TRANSFORMER`, `EL-LAB-MOTOR`. Rank 6, Electrical Engineering Student.

### Curriculum modules

`EL-L06-M01` through `EL-L06-M06`, plus `EL-L04-M04`.

### Implementation tasks

Author the lessons. Implement referred impedance and one induction-machine torque point. Teach the open-CT hazard as text.

### Testing requirements

`Z' = a^2 Z` and one slip-torque point. No lab control asks the learner to open a current-transformer secondary.

### Educational accuracy checks

Wye and delta are wiring lessons, not a protection credential. Starting-current collapse is quantitative in the model the lesson states.

### Acceptance criteria

Rank 6 requires the Level 6 capstone. `EL-L04-M04` is live and still not required for Rank 4.

### Dependencies

Phases 6 and 7.

## Phase 9. Transmission and distribution

### Objectives

Teach short-line models, per-unit, voltage drop, utility topology, and a first pass at power quality.

### Required features

All 16 Level 7 lessons. `EL-LAB-LINE`. Rank 7, Advanced Engineering Learner. Encyclopedia entries for concepts whose lessons are now published.

### Curriculum modules

`EL-L07-M01` through `EL-L07-M06`.

### Implementation tasks

Author the lessons. Implement short-line voltage drop for a series impedance and a lagging load. Backfill encyclopedia entries that were skipped.

### Testing requirements

Voltage-drop magnitude matches a worked example in the lesson. Rank 7 requires the Level 7 capstone.

### Educational accuracy checks

The NESC lesson states that the course is not a lineworker or operator qualification. The short-line lesson names when that model is the wrong model.

### Acceptance criteria

Per-unit and physical-unit answers for the same feeder agree inside the stated tolerance. Production still serves A+ under `/a-plus`.

### Dependencies

Phase 8 for transformers and referred impedance.

## Phase 10. Storage and power electronics

### Objectives

Teach cells, storage applications, and converters through PV electronics, then open the first certification-prep items that those lessons support.

### Required features

Levels 8 and 9 (30 lessons). Labs `EL-LAB-BATTERY`, `EL-LAB-BUCK`, `EL-LAB-INVERTER`, `EL-LAB-PV`. Rank 8, Power Systems Engineering Specialist, after both capstones. PVA and ESIP prep items only for objectives whose lessons exist. Prep does not gate the rank.

### Curriculum modules

`EL-L08-M01` through `EL-L08-M06` and `EL-L09-M01` through `EL-L09-M06`.

### Implementation tasks

Author both levels. Implement the four engines. Add original prep items tagged `prep-item` with a specification URL and a lesson id.

### Testing requirements

Buck conversion and ripple. A known single-diode parameter set. Battery state of charge clamps. Inverter fundamental versus modulation index matches the derived formula. A+ and earlier Electrical progress tests still pass.

### Educational accuracy checks

Prep copy says PVA and ESIP are voluntary certifications, not licenses to install. No item is written as a recollection of a live exam question. Thermal runaway is a mechanism, and the lab does not open a pack. Manufacturer claims about cells or inverters are checked against public datasheets before they appear.

### Acceptance criteria

Rank 8 requires both capstones. A learner can earn it without opening the prep center. Levels 10 and later have no routes.

### Dependencies

Phases 7, 8, and 5 (AC, machines, generation).

## Phase 11. Building electrical

### Objectives

Teach service equipment, grounding and bonding, overcurrent, lighting quantities, and how to use a code book without claiming a license.

### Required features

All 16 Level 10 lessons. `EL-LAB-FEEDER`.

### Curriculum modules

`EL-L10-M01` through `EL-L10-M06`.

### Implementation tasks

Author the lessons. Implement branch-circuit current and resistive voltage drop.

### Testing requirements

Feeder current and voltage drop match the lesson's worked example.

### Educational accuracy checks

Lessons name NFPA 70, 70E, 497, and 499 as documents to open. They say an adopted edition can differ from the edition named on the PE specification. The capstone does not mark the learner qualified to install or to classify a hazardous location.

### Acceptance criteria

The building capstone is live. It does not award Rank 9.

### Dependencies

Phases 9 and 6 (utility topology, meters, safety floor).

## Phase 12. Electric vehicles

### Objectives

Teach vehicle power flow, the traction drive, charging, and the effect on a feeder.

### Required features

All 11 Level 11 lessons. `EL-LAB-EV`.

### Curriculum modules

`EL-L11-M01` through `EL-L11-M05`.

### Implementation tasks

Author the lessons. Implement trip energy, charge time, and feeder current `I = P / (V · pf)`.

### Testing requirements

Those three outputs match a fixed input set. Vehicle-to-grid reuses the inverter model from Phase 10 rather than a second formula.

### Educational accuracy checks

Charging "levels" are stated as power and current, not as a brand's marketing names, unless a named connector is checked against the maker's public specification. The course does not claim an automotive or installer credential.

### Acceptance criteria

The Level 11 capstone is live. Rank 9 stays locked.

### Dependencies

Phases 8, 10, and 9.

## Phase 13. Advanced power systems

### Objectives

Teach symmetrical components, faults, power flow, stability pictures, protection, and a second pass at power quality.

### Required features

All 16 Level 12 lessons. `EL-LAB-FAULT`. Rank 9 stays locked.

### Curriculum modules

`EL-L12-M01` through `EL-L12-M06`.

### Implementation tasks

Author the lessons. Implement a bolted three-phase fault in per-unit and the conversion back to amperes.

### Testing requirements

Fault current matches a worked per-unit example. The capstone check stores the assumption the learner names.

### Educational accuracy checks

The infinite bus and the bolted fault are named as assumptions. Protection lessons distinguish overcurrent, differential, and distance by what they compare. They do not certify the learner as a relay technician.

### Acceptance criteria

The Level 12 capstone is live. Rank 9 is still withheld because Levels 10, 11, and 13 are the rest of its gate, and Level 13 is not published yet. After Phase 14 the same capstone plus Level 13 completion awards the rank.

### Dependencies

Phases 9, 11, and 8.

## Phase 14. Advanced electrical engineering

### Objectives

Teach the generalist breadth Level 13 reserves: signals, processing, fields, analog and digital electronics, control, communications, materials, and a short look at algorithms. Then award Rank 9.

### Required features

All 23 Level 13 lessons. Rank 9, Senior Engineering Knowledge, once Levels 10 through 13 are complete. A pointer to A+ Academy for computer networks, not a cloned networking course.

### Curriculum modules

`EL-L13-M01` through `EL-L13-M09`.

### Implementation tasks

Author the lessons. Add numeric or exact checks for sampling and alias, one op-amp gain, and one transfer function. Award Rank 9 only when the Level 12, 10, 11, and 13 gates are all complete.

### Testing requirements

Those three checks. A test that Rank 9 stays locked if Level 13 is incomplete. Prerequisite edges from Level 3 and Level 2.

### Educational accuracy checks

CETa soldering, cabling, audio and video, deep RF plant, telecommunications plant, and shop procedures are not given placeholder modules. Communications lessons do not imply a radio license. Software-engineering content stops at reading a complexity claim.

### Acceptance criteria

Rank 9 is live for a learner who has finished Levels 10–13. Level 14 has no route yet.

### Dependencies

Phases 4, 5, 11, 12, and 13. Level 13 stays in scope by Zae's decision.

## Phase 15. Judgment, sandbox, and prep centers

### Objectives

Finish the path from zero to advanced multidisciplinary competence: engineering judgment, the city sandbox, Rank 10, and the optional certification and licensure-exam centers.

### Required features

All 10 Level 14 lessons. `EL-LAB-CITY`. Rank 10, Electrical Systems Mastery. FE, PE Power, and the remaining CETa prep topics. Flashcards as a view over retrieval seeds. Prep remains optional.

### Curriculum modules

`EL-L14-M01` through `EL-L14-M05`, plus the prep-center sections listed in the curriculum map.

### Implementation tasks

Author the lessons. Implement the sandbox equations. Require the written defense in `EL-L14-M05-L02` in addition to the numeric sandbox. Write original prep items by public objective. Update coverage to `live` only for topics verified on production.

### Testing requirements

Sandbox locks daily energy, average power, peak from load factor, current, and `I^2 R` for the default population of 200,000 and for a second input set. Rank 10 is not awarded from the sandbox number alone. A test shows a learner can reach Rank 10 with the prep center untouched. Full A+ regression and Electrical progress migration tests still pass.

### Educational accuracy checks

The sandbox does not output a recommended substation. Rank 10's label says it is an internal achievement rank, not a PE and not a senior job title. FE and PE items are original and cite the public specifications. They do not reproduce NCEES items. Standards are named, not copied. Every product claim is checked against a primary source. Coverage has no `planned` row that the UI exposes as a lesson.

### Acceptance criteria

The project can be called complete only when every acceptance criterion in Phases 1–15 holds on production, coverage rows for published topics are `live`, unpublished rows are absent from the UI, and the ledger says so. Rank 10 does not depend on CETa, PVA, ESIP, FE, or PE.

### Dependencies

Phases 1 through 14.

## Cross-phase rules

- A phase that is not ready does not publish the next phase's routes.
- `verify` for A+ and for published Electrical ids both run. One academy's failure is not waived to ship the other.
- New labs register in `LabHost`. `InteractiveSimLab` stays forbidden.
- Published ids are never renumbered.
- Internal scores stay internal. CompTIA language stays on A+ pages.
- Each phase updates `progress-ledger.md` and `coverage.json` in the same pull request as the work.
- If a change would drop A+ progress or regress A+, stop before merge.
