# SIS #06 — Report

**Name:** Askar Bolat
**Group:** CSCI2208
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
| Platform | Google Sheets (web, in Google Chrome) |
| Plan (`free` and its name) | free (free personal Google account) |
| Built-in AI used? (`no` / `yes`: what it generated) | no: Gemini in Sheets was not used; the formulas were written by Claude in chat (disclosed in AI_USAGE.md and §11) and typed into the sheet by me |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `lowcode/debate-cup-signup.xlsx` (whole workbook with formulas), `lowcode/debate-cup-signup-Register.csv`, `lowcode/debate-cup-signup-Settings.csv`, and `lowcode/debate-cup-signup-Register-before-fix.csv` (the export with the broken row 25, kept as evidence) |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | tab **Register**: one row per sign-up attempt, column A team name, column B speakers, typed by hand; tab **Settings**: B1 = 16 (the capacity, also the "list is readable" signal) |
| Rules | column D ("Reason"), one nested `IF` per row in the contract's order: Settings!B1 not a number → `list_unavailable`; `LEN(TRIM(A))` outside 2-30 → `invalid_name`; B not a number, or not a whole number 2-3 → `invalid_speakers`; `SUMPRODUCT` over the rows above with the same `LOWER(TRIM(name))` and reason `registered` → `duplicate`; `COUNTIF` of `registered` above ≥ Settings!B1 → `full`; else `registered` |
| Outputs | column C status (`registered` / `rejected` / `error`), column D reason, column E message (`SWITCH` on the reason, with `TRIM(A)` and the count for the name), column F "Registered so far" (`COUNTIF(D$2:Dn,"registered")`) |
| Sample data | rows 2-4: Red Lions, Blue Foxes, Iron Owls (the starting list of 3); then the test rows of §5 and some extra rows of my own (Soul Society, "naruto", "2 each", GTA 4/5/6/SA, Lucia) |
| Expressions | `IF`, `ISNUMBER`, `INT`, `LEN`, `TRIM`, `LOWER`, `SUMPRODUCT`, `COUNTIF`, `SWITCH`; my sheet's locale is Russian, so Sheets shows them as `ЕСЛИ`, `ЕЧИСЛО`, `ДЛСТР`, `СЖПРОБЕЛЫ` (`evidence/lowcode-formula.png`) |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| A formula cannot write: Sheets cannot "append the team to the list" the way the code does | every attempt is a row, and the formulas only count the rows above that were `registered`; the list is those rows |
| Spreadsheet `OR()` evaluates all its arguments, so `INT("two")` gave `#VALUE!` and broke every row below | split into two nested `IF`s: first `ISNUMBER`, then the range check (found before I built it, §3.4 row 5) |
| Cutting or deleting a cell after filling the formulas silently turns references into `#REF!`: row 25 rejected every speaker count, and a test I ran showed `invalid_speakers` for 2 (`evidence/lowcode-defect-ref.png`, `lowcode/debate-cup-signup-Register-before-fix.csv`) | copied C24:F24 over C25:F40 again; checked D25 shows `B25` in the formula bar (`evidence/lowcode-formula.png`); I now type over inputs instead of cutting cells |
| There is no "file can't be read" event in a sheet | T8 is simulated by clearing the capacity cell Settings!B1, which every row reads |
| Clearing Settings!B1 recomputes the whole sheet, so earlier, already registered rows also show `list_unavailable` while it is empty | restore 16 and they come back; noted as a difference from the code, where old registrations stay in the file |
| My Google account's locale is Russian: formulas use `;` and Russian function names | I pasted the formulas with `,` and Sheets translated them; no change of locale was needed |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

- **Simulated failure (T8):** a real "list cannot be read" failure does not exist in a sheet; it is
  simulated by clearing Settings!B1. The result shown is produced by the formulas, not typed in.
- **Incomplete: no real "add to list".** A registration is a row whose formula says `registered`;
  nothing is moved to a separate list, and anyone with edit access could change old rows.
- **Incomplete: no form in front of the sheet.** Inputs are typed straight into cells; there is no
  Google Form, so a user can also overwrite a formula cell.
- Nothing in columns C-F was typed by hand: every result is a formula (checked in the .xlsx export:
  no cell in Register contains `#REF!` after the fix).

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

