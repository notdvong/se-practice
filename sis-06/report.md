# SIS #06 — Report

**Name:** Askar Bolat
**Group:** 
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Debate Cup sign-up: registers teams for a fictional club debate tournament |
| The feature (one line) | Register a team (name and number of speakers) and answer registered or rejected with a reason |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | Python 3 standard library only (command-line program), tests with `unittest` |
| Low-code platform and plan | Google Sheets, free (free Google account) |
| Assistant (tool) | Claude (claude.ai) |
| Exact model (with its version, or `not displayed`) | Claude Opus 5.5 (claude-opus-5-5) |
| Environment (OS, browser, editor, runtime versions) | Code: Linux 6.18 (Claude workspace), Python 3.13.18, no editor beyond the assistant's file tools; low-code: Google Sheets in Google Chrome on my Windows laptop |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

**User.** The organiser of a small club debate tournament (the "Debate Cup", fictional), and the team
captains who sign their teams up. **Problem.** Sign-ups arrive in chat messages and a shared list, so
the same team gets written twice ("Night Owls" and "night owls "), teams of one or four speakers slip
in, and nobody notices when the tournament already has more teams than the 16 debate slots. The
organiser then has to message people back and cancel them by hand.

**Feature.** Register one team: the captain gives the team name and the number of speakers, and the
system answers at once with *registered* (and the place, for example 4/16) or *rejected* with the
reason and a message that says what to do. A registered team is added to the list; a rejected
attempt changes nothing. If the list of teams cannot be read, the system says that registration is
unavailable and saves nothing.

**In scope:** the team name (2-30 characters), the number of speakers (2 or 3), duplicate names
(ignoring capital letters and extra spaces), the capacity of 16 teams, and the message for every
outcome. All team names are fictional.

**Out of scope:** speakers' names or any personal data, logins, editing or cancelling a
registration, payments, scheduling the rounds, and sending e-mails.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A valid team ("Night Owls", 2 speakers) with free places is answered `registered` with the message "Team Night Owls is registered (4/16)." and appears once more in the list | normal | T1, T2: read the answer and count the list before and after |
| AC2 | A name shorter than 2 or longer than 30 characters (after trimming spaces) is answered `invalid_name`, "Enter a team name of 2 to 30 characters.", and the list does not change | invalid input | T3: 31 characters; the list length before and after |
| AC3 | A number of speakers that is not a whole number 2 or 3 (1, 4, "two", empty) is answered `invalid_speakers`, "A team has 2 or 3 speakers.", and the list does not change | invalid input | T4, T5 |
| AC4 | A name that is already registered, ignoring capital letters and spaces at the ends, is answered `duplicate`, "A team called Night Owls is already registered.", and is not added again | normal | T6: send "night owls " after "Night Owls" |
| AC5 | When 16 teams are registered, the 17th valid team is answered `full`, "The tournament is full: 16 of 16 teams.", and is not added | normal | T7 |
| AC6 | When the list of teams cannot be read (missing or damaged), every attempt is answered `list_unavailable`, "Registration is unavailable right now. Nothing was saved; try again later.", and nothing is written | failure | T8 |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `team_name`: text, 2-30 characters after trimming spaces at both ends; `speakers`: whole number, 2 or 3; the current list of registered team names (read from storage); capacity: 16 teams (fixed) |
| Outputs | `status`: `registered`, `rejected` or `error`; `reason`: `registered`, `invalid_name`, `invalid_speakers`, `duplicate`, `full` or `list_unavailable`; `message`: one sentence for the user; on `registered` only, the team is appended to the list |
| Rules | checked in this order, the first that applies decides: (1) the list cannot be read → `list_unavailable`; (2) the trimmed name is not 2-30 characters → `invalid_name`; (3) speakers is not the whole number 2 or 3 → `invalid_speakers`; (4) the trimmed name equals a registered name, ignoring case → `duplicate`; (5) 16 teams are already registered → `full`; (6) otherwise → `registered`, and the trimmed name is added |
| Error feedback | `invalid_name`: "Enter a team name of 2 to 30 characters." · `invalid_speakers`: "A team has 2 or 3 speakers." · `duplicate`: "A team called <name> is already registered." · `full`: "The tournament is full: 16 of 16 teams." · `list_unavailable`: "Registration is unavailable right now. Nothing was saved; try again later." · success: "Team <name> is registered (<n>/16)." |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | "Night Owls", 2 speakers; list: Red Lions, Blue Foxes, Iron Owls (3 teams) | `registered`: "Team Night Owls is registered (4/16)." |
| 2 | "night owls ", 3 speakers; list now contains Night Owls | `rejected`, `duplicate`: "A team called night owls is already registered." |
| 3 | "A", 2 speakers | `rejected`, `invalid_name`: "Enter a team name of 2 to 30 characters." |
| 4 | "Quiet Storm", 4 speakers | `rejected`, `invalid_speakers`: "A team has 2 or 3 speakers." |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validation.py: validate` | trims the name and checks 2-30 characters; parses the speakers and accepts only the whole numbers 2 or 3; no file access |
| Core logic | `code/logic.py: register` | reads `data/teams.json` (missing or damaged: `list_unavailable`), applies validation, the duplicate check (ignoring case and spaces) and the capacity of 16, and appends the team only when it is registered |
| User-facing output | `code/output.py: message, render` | turns a decision into the sentence of the contract and the printed line `status \| reason \| message` |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
cd sis-06/code
python register.py "Night Owls" 2           # registered | registered | Team Night Owls is registered (4/16).
python register.py "night owls " 3          # rejected | duplicate | ...
cp data/teams.start.json data/teams.json    # reset the list to the 3 starting teams

cd sis-06/code
python run_cases.py          # the eight cases T1-T8 of report section 5, on a temporary copy
python -m unittest -v        # the unit tests
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

`evidence/code-demo.png`: a terminal in `sis-06/code` showing `python --version` (Python 3.13.18) and
`python run_cases.py` with all eight cases: T1 and T2 registered (4/16, 5/16), T3 `invalid_name`,
T4 and T5 `invalid_speakers`, T6 `duplicate`, T7 `full` after the list was filled to 16, T8
`list_unavailable` with "file unchanged: True". Run in the Linux workspace where the code was written
(Claude's sandbox, commit 1e82659), rendered from the real terminal output.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | decision | The feature: debate tournament team sign-up, out of three options (pool score recorder, boxing class booking) | I am in a debate club; the rules (length, 2-3 speakers, duplicates, capacity) fit a spreadsheet as well as code |
| 2 | decision | Google Sheets (free Google account) as the low-code builder, not Glide or AppSheet | a sheet with formulas is allowed by the FAQ, is free, and I can export it as CSV and XLSX |
| 3 | prompt | Asked Claude to write the contract, the eight cases and then the Python version with validation, logic and output in separate files, standard library only | the brief asks for three separate parts; no packages means nothing to audit or install |
| 4 | decision | Rule order: list unreadable first, then name, speakers, duplicate, capacity | a damaged list must never be overwritten, so it is checked before anything else (AC6) |
| 5 | edit | The first Sheets formula for D2 put `NOT(ISNUMBER(B))` and `B<>INT(B)` in one `OR()`; testing it showed `#VALUE!` for "two" and on every row below. Split into two nested `IF`s | spreadsheet `OR()` evaluates every argument, so `INT("two")` failed even though `ISNUMBER` was already false |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | |
| Plan (`free` and its name) | |
| Built-in AI used? (`no` / `yes`: what it generated) | |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | |
| Rules | |
| Outputs | |
| Sample data | |
| Expressions | |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| | |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

The cases run **in this order on one list** that starts with 3 teams (Red Lions, Blue Foxes, Iron
Owls); T7 first fills the list to 16; T8 makes the list unreadable.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | "Night Owls", 2 | `registered`, "Team Night Owls is registered (4/16)." | | | | |
| T2 | boundary | "Argumentative Penguins Society" (30 characters), 3 | `registered`, "Team Argumentative Penguins Society is registered (5/16)." | | | | |
| T3 | boundary | "Argumentative Penguins Society!" (31 characters), 2 | `invalid_name`, "Enter a team name of 2 to 30 characters."; list still 5 | | | | |
| T4 | boundary | "Quiet Storm", 1 | `invalid_speakers`, "A team has 2 or 3 speakers."; list still 5 | | | | |
| T5 | invalid | "Quiet Storm", "two" | `invalid_speakers`, "A team has 2 or 3 speakers."; list still 5 | | | | |
| T6 | repeated | "night owls " (lower case, space at the end), 3 | `duplicate`, "A team called night owls is already registered."; list still 5 | | | | |
| T7 | boundary | the list filled to 16 teams, then "Late Comets", 2 | `full`, "The tournament is full: 16 of 16 teams."; list still 16 | | | | |
| T8 | error | the list made unreadable (code: teams.json damaged; Sheets: the capacity cell on the Settings sheet cleared), then "Fresh Start", 2 | `list_unavailable`, "Registration is unavailable right now. Nothing was saved; try again later."; nothing written | | | | |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
