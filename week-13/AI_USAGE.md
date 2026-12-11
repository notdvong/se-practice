# AI Usage Disclosure — Week 13

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai, with a Linux workspace and access to my repository) | Claude Opus 5.5 (claude-opus-5-5), Pro plan | the change and the regression test (Parts 3–4): wrote and committed them, opened issues #8 and #9 and PR #10 through the GitHub API, wrote the CI workflow that ran the tests, C1–C7 and the screenshots | `app/src/validation.ts`, `availability.ts`, `messages.ts`, `contract.test.ts`, `app/README.md`, `app/.gitignore`, `.github/workflows/week-13.yml`, `.github/week-13/cases.ts`, `.github/week-13/shot.mjs`, `evidence/fix.diff`, `lab-report.md` (tables and pasted outputs) |
| Claude (same session) | Claude Opus 5.5 (claude-opus-5-5) | the simulated AI-agent review (Part 7) | none — read-only; `git status` clean before and after |
| Claude (same session) | Claude Opus 5.5 (claude-opus-5-5) | the background-agent task, with the deck's prompt (Part 8) | none — a chat |

**Every line of the change and the test was read by me before I committed it:** no
<!-- Name anything you committed without reading. -->
The assistant made the commits 4ddab80, cc4669f and 0f3b3b0 in my name (author Askar Bolat,
my GitHub no-reply address) before I had read them. I went through the change afterwards with the
assistant's explanations: the new `requestedMinutes` field, the new message and the tests.

**My pull request was approved by a classmate, never by me or by a second account of mine:** no
<!-- PR #10 was approved by nobody: no classmate was paired with me (§7.1, §9.3). I never approved it and used no second account. -->

**My reviewer never pushed, merged or committed a suggestion in my repository:** yes
<!-- There was no reviewer, so nobody else pushed anything. -->

**The review comments I wrote on my classmate's PR are my own, not an assistant's:** no
<!-- I wrote no review comments: there was no classmate's PR to review (§7.2). -->

**I classified every AI finding in §8.2 after checking it myself:** yes
<!-- After the assistant explained each one and ran the 23:00 and 99999999999999999999 cases; the labels are my decision. -->

**I used another assistant as well (to write the issues, the PR description, to explain an error …):** no
<!-- The same Claude session wrote the issues and the PR description (row 1). No other assistant. -->

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes
<!-- The test outputs come from GitHub Actions logs (runs 48762001108, 48762117200, 48775204556), copied by the assistant. -->

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
`.github/workflows/week-13.yml` and `.github/week-13/shot.mjs`: how the CI job installs Playwright
and prints the screenshot as base64 into the log. I understand what they do (run the tests and take
the before/after screenshots), not every line.

Signed: Askar Bolat
Date: 2026-12-11
