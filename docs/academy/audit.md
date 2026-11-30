# Audit of the current A+ Academy

Phase 0 only. This document describes the application as it exists. It does not change routes, content, or behavior.

| | |
|---|---|
| Repository | A+ Academy (`package.json` name `comptia`) |
| Audited commit | `343a49060047a2881e6ab3eebe38aa4682ebc61f` (`343a490`, later than `ffd3ba4`) |
| Production | https://aplus-academy-gules.vercel.app |
| Stack | Next.js 16.4.6 App Router, React 19.2.8, TypeScript, Tailwind 4, Dexie 4.4.5 |
| Audit date | 2026-11-30 |
| Baseline tests | `pnpm test` (Vitest 4.1.11): 23 files, 161 tests, all passed. Node was v22.23.4; `package.json` asks for Node 24.x and pnpm printed an engine warning. Playwright e2e was not run. |

The app is a single CompTIA A+ V15 course (Core 1 `220-1201`, Core 2 `220-1202`) plus an optional Foundation. Progress is a guest record in one IndexedDB database on the production origin. A Supabase table is specified and described in the README, and it is not called by the running UI.

## 1. Routes and app structure

There is no `middleware.ts`. The only Next.js redirect is in `next.config.ts`: `/course/foundation/what-a-plus-is` sends the retired overview lesson to Core 1 lesson 1. `src/app/page.tsx` redirects `/` to `/start`. Metadata in `src/app/layout.tsx` titles the whole site "A+ Academy — CompTIA A+ V15".

`src/app/layout.tsx` wraps every page in `Providers` and `AppShell`. `Providers` (`src/components/providers.tsx`) mounts `next-themes`, the tooltip provider, `AcademyProvider`, and `VoiceProvider`. `AppShell` (`src/components/layout/app-shell.tsx`) renders `PRIMARY_NAV` from `src/lib/nav.ts` on every route except onboarding. Navigation is a fixed list of A+ hrefs. There is no academy segment in the URL.

### 1.1 Page routes

Thirty-two `page.tsx` files. Dynamic segments are in brackets.

| Route | Role |
|---|---|
| `/` | Server redirect to `/start`. |
| `/start` | Opening hero and resume. |
| `/onboarding` | Name and experience, then lesson 1. |
| `/dashboard` | Completion, due concepts, recent quizzes. Not in `PRIMARY_NAV`. |
| `/progress` | Progress overview. Linked from the nav. |
| `/course` | Full map. |
| `/course/core-1`, `/course/core-2` | Domain lists. `[core]` accepts only those two slugs (`src/app/course/[core]/page.tsx`). |
| `/course/foundation` | Optional Foundation index. Static segment, so it does not fall through `[core]`. |
| `/course/foundation/[slug]` | Foundation lesson. Lookup prefers a `FND-` lesson slug, then any lesson slug. |
| `/course/[core]/[domain]` | Domain page. `domain` is `domain-N`. Core 1 uses 1–5; Core 2 uses 1–4. |
| `/course/[core]/[domain]/quiz` | Domain mastery quiz. Pass rule is 100%. |
| `/course/[core]/[domain]/review` | Domain review. |
| `/course/[core]/[domain]/[objective]` | Objective page. Slug shape is `{officialCode with the dot replaced by a hyphen}-{slug}`, for example `1-1-laptop-hardware`. |
| `/course/[core]/[domain]/[objective]/[lesson]` | Lesson. **The page uses only the lesson slug.** Core, domain, and objective segments are not checked (`src/app/course/[core]/[domain]/[objective]/[lesson]/page.tsx`). |
| `/labs`, `/labs/[slug]` | Lab index and one lab by slug. |
| `/practice`, `/practice/core-1`, `/practice/core-2` | Practice player. Holdout items are excluded. |
| `/review` | Spaced-review queue. |
| `/exam`, `/exam/[core]` | Mock exams. `[core]` is `core-1` or `core-2`. Includes two in-page PBQs (`EXAM-PBQ-PORTS`, `EXAM-PBQ-WIN-TOOLS`). |
| `/search` | Lessons, labs, glossary, objectives. |
| `/glossary` | Acronym list (`src/content/glossary/acronyms.ts`). |
| `/notes` | Notes and bookmarks. |
| `/objectives` | Objective list. |
| `/settings` | Theme, reduced motion, transcripts. |
| `/compare` | Static comparison tables (TCP/UDP, RAID, cloud models). |
| `/cram` | Exam-week pointer page. Not a second course. |
| `/session` | 15/30/45/60 minute session launcher. The `sessions` table is never written. |
| `/references` | Source list from `src/content/sources.ts`. |
| `/tools/ports` | Official Core 1 objective 2.1 port list. There is no `/tools` index page. |
| `/api/tts` | `GET` reports whether server TTS is configured. `POST` accepts `{ text, voiceId? }` and returns audio, `204` when speech falls back to the device, or `400` for a bad body. |

