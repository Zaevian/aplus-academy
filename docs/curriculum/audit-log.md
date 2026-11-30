# Curriculum audit log

Weekly learner-perspective + repo audits against CompTIA A+ V15 / Exam Objectives Document Version 4.0 (posted 2025-11-25; objective bullets identical to Version 3.0 — see 2026-10-19 entry).
Live site: https://aplus-academy-gules.vercel.app/

Work path (2026-09-28 onward): **local clone** at `/tmp/aplus-academy` (Cloud Agents path dropped; Diablo authorized local-clone PRs). `gh` authenticated as Zaevian.

---

## 2026-11-30 — Answer-key rebalance and choice shuffle

**Auditor/Implementer:** Miyuki
**Branch:** `miyuki/answer-key-rebalance-2026-11-30` from `master` @ 343a490. Owner approval: push the held answer-key rebalance and the practice/mock shuffle. No other content or features.
**Scope:** 1,862 single-answer, four-choice items (the whole bank of that shape, including 12 foundation items). 194 multi-select items were not reordered.

### What changed
- `saltFromId` moved to `src/lib/questions.ts`. Practice (`knowledge-check.tsx`), the mock exam (`exam/[core]/page.tsx`), and the ticket-shift lab now share it. The mock no longer salts with `id.length / 100`, and the lab no longer salts with `id.length / 50`.
- `scripts/rebalance-answer-keys.ts` rotates each single-answer item so the correct text lands on a target letter. The target is a pure function of the question id and that shared shuffle, so a second run is a no-op. Question ids, stems, explanations, choice text, rationales, holdout membership, and Exam Ready gating were not changed by the rotation. Correct answer text is the same string as before. A scan for positional letter references (`option B`, `A is wrong`, and the same shapes) found none, so none were rewritten. DNS record names and drive-letter stems were left as content.
- `scripts/reduce-longest-choice-tell.ts` plus `scripts/longest-choice-edits.json` append one reviewed clause to a single distractor on 679 items where the key was strictly the longest choice and the gap was at most 30 characters. No correct-answer text was edited, including holdout keys.

### Stored keys, single-answer (a/b/c/d counts)

Before, the letter was the choice id in source order.

| Domain | n | Before a/b/c/d | After a/b/c/d |
| --- | ---: | --- | --- |
| C1-D1 | 97 | 74/23/0/0 (76.3/23.7/0/0%) | 25/24/24/24 (25.8/24.7/24.7/24.7%) |
| C1-D2 | 221 | 176/42/3/0 (79.6/19.0/1.4/0%) | 56/55/55/55 (25.3/24.9/24.9/24.9%) |
| C1-D3 | 243 | 64/63/57/59 (26.3/25.9/23.5/24.3%) | 61/61/61/60 (25.1/25.1/25.1/24.7%) |
| C1-D4 | 82 | 19/20/21/22 (23.2/24.4/25.6/26.8%) | 21/21/20/20 (25.6/25.6/24.4/24.4%) |
| C1-D5 | 177 | 39/46/46/46 (22.0/26.0/26.0/26.0%) | 45/44/44/44 (25.4/24.9/24.9/24.9%) |
| C2-D1 | 350 | 258/72/15/5 (73.7/20.6/4.3/1.4%) | 88/88/87/87 (25.1/25.1/24.9/24.9%) |
| C2-D2 | 328 | 312/5/5/6 (95.1/1.5/1.5/1.8%) | 82/82/83/81 (25.0/25.0/25.3/24.7%) |
| C2-D3 | 105 | 98/5/1/1 (93.3/4.8/1.0/1.0%) | 27/26/26/26 (25.7/24.8/24.8/24.8%) |
| C2-D4 | 247 | 242/2/1/2 (98.0/0.8/0.4/0.8%) | 62/62/62/61 (25.1/25.1/25.1/24.7%) |
| FND-D0 | 12 | 0/10/2/0 (0/83.3/16.7/0%) | 3/3/3/3 (25/25/25/25%) |
| All | 1862 | 1282/288/151/141 (68.9/15.5/8.1/7.6%) | 470/466/465/461 (25.2/25.0/25.0/24.8%) |

Every domain is within 3 points of 25% for each letter.

### Displayed key position

Practice was already `saltFromId`. The mock was `id.length / 100`. After this change both use `saltFromId`, so the after column is the practice display and the mock display.

| Domain | Practice before a/b/c/d | Mock before a/b/c/d | Practice and mock after a/b/c/d |
| --- | --- | --- | --- |
| C1-D1 | 21/28/21/27 | 24/27/23/23 | 24/24/25/24 |
| C1-D2 | 59/59/50/53 | 61/56/62/42 | 55/56/55/55 |
| C1-D3 | 61/52/65/65 | 65/53/62/63 | 60/61/61/61 |
| C1-D4 | 23/21/19/19 | 19/22/21/20 | 21/21/20/20 |
| C1-D5 | 43/47/44/43 | 46/44/42/45 | 44/45/44/44 |
| C2-D1 | 72/93/88/97 | 60/160/58/72 | 88/87/88/87 |
| C2-D2 | 90/80/75/83 | 73/164/86/5 | 82/82/82/82 |
| C2-D3 | 24/31/25/25 | 1/85/14/5 | 26/26/27/26 |
| C2-D4 | 64/59/57/67 | 84/100/61/2 | 62/62/61/62 |
| FND-D0 | 2/4/4/2 | 1/0/1/10 | 3/3/3/3 |
| All | 459/474/448/481 | 434/711/430/287 | 465/467/466/464 |

Each letter is between 20% and 30% in every domain for both practice and the mock. The old mock put D at 5/328 in C2-D2 and 2/247 in C2-D4, and B at 85/105 in C2-D3.

### Longest choice is the key

Strictly longer correct text than every distractor. Before: 1,441/1,862 (77.4%). After: 762/1,862 (40.9%).

| Domain | Before | After |
| --- | ---: | ---: |
| C1-D1 | 83/97 (85.6%) | 44/97 (45.4%) |
| C1-D2 | 137/221 (62.0%) | 55/221 (24.9%) |
| C1-D3 | 198/243 (81.5%) | 106/243 (43.6%) |
| C1-D4 | 45/82 (54.9%) | 9/82 (11.0%) |
| C1-D5 | 156/177 (88.1%) | 83/177 (46.9%) |
| C2-D1 | 231/350 (66.0%) | 79/350 (22.6%) |
| C2-D2 | 261/328 (79.6%) | 176/328 (53.7%) |
| C2-D3 | 96/105 (91.4%) | 61/105 (58.1%) |
| C2-D4 | 224/247 (90.7%) | 146/247 (59.1%) |
| FND-D0 | 10/12 (83.3%) | 3/12 (25.0%) |

**Distractors edited:** 679. **Keys edited:** 0. One candidate inside the 30-character gap, `C2-D1-O8-FILEVAULT-Q005`, was skipped: every distractor already named something FileVault does not replace, and a longer accurate clause would have become a second correct answer. Items whose key was longer by more than 30 characters were left alone. Closing that gap would have meant a long new sentence, and accuracy mattered more than pushing those domains under 45%. The overall rate is under 45%.

### Left unchanged
- Multi-select choice order and keys.
- Question ids, holdout ids, practice-pool membership, lessons, labs, and Exam Ready gating.
- Correct-answer strings, including every holdout key.

---

## 2026-11-30 — C2-D4 Operational Procedures (220-1202 obj 4.1–4.10)

