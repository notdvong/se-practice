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
| `start` | time `HH:MM`, same day | `<input type="time" id="start">` | cell `Check!B4`, typed as `HH:MM` |
| `durationMinutes` | whole number of minutes (1-120 to be available) | `<input type="number" id="duration" step="1">` | cell `Check!B5`, a number |
| `roomBlocked` | yes / no | checkbox switch "Room blocked for maintenance" | cell `Check!B6`, data-validation dropdown `yes` / `no` |
| `now` | time `HH:MM` (09:00 in the tests) | `<input type="time" id="now">`, default 09:00 | cell `Check!B3`, set to 09:00 |
| `bookings` | fixed list B1 10:00-11:00, B2 14:00-15:00, never changed | `BOOKINGS` constant in `src/bookings.ts`, rendered read-only | tab `Bookings`, rows B1 and B2 (start/end as text and in minutes) |
| `isAvailable` | true / false | result card "isAvailable: true/false" | cell `Check!B8`, formula → TRUE / FALSE |
| `reasonCode` | one of the six codes | result card "reasonCode: …" | cell `Check!B9`, nested `IF` formula |
| `message` | sentence the student sees | result card text | cell `Check!B10`, formula |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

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
| T1 | 11:30, 60 min, not blocked, now 09:00 | Available · `available` | | | | |
| T2 | 10:30, 60 min, not blocked, now 09:00 | Unavailable · `overlap` | | | | |
| T3 | 11:30, 60 min, blocked = yes, now 09:00 | Unavailable · `room_blocked` | | | | |
| T4 | 11:30, 0 min, now 09:00 | validation error · `invalid_time` | | | | |
| T5 | 11:30, 121 min, now 09:00 | validation error · `too_long` | | | | |
| T6 | 08:00, 30 min, now 09:00 | validation error · `past_time` | | | | |
| T7 | 13:00, 60 min (ends when B2 starts), now 09:00 | Available · `available` | | | | |
| T8 | run T1-T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | | | | |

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
