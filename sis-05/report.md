# SIS #05 — Report

**Name:** Bolat Askar
**Group:**
**Date:** 6 December 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Smart Campus Room Availability Checker - a page that tells a student whether the fictional Room A-101 is free for a start time and a duration, with one of six reason codes |
| Language and stack | TypeScript, React 18.3.1, Vite 6.0.5, Vitest 2.1.8 (Node 22 in CI) |
| Where it comes from (my own / Smart Campus / other: say what) | Smart Campus: my own app as it is now on branch `week-12` (`week-12/app` at bdb641c), copied unchanged. Nothing in this report is copied from my Week 10 or 11 worksheets |
| Baseline commit — the project brought in unchanged (§3 of the README) | 86c7316 |
| Assistant (tool) | Claude Code (cloud session on claude.ai) |
| Exact model (with its version, or `not displayed`) | claude-opus-5-5 |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | GitHub Actions (`.github/workflows/sis-05.yml`, ubuntu-latest, Node 22) on every push to `sis-05`; the assistant's cloud workspace for read-only probes (it cannot install npm packages) |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/index.html` loads `src/main.tsx`, which mounts `src/App.tsx` (the page) |
| Modules | `src/validation.ts` parses HH:MM and the duration (rules 1-3); `src/availability.ts` the reason codes, `availabilityReason()` and `checkAvailability()`; `src/booking.ts` the old `canBook()` interface; `src/bookings.ts` the frozen B1/B2; `src/messages.ts` the sentence per code; `src/explain.ts` the explanation adapter (mock) with fallback |
| Dependencies (and where they are declared) | `project/package.json`: react and react-dom 18.3.1; dev: typescript 5.7.2, vite 6.0.5, vitest 2.1.8, @vitejs/plugin-react 4.3.4, @types/react(-dom). Exact versions, but **no lockfile** |
| Tests | `src/booking.test.ts` (15), `src/contract.test.ts` (19), `src/explain.test.ts` (17): Vitest, `vite.config.ts` includes `src/**/*.test.ts` |
| Build / run scripts | `package.json` scripts: `dev` (`vite --host 0.0.0.0`), `test` and `test:unit` (`vitest run`), `build` (`tsc --noEmit && vite build`). No `lint` script |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `npm ci` | build | yes | fail | npm error EUSAGE: needs a package-lock.json, there is none |
| `npm install` | build | yes | pass | installs, then reports 6 vulnerabilities (3 moderate, 1 high, 2 critical) |
| `npm run test:unit` | test | yes | pass | 3 files, 51 tests passed (output in 2.3) |
| `npx tsc --noEmit` | type | yes | pass | no output, exit 0 |
| `npm run lint` | lint | no | missing | npm error Missing script: "lint" |
| `npm run build` | build | yes | pass | `dist/` built in 497 ms |
| `npm run dev` | run | yes | not run | a long-running server; CI cannot keep it open. The page was opened in Week 12 (screenshots there) |
| `npm audit` | test | yes | fail | 6 vulnerabilities, exit 1 (vitest/@vitest/mocker, esbuild, tinypool) |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
$ npm run test:unit   # GitHub Actions run 47675265458, commit c4dbeb4 (project = baseline 86c7316)

> smart-campus-room-checker@1.0.0 test:unit
> vitest run --reporter=verbose


 RUN  v2.1.8 /home/runner/work/se-practice/se-practice/sis-05/project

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
   Start at  16:48:40
   Duration  471ms (transform 280ms, setup 0ms, collect 450ms, tests 90ms, environment 0ms, prepare 199ms)
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | No lockfile: transitive versions are resolved fresh on every install, and `npm ci` cannot run | `ls project/package-lock.json` → no such file; CI run 47675265458: `npm ci` → `npm error code EUSAGE … can only install with an existing package-lock.json` | fact |
| 2 | No lint check configured | `npm run lint` → `npm error Missing script: "lint"`; no `.eslintrc*` / `eslint.config.*`, yet `src/explain.ts:94` has `// eslint-disable-next-line no-control-regex` | fact |
| 3 | No README: setup and checks are written nowhere a person would look first | `project/` at 86c7316 has no `README.md` (only `AGENTS.md`) | fact |
| 4 | `AGENTS.md` is stale: it sends an agent to the wrong files | `project/AGENTS.md:9-10` at 86c7316: "The booking rule lives in `src/booking.ts` … the tests are in `src/booking.test.ts`", but the rules are in `availability.ts`/`validation.ts` and there are two more test files | fact |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | The contract holds: T1-T8 give the expected reason code (available, overlap, room_blocked, invalid_time, too_long, past_time, available, bookings unchanged) | `npm run test:unit` → `src/contract.test.ts` "Week 12 contract, T1-T8" all pass |
| AC2 | Hostile input is safe: `abc`, `-5`, `1.5`, empty and `<img src=x onerror=alert(1)>` as the duration give `invalid_time`, and results are rendered as text | `npm run test:unit` → `contract.test.ts` "rule order and hostile input"; `grep -rn "innerHTML" src/` finds nothing |
| AC3 | The types check and the production build succeeds | `npx tsc --noEmit` and `npm run build` exit 0 in CI |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | improved: rewritten under the seven headings; the old file named stale files (weakness 4) and had no destructive-command rule |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | not sure, I pasted it: Claude Code reads CLAUDE.md automatically, not AGENTS.md, so the assistant was given AGENTS.md as file content (it read the file) before each task |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `## Purpose` |
| Architecture | `## Architecture` (a table, one row per file, plus the rule order) |
| Setup | `## Setup` |
| Safe commands | `## Safe commands` (table of six commands, all exist; notes there is no lint script) |
| Coding conventions | `## Coding conventions` |
| Test expectations | `## Test expectations` |
| Forbidden actions | `## Forbidden actions`: secrets, production deploys, destructive commands, unreviewed dependency changes, plus no merge without a human |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

<!-- One problem: the file and lines, and why it makes the code harder to change. Write below this line -->

The rule chain was written twice. `src/availability.ts:23-37` (`availabilityReason()`, used by `canBook()` and its 15 tests) checks invalid → past → too long → blocked → overlap on minutes; `src/validation.ts:44-56` plus `src/availability.ts:58-75` (`validateRequest()` + `checkAvailability()`, used by the page) repeat the same chain for form values. They had already drifted: only `availabilityReason()` rejects malformed bookings (line 31, fail closed); `checkAvailability()` would treat a booking with end < start as free. Every rule change had to be made in two places, and nothing failed if one was forgotten.

### 4.2 The pattern I evaluated

<!-- Strategy, Adapter, or another you can name; what it would change for this problem. Write below this line -->

Strategy: each rule becomes one object `{ code, fails(context) }`, and the rules sit in one ordered list. Both entry points build the same context (minutes, now, blocked, bookings) and ask one `decide()` for the first rule that fails. The order of the list is the contract's order, so the order is written once. Adapter does not fit: the problem is not two incompatible interfaces but one policy written twice. The cost: one more file and one level of indirection for six short conditions.

### 4.3 My decision, before and after

**Decision:** applied

<!-- Why, and the structure before and after (functions, modules, or a diagram in a code block). Write below this line -->

Applied, because the duplication had already produced a real difference (malformed bookings) and the next rule change would have to be made twice. Commit 447e1e0.

```text
Before                                          After
availability.ts                                 rules.ts (new)
  availabilityReason()  5 ifs (rules 1-5)         RULES = [invalid_time, past_time, too_long,
  checkAvailability()   validateRequest()                  room_blocked, overlap]   (strategy objects)
                        + 2 ifs (blocked, overlap) decide(context, rules = RULES)
validation.ts                                   availability.ts
  validateRequest()     3 ifs (rules 1-3)         availabilityReason() -> decide()
                                                  checkAvailability()  -> parseRequest() + decide()
                                                validation.ts
                                                  parseRequest()       parse only
                                                  validateRequest()    -> decide(…, first three RULES)
```

The page now also fails closed on malformed bookings, because the overlap rule is shared. Public functions and their results are unchanged: the same 51 tests pass (4.4).

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
$ npm run test:unit   # GitHub Actions run 47675820937, commit 447e1e0 (after the Strategy refactor)

> smart-campus-room-checker@1.0.0 test:unit
> vitest run --reporter=verbose


 RUN  v2.1.8 /home/runner/work/se-practice/se-practice/sis-05/project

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
   Start at  16:54:14
   Duration  476ms (transform 209ms, setup 0ms, collect 312ms, tests 89ms, environment 0ms, prepare 214ms)

$ npx tsc --noEmit
(no output, exit 0)

$ npm run build
> tsc --noEmit && vite build

vite v6.0.5 building for production...
transforming...
✓ 33 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.47 kB │ gzip:  0.31 kB
dist/assets/index-QZYGa-cg.css    8.46 kB │ gzip:  2.63 kB
dist/assets/index-CoTPKpBq.js   157.31 kB │ gzip: 50.84 kB
✓ built in 545ms
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | | | | | | | | | | | |
| R2 | | | | | | | | | | | |
| R3 | | | | | | | | | | | |
| R4 | | | | | | | | | | | |
| R5 | | | | | | | | | | | |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R?** —
2. **R?** —

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | | |
| 1b | Lint or type check | | |
| 1c | Build or run from a clean copy | | |
| 1d | Pinned dependencies | | |
| 2a | README accurate | | |
| 2b | Reproducible setup | | |
| 2c | `AGENTS.md` with safe commands and forbidden actions | | |
| 3a | CI | | |
| 3b | Logging an agent can read | | |
| 3c | Security safeguards | | |
| 3d | Review gate before merge | | |

### 7.2 The level and the missing evidence

**Level:** (0, 1, 2 or 3 — by the 80% rule)

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
-

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
(paste here)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | |
| Isolation (branch or worktree) | |
| Allowed files | |
| Commands | |
| Time limit | |
| Prohibited operations | |
| Required artifacts | |
| Human approval, failure and rollback | |

### 9.2 Release decision

**Decision:** GO / CONDITIONAL / NO-GO

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
