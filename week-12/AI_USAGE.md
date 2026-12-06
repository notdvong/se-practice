# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (cloud session on claude.ai) | claude-opus-5-5 | the code-based build, with the deck's implementation prompt (Task 3); also the CI workflow, the screenshots of the code build, the formulas of the Google Sheet (as an .xlsx I imported), drafting lab-report.md §1-9, this file and submission.yml, and the git commits | `week-12/app/src/validation.ts`, `bookings.ts`, `messages.ts`, `contract.test.ts` (new); `availability.ts`, `App.tsx`, `styles.css` (changed); `.github/workflows/week-12.yml`; `week-12/evidence/baseline.png`, `code-desktop.png`, `code-narrow.png`; `week-12/lab-report.md`, `AI_USAGE.md`, `submission.yml` |
| Gemini in Google Sheets | not used | the low-code build: the builder's own AI, if you used it (Task 4) | none |
| Claude Code (the same session) | claude-opus-5-5 | the comparison, with the deck's comparison prompt (Part 8) | none — a chat (answer pasted in lab-report.md §9.2) |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** yes
<!-- Name anything you accepted without reading. -->
The `.github/workflows/week-12.yml` file I accepted after reading what each step does, without knowing every GitHub Actions option.

**The contract and T1–T8's expected results were committed before either build:** yes

**No booking rule was changed to make one build pass:** yes

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes

**I tested only my own builds and my own account in §8:** yes

**I labelled every claim in §9.3 after checking it myself:** yes

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->
No other tool. The same assistant (Claude Code, claude-opus-5-5) drafted lab-report.md §1-9 and answered the comparison prompt, so the comparison is not independent of the builder (§9.2). The low-code testing, its screenshots, the low-code minutes and the §10 reflection are mine.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes
The Vitest output in §2.2 and the counts in §4/§6 come from the GitHub Actions logs (runs 47655343887 and 47655675048), copied with the ANSI colour codes removed.

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
The `COUNTIFS` overlap expression in the sheet's `B9`: I checked it against T2 and T7, not every edge case. The way `parseDuration()` in `src/validation.ts` uses a regular expression.

Signed: Bolat Askar
Date: 6 December 2026