The cases run **in this order on one list** that starts with 3 teams (Red Lions, Blue Foxes, Iron
Owls); T7 first fills the list to 16; T8 makes the list unreadable.

Code: `python run_cases.py` at 1e82659 (output in `evidence/code-demo.png`). Low-code: the Register tab, rows as named, exported in `lowcode/debate-cup-signup-Register.csv`; in the sheet I ran T3-T6 after the list was full, which gives the same results because the name, speakers and duplicate rules come before the capacity rule.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | "Night Owls", 2 | `registered`, "Team Night Owls is registered (4/16)." | registered, "Team Night Owls is registered (4/16)."; list 4 (`python run_cases.py`) | PASS | row 5: registered, "Team Night Owls is registered (4/16).", so far 4 | PASS |
| T2 | boundary | "Argumentative Penguins Society" (30 characters), 3 | `registered`, "Team Argumentative Penguins Society is registered (5/16)." | registered, "Team Argumentative Penguins Society is registered (5/16)."; list 5 | PASS | row 6: registered, "... is registered (5/16).", so far 5 | PASS |
| T3 | boundary | "Argumentative Penguins Society!" (31 characters), 2 | `invalid_name`, "Enter a team name of 2 to 30 characters."; list still 5 | rejected, invalid_name, "Enter a team name of 2 to 30 characters."; list 5 | PASS | row 24: rejected, invalid_name, "Enter a team name of 2 to 30 characters."; count unchanged (16: run after the list was full, the name rule comes first) | PASS |
| T4 | boundary | "Quiet Storm", 1 | `invalid_speakers`, "A team has 2 or 3 speakers."; list still 5 | rejected, invalid_speakers, "A team has 2 or 3 speakers."; list 5 | PASS | row 25 (after fixing the `#REF!` defect, §4.3): rejected, invalid_speakers, "A team has 2 or 3 speakers."; count unchanged | PASS |
| T5 | invalid | "Quiet Storm", "two" | `invalid_speakers`, "A team has 2 or 3 speakers."; list still 5 | rejected, invalid_speakers, "A team has 2 or 3 speakers."; list 5 | PASS | row 26: rejected, invalid_speakers, "A team has 2 or 3 speakers." (also rows 8 "naruto", 15 "two", 16 "2 each") | PASS |
| T6 | repeated | "night owls " (lower case, space at the end), 3 | `duplicate`, "A team called night owls is already registered."; list still 5 | rejected, duplicate, "A team called night owls is already registered."; list 5 | PASS | row 27 ("night owls" with spaces at the end): rejected, duplicate, "A team called night owls is already registered."; count unchanged | PASS |
| T7 | boundary | the list filled to 16 teams, then "Late Comets", 2 | `full`, "The tournament is full: 16 of 16 teams."; list still 16 | rejected, full, "The tournament is full: 16 of 16 teams."; list 16 | PASS | rows 22-23 after 16 registered (I typed "Yooo", 3 and "Fresh Start", 2 instead of "Late Comets", 2): rejected, full, "The tournament is full: 16 of 16 teams.", so far 16 | PASS |
| T8 | error | the list made unreadable (code: teams.json damaged; Sheets: the capacity cell on the Settings sheet cleared), then "Fresh Start", 2 | `list_unavailable`, "Registration is unavailable right now. Nothing was saved; try again later."; nothing written | error, list_unavailable, "Registration is unavailable right now. Nothing was saved; try again later."; file unchanged: True | PASS | Settings!B1 cleared: every row, including the new attempts, shows error, list_unavailable, "Registration is unavailable right now...", so far 0 (`evidence/lowcode-T8.png`); restored to 16 afterwards | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

I asked Claude (claude.ai, Claude Opus 5.5) in the same session that wrote the code, with my own
prompt saying it may not create, edit or delete any file. It was given the repository (sis-06/code
and report.md §2.3) and could run commands; its reproductions ran on temporary copies in /tmp.
`git status --short sis-06` was empty before and after the review (checked in the session at
5b3d44f). It is not an independent reviewer: the same assistant built the code.

What you sent, exactly:

```text
Review the code in sis-06/code read-only: you may not create, edit or delete any file. Check correctness against the contract in sis-06/report.md section 2.3, security, maintainability, testing and failure handling. For each finding give the file and line, why it is a problem, and how to reproduce it.
```

The answer, pasted unedited:

```text
Read-only review of sis-06/code (at commit 5b3d44f). I created, edited and deleted no file in the repository: `git status` on sis-06/ was empty before and after. Every reproduction ran on a temporary copy of the list in /tmp via --list.

I checked against the contract in report §2.3 (rules 1–6 in order, the outputs and the error messages) and the areas you asked for. Summary: the normal paths all follow the contract, and T1–T8 pass. I found 10 candidate findings: 1 high, 4 medium, 5 low.

| # | File : line | Area | Severity | Why it's a problem | How to reproduce |
| 1 | validation.py:18–19 | correctness, failure handling | high | str.isdigit() is true for superscript and other Unicode digits such as ², but int("²") raises ValueError. The program crashes with a traceback instead of answering invalid_speakers (contract rule 3). | python register.py "Night Owls" "²" gives ValueError: invalid literal for int() with base 10: '²' |
| 2 | logic.py:25–27 | failure handling | medium | open(path, "w") empties the file first, then writes. If writing fails halfway (disk full, the process killed, a power cut), teams.json is left empty or damaged. Every later attempt then answers list_unavailable (AC6), and all registrations are lost. | Fault injection: make json.dump raise inside register(). The file afterwards is '', and the next attempt answers list_unavailable. |
| 3 | logic.py:33 → :46 | correctness, failure handling | medium | Read, change, write with no lock. Two registrations at the same time can each read the old list and overwrite each other, and a reader can hit a half-written file. Registrations are lost silently, and the 16-team cap can be bypassed. | 13 parallel register.py runs on a list of 3: the list ended with 10 teams, not 16, and several runs exited with code 1. |
| 4 | validation.py:9 | security (output), correctness | medium | clean_name only trims the ends. Names with line breaks or other control characters pass rule 2 and are stored. The printed line is split, so a fake second line can be forged, and the list holds an unreadable name. | python register.py $'Evil\nTeam' 2 prints "registered | registered | Team Evil" and then, on its own line, "Team is registered (4/16)." The list stores 'Evil\nTeam'. |
| 5 | test_register.py, run_cases.py | testing | medium | run_cases.py only prints results and asserts nothing, so it can never fail. No test covers the CLI (register.py: argument parsing, exit code), hostile input (², control characters), or the write failure. That's why findings 1, 2 and 4 went unnoticed. | Read run_cases.py: no assert, and it always exits 0. grep -n "register.py\|²" test_register.py finds nothing. |
| 6 | logic.py:40 | correctness | low | The duplicate check uses .lower(), not .casefold(), so Straße and STRASSE count as different teams. Contract rule 4 says "ignoring case". | Register Straße, then STRASSE: both are registered (4/16, then 5/16). |
| 7 | validation.py:18 | correctness | low | Other Unicode digits are converted: "٣" (Arabic-Indic three) is accepted as 3. Harmless, but the contract says a whole number 2 or 3 and doesn't define the script. | python register.py "Night Owls" "٣" → registered |
| 8 | output.py:17 | maintainability | low | message() has no branch for list_unavailable. It's the fallback for any unknown reason, so a typo in a reason code would show "Registration is unavailable…" and hide the bug. | Read lines 5–17: any reason not listed reaches line 17. |
| 9 | register.py:20 | failure handling | low | Exit code 1 means both "rejected" (a normal answer) and "error" (the list is unreadable), so a script calling the program can't tell them apart. | A damaged list and an invalid name both exit with 1. |
| 10 | logic.py:3 | maintainability | low | import os is unused (ruff F401). | ruff check --select F code/ gives logic.py:3:8: F401 |

Checked and found consistent with the contract:
- The rule order (1–6) is correct: the list is read first, then name → speakers → duplicate → capacity.
- A damaged or missing list returns list_unavailable and writes nothing (T8, unit tests).
- Names are only ever written as JSON strings and printed as text. There's no eval, shell, SQL or HTML anywhere.
- There are no secrets and no third-party packages.

Your turn (graded as your judgement, §6.2): label at least five findings:
- confirmed: you reproduced it yourself, e.g. ran the command.
- plausible: could be true, but you didn't verify it.
- unsupported: the code or a test contradicts it.

Then choose two confirmed findings to fix. Findings 1 and 4 are the most meaningful and the easiest to re-test, but it's your choice.
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | speakers "²" crashes the program | failure handling | `python register.py "Night Owls" "²"` on a temporary list; `code/validation.py` lines 18-19 | confirmed | traceback `ValueError: invalid literal for int() with base 10: '²'` from `code/validation.py:19`; `isdigit()` is true for "²" |
| 2 | a failed write leaves teams.json empty | failure handling | `code/logic.py:25-27`; the fault injection (json.dump made to raise) | plausible | shown only with a simulated failure: the file became '' and the next attempt answered list_unavailable; no real crash or full disk was observed |
| 3 | two registrations at the same time lose data | correctness | 13 parallel `register.py` runs on a list of 3 | confirmed | the list ended with 10 teams instead of 16; `code/logic.py:33` reads and `:46` writes with no lock |
| 4 | a line break in the name is accepted and splits the output | security | `python register.py $'Evil\nTeam' 2`; `code/validation.py:9` | confirmed | the output broke into "...Team Evil" and "Team is registered (4/16)."; teams.json stored 'Evil\nTeam' |
| 5 | run_cases.py asserts nothing; no CLI or hostile-input tests | testing | read `code/run_cases.py` and `code/test_register.py` | confirmed | no `assert` in run_cases.py; no test for "²", control characters or register.py |
| 6 | "Straße" and "STRASSE" are not duplicates | correctness | registered both on a temporary list | confirmed | both answered registered (4/16, 5/16); `code/logic.py:40` uses `.lower()` |
| 7 | "٣" (Arabic-Indic three) accepted as 3 | correctness | `python register.py "Night Owls" "٣"` | unsupported | ٣ is the number three, so "a whole number 2 or 3" (contract rule 3) is met; this is correct behaviour, not a defect |
| 8 | the unavailable message is the fallback for any unknown reason | maintainability | read `code/output.py:5-17` | plausible | true for a future typo, but every reason the code produces today has the right message (T1-T8) |
| 9 | exit code 1 for both rejected and error | failure handling | read `code/register.py:20` | confirmed | `code/register.py:20`: `return 0 if ... "registered" else 1` |
| 10 | unused `import os` | maintainability | `ruff check --select F code/` | confirmed | `logic.py:3:8: F401` |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:** In `code/validation.py: parse_speakers`, the call `int(raw.strip())` is now inside `try / except ValueError`, so a value that `isdigit()` accepts but `int()` cannot read ("²") gives `None` and therefore `invalid_speakers`, as contract rule 3 says, instead of a crash. "٣" still converts to 3 (finding 7, unsupported). A unit test pins it. Commit 58f83fd.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/test_register.py b/sis-06/code/test_register.py
index 7f5c418..8fb7400 100644
--- a/sis-06/code/test_register.py
+++ b/sis-06/code/test_register.py
@@ -41,6 +41,12 @@ class ContractTests(unittest.TestCase):
         for bad in ("1", "4", "two", "", "2.5", "-2", True):
             self.assertEqual(validate("Night Owls", bad)[0], "invalid_speakers", bad)
 
+    def test_finding1_superscript_digit_is_invalid_not_a_crash(self):
+        self.assertEqual(validate("Night Owls", "²")[0], "invalid_speakers")
+        d = register(self.path, "Night Owls", "²")
+        self.assertEqual(d["reason"], "invalid_speakers")
+        self.assertEqual(len(self.teams()), 3)
+
     def test_duplicate_ignores_case_and_spaces(self):
         register(self.path, "Night Owls", "2")
         d = register(self.path, "night owls ", "3")
diff --git a/sis-06/code/validation.py b/sis-06/code/validation.py
index 5ddd669..ba9fa82 100644
--- a/sis-06/code/validation.py
+++ b/sis-06/code/validation.py
@@ -16,7 +16,11 @@ def parse_speakers(raw):
     if isinstance(raw, int):
         return raw
     if isinstance(raw, str) and raw.strip().isdigit():
-        return int(raw.strip())
+        # isdigit() is also true for "²" and other digits int() cannot read (review finding 1)
+        try:
+            return int(raw.strip())
+        except ValueError:
+            return None
     return None
 
 
```

The re-test (the real output, or the T-cases run again and their results):

```text
$ python register.py "Night Owls" "²"
rejected | invalid_speakers | A team has 2 or 3 speakers.
exit code: 1
$ python -m unittest
Ran 8 tests in 0.003s

OK
$ python run_cases.py
T1 | 'Night Owls', '2' | registered | registered | Team Night Owls is registered (4/16). | list: 4
T2 | 'Argumentative Penguins Society', '3' | registered | registered | Team Argumentative Penguins Society is registered (5/16). | list: 5
T3 | 'Argumentative Penguins Society!', '2' | rejected | invalid_name | Enter a team name of 2 to 30 characters. | list: 5
T4 | 'Quiet Storm', '1' | rejected | invalid_speakers | A team has 2 or 3 speakers. | list: 5
T5 | 'Quiet Storm', 'two' | rejected | invalid_speakers | A team has 2 or 3 speakers. | list: 5
T6 | 'night owls ', '3' | rejected | duplicate | A team called night owls is already registered. | list: 5
   (filled the list with 11 more teams: 16 teams)
T7 | 'Late Comets', '2' | rejected | full | The tournament is full: 16 of 16 teams. | list: 16
T8 | 'Fresh Start', '2' | error | list_unavailable | Registration is unavailable right now. Nothing was saved; try again later. | file unchanged: True
```

