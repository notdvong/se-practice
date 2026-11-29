# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (Anthropic) | claude-sonnet-5-5 (configured; the serving model was not displayed) | the feature: mock adapter, explain.ts, the button (Task 3); the factual parts of lab-report.md §1, §2.3, §3, §4.2, §4.3 | `app/src/availability.ts`, `booking.ts`, `explain.ts`, `explain.test.ts`, `App.tsx`, `styles.css`, `lab-report.md`, `AI_USAGE.md` |
| ChatGPT (temporary chats) | reported by me as ChatGPT 6; the exact model string was not displayed in my screenshots | the three prompts compared (Task 4) | none — a fresh chat per prompt |
| | | read-only agentic review (Task 6) | none — "Do not edit files" |
| | | the two fixes (Task 7) | |

## Who made the commits

Claude Code wrote the Task 3 code, tests and the factual parts of `lab-report.md`, and ran the git commands for them.
The commits from `f84af85` (baseline) to `5626fea` are authored as "Claude" because that is the identity the assistant
had when it committed. I did not rewrite or re-author any of them. Commits after `5626fea` are made under my name
(Bolat Askar), still with the line `Co-Authored-By: Claude`, when Claude Code ran the commit for me; commits I type
myself have no such line. What I did myself: ran Vitest and the build in a Codespace, took the screenshots, tested the
three prompts in separate chats, ran the code review in a separate chat, and wrote the sections that are marked as mine.

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** yes / no
<!-- Name anything you accepted without reading. -->

**No API key, token or provider call is anywhere in `app/src/`:** yes / no

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** yes / no
<!-- If it edited anything, say what and how you undid it. -->

**I labelled every finding in §7.3 after verifying it myself:** yes / no

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes / no
<!-- If "yes": which one, the exact model, and for which section. -->

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes / no

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** yes / no

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Signed: <your name>
Date:
