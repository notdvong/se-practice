# Week 11 — Lab report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I built the feature with (tool) | Claude Code (Anthropic), in a cloud session linked to my GitHub repository |
| Its exact model (with its version, or `not displayed`) | Configured as `claude-sonnet-5-5`; the model actually serving a turn can differ, so the exact serving model was `not displayed` |
| Assistant I reviewed with (tool) | |
| Its exact model (with its version, or `not displayed`) | |
| Starting point (`week-10` or `week-08`) | week-10 (the app code only; see the note below) |
| Baseline commit — the checkpoint of Part 0 | f84af85 |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | Codespace |
| Vitest version (the `RUN  v…` line of a run) | 2.1.8 |

**Note on the starting point.** My Week 10 submission was marked 0 because ChatGPT generated a bootstrap
workflow that fabricated its checkpoint, its failing test and its lab report, and I did not check it.
I did not rebuild or delete Week 10. For this week I only brought over `week-10/app` (the app code, which
the professor confirmed is real) with `git checkout week-10 -- week-10/app`, and nothing else from Week 10.

---

## 2. Task 1 — the baseline

### 2.1 The project's commands

Run each command in `week-11/app/` before any change. **Exists:** `yes` or `no`. **Result:**
`pass`, `fail`, `missing` or `not run`.

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | 15 tests at the checkpoint f84af85 |
| `npm run build` | yes | pass | `tsc --noEmit && vite build`, 29 modules |
| `npm run lint` | no | missing | `npm error Missing script: "lint"` |

### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-11/app/`, before any change:

```text
 RUN  v2.1.8 /workspaces/se-practice/week-11/app

 ✓ src/booking.test.ts (15)
   ✓ canBook — Smart Campus acceptance contract (15)
     ✓ T01 rejects a zero-length interval
     ✓ T02 rejects a reversed interval
     ✓ T03 rejects a start before midnight
     ✓ T04 rejects an end after 24:00
     ✓ T05 rejects a request that starts at the supplied current time
     ✓ T06 accepts a request exactly 120 minutes long
     ✓ T07 rejects a request longer than 120 minutes
     ✓ T08 rejects a blocked room
     ✓ T09 rejects a request that overlaps an existing booking
     ✓ T10 allows a request that touches an existing booking at its start
     ✓ T11 allows a request that touches an existing booking at its end
     ✓ T12 allows a request separated from existing bookings
     ✓ T13 does not change the caller booking list
     ✓ T14 accepts an interval ending at 24:00
     ✓ R1 AC4: rejects malformed existing booking boundaries instead of treating them as free

 Test Files  1 passed (1)
      Tests  15 passed (15)
   Start at  05:53:30
   Duration  344ms (transform 55ms, setup 0ms, collect 50ms, tests 7ms, environment 0ms, prepare 82ms)
```

The baseline is 15 tests: this is the floor.

After the feature, on `week-11`, `npm run build` also passed (30 modules transformed), so `tsc --noEmit`
accepts the new code.

### 2.3 What I located

| What | Where (file, and the function or component name) |
| --- | --- |
| The availability function | `app/src/booking.ts`: `canBook` (it calls `isSlotAvailable` in `app/src/availability.ts`) |
| The UI component | `app/src/App.tsx`: the default export `App` |
| The repository instructions | `app/AGENTS.md` |

---

## 3. Task 2 — the feature, defined before the code

### 3.1 The user story

> This section was written after the first implementation existed, not before it: the contract below is the
> one in README §3, and I copied it into this table afterwards.

As a student, I want a short explanation of room availability so I understand the decision.

### 3.2 The contract

One row per field. **Validation** is what you reject, and how.

