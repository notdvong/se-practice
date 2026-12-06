# Week 12 — Lab report

**Name:** Bolat Askar
**Group:**
**Date:** 6 December 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | 41cfcfb |
| Code-based stack (language, framework, test runner) | TypeScript, React 18 + Vite 6, Vitest 2 |
| Low-code builder | Google Sheets (free personal Google account) |
| Assistant (tool) | Claude Code (cloud session on claude.ai) |
| Its exact model (with its version, or `not displayed`) | claude-opus-5-5 |
| Where the code build ran (Bolt.new / my computer / Codespace) | Claude Code cloud workspace; tests, build and `npm audit` on GitHub Actions (workflow `.github/workflows/week-12.yml`) |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | 41cfcfb (`week-12: baseline frozen`, the unchanged copy of week-11 at 4d76efd) |
| The availability function (file and name) | `src/availability.ts` → `availabilityReason()` (and `isSlotAvailable()`), called through `canBook()` in `src/booking.ts` |
| The booking data the page holds now | Room A-101; two fictional bookings in `src/App.tsx` `INITIAL_BOOKINGS`: 11:00-12:00 (660-720) and 13:30-14:30 (810-870). Not yet the contract's B1 10:00-11:00 and B2 14:00-15:00 |
| The behaviour I expect, in one sentence | Given a current time, a start **and an end** time and a blocked switch, the page says Available or Unavailable with one generic sentence; the reason code exists in `availabilityReason()` but is not shown. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
$ cd week-12/app && npm install && npx vitest run   # GitHub Actions run 47655343887, commit 41cfcfb

 RUN  v2.1.8 /home/runner/work/se-practice/se-practice/week-12/app

 ✓ src/booking.test.ts (15 tests) 11ms
 ✓ src/explain.test.ts (17 tests) 70ms

 Test Files  2 passed (2)
      Tests  32 passed (32)
   Start at  13:30:32
   Duration  512ms (transform 162ms, setup 0ms, collect 230ms, tests 81ms, environment 0ms, prepare 186ms)
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->

The unchanged Week 11 page at 1280 px: current time 09:00, start 11:30, end 12:30, not blocked, after *Check availability*. It answers **Unavailable** with the generic sentence (the request overlaps the 11:00-12:00 booking). The schedule panel shows the two Week 11 bookings, 11:00-12:00 and 13:30-14:30. No reason code is visible, and the page takes an end time, not a duration.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

<!-- One story both builds share: As a ..., I want ..., so that ... -->

As a student, I want to enter a start time and a duration for Room A-101 and see Available or Unavailable with the reason, so that I can plan a study session without changing anyone's existing booking.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | `start` must be after `now`; rule 2 in `validateRequest()` returns `past_time`, message "Choose a start time later than now." | Cell `Check!B4` (start) vs `Check!B3` (now); the `reasonCode` formula in `Check!B9` returns `past_time` when start ≤ now; `B10` shows "Choose a start time later than now." |
| SC2 | Duration must be greater than zero and at most 120 minutes. | `durationMinutes` number field; not whole, ≤ 0 or ending after 24:00 → `invalid_time` (rule 1); > 120 → `too_long` (rule 3) | Cell `Check!B5`; the same formula returns `invalid_time` (not a whole number, ≤ 0, end after 24:00) or `too_long` (> 120) |
| SC3 | Overlapping bookings are unavailable. | `availabilityReason()` checks `start < b.end && end > b.start` against B1 and B2 → `overlap`, message names the booking | `COUNTIFS` over the `Bookings` tab (`start < end_min` and `end > start_min`) → `overlap`; message names the booking |
| SC4 | Blocked room is unavailable. | "Room blocked" switch (`roomBlocked`) → `room_blocked`, "Room A-101 is blocked." | Dropdown `Check!B6` (yes / no) → `room_blocked`, "Room A-101 is blocked." |
| SC5 | Display a clear decision without changing existing bookings. | Result card shows Available / Unavailable, `isAvailable`, `reasonCode` and the message; the bookings list is a constant array the check only reads | Output cells `B8` (isAvailable), `B9` (reasonCode), `B10` (message); formulas only read the `Bookings` tab, nothing is appended |
| SC6 | Invalid input receives understandable feedback. | Every code has its own sentence; a blank or non-numeric duration gives `invalid_time` and "Enter a duration from 1 to 120 minutes." | Every code has its own sentence in `B10`; text such as `abc` in `B5` gives `invalid_time` and the same sentence |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | time `HH:MM`, same day | time field `<input type="time" id="start">` | cell `Check!B4`, typed as `HH:MM` |
| `durationMinutes` | whole number of minutes (1-120 to be available) | number field `<input type="number" id="duration" step="1">` | cell `Check!B5`, a number |
| `roomBlocked` | yes / no | checkbox switch "Room blocked for maintenance" | cell `Check!B6`, data-validation dropdown `yes` / `no` |
| `now` | time `HH:MM` (09:00 in the tests) | time field `<input type="time" id="now">`, default 09:00 | cell `Check!B3`, set to 09:00 |
| `bookings` | fixed list B1 10:00-11:00, B2 14:00-15:00, never changed | `BOOKINGS` constant in `src/bookings.ts`, rendered read-only | tab `Bookings`, rows B1 and B2 (start/end as text and in minutes) |
| `isAvailable` | true / false | result card "isAvailable: true/false" | cell `Check!B8`, formula → TRUE / FALSE |
| `reasonCode` | one of the six codes | result card "reasonCode: …" | cell `Check!B9`, nested `IF` formula |
| `message` | sentence the student sees | result card text | cell `Check!B10`, formula |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `src/validation.ts` → `validateRequest()`, `parseTime()`, `parseDuration()` | Rules 1-3: parses `start`/`now` as `HH:MM` and `durationMinutes`; returns `invalid_time` (not whole, ≤ 0, unreadable, end after 24:00), `past_time` (start ≤ now) or `too_long` (> 120), else the request in minutes |
| Availability calculation | `src/availability.ts` → `checkAvailability()` (and the Week 11 `availabilityReason()` kept for `canBook`); fixed data in `src/bookings.ts` | Calls validation, then rule 4 `room_blocked`, rule 5 `overlap` (`start < b.end && end > b.start`), rule 6 `available`; returns `{ isAvailable, reasonCode, overlapsWith, interval }`; only reads the frozen `BOOKINGS` |
| UI display | `src/App.tsx` → `runCheck()` and the result card; `src/messages.ts` → `messageFor()` | Reads the form, shows Available / Unavailable, `isAvailable`, `reasonCode` and the message as React text (no `innerHTML`); lists B1 and B2 |

