# Completion audit

Checked on 2026-11-30 against production https://aplus-academy-gules.vercel.app and the unit suite on `a171585afe7fc4b02d90e2003a1c63c96ada1feb`. Coverage is unchanged from Phase 15: every reserved row is `live`.

## Coverage

| Slice | Live | Reserved | Percent |
| --- | --- | --- | --- |
| Levels | 14 | 14 | 100% |
| Modules | 83 | 83 | 100% |
| Lessons | 213 | 213 | 100% |
| Labs | 22 | 22 | 100% |
| All topics | 332 | 332 | 100% |

`pnpm test` on that commit: 250 tests, 54 files, all passed.

## Audit

| Requirement | Status | Evidence |
| --- | --- | --- |
| Every lesson uses the 20-part standard | Met | 213 published lessons. Each part list is 12 prose parts, a conceptual check, prose, a lab connection, prose, a graded check, two prose parts, and retrieval. A script over `ELECTRICAL_LESSONS` reported zero shape problems. |
| Every level is published | Met | 14 levels. Counts: L1 15, L2 19, L3 18, L4 11, L5 14, L6 15, L7 15, L8 15, L9 15, L10 16, L11 11, L12 16, L13 23, L14 10. |
| Question stems, keys, and choices | Met | 2130 electrical questions. Every stem trims to more than 8 characters. Every stored keyed choice id is `a`. No question repeats a choice text. Display order is the next row. |
| Answer position and length bias | Met | Stored order put the key first on 2130/2130 exam items (100% letter a). The lesson view used a separate XOR sort: a 521 (24.5%), b 547 (25.7%), c 541 (25.4%), d 521 (24.5%). Lesson checks, the retrieval block, the exam, and the prep list now call `displayedChoices`, which shuffles with `saltFromId`. Lesson and exam display: a 533/2130 (25.0%), b 526/2130 (24.7%), c 538/2130 (25.3%), d 533/2130 (25.0%). Each letter is between 20% and 30% in both views (`electrical-choice-display.test.ts`). The key is strictly the longest choice on 870/2130 items (40.8%). That is under 45%, so no distractor was lengthened and no correct-answer text changed. Flashcards and the review queue reveal the keyed sentence. They do not list options. |
| No placeholder lesson or question copy | Met | Lesson and question JSON do not contain `lorem ipsum`, `todo add`, `placeholder`, `tbd`, or `coming soon`. An unknown lesson slug returns 404. |
| 22 labs use tested math | Met | All 22 lab ids, including `EL-LAB-CITY`, appear in unit tests under `src/lib/electrical/__tests__/` and the content tests. |
| City sandbox math | Met | Defaults of 200,000 people, 10 kWh per person per day, and load factor 0.5 produce 2,000,000 kWh/day and a peak of 166,667 kW. The result fields are energy, average power, peak power, current, and loss. Production `/electrical/labs/city` returns 200 and says the model does not recommend a substation. |
| Competency assessment on every level | Met | The 14 capstone lessons each have a graded check with at least one question. `/electrical/exam` scores that check. The sitting is assisted and the page says it does not record the rank. A rank is still recorded only by a clean pass inside the lesson, plus the published labs where ranks 9 and 10 require them. |
| Certification prep does not gate ranks | Met | `level14.test.ts` expects `electricalSystemsMastery` to stay false when the only completed ids are prep item ids. |
| Flashcards and spaced review | Met | Production `/electrical/flashcards` returns 200 and renders 213 "I recalled it" buttons. Recall writes Electrical mastery. `/electrical/review` returns 200. `review-academy.test.ts` keeps an A+ due concept out of the Electrical queue and an Electrical due concept out of the A+ queue. |
| Certification center | Met | Production `/electrical/prep` returns 200 and includes the "not an NCEES" wording. Prep programs include PVA, ESIP, CETa, FE Electrical and Computer, and PE Power. |
| Knowledge tree and encyclopedia | Met | Production `/electrical/tree` returns 200 with heading "Knowledge tree". `/electrical/encyclopedia` returns 200. |
| Formula library | Met | Production `/electrical/formulas` returns 200 and shows `P = F / (1 + i)^n`. |
| Unit tools | Met | Production `/electrical/tools` returns 200. Convert reports "SI value of 2.2 k: 2200". |
| Bookmarks and notes stay in the right academy | Met | PR 63, merge `5116e2bc2bbd4a13280f87f5ac2b5105bbcefe1a`. `electrical-notes.test.ts` adds an Electrical note and bookmark and leaves an A+ note, a legacy note with no academy id, and an A+ bookmark unchanged. Production `/electrical/notes` returns 200 and says notes are marked as Electrical. The charge-and-coulomb lesson shows Bookmark and Save note. `/a-plus/notes` returns 200. |
| Light and dark mode | Met | PR 64, merge `2b4a860e11486fc23f0c78e24c515c52cd9e66f2`. Production `/electrical` shows Light, Dark, and System. Choosing Dark adds the `dark` class on `html`. Choosing Light removes it. |
| A+ has not regressed | Met | Production A+ lesson 1, `/a-plus/practice`, `/a-plus/exam`, and `/a-plus/notes` return 200. The old lesson URL returns 308 to `/a-plus`. `POST /api/tts` with a JSON null body returns 400. The unit suite, including the A+ migration test, passed. |
| Permanent redirects | Met | `next.config.ts` uses `permanent: true`. Production returns 308 for the old lesson 1 path. |

## Fixes in this audit

| Fix | Pull request | Merge |
| --- | --- | --- |
| Stamp Electrical notes and bookmarks `electrical`, and leave A+ rows unchanged | https://github.com/Zaevian/aplus-academy/pull/63 | `5116e2bc2bbd4a13280f87f5ac2b5105bbcefe1a` |
| Light, dark, and system controls on Electrical | https://github.com/Zaevian/aplus-academy/pull/64 | `2b4a860e11486fc23f0c78e24c515c52cd9e66f2` |
| Electrical review queue and per-level competency exam | https://github.com/Zaevian/aplus-academy/pull/65 | `a171585afe7fc4b02d90e2003a1c63c96ada1feb` |
| This audit | https://github.com/Zaevian/aplus-academy/pull/66 | docs only; coverage rows stay `live` |
| Shared `saltFromId` shuffle for Electrical lesson, exam, and prep | https://github.com/Zaevian/aplus-academy/pull/67 | display only; stored keys and correct text stay the same |

## Left unfinished on purpose

Cloud sync and sign-in stay out of scope. Decision 5 in the progress ledger says not to add auth. Learner progress, notes, bookmarks, and the review schedule remain in the `aplus-academy` IndexedDB database on this origin. A second device does not see them.
