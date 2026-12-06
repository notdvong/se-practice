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
| Builder | Google Sheets (web), one spreadsheet `smartschecker` with tabs `Check` and `Bookings` |
| Plan (must be a free one: say so) | free: a personal Google account, no Google Workspace subscription, nothing bought |
| Built-in AI used (`no`, or `yes` and for what) | no (Gemini in Sheets was not used); the sheet's formulas were drafted by Claude Code and imported as an .xlsx, then checked in Sheets (see 5.4) |
| Export (what is in `lowcode/`) | `smartschecker.xlsx` (File → Download → Microsoft Excel, formulas and data validation included), `smartschecker-Check.csv` and `smartschecker-Bookings.csv` (File → Download → CSV, one per tab) |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | cell `Check!B4` (yellow), a time typed as `HH:MM`; helper `B12` = `start_min` |
| Duration control | cell `Check!B5` (yellow), a number of minutes; anything else is treated as not a number |
| Room-status control | cell `Check!B6`, data-validation dropdown with exactly `yes` / `no` |
| Current-time control | cell `Check!B3` (yellow), set to 09:00 for every case; helper `B13` = `now_min`. The sheet never reads the clock |
| Bookings data (where B1 and B2 live) | tab `Bookings`, rows 2-3: B1 10:00-11:00 (600-660), B2 14:00-15:00 (840-900). Requests are never stored: there is no requests table and no form that appends rows |
| Availability workflow (the rules, in order) | one nested `IF` in `Check!B9` (`reasonCode`): rule 1 `invalid_time` (unreadable time, duration not a number, not whole, ≤ 0, end > 1440) → 2 `past_time` (start_min ≤ now_min) → 3 `too_long` (> 120) → 4 `room_blocked` (B6 = yes) → 5 `overlap` (`COUNTIFS` of bookings with start_min < end and end_min > start) → 6 `available`. `B8` and `B10` are derived from `B9` |
| Expressions or scripts (paste each one) | `B12` `=IFERROR(HOUR(B4)*60+MINUTE(B4),"")` · `B13` `=IFERROR(HOUR(B3)*60+MINUTE(B3),"")` · `B14` `=IFERROR(B12+B5,"")` · `B9` `=IF(OR(B12="",B13="",NOT(ISNUMBER(B5))),"invalid_time",IF(OR(B5<>INT(B5),B5<=0,B12+B5>1440),"invalid_time",IF(B12<=B13,"past_time",IF(B5>120,"too_long",IF(B6="yes","room_blocked",IF(COUNTIFS(Bookings!D2:D3,"<"&(B12+B5),Bookings!E2:E3,">"&B12)>0,"overlap","available"))))))` · `B8` `=B9="available"` · `B10` `=IF(B9="available","Room A-101 is available "&TEXT(B12/1440,"hh:mm")&"-"&TEXT(B14/1440,"hh:mm")&".",IF(B9="overlap","Overlaps the booking "&IF(AND(B12<Bookings!E2,B14>Bookings!D2),Bookings!B2&"-"&Bookings!C2,Bookings!B3&"-"&Bookings!C3)&".",IF(B9="room_blocked","Room A-101 is blocked.",IF(B9="too_long","A booking can last at most 120 minutes.",IF(B9="past_time","Choose a start time later than now.","Enter a duration from 1 to 120 minutes, as a whole number, that ends by 24:00.")))))` · no Apps Script |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| Separate deterministic booking rules from presentation (deck slide 25) | Not possible in one sheet: the rules and the display are cells on the same tab. I kept inputs, outputs and helpers in separate labelled blocks, and the data on its own tab |
| Automated tests (T1-T8 as code) | Sheets has no test runner on the free plan. T1-T8 were typed by hand into B3-B6 and read off B8-B10, one screenshot per case |
| `start` and `now` checked as strict `HH:MM` | Sheets converts what is typed into its own time value, so a value like `9:5` or `25:00` is reinterpreted by Sheets, not rejected by my rule. Only a value `HOUR()` cannot read becomes `invalid_time`. Not one of T1-T8, recorded as a limitation |
| Review of a change as a diff | Only File → Version history (who changed which cell, when); no line diff, no pull request. The export was committed to git by hand |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

