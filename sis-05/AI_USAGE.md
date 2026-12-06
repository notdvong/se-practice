# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (cloud session on claude.ai) | claude-opus-5-5 | read-only risk review (Task 4) | none — "do not modify files"; `git status` empty afterwards |
| Claude Code (the same session) | claude-opus-5-5 | baseline setup, the CI workflow, README.md and AGENTS.md (Tasks 1-2), the Strategy refactor I chose (Task 3), the R1/R2 tests and fixes (Task 7), drafting report.md §1-9 and §11 from my decisions, submission.yml, the git commits | `project/README.md`, `project/AGENTS.md`, `project/package.json`, `project/package-lock.json`, `project/src/rules.ts`, `project/src/availability.ts`, `project/src/validation.ts`, `project/src/supply-chain.test.ts`, `.github/workflows/sis-05.yml`, `report.md`, `AI_USAGE.md`, `submission.yml` |
| (none other) | | | |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** yes
The assistant ran the checks (CI logs, scratch-copy probes, the GitHub API) and showed me the results; I chose each label from that evidence.

**Every change to `project/` was reviewed by me as a diff before I accepted it:** yes
<!-- Name anything you accepted without reading. -->
I did not read the 3 178 lines of `package-lock.json` one by one; I relied on the check that all 197 `resolved` URLs are registry.npmjs.org and that vitest and react match `package.json`.

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
<!-- Say which. The brief asks you to disclose a pasted file. -->
Not sure it loads by itself (Claude Code loads CLAUDE.md, not AGENTS.md), so it was given to the assistant as file content: it read the file before each task.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** yes
The judgements are mine: I picked the weaknesses and criteria, the labels, every L × I score (I changed R5 to 3 × 1), the pattern decision (Strategy), the two risks to fix, the after-scores, the rejected proposals and CONDITIONAL. The assistant gathered the evidence and wrote the report text from my choices. The reflection in §10 is written by me alone.

**Every output in report.md was pasted from a real run, unedited:** yes
From the GitHub Actions logs (runs named in the report) with the ANSI colour codes removed; `...` marks lines left out.

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
`project/src/supply-chain.test.ts`: how `import.meta.glob` reads the lockfile. `.github/workflows/sis-05.yml`: the `steps.ci.outcome` condition.

Signed: Bolat Askar
Date: 6 December 2026
