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

Claude Code (claude-opus-5-5) was told in the prompt that it is read-only, and for this exchange it used only reading tools (it read `AGENTS.md`, `README.md`, `package.json`, `src/*.ts`, `src/App.tsx` at commit 447e1e0) and wrote its answer outside the repository. Before and after: `git status --short` printed nothing and HEAD stayed 447e1e0. It ran no command during the review; it was not given the CI logs.

What you sent, exactly:

```text
Review the Smart Campus project I pasted (AGENTS.md, package.json, src/*.ts, src/App.tsx). You are read-only: do NOT modify, create or delete any file and do not propose to run commands that change files. Propose concrete risks in these categories: correctness, maintainability, security, dependency, agent operations. For each give the file and line, why it is a risk, and how I could verify it. Do not invent test results or command output; if you did not see something, say it is unverified.
```

The answer, pasted unedited:

```text
Read-only review of the Smart Campus project (files read: AGENTS.md, README.md, package.json, src/*.ts, src/App.tsx). I modified nothing and ran nothing; every point below is from reading the code, so each still needs your check.

1. correctness - src/explain.ts:74. The fallback text for invalid_time says "The start time must be before the end time, within one day." The page now takes a start and a DURATION (App.tsx, validation.ts), so this sentence describes an input the user no longer has. Verify: find out whether an invalid_time decision can reach explainAvailability() from the page (App.tsx:39 sets `decided` only when there is an interval), and call fallbackExplanation('invalid_time') directly.

2. security - package.json:7. `"dev": "vite --host 0.0.0.0"` serves the dev server on every network interface, not only localhost. Together with the esbuild advisory you may see in npm audit (GHSA-67mh-4wv8-2f99, esbuild <= 0.24.2 lets any website send requests to the dev server and read the response), the source code is exposed to other devices on the same Wi-Fi and to web pages while `npm run dev` runs. Verify: read package.json and run `npm audit`; start `npm run dev` and look at the "Network:" URL Vite prints.

3. dependency - project root. There is no package-lock.json. package.json pins the direct versions exactly, but every transitive dependency (esbuild, tinypool, rollup ...) is resolved fresh at each install, so two installs can differ and `npm ci` cannot be used. Verify: `ls package-lock.json`; `npm ci`.

4. dependency - devDependencies vitest 2.1.8 / vite 6.0.5. I expect npm audit to report advisories in vitest's dependencies (tinypool, @vitest/mocker) and esbuild. I have not run it, so I cannot give the count; the fix may need versions outside the pinned ones. Verify: `npm audit`.

5. agent operations - package.json scripts / src/explain.ts:96. There is no lint script and no ESLint config, yet explain.ts carries an `eslint-disable-next-line` comment. An agent asked to "run the linter" has no command to run and may invent one or install ESLint without approval. Verify: `npm run lint`; look for .eslintrc / eslint.config.*.

6. correctness - src/App.tsx:93-95 and rules.ts. The current time is a form field the user can change, and the rules never read the clock. Setting "Current time" to 07:00 makes a 08:00 request pass past_time even if it is really 10:00. Fine for a demo, wrong for a real booking check. Verify: checkAvailability({start:'08:00', durationMinutes:'30', now:'07:00', roomBlocked:false}, BOOKINGS).

7. maintainability - src/validation.ts (INPUT_RULES). The input rules are selected by matching code strings in an array. A typo or a renamed code in that array would silently drop a rule from validateRequest() while the page path (decide with all RULES) keeps it. Verify: change one string in a scratch copy and see whether `tsc` complains.

8. security - src/App.tsx:139-141. A "Simulate API failure" checkbox is part of the shipped page. It only switches between two local mock adapters, so it is not exploitable, but a debug control in the user interface is easy to forget when a real adapter is added. Verify: read App.tsx and explain.ts mockFailingAdapter.

9. agent operations - AGENTS.md "Do not merge". The rule that a human approves every pull request is written down only; I cannot see from the files whether the repository enforces it (branch protection, required reviews). Unverified. Verify: the repository settings or `gh api repos/<owner>/<repo>/branches/main/protection`.
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Stale `invalid_time` fallback text talks about an end time | correctness | `src/explain.ts:74`; called `fallbackExplanation('invalid_time')` and `checkAvailability()` with 0 minutes in a scratch copy | confirmed | The text is there ("The start time must be before the end time…"). But for invalid input the page gets no `interval`, so `decided` is null and the Explain button is disabled (`App.tsx:39`, `:136`): a user never sees it. Real, low impact |
| 2 | Dev server on every interface + esbuild advisory | security | `package.json:7`; `npm audit` in CI run 47675265458 | confirmed | `"dev": "vite --host 0.0.0.0"`; audit lists esbuild <= 0.24.2, GHSA-67mh-4wv8-2f99 (any website can read the dev server's responses). I did not try it from a second device |
| 3 | No lockfile, `npm ci` impossible | dependency | `ls project/package-lock.json`; `npm ci` in CI | confirmed | No such file; `npm error code EUSAGE` |
| 4 | Vulnerable dev dependencies | dependency | `npm audit` in CI | confirmed | `6 vulnerabilities (3 moderate, 1 high, 2 critical)`: @vitest/mocker, esbuild, tinypool; fix needs vitest 2.1.9+, outside the pinned version |
| 5 | No lint script; an agent may invent or install one | agent operations | `npm run lint`; searched for an ESLint config | confirmed | `Missing script: "lint"`, no config. The AI cited `explain.ts:96`; the comment is at line 94 |
| 6 | "Current time" is a form field, so past_time can be bypassed | correctness | `checkAvailability({start:'08:00', durationMinutes:'30', now:'07:00'})` in a scratch copy | confirmed | Result `available` for 08:00-08:30; `App.tsx:95` is an editable input, the rules never read the clock |
| 7 | Input rules picked by code strings; a typo silently drops a rule | maintainability | Changed `'past_time'` to `'past_tme'` in a copy of `validation.ts`, ran `tsc --noEmit --strict` and `validateRequest()` | confirmed | tsc exit 0, and `validateRequest({start:'08:00', … now:'09:00'})` returned `ok: true`. Introduced by my own Strategy refactor (447e1e0) |
| 8 | "Simulate API failure" checkbox ships in the UI | security | `src/App.tsx:139-141`, `src/explain.ts` `mockFailingAdapter` | confirmed | The box is there; it only swaps two local mocks, so it exposes nothing today |
| 9 | Human review before merge is only written down | agent operations | `gh api repos/notdvong/se-practice/branches/main/protection` | confirmed | `Branch not protected (HTTP 404)`: nothing stops a merge without review |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | security | `npm run dev` binds 0.0.0.0 → another device on the same network, or a web page through the esbuild flaw, reads the dev server → the source and anything in it leaks | `project/package.json` (`scripts.dev`) | `"dev": "vite --host 0.0.0.0"`; npm audit: esbuild GHSA-67mh-4wv8-2f99 | confirmed | 2 | 2 | 4 | Drop `--host 0.0.0.0` so Vite serves localhost only | Bolat Askar | Test `R1 …` in `src/supply-chain.test.ts`; Vite prints only a Local URL |
| R2 | dependency | No lockfile → each install resolves transitive versions anew → builds differ between machines, a bad transitive release lands silently, `npm ci` cannot be used | `missing: package-lock.json` | `npm ci` → EUSAGE in CI run 47675265458 | confirmed | 3 | 2 | 6 | Commit the lockfile npm generates for the pinned versions; CI uses `npm ci` | Bolat Askar | Test `R2 …`; `npm ci` passes in CI |
| R3 | dependency | vitest 2.1.8 pulls tinypool, @vitest/mocker, esbuild with known advisories → running tests or the dev server on untrusted input could run code | `project/package.json` (devDependencies) | npm audit: 6 vulnerabilities, 2 critical (tinypool) | confirmed | 2 | 2 | 4 | Upgrade vitest/vite after review (breaks the pinned versions; not done here) | Bolat Askar | `npm audit` shows 0 critical; 51 tests still pass |
| R4 | maintainability | `INPUT_RULES` selects rules by code strings → a typo or rename compiles → `validateRequest()` silently skips a rule | `project/src/validation.ts` (`INPUT_RULES`) | typo copy: tsc exit 0, past start accepted | confirmed | 2 | 2 | 4 | Type the list as `AvailabilityRule['code'][]` so tsc rejects a typo | Bolat Askar | A typo in a scratch copy makes `tsc` fail |
| R5 | correctness | The current time is a user input → a user sets it earlier → a past start is reported `available` | `project/src/App.tsx` (the `now` field) | `now 07:00, start 08:00` → `available` | confirmed | 3 | 1 | 3 | Default `now` to the clock and label the field as a demo control | Bolat Askar | A test that the page's default `now` comes from the clock |
| R6 | agent operations | `main` has no branch protection → an agent or a person merges without review → unreviewed code reaches main | `missing: branch protection / required review on main` | GitHub API: `Branch not protected (HTTP 404)` | confirmed | 2 | 2 | 4 | Protect `main`: require a pull request and one approval | Bolat Askar | The protection API returns the rule |
| R7 | agent operations | No lint script → an agent asked to lint invents a command or installs ESLint without review → unreviewed dependency change | `missing: npm run lint` | `npm error Missing script: "lint"` | confirmed | 2 | 1 | 2 | Add ESLint after review, or keep AGENTS.md saying there is none (done) | Bolat Askar | `npm run lint` exists and passes |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R2** — score 6 (L3 × I2): likely, because every `npm install` on a new machine or in CI re-resolves the transitive tree and `npm ci` already fails today (CI run 47675265458); moderate, because a changed transitive version can break or compromise the build without any change in this repository.
2. **R1** — score 4 (L2 × I2): `package.json` really binds 0.0.0.0 and npm audit shows the esbuild flaw that lets a web page read the dev server; possible rather than likely, because it needs `npm run dev` running on a shared network; moderate, because the data is fictional but the source is exposed. Chosen over the other 4-point risks because it has a one-line fix and a test that fails first.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `npm run test:unit` runs 51 tests in one command (2.3) |
| 1b | Lint or type check | yes | type check: `npx tsc --noEmit` with `strict: true` in `tsconfig.json` passes; there is no linter (2.4 #2) |
| 1c | Build or run from a clean copy | yes | CI starts from a fresh checkout: `npm install` + `npm run build` pass (run 47675265458) |
| 1d | Pinned dependencies | no | no `package-lock.json`; only direct versions are exact in `package.json` (R2) |
| 2a | README accurate | yes | `project/README.md` (written in Task 1): its commands `npm install`, `npm run test:unit`, `npx tsc --noEmit`, `npm run build`, `npm audit` all ran in CI as written |
| 2b | Reproducible setup | no | a stranger gets the same direct versions but not the same transitive ones: no lockfile, `npm ci` fails (R2) |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md`: `## Safe commands` (six commands that exist) and `## Forbidden actions` |
| 3a | CI | no | `.github/workflows/sis-05.yml` runs only on pushes to `sis-05`, and its test and audit steps are `continue-on-error`, so a failing test does not fail the run |
| 3b | Logging an agent can read | yes | Vitest `--reporter=verbose` names every test and prints the assertion on failure; `tsc` and npm print file:line errors (2.3) |
| 3c | Security safeguards | no | input validation yes (`validation.ts`, hostile-input tests), but no secret scanning and `npm audit` does not block |
| 3d | Review gate before merge | yes | `AGENTS.md` `## Forbidden actions`: "Do not merge: a human reviews and approves every pull request"; not enforced by the repository (R6) |

