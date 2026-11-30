# Progress ledger

This is the handoff log for later coding sessions. Read it before changing routes, progress storage, or Electrical content. The curriculum map is the reserved outline. `coverage.json` is the status of each reserved topic. The roadmap is the phase contract.

Statuses in `coverage.json`: `planned`, `authored`, `reviewed`, `live`. A topic is `live` only after the phase that publishes it has been verified on production.

## Decisions already made

Recorded 2026-11-30 from Zae:

1. Redirects start as 307. Switch to 308 in a later pull request, after production has been verified.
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

### 2026-11-30 — Phase 1 platform restructure (this branch)

- **Shipped in code, not yet merged:** `/` is the Academy landing page. A+ routes live under `/a-plus`. Old A+ URLs 307 to the new paths. Dexie stays named `aplus-academy` and bumps to version 2, copying the `local` progress row to `a-plus` without changing content ids. The Electrical card is visible and marked "In development", with no link. The README and the Foundation lesson no longer claim that sign-in merges progress. No auth was added. A+ content files stayed in `src/content/`.
- **Branch:** `cursor/academy-platform-phase-1-2d68`.
- **Checks before the pull request:** `pnpm test` (171 tests), `pnpm typecheck`, `pnpm verify:content`, and `pnpm test:e2e` (Playwright, including the landing page, a 307 deep link, and `POST /api/tts` with a null body).
- **Next:** merge on green CI, then verify production at https://aplus-academy-gules.vercel.app. If production fails, revert. Do not start Level 1 until that check passes. Coverage rows stay `planned`.
- **Open issues:** 308 redirects are intentionally not in this phase. Rank names are documented and not shown in the UI until Electrical mastery ships. Cloud sync is still absent on purpose.

## How to resume

1. Read the newest log entry.
2. Read the phase you are about to implement in `roadmap.md`.
3. Do not publish a lesson whose `coverage.json` status is `planned` by mounting an empty page. Author it, then set `authored`, then `reviewed`, then `live` after production verification.
4. Stop before merge if A+ progress could be lost, A+ behavior would regress, CI cannot be made green safely, or a new decision only Zae can make appears.
5. After each phase: pull request, green CI, squash-merge, production check, then append a log entry and update coverage in the same breath as the work. If production fails, revert and write that in the log.
