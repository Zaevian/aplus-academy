# Multi-academy architecture

Phase 0 proposal. No application code changes in this pull request.

The product becomes **Academy**: one origin, several academies. A+ Academy moves under `/a-plus` and keeps its lessons, questions, labs, gates, and scoring. Electrical Academy will live under `/electrical`. A later academy is a registry entry, a content tree, a theme token set, and routes generated from that entry. It is not a copy of the A+ app.

This document is the contract for Phase 1. The Electrical curriculum itself is in `electrical-curriculum-map.md`. Delivery order is in `roadmap.md`.

## 1. Academy registry

Add a typed registry, suggested path `src/academies/registry.ts`. It is data, not a page.

```ts
type AcademyDefinition = {
  id: "a-plus" | "electrical"; // union grows when an academy is added
  slug: "a-plus" | "electrical";
  name: string;
  description: string;          // original prose for the landing card
  difficultyRange: string;      // for example "Core 1 and Core 2" or "No prior study through senior-level theory"
  href: string;                 // "/a-plus" or "/electrical"
  available: boolean;           // false until a real first lesson is published
  theme: { accent: string };    // CSS variable overrides, not a second light/dark
  content: AcademyContent;      // see below
};
```

Phase 1 registers both academies. `available` is true only for `a-plus`. The Electrical card is visible on the landing page and marked "In development" until Level 1 is published. It has no link while that status holds. When Level 1 is real, the card links to `/electrical`. The card is a registry fact, not a placeholder lesson page.

`AcademyContent` is the seam:

```ts
type AcademyContent = {
  lessons: Lesson[];
  questions: Question[];
  labs: Lab[];
  nodes: CurriculumNode[];      // domains for A+, levels and modules for Electrical
  objectives: Objective[];
  firstLessonHref: string;
  initialUnlockIds: string[];
  successor: (nodeId: string) => string | null;
};
```

A+ keeps its current arrays. The registry points at them. Phase 1 does not move `src/content/lessons/c1/**` or rewrite 2,056 question ids. A physical move to `src/content/academies/a-plus/` can wait until a later cleanup; the registry is what new code imports.

Rules:

- Pages and components take an `AcademyDefinition` (or its `id`) as an argument. They do not import `ALL_OBJECTIVES` or `getLessons()` from the A+ barrel unless they are inside the A+ adapter.
- `getLesson(academyId, id)` searches that academy only.
- Slug lookup is `(academyId, slug)`, never a global `find` on a merged array.
- One successor function per academy. Delete the split between `nextDomainId` and `nextDomainInCore` by making A+'s successor the function the unlock code uses today (`nextDomainInCore`): Core 1 and Core 2 do not chain, and `C2-D1` stays in the initial unlock set. Preserving that behavior is an acceptance test, not an accident to "fix" in the move.

## 2. Shared content schema

Keep the current Zod objects as the A+ profile. Add a thinner shared schema that both profiles satisfy. Do not force Electrical lessons through `CoreIdSchema` or `domain: 0..5`.

Shared fields, required on every published lesson, question, and lab:

| Field | Rule |
|---|---|
| `id` | Stable. Pattern `{academyToken}-...`. A+ tokens already in the wild are `FND`, `C1`, and `C2`. Electrical uses `EL`. Never renumber a published id. |
| `academyId` | `a-plus` or `electrical`. Redundant with the token on purpose, so a check can catch a lesson filed under the wrong registry entry. |
| `slug` | Unique inside the academy. Not unique globally. |
| `prerequisites` | Array of lesson ids in the same academy. The verifier checks that every id exists and that the graph has no cycle. |
| `objectiveIds` | At least one learning-objective id. A+ already has a single `objectiveId`; the adapter exposes it as a one-element list. |
| `conceptIds` | At least one. Mastery rows continue to use the concept id as their primary key. |

Id helpers grow a sibling of `src/content/ids.ts` rather than a breaking change to the A+ helpers:

| Entity | Electrical pattern | A+ pattern, unchanged |
|---|---|---|
| Level or domain | `EL-L01` | `C1-D1`, `FND-D0` |
| Module | `EL-L01-M01` | none today; do not invent them for A+ |
| Objective | `EL-L01-M01-O01` | `C1-D1-O1` |
| Concept | `EL-L01-M01-O01-OHM` | `C1-D1-O1-SODIMM` |
| Lesson | `EL-L01-M01-L01` | `C1-D1-O1-L1` |
| Block | `EL-L01-M01-L01-p13` | `C1-D1-O1-L1-kc1` |
| Question | `EL-L01-M01-O01-OHM-Q001` | `C1-D3-O4-RAID1-Q003` |
| Lab | `EL-LAB-OHM` | existing lab ids |

Objective alignment is a separate table, not a field stuffed into prose:

```ts
type ObjectiveAlignment = {
  academyId: "electrical";
  objectiveId: string;          // EL-...
  program:
    | "ceta"
    | "nabcep-pva"
    | "nabcep-esip"
    | "ncees-fe-electrical-computer"
    | "ncees-pe-power";
  programObjective: string;     // their numbering, for example "CETa 2.13" or "PE Power 4.C"
  relationship: "supports" | "prep-item";
};
```

`supports` means the academic lesson teaches the underlying idea. `prep-item` means a question in the certification-prep center is written against that public objective. Prep items live in the prep center, not in the level's mastery gate, so a learner can finish the academic level without sitting a licensure-style exam. The center never says the learner has earned CETa, PVA, ESIP, an EIT, or a PE.

`verify:content` becomes `verify academy <id>` plus `verify all`. Shared checks: schema, unique ids across every academy, prerequisite graph, no placeholder language (`lorem ipsum`, `todo add`, `placeholder lesson`, and an empty block). A+ keeps its extra checks (port list, objective 4.10, non-Foundation depth, LabHost map). Electrical's extra checks turn on only for levels whose `available` flag is true, so an unpublished level is not an empty page and is not a failing build.

### 2.1 Lesson body

A+ lessons keep today's block union. Electrical lessons use a 20-part body (below) rendered by the shared lesson component through a block adapter. The adapter maps Electrical parts onto the existing block types where they match (`reading`, `callout`, `diagram`, `lab`, `knowledge-check`, `summary`) and adds two block types when the current union cannot say it: `worked-example` and `retrieval-seed`. Those two types are ignored by the A+ renderer because A+ lessons do not emit them.

Progressive disclosure for an Electrical lesson:

- Parts 1–12 are readable in order.
- Part 13 is a conceptual check. Until that block id is in `completedBlocks`, parts 14–16 stay closed. This is the same lock as `lockAtIndex`, extended to the new check types.
- Part 17 is the graded check. The lesson id is added to `completedLessons` only after it is passed unassisted.
- Parts 18–20 open with part 17.

A part that "does not apply" is still written. The safety part of a pure math lesson says, in real sentences, that this lesson adds no hazard beyond the level's safety lesson, and it links that lesson. It does not say "TBD" or "N/A".

The 20 parts, in order:

| # | Part id suffix | What the learner gets |
|---|---|---|
| 1 | `p01` | Why this exists, as a concrete situation. |
| 2 | `p02` | The prerequisite ideas, linked, not re-taught. |
| 3 | `p03` | What mastery looks like on the graded check. |
| 4 | `p04` | A plain-language model. |
| 5 | `p05` | Definitions, each used later in the lesson. |
| 6 | `p06` | The core development. |
| 7 | `p07` | One diagram or governing picture. |
| 8 | `p08` | A worked example with units on every number. |
| 9 | `p09` | Where the relation comes from: a derivation or a physical argument. |
| 10 | `p10` | Where the model stops being true. |
| 11 | `p11` | Safety or equipment boundary. |
| 12 | `p12` | Named mistakes, not a generic "be careful". |
| 13 | `p13` | Conceptual check. Locks 14–16. |
| 14 | `p14` | Calculation set. |
| 15 | `p15` | The lab, or a stated reason this lesson has no lab and which lab uses the idea. |
| 16 | `p16` | A real system in which the idea shows up. |
| 17 | `p17` | Graded check. Mastery evidence. |
| 18 | `p18` | Summary in the learner's working vocabulary. |
| 19 | `p19` | What this lesson unlocks, by id. |
| 20 | `p20` | One retrieval item, scheduled through the existing mastery writer. |