### 4.2 How to run it

```text
cd week-12/app
npm install
npx vitest run        # 3 files, 51 tests (15 booking + 19 contract + 17 explain)
npm run build         # tsc --noEmit && vite build
npm run dev           # then open http://localhost:5173
npm audit
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
[The contract: README.md §3 (3.1-3.5) of week-12, given to the assistant as the file week-12/README.md.]

Act as a software engineering assistant. Implement the Smart Campus availability contract in my Week 11 Smart Campus project in week-12/app (React 18 + TypeScript, Vite 6, Vitest 2). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
Plan: keep the Week 10-11 rule function and its tests, add a contract layer on top.

Changed files
- src/validation.ts (new): validateRequest() implements rules 1-3 of §3.3 in order:
  invalid_time (duration not a whole number, <= 0, unreadable time, or end after 24:00),
  past_time (start <= now), too_long (> 120). parseTime() accepts only HH:MM 00:00-23:59;
  parseDuration() accepts only a plain decimal string or a number, so "abc", "" and HTML
  become invalid_time.
- src/availability.ts (added to): checkAvailability(request, bookings) calls the validation,
  then rule 4 room_blocked, rule 5 overlap with start < b.end && end > b.start (touching is
  allowed), rule 6 available. Returns { isAvailable, reasonCode, overlapsWith, interval }.
  The Week 11 availabilityReason()/canBook() are untouched so their 15 tests still apply.
- src/bookings.ts (new): ROOM_LABEL and BOOKINGS = B1 10:00-11:00 (600-660),
  B2 14:00-15:00 (840-900), fictional, Object.freeze'd so a check cannot change them (SC5).
- src/messages.ts (new): messageFor(decision) - one clear sentence per reason code (SC6).
- src/App.tsx: end-time field replaced by "Duration (minutes)" (type=number, step 1);
  current time defaults to 09:00; the result card shows Available/Unavailable, the message,
  isAvailable and reasonCode as plain React text; the list shows B1 and B2 from bookings.ts.
  The form has noValidate so the browser does not swallow invalid input before rule 1.
  The Week 11 "Explain availability" button stays; it is disabled when the input is invalid.
- src/styles.css: styles for the number field and the isAvailable / reasonCode line.
- src/contract.test.ts (new): T1-T8 of §3.5 plus rule order, touching B1, an end after
  24:00 and the hostile durations abc, -5, 1.5, empty and <img src=x onerror=alert(1)>.

Tests: I ran the new and the old suites locally with a minimal stand-in for Vitest
(19 + 15 passed) because npm install is blocked in my workspace; the real `npx vitest run`
runs in GitHub Actions on push - read its log, not my local count. I also ran T1-T7 by hand
in a browser on a bundle of the page and checked the booking list after them (T8).

Limitations: the current time is an input, not the clock; one day only, no dates; times
are whole minutes; no booking is ever saved; the page was rendered with React 19 from my
workspace for screenshots (the project pins React 18.3.1); the Google fonts did not load
in my workspace, so the screenshots use fallback fonts; npm audit reports 6 dev-dependency
advisories (vite/vitest/esbuild/tinypool) that I did not upgrade, since that changes versions.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `src/validation.ts` (new) | rules 1-3 as `validateRequest()` | accept | Matches §3.3 rules 1-3 and their order; I checked `start <= now` (equal is past) and `> 120` against T5/T6 and the README |
| `src/availability.ts` | added `checkAvailability()`; old `availabilityReason()` untouched | accept | Overlap is exactly `start < b.end && end > b.start`, rules 4-6 in order; no existing rule changed, so the Week 10-11 tests still pass (15/15 in CI) |
| `src/bookings.ts` (new) | B1 600-660, B2 840-900, frozen | accept | The fixed data of §3.1; the old page had 11:00-12:00 and 13:30-14:30, which the contract replaces |
| `src/messages.ts` (new) | one sentence per code | accept | Every code has its own sentence (SC6); the invalid_time sentence names all three causes (whole number, 1-120, ends by 24:00), not only "1 to 120" |
| `src/App.tsx` | duration field, result card with `isAvailable` and `reasonCode`, B1/B2 list | accept | Start + duration as the contract asks; text rendered by React, no `innerHTML`; `noValidate` keeps empty input reaching rule 1 |
| `src/styles.css` | number field and result-line styles | accept | Presentation only |
| `src/contract.test.ts` (new) | T1-T8 and hostile inputs | accept | Inputs and expected codes copied from §3.5; real CI run: 19/19 |
| `.github/workflows/week-12.yml` (new, repo root) | runs install, Vitest, build, `npm audit` on push to week-12 | accept | The workspace could not install packages; CI gives the real test output. Not part of `app/` |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

`code-desktop.png` (1280 px): T2 on the page: now 09:00, start 10:30, 60 minutes, not blocked → **Unavailable**, "Overlaps the booking 10:00-11:00.", `isAvailable false`, `reasonCode overlap`; the schedule shows B1 10:00-11:00 and B2 14:00-15:00. `code-narrow.png` (390 px, phone width): T7: start 13:00, 60 minutes → **Available**, "Room A-101 is available 13:00-14:00.", `isAvailable true`, `reasonCode available`; the panels stack in one column. The existing `@media (max-width: 760px)` layout already handled phone width; I only gave the new number field the same style as the time fields. Both screenshots come from the page bundled with esbuild in the assistant's workspace and opened in headless Chrome (Playwright), because Vite could not be installed there; the fonts fall back to system fonts.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min, not blocked, now 09:00 | Available · `available` | Available · "Room A-101 is available 11:30-12:30." · isAvailable true · `available` | PASS | | |
| T2 | 10:30, 60 min, not blocked, now 09:00 | Unavailable · `overlap` | Unavailable · "Overlaps the booking 10:00-11:00." · isAvailable false · `overlap` | PASS | | |
| T3 | 11:30, 60 min, blocked = yes, now 09:00 | Unavailable · `room_blocked` | Unavailable · "Room A-101 is blocked." · isAvailable false · `room_blocked` | PASS | | |
| T4 | 11:30, 0 min, now 09:00 | validation error · `invalid_time` | Unavailable · "Enter a duration from 1 to 120 minutes, as a whole number, that ends by 24:00." · `invalid_time` | PASS | | |
| T5 | 11:30, 121 min, now 09:00 | validation error · `too_long` | Unavailable · "A booking can last at most 120 minutes." · `too_long` | PASS | | |
| T6 | 08:00, 30 min, now 09:00 | validation error · `past_time` | Unavailable · "Choose a start time later than now." · `past_time` | PASS | | |
| T7 | 13:00, 60 min (ends when B2 starts), now 09:00 | Available · `available` | Available · "Room A-101 is available 13:00-14:00." · isAvailable true · `available` | PASS | | |
| T8 | run T1-T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | after T1-T7 on the page the list still reads B1 10:00-11:00 and B2 14:00-15:00 (text identical before and after); `BOOKINGS` is frozen; contract.test.ts T8 passed in CI · `unchanged` | PASS | | |

---

Code-based side: T1-T7 were typed into the page in headless Chrome by a Playwright script (fill the fields, click *Check availability*, read the result card), on the esbuild bundle of commit 54b1022; T8 compares the booking list text before and after. The same eight cases are also unit tests in `src/contract.test.ts` (19/19 in GitHub Actions run 47655675048).

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
