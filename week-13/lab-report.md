# Week 13 — Lab report

**Name:** Askar Bolat
**Group:** CSCI2208
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | bf4d1b9 |
| Stack (language, framework, test runner) | TypeScript, React 18 + Vite 6, Vitest 2.1.8 |
| Test command | `cd week-13/app && npm run test:unit` (also run by GitHub Actions, `.github/workflows/week-13.yml`) |
| My GitHub username | notdvong |
| My reviewer's GitHub username (reviews my PR) | |
| The classmate whose PR I review (GitHub username) | |
| AI chat for Parts 7–8 (tool) | Claude (claude.ai) |
| Its exact model (with its version, or `not displayed`) | Claude Opus 5.5 (claude-opus-5-5) |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | `cd week-13/app` then `npm install` (Node.js 20+) |
| Test command in `app/README.md` | `npm test` (= `npx vitest run`) or `npm run test:unit` (one line per test) |
| What `app/.gitignore` excludes | `.env` and `.env.*` (except `.env.example`), `node_modules`, `dist`, `coverage`, `*.log`, `.vite/`, `.DS_Store`, `.idea/`, `.vscode/` |

The output of `git check-ignore -v week-13/app/.env week-13/app/<your generated folder>`, from the
repository root:

```text
week-13/app/.gitignore:2:.env	week-13/app/.env
week-13/app/.gitignore:6:node_modules	week-13/app/node_modules
```