### 7.2 The level and the missing evidence

**Level:** 0

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
- Level 1 has 3 of 4 rows (75 %, under 80 %), so the project is level 0. Missing: **1d**, a committed `package-lock.json` (the R2 mitigation).
- Then Level 2 needs **2b**: setup that gives the same versions to a stranger, which the same lockfile plus `npm ci` provides.
- Level 3 would need **3a** CI on every branch with blocking test steps, **3c** secret scanning and a blocking audit, and branch protection behind **3d**.

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

I committed `project/package-lock.json` (lockfileVersion 3) generated by `npm install --package-lock-only` for the exact versions in `package.json`, and CI now installs with `npm ci` (commit ce0be25). Before accepting it I checked that all 197 `resolved` URLs point to `registry.npmjs.org` and that `vitest` is 2.1.8 and `react` 18.3.1 as pinned. **Rejected:** the assistant's alternative `npm audit fix --force`: it would upgrade vitest beyond the pinned 2.1.8, an unreviewed dependency change that AGENTS.md forbids; that belongs to R3. A problem found on the way: the first CI run of the new test (fabc7d0) passed R2 by accident, because `npm install` wrote a lockfile in CI before the tests ran; CI now installs with `--no-package-lock` when there is no lockfile (0822f5e), and then the test failed as below.