None of the results is simulated: every value in B8-B10 in the screenshots and in the CSV export was computed by the sheet's own formulas from the inputs typed into B3-B6. Two things to label honestly: (1) the formulas were not configured by clicking in the builder; Claude Code wrote them into an .xlsx that I imported into Google Sheets (File → Import → Replace spreadsheet), and I checked them there (the formula bar of `lowcode-T1.png` shows them as `ЕСЛИОШИБКА(ЧАС(B3)*60+МИНУТЫ(B3);"")` because my Google account's language is Russian; Sheets only displays function names in the account's language, and the exported .xlsx stores the standard names, `IFERROR(HOUR(B3)*60+MINUTE(B3),"")`). (2) The sheet is a calculator, not a booking app: there is no "Check" button, the outputs recompute on every edit, and no request is ever saved.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min, not blocked, now 09:00 | Available · `available` | Available · "Room A-101 is available 11:30-12:30." · isAvailable true · `available` | PASS | B8 TRUE · B9 `available` · B10 "Room A-101 is available 11:30-12:30." (`lowcode-T1.png`) | PASS |
| T2 | 10:30, 60 min, not blocked, now 09:00 | Unavailable · `overlap` | Unavailable · "Overlaps the booking 10:00-11:00." · isAvailable false · `overlap` | PASS | B8 FALSE · B9 `overlap` · B10 "Overlaps the booking 10:00-11:00." (`lowcode-T2.png`) | PASS |
| T3 | 11:30, 60 min, blocked = yes, now 09:00 | Unavailable · `room_blocked` | Unavailable · "Room A-101 is blocked." · isAvailable false · `room_blocked` | PASS | B8 FALSE · B9 `room_blocked` · B10 "Room A-101 is blocked." (`lowcode-T3.png`) | PASS |
| T4 | 11:30, 0 min, now 09:00 | validation error · `invalid_time` | Unavailable · "Enter a duration from 1 to 120 minutes, as a whole number, that ends by 24:00." · `invalid_time` | PASS | B8 FALSE · B9 `invalid_time` · B10 "Enter a duration from 1 to 120 minutes, as a whole number, that ends by 24:00." (`lowcode-T4.png`) | PASS |
| T5 | 11:30, 121 min, now 09:00 | validation error · `too_long` | Unavailable · "A booking can last at most 120 minutes." · `too_long` | PASS | B8 FALSE · B9 `too_long` · B10 "A booking can last at most 120 minutes." (`lowcode-T5.png`) | PASS |
| T6 | 08:00, 30 min, now 09:00 | validation error · `past_time` | Unavailable · "Choose a start time later than now." · `past_time` | PASS | B8 FALSE · B9 `past_time` · B10 "Choose a start time later than now." (`lowcode-T6.png`) | PASS |
| T7 | 13:00, 60 min (ends when B2 starts), now 09:00 | Available · `available` | Available · "Room A-101 is available 13:00-14:00." · isAvailable true · `available` | PASS | B8 TRUE · B9 `available` · B10 "Room A-101 is available 13:00-14:00." (`lowcode-T7.png`) | PASS |
| T8 | run T1-T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | after T1-T7 on the page the list still reads B1 10:00-11:00 and B2 14:00-15:00 (text identical before and after); `BOOKINGS` is frozen; contract.test.ts T8 passed in CI · `unchanged` | PASS | after T1-T7 the `Bookings` tab still holds exactly B1 10:00-11:00 and B2 14:00-15:00, two rows, nothing appended (`lowcode-T8-bookings.png`, `lowcode/smartschecker-Bookings.csv`) · `unchanged` | PASS |

Code-based side: T1-T7 were typed into the page in headless Chrome by a Playwright script (fill the fields, click *Check availability*, read the result card), on the esbuild bundle of commit 54b1022; T8 compares the booking list text before and after. The same eight cases are also unit tests in `src/contract.test.ts` (19/19 in GitHub Actions run 47655675048). Low-code side: I typed each case into the yellow cells of my own Google Sheet by hand and took one screenshot per case; the values were produced by the sheet's formulas, not typed into the output cells.

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went. Code-based: the assistant's working time in the Claude Code session, from `date` stamps at each phase boundary (setup 18:28-18:31, implementation 18:31-18:32, testing 18:32-18:34; no code defect found, so no debugging); my own reading and review time is not in it. Low-code: my own time with a phone stopwatch (setup = opening Sheets and importing, implementation = checking the formulas and dropdown, testing = T1-T8 and the hostile inputs).

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 3 | 3 |
| Implementation | 1 | 5 |
| Debugging | 0 | 0 |
| Testing | 2 | 11 |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 1 | 1 |