Canonical lesson 1, stored in `src/lib/study-path.ts`:

`/course/core-1/domain-1/1-1-laptop-hardware/laptop-battery-keyboard`

That constant is also the destination of the retired-overview redirect. E2E asserts both the onboarding landing and that redirect (`e2e/onboarding.spec.ts`).

### 1.2 How a lesson URL is built

`src/lib/course.ts`:

- Foundation domain → `/course/foundation`.
- Foundation lesson → `/course/foundation/{lesson.slug}`.
- Core domain → `/course/core-1|core-2/domain-{n}`.
- Core objective → `{domainPath}/{officialCode.replace(".", "-")}-{slug}`.
- Core lesson → `{objectivePath}/{lesson.slug}`.

`openingResume` and `rememberContentHref` store and match these paths. Shell pages such as `/start` and `/settings` update `currentLocation` but do not replace `lastContentHref` when the path is not a lesson.

## 2. Content data model

Content is TypeScript compiled into the client bundle. There is no CMS and no per-request content fetch. The loader is `src/content/registry.ts`, which aggregates `LESSONS`, `QUESTIONS`, `LABS`, the catalog, glossary, ports, and sources.

| Kind | Count at this commit | Where |
|---|---|---|
| Objectives | 67 | `src/content/catalog.ts` |
| Foundation objectives | 4 (`FND-D0-O2` through `FND-D0-O5`; there is no `O1`) | same |
| Core 1 objectives | 27 across domains 1–5 | same |
| Core 2 objectives | 36 across domains 1–4 | same |
| Domains | 10 (`FND-D0` plus five Core 1 and four Core 2) | same |
| Lessons | 117 | `src/content/lessons/**` |
| Questions | 2,056 | `src/content/questions/**`, built with `q()` |
| Labs | 57 records | `src/content/labs/index.ts` |

`pnpm verify:content` regenerates `src/content/objectives/coverage.json` and `docs/curriculum/coverage-states.json`. Those files are generated artifacts, not the authoring source.

### 2.1 Stable ids

Helpers live in `src/content/ids.ts`. Lesson and block ids are written by hand to the same pattern.

| Entity | Pattern | Example |
|---|---|---|
| Core | `FND`, `C1`, `C2` | `C1` |
| Domain | `{core}-D{n}` | `C1-D1` |
| Objective | `{core}-D{d}-O{n}` | `C1-D1-O1` |
| Official code | `{domain}.{objective}` | `1.1` |
| Concept | `{objectiveId}-{TOKEN}` | `C1-D1-O1-SODIMM` |
| Question | `{conceptId}-Q{nnn}` | `C1-D3-O4-RAID1-Q003` |
| Lesson | `{objectiveId}-L{n}` | `C1-D1-O1-L1` |
| Block | `{lessonId}-{suffix}` | `C1-D1-O1-L1-kc1` |
| Lab | `{objectiveId}-{SLUG}-LAB` | `C1-D3-O4-RAID-LAB` is the helper shape; records use that idea (`C1-D1-O1-LAPTOP-LAB`) |

`CoreIdSchema` is the Zod enum `["FND", "C1", "C2"]`. `ObjectiveSchema.domain` is an integer from 0 to 5. A fourteenth level cannot be represented by this schema without a change.

Ids are globally unique inside this one course because every id starts with `FND-`, `C1-`, or `C2-`. Nothing in the schema requires an academy prefix, and lesson pages resolve a slug against the entire lesson array. Two academies that both used a slug such as `safety` would be ambiguous.