The test that fails before the fix (or why a test is not feasible):

```text
$ npm run test:unit   # GitHub Actions run 47676427011, commit 0822f5e (tests added, fixes not yet made)
 × src/supply-chain.test.ts > supply chain and dev server (SIS 05 register) > R2 a package-lock.json pins the installed versions, including transitive ones
   → package-lock.json is missing: expected undefined to be defined
...
 FAIL  src/supply-chain.test.ts > supply chain and dev server (SIS 05 register) > R2 a package-lock.json pins the installed versions, including transitive ones
AssertionError: package-lock.json is missing: expected undefined to be defined
 ❯ src/supply-chain.test.ts:15:54
     13| 
     14|   test('R2 a package-lock.json pins the installed versions, including …
     15|     expect(lockfile, 'package-lock.json is missing').toBeDefined();
...
 Test Files  1 failed | 3 passed (4)
      Tests  2 failed | 51 passed (53)
```

The diff (`git diff`):

```text
$ git show --stat ce0be25
 .github/workflows/sis-05.yml     |    9 +-
 sis-05/project/package-lock.json | 3178 ++++++++++++++++++++++++++++++++++++++
 2 files changed, 3180 insertions(+), 7 deletions(-)

$ git show ce0be25 -- .github/workflows/sis-05.yml
diff --git a/.github/workflows/sis-05.yml b/.github/workflows/sis-05.yml
index f840c9d..3ad93ea 100644
--- a/.github/workflows/sis-05.yml
+++ b/.github/workflows/sis-05.yml
@@ -23,14 +23,9 @@ jobs:
         id: ci
         continue-on-error: true
         run: npm ci
-      - name: Install (npm install)
+      - name: Install without a lockfile (only when npm ci failed)
         if: steps.ci.outcome != 'success'
-        run: |
-          # Install without writing a lockfile, so the tests see the repository as committed (SIS 05 R2).
-          npm install --no-fund --no-package-lock
-          # Generate the lockfile npm would write in a separate folder and print it for review.
-          mkdir -p /tmp/lock && cp package.json /tmp/lock/ && (cd /tmp/lock && npm install --package-lock-only --no-fund --no-audit)
-          echo "LOCKFILE_BASE64_BEGIN"; gzip -c /tmp/lock/package-lock.json | base64 -w0; echo; echo "LOCKFILE_BASE64_END"
+        run: npm install --no-fund --no-package-lock
       - name: Tests (npm run test:unit)
         continue-on-error: true
         run: npm run test:unit

$ git show ce0be25 -- sis-05/project/package-lock.json   (first 40 of 3178 added lines)
diff --git a/sis-05/project/package-lock.json b/sis-05/project/package-lock.json
new file mode 100644
index 0000000..ab6e815
--- /dev/null
+++ b/sis-05/project/package-lock.json
@@ -0,0 +1,3178 @@
+{
+  "name": "smart-campus-room-checker",
+  "version": "1.0.0",
+  "lockfileVersion": 3,
+  "requires": true,
+  "packages": {
+    "": {
+      "name": "smart-campus-room-checker",
+      "version": "1.0.0",
+      "dependencies": {
+        "react": "18.3.1",
+        "react-dom": "18.3.1"
+      },
+      "devDependencies": {
+        "@types/react": "18.3.12",
+        "@types/react-dom": "18.3.1",
+        "@vitejs/plugin-react": "4.3.4",
+        "typescript": "5.7.2",
+        "vite": "6.0.5",
+        "vitest": "2.1.8"
+      }
+    },
+    "node_modules/@babel/code-frame": {
+      "version": "7.29.17",
+      "resolved": "https://registry.npmjs.org/@babel/code-frame/-/code-frame-7.29.17.tgz",
+      "integrity": "sha512-IdlVpcDeoDATtN2cfmnVk0A4XJKhu7SlpGuSaiOFdko09YC1MD07WokWUSEdw5R2o4o8VObX2LzViQW6VXnzkA==",
+      "dev": true,
+      "license": "MIT",
+      "dependencies": {
+        "@babel/helper-validator-identifier": "^7.29.17",
+        "js-tokens": "^4.0.0",
+        "picocolors": "^1.1.1"
+      },
+      "engines": {
```