The unresolved code defect is the 6 `npm audit` advisories in the dev tooling (§8). The unresolved low-code defect is that `start`/`now` are not checked as strict `HH:MM` (§5.3 row 3). Neither changes a T1-T8 result.

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | a git diff in the pull request, plus the CI run (Vitest 51 tests, `tsc`, build) on every push | File → Version history shows which cells changed and who changed them; no line diff, no automatic test |
| How it is exported | it is already plain files: `app/src/*.ts(x)`; `npm run build` makes a static `dist/` | File → Download as .xlsx / .csv / .pdf; the .xlsx keeps the formulas, the .csv only the values |
| How it is version-controlled | git, branch `week-12`, one commit per step | Google's version history inside the file; the export in `lowcode/` was committed to git by hand, once |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Implementation + debugging took 1 minute for the code build (assistant time) and 5 minutes for the sheet (my time) | measured |
| Running T1-T8 took 2 minutes on the code build (scripted browser run, repeatable in CI) and 11 minutes by hand in the sheet | measured |
| The two minute counts are not a fair race: one is an AI working, the other is me clicking, so neither number shows which tool is faster for a person | impression |
| The nested `IF` in `B9` would be hard to change safely once a seventh rule or a third booking is added | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | How the message is built; duration `abc`, `-5`, `<img src=x onerror=alert(1)>` on each build | ok | ok | Code: the message and codes are React text nodes, no `innerHTML`/`dangerouslySetInnerHTML` in `src/` (grep); all three give `invalid_time` (`contract.test.ts`, browser run). Sheet: all three give `invalid_time` (`lowcode-dast-*.png`); the `<img>` text stays text in the cell |
| Permissions and public sharing | Who can open or edit each build | ok | issue | Code: runs locally only, not deployed (AGENTS.md forbids it); the repo is public but holds fictional data only. Sheet: Share → General access is set to **Anyone with the link**, so anyone who gets the URL can open the sheet. The data is fictional, so nothing leaks today, but it is the deck's example of a finding; the fix is to set it back to Restricted |
| Secrets | Keys or tokens in the source, the sheet and the screenshots | ok | ok | Code: checker A2 clean (no key-like strings, no `.env`); no API key used at all. Sheet: no Apps Script, no API connection; the screenshots show only fictional data |
| Connector access | Which data sources each build reads, with whose rights | ok | ok | Code: none; the bookings are a constant in `src/bookings.ts`. Sheet: no connected data source, no IMPORTRANGE/IMPORTDATA; it reads only its own `Bookings` tab under my account |
| Dependency and platform updates (SCA) | `npm audit` on the code build; who patches the builder | issue | n/a | Code: `npm audit` in CI: 6 vulnerabilities (3 moderate, 1 high, 2 critical) in dev tooling (vite, vitest, esbuild, tinypool), not upgraded. Sheet: n/a for me - Google patches Sheets; I cannot see or audit its components, I can only trust the vendor |
| Safe manual runtime checks (DAST) | The hostile inputs typed into my own running builds, watching for a popup or HTML | ok | ok | Code: Playwright run on my own page: no dialog fired, 0 `<img>` in the result card. Sheet: no popup, the text shown as-is (`lowcode-dast-img.png`). No third-party system scanned |

**Only my own builds and my own account were tested:** yes

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | §6: T1-T8 PASS on both; code also 19/19 contract tests in CI, sheet by hand with one screenshot per case |
| Build and repair time | 1 min (1 + 0) | 5 min (5 + 0) | §7.1 implementation + debugging; code minutes are assistant time, low-code minutes are mine |
| Customization | full: any rule, layout, phone layout, tests | limited: cells, formulas, dropdown; no button, no layout for phones | code-narrow.png vs the sheet screenshots; §5.3 rows 1-2 |
| Security controls | React escaping, input parsing, CI; 6 open dev-dependency advisories | Google account sharing (found as Anyone with the link: an issue), version history; platform not auditable by me | §8 rows 1, 2 and 5 |
| Versioning / portability | git diff per commit; runs anywhere Node runs | version history inside Google; the .xlsx export keeps the formulas with standard English names, but the logic lives only in cells and was not re-run in another tool | §7.3, `lowcode/smartschecker.xlsx` (cell B9) |
| Ongoing cost | 0: free tools, local run; my time to patch dependencies | 0: free personal Google account; Google decides the limits and the updates | §5.1 plan, §8 row 5 |

### 9.2 The comparison prompt and the answer

Sent to Claude (claude-opus-5-5), in the same Claude Code session that built the code and wrote the sheet's formulas, so it is **not** an independent reviewer; I checked its claims myself in 9.3.

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.