### 2.2 Lessons, questions, labs, objectives

`LessonSchema` (`src/content/schema.ts`): `id`, `objectiveId`, `slug`, `title`, `description`, `estimatedMinutes`, `conceptIds` (at least one), `prerequisites` (array of strings, not checked against other lessons by the schema), `blocks` (at least 4; the authoring contract in `src/content/AUTHORING.md` asks for at least 6), `sources`, `lastVerified`.

Block types: `reading`, `callout`, `diagram`, `illustration`, `video`, `table`, `lab`, `voice`, `knowledge-check` (1–3 questions), `checkpoint` (5–12 questions), `summary`.

Callout kinds: `exam`, `technician`, `mistake`, `why`, `notice`, `safety`, `definition`. Several of those names are A+ teaching voice, not a generic academy voice.

`QuestionSchema`: objective, concepts, difficulty `intro | core | exam`, type `single | multi | image | scenario`, stem, 3–6 choices with rationales, correct ids, explanation, `sourceBasis`, `validationStatus`. `q()` in `src/content/question-factory.ts` defaults `sourceBasis` to `"c1-obj-3.0"` and status to `verified`. That default is wrong for any non-Core-1 item that forgets to override it.

`LabSchema`: `id`, `slug`, `title`, `kind`, `objectiveIds`, `conceptIds`, `component` (a LabHost map key), `description`, `solution`, `estimatedMinutes`, optional `capstone`. Kinds are the IT set `hardware | network | storage | os | security | printer | cli | ticket | voice | capstone`.

`ObjectiveSchema` carries `examPercent` and `officialCode`. Domain records repeat the CompTIA domain titles and the published percentages from `src/lib/exam-meta.ts` (Core 1: 13, 23, 25, 11, 28; Core 2: 28, 28, 23, 21). Foundation percentages are 0.

### 2.3 Coverage

`buildCoverage()` walks every objective and records lesson ids, interaction ids, `quizQuestionIds`, `reviewQuestionIds`, and `pbqLabIds`.

Holdout split (`HOLDOUT_DOMAIN_IDS`) is on for every Core 1 and Core 2 domain and off for Foundation. When a domain is in that list and the objective has enough items, about 20% of non-protected questions (minimum 4, maximum 8) become `reviewQuestionIds` and leave the practice pool. Knowledge-check and checkpoint question ids are protected and stay in the practice pool.

`coverage.status` is `verified` when the objective has at least one lesson and at least 8 practice questions, otherwise `missing`. Foundation is skipped by `verify:content`'s "must have lessons and 8 questions" loop, but it still gets a coverage row.

Educational states in `src/content/coverage-states.ts` are separate from `verified`:

`Missing → Taught → Practiced → Assessed → Retained → Exam Ready`

Exam Ready requires assessed depth of at least 8, a disjoint holdout, and a scored LabHost lab. `verified` alone is never Exam Ready. `hasDelayedRetentionHook` is always false: spaced review exists only at runtime, not as a content block. An objective can still be labeled Exam Ready while that blocker remains in the list.

### 2.4 Prerequisites and gating

Two different "next domain" functions exist:

- `nextDomainInCore` in `src/lib/domain-unlock.ts` stays inside one core. `C1-D5` and `C2-D4` have no successor. `FND-D0` points at `C1-D1`.
- `nextDomainId` in `src/lib/course.ts` concatenates Core 1 and Core 2 into one sequence.

Unlock uses the first function. Initial unlocks, in both `initialProgress` and `BASE_UNLOCKS`, are `FND-D0`, `C1-D1`, and `C2-D1`. Core 2 domain 1 is available before Core 1 is finished. Passing a domain quiz at 100% marks that domain complete and unlocks the next domain in the same core.

Lesson order for "what to study next" is Core 1 lessons then Core 2 lessons. Foundation is optional and is not in front of lesson 1. The last Foundation lesson still hands off to `C1-D1-O1-L1` when the reader is inside Foundation.

Inside a lesson, `lockAtIndex` (`src/lib/lesson-lock.ts`) hides everything after the first knowledge-check or checkpoint whose block id is not in `completedBlocks`.

## 3. Progress storage