### 8.2 The second mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

I removed `--host 0.0.0.0` from the `dev` script, so Vite serves on localhost only (commit fd46ab2). **Rejected:** the assistant also proposed setting `server.host: 'localhost'` in `vite.config.ts`; that is a second place to keep in sync with the script, and Vite's default is already localhost. Note: the commit fd46ab2 also carried the report text of sections 5-7 by mistake; I did not rewrite the pushed history, because AGENTS.md forbids force-pushing.

The test that fails before the fix (or why a test is not feasible):

```text
$ npm run test:unit   # GitHub Actions run 47676427011, commit 0822f5e (tests added, fixes not yet made)
 × src/supply-chain.test.ts > supply chain and dev server (SIS 05 register) > R1 the dev server listens on localhost only, not on every network interface
   → expected 'vite --host 0.0.0.0' not to match /--host|0\.0\.0\.0/
...
 FAIL  src/supply-chain.test.ts > supply chain and dev server (SIS 05 register) > R1 the dev server listens on localhost only, not on every network interface
AssertionError: expected 'vite --host 0.0.0.0' not to match /--host|0\.0\.0\.0/

- Expected: 
/--host|0\.0\.0\.0/

+ Received: 
"vite --host 0.0.0.0"
...
 Test Files  1 failed | 3 passed (4)
      Tests  2 failed | 51 passed (53)
```