T1-T8 all as expected again (8/8), and the unit tests pass.

### 6.4 The second fix

**Finding:** #4

**What I changed, and why:** In `code/validation.py: validate`, a name that is not printable (`str.isprintable()` is false for line breaks, tabs and other control characters) is now `invalid_name`, so it can no longer split the printed line or be stored. Spaces inside a name are still allowed. This adds a condition to contract rule 2; the message stays "Enter a team name of 2 to 30 characters.", which does not say why such a name is refused (remaining limitation, §9.1). A unit test pins it. Commit 86a4ccb.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/test_register.py b/sis-06/code/test_register.py
index 8fb7400..bb2a21f 100644
--- a/sis-06/code/test_register.py
+++ b/sis-06/code/test_register.py
@@ -47,6 +47,14 @@ class ContractTests(unittest.TestCase):
         self.assertEqual(d["reason"], "invalid_speakers")
         self.assertEqual(len(self.teams()), 3)
 
+    def test_finding4_control_characters_are_invalid_name(self):
+        for bad in ("Evil\nTeam", "Tab\tTeam", "Bell\aTeam"):
+            self.assertEqual(validate(bad, "2")[0], "invalid_name", repr(bad))
+        self.assertIsNone(validate("Night Owls", "2")[0])   # spaces inside are still fine
+        d = register(self.path, "Evil\nTeam", "2")
+        self.assertEqual(d["reason"], "invalid_name")
+        self.assertEqual(len(self.teams()), 3)
+
     def test_duplicate_ignores_case_and_spaces(self):
         register(self.path, "Night Owls", "2")
         d = register(self.path, "night owls ", "3")
diff --git a/sis-06/code/validation.py b/sis-06/code/validation.py
index ba9fa82..394993d 100644
--- a/sis-06/code/validation.py
+++ b/sis-06/code/validation.py
@@ -27,7 +27,8 @@ def parse_speakers(raw):
 def validate(team_name, speakers):
     """Returns (reason or None, cleaned name, speakers as int or None)."""
     name = clean_name(team_name)
-    if not NAME_MIN <= len(name) <= NAME_MAX:
+    # a line break or other control character would split the printed line (review finding 4)
+    if not NAME_MIN <= len(name) <= NAME_MAX or not name.isprintable():
         return "invalid_name", name, None
     count = parse_speakers(speakers)
     if count not in ALLOWED_SPEAKERS:
```

The re-test (the real output, or the T-cases run again and their results):

```text
$ python register.py $'Evil\nTeam' 2
rejected | invalid_name | Enter a team name of 2 to 30 characters.
exit code: 1
list after: ['Red Lions', 'Blue Foxes', 'Iron Owls']
$ python -m unittest
Ran 9 tests in 0.004s

