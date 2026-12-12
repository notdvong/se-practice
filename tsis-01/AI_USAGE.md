# AI Usage Disclosure — TSIS #01

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced. Every claim on your website is yours.

| Tool / platform | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai, with a Linux workspace and access to my repository) | Claude Opus 5.5 (claude-opus-5-5), Pro plan | first version (Task 4) from my initial prompt, then the fixes, the refactoring, the test scripts, removing my photo's background, and turning my answers into the report tables | everything in `site/`, `design/`, `tests/site_checks.py`, `tests/form_checks.py`, `evidence/` (copied my screenshots in), `report.md`, `ai-evidence.md` |
| Claude (same session) | Claude Opus 5.5 (claude-opus-5-5) | agentic review (Task 7), read-only | none during the review (`git status` clean); it then applied the fixes I accepted in 2025043 |
| Claude (same session) | Claude Opus 5.5 (claude-opus-5-5) | translations (Task 5): wrote the first Kazakh and Russian texts and rewrote 15 Kazakh texts after my sister's feedback | `site/lang/kk.js`, `site/lang/ru.js`, `site/lang/en.js` |
| InfinityFree | free hosting plan | hosting at bolat-askar.infinityfreeapp.com; I uploaded the files myself | none in the repository |

**I used only free plans and free tokens; I bought no subscription, host or domain:** no
<!-- I bought no host or domain, and no subscription for this course, but I used my Claude Pro plan, a paid subscription I already had (report §1, §9.3, check L1). -->

**Every fact about me on the website is true, and I checked every sentence the AI wrote about me:** yes
<!-- I confirmed that I wrote the four PP2 projects myself with no starter code, and my name order was corrected (Askar is my first name). -->

**No student ID, home address, phone number, grades or documents are published:** yes

**I have permission for every photo or detail about another person on the site:** yes
<!-- There is no other person on the site: no teammates' names, and my photo shows only me. -->

**I reviewed every translation myself; automated translation only assisted:** yes
<!-- I read Kazakh and Russian on the live site; my sister, a native Kazakh speaker, found the Kazakh too literal (report §6.2, §7.4). -->

**Every important finding of the agentic review was verified by me before I acted on it:** no
<!-- I verified finding 3 (my own projects) and finding 2 (the security headers, in DevTools on the live site). For the others I decided after the assistant showed me the evidence (colour values, the code lines), without measuring them myself. -->

**The requirements, the privacy decisions, the design decisions, the test verdicts, the review
decisions and the reflection are my own judgement, written by me:** no
<!-- The reflection is written by me. The requirements, privacy decisions and design decisions were written by Claude from my answers (audience, features, what to omit, style) and I checked them; the test verdicts were filled from what the tests observed; the review decisions were proposed by Claude and chosen by me (I changed finding 8 to accepted). -->

**Every prompt and response in ai-evidence.md is pasted unedited, and every test result in report.md
was observed:** yes
<!-- Long code and diffs are cut with the "[... N lines of code omitted ...]" marker; lines in [square brackets] say where the assistant ran a tool or showed a question card. -->

**No credentials of any kind (hosting, e-mail, platform, test accounts) are anywhere in `tsis-01/`:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. You will be asked to explain your code at the defence. -->
`site/.htaccess`: the Content-Security-Policy line, part by part. `site/js/i18n.js`: the part that
rewrites every internal link to keep `?lang`. `tests/site_checks.py` and `tests/form_checks.py`:
how the contrast is calculated and how the mailto link is read through the DevTools protocol. I
understand what each does, not every line.

Signed: Askar Bolat
Date: 2026-12-11