## 3. Shared components

| Component | Phase 1 change | Later |
|---|---|---|
| `LessonView` | Accept `academy` and a lesson. A+ output stays the same. | Electrical 20-part disclosure. |
| `QuizPlayer` | Accept the question pool and a pass rule from the academy. A+ domain quizzes stay at 100%; other A+ quizzes stay at 80%. | Electrical level gates use the academy's rule, recorded in the registry, not a new hardcoded branch. |
| `LabHost` | Keep the map. Keys stay unique per component name across academies (`RaidLab`, `OhmLab`). | Electrical sims register the same way. `InteractiveSimLab` stays forbidden. |
| Exam runner | Leave the A+ page where it is, under `/a-plus/exam`. Extract the timer, the item list, and the recorder when the second exam exists. Do not extract it in Phase 1. | Prep-center exams and level capstones. |
| Dashboard and progress | Landing page reads every available academy's progress snapshot. The A+ dashboard moves with A+ and still shows Core 1 and Core 2. | A per-academy dashboard under `/electrical`. |
| TTS | `/api/tts` stays a platform route. It is not prefixed. | An academy may pass `voiceId`. The default stays the current voice. |
| Search, glossary, notes | Move under `/a-plus` in Phase 1 so today's pages keep working. Platform search across academies is a later phase, after two catalogs exist. | |

The landing page at `/` is new. It renders one card per registry entry:

- name and description
- difficulty range
- curriculum size: counts of **published** lessons, labs, and levels or domains. The Electrical card is visible and marked "In development" until Level 1 is published. Its size reads as not yet published rather than as a fake catalog count, and it has no link until then.
- this learner's progress for that academy: completed lessons over published lessons, plus due review count from mastery rows with that `academyId`