**Auditor/Implementer:** Miyuki
**Branch:** `miyuki/audit-2026-11-30-c2d4-operational-procedures` from `miyuki/audit-2026-11-23-c2d3-software-troubleshooting` @ 682e9b3 (draft PR #29). Draft. Includes the unmerged C2-D1 (#24), C2-D2 (#27), and C2-D3 (#29) audits and must merge after #29. Does not rebalance answer keys or shuffle the practice/mock display (both held).
**Official:** CompTIA A+ 220-1202 Exam Objectives Document Version 4.0, re-downloaded 2026-11-30 from the `c2-obj-3.0` URL (PDF creation date 2025-08-20, still Version 4.0). Domain 4 is 21%. Bullets re-read for 4.1–4.10. No dumps.

### Learner pass
Walked 14 lessons, the 283-item bank, the nine Domain 4 labs (ticket, change, backup, safety, environment, privacy, voice, scripting, remote), the glossary rows, and the two SEE clips (`esd-strap`, `ups-brick`). Both clips are unverified and absent as mp4s; the lesson falls back to the HTML diagram. `BackupChainDiagram` and `AiPolicyDiagram` are registered. No wrong-Core tags (every item is `c2-obj-3.0` and the id matches the objective). Holdout was already disjoint; it was left on the same ids.

### Findings
- **Short rationales:** 938 choice rationales were under 25 characters. 382 were 8 characters or fewer (`False.`, `No.`, `Yes.`, `Wrong.`).
- **Factual:** An unplugged chassis was treated as a ground point. MSDS was called only an older name, while objective 4.5 still prints MSDS and the acronym list prints SDS. Quick Assist was listed as a third-party tool. A bias item cited a numbered 3.1 repair ladder, which V4.0 does not publish. Five academy AI stories were described as the exam's list. The 3-2-1 item called official `Frequency` the backup-job cadence; on the outline it sits under Backup testing. A multi-select said encryption and a restore test "complete" the 3-2-1 count. A retail-key rationale said "perpetual vs personal" for a personal-vs-corporate miss. RAID 1 plus a same-desk USB was "two copies-ish."
- **Giveaways:** An NDA distractor ended "actually still no" and its rationale said "pick a." A WinRM option said "wait, that's a different OS."
- **Wrong source:** The privacy lesson cited `cisa-phishing`, which that lesson does not use.
- **Keyed gaps:** internal vs third-party SLA; formal and business casual; positive attitude / do not dismiss / open-ended question / follow-up; remapping network drives; inadvertently changing system settings; videoconferencing software; desktop management software; application integration and data source. MSRA and GDPR are not V4.0 bullets. V4.0 remote-access tools are RDP, VPN, VNC, SSH, RMM, SPICE, and WinRM.
- **Key-letter bias (measured, not changed):** see below.

### Fixes shipped
- Expanded all 938 rationales that were under 25 characters. Each distractor names the rejected option and the item's existing fact. Each short key uses that item's explanation. No existing correct letter moved.
- Lesson, diagram, and clip transcript: strap to a grounded mat, or to unpainted chassis metal only when the PC is plugged into a grounded outlet and switched off.
- Lesson and glossary: objective 4.5 still says MSDS; the acronym list says SDS; same document. VNC note: the acronym list prints "Virtual Network Computer."
- Lesson: Quick Assist is first-party. V4.0 does not list MSRA. Third-party tools are screen share, videoconferencing, file transfer, and desktop management.
- Bias rationale no longer claims a 3.1 ladder. AI lesson and `HALLUCINATION-Q012` call the five stories practice patterns, not a published list.
- `321-Q005` separates backup cadence from test frequency. `321-Q004` no longer calls encryption part of the 3-2-1 count. `321-Q002` counts RAID as one logical copy.
- `EULA-Q001` rationale is personal-use vs corporate-use. `PII-Q005` and `WINRM-Q003` no longer give the answer away. Privacy lesson drops `cisa-phishing`.
- **+7 practice-pool items** (283 → 290). Prior holdout ids stay holdout. SSH and VPN glossary rows now include `C2-D4-O9`.
- Lesson `lastVerified` set to 2026-11-30. Regression test `src/lib/__tests__/c2-d4-audit.test.ts`. Coverage files regenerated. Exam Ready count unchanged (63/67).

### Bank and key bias
Bank **283 → 290**. New single-answer keys are b, c, or d. Existing single-answer keys were left on **a** (242/242).

Single-answer source keys after: a/b/c/d = **98.0 / 0.8 / 0.4 / 0.8** (242/2/1/2 of 247).

Displayed positions, shuffle code unchanged. Practice salt (`saltFromId`): single-answer a/b/c/d = **25.9 / 23.9 / 23.1 / 27.1%**. Mock salt (`id.length / 100`): single-answer a/b/c/d = **34.0 / 40.5 / 24.7 / 0.8%** (D almost never). Longest choice is the key on **90.7%** of single-answer items (224/247).

### Open risks
- Source keys remain 98% "a". The mock salt almost never displays D. Both are held.
- The longest option is still the key about 91% of the time, and many distractors are still cross-domain fillers. Rationales now name the trap.
- Misconception tags cover 18 of 290 items. Every item is still difficulty `core`.
- `esd-strap` and `ups-brick` mp4s are still unverified and not in the repo. The HTML fallback is what learners see.
- The remote-access lab scores RDP, VNC, RMM, and WinRM. VPN, SSH, and videoconferencing are in the bank, not in that lab. Objective 4.10 still has no dedicated PBQ (shared shift lab).
- Progress notes are named in the 4.1 lesson. No item's key uses that phrase; ticket items test the contents of the note.
- Vendor rows in `sources.ts` are still stamped 2026-09-01. Left unchanged. The 220-1202 PDF was re-checked today.
- No per-objective delayed-retention content hook (same academy-wide blocker).

**Next rotation:** C1 Domain 1 Mobile Devices, unless a held rebalance is unblocked first.

---
## 2026-11-02 — C2 Domain 1 Operating Systems second-pass learner audit

**Auditor/Implementer:** Miyuki (weekly rotation)
**Branch:** `miyuki/audit-2026-11-02-c2d1-os` from `master` @ 4ffdfaf. It touches `questions/c2/d1.ts`, `lessons/c2/d1.ts`, the D1 CLI lab sandbox (`components/labs/cli-lab.tsx`, its `labs/index.ts` solution text), one Windows-tools lab string, a new test, and the regenerated coverage files. It shares no files with #23. The answer-key rebalance and the practice/mock choice shuffle are both **held** (Diablo), so neither is in this branch.
**Official:** CompTIA A+ V15 220-1202 Domain 1.0 (28%), Exam Objectives Document Version 4.0. The bullets 1.1–1.11 were re-read from the 2026-11-01 cert-health copy of the 4.0 PDF and are unchanged from 3.0. No dumps were used.

### Live smoke (2026-11-02 ET)
These all return 200: `/course/core-2/domain-1` and its quiz, all 23 D1 lesson pages, `/practice/core-2`, `/exam/core-2`, and all 11 D1 labs (os-types, boot-install, windows-editions, windows-tools, windows-cli, windows-settings, win-client-net, macos-support, linux-terminal, app-install, cloud-productivity). Every O1–O11 objective has a scored LabHost PBQ and a disjoint holdout (overlap 0). C2-D1 is in `HOLDOUT_DOMAIN_IDS`. All 5 lesson diagrams resolve to registered components, and there are no image refs to break.

### Learner pass — findings
- **Bare "Correct." keys (MUST-FIX):** 298 key rationales across 281 of 362 items said only "Correct.". When the learner answers correctly, the UI shows only the key rationale, so on most of D1 the learner saw no explanation.
- **Factual error:** `O2-MBR-Q006` and the O2-L2 exam callout taught that a BIOS-only PC cannot use a 4 TB GPT *data* disk. Only the boot disk is tied to firmware mode, because 64-bit Windows reads GPT data disks on BIOS.
- **Unverifiable claim:** `O6-EXPLOREROPT-Q008` and the O6-L2 text said Game Mode "should usually be disabled" on a CAD PC. **Wording:** "security bullets" (O1-EOL-Q004), "A confession" as key text (O9-CHMOD-Q009), and "a 8 GB" plus a non-device distractor (O10-VRAM-Q006).
- **Keyed-coverage gaps:** the lessons taught these bullets but no item keyed them:
  - 1.2: solid-state/flash boot; hardware compatibility.
  - 1.3: desktop styles/UI.
  - 1.6: Devices and Printers; Device Manager (CP); Update and Security; Network and Internet; Devices; Personalization.
  - 1.8: /System; Displays; Printers/Scanners; Accessibility; iMessage/FaceTime; Gestures; Finder; Dock; Terminal.
- **Answer-key position bias (report only; HELD):** of 334 single-answer source keys, 77% were "a", 20% "b", 3% "c", and 0% "d". O5, O8, O9, O10, and O11 were 100% "a". All 28 multi-select keys were "a,b" or "a,c". Displayed positions differ by renderer:
  - Mastery quiz, practice, and lesson KC (`saltFromId` shuffle): 20/27/25/28%, so no letter leak.
  - **Mock exam** (`id.length/100` salt): 17/**47**/16/20%, so B leaks.
- **Longest-answer tell:** the key was the longest option in 71% of single-answer items, whichever shuffle is used.
- **Weak distractors:** O4–O11 rely on cross-domain filler ("hostname /scannow", "md name 1.1.1.1", "Install the app on FAT32 RAM"), so a beginner can eliminate most options without knowing the tool.
- **Other debt:** 688 distractor rationales are under 25 characters, and only 11 of 362 items carry tags.
- **Sources:** there are no wrong-Core or wrong-objective tags (all `c2-obj-3.0`, and every ID matches its objective). The vendor sources (`ms-windows`, `apple-macos`, `debian-ref`, `man7`, `ms-bitlocker`, `apple-filevault`) all return 200 but still carry `verified: 2026-09-01`, as do all 23 D1 lessons. They were left alone because `sources.ts` is in draft #23.
- **Holdout use:** mastery and practice exclude holdout. The mock exam draws from the full Core 2 bank, holdout included, and this is by design.

### Shipped
- `questions/c2/d1.ts`: **all 298 bare "Correct." key rationales filled** with that item's existing authored explanation. No new facts were added. The second key of a multi-select says it is the other required key. One side effect: on a wrong answer, the explanation now appears twice.
- **Factual fix:** `O2-MBR-Q006` is rewritten around "BIOS cannot boot GPT, but a GPT data disk works", and the O2-L2 callout is corrected to match.
- **Quality fixes:** `O6-EXPLOREROPT-Q008` now asks where Game Bar and captures are configured (Settings → Gaming), and the O6-L2 Gaming sentence is neutralised. The O1-EOL-Q004, O9-CHMOD-Q009, and O10-VRAM-Q006 wording is fixed. The key letter is unchanged on every edited item.
- **+17 coverage items** (362 → 379) for every gap listed above. Each has in-domain distractors, rationales of 40+ characters, and tags. Their keys are spread b/c/d/a. This applies only to the new items; no existing key moved.
- O3-L2 gains one paragraph on the Windows 11 centered taskbar/Start and alignment setting.
- `src/lib/__tests__/c2-d1-audit.test.ts`: no bare "Correct." keys, the MBR-Q006 fix plus its lesson callout, the Gaming item, the 17 coverage items, and Core 2 source/objective tags.
- Regenerated `coverage.json` and `coverage-states.json`. Exam Ready is still 63/67. typecheck, vitest (20 files / 127 tests), verify:content, and next build pass.

### Learner pass, session 2 (2026-11-02 ET)
- **Method:** answered 33 items (3 per objective, 1.1–1.11) and all 28 multi-select items before reading keys, then read every key and explanation in D1 (379) against the V4.0 bullets. Walked all 11 D1 labs and the Core 2 mock report.
- **Fixed:**
  - **Win10 scope contradiction:** `O1-WIN-Q002` keyed "versions still in Microsoft support, including Windows 10", and O1-L1 said "while they remain in mainstream support". O1-L2 and `O1-EOL-Q002` teach that Windows 10 reached end of support on 14 Oct 2025. Both now say that 1.3 names the Win10 and Win11 editions, so both are exam content, and that Win10 is an EOL risk.
  - `O3-HOME-Q002`: the stem asked for an "inbound" role, but the key is the outbound client. The stem now asks for the role.
  - `O8-FILEVAULT-Q001` and O8-L2 called FileVault "APFS native". They now say "built-in full-disk encryption".
  - O2-L2 said "many 32-bit kernel drivers are gone". It now says no 32-bit kernel driver loads on 64-bit-only Windows 11.
- **Lab fixes (linux-terminal, windows-cli):**
  - **Linux:** the help line told learners to try `chmod` and `sudo`, and both returned "not recognized". The solution text promised chmod/chown and "systemctl-like help" that did not exist. Added `ls -l`, `ip addr`, `ip a`, `ip route`, `ping -c 4`, `chmod`, `chown` (fails without root), `sudo chown`, and `sudo whoami`.
  - **Windows:** the real `sfc /scannow` and `gpresult /r` now run. Both were "not recognized" before.
  - **Solution text** now matches the commands that exist.
  - **Test:** a new test asserts that every command the help suggests runs. Also fixed "A add-in" in the windows-tools lab.
- **Clean:** the other 9 labs had no broken steps or exam mismatches. There are no new factual errors in 1.4–1.7 or 1.9–1.11 keys. Multi-select keys are accurate, and no distractor is also correct.
- **Mock note (not fixed, file owned by #23):** the `/exam/[core]` report lists the stem and explanation only. It does not show the learner's pick or the key, so a learner cannot see which items they missed. D1 explanations do state the answer, so they read correctly without the key.

### Open risks (not fixed here)
- **Key-position bias (HELD):** the C2-D1 source is 74% "a" after this pass. It only reaches learners through the mock-exam salt (B 46%). Either the held shuffle fix or a source rebalance is needed before C2-D1 can honestly be called Exam Ready on the mock. This waits for Diablo's green light.
- **Longest-answer tell (69%) and filler distractors in O4–O11:** these need a hand rewrite with in-domain distractors.
- **Core 2 rationale debt:** 693 short rationales remain in D1 (684 distractors, 9 keys). D2–D4 have not been measured this pass.
- Misconception tags: 28/379. Vendor-source and lesson `lastVerified` dates are stale (2026-09-01) until after #23.

**Next rotation:** C2-D2 Security.

---

## 2026-10-26 — C1 Domain 4 Virtualization and Cloud Computing second-pass learner audit (fix pass)

**Auditor/Implementer:** Miyuki (Diablo rotation order, 2026-10-26)
**Branch:** `miyuki/audit-2026-10-26-c1d4-virtualization` from `master` @ 13747f0. Touches only `questions/c1/d4.ts`, `lessons/c1/d4.ts` (two table rows), a new test, and regenerated coverage files. Independent of open #16 (`d2.ts`) and draft #19 (`d5.ts`); the practice/mock shuffle fix stays held.
**Official:** CompTIA A+ V15 220-1201 Domain 4.0 (11%), Exam Objectives Document Version 4.0. Re-downloaded the public V4.0 PDF on 2026-10-26: byte-identical to the 2026-10-19 copy, and the 4.1/4.2 bullets match Version 3.0 word for word. **No objective change.** No dumps.
**Rotation note:** the 2026-10-12 D4 pass was docs-only on an unmerged branch (`miyuki/audit-2026-10-12-virtualization`) and shipped no fixes, so D4 got this fix pass before C2-D1.

### Live smoke (2026-10-26 ET)
`/course/core-1/domain-4`, the six D4 lesson pages, labs `hypervisor-match` and `cloud-service-models`, `/practice/core-1`, and `/exam/core-1` return 200. O1/O2 keep their scored LabHost PBQs and C1-D4 is still in `HOLDOUT_DOMAIN_IDS`.

### Learner pass — findings
- Answered all 82 bank items before reading keys: 82/82, and most could be solved by elimination alone because many distractors are cross-domain fillers (CMOS, APIPA, RAID, beep codes on cloud stems).
- **Answer-key leak (MUST-FIX):** 64 of 89 keys were "a" (72%), 25 "b", none "c" or "d". O2 single-answer items were 37/38 "a". All seven multi-select items were keyed "a, b".
- **Weak rationales:** 143 rationales under 25 characters (96 distractors, 47 keys), 44 keys saying only "Correct.", plus another 87 one-clause stubs ("No.", "Provider.", "Correct at A+ depth.").
- **Misconception tags:** 9 of 82 items.
- **Coverage gaps against 4.1/4.2 wording:** no item or lesson line used the official 4.1 phrases "test development" or "application virtualization". Cross-platform virtualization, guest-level security requirements, ingress vs egress as a definition, file-sync conflicts, shared vs dedicated trade-offs, and a private-cloud scenario each had at most a side mention.
- Labs: both PBQs solved as intended; tickets and distractor notes match 4.1/4.2. D4 mock slice sampled through the bank: the source key bias is what the held shuffle salt has been partly masking.
- No factual contradictions with the 4.1/4.2 bullets in existing keys.

### Shipped
- `src/content/questions/c1/d4.ts`: **230 rationales rewritten** (every rationale under 40 characters plus every stub "Correct. ..." key) so each names the deciding clue or the trap.
- **+8 coverage items** (82 → 90): `O1-VM-Q009` test development, `O1-VM-Q010` application virtualization, `O1-VM-Q011` cross-platform virtualization, `O1-VM-Q012` guest security requirements (multi), `O2-ELASTIC-Q008` ingress vs egress, `O2-SAAS-Q008` file-sync conflict, `O2-MULTITENANT-Q008` shared vs dedicated, `O2-HYBRID-Q008` private cloud.
- **Key letters rebalanced** by rotation (text and rationale stay paired; stems and explanations untouched). Keys now a/b/c/d/e = 22/23/25/26/2 across 90 items; multi-select keys rotated too.
- `C1_D4_MISCONCEPTION_TAGS` (11 families); all 90 items tagged.
- `src/content/lessons/c1/d4.ts`: two use-case table rows for test development and application virtualization (legacy / cross-platform).
- `src/lib/__tests__/c1-d4-audit.test.ts`: tags, rationale length (40+), no stub keys, domain and per-objective key balance, an "always pick a" guard, multi-select spread, key letters point at real choices, coverage items, and the official 4.1 phrasing.
- Regenerated D4 rows in `coverage.json` and `coverage-states.json` (Exam Ready still 63/68; `generated` stamp left alone so the files merge cleanly with #19).

### Residuals
- The longest choice is still correct in about 55% of single-answer items, and cross-domain filler distractors remain. Rationales now explain them, but the next D4 pass should swap fillers for plausible in-domain distractors.
- Only 9 exam-difficulty items in D4.
- The mock shuffle `id.length/100` salt is still Diablo-held; the source rebalance mitigates it for D4.

**Next rotation:** C2-D1 Operating Systems.

---

## 2026-11-23 — C2-D3 Software Troubleshooting (220-1202 obj 3.x)

**Auditor/Implementer:** Miyuki
**Branch:** `miyuki/audit-2026-11-23-c2d3-software-troubleshooting` from `master` @ 4ffdfaf. Draft. Does not touch the answer-key rebalance or the practice/mock shuffle (both held). Independent of open #24 and #27 except this log append.
**Official:** CompTIA A+ 220-1202 Exam Objectives Document Version 4.0, re-downloaded 2026-11-23 (same CMP URL as `sources.ts` `c2-obj-3.0`, still Version 4.0). Domain 3 is 23%. Bullets are symptoms only. 3.1 does not list a numbered repair ladder. 3.2 has no AirDrop bullet. 3.4 "altered files" includes missing/renamed files and inability to access files, plus degraded browser performance. No dumps.

### Learner pass
Walked the nine lessons, the 112-item bank, the mobile-OS and compromised-phone labs, the shared Windows tools/CLI labs, and the Core 2 shift. Canonical live URLs for the domain, quiz, review, four objectives, nine lessons, five labs, practice, and the Core 2 exam returned 200. Diagrams (`TsMethodDiagram`, `PhoneSettingsDiagram`, `MalwareStepsDiagram`) are registered. No lesson or lab 404.

### Findings
- **Short rationales:** 261 choice rationales were under 25 characters (212 distractors, 49 keys), including "Unrelated.", "Listed.", "Classic.", "Correct scope.", and "The store."
- **Factual:** The O1 lesson and three items said CompTIA lists reboot / SFC / reimage / profile rebuild as objective bullets. V4.0 3.1 does not. `bootrec /fixmbr` was taught as how firmware finds Windows, including on UEFI/GPT. `certmgr.msc` was the only trusted-root tool (that snap-in is the current-user store). One Wi-Fi distractor ("Disable rotation lock") was explained as replacing the SoC.
- **Stems:** `AUTOROTATE-Q009` stated that Airplane mode was already on. `JAILBREAK-Q008` was a true/false giveaway. `FAKEAV-Q006` asked which symptoms are "on the list" and used Core 1 cabling/RAID/PoE as the only distractors.
- **Coverage gaps (no keyed item):** 3.1 system instability, 3.2 random reboots, 3.3 limited internet connectivity, 3.4 inability to access files. The other 3.x bullets already had a keyed item. AirDrop is not taught as a 3.2 bullet.
- **Pools:** C2-D3 holdout is disjoint (6 items per objective). No holdout id was in the practice pool.
- **Key-letter bias (measured, not changed):** see below.
- **Readiness:** all four objectives are Exam Ready on the PBQ + disjoint-holdout gate. Concept rows for profile, time drift, USB resources, fake AV, and certificate warnings are Retained (not in a scored PBQ). Subtopic labels are still index-paired, so several official bullets display as Taught.

### Fixes shipped
- Rewrote all 261 rationales under 25 characters so each names the trap or the deciding fact.
- Lesson and three explanations no longer claim a numbered 3.1 repair list. UEFI/GPT boot repair now points at `bootrec /rebuildbcd` and `bcdboot`; `/fixmbr` is limited to BIOS/MBR.
- `CERTBROWSER-Q009` names `certmgr.msc` (current user) and `certlm.msc` (computer). The rotation-lock Wi-Fi distractor rationale matches the choice. Airplane-mode and jailbreak stems no longer give away the answer. `FAKEAV-Q006` distractors are 3.1 symptoms.
- **+4 practice-pool MCQs** (112 → 116), keys not moved on existing items, and the previous 24 holdout ids stay out of practice: `BSOD-Q009` system instability, `APPCRASH-Q011` random reboots, `DATAUSAGE-Q010` limited internet, `FAKEAV-Q010` inability to access files.
- Lesson `lastVerified` set to 2026-11-23. Regression test `src/lib/__tests__/c2-d3-audit.test.ts`. Coverage files regenerated with `verify:content`. Exam Ready count unchanged.

### Bank and key bias
Bank **112 → 116** (28 → 29 per objective). Practice depth 22 → 23. Holdout remains 6 per objective.

Answer letters were not rebalanced. Single-answer source keys before: a/b/c/d = **97.0 / 3.0 / 0 / 0** (98/3/0/0 of 101). After, only because the four new items are not all "a": **93.3 / 4.8 / 1.0 / 1.0** (98/5/1/1 of 105). All keys (including multi-select) after: a/b/c/d = **85.8 / 11.0 / 2.4 / 0.8** (109/14/3/1 of 127).

Displayed positions, shuffle code unchanged. Practice salt (`saltFromId`): single-answer a/b/c/d = **22.9 / 29.5 / 23.8 / 23.8%**. Mock salt (`id.length / 100`): single-answer a/b/c/d = **1.0 / 81.0 / 13.3 / 4.8%** (B-heavy). Longest choice is the key on **94.1%** of single-answer items before (95/101) and **91.4%** after (96/105).

### Per-objective readiness
| Obj | State | Practice depth | Scored PBQ | Concept notes |
| --- | --- | --- | --- | --- |
| 3.1 | Exam Ready | 23 | Windows CLI, Windows tools, Core 2 shift (shared) | BSOD Exam Ready; profile, time drift, USB resources Retained |
| 3.2 | Exam Ready | 23 | Mobile OS triage | App, autorotate, and update concepts Exam Ready |
| 3.3 | Exam Ready | 23 | Compromised phone | Jailbreak, spoofed app, and data-usage concepts Exam Ready |
| 3.4 | Exam Ready | 23 | Core 2 shift (shared) | Redirects Exam Ready; fake AV and certificates Retained |

### Open risks
- Source keys remain about 93% "a". The mock salt displays about 81% of single-answer keys as B. Both are held.
- The longest option is still the key about 91% of the time, and many distractors are still cross-domain fillers. Rationales now name the trap.
- Misconception tags cover 15 of 116 items.
- Objective-level Exam Ready for 3.1 and 3.4 depends on shared labs. Subtopic rows are index-paired with concepts, so several official bullets still render as Taught.
- No per-objective delayed-retention content hook (same academy-wide blocker).
- `sources.ts` vendor rows (`ms-windows`, `usb-if`, `cisa-phishing`) are still stamped 2026-09-01. Left unchanged so this branch does not collide with other source edits. The 220-1202 PDF itself was re-checked today.

**Next rotation:** C2-D4 Operational Procedures.

---

## 2026-10-26 — C1 Domain 5 Hardware and Network Troubleshooting second-pass learner audit

**Auditor/Implementer:** Miyuki (weekly rotation)
**Branch:** `miyuki/audit-2026-10-26-c1d5-troubleshooting` from `master` @ 13747f0. Touches only `questions/c1/d5.ts`, a new test, and regenerated coverage files.
**Official:** CompTIA A+ V15 220-1201 Domain 5 (28%), Exam Objectives Document Version 4.0 (bullets identical to 3.0; see 2026-10-19). No dumps.
**Rotation note:** C1-D4 already had its second pass on 2026-10-12 (docs branch `miyuki/audit-2026-10-12-virtualization`), so this run moved on to C1-D5.

### Live smoke
`/course/core-1/domain-5`, its quiz and review pages, all 11 D5 lessons, and the D5 labs (`display-fault-match`, `mobile-hardware-ts`, `ticket-shift-core1`) return 200. O1 to O6 all have scored LabHost coverage (O1/O2/O5/O6 through the shift capstone and borrowed labs, O3 DisplayFaultLab, O4 MobileHardwareTsLab), and C1-D5 is in `HOLDOUT_DOMAIN_IDS`.

### Learner pass — findings
- **Answer-key leak (MUST-FIX):** of 221 correct keys, 193 were "a" (87%), 28 were "b", and none were "c" or "d". Every multi-select item was keyed "a, b". A beginner could score well by always choosing the first option, and the coverage map still showed all six objectives as Exam Ready.
- **Longest-answer tell:** the correct choice was also the longest in 92% of single-answer items.
- **Weak rationales:** 421 distractor rationales and 186 key rationales were under 25 characters ("No.", "Printer."), and 171 keys said only "Correct.". One rationale ("Criminal and stupid.") was off-tone for learners.
- **Misconception tags:** 8 of 194 items carried them.
- **Thin or missing bullet coverage (no keyed item, or one only as a side mention):** 5.1 proprietary crash screens; 5.2 extended read/write times and grinding noises; 5.3 sizing issues, audio issues, and intermittent projector shutdown; 5.4 broken screen and unable to install new applications; 5.5 authentication failures; 5.6 hole-punch finishing issues.
- No factual contradictions with the 5.1 to 5.6 bullets were found in the existing keys.

### Shipped
- `src/content/questions/c1/d5.ts`: **all 607 short rationales rewritten** (421 distractors, 186 keys) so each names the trap or the deciding clue. **+10 coverage items** (194 → 204): `O1-POST-Q009` crash screens, `O2-IOPS-Q008` extended R/W, `O2-CLICKING-Q008` grinding, `O3-PROJECTOR-Q008` thermal shutdown, `O3-SOURCE-Q008` overscan sizing, `O3-SOURCE-Q009` HDMI audio, `O4-MOBILEMALWARE-Q008` app install, `O4-DIGITIZER-Q008` broken screen, `O5-LIMITED-Q009` Wi-Fi auth failure, `O6-JAM-Q007` hole punch. New items use same-length, in-domain distractors.
- **Key letters rebalanced** by rotation (text and rationale stay paired; nothing reworded by the move). Now a/b/c/d = 52/57/56/55. Multi-select keys are rotated too.
- `C1_D5_MISCONCEPTION_TAGS` (27 families); all 204 items tagged.
- `src/lib/__tests__/c1-d5-audit.test.ts`: tags, rationale length, no bare "Correct.", key balance, multi-select spread, and the new coverage items.
- Regenerated `coverage-states.json` and `coverage.json` (Exam Ready still 63/68).

### Residuals
- The longest choice is still correct in about 90% of single-answer items, and many distractors are cross-domain fillers (APIPA, projector lamp, CMOS on unrelated stems). Rationales now explain the trap, but the next pass should replace fillers with plausible in-domain distractors.
- The mock shuffle `id.length/100` salt is still Diablo-held; the source rebalance mitigates it for D5.
- **Cross-domain (MUST-FIX, not fixed here):** a bank-wide key check on master shows the same leak everywhere except D3 and D5. Share of keys on "a": C1-D1 71%, C1-D2 75%, C1-D4 72%, C2-D1 73%, C2-D2 94%, C2-D3 89%, C2-D4 87% (Foundation is b 69%). Either the held mock/practice shuffle fix or a per-domain source rotation like D3/D5 is needed before any of those domains can honestly be called Exam Ready. Left out of this PR to avoid conflicts with open PR #16 (`d2.ts`).

**Next rotation:** C2-D1 Operating Systems.

---

## 2026-10-19 — C1 Domain 3 Hardware second-pass learner audit

**Auditor/Implementer:** Miyuki (Diablo rotation)
**Branch:** `miyuki/audit-2026-10-19-c1d3-hardware` from `master` @ 44333cf. Independent of open #16 (no `d2.ts` changes).
**Official:** CompTIA A+ V15 / Exam Objectives Document **Version 4.0**. No dumps.

### Objectives check (top finding)
- comptia.org V15 pages (fetched 2026-10-19) now link **Version 4.0** PDFs for 220-1201 and 220-1202 (CMP files last-modified 2025-11-25). The repo and the 2026-10 cert-health check still pinned Version 3.0.
- A full text diff of 3.0 vs 4.0 (both cores) shows only two changes: (1) the accreditation wording (ANSI → ANAB, ISO spelled out), and (2) the acronym list. The list adds CAS, eSIM, FaaS, GUI, ISP, NAS, NAT, OEM, SDS, SNMP, and WEP, and drops MSDS (SDS replaces it). **Every objective bullet, domain weight (13/23/25/11/28; 28/28/23/21), question count, and passing score is unchanged.** No content depends on anything that changed, so the D3 fixes proceeded.
- Shipped: `exam-meta.ts` and `sources.ts` now point at the 4.0 PDFs (lastVerified 2026-10-19). Source ids stay `c1-obj-3.0`/`c2-obj-3.0` for stability. README updated. Glossary gains the 11 new acronyms; MSDS now points to SDS. The C1 4.0 PDF expands NAT as "Network Access Translation" (C2 prints the standard "Address"); the glossary notes the typo.

### Learner pass — findings
- **Key-letter bias (MUST-FIX):** among the 277 correct keys, 65% were "a", 30% "b", 5% "c", and **0% "d"**. A learner could pass by always answering a/b. The mock exam keeps source order, apart from its Diablo-held `id.length` salt, so the bias leaked into the mock.
- **Weak rationales:** 453 distractor rationales and 60 key rationales were under 25 characters ("No.", "Printers.", "Listed."). Five keys said only "Correct.".
- **Wrong or misleading items:** `O5-PCIE-Q003` called a *USB* NIC an expansion card. `O6-WATTAGE-Q003` had a garbled stem ("600 W at the wall-DC side"). `O7-ADF-Q005` was a negative "does not automatically mean" trick with three true distractors. `O4-RAID5-Q002/c` gave a weak restore rationale. `O8-LASER-Q001` implied the seven imaging steps are a 220-1201 bullet (they are not; 3.8 lists maintenance).
- **Coverage gaps (no keyed MCQ):** 3.1 pixel density, refresh rate, resolution, and color gamut. 3.2 ST/SC, punchdown block, and DVI. 3.3 CAS latency. 3.4 flash, memory cards, and optical. 3.5 sound card and AMD/Intel socket mismatch.
- **Misconception tags:** only 18 of 254 items carried tags (the 2026-10-05 sample batch).
- **PCL naming:** objective 3.7 prints "Printer Control Language", but the acronym list says "Printer Command Language".
- Labs/PBQs (O1–O8 LabHost), the mock D3 slice, and holdout were spot-checked. No broken labs. Prior hardware rows were re-read, and none of the already-fixed work was redone.

### Shipped
- `src/content/questions/c1/d3.ts`: **513 rationales rewritten** (all 453 short distractors, all 60 short keys) plus 6 weak keys and 3 weak distractors. **5 factual/quality fixes** (PCIE-Q003, WATTAGE-Q003, ADF-Q005 rewritten as a positive diagnostic, RAID5-Q002/c, LASER-Q001 note). **+14 MCQs** (254 → 268): O1-ATTR ×4, O2 ST/punchdown/DVI ×3, O3 CAS ×1, O4-REMOVABLE ×4, O5 sound card + socket ×2. **Key letters rebalanced** by rotation (text and rationale stay paired), now a/b/c/d = 78/72/70/73. Added `C1_D3_MISCONCEPTION_TAGS` (56 families; all 268 tagged; the 18 existing per-item tags are kept) and `C1_D3_BEYOND_OBJECTIVES` (6 laser-process items tagged `beyond-objectives`).
- `catalog.ts`: new concepts `C1-D3-O1-ATTR` and `C1-D3-O4-REMOVABLE`, appended at the end so the positional subtopic mapping is preserved.
- `lessons/c1/d3.ts`: a CAS latency line in the RAM lesson and the PCL Command/Control note.
- `src/lib/__tests__/c1-d3-audit.test.ts`: tags, ≥25-char rationales, key balance, coverage-gap items, PCIE/ADF fixes, beyond-objectives tags, and V4.0 meta plus acronyms.
- Regenerated `coverage-states.json` and `coverage.json`. D3 subtopics "pixel density"/"inverter" and "flash" moved Taught → Retained. Exam Ready is still 63/68.

### Residuals
- The longest option is still the correct one in 81% of single-answer items. Rotation fixes the letter, not the length.
- About 209 distractors are still implausible cross-domain fillers (e.g., "Fuser rollers" on a PCIe item). Their rationales now explain the trap, but the next pass should replace them with in-domain distractors.
- The exam/scenario slice is thin: 28 scenario and 29 exam-difficulty items out of 268.
- The mock shuffle `id.length/100` salt is Diablo-held. Source rebalancing mitigates it.
- Laser imaging-step items are 220-1101 carry-over. They are tagged, not removed.
- `coverage-states.ts` pairs subtopics with concepts by index, so some D3 subtopic labels show a neighbour's state.

**Next rotation:** C1-D4 Virtualization and Cloud Computing.

---

## 2026-09-28 — PBQ deepen-3b (+4 scored LabHost labs on #11)

**Auditor/Implementer:** Miyuki  
**Branch:** `miyuki/pbq-deepen-3` (updates open PR #11 in place; tip was 528162c)  
**Official:** CompTIA A+ V15 / Exam Objectives Document Version 3.0 — no dumps

### Shipped
- `C1-D1-O3-MDM-LAB` → `MobileMdmLab` (eSIM, MDM enroll, BYOD selective wipe, data cap)
- `C1-D2-O8-TOOLS-LAB` → `NetworkToolsLab` (crimper, punchdown, toner, Wi-Fi analyzer)
- `C2-D2-O3-WIFISEC-LAB` → `WirelessSecurityLab` (WPA3-Personal, Enterprise+RADIUS, AES, Kerberos)
- `C2-D4-O5-ENV-LAB` → `EnvironmentControlsLab` (UPS, surge, SDS, humidity/ESD)
- Full wire: `labs/index.ts`, `implemented.ts`, `lab-host.tsx`, lesson lab blocks
- Regenerated `coverage-states.json` / `coverage.json`; did **not** re-touch C1-D1 holdout

### Coverage
Exam Ready rises with the four new PBQ+holdout objectives (see regenerated summary). Remaining empty PBQ (skip FND): C1-D2-O3/O7, C1-D3-O6/O7, C2-D1-O2/O6/O7/O10/O11, C2-D2-O7/O8/O9/O11, C2-D4-O6/O8/O9.

---

## 2026-09-28 — C1 Domain 1 Mobile Devices (first weekly rotation)

**Auditor:** Miyuki  
**Repo:** github.com/Zaevian/aplus-academy (local clone from master @ c3b83d0)  
**Official:** 220-1201 Domain 1 still **13%** on marketing page 2026-09-28

### Coverage snapshot
- Objectives 1.1–1.3: coverage status verified; 8 lessons; 108 questions; **0** pbqLabIds before Phase 1 fix
- Live guest path: domain pages, lessons, mastery quiz, practice, labs, exam entry load; Core labeling correct

### Findings
- **Critical/High:** No scored Mobile Devices labs/PBQs (catalog `requiredInteractions` unmet)
- **High:** Mastery inflation — `quizQuestionIds ≡ reviewQuestionIds`; QuizPlayer recorded perfect score + empty `missedConceptIds` while forcing retry-until-correct; KC shows full explanation then assisted retry still advanced mastery
- **High:** Flagship SHOW diagrams (`LaptopExplodedDiagram`, `PhoneSettingsDiagram`) are SIMPLE text fallbacks
- **Medium:** Weak/short distractor rationales; almost no misconception tags; generic duplicate stems; thin vendor sources
- **Live UX:** No lesson breadcrumbs/next-prev; review reachable before pass without explanation; search mixes cores

### Fixes shipped (this Phase 1 PR)
- Mastery honesty (`assisted` on `recordAnswer` / `scheduleAfterAnswer`; first-attempt quiz scoring)
- Scored Mobile Devices lab: `C1-D1-O1-LAPTOP-LAB` → `LaptopUpgradeLab` via LabHost (SODIMM / battery / WLAN FRU match)
- `docs/curriculum/DEFECTS.md`

### Open risks
- Still not fully Exam Ready without holdout pools, real diagrams, and additional MDM/accessory labs
- Coverage `"verified"` overstates practical readiness until PBQ suite expands

---

## 2026-09-28 — C1 Domain 2 Networking (second weekly rotation)

**Auditor:** Miyuki  
**Official:** 220-1201 Domain 2 Networking **23%**

### Coverage snapshot
- Objectives 2.1–2.8: all `verified`; **12** lessons; **240** questions
- Scored labs: Wi-Fi (`C1-D2-O2-WIFI-LAB`), network builder (`C1-D2-O5-RACK-LAB`), SOHO router (`C1-D2-O6-ROUTER-LAB`)
- **0** pbqLabIds on O1, O3, O4, O7, O8
- `quizQuestionIds === reviewQuestionIds` on all 8 objectives
- Official 2.1 ports list present; Core 1 mock opens with Ports PBQ
- Prior mock: `unseenFirst(pool, new Set(), 89)` empty exposure; Core 2 incorrectly shared Ports PBQ

### Findings
- **High (cross-cutting):** Mastery inflation + assisted retry credit (same as D1)
- **High:** Mock empty exposure; Core 2 ports PBQ bleed
- **Medium:** Uneven PBQ coverage; ~528 short rationales (&lt;25 chars); 0 misconception tags; single-lesson depth on several objectives
- **Low:** No holdout pool; `lastVerified` 2026-09-01

### Strengths
- Strong MCQ depth (≥28/objective); real LabHost network labs; TCP/UDP first principles before port memorization

### Verdict
**Not Exam Ready.** Taught/Assessed via MCQ with partial PBQ (O2/O5/O6). Phase 1 PR fixes mastery honesty, mock exposure, Core2 PBQ split, and domain-weighted MCQ sampling. Remaining: ports/tools PBQs for O1/O8, holdout pools, rationale quality.

### Machine-readable (workspace)
`/workspace/aplus-audit-md/out/networking-audit-2026-09-28.json`  
`/workspace/aplus-audit-md/out/mobile-devices-audit-2026-09-28.json`

### Next rotation
**C1 Domain 3 Hardware (3.0)** — see entry below.

---

## 2026-09-28 — C1 Domain 3 Hardware (third weekly rotation)

**Auditor:** Miyuki  
**Repo:** github.com/Zaevian/aplus-academy (branch `miyuki/c1-d3-hardware-audit` from master @ ddb5ed4)  
**Official:** 220-1201 Domain 3 Hardware **25%** (Exam Objectives Document Version 3.0)

### Coverage snapshot
- Objectives 3.1–3.8 (`C1-D3-O1`…`O8`): all coverage `verified` (MCQ depth ≥28); **14** lessons; **254** questions
- Scored LabHost labs before this PR: Cable (`O2`), RAID (`O4`), Motherboard (`O5`), Printer (`O8`)
- **This PR:** RAM install matching lab `C1-D3-O3-RAM-LAB` → `RamInstallLab` for O3 (DIMM/SODIMM/DDR/ECC/channels)
- Still **0** pbqLabIds on O1 (displays), O6 (PSU), O7 (printer deploy)
- Holdout: disjoint `reviewQuestionIds` for all eight Hardware objectives (first domain with a real split); lesson KC/checkpoint IDs stay in practice only

### Live guest walkthrough (2026-09-28 ET)
- Hardware domain **hard-locked** until Networking mastery 100% (Networking behind Mobile/Foundation). Guest could not open Hardware lessons/quiz; landing previously showed only gate text with **no** lesson/Q/lab counts.
- Practice (Core 1) works independently of the domain gate; distractor rationales often short but present.
- Core 1 mock opens with networking Ports PBQ / cloud / TCP early — not Hardware-weighted lead items (domain-weighted sampler still draws full Core 1 bank after PBQ).
- Labs catalog: ~20 entries; Hardware-relevant RAID / Motherboard / Cable / Printer visible; **no RAM lab on live** until this PR deploys; no search/filter before this PR. Motherboard lab has a real interactive diagram.
- Screenshots: `/workspace/hardware-domain-lock.png`, `labs-catalog.png`, `practice-quiz-san.png`, `motherboard-lab-diagram.png`

### Findings
- **High (process):** Domain hard-lock blocks guest/auditor self-serve sampling of Hardware content — intentional curriculum order, but Exam-Ready/audit friction. Soft read-only syllabus preview added; gate preserved.
- **High (cross-cutting, prior):** Mastery honesty + mock exposure fixed in Phase 1; do not re-litigate unless regressing.
- **High → fixed this PR:** `DisplayCompareDiagram` was a SIMPLE text stub used by O1 lessons.
- **High → partial:** `reviewQuestionIds === quizQuestionIds` globally; Hardware now has a disjoint holdout consumed by domain quiz + practice pools. Other domains still mirrored.
- **Medium:** Uneven PBQ — O1/O6/O7 still lack scored labs; O3 gained RAM lab.
- **Medium → partial:** Weak D3 rationales / zero misconception tags; ~18 questions upgraded with tags.
- **Low → fixed:** Labs catalog lacked search/kind filter.

### Strengths
- Deep MCQ bank (≥28/objective); real LabHost motherboard/cable/RAID/printer sims; SEE clips for DIMM/SODIMM; official 25% Hardware weight in `EXAM_META`.

### Fixes shipped (this PR)
- `RamInstallLab` + lesson wire for C1-D3-O3; LabHost registration
- Holdout split pattern (`HOLDOUT_DOMAIN_IDS`) starting with C1-D3; domain quiz + practice exclude holdout
- Real `DisplayCompareDiagram`; ~18 rationale/tag upgrades
- DomainGate read-only syllabus preview; Labs search + kind filter
- `docs/curriculum/DEFECTS.md` + this audit entry

### Verdict
**Not Exam Ready.** Taught/Assessed via strong MCQ + partial PBQ (O2/O3/O4/O5/O8). Coverage `"verified"` still overstates practical readiness without O1/O6/O7 labs, fuller rationale quality, and holdout extended beyond Hardware. Domain hard-lock remains deliberate progression — preview only.

### Machine-readable (workspace)
`/workspace/aplus-audit-md/out/hardware-audit-2026-09-28.json`

### Next rotation
**C1 Domain 4 Virtualization and Cloud (4.0)** — or deepen Hardware O1/O6/O7 PBQs before rotating.

---

## 2026-09-28 — C1 Domain 2 Networking follow-on (holdout + ports lab)

**Auditor / implementer:** Miyuki  
**Repo:** github.com/Zaevian/aplus-academy (branch `miyuki/c1-d2-networking-holdout` from master @ 9197840 after Hardware #2)  
**Official:** 220-1201 Domain 2 Networking **23%**

### Shipped
- **Holdout:** `HOLDOUT_DOMAIN_IDS` includes `C1-D2` alongside `C1-D3`; disjoint `reviewQuestionIds` for all eight Networking objectives; lesson KC/checkpoint IDs protected
- **Scored ports PBQ lab:** `C1-D2-O1-PORTS-LAB` → `PortsDrillLab` (ticket → official 2.1 port match) via LabHost + O1-L3 lesson block

### Still open
- O3/O4/O7/O8 scored labs (tools drill still missing)
- Weak distractor rationales / misconception tags on Networking bank
- Mobile Devices and remaining domains without holdout

### Verdict
**Not Exam Ready** for Networking as a whole — holdout + O1 ports lab close two gaps from the earlier Networking audit; PBQ suite and rationale quality still incomplete.

---

## 2026-09-28 — C1 Domain 4 Virtualization and Cloud (fourth weekly rotation)

**Auditor:** Miyuki  
**Repo:** github.com/Zaevian/aplus-academy (branch `miyuki/c1-d4-virtualization` from master @ 9197840)  
**Official:** 220-1201 Domain 4 Virtualization and Cloud Computing **~11%** (Exam Objectives Document Version 3.0)  
**Note:** Restacked onto master after PR #3 (C1-D2 Networking holdout + ports lab).

### Coverage snapshot
- Objectives 4.1–4.2 (`C1-D4-O1`, `C1-D4-O2`): coverage `verified` (MCQ depth ≥40); **6** lessons; **82** questions
- Scored LabHost labs **before** this PR: **0** pbqLabIds on both objectives
- **This PR:** Cloud service model lab `C1-D4-O2-CLOUD-LAB` → `CloudServiceLab` for O2 (IaaS/PaaS/SaaS ticket match; on-prem/container distractors unused)
- Still **0** pbqLabIds on O1 (Type 1/2, VDI, containers)
- Holdout: `HOLDOUT_DOMAIN_IDS` now includes **C1-D4** alongside C1-D2 and C1-D3; lesson KC/checkpoint IDs stay in practice only
- SHOW: `HypervisorDiagram` / `CloudModelsDiagram` were real components (not SIMPLE stubs) but thin — upgraded to Type1/Type2/container contrast and on-prem→SaaS responsibility stack

### Findings
- **Critical → partial:** Zero scored Virtualization/Cloud PBQs; O2 gained cloud lab; O1 still open
- **High → partial:** Holdout extended to C1-D4; other domains still mirrored
- **Medium → fixed:** Cloud/hypervisor diagrams under-delivered vs lesson captions
- **Medium → partial:** Weak D4 rationales; ~13 questions upgraded with tags
- **Low:** Lessons still cite only generic CompTIA sources
- **Medium:** Catalog `requiredInteractions` (stack-builder, type-compare, vm-vs-container, cloud-chooser, elasticity-slider) still mostly unmet by named labs

### Strengths
- Deep, scenario-heavy MCQ bank; clear first-principles lessons (host/guest, Type 1 vs 2, VDI vs container, deployment vs service models, elasticity/metering/shared responsibility)

### Fixes shipped (this PR)
- `CloudServiceLab` + lesson wire for C1-D4-O2; LabHost registration
- Holdout split for C1-D4; tests extended
- `CloudModelsDiagram` + `HypervisorDiagram` upgrades
- ~13 rationale/tag upgrades
- `docs/curriculum/DEFECTS.md` + this audit entry

### Verdict
**Not Exam Ready.** Taught/Assessed via strong MCQ + **one** cloud PBQ (O2). Coverage `"verified"` still overstates practical readiness without an O1 virtualization PBQ, fuller rationale quality, and holdout beyond D3/D4.

### Machine-readable (workspace)
`/workspace/aplus-audit-md/out/virtualization-audit-2026-09-28.json`

### Next rotation
**C1 Domain 5 Hardware and Network Troubleshooting** — or add O1 hypervisor/container matching PBQ before rotating.

---

## 2026-09-28 — C1 Domain 5 Hardware and Network Troubleshooting (fifth weekly rotation)

**Auditor / implementer:** Miyuki  
**Repo:** github.com/Zaevian/aplus-academy (branch `miyuki/c1-d5-troubleshooting` from master @ 9197840)  
**Official:** 220-1201 Domain 5 Hardware and Network Troubleshooting **28%** (Exam Objectives Document Version 3.0)  
**Note:** Restacked onto master after PR #3 (C1-D2) and PR #4 (C1-D4).

### Coverage snapshot
- Objectives 5.1–5.6 (`C1-D5-O1`…`O6`): all coverage `verified`; **11** lessons; **194** questions
- Scored LabHost labs before this PR: borrowed RAID/Wi-Fi/Printer + capstone `C1-D5-SHIFT-LAB` (TicketShiftLab) covering O1/O2/O5/O6
- **O3 (displays/projectors) and O4 (mobile TS) had 0 dedicated pbqLabIds**
- **This PR:** display/projector symptom→cause lab `C1-D5-O3-DISPLAY-LAB` → `DisplayFaultLab` for O3
- Holdout: **this PR adds `C1-D5`** alongside C1-D2, C1-D3, and C1-D4 already on master.
- `quizQuestionIds === reviewQuestionIds` on D5 before this PR; after: disjoint holdout for all six D5 objectives

### Findings
- **Critical/High → partial:** O3/O4 lacked dedicated scored PBQs; O3 gains DisplayFaultLab; O4 still open
- **High → partial:** Holdout now live for C1-D2, C1-D3, C1-D4, and C1-D5; other domains still mirrored
- **High → fixed:** `DisplayFaultDiagram` was a SIMPLE text stub used by O3 — upgraded to labeled fault gallery
- **Medium → partial:** ~11 O3 questions upgraded with fuller distractor rationales + misconception tags; hundreds of D5 rationales remain &lt;25 chars
- **Medium (open):** O4 mobile troubleshooting still has no scored LabHost lab; catalog `device-inspect` unmet
- **Low:** D5 lessons cite only `c1-obj-3.0` + `comptia-a-v15`

### Strengths
- Deep MCQ (≥28/objective, O1/O5 at 40); real TicketShiftLab capstone; borrowed RAID/Wi-Fi/Printer labs already wired into D5 lessons

### Fixes shipped (this PR)
- `DisplayFaultLab` + lesson wire for C1-D5-O3; LabHost + implemented registration
- `HOLDOUT_DOMAIN_IDS` includes C1-D5 alongside C1-D2, C1-D3, and C1-D4; holdout tests extended
- Real `DisplayFaultDiagram` fault gallery
- ~11 O3 rationale/tag upgrades
- `docs/curriculum/DEFECTS.md` + this audit entry; machine-readable audit JSON in workspace

### Verdict
**Not Exam Ready.** Strong MCQ + partial PBQ (O1/O2/O3/O5/O6). O4 still zero dedicated labs; rationale quality still thin outside the upgraded sample.

### Machine-readable (workspace)
`/workspace/aplus-audit-md/out/troubleshooting-audit-2026-09-28.json`

### Next rotation
**C1-D5-O4 mobile inspect lab** or an O1 dedicated system-board PBQ — or deepen C1-D4 O1 virtualization PBQ.

---

## 2026-09-28 — C2 Domain 1 Operating Systems (first Core 2 weekly rotation)

**Auditor:** Miyuki  
**Repo:** github.com/Zaevian/aplus-academy (branch `miyuki/c2-d1-operating-systems` from master @ 9197840)  
**Official:** 220-1202 Domain 1 Operating Systems **28%** (Exam Objectives Document Version 3.0)  
**Note:** Restacked onto master after PRs #3–#5 (C1-D2, C1-D4, C1-D5).

### Coverage snapshot
- Objectives 1.1–1.11 (`C2-D1-O1`…`O11`): all coverage `verified`; **23** lessons; **362** questions
- Scored LabHost labs before this PR: Windows tools (`O4`), Windows CLI (`O5`), macOS (`O8`), Linux (`O9`)
- **This PR:** Windows edition matching lab `C2-D1-O3-EDITION-LAB` → `WindowsEditionLab` for O3 (Home/Pro/Pro for Workstations/Enterprise)
- Still **0** pbqLabIds on O1 (OS types/FS), O2 (install/partition), O6 (Settings), O7 (client networking), O10 (app install), O11 (cloud productivity)
- Holdout: **this PR adds `C2-D1`** alongside C1-D2, C1-D3, C1-D4, and C1-D5 already on master
- Core 2 mock PBQ: Windows tools / security match (`TOOLS_PBQ_ID`) — Ports PBQ correctly Core-1-only (Phase 1)

### Findings
- **High → partial:** Uneven PBQ — O3 gained edition lab; six objectives still empty
- **High → fixed:** `OsMatrixDiagram` was a SIMPLE text stub used by O1 lessons
- **Medium (open):** `EditionMatrixDiagram` still SIMPLE (lesson table already covers features; deferred)
- **Medium → partial:** Hundreds of short distractor rationales; ~10 O1/O3 Qs upgraded with tags
- **High → partial:** Holdout extended to C2-D1; other Core 2 domains still mirrored

### Strengths
- Deep MCQ bank (≥28/objective); real LabHost Windows tools/CLI + macOS + Linux sims; official 28% OS weight in `EXAM_META`; Core 2 exam PBQ already split from Ports

### Fixes shipped (this PR)
- `WindowsEditionLab` + lesson wire for C2-D1-O3; LabHost registration
- Holdout split for C2-D1 alongside C1-D2, C1-D3, C1-D4, and C1-D5
- Real `OsMatrixDiagram`; ~10 rationale/tag upgrades
- `docs/curriculum/DEFECTS.md` + this audit entry

### Verdict
**Not Exam Ready.** Taught/Assessed via strong MCQ + partial PBQ (O3/O4/O5/O8/O9). Coverage `"verified"` still overstates practical readiness without O1/O2/O6/O7/O10/O11 labs, EditionMatrix SHOW, fuller rationales, and holdout across remaining Core 2 domains.

### Machine-readable (workspace)
`/workspace/aplus-audit-md/out/operating-systems-audit-2026-09-28.json`

### Next rotation
**C2 Domain 2 Security (2.0)** — or deepen OS install/Settings/network PBQs before rotating.

---

## 2026-09-28 — C2 Domain 2 Security (Core 2 weekly rotation)

**Auditor:** Miyuki  
**Repo:** github.com/Zaevian/aplus-academy (branch `miyuki/c2-d2-security` from master @ 9197840)  
**Official:** 220-1202 Domain 2 Security **28%** (Exam Objectives Document Version 3.0)  
**Note:** Restacked onto master after PRs #3–#6. This PR adds C2-D2 holdout alongside the domains already on master.

### Coverage snapshot
- Objectives 2.1–2.11 (`C2-D2-O1`…`O11`): all coverage `verified`; **16** lessons; **332** questions (≥28/objective)
- Scored LabHost labs before this PR: ACL (`O2`), Phishing (`O5`/`O4`), Malware removal (`O6`); O10 reuses Core 1 router lab
- **This PR:** Physical/logical controls matching lab `C2-D2-O1-AUTH-LAB` → `AuthFactorsLab` for O1 (vestibule, bollards, MFA factor types, PAM/JIT)
- Still **0** dedicated pbqLabIds on O3 (wireless), O7 (workstation harden), O8 (mobile), O9 (destruction), O11 (browser)
- Holdout: **this PR adds `C2-D2`** alongside C1-D2, C1-D3, C1-D4, C1-D5, and C2-D1 already on master

### Findings
- **High → partial:** Uneven PBQ — O1 gained auth/controls lab; five objectives still empty of dedicated Security labs
- **High → fixed:** `PermissionDiagram` was a SIMPLE text stub used by O2 NTFS/share lesson
- **Medium (open):** `PhoneSettingsDiagram` (O8) and `DnsFlowDiagram` (O11) still SIMPLE
- **Medium → partial:** Hundreds of short distractor rationales; ~10 O1 Qs upgraded with tags
- **High → partial:** Holdout extended to C2-D2; other Core 2 domains still mirrored on master

### Strengths
- Deep MCQ bank (≥28/objective); real LabHost phishing/malware/ACL sims already shipped; official 28% Security weight in `EXAM_META`; Core 2 exam PBQ already split from Ports (Phase 1)

### Fixes shipped (this PR)
- `AuthFactorsLab` + lesson wire for C2-D2-O1; LabHost registration
- Holdout split for C2-D2 alongside C1-D2, C1-D3, C1-D4, C1-D5, and C2-D1
- Real `PermissionDiagram`; ~10 O1 rationale + misconception-tag upgrades
- `docs/curriculum/DEFECTS.md` + this audit entry

### Verdict
**Not Exam Ready.** Taught/Assessed via strong MCQ + partial PBQ (O1/O2/O4/O5/O6/O10). Coverage `"verified"` still overstates practical readiness without O3/O7/O8/O9/O11 labs, remaining SHOW stubs, fuller rationales, and holdout across remaining domains.

### Machine-readable (workspace)
`/workspace/aplus-audit-md/out/security-audit-2026-09-28.json`

### Next rotation
**C2 Domain 3 Software Troubleshooting (3.0)** — or deepen Security wireless/browser/mobile/destruction PBQs before rotating.

---

## 2026-09-28 — C2 Domain 3 Software Troubleshooting

**Auditor / implementer:** Miyuki  
**Repo:** github.com/Zaevian/aplus-academy (branch `miyuki/c2-d3-software-ts` from master @ 9197840)  
**Official:** 220-1202 Domain 3 Software Troubleshooting **23%** (Exam Objectives Document Version 3.0)  
**Note:** Restacked onto master after PRs #3–#7.

### Coverage snapshot
- Objectives 3.1–3.4 (`C2-D3-O1`…`O4`): all coverage `verified` (MCQ depth 28); **9** lessons; **112** questions
- Before this PR: O1 shared Win CLI/Tools + shift; O2/O3 **0** dedicated pbqLabIds; O4 shift only; `quizQuestionIds === reviewQuestionIds`
- **This PR:** `C2-D3-O2-MOBILE-LAB` → `MobileOsLab`; C2-D3 holdout enabled; real `PhoneSettingsDiagram`; ~10 O2 rationale/tag upgrades
- Still **0** dedicated scored labs on O3 (mobile security symptoms); O4 still only shift

### Findings
- **High → partial:** Uneven PBQ — O2 gained mobile triage lab; O3 still empty; O1/O4 lean on shared/shift labs
- **High → fixed:** `PhoneSettingsDiagram` was a SIMPLE stub on O2/O3 lessons
- **High → partial:** Holdout now includes C2-D3 alongside C1-D2, C1-D3, C1-D4, C1-D5, C2-D1, and C2-D2; other domains still mirrored
- **Medium → partial:** Weak/short rationales across C2-D3; ~10 O2 items upgraded with misconception tags

### Fixes shipped (this PR)
- `MobileOsLab` + lesson wire for C2-D3-O2; LabHost registration
- `HOLDOUT_DOMAIN_IDS` adds C2-D3 alongside C1-D2, C1-D3, C1-D4, C1-D5, C2-D1, and C2-D2
- Real `PhoneSettingsDiagram`; ~10 O2 rationale/tag upgrades
- `docs/curriculum/DEFECTS.md` + this audit entry

### Verdict
**Not Exam Ready.** Taught/Assessed via strong MCQ + partial PBQ (O1 shared tools, O2 mobile triage, O4 shift). Coverage `"verified"` still overstates practical readiness without O3/O4 dedicated labs and fuller rationale quality.

### Machine-readable (workspace)
`/workspace/aplus-audit-md/out/software-troubleshooting-audit-2026-09-28.json`

### Next rotation
**C2 Domain 4 Operational Procedures (4.0)** — or deepen Software-TS O3/O4 PBQs before rotating.

---

## 2026-09-28 — C2 Domain 4 Operational Procedures (final Core 1+2 first-pass rotation)

**Auditor:** Miyuki  
**Repo:** github.com/Zaevian/aplus-academy (branch `miyuki/c2-d4-ops` from master @ 9197840)  
**Official:** 220-1202 Domain 4 Operational Procedures **21%** (Exam Objectives Document Version 3.0)  
**Note:** Restacked onto master after PRs #3–#8.

### Coverage snapshot
- Objectives 4.1–4.10 (`C2-D4-O1`…`O10`): all coverage `verified`; **14** lessons; **283** questions
- Scored LabHost labs before this PR: Ticket (`O1`, also claimed `O2`), Backup (`O3`), Voice (`O7`); AI (`O10`) only via shared `C2-D3-SHIFT-LAB`
- **This PR:** Change pipeline lab `C2-D4-O2-CHANGE-LAB` → `ChangePipelineLab` for O2 (standard/normal/emergency + freeze + real rollback); TicketLab scoped to O1 only
- Still **0** pbqLabIds on O4 (safety), O5 (environment), O6 (privacy/incident), O8 (scripting), O9 (remote access)
- Holdout: disjoint `reviewQuestionIds` for all ten Ops objectives; lesson KC/checkpoint IDs stay in practice only
- SHOW: `BackupChainDiagram` + `AiPolicyDiagram` already NAMED — **no** SIMPLE stub referenced by C2-D4

### Findings
- **High → partial:** Uneven PBQ — O2 gained dedicated change lab; O4/O5/O6/O8/O9 still unmet vs catalog `requiredInteractions`
- **High → partial:** Holdout split for C2-D4 alongside C1-D2, C1-D3, C1-D4, C1-D5, C2-D1, C2-D2, and C2-D3 already on master
- **Medium → partial:** Weak O2 rationales / zero misconception tags; ~11 questions upgraded with tags
- **Low / n/a:** No critical C2-D4 SHOW stub to fix this rotation

### Strengths
- Deep MCQ across all ten objectives (≥25/objective); real Ticket/Backup/Voice LabHost sims; change-management first principles before CAB memorization

### Fixes shipped (this PR)
- `ChangePipelineLab` + lesson wire for C2-D4-O2; LabHost registration; TicketLab → O1 only
- `HOLDOUT_DOMAIN_IDS` adds C2-D4 alongside C1-D2, C1-D3, C1-D4, C1-D5, C2-D1, C2-D2, and C2-D3
- ~11 O2 rationale + misconception-tag upgrades
- `docs/curriculum/DEFECTS.md` + this audit entry

### Verdict
**Not Exam Ready.** Taught/Assessed via strong MCQ + partial PBQ (O1 ticket, O2 change, O3 backup, O7 voice; O10 shared shift). Remaining: safety/environment/privacy/scripting/remote scored labs and broader rationales.

### Domain rotation
**First full Core 1 + Core 2 domain audit rotation is on master** with this restack (PRs #3–#8 already merged; this PR closes C2-D4 Ops). C1-D1 Mobile was audited earlier; C1-D3 Hardware merged as #2.

### Machine-readable (workspace)
`/workspace/aplus-audit-md/out/operational-procedures-audit-2026-09-28.json`

### Next
Deepen Ops O4/O5/O6/O8/O9 PBQs, or second-pass remediations after open PRs merge.

---

## 2026-09-28 — Coverage map + PBQ deepen (post-merge resume)

**Auditor / implementer:** Miyuki  
**Repo:** github.com/Zaevian/aplus-academy (branch `miyuki/coverage-map-pbq-deepen` from master @ fd86077)  
**Live:** https://aplus-academy-gules.vercel.app/  
**HOLDOUT_DOMAIN_IDS:** left unchanged (C1-D2…C2-D4). Mobile still mirrors pools — not reopened.

### Shipped
1. **Educational coverage states** — `docs/curriculum/coverage-states.json` + `coverage-states.md`. States: Missing → Taught → Practiced → Assessed → Retained → Exam Ready. Computed from registry evidence (lessons, interactions, quiz depth, disjoint holdout, scored `pbqLabIds`). **Exam Ready never equals `coverage.verified` alone.** Regenerated by `pnpm write:coverage` and `pnpm verify:content`.
2. **Four new scored LabHost labs** (different domains; matching tickets with distractors):
   - `C1-D3-O1-DISPLAY-LAB` → `DisplayMatchLab` (Hardware displays)
   - `C1-D4-O1-HYPERVISOR-LAB` → `HypervisorMatchLab` (Type1/Type2/VDI/container)
   - `C1-D5-O4-MOBILE-HW-LAB` → `MobileHardwareTsLab` (mobile hardware TS)
   - `C2-D3-O3-COMPROMISE-LAB` → `CompromisedPhoneLab` (mobile security symptoms)
3. Lessons wired with lab blocks; labs/index + implemented + LabHost registered.

### Still not Exam Ready (examples)
- C1-D1 Mobile objectives: no disjoint holdout yet (pools mirror)
- Remaining 0-PBQ: C1-D1-O2/O3, C1-D2-O3/O4/O7/O8, C1-D3-O6/O7, C2-D1-O1/O2/O6/O7/O10/O11, C2-D2-O3/O7/O8/O9/O11, C2-D4-O4/O5/O6/O8/O9, Foundation stubs
- No per-objective delayed-retention *content* hook (academy spaced review is runtime-only)
- Rationale / misconception-tag debt from prior audits remains open

### Verdict
Coverage map now machine-readable with honest Exam Ready gates. Four high-weight PBQ gaps closed. Curriculum still **not fully Exam Ready** end-to-end.

---

## 2026-09-28 — PBQ deepen-3 + Mobile holdout (C1-D1)

**Auditor / implementer:** Miyuki  
**Repo:** github.com/Zaevian/aplus-academy (branch `miyuki/pbq-deepen-3` from master @ 11a8c1a)  
**Live:** https://aplus-academy-gules.vercel.app/  
**HOLDOUT_DOMAIN_IDS:** added **C1-D1** (was the holdout gap called out after #10). Left C1-D2…C2-D4 unchanged.

### Shipped
1. **C1-D1 Mobile holdout** — `HOLDOUT_DOMAIN_IDS` includes Mobile; practice/review pools now disjoint (tests updated; mirror-pool assertion removed).
2. **Four new scored LabHost labs** (mix across cores/domains; matching tickets with distractors):
   - `C1-D1-O2-ACCESSORY-LAB` → `MobileAccessoriesLab` (NFC / dock / replicator / headset)
   - `C1-D2-O4-SERVICES-LAB` → `NetworkServicesLab` (DNS / DHCP reservation / VLAN / VPN)
   - `C2-D1-O1-OSTYPES-LAB` → `OsTypesLab` (Windows / Linux / ChromeOS / macOS + FS/EOL distractors)
   - `C2-D4-O4-SAFETY-LAB` → `SafetyProceduresLab` (ESD / disconnect / PPE / lift)
3. Lessons wired with lab blocks; labs/index + implemented + LabHost registered; coverage-states regenerated.

### Still empty pbqLabIds (skip FND)
C1-D1-O3; C1-D2-O3/O7/O8; C1-D3-O6/O7; C2-D1-O2/O6/O7/O10/O11; C2-D2-O3/O7/O8/O9/O11; C2-D4-O5/O6/O8/O9.

### Verdict
Mobile can now reach Exam Ready where scored PBQ + holdout exist (O1/O2). Curriculum still **not fully Exam Ready** end-to-end.

## 2026-09-28 — PBQ deepen-3e (+8 LabHost; extends #11)

**Auditor / implementer:** Miyuki  
**Repo:** github.com/Zaevian/aplus-academy (branch `miyuki/pbq-deepen-3` @ prior tip 430a8f3)  
**Live:** https://aplus-academy-gules.vercel.app/

### Shipped
1. **Eight new scored LabHost labs** (closes remaining empty non-FND PBQs):
   - `C2-D1-O6-SETTINGS-LAB` → `WindowsSettingsLab`
   - `C2-D1-O7-CLIENTNET-LAB` → `WinClientNetLab`
   - `C2-D1-O10-APPINSTALL-LAB` → `AppInstallLab`
   - `C2-D1-O11-CLOUDPROD-LAB` → `CloudProductivityLab`
   - `C2-D2-O9-DESTROY-LAB` → `DataDestructionLab`
   - `C2-D2-O11-BROWSER-LAB` → `BrowserSecurityLab`
   - `C2-D4-O8-SCRIPT-LAB` → `ScriptingBasicsLab`
   - `C2-D4-O9-REMOTE-LAB` → `RemoteAccessLab`
2. Lessons wired; labs/index + implemented + LabHost registered; coverage-states regenerated (Exam Ready **55→63**).
3. **HOLDOUT_DOMAIN_IDS** unchanged (C1-D1…C2-D4).

### Still empty pbqLabIds (skip FND)
None remaining among Core 1/2 numbered objectives tracked on this deepen branch (Foundation stubs excluded).

### Verdict
Remaining empty non-FND PBQ list from deepen-3d closed on #11. Curriculum still **not fully Exam Ready** end-to-end (Foundation + delayed-retention hooks).

---
## 2026-09-28 — PBQ deepen-3d (+4 LabHost; extends #11)

**Auditor / implementer:** Miyuki  
**Repo:** github.com/Zaevian/aplus-academy (branch `miyuki/pbq-deepen-3` @ prior tip 3a6b138)  
**Live:** https://aplus-academy-gules.vercel.app/

### Shipped
1. **Four new scored LabHost labs** (diverse domains; matching tickets with distractors):
   - `C1-D2-O7-WAN-LAB` → `NetworkTypesLab` (fiber / DSL / satellite / SAN)
   - `C1-D3-O7-MFD-LAB` → `MfdDeployLab` (ADF / secure print / print server / PostScript)
   - `C2-D2-O8-MOBSEC-LAB` → `MobileDeviceSecLab` (remote wipe / screen lock / MDM / encryption)
   - `C2-D4-O6-PRIVACY-LAB` → `PrivacyIncidentLab` (CoC / volatility / PII / AUP)
2. Lessons wired with lab blocks; labs/index + implemented + LabHost registered; coverage-states regenerated (Exam Ready **51→55**).

### Still empty pbqLabIds (skip FND)
C2-D1-O6/O7/O10/O11; C2-D2-O9/O11; C2-D4-O8/O9.

### Verdict
Four more high-weight PBQ gaps closed on #11. Curriculum still **not fully Exam Ready** end-to-end.

---
## 2026-09-28 — PBQ deepen-3c (+4 LabHost; extends #11)

**Auditor / implementer:** Miyuki  
**Repo:** github.com/Zaevian/aplus-academy (branch `miyuki/pbq-deepen-3` @ prior tip 9dc743f)  
**Live:** https://aplus-academy-gules.vercel.app/

### Shipped
1. **Four new scored LabHost labs** (diverse domains; matching tickets with distractors):
   - `C1-D2-O3-HOSTS-LAB` → `NetworkHostsLab` (AAA / UTM / NTP / SCADA)
   - `C1-D3-O6-PSU-LAB` → `PsuMatchLab` (wattage / modular / ATX24 / 12V rails)
   - `C2-D1-O2-BOOT-LAB` → `BootInstallLab` (clean / image / zero-touch / GPT)
   - `C2-D2-O7-HARDEN-LAB` → `WorkstationHardenLab` (harden / AutoRun / lockout / BIOS PW)
2. Lessons wired with lab blocks; labs/index + implemented + LabHost registered; coverage-states regenerated (Exam Ready **47→51**).

### Still empty pbqLabIds (skip FND)
C1-D2-O7; C1-D3-O7; C2-D1-O6/O7/O10/O11; C2-D2-O8/O9/O11; C2-D4-O6/O8/O9.

### Verdict
Four more high-weight PBQ gaps closed on #11. Curriculum still **not fully Exam Ready** end-to-end.

---
## 2026-10-12 — Second pass C1-D2 Networking (220-1201 obj 2.1–2.8, v3.0)

**Auditor / implementer:** Miyuki  
**Branch:** `miyuki/audit-2026-10-12-c1d2-networking` (from master @ 03911ed)  
**Live checked:** https://aplus-academy-gules.vercel.app/ — `/course/core-1/domain-2`, `/labs` and all nine Networking labs (ports-drill, wifi-lab, network-hosts, network-services, network-builder, soho-router, network-types, network-tools, cable-lab) return 200.

### Learner pass
240 C1-D2 items answered from stems first, then checked against keys and the official v3.0 objectives. Every O1–O8 objective has a scored LabHost PBQ (O1 ports, O2 Wi-Fi, O3 hosts, O4 services, O5 rack, O6 SOHO router, O7 WAN types, O8 tools), so **networking-uneven-pbq is closed**. SNMP 161/162 is correctly treated as off-list (it sits in the 1101→1201 "Removed" column).

### Deepen-3 did NOT close the bank debt
Before this pass: 365 of 720 C1-D2 distractor rationales were under 25 characters, and 0 of 240 items had `tags`.

### Fixed
1. **Factual (medium):** IMAP was expanded as "Internet *Mail* Access Protocol" in `ports.ts` and the glossary; corrected to Internet **Message** Access Protocol.
2. **Weak rationales (medium):** all 78 short distractor rationales in O1 (ports) and O6 (IP addressing) were rewritten to name the trap and the right fact. O1 and O6 now have none under 25 characters.
3. **Misconception tags (medium):** all 240 C1-D2 items now carry `misconception` plus a trap tag per concept family (`C1_D2_MISCONCEPTION_TAGS`).
4. **Learner flow (low):** the mock-exam missed-item review showed scenario-dependent stems ("Which tool FIRST?") without their scenario, so the scenario is now shown above the stem.
5. Regression test `src/lib/__tests__/c1-d2-audit.test.ts`.

### Still open
Short rationales remain in O2/O3/O4/O5/O7/O8 (287). The next pass should take O8 and O7 first, since they have the highest short ratios.

---
## 2026-10-12 — C1-D2 O7/O8 distractor rationales (follow-up to #15)

**Implementer:** Miyuki · **Branch:** `miyuki/c1d2-o7-o8-explanations`

I rewrote all short (<25 chars) distractor rationales in O7 (63) and O8 (68), 131 in total, so each one names the mistake and states the correct 220-1201 v3.0 fact. The regression test now covers O1/O6/O7/O8. Remaining short rationales in C1-D2: O2 22, O3 27, O4 57, O5 50 (156 total). O6-MASK-Q004 is deliberately unchanged.

---
## 2026-11-09 — C2 Domain 2 Security learner-perspective audit

**Auditor/Implementer:** Miyuki (weekly rotation)
**Branch:** `miyuki/audit-2026-11-09-c2d2-security` from `master` @ 4ffdfaf. It touches only `questions/c2/d2.ts`, `lessons/c2/d2.ts` (O1-L1, O7-L1, and O8-L1 text), a new test, and the regenerated coverage files. It shares no content files with draft #23 or #24. Because #24 also appends to this log, the second of the two to merge needs a trivial conflict resolution here. The answer-key rebalance and the practice/mock choice shuffle are both **held** (Diablo), so neither is in this branch.
**Official:** CompTIA A+ V15 220-1202 Domain 2.0 Security (28%), Exam Objectives Document Version 4.0. Bullets 2.1–2.11 were re-read from the 4.0 PDF (the 2026-11-01 cert-health copy, and the CompTIA-hosted 4.0 file is still current on 2026-11-09). No dumps were used.

### Live smoke (2026-11-09 ET)
All 31 checked URLs return 200 and render real content:
- `/course/core-2/domain-2`, its quiz and review pages, `/practice/core-2`, and `/exam/core-2`.
- All 16 D2 lesson pages.
- All 10 D2 labs: auth-factors, permissions-lab, wireless-security, phishing-lab, malware-response, workstation-harden, mobile-device-security, data-destruction, soho-router, and browser-security.

Every O1–O11 objective has a scored PBQ and a disjoint holdout (overlap 0). C2-D2 is in `HOLDOUT_DOMAIN_IDS`. All 6 lesson media blocks (4 diagrams, 2 videos) resolve, and there are no broken KC references.

### Learner pass — findings
- **Bare "Correct." keys (MUST-FIX):** 233 key rationales said only "Correct.". A learner who answers correctly sees only the key rationale, so on most of D2 they got no explanation.
- **Wrong-objective teaching:**
  - O7-L1 and items `O7-HARDEN-Q006`, `O7-HARDEN-Q007`, and `O7-AUTORUN-Q006` taught patch management and endpoint security software (AV, anti-malware, content filtering) as **2.7** bullets.
  - On V4.0 these are **2.8** mobile-device bullets. 2.4 separately lists AV/AM and software firewalls as tools. O8-L1 did not teach either bullet at all.
- **Factual or misleading wording:**
  - `O4-FILELESS-Q008` implied that cryptominer is new on V15. It was already on 220-1102, and worm is no longer listed.
  - `O8-MDMPROFILE-Q009` called the 2.7-mobile/2.8-destruction order "blog numbering". It was the official 220-1102 numbering.
  - `O6-SYSRESTORE-Q011` asked for a "pair" while its key had three steps, and its distractor rationales began with "Correct ...".
  - `O9-WIPE-Q005` had a garbled run-on key.
- **Stem gives away the key:** the `O3-RADIUS-Q002` stem contained "TACACS+", which was also the answer.
- **Keyed-coverage gaps:** the lessons taught these bullets, but no item keyed them:
  - 2.1: door locks, security guards, key fobs, smart cards, mobile digital key, keys, retina, voice recognition, FRT as a factor type, lighting, magnetometers, hardware token.
  - 2.2: firewall activate/deactivate, port vs application rules, local vs Microsoft account, power user.
  - 2.5: non-compliant systems.
  - 2.8: patch management and endpoint security software.
- **Answer-key position bias (report only; HELD):** of 311 single-answer source keys, **100% were "a"**. All 21 multi-select keys were "a,b". Displayed positions differ by renderer:
  - Mastery quiz, practice, and lesson KC (`saltFromId` shuffle): 28/24/23/25%, so no letter leak.
  - **Mock exam** (`id.length/100` salt): 22/**52**/26/**0**%, so B leaks and D never appears.
- **Longest-answer tell:** the key was the longest option on 83% of single-answer items.
- **Weak distractors:** most items use cross-domain or absurd filler, such as "Degauss the laptop TPM", "A type of bollard", and a bare "No." rationale. A beginner can eliminate most options without knowing the topic.
- **Other debt:** 1,035 rationales were under 25 characters (260 of them keys), and only 15 of 332 items carried tags.
- **Sources:** no item has the wrong Core or the wrong objective tag (all `c2-obj-3.0`, and every ID matches its objective). All 16 D2 lessons still carry `lastVerified: 2026-09-01`. They were left alone because `sources.ts` and the cert-health dates sit in draft #23.
- **Holdout use:** mastery and practice exclude the holdout. The mock exam draws from the full Core 2 bank, holdout included, and this is by design.

### Shipped
- **230 bare "Correct." key rationales filled** with each item's own authored explanation. No new facts were added. The other 3 stubs were in the items moved below. One side effect: on a wrong answer, the explanation now appears twice.
- **Objective fix:**
  - The O7-L1 text and summary now say that patching and AV still matter on PCs, and that V15 lists them under 2.8 and 2.4, not 2.7.
  - O8-L1 gains a paragraph and a summary bullet on 2.8 patch management (OS and app updates) and endpoint security software (AV, AM, content filtering), plus the concept `C2-D2-O8-PATCH`.
  - The 3 mis-attributed O7 items are removed and replaced by 4 O8 items, `O8-PATCH-Q001` through `Q004`.
- **Wording and factual fixes:**
  - `O4-FILELESS-Q008`: the explanation is corrected.
  - `O8-MDMPROFILE-Q009`: choice c and the explanation now cite the 220-1102 numbering.
  - `O6-SYSRESTORE-Q011`: the stem now asks for a "sequence", and the distractor rationales no longer start with "Correct".
  - `O9-WIPE-Q005`: the key is rewritten.
  - `O3-RADIUS-Q002`: the stem no longer names the answer, and the distractors are now in-domain (RADIUS, Kerberos, WPA2-Enterprise).
  - O1-L1 now names "voice recognition technology".
- **+16 coverage items** for every gap listed above:
  - O1: `VESTIBULE-Q005`–`Q011` and `MFA-Q006`–`Q009`.
  - O2: `UAC-Q005`/`Q006` and `AD-Q006`/`Q007`.
  - O5: `XSS-Q007`.
  - O8: `PATCH-Q004`, plus the 3 rewritten PATCH items.
  - Each has in-domain distractors, rationales of 40+ characters, and tags. Their keys are spread across b/c/d/a. This applies only to the new items; no existing key moved.
- The D2 bank goes from 332 to 349 items (+20 new, −3 removed).
- `src/lib/__tests__/c2-d2-audit.test.ts` covers:
  - no bare "Correct." keys, and no distractor rationale that starts with "Correct"
  - the RADIUS-Q002 giveaway fix
  - the 2.7→2.8 attribution, for both lessons and items
  - the wording fixes
  - the 18 coverage items, including the 40-character rationale floor and tags
  - Core 2 source and objective tags
- Regenerated `coverage.json` and `coverage-states.json`. Exam Ready is still 63/67. typecheck, vitest (20 files / 129 tests), verify:content, and next build all pass.

### Open risks (not fixed here)
- **Key-position bias (HELD):** the C2-D2 source is 95% "a" after this pass (312/328 single-answer items; the 16 new non-"a" keys are new items only), and all 21 multi-select keys are still "a,b". This only reaches learners through the mock-exam salt (B 50%, D 2%). It needs the held shuffle fix or a source rebalance, and waits for Diablo's green light.
- **Longest-answer tell (80%) and filler distractors across O1–O11:** these need a hand rewrite with in-domain distractors. This is a bigger tell than C2-D1 had.
- **Core 2 rationale debt:** 785 short rationales remain in D2 (759 distractors, 26 keys). Tags cover 35/349 items.
- Fingerprint, palm print, and the voice-call OTP appear only as distractors in keyed items, not as keys. The lessons teach them.
- Lesson `lastVerified` dates (2026-09-01) stay stale until after #23.

**Next rotation:** C2-D3 Software Troubleshooting.

---