My first version had `node_modules/` with a slash: `check-ignore` printed nothing for it, because the
folder does not exist in a fresh checkout and the slash only matches a directory. Written without the
slash it matches.

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
$ npm run test:unit   (GitHub Actions run 48762001108, commit bf4d1b9, Node 22, ubuntu-latest)
> smart-campus-room-checker@1.0.0 test:unit
> vitest run --reporter=verbose


 RUN  v2.1.8 /home/runner/work/se-practice/se-practice/week-13/app

 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T01 rejects a zero-length interval
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T02 rejects a reversed interval
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T03 rejects a start before midnight
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T04 rejects an end after 24:00
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T05 rejects a request that starts at the supplied current time
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T06 accepts a request exactly 120 minutes long
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T07 rejects a request longer than 120 minutes
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T08 rejects a blocked room
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T09 rejects a request that overlaps an existing booking
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T10 allows a request that touches an existing booking at its start
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T11 allows a request that touches an existing booking at its end
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T12 allows a request separated from existing bookings
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T13 does not change the caller booking list
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T14 accepts an interval ending at 24:00
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > R1 AC4: rejects malformed existing booking boundaries instead of treating them as free
 ✓ src/contract.test.ts > Week 12 contract, T1-T8 > T1 11:30, 60 min → available
 ✓ src/contract.test.ts > Week 12 contract, T1-T8 > T2 10:30, 60 min → overlap with B1
 ✓ src/contract.test.ts > Week 12 contract, T1-T8 > T3 11:30, 60 min, blocked → room_blocked
 ✓ src/contract.test.ts > Week 12 contract, T1-T8 > T4 11:30, 0 min → invalid_time
 ✓ src/contract.test.ts > Week 12 contract, T1-T8 > T5 11:30, 121 min → too_long
 ✓ src/contract.test.ts > Week 12 contract, T1-T8 > T6 08:00, 30 min → past_time
 ✓ src/contract.test.ts > Week 12 contract, T1-T8 > T7 13:00, 60 min (ends when B2 starts) → available
 ✓ src/contract.test.ts > Week 12 contract, T1-T8 > T8 after T1-T7 the bookings are still exactly B1 and B2
 ✓ src/contract.test.ts > rule order and hostile input > duration "abc" → invalid_time
 ✓ src/contract.test.ts > rule order and hostile input > duration "-5" → invalid_time
 ✓ src/contract.test.ts > rule order and hostile input > duration "1.5" → invalid_time
 ✓ src/contract.test.ts > rule order and hostile input > duration "" → invalid_time
 ✓ src/contract.test.ts > rule order and hostile input > duration "<img src=x onerror=alert(1)>" → invalid_time
 ✓ src/contract.test.ts > rule order and hostile input > an end after 24:00 → invalid_time
 ✓ src/contract.test.ts > rule order and hostile input > start equal to now → past_time
 ✓ src/contract.test.ts > rule order and hostile input > invalid_time is checked before past_time, past_time before too_long
 ✓ src/contract.test.ts > rule order and hostile input > too_long before room_blocked, room_blocked before overlap
 ✓ src/contract.test.ts > rule order and hostile input > a request that touches B1 at its end is available (11:00-12:00)
 ✓ src/contract.test.ts > rule order and hostile input > a malformed time is invalid_time
 ✓ src/explain.test.ts > explainAvailability — E1-E9 > E1 F2: available request gets an explanation that says available
 ✓ src/explain.test.ts > explainAvailability — E1-E9 > E2 F2: overlap is unavailable and the explanation mentions the overlap
 ✓ src/explain.test.ts > explainAvailability — E1-E9 > E3 F2: blocked room is room_blocked and explained as unavailable
 ✓ src/explain.test.ts > explainAvailability — E1-E9 > E4 F2: invalid time (12:30-12:00) is invalid_time and explained as unavailable
 ✓ src/explain.test.ts > explainAvailability — E1-E9 > E5 F2: past time (08:00-08:30 at 09:00) is past_time and explained as unavailable
 ✓ src/explain.test.ts > explainAvailability — E1-E9 > E6 F3: a blank room label is rejected before the adapter is called
 ✓ src/explain.test.ts > explainAvailability — E1-E9 > E7 F3: a 500-character room label is rejected
 ✓ src/explain.test.ts > explainAvailability — E1-E9 > E8 F4: an adapter that never answers times out into the fallback
 ✓ src/explain.test.ts > explainAvailability — E1-E9 > E9 F4: an adapter that throws gives the fallback
 ✓ src/explain.test.ts > explainAvailability — contract details > F2: an answer that contradicts the status is replaced by the fallback
 ✓ src/explain.test.ts > explainAvailability — contract details > F2: an answer naming a time that is not in the request is replaced by the fallback
 ✓ src/explain.test.ts > explainAvailability — contract details > F2: a too long or three-sentence answer is replaced by the fallback
 ✓ src/explain.test.ts > explainAvailability — contract details > F1: the explanation never changes the checker status
 ✓ src/explain.test.ts > explainAvailability — contract details > F3: a status that disagrees with its reason code is rejected
 ✓ src/explain.test.ts > explainAvailability — contract details > every reason code has a fallback and a mock explanation that passes the output check
 ✓ src/explain.test.ts > explainAvailability — review findings > V1 F2: an answer that invents a person or a booking event is replaced by the fallback
 ✓ src/explain.test.ts > explainAvailability — review findings > V4 F2: an unavailable status with a sentence that still invites booking is replaced by the fallback

 Test Files  3 passed (3)
      Tests  51 passed (51)
   Start at  10:16:22
   Duration  518ms (transform 257ms, setup 0ms, collect 380ms, tests 87ms, environment 1ms, prepare 275ms)
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #8 | #9 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | for 11:30, 121 min the page shows `too_long` and "A booking can last at most 120 minutes." without the entered value or what to do | no test pins the 121-minute message; contract.test.ts T5 checks only the code `too_long` |
| Expected behaviour | still `too_long`; the message names the limit 120, the entered 121 and what to do | a test that fails if the C3 code or message changes |
| Acceptance criteria | AC2 duration is > 0 and <= 120 minutes (121 still `too_long`, 120 still `available`); AC6 invalid inputs show understandable feedback (names 120, 121, what to do); AC5 bookings remain unchanged | C3 checked (code and message); C2 still `available`; the whole suite passes with its real output in the PR |
| Owner (assignee) | notdvong | notdvong |
| Labels | enhancement | test |
| Status (board column or open / closed) | open | open |
| Linked to | #9 (mentions it), PR #10 | "Related to #8", PR #10 |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | fix/duration-feedback |
| Created from | week-13 at bf4d1b9 (the baseline) |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| 4ddab80 | Explain the 120-minute limit for long requests: show the entered minutes and what to do (#8) | #8 |
| cc4669f | Add a regression test for 121 minutes: C3 code and message, C2 boundary (#9) | #9 |
| 0f3b3b0 | Pin the exact C3 message and the 23:00 boundary in the regression test (#9) | #9 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| `src/validation.ts` | the `too_long` result also returns `durationMinutes` (the entered value); the rule and its order are unchanged | #8 |
| `src/availability.ts` | `Decision` gets an optional `requestedMinutes`, set only when validation fails with a duration | #8 |
| `src/messages.ts` | the `too_long` sentence uses `requestedMinutes` and `MAX_DURATION_MINUTES`; the old fixed sentence stays as the fallback | #8 |
| `src/contract.test.ts` | new block "Week 13 regression, 121 minutes": C3 code and the exact message, the 23:00 + 121 boundary (still `invalid_time`), C2 boundary, bookings unchanged (the exact message and the 23:00 case added after the AI review, findings T1 and T2) | #9 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | A booking can last at most 120 minutes. |
| After (branch) | 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split it into two bookings. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | `invalid_time` | invalid_time · Enter a duration from 1 to 120 minutes, as a whole number, that ends by 24:00. | invalid_time · Enter a duration from 1 to 120 minutes, as a whole number, that ends by 24:00. | PASS |
| C2 | 11:30, 120 min | `available` | available · Room A-101 is available 11:30-13:30. | available · Room A-101 is available 11:30-13:30. | PASS |
| C3 | 11:30, 121 min | `too_long`, new message | too_long · A booking can last at most 120 minutes. | too_long · 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split it into two bookings. | PASS |
| C4 | 10:30, 60 min | `overlap` | overlap · Overlaps the booking 10:00-11:00. | overlap · Overlaps the booking 10:00-11:00. | PASS |
| C5 | 11:30, 60 min, blocked | `room_blocked` | room_blocked · Room A-101 is blocked. | room_blocked · Room A-101 is blocked. | PASS |
| C6 | 13:00, 60 min | `available` | available · Room A-101 is available 13:00-14:00. | available · Room A-101 is available 13:00-14:00. | PASS |
| C7 | C1-C6, then the bookings | `unchanged` | unchanged · B1 600-660, B2 840-900 | unchanged · B1 600-660, B2 840-900 | PASS |

Observed with `.github/week-13/cases.ts`, which calls the app's own `checkAvailability` and `messageFor`
with now 09:00 and the fixed bookings, in GitHub Actions on bf4d1b9 (run 48762001108) and on cc4669f
(run 48762117200); C3 also on the built page (the screenshots of 5.3).

### 5.2 The suite on the branch

The regression test (file and test name):

<!-- e.g. src/request.test.ts, "C3: 121 minutes is too_long and says the limit". Write below this line -->

`src/contract.test.ts`, block "Week 13 regression, 121 minutes": "C3: 121 minutes is too_long and says the limit" (code `too_long`, `requestedMinutes` 121 and the exact sentence), plus "C3 boundary: 23:00 + 121 min ends after 24:00, so it stays invalid_time with the old message", "C2: 120 minutes, the limit, is still available" and "C3: the change leaves the bookings unchanged". The exact-sentence check and the 23:00 case were added in 0f3b3b0 after the AI review (§8.2, T1 and T2).

The test command and its **real** output on the branch:

```text
$ npm run test:unit   (GitHub Actions run 48775204556, commit 0f3b3b0, Node 22, ubuntu-latest)
> smart-campus-room-checker@1.0.0 test:unit
> vitest run --reporter=verbose


 RUN  v2.1.8 /home/runner/work/se-practice/se-practice/week-13/app

 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T01 rejects a zero-length interval
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T02 rejects a reversed interval
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T03 rejects a start before midnight
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T04 rejects an end after 24:00
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T05 rejects a request that starts at the supplied current time
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T06 accepts a request exactly 120 minutes long
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T07 rejects a request longer than 120 minutes
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T08 rejects a blocked room
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T09 rejects a request that overlaps an existing booking
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T10 allows a request that touches an existing booking at its start
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T11 allows a request that touches an existing booking at its end
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T12 allows a request separated from existing bookings
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T13 does not change the caller booking list
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > T14 accepts an interval ending at 24:00
 ✓ src/booking.test.ts > canBook — Smart Campus acceptance contract > R1 AC4: rejects malformed existing booking boundaries instead of treating them as free
 ✓ src/explain.test.ts > explainAvailability — E1-E9 > E1 F2: available request gets an explanation that says available
 ✓ src/explain.test.ts > explainAvailability — E1-E9 > E2 F2: overlap is unavailable and the explanation mentions the overlap
 ✓ src/explain.test.ts > explainAvailability — E1-E9 > E3 F2: blocked room is room_blocked and explained as unavailable
 ✓ src/explain.test.ts > explainAvailability — E1-E9 > E4 F2: invalid time (12:30-12:00) is invalid_time and explained as unavailable
 ✓ src/explain.test.ts > explainAvailability — E1-E9 > E5 F2: past time (08:00-08:30 at 09:00) is past_time and explained as unavailable
 ✓ src/explain.test.ts > explainAvailability — E1-E9 > E6 F3: a blank room label is rejected before the adapter is called
 ✓ src/explain.test.ts > explainAvailability — E1-E9 > E7 F3: a 500-character room label is rejected
 ✓ src/contract.test.ts > Week 12 contract, T1-T8 > T1 11:30, 60 min → available
 ✓ src/contract.test.ts > Week 12 contract, T1-T8 > T2 10:30, 60 min → overlap with B1
 ✓ src/contract.test.ts > Week 12 contract, T1-T8 > T3 11:30, 60 min, blocked → room_blocked
 ✓ src/contract.test.ts > Week 12 contract, T1-T8 > T4 11:30, 0 min → invalid_time
 ✓ src/contract.test.ts > Week 12 contract, T1-T8 > T5 11:30, 121 min → too_long
 ✓ src/contract.test.ts > Week 12 contract, T1-T8 > T6 08:00, 30 min → past_time
 ✓ src/contract.test.ts > Week 12 contract, T1-T8 > T7 13:00, 60 min (ends when B2 starts) → available
 ✓ src/contract.test.ts > Week 12 contract, T1-T8 > T8 after T1-T7 the bookings are still exactly B1 and B2
 ✓ src/contract.test.ts > rule order and hostile input > duration "abc" → invalid_time
 ✓ src/contract.test.ts > rule order and hostile input > duration "-5" → invalid_time
 ✓ src/contract.test.ts > rule order and hostile input > duration "1.5" → invalid_time
 ✓ src/contract.test.ts > rule order and hostile input > duration "" → invalid_time
 ✓ src/contract.test.ts > rule order and hostile input > duration "<img src=x onerror=alert(1)>" → invalid_time
 ✓ src/contract.test.ts > rule order and hostile input > an end after 24:00 → invalid_time
 ✓ src/contract.test.ts > rule order and hostile input > start equal to now → past_time
 ✓ src/contract.test.ts > rule order and hostile input > invalid_time is checked before past_time, past_time before too_long
 ✓ src/contract.test.ts > rule order and hostile input > too_long before room_blocked, room_blocked before overlap
 ✓ src/contract.test.ts > rule order and hostile input > a request that touches B1 at its end is available (11:00-12:00)
 ✓ src/contract.test.ts > rule order and hostile input > a malformed time is invalid_time
 ✓ src/contract.test.ts > Week 13 regression, 121 minutes > C3: 121 minutes is too_long and says the limit
 ✓ src/contract.test.ts > Week 13 regression, 121 minutes > C3 boundary: 23:00 + 121 min ends after 24:00, so it stays invalid_time with the old message
 ✓ src/contract.test.ts > Week 13 regression, 121 minutes > C2: 120 minutes, the limit, is still available
 ✓ src/contract.test.ts > Week 13 regression, 121 minutes > C3: the change leaves the bookings unchanged
 ✓ src/explain.test.ts > explainAvailability — E1-E9 > E8 F4: an adapter that never answers times out into the fallback
 ✓ src/explain.test.ts > explainAvailability — E1-E9 > E9 F4: an adapter that throws gives the fallback
 ✓ src/explain.test.ts > explainAvailability — contract details > F2: an answer that contradicts the status is replaced by the fallback
 ✓ src/explain.test.ts > explainAvailability — contract details > F2: an answer naming a time that is not in the request is replaced by the fallback
 ✓ src/explain.test.ts > explainAvailability — contract details > F2: a too long or three-sentence answer is replaced by the fallback
 ✓ src/explain.test.ts > explainAvailability — contract details > F1: the explanation never changes the checker status
 ✓ src/explain.test.ts > explainAvailability — contract details > F3: a status that disagrees with its reason code is rejected
 ✓ src/explain.test.ts > explainAvailability — contract details > every reason code has a fallback and a mock explanation that passes the output check
 ✓ src/explain.test.ts > explainAvailability — review findings > V1 F2: an answer that invents a person or a booking event is replaced by the fallback
 ✓ src/explain.test.ts > explainAvailability — review findings > V4 F2: an unavailable status with a sentence that still invites booking is replaced by the fallback

 Test Files  3 passed (3)
      Tests  55 passed (55)
   Start at  11:40:28
   Duration  355ms (transform 169ms, setup 0ms, collect 260ms, tests 71ms, environment 0ms, prepare 168ms)
```

The first run of the branch (cc4669f, run 48762117200) had 54 passed; 0f3b3b0 adds the 23:00 case: 55 passed.

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->

Both are the built page (`npm run build`, `vite preview`) in Chromium at 1280x900, with current time
09:00, start 11:30 and duration 121, after pressing "Check availability"; taken by
`.github/week-13/shot.mjs` in GitHub Actions. `before.png` (bf4d1b9): "Unavailable · A booking can
last at most 120 minutes." `after.png` (cc4669f): "Unavailable · 121 minutes is too long: a booking can
last at most 120 minutes. Choose 120 minutes or less, or split it into two bookings." Everything else
on the page, including B1 and B2 in "Existing bookings", is the same.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/notdvong/se-practice/pull/10 |
| Base ← compare | week-13 ← fix/duration-feedback |
| Title | Explain the 120-minute limit for 121-minute requests |
| Issues linked | #8, #9 |

The description as it stands on GitHub, pasted:

```text
## Problem
Closes the work of #8 and #9. For 11:30 + 121 minutes the page said only "A booking can last at most 120 minutes." It did not repeat what the student entered or say what to do. No test pinned that message.

## Changed files
- `week-13/app/src/validation.ts`: the `too_long` result also returns the entered duration (#8).
- `week-13/app/src/availability.ts`: `Decision.requestedMinutes` carries it to the message, for `too_long` only (#8).
- `week-13/app/src/messages.ts`: new `too_long` sentence: entered minutes, the 120-minute limit, what to do (#8).
- `week-13/app/src/contract.test.ts`: regression tests "C3: 121 minutes is too_long and says the limit" (exact sentence), "C3 boundary: 23:00 + 121 min ends after 24:00, so it stays invalid_time with the old message", "C2: 120 minutes, the limit, is still available", "C3: the change leaves the bookings unchanged" (#9). The exact sentence and the 23:00 case were added after the AI review (0f3b3b0).

Booking rules, their order and the bookings B1/B2 are not touched.

## Test evidence
`npm run test:unit` in CI (Node 22): baseline bf4d1b9 51 passed; this branch cc4669f 54 passed; after the AI-review test fixes 0f3b3b0 **55 passed (55)**.

| Case | Input | Before | After |
| --- | --- | --- | --- |
| C1 | 11:30, 0 min | invalid_time | invalid_time |
| C2 | 11:30, 120 min | available | available |
| C3 | 11:30, 121 min | too_long: "A booking can last at most 120 minutes." | too_long: "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split it into two bookings." |
| C4 | 10:30, 60 min | overlap | overlap |
| C5 | 11:30, 60 min, blocked | room_blocked | room_blocked |
| C6 | 13:00, 60 min | available | available |
| C7 | bookings after C1-C6 | unchanged | unchanged |

Screenshots: `week-13/evidence/before.png`, `week-13/evidence/after.png`.

## Risks
- A UI test or a copy that compares the old sentence word for word would now differ (none in this repo; checked with grep).
- `requestedMinutes` is set only for `too_long`; any other code path still uses the fixed messages.
- The entered number is shown back as plain React text, never as HTML.

---
_Generated by [Claude Code](https://claude.ai/code)_

```

## Problem
Closes the work of #8 and #9. For 11:30 + 121 minutes the page said only "A booking can last at most 120 minutes." It did not repeat what the student entered or say what to do. No test pinned that message.

## Changed files
- `week-13/app/src/validation.ts`: the `too_long` result also returns the entered duration (#8).
- `week-13/app/src/availability.ts`: `Decision.requestedMinutes` carries it to the message, for `too_long` only (#8).
- `week-13/app/src/messages.ts`: new `too_long` sentence: entered minutes, the 120-minute limit, what to do (#8).
- `week-13/app/src/contract.test.ts`: regression tests "C3: 121 minutes is too_long and says the limit", "C2: 120 minutes, the limit, is still available", "C3: the change leaves the bookings unchanged" (#9).

Booking rules, their order and the bookings B1/B2 are not touched.

## Test evidence
`npm run test:unit` in CI (Node 22): baseline bf4d1b9 51 passed; this branch cc4669f **54 passed (54)**.

| Case | Input | Before | After |
| --- | --- | --- | --- |
| C1 | 11:30, 0 min | invalid_time | invalid_time |
| C2 | 11:30, 120 min | available | available |
| C3 | 11:30, 121 min | too_long: "A booking can last at most 120 minutes." | too_long: "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split it into two bookings." |
| C4 | 10:30, 60 min | overlap | overlap |
| C5 | 11:30, 60 min, blocked | room_blocked | room_blocked |
| C6 | 13:00, 60 min | available | available |
| C7 | bookings after C1-C6 | unchanged | unchanged |

Screenshots: `week-13/evidence/before.png`, `week-13/evidence/after.png`.

## Risks
- A UI test or a copy that compares the old sentence word for word would now differ (none in this repo; checked with grep).
- `requestedMinutes` is set only for `too_long`; any other code path still uses the fixed messages.
- The entered number is shown back as plain React text, never as HTML.

---
_Generated by [Claude Code](https://claude.ai/code)_
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** approve / request changes / reject

<!-- The reviewer's justification, as written on the PR. Write below this line -->

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** approve / request changes / reject

<!-- My justification, as I wrote it on the PR. Write below this line -->

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence. The diff is week-13/evidence/fix.diff on the week-13 branch.

[attached: week-13/evidence/fix.diff, 94 lines, read by the assistant from the repository]
```

The answer, unedited:

```text
Read-only review of week-13/evidence/fix.diff (PR #10, fix/duration-feedback at cc4669f). I changed no file: `git status` is clean before and after. I read the diff plus the code around it on the branch, and compared against the CI runs (baseline 51 tests, branch 54 tests, C1–C7 with identical codes).

Reviewer 1: security (permissions, secrets, input risks)

| S1 | messages.ts:30 | low | The message now repeats user input (requestedMinutes) back to the student, which is a classic injection spot. Here the risk is low: the value is a number, not the raw text. | validation.ts only reaches line 56 after parseDuration accepted a plain decimal and Number.isInteger passed. App.tsx:42 puts the message in React state, which renders as text, not HTML. The existing test with duration "<img src=x onerror=alert(1)>" still gives invalid_time. |
| S2 | validation.ts:56 | low | The number echoed could be very large or odd ("99999999999999999999 minutes is too long"). | A huge duration never reaches too_long: rule 1 (end > DAY_END, validation.ts before line 56) returns invalid_time first. So requestedMinutes is at most about 1439 − start. This one is probably a non-issue; check it with a case like 23:00 + 121 min. |
| S3 | whole diff | low | No permissions, secrets, network calls or new dependencies were added. | The diff touches 4 files in app/src/ only. package.json is unchanged. |

Reviewer 2: performance (unnecessary work, regressions)

| P1 | messages.ts:2 | low | A new import from validation.ts into messages.ts adds a dependency between display and validation, which could become an import cycle later. It costs nothing at run time today. | validation.ts imports only types from availability.ts. The CI build (vite build, 32 modules) succeeded and there's no cycle warning. |
| P2 | availability.ts:64–68 | low | One extra branch and object for every invalid request. That's negligible work, and no behaviour regression. | CI: the C1–C7 reason codes are identical before and after, and the suite went from 51 to 54 passed with 0 failed. |

Reviewer 3: tests (missing cases, weak assertions)

| T1 | contract.test.ts:76–79 | medium | Weak assertions. Three toContain checks pass even if the sentence is reworded around them or gains extra wrong text. Issue #9 asks for a test that "fails if the message changes", and this one doesn't fully. | e.g. "121 minutes... at most 120 minutes ... Choose 120 minutes or less or not" would still pass. toBe(<the exact sentence>) would pin it. |
| T2 | contract.test.ts (missing) | medium | Missing boundary case: a long request near midnight, e.g. 23:00 + 121 min, ends after 24:00, so it must stay invalid_time with the old message and no requestedMinutes. No test pins that the new field appears only for too_long. | No test in the diff sets a start where start + duration > 1440. |
| T3 | messages.ts:29 | low | The fallback (too_long without requestedMinutes → the old fixed sentence) is never tested. | Every test that reaches too_long goes through validateRequest, which now always sets the duration. |
| T4 | App.tsx (not in diff) | low | No UI test: only the CI screenshot shows the page displaying the new message. | vitest runs in the node environment on src/**/*.test.ts only (vite.config.ts). |
| T5 | contract.test.ts:81–84 | low | "C3: the change leaves the bookings unchanged" duplicates the existing T8 check. It's harmless, but it adds little. | contract.test.ts:40 already checks B1 and B2 after T1–T7. |

Summary: no high-severity finding. The change is focused, with no secrets, no rule changes and no regressions. The most useful points are T1 (weak assertions) and T2 (the missing midnight boundary).

Your turn (§8.2, graded as your judgement): pick at least three, with at least one from each reviewer, and label each confirmed (you checked it), unverified (not shown yet), or unsupported (the code contradicts it). Want my reasoning on which to pick, like for SIS?
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | S2: the echoed duration could be a huge number | app/src/validation.ts:56 | low | unsupported | ran 11:30 + 99999999999999999999 and 23:00 + 121 on a copy of the branch: both give `invalid_time` with no `requestedMinutes`, because rule 1 (end after 24:00) comes first, so `too_long` only ever shows 121 to about 1439 |
| performance | P2: no regression from the extra branch | app/src/availability.ts:64 | low | confirmed | CI runs 48762001108 (baseline, 51 passed) and 48762117200 (branch, 54 passed, 0 failed); C1-C7 reason codes identical before and after (§5.1) |
| performance | P1: the new import could create an import cycle later | app/src/messages.ts:2 | low | unverified | the CI build of the branch succeeded with no cycle warning; `validation.ts` imports only types; a cycle would show only if validation.ts ever imported messages.ts |
| tests | T1: `toContain` assertions do not pin the message | app/src/contract.test.ts:76 | medium | confirmed | read lines 76-79: three `toContain`, no exact comparison; a reworded sentence keeping those words would still pass |
| tests | T2: no test for a long request ending after 24:00 | app/src/contract.test.ts:73 | medium | confirmed | no test in the diff has start + duration > 1440; the behaviour itself is right (23:00 + 121 → `invalid_time`, old message), but nothing pins it |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | |
| Allowed files | |
| Allowed commands | |
| Runtime limit | |
| Sandbox | |
| Forbidden | |
| Must return | |
| Human approval | |
| Rollback | |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | | |
| Diff is focused; no secrets or unrelated changes | | |
| Required tests pass and evidence is visible | | |
| Reviewer questions are answered | | |
| Human reviewer approves before merge | | |

**Decision:** MERGED / NO MERGE

| | |
| --- | --- |
| Merge commit (if merged) | |
| Blocker and next step (if NO MERGE) | |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
(paste here)
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | |
| Branch | |
| Commit IDs | |
| Pull request | |
| Reviewer | |
| Test result | |
| Final merge status | |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->