All learner state that the UI actually reads is in the browser. The IndexedDB database name is `aplus-academy`. Dexie declares `version(1)` only. E2E reads that same database name (`e2e/opening-hero.spec.ts`).

### 3.1 Dexie version 1 schema

Source: `src/db/client.ts`, class `AcademyDB`.

| Store | Primary key | Indexes | What is stored |
|---|---|---|---|
| `profiles` | `id` | `cloudUserId` | One row, `id: "local"`. `displayName`, `experience` (`new \| some \| experienced`), `createdAt`, `onboardingComplete`, `diagnosticOffered`, `diagnosticComplete`, optional `cloudUserId`. |
| `progress` | `id` | none | One row, `id: "local"`. See the snapshot fields below. |
| `attempts` | `id` (nanoid) | `questionId`, `at`, `context` | One row per answer. |
| `quizzes` | `id` (nanoid) | `kind`, `targetId`, `at` | One row per quiz submission. |
| `mastery` | `id` | `kind`, `dueAt` | The id is the concept id. |
| `bookmarks` | `id` (nanoid) | `targetId`, `targetType` | |
| `notes` | `id` (nanoid) | `targetId`, `updatedAt` | |
| `settings` | `id` | none | One row, `id: "local"`. |
| `sessions` | `id` | `startedAt` | Declared. No writer and no reader in `src/`. |

`ProgressSnapshot` fields:

| Field | Type | Notes |
|---|---|---|
| `id` | `"local"` | Singleton. Every read is `db.progress.get("local")`. |
| `currentLocation` | string | Last pathname, including shell pages. Initial value `"/start"`. |
| `lastContentHref` | string or null | Last lesson URL. Shell routes must not overwrite it. Absent on rows written before the field existed. |
| `completedBlocks` | string[] | Block ids. |
| `completedLessons` | string[] | Lesson ids. |
| `completedObjectives` | string[] | Objective ids. A passed checkpoint records the objective id. |
| `completedDomains` | string[] | Domain ids, after a passed domain quiz. |
| `completedLabs` | string[] | Lab ids. |
| `unlockedDomainIds` | string[] | Healed on every progress write to include `FND-D0`, `C1-D1`, `C2-D1`, completed domains, and each completed domain's successor. |
| `streakDays` | number | Incremented when `lastStudyDay` was yesterday. |
| `lastStudyDay` | `YYYY-MM-DD` or null | UTC date from `toISOString`. |
| `totalMs` | number | `addStudyTime`. |
| `sessionStartedAt` | number or null | Set on the first location touch of a row that has none. |
| `updatedAt` | number | `Date.now()` on each write. |

`QuestionAttempt.context` is `block | checkpoint | domain-quiz | review | practice | mock | core-review | diagnostic`.

`QuizAttempt.kind` is `domain | checkpoint | core-review | mock | diagnostic`. `targetId` is a domain id, an objective id, or a core id depending on the caller. Domain pass is `score === total`. Every other kind passes at 80% unless the caller overrides `passed`.

`MasteryRow.kind` is `concept | objective | domain`. `applyAttemptToMastery` writes **concept rows only**. Objective and domain mastery kinds are in the type and are not produced by the answer path.

Scheduler (`src/lib/review.ts`), a small SM-2-style ladder rather than a full SM-2:

- New row: `easiness` 2.5, `intervalDays` 0.
- Unassisted correct: easiness increases by 0.12 up to 3.2. Interval walks the ladder `0, 1, 3, 7, 14, 30` days, and a 0 becomes 1. Due time is `now + intervalDays`.
- Incorrect: easiness decreases by 0.35 down to 1.3, interval returns to 0, due in 20 minutes. `incorrect` increments.
- Assisted correct (explanation was already visible): exposure increments, due in 20 minutes, easiness and interval stay, `correct` does not increment.
- Due queue: `kind === "concept"`, `dueAt <= now`, `exposure > 0`, soonest first, limit 20.

`restartCourse` clears `attempts`, `quizzes`, `mastery`, and replaces the progress row. It keeps the profile, notes, and bookmarks, and points `currentLocation` at lesson 1.

`AcademyProvider` subscribes with Dexie `liveQuery` and calls `touchLocation(pathname)` after the first ready paint. That write is what moves `currentLocation`.