| Field | Direction | Type / format | Validation |
| --- | --- | --- | --- |
| `roomLabel` | input | string, 1-60 characters after trimming | rejected if not a string, empty after trimming, longer than 60, or containing control characters |
| `start` | input | string "HH:MM" | rejected unless it matches `^([01]\d|2[0-3]):[0-5]\d$` |
| `end` | input | string "HH:MM" | same as `start` |
| `isAvailable` | input | boolean, from `canBook` | rejected if not a boolean, or if it disagrees with `reasonCode` (`available` iff true) |
| `reasonCode` | input | one of `available`, `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, from `availabilityReason` | rejected if it is not one of the six |
| `explanation` | output | `{ explanation: string }` | not empty, at most 280 characters, at most 2 sentences, agrees with `isAvailable`, names no time that is not `start` or `end`; otherwise the fallback is used |

### 3.3 Acceptance criteria and failure behaviour

F1–F5 (README §3.4), then what the student sees in each failure:

<!-- Write below this line -->

- **F1** Existing availability and overlap rules remain unchanged.
- **F2** The explanation agrees with the deterministic result; no invented booking details.
- **F3** Empty, malformed or overly long input is rejected.
- **F4** API timeout, error or unavailable key produces a safe fallback.
- **F5** A user can distinguish generated explanation from confirmed booking status.

| Failure | What the student sees |
| --- | --- |
| Invalid input (empty, malformed, too long) | The adapter is not called. The page shows "No explanation generated" and the reason. The status line is unchanged. |
| The model times out | After the timeout the page shows the deterministic fallback sentence for the reason code, labelled as a standard message, not a booking decision. |
| The model fails (error, no key) | The same fallback sentence. |
| The model's answer contradicts the decision, or invents a detail | The answer is discarded and the same fallback sentence is shown. |

### 3.4 The flow

A written flow with arrows (`->`), or a diagram in a code block. Name your checker function and the
adapter, and say which one decides availability.

```text
student input (form: start, end, now, blocked)
  -> canBook(request)            [booking.ts, DECIDES availability]  -> isAvailable
  -> availabilityReason(request) [availability.ts, DECIDES the reason] -> reasonCode
  -> { roomLabel, start, end, isAvailable, reasonCode }
  -> explainAvailability(input, adapter, timeoutMs)   [explain.ts]
       -> validateInput  (reject: adapter not called)
       -> adapter.explain (mockAdapter; or mockFailingAdapter for the "Simulate API failure" switch), with a timeout
       -> validateOutput (<=280 chars, <=2 sentences, agrees with isAvailable, no invented time)
       -> adapter text, or fallbackExplanation(reasonCode)
  -> UI: status line from canBook; the explanation below it, labelled "generated", never changes the status
```

The deterministic checker (`canBook` / `availabilityReason`) decides availability. The adapter only explains.

---

## 4. Task 3 — build it with an AI assistant

### 4.1 The implementation prompt and the answer

What you sent, exactly (the deck's prompt, and the contract if you sent it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.2 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/availability.ts` | Added `availabilityReason` returning one of the six codes in the same rule order; `isSlotAvailable` now returns `availabilityReason(...) === 'available'` | accept | The rules live in one place. A 200,000-input random comparison of the old and new functions found 0 differences (my own Node check, not part of the suite). |
| `app/src/booking.ts` | Re-exports `availabilityReason` and `ReasonCode`; `canBook` unchanged | accept | Keeps the Week 10 interface and F1. |
| `app/src/explain.ts` (new) | Contract types, input and output validation, `mockAdapter`, `mockFailingAdapter`, timeout, fallback, `explainAvailability` | accept | I have not yet read this file in full myself: TODO before submitting. |
| `app/src/App.tsx` | "Explain availability" button, "Simulate API failure" switch, "generated" label, explanation tied to the request that was checked | accept | TODO: I still need to run the page and check it. |
| `app/src/styles.css` | Styles for the explanation card | accept | Visual only. |
| `app/src/explain.test.ts` (new) | E1-E9 and contract tests | accept | TODO: run with Vitest. |

### 4.3 The adapter

| | |
| --- | --- |
| The mock adapter (its name in `explain.ts`) | `mockAdapter` (and `mockFailingAdapter` for the failure switch) |
| The timeout (milliseconds) | 2000 (`DEFAULT_TIMEOUT_MS`) |
| A real-model adapter too? (`no`, or `yes` and where it runs, and where its key lives) | no |

---

## 5. Task 4 — prompt engineering

### 5.1 Three instructions

```text
A: (paste here)
```

```text
B: (paste here)
```

```text
C: (paste here)
```

### 5.2 The three inputs and the answers

The same three JSON inputs (`available`, `overlap`, `room_blocked`), sent after each prompt in a fresh
chat, and the answers, unedited:

```text
(paste here)
```

### 5.3 The comparison

**Clarity** and **consistency:** 1 (poor) to 3 (good). **Agrees with the facts:** `yes` or `no`.
**Invented:** what it made up (a time, a booking, a person), or `nothing`.

| Prompt | Clarity | Consistency | Agrees with the facts | Invented |
| --- | --- | --- | --- | --- |
| A | | | | |
| B | | | | |
| C | | | | |

### 5.4 The one I chose

**Chosen:** A / B / C

<!-- Why, from the table above. Then confirm it is in explain.ts as SYSTEM_INSTRUCTION. -->

---

## 6. Task 5 — tests

### 6.1 The test cases

**Verdict:** `pass`, `fail` or `not run`. **How:** the Vitest test title, or `manual` and what you did.