Progress for A+ uses the migrated snapshot. The card links to the academy home (`/a-plus`, which is today's `/start` behavior: resume or begin). The card does not replace the A+ opening hero.

## 4. Per-academy theming

Light, dark, and system stay global. `next-themes` keeps `attribute="class"` and the default localStorage key `theme`. Dexie `settings` stays a single row `id: "local"` for theme, reduced motion, and transcripts.

Academy accent is a `data-academy` attribute on the academy shell, not on `<html>`:

```css
[data-academy="a-plus"] { --primary: var(--academy-aplus-primary); }
[data-academy="electrical"] { --primary: var(--academy-electrical-primary); }
```

The landing page uses the platform tokens and does not set `data-academy`. A+ tokens are set so the existing indigo/neutral primary does not shift in Phase 1. Electrical tokens are chosen in Phase 2. Do not store a second theme in localStorage.

## 5. Route plan

### 5.1 New and moved trees

```
/                          Academy landing. Replaces the redirect to /start.
/a-plus                    A+ opening (today's /start).
/a-plus/course/...         Today's course tree.
/a-plus/labs/...           Today's labs.
/electrical                Absent until Phase 2.
/electrical/course/...     Phase 2, and only for published lessons.
/api/tts                   Unchanged platform route.
```

Implement the move as `src/app/a-plus/**` matching today's `src/app/**` pages, minus `page.tsx` (the landing replaces it) and minus `api/tts` (stays at `src/app/api/tts`). The static `foundation` segment must stay a sibling of `[core]`, as it is today, or `/a-plus/course/foundation` will 404 inside the dynamic segment.

`PRIMARY_NAV` hrefs gain the prefix `/a-plus`. The landing page does not use the A+ shell. The A+ shell does not show Electrical nav.

### 5.2 Redirect map

Put these in `next.config.ts`. Next.js preserves the query string. The fragment is not sent to the server; stored progress already strips fragments in `normalizePath`, so resume does not depend on them.

Redirects start as temporary (`permanent: false`, HTTP 307). A later pull request switches them to permanent (308) only after production has been verified. Do not ship 308 in the Phase 1 pull request.

Specific rules come before wildcards. The retired overview is a one-hop redirect to the new lesson 1 URL, and the prefixed path also redirects, so both old and new bookmarks land on lesson 1.

| Source | Destination |
|---|---|
| `/start` | `/a-plus/start` |
| `/onboarding` | `/a-plus/onboarding` |
| `/dashboard` | `/a-plus/dashboard` |
| `/progress` | `/a-plus/progress` |
| `/course` | `/a-plus/course` |
| `/course/foundation` | `/a-plus/course/foundation` |
| `/course/foundation/what-a-plus-is` | `/a-plus/course/core-1/domain-1/1-1-laptop-hardware/laptop-battery-keyboard` |
| `/a-plus/course/foundation/what-a-plus-is` | same lesson 1 URL |
| `/course/foundation/:slug` | `/a-plus/course/foundation/:slug` |
| `/course/:core` | `/a-plus/course/:core` |
| `/course/:core/:domain` | `/a-plus/course/:core/:domain` |
| `/course/:core/:domain/quiz` | `/a-plus/course/:core/:domain/quiz` |
| `/course/:core/:domain/review` | `/a-plus/course/:core/:domain/review` |
| `/course/:core/:domain/:objective` | `/a-plus/course/:core/:domain/:objective` |
| `/course/:core/:domain/:objective/:lesson` | `/a-plus/course/:core/:domain/:objective/:lesson` |
| `/labs` | `/a-plus/labs` |
| `/labs/:slug` | `/a-plus/labs/:slug` |
| `/practice` | `/a-plus/practice` |
| `/practice/core-1` | `/a-plus/practice/core-1` |
| `/practice/core-2` | `/a-plus/practice/core-2` |
| `/review` | `/a-plus/review` |
| `/exam` | `/a-plus/exam` |
| `/exam/:core` | `/a-plus/exam/:core` |
| `/search` | `/a-plus/search` |
| `/glossary` | `/a-plus/glossary` |
| `/notes` | `/a-plus/notes` |
| `/objectives` | `/a-plus/objectives` |
| `/settings` | `/a-plus/settings` |
| `/compare` | `/a-plus/compare` |
| `/cram` | `/a-plus/cram` |
| `/session` | `/a-plus/session` |
| `/references` | `/a-plus/references` |
| `/tools/ports` | `/a-plus/tools/ports` |

`/` is not in this table. It becomes the landing page. The old server redirect from `/` to `/start` is removed.

`/api/tts` is not in this table.

`/tools` has no page today and does not gain a redirect.

Deep links the e2e suite must request both at the old path (expect a redirect) and at the new path (expect the document):

- `/course/core-1/domain-1/1-1-laptop-hardware/laptop-battery-keyboard`
- `/course/foundation/how-the-academy-works`
- `/course/foundation/what-a-plus-is`
- `/labs/raid-builder`
- `/exam/core-1`
- `/practice/core-2`
- `/tools/ports`

`foundation` must be listed above `:core`, otherwise a single `/course/:path*` rule would send `/course/foundation` to `/a-plus/course/:path*` as well. A catch-all is acceptable only if the specific foundation and `what-a-plus-is` rules are declared first and a test hits each of them. Prefer the explicit table over one catch-all: the table is the spec, and a catch-all would also redirect a future platform path that happens to start with `/course`.

There is no `/course` platform path in this design. Course URLs always include the academy slug.

### 5.3 Stored URL rewrite

Redirects fix bookmarks. They do not fix `currentLocation` and `lastContentHref`. The Dexie upgrade rewrites those two strings with the same map, as a pure function `migrateAplusHref`:

- empty or null stays empty or null
- already starts with `/a-plus` → unchanged
- `/` → `/` (the new landing; do not send stored home into A+)
- exact match or prefix match of a row in the table → the destination, including the dynamic tails
- anything else → unchanged

`FIRST_LESSON_HREF` becomes the `/a-plus/...` URL. `RETIRED_OVERVIEW_HREF` and `FORMER_FIRST_LESSON_HREF` gain the prefix. Resume tests update expected strings and also assert that a version-1 snapshot containing the old strings migrates onto the new ones.

## 6. Progress migration

Goal: a learner who studied on https://aplus-academy-gules.vercel.app opens the new build and sees the same completed lessons, the same due reviews, the same notes, and a resume link that opens the same lesson.

### 6.1 What not to do

- Do not rename IndexedDB in this release. The name stays `aplus-academy`. A new name would leave the old database behind unless a copy step runs first. Keeping the name makes the Dexie version bump the whole migration.
- Do not rewrite A+ content ids. `C1-D1-O1-L1` stays the lesson id, the mastery concept ids stay, question ids stay, lab ids stay. They are already a namespace.
- Do not clear `attempts`, `quizzes`, or `mastery`.
- Do not depend on Supabase. The table is unused. There is no server payload to migrate.

### 6.2 Version bump

`AcademyDB` gains `version(2)` with the same store keys plus an `academyId` index where a row can belong to one academy.

```text
profiles:  "id, cloudUserId"                         // unchanged, still global
progress:  "id, academyId"
attempts:  "id, academyId, questionId, at, context"
quizzes:   "id, academyId, kind, targetId, at"
mastery:   "id, academyId, kind, dueAt"
bookmarks: "id, academyId, targetId, targetType"
notes:     "id, academyId, targetId, updatedAt"
settings:  "id"                                       // unchanged, still global
sessions:  "id, academyId, startedAt"                 // still unused
```

Dexie index changes do not delete rows. Adding an index is a safe version bump. The `upgrade` callback on version 2 does the data rewrite inside one transaction.

### 6.3 Key namespacing

Two layers, on purpose:

1. **Content ids stay as they are** and are required to be globally unique (`C1-`, `C2-`, `FND-`, `EL-`). `verify all` rejects a duplicate. Mastery primary keys therefore need no rewrite, and a version-1 mastery row still matches the concept it always matched.
2. **Row ownership** is a new `academyId` field. Version-1 rows are A+. New Electrical rows set `electrical`. Reads for the A+ dashboard filter on `academyId === "a-plus"` or on a missing field (treated as `a-plus`) so a row the upgrade missed still counts.

Progress stops being a single `local` blob that mixes every academy. After upgrade the A+ snapshot id is `a-plus`. Electrical will use id `electrical` when that academy first saves. The code reads `a-plus` if that row exists, otherwise `local`. It writes `a-plus` only.

### 6.4 Upgrade steps

All of this is in the version 2 `upgrade` transaction:

1. If a progress row with `id: "a-plus"` already exists, stop. The upgrade already ran. Do not copy `local` over it.
2. Read progress `local`. If it is missing, stop.
3. Copy it to a new row `id: "a-plus"`, `academyId: "a-plus"`, with `currentLocation` and `lastContentHref` passed through `migrateAplusHref`. Copy every completion array and counter unchanged.
4. Leave the `local` row in place, with the same href rewrite applied, so a rolled-back deploy of the old JavaScript still finds a snapshot. The new code never reads `local` for display once `a-plus` exists. A later version may delete `local` after a release has been in production; this version does not.
5. For each row in `attempts`, `quizzes`, `mastery`, `bookmarks`, `notes`, and `sessions`, set `academyId` to `"a-plus"` when the field is absent. Do not change primary keys.
6. Do not touch `profiles` or `settings`.

`restartCourse` clears A+ attempts, A+ quizzes, A+ mastery, and the `a-plus` progress row. It does not clear Electrical rows, notes, or bookmarks. That is a behavior change only in the sense that the function gains a scope; with one academy it matches today's "clear course progress, keep notes and the profile."

`healedUnlocks` runs against the A+ successor list only. Electrical unlocks live on the Electrical snapshot.

### 6.5 Failure behavior

If the upgrade throws, the learner is locked out of the database. The callback may only copy and annotate fields. It must not call `table.clear()`. Unit tests run the pure copy function on a fixture that looks like a real version-1 snapshot: lesson 1 completed, a block id, a lab id, a concept mastery row, a note, a bookmark, `currentLocation: "/course/core-1/..."`, `lastContentHref` equal to lesson 1, and a second call that proves step 1 is a no-op.

A Dexie integration test belongs in Phase 1 using `fake-indexeddb` (new devDependency). The pure function is the gate; the integration test opens a version-1 database, bumps it, and reads the version-2 row back.

localStorage key `theme` is not part of the upgrade.

## 7. Test plan

Phase 1 adds tests. It does not delete the current 161.

### 7.1 Calculations

Phase 1 has no new formulas. The existing RAID unit test stays, pointed at the same module, and must pass without edits other than import paths if the file moves (it should not move).

Phase 2 adds a numeric vector test for each new simulation: given inputs, the engine returns an expected number within a stated tolerance, and the on-screen value is that number. The vectors live next to the engine, not only inside the React component. Suggested first three, matching the labs in the curriculum map: Ohm's law, a series-parallel divider, and a two-loop KCL/KVL solve.

### 7.2 Navigation

- A table test: every row in the redirect map, including the six deep links above, plus a query string (`?x=1` survives).
- `foundation` is not swallowed by `:core`.
- `/` renders the landing page and does not redirect.
- `/api/tts` is not redirected. The existing 400 behavior for a null JSON body stays.
- A+ lesson 1 renders at the prefixed URL with the same heading the e2e spec asserts today: "Laptop serviceability, batteries, and keyboards".
- The old lesson 1 URL redirects there.
- `/course/foundation/what-a-plus-is` and the prefixed retired URL both end at lesson 1.
- `/course/foundation/how-the-academy-works` still reaches that Foundation lesson, at the prefixed path.
- Nav links inside the A+ shell all start with `/a-plus`.
- The Electrical card is visible, marked "In development", and is not a link.

Update `e2e/onboarding.spec.ts` and `e2e/opening-hero.spec.ts` to the prefixed URLs and the same IndexedDB name. Keep the assertion that onboarding lands on real Core 1 lesson 1.

### 7.3 Persistence

- Fixture in, migrated snapshot out, as in section 6.5.
- Completion arrays are identical, not merely the same length.
- A concept id still loads its mastery row, and `scheduleAfterAnswer` is unchanged (existing review tests).
- Notes and bookmarks still resolve: `bookmarkHref` returns `/a-plus/...`.
- Second upgrade does not duplicate the `a-plus` row or append a second copy of `completedLessons`.
- `restartCourse` removes A+ progress and leaves a note in place.
- A stored `lastContentHref` of the old lesson 1 URL becomes the prefixed URL, and `openingResume` returns that lesson.

### 7.4 A+ regressions

- The current Vitest suite passes. Domain audit tests, holdout, ports, first-lesson, and "no overview gate" stay.
- `pnpm verify:content` still passes for A+ and still rejects placeholder language.
- Internal scoring disclaimer still appears on the exam and dashboard. Scores are still not described as CompTIA's 100–900 scale.
- Domain quiz pass remains 100%. Core 2 domain 1 remains in the initial unlock set.
- Knowledge-check lock behavior stays (existing `progress-lock` test).

Playwright runs against the moved routes before the Phase 1 pull request is called done. Unit tests alone will not see a wrong redirect.

## 8. Adding a third academy later

1. Add an id to the registry union and a content tree whose ids use a new token.
2. Set `available` only when the first lesson, its checks, and its prerequisite edges pass `verify`.
3. Mount routes at `/{slug}` from the registry. Do not add a column to the A+ catalog.
4. Add a `data-academy` token block.
5. Progress rows use the new `academyId`. No Dexie version bump is required if the indexes from version 2 are already in production.
6. Landing picks the new card up from the registry. No landing rewrite.

That list is the modularity test. If a third academy needs a change under `src/app/a-plus/` or a rewrite of A+ ids, the seam is wrong.