[Pasted with it: lab-report.md §3 (contract), §5.2-5.4 (the sheet's configuration and limits), §6 (T1-T8 table), §7 (minutes, counts, review/versioning) and §8 (security checklist), as committed at 433ee08.]
```

The answer, unedited:

```text
Correctness. On the evidence given, both builds meet the contract for T1-T8: each row shows the observed reasonCode equal to the expected one, and both sides keep B1 and B2 unchanged (T8). The code build has stronger evidence: the same cases run as automated tests (contract.test.ts, 19/19 in CI) and in a scripted browser run, so they can be repeated on every change. The sheet's results rest on eleven hand-made screenshots of one run; a later edit to B9 would not be re-tested automatically. Neither side tests inputs outside T1-T8 equally: the code build parses HH:MM strictly, the sheet relies on Google's own time conversion (your §5.3 says so), so "25:00" or a typed date could behave differently between the two. Evidence to verify: type 25:00 and 9:5 into both start fields and compare reasonCode.

Maintainability. The code build keeps validation, calculation and display in separate files with names; the sheet keeps all six rules in one nested IF in B9. Adding a rule or a third booking means editing that one expression and its overlap ranges (D2:D3, E2:E3 are fixed ranges, so a B3 row would be ignored). Evidence: add a third booking row and run a request that overlaps only it.

Portability. The code build is plain files in git and builds with npm. The sheet exports to .xlsx with formulas, but its logic only exists as cell formulas, it showed in a localized form (Russian function names) in the editor, and COUNTIFS/TEXT formats may differ in other spreadsheet tools. Evidence: open lowcode/smartschecker.xlsx in another tool (LibreOffice, Excel) and re-run T1-T8.

Cost. Both are zero in money on the evidence given. The code build costs maintenance time (6 open npm audit advisories). The sheet's cost is lock-in to a vendor's free tier, whose limits and terms can change. Unsupported assumption: that "free" stays free; nothing in the evidence shows the plan's terms.

Security. Do not count the sheet as secure because Google runs it. Its main control is sharing; the report says Restricted is the default "not changed", but there is no screenshot of the Share dialog - that is an assumption until shown. Evidence: a screenshot of Share → General access, and of File → Version history. The sheet cannot be dependency-audited by you, so its SCA row is n/a, not ok. The code build's audit finds 2 critical advisories (tinypool) - they are in dev/test tooling; verify they do not reach the shipped page by listing what dist/ contains and that package.json dependencies are only react and react-dom. Both builds handled the XSS input as text. Unsupported in the minutes: comparing 1 minute of assistant time against 5 minutes of human time says nothing about which build is faster for a student; time both done by the same person to compare.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| "Both builds meet the contract for T1-T8 ... both keep B1 and B2 unchanged (T8)" | §6 against README §3.5, the eleven `lowcode-*.png` screenshots, `lowcode/smartschecker-Bookings.csv` (still two rows), CI run 47655675048 (contract.test.ts 19/19) | confirmed |
| "The overlap ranges D2:D3, E2:E3 are fixed, so a third booking row would be ignored" | Read `B9` in `lowcode/smartschecker.xlsx`: `COUNTIFS(Bookings!D2:D3,…,Bookings!E2:E3,…)` - the ranges stop at row 3, so a row 4 is outside them. I did not add a row 4 and run it | plausible |
| "The 2 critical npm advisories are in dev/test tooling and do not reach the shipped page" | `package.json`: `dependencies` are only `react` and `react-dom`; tinypool, vitest, vite and esbuild are dev-only; the CI `vite build` log lists only `dist/index.html`, one CSS and one JS file. I did not inspect the JS bundle line by line | confirmed |
| "Sharing is Restricted ... is an assumption until shown" (no Share-dialog screenshot) | There is no screenshot of Share → General access in `evidence/`. When I opened the dialog, it said Anyone with the link, not Restricted, so the claim was right to doubt it; §8 now records it as an issue | confirmed |
| "[the sheet] showed in a localized form (Russian function names) in the editor" as a portability risk | The Russian names are only how Sheets displays functions for an account set to Russian. `lowcode/smartschecker.xlsx` stores `IFERROR`, `HOUR`, `COUNTIFS` in English (read with openpyxl), so the locale does not travel with the file | unsupported |

### 9.4 My recommendation

**Recommended:** code-based

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

Code-based. Both builds passed 8/8 (§6), so correctness does not decide it. What decides it is everything after the first run: the code build re-runs T1-T8 automatically (19/19 contract tests, 51 in all, on every push), its changes are reviewed as git diffs, and its rules sit in named files, while the sheet needed 11 minutes of hand testing (§7.1) and keeps all six rules in one nested IF with fixed booking ranges. The sheet was quick to set up (3 + 5 minutes) and good for a one-off demo, but its one advantage in §8, Google handling the platform, is also something I cannot audit (SCA n/a), and its main control, sharing, was set to Anyone with the link, which is an issue. The code build's real cost is the 6 npm audit advisories, which I can see and fix.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | |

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

During this project, I used AI to help me with the code-based part and compare it with my spreadsheet version. I was able to see that both versions passed all 8 tests (T1-T8), so they worked according to the main requirements. One thing I found interesting was that testing the code version took only 2 minutes, while testing the spreadsheet manually took 11 minutes. However, both versions still had some problems. For example, the spreadsheet formula does not check bookings beyond the first two, and the code version had 6 security issues in its development tools. Working on this project helped me see that using AI makes development easier, while checking its results is still important.