| ID | Case | Expected | Observed | Verdict | How |
| --- | --- | --- | --- | --- | --- |
| E1 | available | available; explanation says available | adapter explanation says the room is free; reasonCode `available` | pass | `E1 F2: available request gets an explanation that says available` |
| E2 | overlap | `overlap`; unavailable and mentions the overlap | reasonCode `overlap`; explanation says unavailable and mentions the overlap | pass | `E2 F2: overlap is unavailable and the explanation mentions the overlap` |
| E3 | blocked room | `room_blocked` | reasonCode `room_blocked`; explanation says unavailable and blocked | pass | `E3 F2: blocked room is room_blocked and explained as unavailable` |
| E4 | invalid time | `invalid_time` | reasonCode `invalid_time`; explanation says unavailable | pass | `E4 F2: invalid time (12:30-12:00) is invalid_time and explained as unavailable` |
| E5 | past time | `past_time` | reasonCode `past_time`; explanation says unavailable | pass | `E5 F2: past time (08:00-08:30 at 09:00) is past_time and explained as unavailable` |
| E6 | empty input | rejected before the adapter is called | source `rejected`, adapter called 0 times | pass | `E6 F3: a blank room label is rejected before the adapter is called` |
| E7 | long input | rejected | source `rejected`, adapter called 0 times | pass | `E7 F3: a 500-character room label is rejected` |
| E8 | timeout | fallback within the timeout | source `fallback`, detail `timeout`, back in under 1 s (timeout set to 50 ms in the test) | pass | `E8 F4: an adapter that never answers times out into the fallback` |
| E9 | simulated API failure | fallback | source `fallback` with the deterministic text | pass | `E9 F4: an adapter that throws gives the fallback` |
| UI | the UI never changes the deterministic decision | the status line stays what `canBook` returned, with or without the explanation or a failure | In both screenshots the status line says "Available" before and after clicking Explain availability, with the mock and with "Simulate API failure" ticked. I only tried the available case on the page; the other cases are covered by test F1 only. | pass | manual: the two screenshots in `evidence/`; test `F1: the explanation never changes the checker status` |

### 6.2 The run after the feature

The real output of `npx vitest run` with `explain.test.ts` in place (before the review fixes):

```text
 RUN  v2.1.8 /workspaces/se-practice/week-11/app

 ✓ src/booking.test.ts (15)
 ✓ src/explain.test.ts (15)

 Test Files  2 passed (2)
      Tests  30 passed (30)
   Start at  05:49:34
   Duration  699ms (transform 116ms, setup 0ms, collect 145ms, tests 68ms, environment 0ms, prepare 156ms)
```

### 6.3 Screenshots

| File | What it shows |
| --- | --- |
| `evidence/explain-available.png` | Check availability for 09:00-10:00 (now 08:30) gives the green "Available" status; below it, after clicking Explain availability, the dashed card labelled "Generated explanation (mock), not a booking decision" says "Room A-101 is free from 09:00 to 10:00, so you can plan to use it." |
| `evidence/explain-fallback.png` | The same request with "Simulate API failure" ticked: the status is still the green "Available"; the amber card is labelled "Standard message: the generated explanation was not available, not a booking decision" and shows the deterministic fallback "Available. The checker found no conflict for this request." |

---

## 7. Task 6 — the agentic code review

### 7.1 The reviewer and its context

Where it ran, how you made sure it could not edit, and what you gave it (the diff, README,
`AGENTS.md`, the criteria):

<!-- Write below this line -->

### 7.2 The review prompt and the answer

What you sent, exactly (the deck's prompt):

```text
(paste here)
```

The reviewer's answer, pasted unedited:

```text
(paste here)
```

### 7.3 The findings, verified

At least **three**; at least **two** `confirmed`. **Category:** `correctness`, `security`,
`maintainability`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`. **Found by:**
`reviewer`, `me` or `both`.

| ID | Finding (short) | Category | Severity | File | How I verified it | Label | Found by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | | | | | | | |
| V2 | | | | | | | |
| V3 | | | | | | | |

### 7.4 My own inspection, and the linter

What you checked by hand that the reviewer did not, and which of these findings a linter would have
caught and which it could not:

<!-- Write below this line -->

---

## 8. Task 7 — repair and regression-test

### 8.1 The first fix

**Finding:** V?

**Why it is necessary:**

**What I rejected from the assistant's proposal, and why:**

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second fix

**Finding:** V?

**Why it is necessary:**

**What I rejected from the assistant's proposal, and why:**

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final run

The real output of the **full** suite after both fixes: the old booking tests and the feature tests
together. Every test must pass.

```text
(paste here)
```

### 8.4 Ready for demonstration?

**Ready:** yes / no

**What remains unresolved:**

<!-- Write below this line -->

---

## 9. Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI generated, what you
     verified, and what you changed. Name at least one finding ID (V1...) and one test ID (E1...).
     Worthless: "AI helped me build the feature faster and the review was useful."
     Worth everything: "Bolt wrote explain.ts and put a fetch to the OpenAI API in App.tsx with a
     VITE_ key; I rejected that file and kept the mock (X4). The reviewer's V3, 'prompt injection
     through roomLabel', was unsupported: the label comes from a fixed list. E8 failed at first
     because the timeout was never armed; V1 was confirmed by a test that failed before the fix." -->

<!-- Write your reflection below this line -->