The diff (`git diff`):

```text
$ git show fd46ab2 -- sis-05/project/package.json
diff --git a/sis-05/project/package.json b/sis-05/project/package.json
index 6e7798a..a8d2c0c 100644
--- a/sis-05/project/package.json
+++ b/sis-05/project/package.json
@@ -4,7 +4,7 @@
   "version": "1.0.0",
   "type": "module",
   "scripts": {
-    "dev": "vite --host 0.0.0.0",
+    "dev": "vite",
     "test": "vitest run",
     "test:unit": "vitest run --reporter=verbose",
     "build": "tsc --noEmit && vite build"
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
# GitHub Actions run 47676558923, commit fd46ab2 (both mitigations)
$ npm ci

added 105 packages, and audited 106 packages in 3s

18 packages are looking for funding
  run `npm fund` for details

6 vulnerabilities (3 moderate, 1 high, 2 critical)

$ npm run test:unit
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
 ✓ src/supply-chain.test.ts > supply chain and dev server (SIS 05 register) > R1 the dev server listens on localhost only, not on every network interface
 ✓ src/supply-chain.test.ts > supply chain and dev server (SIS 05 register) > R2 a package-lock.json pins the installed versions, including transitive ones

 Test Files  4 passed (4)
      Tests  53 passed (53)
   Start at  17:01:35
   Duration  910ms (transform 354ms, setup 0ms, collect 536ms, tests 97ms, environment 1ms, prepare 494ms)

$ npx tsc --noEmit
(no output, exit 0)

$ npm run build

> smart-campus-room-checker@1.0.0 build
> tsc --noEmit && vite build

vite v6.0.5 building for production...
transforming...
✓ 33 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.47 kB │ gzip:  0.31 kB
dist/assets/index-QZYGa-cg.css    8.46 kB │ gzip:  2.63 kB
dist/assets/index-CoTPKpBq.js   157.31 kB │ gzip: 50.84 kB
✓ built in 751ms

$ npm audit   (exit 1)
...
6 vulnerabilities (3 moderate, 1 high, 2 critical)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

- `npm run lint`: not run as a check, because there is no lint script (R7); CI's step prints `Missing script: "lint"`.
- `npm run dev`: not started, so I did not see with my own eyes that Vite now prints no "Network:" URL; the R1 test checks the script text only.
- No test that a malicious web page can still reach the dev server through the esbuild flaw (R3 remains).
- No manual check of the page in a browser after these changes (the page code did not change after 447e1e0).
- Nothing was run on Windows/macOS; all runs are GitHub Actions ubuntu-latest, Node 22.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R2 | 3 | 2 | 6 | 1 | 2 | 2 | `package-lock.json` committed; `npm ci` → "added 105 packages" and test `R2 …` passes (run 47676558923). Impact unchanged: a bad version could still be locked in on purpose |
| R1 | 2 | 2 | 4 | 1 | 2 | 2 | `"dev": "vite"`; test `R1 …` passes (run 47676558923). Another device on the network can no longer reach the dev server; a web page in my own browser still can through the esbuild flaw, counted under R3 |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

The lockfile freezes the 6 known advisories too (R3, still 4): `npm audit` still reports 2 critical and 1 high, and the fix needs a reviewed vitest/vite upgrade. Lockfile updates now need review in every PR (a 3 000-line file). R1's test only reads the script, not Vite's real binding. R4 (string-matched rules, 4), R5 (editable current time, 3), R6 (no branch protection, 4) and R7 (no lint, 2) are unchanged. With the lockfile, rows 1d and 2b become `yes`, so the project now reaches level 2 (1a-1d 4/4, 2a-2c 3/3); level 3 still fails on 3a and 3c.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Background agent: "Fix R4: type `INPUT_RULES` in `src/validation.ts` so a misspelled reason code fails `tsc`, and add a test `R4 …` that validateRequest rejects past_time and too_long" |
| Isolation (branch or worktree) | a new branch `agent/r4-typed-rules` off `sis-05`, in its own git worktree; never on `main` or `sis-05` directly |
| Allowed files | `sis-05/project/src/validation.ts`, `sis-05/project/src/rules.ts`, new `sis-05/project/src/rules.test.ts`; nothing else (not `package.json`, not the lockfile, not `.github/`) |
| Commands | `npm ci`, `npm run test:unit`, `npx tsc --noEmit`, `npm run build`, `git diff`, `git commit` on its branch; no `npm install <pkg>`, no `npm audit fix` |
| Time limit | 30 minutes of wall time and at most 3 test-fix cycles; then it stops and reports what failed |
| Prohibited operations | no push to `main`, no force-push, no merge, no dependency or lockfile change, no edit of existing test expectations, no deploy, no secrets, no `rm -rf` |
| Required artifacts | a change summary, the full `git diff`, the `npm run test:unit` log showing `R4 …` failing before and passing after, the `tsc` and `npm run build` output, risk notes (what it did not check) |
| Human approval, failure and rollback | I (Bolat Askar) review the diff and logs and approve the pull request into `sis-05`; nothing merges without that. If a check fails or the time runs out, the agent stops and the branch is left unmerged; rollback = delete the branch/worktree, `sis-05` is untouched |

### 9.2 Release decision

**Decision:** CONDITIONAL

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

CONDITIONAL. The critical checks pass at fd46ab2: `npm ci` installs from the new lockfile, 53 of 53 tests pass including `R1 …` and `R2 …` (which failed first), and `tsc` and the build pass. The two mitigated risks dropped to 2 (R2 from 6, R1 from 4), so no confirmed risk scores 6 or more, and the project rose from readiness level 0 to level 2. It is not GO because R3 still leaves 2 critical and 1 high advisories in the test tooling, and R6 means nothing enforces review before merge. Controls and owner (Bolat Askar): no `npm run dev` on shared networks and a reviewed vitest/vite upgrade for R3; branch protection on `main` for R6; R4 through the agent task in 9.1.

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

I used Claude Code with the claude opus 5.5 model for this task. I provided the SIS handout, project source code and the SIS_05 zip to enable the model to have an understanding of the project. The model made several suggestions. Notable ones included vite server binding to 0.0.0.0 and the missing package_lock.json. These are both real issues. However, not all suggestions were accurate. An error line number was provided and one of the R2 tests passed in CI for the wrong reason. The comment regarding ESLint was referenced on line 96 rather than 94. I have looked at the test output, scratch copies, github branch protection, dependency review, CI logs and test output. The AI also suggested L2 x I2 =4 but I have altered this to L3 x I1. I believe this to be an error but I have changed it for the following reason; I feel that impact(I) is a minor. This is a demo and no booking or saving occurs in real life with not actual data. Therefore an error in available would not cause issues. About the AGENTS.md, the old file pointed to outdate source files, so the new one has an architecture map, safe commands, test explectations. I have pasted it into Claude to read. What i would improve: make the CI test blocking, protect main against unreviewed merges. This SIS has taught me that I should not blindly believe all suggestions from the AI. I have also found that tests can reveal issues that are not apparent from code review. AI has assisted with this task but verification of suggestions is still important.

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude Code, 6 December 2026 |
| Exact model | claude-opus-5-5 |
| Prompt (summary) | Read-only review of project/ (my prompt in 5.1): propose risks in five categories with file, line and how to verify; no file changes, no invented results |
| Output I used | Nine candidate findings (5.1); all became rows in 5.2, seven became R1-R7 |
| Problems I found in it | Finding 5 cited `explain.ts:96`, the comment is at line 94; finding 1 is real but unreachable from the page (Explain is disabled for invalid input); finding 4 did not give a count (it said it had not run audit, which is right) |
| Changes I made | Labelled all nine myself after checking; corrected the line number; scored them myself (R5 3×1, lower than proposed) |
| How I verified it | Ran each check: CI logs (npm ci, audit, lint), probes in a scratch copy (F1, F6, F7), GitHub API for branch protection; `git status` empty after the review |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Claude Code, 6 December 2026 |
| Exact model | claude-opus-5-5 |
| Prompt (summary) | Mitigate R2 and R1 with a test named after each risk that fails first; show the diffs |
| Output I used | `src/supply-chain.test.ts`, the generated `package-lock.json`, the CI change, the one-line `dev` script change |
| Problems I found in it | The first R2 test run passed against a lockfile CI had just generated (fabc7d0), so it did not prove anything; it proposed `npm audit fix --force` and an extra `server.host` in vite.config.ts |
| Changes I made | Rejected `audit fix --force` and the vite.config change; CI changed to install with `--no-package-lock` so R2 fails first |
| How I verified it | CI run 47676427011: `2 failed | 51 passed`; CI run 47676558923: `53 passed`, `npm ci` works; checked all 197 resolved URLs are registry.npmjs.org |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Claude Code, 6 December 2026 |
| Exact model | claude-opus-5-5 |
| Prompt (summary) | Evaluate Strategy for the rule chain written twice (availability.ts / validation.ts) and implement it if I choose it; rewrite AGENTS.md under the seven headings |
| Output I used | `src/rules.ts` with `RULES` + `decide()`, the slimmer `availability.ts` and `validation.ts`; the new AGENTS.md and README |
| Problems I found in it | Its refactor added a new weakness: `INPUT_RULES` picks rules by string, and a typo compiles (became R4); AGENTS.md first still described validation.ts as owning rules 1-3 |
| Changes I made | Chose Strategy myself; updated AGENTS.md and README to name `rules.ts`; recorded R4 instead of hiding it |
| How I verified it | Same 51 tests before and after (CI runs 47675265458 and 47675820937), `tsc` and build pass; the typo probe on a copy |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | |
