# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (Anthropic) | claude-sonnet-5-5 (configured; the serving model was not displayed) | the feature: mock adapter, explain.ts, the button (Task 3); drafted parts of lab-report.md: §1, §2, §3, §4.2, §4.3, the file list in §4.1, §5.3-§5.4, §6, §7.3, the first paragraphs of §7.4, §8.1, §8.2, §8.4 and §9 | `app/src/availability.ts`, `booking.ts`, `explain.ts`, `explain.test.ts`, `App.tsx`, `styles.css`, `lab-report.md`, `AI_USAGE.md` |
| ChatGPT (temporary chats) | reported by me as ChatGPT 6; the exact model string was not displayed in my screenshots | the three prompts compared (Task 4) | none — a fresh chat per prompt |
| ChatGPT (a separate fresh chat) | reported by me as ChatGPT 6; the exact model string was not displayed to me | read-only agentic review (Task 6) | none — "Do not edit files" |
| Claude Code (Anthropic) | claude-sonnet-5-5 (configured; the serving model was not displayed) | the two fixes (Task 7) and the factual parts of lab-report.md §7.2-§8.3 | `app/src/explain.ts`, `app/src/explain.test.ts`, `lab-report.md` |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** no
<!-- Name anything you accepted without reading. -->

**No API key, token or provider call is anywhere in `app/src/`:** yes

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** yes
<!-- If it edited anything, say what and how you undid it. -->

**I labelled every finding in §7.3 after verifying it myself:** no

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->

Yes. ChatGPT (reported by me as ChatGPT 6, the exact model string was not displayed) for the three prompt tests (§5) and the code review (§7). Claude Code (claude-sonnet-5-5) also drafted parts of lab-report.md, listed in the table above; I read and approved the §4.1 and §8.4 drafts, and the first block of §4.1 is in my own words. §10 is entirely my own words.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** no

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

`explain.ts`: I don't fully understand the regular expressions in `validateOutput` or how the timeout race works. `App.tsx`: I don't fully understand the `explainRun` counter. I accepted these because the tests and the build pass.

Signed: Bolat Askar
Date: 2026-11-29