### 3.2 localStorage

`src/` never calls `localStorage` or `sessionStorage`. Theme still uses it. `ThemeProvider` is `next-themes` with `attribute="class"`, `defaultTheme="system"`, and no `storageKey`, so next-themes uses its default key `theme`. Settings writes the same choice into Dexie `settings.theme` and does not read Dexie back into `ThemeProvider`. After a reload, the class on `<html>` follows localStorage, not Dexie.

Dexie `settings` also stores `reducedMotion`, `showTranscripts`, and `autoPlayAudio`. Reduced motion is applied from the Dexie row plus the OS media query. Nothing in `src/` reads `autoPlayAudio`.

### 3.3 Accounts and server data

`src/lib/supabase.ts` exports `supabaseBrowser()` and `cloudEnabled()`. Nothing imports them.

`supabase/migrations/0001_progress.sql` creates `public.learner_progress` (`user_id` uuid primary key referencing `auth.users`, `payload` jsonb, `updated_at`) with row level security so a user can select, insert, update, and delete only their own row. The app never reads or writes that table. There is no sign-in page.

The README says sign-in merges IndexedDB with cloud JSON. The Foundation lesson says the same thing. `src/app/settings/page.tsx` says "Cloud sync is off" and that progress stays on this device. The settings sentence matches the code. The README and the Foundation lesson do not.

`LearnerProfile.cloudUserId` is optional and is never set.

Consequence for a migration: the data that can be lost is the IndexedDB database `aplus-academy` on each origin. Production progress lives at https://aplus-academy-gules.vercel.app and does not follow the learner to another browser, another device, or a preview deployment. A route change on the same origin does not move or destroy IndexedDB. A database rename would, unless the new code copies the old database first.

## 4. Reusable components

These pieces are the right extraction boundary. Today each one imports the A+ catalog or the A+ registry directly.

| Piece | File | Coupling |
|---|---|---|
| Lesson renderer | `src/components/lesson/lesson-view.tsx` | Renders every block type, bookmark, note, listen button, and the domain gate. Imports `ALL_OBJECTIVES`, `DOMAINS`, `SOURCES`, and `getQuestions()`. |
| Prose | `src/components/lesson/prose.tsx` | Markdown body of a reading block. |
| Knowledge check | `src/components/lesson/knowledge-check.tsx` | One question, retry, records an attempt with context `block` or similar. |
| Quiz player | `src/components/quiz/quiz-player.tsx` | Shuffles on the client only (hydration guard). Kinds are `domain \| checkpoint \| core-review \| mock`. Records through `recordQuiz`. |
| Answer choice | `src/components/quiz/answer-choice.tsx` | Shared by the quiz player and the exam page. |
| Labs | `src/components/labs/lab-host.tsx` plus one component per simulation | `LAB_COMPONENT_MAP` is a hand-written switch. `verify:content` rejects a lab whose `component` is missing from `LAB_HOST_COMPONENTS` or is still `InteractiveSimLab`. |
| Diagrams | `src/components/diagrams/registry.tsx`, `see-clips.tsx` | Diagram `component` strings are an A+ allow-list documented in `AUTHORING.md`. |
| Exam | `src/app/exam/[core]/page.tsx` | Not a shared component. It knows CompTIA timing, the port PBQ, and the Windows-tools PBQ. |
| Dashboard | `src/app/dashboard/page.tsx` | Counts `ALL_OBJECTIVES` split into `C1` and `C2`. |
| Progress page | `src/app/progress/page.tsx` | Same store. |
| TTS | `src/components/voice/listen-button.tsx`, `voice-provider.tsx`, `src/lib/spoken-text.ts`, `src/app/api/tts/route.ts` | Lesson text in, audio or `speechSynthesis` fallback out. The route is academy-agnostic. Voice id is optional. |
| Theme | `next-themes` plus CSS variables in `src/app/globals.css` | One light/dark palette for the whole site. No per-product accent. |
| Domain gate | `src/components/course/domain-gate.tsx` | Blocks a domain that is not in `unlockedDomainIds`. |
| Opening hero | `src/components/start/opening-hero.tsx` | Resume copy and the lesson 1 href. |
| Search | `src/lib/search.ts` | Lessons, labs, acronyms, objectives. |

`LabHost` is the pattern to copy for electrical simulations: a content record names a component, the host looks it up, and completion calls `completeLab(lab.id)`. The simulations themselves are A+ interactions (RAID, ports, tickets), not numerical circuit engines. `src/lib/raid.ts` and `src/lib/__tests__/raid.test.ts` are the closest thing to a tested calculation.

## 5. Build-time validation

`pnpm verify:content` is `tsx scripts/verify-content.ts`. `pnpm build` runs typecheck, unit tests, `verify:content`, then `next build`.

The script fails when:

- a lesson or question fails its Zod schema
- lesson text contains `lorem ipsum`, `todo add`, or `placeholder lesson`
- a question id is duplicated
- a non-Foundation objective has no lessons or fewer than 8 practice questions
- there are fewer than 10 labs
- a lab component is `InteractiveSimLab` or is absent from `LAB_HOST_COMPONENTS`
- `PORTS` is not exactly the official objective 2.1 list: 20/21, 22, 23, 25, 53, 67/68, 80, 110, 143, 137-139, 389, 443, 445, 3389
- objective `C2-D4-O10` is missing or its official code does not start with `4.10`
- a row marked Exam Ready lacks a scored PBQ or a disjoint holdout

It then writes the two generated coverage files. Those checks are the right idea (schema, no placeholder language, unique ids, depth) and the wrong shape for a second academy (ports, AI objective 4.10, Foundation special case, a single global lesson array).

`pnpm verify:media` and the generate scripts are separate. They are not part of `pnpm build`.

## 6. Tests

### 6.1 Unit tests (Vitest)

Config: `vitest.config.ts`, environment `node`, include `src/**/*.test.ts`. No jsdom, even though jsdom is installed. No `fake-indexeddb` dependency, so the suite does not open Dexie. Progress tests call the pure helpers.

| File | What it locks |
|---|---|
| `src/content/__tests__/schema.test.ts` | Catalog and content parse; id uniqueness. |
| `src/lib/__tests__/questions.test.ts` | Scoring and domain-weighted sampling. |
| `src/lib/__tests__/holdout.test.ts` | Practice and review pools stay disjoint where required. |
| `src/lib/__tests__/coverage-states.test.ts` | Educational states and the Exam Ready rule. |
| `src/lib/__tests__/review.test.ts` | Interval ladder, miss, assisted retry. |
| `src/lib/__tests__/progress-lock.test.ts` | Knowledge-check lock across a remount. |
| `src/lib/__tests__/opening-resume.test.ts` | Saved href, next lesson, begin. |
| `src/lib/__tests__/real-core1-first-lesson.test.ts` | Lesson 1 is Core 1 objective 1.1, not Foundation. |
| `src/lib/__tests__/no-comptia-overview-gate.test.ts` | Retired overview is not a gate. |
| `src/lib/__tests__/ports.test.ts` | Official port list. |
| `src/lib/__tests__/raid.test.ts` | RAID 10 pair failure. |
| `src/lib/__tests__/search.test.ts` | Search hits. |
| `src/lib/__tests__/media.test.ts` | SEE manifest. |
| `src/lib/__tests__/answer-feedback.test.ts` | Correct/incorrect copy. |
| `src/lib/__tests__/haptics.test.ts` | Haptic helper. |
| `src/lib/__tests__/c1-d2-audit.test.ts` through `c2-d4-audit.test.ts` | Per-domain content audits (eight files). |

Result on 2026-11-30 at this commit: 23 files, 161 tests, passed.

### 6.2 End-to-end tests (Playwright)

`playwright.config.ts` starts `pnpm dev` at `http://127.0.0.1:3000`.

- `e2e/onboarding.spec.ts` walks onboarding to lesson 1, checks a knowledge check, asserts the retired overview URL redirects, and asserts `/course/foundation/how-the-academy-works` still renders.
- `e2e/opening-hero.spec.ts` seeds `aplus-academy` IndexedDB and checks resume behavior.

These specs hard-code `/course/core-1/...` and the database name. A route move that does not update them will fail e2e even if the redirect works. This Phase 0 run did not execute Playwright.

## 7. Hard-coded A+ assumptions that block a second academy

These are the couplings a registry has to break. Leaving them in place means an Electrical route would still render A+ nav, A+ unlocks, and A+ ids.

1. **One course owns the origin.** `/` redirects to `/start`. The shell, metadata, and package name describe CompTIA A+.
2. **Routes have no academy prefix.** Every href in `PRIMARY_NAV`, `study-path.ts`, `course.ts`, bookmarks, and e2e is an absolute A+ path.
3. **`CoreId` and domain number 0–5 are the content schema,** not an academy-specific profile.
4. **Lesson identity in the URL is a global slug.** The rest of the path is decorative. Slugs are not namespaced.
5. **Unlock constants** `FND-D0`, `C1-D1`, `C2-D1` are written in `initialProgress`, `completeOnboarding`, and `BASE_UNLOCKS`.
6. **`FIRST_LESSON_HREF` is a single global.** Resume, onboarding, restart, and the retired-lesson redirect all import it.
7. **Progress is one singleton row** `id: "local"` whose arrays mix every kind of id, and whose location fields are un-prefixed paths.
8. **The IndexedDB name is `aplus-academy`.** A second academy on the same origin shares that database whether or not the code is ready.
9. **Mastery keys are concept ids** with no academy column. Safe only while ids cannot collide.
10. **Quiz kinds include `core-review`.** The exam page and dashboard speak Core 1 and Core 2.
11. **`verify:content` encodes the 2.1 port list and objective 4.10.** A second academy cannot pass this script by being added to the same arrays without new A+ failures, and it cannot skip the script without losing the placeholder ban.
12. **Lab kinds, diagram names, source groups, and callout kinds** are the A+ set (`windows`, `macos`, `linux`, `technician`, `printer`, `ticket`).
13. **Question factory default source** is `c1-obj-3.0`.
14. **Coverage "Exam Ready"** means "CompTIA-style PBQ plus holdout," which is a poor name for a competency that is not an exam.
15. **Cloud copy in the README and in the Foundation lesson** describes a merge that does not exist. A migration plan that "syncs the server copy" would migrate nothing.

What is already in good shape for reuse:

- Zod schemas for questions and lesson blocks.
- Stable, prefixed ids (`C1-`, `C2-`, `FND-`) that do not need to be rewritten.
- Holdout versus practice as an idea, if the holdout list becomes per-academy data.
- The mastery scheduler, which is already about concept ids rather than CompTIA.
- `LabHost`'s component map.
- TTS as a text-in, audio-out route.
- Light, dark, and system theme, already stored as a device preference.
- The rule that placeholder language fails the build.

## 8. Main risks

1. **A learner's only copy of progress is this browser's IndexedDB.** Route changes are safe. A Dexie upgrade that throws is not: Dexie will refuse to open the database on later visits. The upgrade has to be small, idempotent, and tested against a version-1 fixture. Do not rename the database in the same release that changes routes.
2. **Resume is a stored URL.** After the move, `lastContentHref` and `currentLocation` still contain `/course/...` and `/start`. If those strings are not rewritten to `/a-plus/...`, resume and "continue" send the learner at a redirect (works, extra hop) or, if a new page occupies the old path, at the wrong page. `/` will stop meaning "A+ start" the moment the landing page ships. Stored `/start` must be rewritten. Stored `/` is not a lesson and should become the new landing, not a forced redirect back into A+.
3. **Slug collisions and global lookups** will silently show the wrong lesson once a second catalog is concatenated into `getLessons()`.
4. **Two "next domain" functions** already disagree. A multi-academy path builder should have one successor function per academy, with a test, instead of a third copy.
5. **`verify:content` is global and A+-specific.** Splitting it badly either blocks Electrical content or stops guarding A+.
6. **Documented cloud merge is false.** Do not tell learners that an account preserved their progress. Settings already tells the truth.
7. **E2E and unit tests encode today's paths and the database name.** They are the regression net for "A+ unchanged," and they will fail until they expect `/a-plus` or a redirect. That failure is useful. Do not weaken the assertions to keep them green.
8. **Theme is split across localStorage and Dexie.** A migration that only bumps Dexie will not move the theme, and it does not need to. Per-academy accents must not overwrite the light/dark key.