OK
```

T1-T8 all as expected again (8/8), and the unit tests pass.

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | The team names, because it's the people who applied for the tournament, and if some team misses their chance to get in because of the system's problems, it would be really bad. |
| Trust boundaries | The sheet can be opened by anyone with the link, but only as a reader, so they can't change anything; they can only see why they were rejected and who else is participating. |
| Attack surfaces | They would try to break it through the input fields, or maybe even try to change the sheet and its formulas, but that wouldn't work. |
| Likely misuse | They would probably try to register with another team's name, so that team can't participate in the cup. |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | `code/validation.py` (name and speakers rules), `code/output.py` (what is printed); ran hostile input against my own CLI (§7.3 DAST) | issue | the speakers value "²" crashes the program with `ValueError` (`str.isdigit()` accepts superscript digits, `validation.py:15`); a name with a line break is accepted and splits the printed line in two (`validation.py: clean_name` only trims the ends) |
| Injection or XSS | the code paths where the team name goes: JSON file (`logic.py: save_teams`, `json.dump`), terminal (`output.py: render`); no HTML, no SQL, no shell | ok | `<script>alert(1)</script>` and `"; DROP TABLE teams; --` are stored as plain JSON strings and printed as text (§7.3 DAST); nothing interprets them. They would become XSS only if a future web page showed the list with `innerHTML` |
| Permissions | who can change the data: code: anyone who can write `data/teams.json` on the machine; low-code: whoever has edit access to the sheet | ok | code: the file is in my repository, run locally only; low-code: an editor can also overwrite formula cells (§4.4); the sheet is shared "Anyone with the link" (see Public sharing) |
| Public sharing | the Google Sheet's Share settings; the repository visibility | issue | the sheet's General access is "Anyone with the link" with the role Viewer (I changed it from Restricted on 2026-12-11): anyone who gets the link can read every team name and result, but cannot change formulas or rows; the repository is public but holds only fictional team names, no personal data |
| Secrets | the code and the export for keys, passwords, tokens; `ruff --select S` (bandit rules) | ok | no secret is needed (no API, no database login); `grep -rniE "password|token|secret|api_key"` in `code/` and `lowcode/` finds nothing; ruff S: "All checks passed!" |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Static analysis: reading the source code (by hand or with a tool) for dangerous patterns, without running it | `ruff check --select S` (ruff 0.16.9, the flake8-bandit security rules: eval, exec, shell=True, pickle, hard-coded passwords, ...) over `code/`, plus reading `validation.py` and `logic.py` by hand | ruff: "All checks passed!" (0 security findings); by hand I found that `isdigit()` accepts "²" and that names may contain line breaks |
| DAST | Dynamic testing: running my own program and feeding it hostile or strange input to see how it behaves | `python register.py` on a temporary copy of the list with 10 hostile inputs: an HTML script tag, an SQL string, a 100 000-character name, -2, a 20-digit number, "²", "٣" (Arabic-Indic three), a name with a line break, `../../etc/passwd`, `__proto__` | 2 defects: "²" → crash with `ValueError` traceback; "Evil\nTeam" registered and the output line broken in two. The rest was rejected or stored as harmless text; "٣" was accepted as 3 (output below) |
| SCA | Software composition analysis: checking the third-party packages a project uses for known vulnerabilities | looked for dependencies: there is no `requirements.txt`, `pyproject.toml` or `package.json`; every import is from the Python standard library (`json`, `os`, `argparse`, `sys`, `tempfile`, `shutil`, `unittest`) | n/a: no third-party dependencies, so there is nothing for `pip-audit` to check; the low-code side runs on Google's servers, which I am not allowed to scan |

