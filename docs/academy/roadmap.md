# Roadmap

Phase 0 is this pull request: the audit, the architecture, the curriculum map, and this plan. It publishes no routes and no lessons.

Each later phase ships a slice a learner can finish. A slice has real lessons, real checks, and the labs that belong to those lessons. It does not add a nav item that opens an empty page. Unpublished levels stay in the registry as unavailable. They do not have URLs.

Baseline before any of this work: at commit `343a490`, `pnpm test` passed 161 tests in 23 files. That suite is the A+ regression floor. Phase 1 is not done if that floor drops.

Sizes are scope, not a schedule. "Small" means a migration and a route move with no new curriculum. "One A+ domain" means on the order of the larger existing domain files (about 14–23 lessons and their question banks). Electrical lessons are heavier than A+ lessons because each one has 20 parts.

## Phase 1. Platform, landing page, A+ unchanged

**Ship**

- Academy registry with `a-plus` (`available: true`) and `electrical` (`available: false`).
- `/` is the landing page: one card per registry entry, with description, difficulty, published curriculum size, and this browser's progress. The Electrical card has no link.
- Every current A+ page lives under `/a-plus` and still performs the same function. The redirect map in `architecture.md` covers the old URLs, including deep links and the retired overview lesson.
- `/api/tts` stays put.
- Dexie stays named `aplus-academy`, bumps to version 2, copies the `local` progress row to `a-plus`, rewrites stored hrefs, and stamps `academyId` without changing content ids.
- A+ successor rules, the 100% domain gate, the initial unlocks (`FND-D0`, `C1-D1`, `C2-D1`), and the internal-scoring disclaimer stay.

**Do not ship**

- Any `/electrical` route.
- A rewrite of A+ lesson files or question ids.
- Cloud sign-in. The README's merge claim should be corrected in this phase so it matches the settings page, because a learner about to be migrated should not be told a server copy exists.
- A permanent redirect, unless Zae chooses otherwise (decision 1).

**Acceptance**

- Landing renders at `/` and does not redirect to A+.
- Old lesson 1 URL redirects to `/a-plus/course/core-1/domain-1/1-1-laptop-hardware/laptop-battery-keyboard`, and that page shows the heading "Laptop serviceability, batteries, and keyboards".
- `/course/foundation/how-the-academy-works` still reaches that Foundation lesson via the prefix.
- Both the old and the new retired-overview URLs end at lesson 1.
- A version-1 IndexedDB fixture (completed lesson, block, lab, mastery row, note, bookmark, old `lastContentHref`) opens as version 2 with the same ids and a prefixed resume URL. Running the upgrade twice does not duplicate the snapshot.
- `restartCourse` clears A+ progress and keeps the note.
- Existing Vitest suite passes, plus the new navigation and migration tests in `architecture.md`.
- `pnpm verify:content` passes. Placeholder language still fails it.
- Playwright onboarding and opening-hero specs pass against the prefixed routes.
- Electrical is not a crawlable empty course. No index of unpublished levels.

**Size.** No new lessons. The change touches the app-router tree (32 pages), navigation, path helpers, one Dexie upgrade, the landing page, and tests. It is wide and behavior-preserving. Content files stay where they are.

## Phase 2. Electrical opens with Level 1 and three labs

**Ship**

- `electrical.available` becomes true.
- The 15 Level 1 lessons, each with all 20 parts, original prose, and a graded check. Ids are the ones in the curriculum map, starting at `EL-L01-M01-L01`.
- Labs `EL-LAB-OHM`, `EL-LAB-SERIES-PARALLEL`, and `EL-LAB-KCL`, each a tested function plus a view.
- Routes only for those lessons, their checks, and those labs. No Level 2 URL.
- Knowledge tree of the Level 1 edges.
- Formula entries for Ohm's law, series-parallel reduction, and power.
- Electrical accent tokens. Light and dark stay the platform theme.
- Mastery rows with `academyId: "electrical"`. Rank 1 (Charge) when the Level 1 capstone is passed. The rank label includes the sentence that it is not a job title, license, or certification.

**Acceptance**

- A new visitor can open `/electrical`, finish lesson 1's conceptual check, and see the later parts unlock. Failing the check keeps them closed.
- The capstone `EL-L01-M05-L01` cannot be marked complete with an assisted attempt.
- Each lab test asserts a known numeric vector, including units and a wrong-answer case.
- `verify electrical` rejects a missing part, a placeholder phrase, a dangling prerequisite, and a lab that is not in the LabHost map.
- A+ progress from Phase 1 is still intact after studying a Level 1 lesson.
- The landing card shows 15 lessons and 3 labs, and the learner's Electrical progress moves independently of A+.
- No page in the Electrical tree is a "coming soon" shell.

