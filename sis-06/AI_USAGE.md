# AI Usage Disclosure — SIS #06

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai, with a Linux workspace and access to my repository) | Claude Opus 5.5 (claude-opus-5-5), Pro plan | code-based implementation (Task 2); the draft of the contract, AC1-AC6 and T1-T8 from my feature choice; the Google Sheets formulas I pasted; the security runs (ruff, the DAST inputs); the two fixes; filling report.md tables from my answers | `code/*` (all files), `report.md`, `evidence/code-demo.png`, `lowcode/` (copied my exports in) |
| Claude (same session) | Claude Opus 5.5 (claude-opus-5-5) | read-only code review (Task 5) | none — "do not modify files"; reproductions only on temporary copies in /tmp |
| Gemini in Google Sheets | — | not used | none |

**The low-code platform's built-in AI:** not used
<!-- The formulas came from Claude in chat (row 1); I typed the inputs, pasted the formulas and repaired the #REF! myself. -->

**The code review ran in a mode where the assistant could not modify files, and `git status`
showed no change afterwards:** yes
<!-- It could technically write files; my prompt forbade it, and git status on sis-06/ was empty before and after (§6.1). -->

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** no
<!-- The assistant ran the reproductions and showed me the output; I decided the labels after its explanation, without running Python myself. -->

**The eight test cases in report.md §5 were written before I built either version:** yes
<!-- Commit 4a2a70e, before the code (1e82659) and the sheet. -->

**No simulated or mocked result is counted as PASS:** yes
<!-- T8 in Sheets is triggered by clearing Settings!B1, as written in T8's input before building; the result itself is produced by the real formulas (§4.4). -->

**I tested only my own application, on my own machine or my own free account:** yes

**The acceptance criteria, the labels, the verdicts, the threat model, the selection, the decision
and the reflection are my own judgement, written by me:** no
<!-- The threat model, selection, decision and reflection are written by me. The acceptance criteria and T1-T8 were drafted by Claude from my feature choice; the finding labels and the verdicts were proposed by Claude from the observed results and agreed by me. -->

**Every output in report.md was pasted from a real run, unedited:** yes

**No real credentials, payment details, student records or personal data are anywhere in `sis-06/`:** yes
<!-- Team names are fictional; my name and GitHub username are in report.md and submission.yml only. -->

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
`code/logic.py` and `code/run_cases.py`: I understand what each part does (read the list, check the
rules, save; run T1-T8), not every line of Python. The long D2 formula in the sheet: I understand
the order of the checks, not every function.

Signed: Askar Bolat
Date: 2026-12-11