```text
\<script\>alert\(1\)\</script\>          speakers=2                      -> registered | registered | Team <script>alert(1)</script> is registered (4/16).
\"\;\ DROP\ TABLE\ teams\;\ --           speakers=2                      -> registered | registered | Team "; DROP TABLE teams; -- is registered (5/16).
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA   speakers=2                      -> rejected | invalid_name | Enter a team name of 2 to 30 characters.
Night\ Owls                              speakers=-2                     -> rejected | invalid_speakers | A team has 2 or 3 speakers.
Night\ Owls                              speakers=99999999999999999999   -> rejected | invalid_speakers | A team has 2 or 3 speakers.
Night\ Owls                              speakers=²                     -> ValueError: invalid literal for int() with base 10: '²'
Night\ Owls                              speakers=٣                     -> registered | registered | Team Night Owls is registered (6/16).
$'Evil\nTeam'                            speakers=2                      -> Team is registered (7/16).
../../etc/passwd                         speakers=3                      -> registered | registered | Team ../../etc/passwd is registered (8/16).
__proto__                                speakers=2                      -> registered | registered | Team __proto__ is registered (9/16).
--- list after the run:
['Red Lions', 'Blue Foxes', 'Iron Owls', '<script>alert(1)</script>', '"; DROP TABLE teams; --', 'Night Owls', 'Evil\nTeam', '../../etc/passwd', '__proto__']
```

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

The assistant (Claude in a claude.ai session with a Linux workspace) could read every file of my
`se-practice` repository, run shell commands in its own sandbox, write files there and push to my
GitHub repository with a token limited to that repository; it could not reach my laptop or my
Google account, so the Google Sheet was built and tested only by me. For the review (§6.1) I told
it in the prompt that it may not change any file, and I checked `git status` afterwards. Prompt
injection: the program itself has no AI in it, so a team name typed by a user never reaches a
model at run time. The only path is during development: if I paste team names or the CSV export
into the chat, text such as "ignore your instructions" in a team name would be read by the
assistant as part of my message. I treat such data as data and check every change it proposes.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 1 | 2 |
| Implementation | 2 | 6 |
| Debugging | 0 | 4 |
| Testing | 1 | 2 |

Code-based: the assistant's wall-clock time between the sis-06 commits (829cd1f 15:28 → 1e82659 15:29 → demo 15:31), so it is machine time, not mine; debugging 0 because T1-T8 passed on the first run (the defects of §6 were found later, in the review). Low-code: my own estimate right after building, about 15 minutes in total; debugging is the `#REF!` repair and the rows I had typed wrongly.

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 8/8 | §5: every T1-T8 verdict PASS on both sides; code by `python run_cases.py` (1e82659), low-code in rows 5-27 of the Register tab (`lowcode/debate-cup-signup-Register.csv`) |
| Customization | any rule or message in plain Python, plus a unit test for it: 7 unit tests and a T1-T8 runner exist | limited to what formulas can do: a formula cannot write, so "add to the list" became "a row that says registered" (§4.3); one rule is one long nested `IF` in column D | §3.1, §4.2, §4.3; the D2 formula is 7 nested `IF`s in one cell (`evidence/lowcode-formula.png`) |
| Maintainability | one change is a diff in git; ruff runs over the code; rules split over three files | a cut-and-paste silently turned row 25's formula into `#REF!` and it rejected every speaker count, with no error shown in the cell and no diff to notice it (§4.3) | `evidence/lowcode-defect-ref.png`; `lowcode/debate-cup-signup-Register-before-fix.csv` row 25 ("2" → invalid_speakers); fixed by re-copying C24:F24 |
| Security controls | input validation in `validation.py`, tests; SAST (ruff S) clean; DAST found 2 defects that can be fixed and re-tested in code (§7.3) | Google account login and Share settings only; anyone with edit access can overwrite a formula or an old row; no input validation before a cell is typed into | §7.2, §7.3, §4.4 |
| Portability / versioning | plain files in git: every change since 829cd1f is a commit; runs anywhere with Python 3.8+ | lives in my Google account; versions only in Sheets' own history, not in git; the export (.xlsx/.csv) is a snapshot, and `SWITCH` turned into `#NAME?` when I opened the export in LibreOffice | `git log` of sis-06; `lowcode/` exports; LibreOffice recalculation of the .xlsx |
| Cost | free: Python and git, no packages | free: Google Sheets on a free personal Google account | §1, §4.1 |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