**Size.** 15 full lessons and 3 simulations. Comparable to one large A+ domain, with more structure per lesson. Question writing is part of the lesson, not a follow-up: each graded check has at least six original items, and the conceptual check has at least three.

## Phase 3. DC circuits

**Ship.** Level 2 modules M01–M03 (KCL/KVL, equivalents, RC/RL), 11 lessons, labs `EL-LAB-THEVENIN` and `EL-LAB-TRANSIENT`. A slice gate at the end of M03. Not the Level 2 capstone: modules M04 and M05 need complex numbers from Level 3, and the capstone needs those modules.

**Acceptance.** The slice gate refuses to open until M01–M03 are complete. AC lessons are absent, not listed as locked empty rows. Thévenin and transient tests match closed-form values. A+ and Level 1 progress remain.

**Size.** 11 lessons, 2 labs.

## Phase 4. Math and physics, then the tools those lessons justify

**Ship.** All 18 Level 3 lessons, `EL-LAB-COULOMB`, the formula library and unit tools for every relation published so far, and the probability module's use inside the measurement error lessons that do not exist yet is *not* faked — the tools stop at published formulas.

**Acceptance.** Level 3 capstone awards Rank 3. The algebra on-ramp is reachable from Level 1 without finishing Level 2, matching the prerequisite edge. Coulomb's law test covers a known pair of charges and a zero-distance rejection. Formula pages exist only for relations whose lesson is published.

**Size.** 18 lessons, 1 lab, plus the library and unit tools over the published set.

## Phase 5. AC circuits, and Level 2 is actually complete

**Ship.** Level 2 modules M04–M06, labs `EL-LAB-PHASOR` and `EL-LAB-RLC`. Rank 2.

**Acceptance.** `EL-L02-M04-L01` is unreachable until `EL-L03-M03-L02` is complete, and the UI shows that edge. Resonance test checks ω0 = 1/sqrt(LC) and one off-tune point. Rank 2 does not appear at the end of Phase 3.

**Size.** 8 lessons, 2 labs.

## Phase 6. Measurement

**Ship.** Level 4 modules M01–M03 and the capstone, labs `EL-LAB-METER` and `EL-LAB-SCOPE`. Rank 4. Module M04 (instrument transformers) stays unpublished until Phase 8.

**Acceptance.** Rank 4 is available without Level 6. Meter-loading test matches the divider formula. Scope RMS test matches the closed form for a sine and a square wave.

**Size.** 9 lessons, 2 labs.

## Phase 7. Generation

**Ship.** All 14 Level 5 lessons and `EL-LAB-GENERATOR`. Rank 5.

**Acceptance.** Frequency-poles-speed and P = τω tests pass. The photovoltaic lesson computes a simple source model and does not pretend to be the PV Associate exam.

**Size.** 14 lessons, 1 lab.

## Phase 8. Machines, and the delayed measurement module

**Ship.** All 15 Level 6 lessons, `EL-LAB-TRANSFORMER`, `EL-LAB-MOTOR`, and Level 4 module M04. Rank 6.

**Acceptance.** Referred-impedance test and one induction-machine torque point pass. The open-CT hazard is taught as text, and there is no lab that asks the learner to open a current-transformer secondary. Rank 6 requires the Level 6 capstone.

**Size.** 15 Level 6 lessons plus 2 Level 4 lessons, 2 labs.

## Phase 9. Transmission and distribution

**Ship.** All 16 Level 7 lessons and `EL-LAB-LINE`. Rank 7. Encyclopedia entries for published concepts through this phase, if not already added with each lesson. Adding them with the lesson is the requirement; this phase only backfills any gap.

**Acceptance.** Short-line voltage-drop test passes. The NESC lesson says the course is not a lineworker or operator qualification. Rank 7 requires the Level 7 capstone.

**Size.** 16 lessons, 1 lab.

## Phase 10. Storage and power electronics

**Ship.** Level 8 (15 lessons) and Level 9 (15 lessons). Labs `EL-LAB-BATTERY`, `EL-LAB-BUCK`, `EL-LAB-INVERTER`, `EL-LAB-PV`. Rank 8 after both capstones. Prep-center sections for PVA and ESIP open only for objectives whose academic lesson exists. Items are original and tagged `prep-item`. They are not required for Rank 8.

**Acceptance.** Buck ripple and a known single-diode PV parameter set match the tests. Battery state of charge clamps at the model's limits. Prep items cite the JTA URL and a lesson id. No item is described as a leaked exam question. Copy on the center says PVA and ESIP are voluntary certifications, not licenses.

**Size.** 30 lessons, 4 labs, and the first prep-center bank. This is the largest content phase.

## Phase 11. Buildings

**Ship.** All 16 Level 10 lessons and `EL-LAB-FEEDER`.