I would select Python code for this feature because the Google Sheet is missing some features and I had some issues with it. The sheet can't really "add to a list", and anyone with edit access can overwrite things. Also the formula broke silently with #REF! and that took some time to detect.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | code: finding 1 ("²" crashed the program), 3 (parallel registrations lose teams), 4 (line breaks in names split the output), 5 (run_cases.py asserts nothing, no CLI or hostile-input tests), 6 (`lower()` instead of `casefold()`), 9 (one exit code for rejected and error), 10 (unused import); low-code: the `#REF!` formula in row 25 that rejected every speaker count (§4.3) |
| Fixes | finding 1 in 58f83fd and finding 4 in 86a4ccb, each with a unit test (9 tests OK, T1-T8 8/8 after both); low-code row 25 repaired by re-copying the formulas (`evidence/lowcode-formula.png`) |
| Remaining limitations | no lock or atomic write (findings 2 and 3): two captains registering at the same second can lose a registration, and a crash during a write can empty the list; the message for a name with a control character still only speaks of length; run_cases.py still prints instead of asserting; the sheet cannot really "append" and any editor can overwrite formulas (§4.4) |
| Residual security risks | the Google Sheet is shared "Anyone with the link" as Viewer (§7.2), so anyone who gets the link can read all registrations; whoever can write `data/teams.json` can change the list without any check; the fixes are only as good as the cases I thought of (DAST covered 10 inputs) |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

Ready with conditions, because all 8 tests pass and the crash is fixed, but two captains registering at the exact same moment can lose a registration. So the organiser must make it so the teams sign up one by one.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

The AI wrote me the Google Sheets formulas, that saved whole bunch of time. Both Python version and Google Sheets one passed 8/8 tests eventually but there were some problems. First sheets formula crashed on "two" and the Python code crashed on ², it also accepted line breaks in names which was found out later in review. Also AI's finding (٣) was wrong. The formula broke at row 25 and it was #REF! instead of the formula, that took some time for me to detect and correct manually. Spreadsheet was a lot easier to set up and use, but some hidden mistake that was hard to detect could ruin the whole event, that has to be avoided and the Python version has some restrictions like registering one team at a time to not glitch the systems, but honestly thats not big of a deal for a 16 teams tournament, would still use the Python version

**Next improvement:** I would make it so at least two captains can be registering at the same time, and fix the list getting emptied when saving crashes.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude (claude.ai), 2026-12-11, about 15:27 |
| Exact model | Claude Opus 5.5 (claude-opus-5-5) |
| Prompt (summary) | after I chose the feature (debate team sign-up) and Google Sheets: write the contract, the acceptance criteria and T1-T8 first, then the Python version with validation, logic and output in separate files, standard library only, and a guide with the Google Sheets formulas |
| Output I used | `code/validation.py`, `logic.py`, `output.py`, `register.py`, `run_cases.py`, `test_register.py`, `code/README.md`; the Sheets guide with the four formulas I pasted into the sheet |
| Problems I found in it | its first D2 formula crashed with `#VALUE!` for "two" (spreadsheet `OR()` evaluates every argument); it was caught when the formula was tested in LibreOffice before I used it. The code passed T1-T8 but later had the defects of §6 (e.g. "²" crashed it) |
| Changes I made | used the corrected D2 formula; typed my own extra rows; repaired the `#REF!` in row 25 that I caused by cutting a cell; chose my own test names for some rows (§5) |
| Verification sources | the contract in §2.3; `python run_cases.py` (8/8); `python -m unittest`; the sheet's own results in rows 2-27 and its export in `lowcode/` |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Claude (claude.ai), 2026-12-11, 16:23 |
| Exact model | Claude Opus 5.5 (claude-opus-5-5) |
| Prompt (summary) | my read-only review prompt (§6.1): no file may be changed; check correctness against the contract, security, maintainability, testing and failure handling; give the file, line, why and how to reproduce |
| Output I used | 10 candidate findings with reproduction steps run on temporary copies; I labelled them myself (7 confirmed, 2 plausible, 1 unsupported) and fixed findings 1 and 4 |
| Problems I found in it | finding 7 ("٣" accepted as 3) is not a defect: ٣ is the number three, so the contract is met; finding 2 was shown only with a simulated failure; the reviewer is the same assistant that wrote the code, so it is not independent |
| Changes I made | none to its answer; I chose which findings to fix and which to leave as limitations (3, needs file locking) |
| Verification sources | `git status` before and after (no change); the reproductions' real output (traceback for "²", the split line for "Evil\nTeam", 10 instead of 16 teams for the parallel run); `ruff check`; the unit tests after the fixes |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