**Acceptance.** Feeder voltage-drop test passes. Lessons name NFPA 70, 70E, 497, and 499 as documents to open, and they say an adopted edition may differ from the edition on the PE specification. The capstone does not mark the learner qualified to install.

**Size.** 16 lessons, 1 lab.

## Phase 12. Vehicles

**Ship.** All 11 Level 11 lessons and `EL-LAB-EV`.

**Acceptance.** Trip energy, charge time, and feeder current match the stated formulas. Vehicle-to-grid is taught as the inverter from Level 9 plus a reason a utility might refuse it.

**Size.** 11 lessons, 1 lab.

## Phase 13. Advanced power systems

**Ship.** All 16 Level 12 lessons and `EL-LAB-FAULT`.

**Acceptance.** Bolted-fault per-unit test converts back to amperes. The capstone requires the learner to name the assumption that would change the answer. Rank 9 stays locked: it also requires Levels 10, 11, and 13.

**Size.** 16 lessons, 1 lab.

## Phase 14. Advanced EE, then Rank 9

**Ship.** All 20 Level 13 lessons. Rank 9 once Levels 10–13 are complete.

**Acceptance.** Sampling and alias, one op-amp gain, and one transfer-function item have numeric or exact-symbolic checks. CETa soldering, cabling, audio, deep RF, telecom plant, and shop procedures are still not fake lessons. Computer networks point at A+ Academy instead of a cloned course. Rank 9 is withheld if Level 13 is incomplete, even if Level 12 is done.

**Size.** 20 lessons. No new lab is required; existing labs remain the calculation engines.

## Phase 15. Judgment, the city, and the rest of the centers

**Ship.** All 10 Level 14 lessons, `EL-LAB-CITY`, Rank 10, the FE and PE prep centers, and the CETa prep topics that the spine does not cover. Flashcards are the retrieval seeds already scheduled, surfaced as a review view rather than a new store.

**Acceptance.** The sandbox test locks daily energy, average power, peak from load factor, current, and I^2 R for a fixed input set, including the default population of 200,000. The capstone cannot be completed by the sandbox alone: lesson `EL-L14-M05-L02` has to record a written defense. Rank 10's label still says it is not a PE and not a senior job title. Prep centers for FE and PE describe the public specification and do not include NCEES items. A learner can reach Rank 10 without opening a prep center.

**Size.** 10 lessons, 1 sandbox, three prep banks (CETa extras, FE, PE). PE and FE banks are large relative to a single level because the specifications are broad; they grow by topic area and do not ship as an empty "exam simulator" shell.

## Cross-phase rules

- A phase that slips does not publish the next phase's routes to show momentum.
- `verify all` runs in CI beside the A+ verifier. An Electrical failure does not weaken an A+ check, and an A+ failure does not get an Electrical exception.
- New labs register in `LabHost`. `InteractiveSimLab` stays forbidden.
- Content ids are never renumbered after the phase that published them.
- Internal scores stay internal. CompTIA language stays on A+ pages. Electrical pages do not borrow it.

## Decisions Zae needs to make

These do not block Phase 0. Phase 1 should not guess the ones marked as blocking.

1. **Redirect lifetime.** The plan uses temporary (307) redirects for the first production release, then permanent. Blocking for Phase 1 only if you want permanent immediately. Default in the plan: temporary first.
2. **Electrical card on day one of Phase 1.** The plan shows a card with a description and no link until Level 1 exists. Say if the card should stay hidden until Phase 2 instead.
3. **Rank names.** Charge, Circuit, Quantity, Instrument, Source, Machine, Network, Storage, System, Judgment. The evidence gates matter more than the words. Rename freely; do not use job titles or license names.
4. **Level 13 in scope.** The FE Electrical and Computer exam and the phrase "theoretical breadth of a senior electrical engineer" both include signals, fields, electronics, digital systems, control, and communications. The map puts them in Level 13. If Electrical Academy is meant to be a power academy only, Level 13 and the FE center shrink, and the landing copy has to stop saying senior-level breadth. That choice changes Phase 14, not Phase 1.
5. **Cloud sync.** Documented in the README, absent in the app. Phase 1 should correct the README. Building real sync is a separate project: it is the first time progress would leave the device, and the migration above does not need it. Confirm that Phase 1 does not start auth.
6. **A+ file move.** The plan leaves lessons in `src/content/` and points the registry at them. A later move to `src/content/academies/a-plus/` is optional cleanup. Confirm that Phase 1 should not churn those files.
7. **Prep-center relationship to ranks.** The plan keeps CETa, PVA, ESIP, FE, and PE optional. Confirm that none of them gate Rank 10.
8. **Production origin.** Progress exists only in IndexedDB on https://aplus-academy-gules.vercel.app. The migration assumes that origin stays. A new domain loses every guest record. Confirm the domain is stable through Phase 1.
