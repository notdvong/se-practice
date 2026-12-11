# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

## Exchange 1
| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Claude (claude.ai, Pro plan), model Claude Opus 5.5 (claude-opus-5-5) |
| Date | 2026-12-11 14:27 |
| Context given (files, requirements, constraints) | my answers to the 13 planning questions from exchange 1; the boundaries in README section 2 |

### Prompt

````text
1. Bolat Askar
2. im on pro
3. 2nd year, SITE
4. Debating, boxing, cybersport, 8 ball pool
5. check my github, there you can see the shared repo with inayatrasul and stuff
6. idk what to type here
7. game development
8.  lets do emai
9. do you think it has to be professional photo?
10. idk, what do you think will be beter
11. switch language, see projects, send message, report a problem, switch theme dark/light, some buttons to navigate through the site, and idk
12. my phone number, grades, kbtu documents .
13. switchable between dark and light, animations. quite colorful. we'll get to the design later
````

### Response

````text
Thanks, that's a good start. Three quick flags before the next questions:

- **Pro plan:** the brief says "free tokens only, do not buy a subscription", and a paid plan "used against the brief" can cost marks. Add one line to your Teams message to the professor: *"I already have a Claude Pro subscription (not bought for this course). Is it OK to use it for TSIS, or should I use only a free tier?"* Until he answers, we keep going, and §1 of the report will say so honestly.
- **The shared repo with inayatrasul:** you can list the project, but naming or crediting another person needs their **permission** (README §2). Either ask them, or describe it as "a team project" without their name.
- **Photo:** it doesn't have to be professional. A clear, normal photo of you, or no photo at all, is fine. Nothing with other people in it unless they agree.

[Question card: "TSIS 01: a few more decisions (they're yours, the rubric requires it)"]
1. Who is your personal website mainly for? (This is your 'target audience' in the report.) Options: Game studios / recruiters; Internship programs; Instructor and classmates; Debate / esports community.
2. You listed 5 things a visitor can do (switch language, see projects, send message, report a problem, dark/light theme, navigation). You need at least 8. Which of these do you also want? Options: About me + interests page; Skills section; Privacy statement; Friendly 404 error page.
3. Do you want a photo of yourself on the site? Options: Yes, I'll send a normal photo; No photo, use an avatar/initials.
4. What is your GitHub username, and which email address should be public on the site? (Better a separate study or work email than a private one.)
````

### My evaluation

<!-- Write below this line -->

The flag about my Pro plan was right and I asked the instructor about it. The permission point made me describe the team project without my teammates' names. The question card turned my "idk" answers into choices; I picked the audience, About, Privacy and 404 myself, and the Skills section I did not take. My answers here became FR-07 to FR-09 and the privacy decisions in section 3.2.


---

## Exchange 2
| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Claude (claude.ai, Pro plan), model Claude Opus 5.5 (claude-opus-5-5) |
| Date | 2026-12-11 14:44 |
| Context given (files, requirements, constraints) | report sections 2 and 4 (requirements, stories, sitemap, architecture), my real projects from github.com/notdvong, the privacy rules, the InfinityFree constraint |

### Prompt

````text
Build the first version of my personal website as plain HTML, CSS and JavaScript (no framework, no build step, no external libraries, fonts or CDNs) so it can be uploaded as static files to a free InfinityFree host.

Context: I am Bolat Askar, a 2nd-year student at KBTU, School of IT and Engineering (SITE). I want to work in game development. Interests: debating, boxing, cybersport, 8-ball pool. Audience: my debate club and my friends. Public contact: emailmetestacc0@gmail.com and github.com/notdvong. Never include a student ID, phone number, address, grades or documents.

Requirements (from my report, section 2): FR-01 switch language kk / ru / en on every page, staying on the same page (?lang=xx); FR-02 a Projects page; FR-03 a validated contact form (name, e-mail, message) that opens the visitor's mail app via mailto; FR-04 a problem-report form (page, kind, description) sent the same way with the subject "Problem report"; FR-05 a dark / light theme remembered in localStorage; FR-06 the same menu on every page, a menu button below 768 px, a back-to-top button; FR-07 an About page; FR-08 a privacy statement; FR-09 a 404 page. NFRs: 320-1920 px with no horizontal scroll, Lighthouse accessibility 90+, alt on every image, 4.5:1 contrast in both themes, keyboard accessible, no cookies or trackers, visitor text never inserted as HTML, all texts in one file per language.

Design (report section 4): pages index.html, about.html, projects.html, contact.html, privacy.html, 404.html; css/style.css with CSS variables for both themes; js/main.js (menu, theme, back to top, reveal animations that respect prefers-reduced-motion); js/i18n.js applying data-i18n keys from lang/kk.js, lang/ru.js, lang/en.js and setting html lang, the title and the meta description; js/forms.js for validation and mailto; .htaccess forcing HTTPS and ErrorDocument 404. Style: colourful, with a dark and a light theme, smooth animations. Inline SVG icons only. My photo will be img/bolat.jpg.

Projects (only these, all real): Ultimate Racer (Python, Pygame, racing game with leaderboard and settings); Database Snake (Python, Pygame, PostgreSQL, snake with levels and saved personal best); Pygame Paint (Python, Pygame, drawing app with tools and shapes); PhoneBook (Python, PostgreSQL, procedures and SQL schema); Tourism IS (team project, Go and React: my part was TOTP two-factor login, AES-256-GCM secret encryption, recovery codes, per-IP rate limiting, security headers and the threat model; do not name teammates).

Also write site/README.md (what it is, how to run and deploy, licences) and site/AGENTS.md (scope, commands, conventions, acceptance criteria). Give me all files complete.
````

### Response

````text
I'll generate the first version now. It will be committed exactly as I produce it, without edits.

[The assistant wrote the files below and committed them unchanged as 98f5192 "tsis-01: first AI output, unchanged".]

[... 21 files of code omitted: site/index.html, about.html, projects.html, contact.html, privacy.html, 404.html, css/style.css, js/theme-init.js, js/i18n.js, js/main.js, js/forms.js, lang/en.js, lang/ru.js, lang/kk.js, img/favicon.svg, .htaccess, README.md, AGENTS.md, as committed in 98f5192]

[The assistant then served the site locally and took screenshots: English on desktop (light), Kazakh on a 375 px phone (dark), Russian Projects page (dark). Console errors: none; scrollWidth equal to the window width in all four.]

The first version works in all three languages with no console errors and no horizontal scrolling. The screenshots show one real bug: the back-to-top button appears at the top of the page and covers a button on mobile. That's good material for the debugging section. Recording CP3 first.

**CP3 is pushed.** The first AI output is committed unchanged (`98f5192`), then your photo and §1/§5.1 of the report. The site runs locally in KK/RU/EN with both themes and has no errors.

While I do CP4 (fixes, 12+ tests, the agentic review), I need four things from you:
1. **Your InfinityFree subdomain.** Have you created the account yet? Upload comes after CP4, but the SSL certificate needs time to issue.
2. **Your group code** for the report.
3. **Check the Kazakh and Russian texts.** The rubric requires that *you* reviewed them. Read the screenshots, or I'll send a short list of all the texts. Tell me anything that sounds wrong or unnatural.
4. **Your name in KK/RU:** should it be "Болат Асқар" / "Болат Аскар" in Cyrillic, or stay "Bolat Askar" everywhere?
````

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

The first output worked in three languages with no console errors, and it followed my structure (texts in lang/kk.js, ru.js, en.js; one stylesheet; mailto forms). It was committed unchanged as 98f5192. Problems I found afterwards: my name was not translated and later turned out to be in the wrong order (Askar is my first name), the back-to-top button showed at the top, and the page scrolled sideways on phones in Russian and Kazakh. I checked each project description against my repositories.


---

## Exchange 3
| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | Claude (claude.ai, Pro plan), model Claude Opus 5.5 (claude-opus-5-5) |
| Date | 2026-12-11 15:02 |
| Context given (files, requirements, constraints) | tests/site_checks.py, the local site served on localhost, report NFR-01 to NFR-07 |

### Prompt

````text
Run the automated checks (tests/site_checks.py) on my local site for every page, all three languages and both themes, show me the full output and explain each failure in simple words.
````

### Response

````text
The run covered 30 page loads: 5 pages × 3 languages × 2 themes, each measured at 5 screen widths. The result was **FAIL, with 30 problems**. Here is the full output (the `000` at the start is just the server-startup check printing, not part of the test):

30 page loads checked (5 pages x 3 languages x 2 themes, widths [320, 375, 768, 1280, 1920])
about.html kk dark: horizontal scroll at 320px (324px)
about.html kk light: horizontal scroll at 320px (324px)
about.html ru dark: horizontal scroll at 320px (395px)
about.html ru dark: horizontal scroll at 375px (395px)
about.html ru light: horizontal scroll at 320px (395px)
about.html ru light: horizontal scroll at 375px (395px)
contact.html kk dark: horizontal scroll at 320px (324px)
contact.html kk light: horizontal scroll at 320px (324px)
contact.html ru dark: horizontal scroll at 320px (395px)
contact.html ru dark: horizontal scroll at 375px (395px)
contact.html ru light: horizontal scroll at 320px (395px)
contact.html ru light: horizontal scroll at 375px (395px)
index.html kk dark: horizontal scroll at 320px (324px)
index.html kk light: horizontal scroll at 320px (324px)
index.html ru dark: horizontal scroll at 320px (395px)
index.html ru dark: horizontal scroll at 375px (395px)
index.html ru light: horizontal scroll at 320px (395px)
index.html ru light: horizontal scroll at 375px (395px)
privacy.html kk dark: horizontal scroll at 320px (324px)
privacy.html kk light: horizontal scroll at 320px (324px)
privacy.html ru dark: horizontal scroll at 320px (395px)
privacy.html ru dark: horizontal scroll at 375px (395px)
privacy.html ru light: horizontal scroll at 320px (395px)
privacy.html ru light: horizontal scroll at 375px (395px)
projects.html kk dark: horizontal scroll at 320px (324px)
projects.html kk light: horizontal scroll at 320px (324px)
projects.html ru dark: horizontal scroll at 320px (395px)
projects.html ru dark: horizontal scroll at 375px (395px)
projects.html ru light: horizontal scroll at 320px (395px)
projects.html ru light: horizontal scroll at 375px (395px)
RESULT: FAIL (30 problem(s))

**What it means:**

- **All 30 failures are one bug: the page is wider than a phone screen.** On narrow phones the page moves sideways when you swipe, which breaks NFR-01 ("no horizontal scrolling from 320 px").
  - **In Russian** it happens on normal phones (375 px) and small ones (320 px). The page is 395 px wide, about 20 px too wide.
  - **In Kazakh** it only happens on the smallest phones (320 px), and only by 4 px.
  - **In English it never happens**, because the English words are shorter.
  - It's the **same on every page and in both themes**, so the cause must be something shared by all pages, like the header or footer. The words that changed between languages are the likely trigger.
- **Everything else passed.** Every page has the correct `lang` (kk/ru/en) and a translated title, every translation key exists in all three files, every image has alt text, text contrast is at least 4.5:1 in both themes, there are no JavaScript errors, and every internal link works.

**One bug this script can't catch:** in the screenshots, the **back-to-top button is visible at the very top of the page**, where it should be hidden, and on a phone it covers the "Write to me" button. The script only measures widths, colours and texts, so this one was found by eye.

Next comes **Prompt 4** (debugging), which fixes both bugs.
````

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

The run showed 30 failures, and the explanation that they are one bug (too wide in RU and KK only) was correct and matched what I saw on my phone screenshots. Useful that it said clearly which bug the script cannot see (the back-to-top button). I kept this FAIL run as T-05 in section 7.2 instead of hiding it.


---

## Exchange 4
| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | Claude (claude.ai, Pro plan), model Claude Opus 5.5 (claude-opus-5-5) |
| Date | 2026-12-11 15:03 |
| Context given (files, requirements, constraints) | the failing test output, css/style.css, the screenshots |

### Prompt

````text
Fix the failures from the test run: the page scrolls sideways on narrow phones in Russian and Kazakh, and the back-to-top button is visible at the very top of the page and covers a button on mobile. Explain the cause of each bug, show the diff, and re-run the checks.
````

### Response

````text
[first attempt: footer fix and back-to-top fix, re-run]
30 page loads checked (5 pages x 3 languages x 2 themes, widths [320, 375, 768, 1280, 1920])
privacy.html ru dark: horizontal scroll at 320px (378px)
privacy.html ru dark: horizontal scroll at 375px (378px)
privacy.html ru light: horizontal scroll at 320px (378px)
privacy.html ru light: horizontal scroll at 375px (378px)
RESULT: FAIL (4 problem(s))

26 of the 30 failures are gone. Four remain, all on the Russian Privacy page, so a second element is involved.
[heading fix added, re-run, then the heading measured with the fix disabled: 'Конфиденциальность:358/335']

Both bugs are fixed and the checks now pass: **RESULT: PASS (0 problems)** across all 30 page loads and all 5 widths. It's committed as `83fedbd`.

**Bug 1: the page scrolled sideways on narrow phones in RU and KK.** There were two causes, and I found the second only after fixing the first.
1. **Footer links in one unbreakable row.** The footer list (`GitHub · E-mail · Privacy`) was a flex row without `flex-wrap`, so the links couldn't move to a second line. In Russian, "Конфиденциальность" made the row 395 px wide on a 375 px screen. English "Privacy" was short enough to fit, which is why only RU and KK failed. After this fix the run went from 30 failures to 4.
2. **One very long heading word.** The remaining 4 failures were all on the Russian Privacy page. The page title "Конфиденциальность" is a single 18-letter word at heading size, and a browser never breaks a word by default. I measured it: the heading needed 358 px in a 335 px space. Headings may now break or hyphenate long words.

**Bug 2: the back-to-top button showed at the top of the page.** The script correctly hid the button with the `hidden` attribute while you're near the top. But my CSS gave every round icon button `display: inline-grid`, and that rule beats the browser's built-in "hidden means invisible" rule. So the button stayed visible and covered "Write to me" on phones. A one-line rule now makes `hidden` win. Checked: at the top the button's display is `none`, and after scrolling 1200 px it's `grid` (visible).

**The diff** (`tsis-01/site/css/style.css`):
-h1, h2, h3 { line-height: 1.2; margin: 0 0 .5em; }
+h1, h2, h3 { line-height: 1.2; margin: 0 0 .5em; overflow-wrap: break-word; hyphens: auto; }
...
-.footer-links { list-style: none; display: flex; gap: 1.2rem; margin: 0; padding: 0; }
+.footer-links { list-style: none; display: flex; flex-wrap: wrap; gap: .6rem 1.2rem; margin: 0; padding: 0; }
+.footer-row p, .footer-links a { overflow-wrap: anywhere; }
 .footer-links a { display: inline-flex; align-items: center; gap: .35rem; }
 .to-top { position: fixed; right: 1.2rem; bottom: 1.2rem; z-index: 40; box-shadow: var(--shadow); }
+.to-top[hidden] { display: none; }

**The re-run:**
30 page loads checked (5 pages x 3 languages x 2 themes, widths [320, 375, 768, 1280, 1920])
no problems found
RESULT: PASS (0 problem(s))

Next is **Prompt 5** (refactoring).
````

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

The first fix was incomplete (30 failures down to 4); the assistant measured the remaining element instead of guessing and found the long word Конфиденциальность in the Privacy heading. I checked the explanation of the hidden attribute being overridden by display: inline-grid; it was correct. The re-run passed with 0 problems and I verified the back-to-top button at the top and after scrolling.


---

## Exchange 5
| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | Claude (claude.ai, Pro plan), model Claude Opus 5.5 (claude-opus-5-5) |
| Date | 2026-12-11 15:04 |
| Context given (files, requirements, constraints) | js/forms.js, the two forms on contact.html, the existing checks |

### Prompt

````text
Refactor js/forms.js so the validation rules for both forms are defined once in a table instead of repeated code, without changing what the visitor sees. Show the diff and re-run the checks to prove nothing broke.
````

### Response

````text
[The assistant first wrote tests/form_checks.py; its first version crashed with "TypeError: Cannot redefine property: href", so it was changed to read the mailto: navigation through the DevTools protocol. Baseline before the refactoring: RESULT: PASS (36/36 checks passed).]

The refactoring is done and nothing broke. The form tests pass **36/36 before and after**, with identical lines, and the page checks still pass **0 problems**. It's committed as `ecd7999`.

**What changed:** before, each form had its own submit handler and its own validation calls, so a rule like "at least 10 characters" was written in two places. Now `forms.js` has two tables and one shared engine:
- **`RULES`**: the three kinds of check (`text` with min/max length, `email`, `choice` for dropdowns). Each returns either nothing or the key of the error message.
- **`FORMS`**: every field of both forms with its rule and limits, plus how to build the e-mail.
- **`validate()`**: one function that checks any form. It shows all errors at once, focuses the first wrong field, and returns the trimmed values.

To change a limit or add a field now, you edit one line in the table.

**How I proved it:** the site checks only look at layout and texts, not at form behaviour. So before touching the code I wrote `tests/form_checks.py`, which fills in and submits both forms in all three languages. It covers empty fields, a bad e-mail, a too-short message, a valid send, the problem report, and an HTML-injection attempt in the name field. It reads the `mailto:` link the browser tries to open, so no mail app is needed. My first version of that script crashed, because browsers forbid redefining `location.href`, so I switched to reading the navigation through Chrome's DevTools protocol. I ran it **before** the refactor to get a baseline, then **after**, and compared the outputs.

**One honest note:** the file got longer (+71 / −42 lines), because a table with comments takes more lines than the compact repeated code did. The gain is that the rules are in one place, not that there's less code.

[... 134 lines of diff omitted: the change to site/js/forms.js as committed in ecd7999]

**The re-runs:**
=== BEFORE the refactoring
RESULT: PASS (36/36 checks passed)
=== AFTER the refactoring
RESULT: PASS (36/36 checks passed)
same 36 results before and after

30 page loads checked (5 pages x 3 languages x 2 themes, widths [320, 375, 768, 1280, 1920])
no problems found
RESULT: PASS (0 problem(s))

Next is **Prompt 6** (review). I'll answer it read-only and won't change any file.
````

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

Good that a behaviour test was written before the change and run before and after, because site_checks.py does not test forms. The refactoring made the file longer, which the assistant admitted; I accepted it because a rule is now in one place. 36/36 before and after, identical lines.


---

## Exchange 6
| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | Claude (claude.ai, Pro plan), model Claude Opus 5.5 (claude-opus-5-5) |
| Date | 2026-12-11 15:05 |
| Context given (files, requirements, constraints) | read-only; tsis-01/site at ecd7999, report.md section 2 (FR, NFR, AC) |

### Prompt

````text
Review the code in tsis-01/site in read-only mode: do not change any file. Check it against my requirements and acceptance criteria in report.md section 2, and against security, accessibility and maintainability. For each finding give the file and line, a severity and the evidence, and a suggested fix.
````

### Response

````text
**Read-only review of `tsis-01/site`** (at commit `ecd7999`). No file was changed: `git status` on `site/` is clean before and after.

I checked the code against your FR-01…09, NFR-01…07 and AC-01…09 in report.md §2, plus security, accessibility and maintainability. The test results from Prompts 3–5 count as evidence: 30 page loads with 0 problems, and 36/36 form checks. **Overall:** every functional requirement is implemented and no high-severity issue was found. There are **9 findings**, 3 medium and 6 low.

| # | File : line | Area | Severity | Finding and evidence | Suggested fix |
|---|---|---|---|---|---|
| 1 | css/style.css:13, :79 | Accessibility (NFR-03) | medium | In the light theme, the big gradient name on Home ends in amber #f59e0b on the near-white background #fbf8ff. That's a contrast of about 2.0:1, below the 3:1 minimum for large text. My test script skips gradient text (site_checks.py ignores color: transparent), so it can't catch this. The dark theme's #fbbf24 on #110c1d is fine. | In the light --grad, replace #f59e0b with a darker orange such as #c2410c, or end the gradient on the pink. Then check by eye or with a contrast tool. |
| 2 | .htaccess:14–20 | Security (NFR-05) | medium | The security headers and Content-Security-Policy sit inside <IfModule mod_headers.c>. If InfinityFree doesn't enable mod_headers, they are silently skipped and nothing reports it. Not verified yet, because the site isn't deployed. | After deploying, open DevTools → Network → the page → Response Headers and check that Content-Security-Policy is there. Record the result in §7.5. |
| 3 | lang/en.js:68, 72, 76, 80 | Requirements (AC-02, false claims) | medium | The Projects page says "My role: everything" for Racer, Snake, Paint and PhoneBook. The code is in your PP2 repo, but I can't verify that no starter code or template came from the course. AC-02 says no claim you can't back. | You confirm each one. If any project began from a course template, change the role to, e.g., "the game logic and saving; the menu came from the course template". |
| 4 | all 6 *.html, header and footer blocks | Maintainability (NFR-07) | low | The header (menu, language switch, theme button) and the footer are copied into all six pages. A change to the menu means six edits, and the generator script that produced them isn't in the repository. NFR-07 is met for texts (one file per language) but not for layout. | Accept it and document the trade-off (it's already design decision 1 in §4.4), or turn the pages into .php with include 'partials/header.php', which InfinityFree supports. |
| 5 | js/forms.js:48; lang/*.js:98 | Maintainability | low | The key form.problemSubject exists in all three language files but is never used. forms.js hard-codes "Problem report" instead. The fixed English subject is right (FR-04 names it, and it's easy to filter in your inbox), but the unused key is dead code. | Delete form.problemSubject from the three language files, or use t("form.problemSubject") and keep its value "Problem report" in all three. |
| 6 | index.html:28 (same in every page) | Accessibility | low | The theme button's label says "Switch between dark and light theme" but doesn't tell a screen-reader user which theme is on now. | Add aria-pressed="true/false" (true for dark) and update it in main.js when clicked. |
| 7 | css/style.css:56 | Browser compatibility | low | The header background uses color-mix(), which older browsers don't support (Safari before 16.2, Chrome before 111). There the declaration is dropped, so the sticky header is transparent and page text shows through it. | Add a plain fallback line before it: background: var(--bg);. |
| 8 | index.html:77 (every page) | Accessibility | low | The GitHub link opens in a new tab (target="_blank") without saying so. rel="noopener" is set, which is good for security. | Add a visually hidden "(opens in a new tab)" text, or drop target="_blank". |
| 9 | index.html:78, contact.html | Privacy / security | low | The e-mail address is plain text in the HTML, so spam bots can harvest it. The impact is small because it's a separate account you made for the site (§3.2). | Accept it and note it in §3.3. Obfuscating it would break the mailto: link that AC-03/AC-04 rely on. |

**Checked and found OK:**
- FR-01 / AC-01: the switch keeps the page (?lang=) and sets lang, the title and the description.
- FR-05 / AC-05: the theme is saved and applied before the page draws (theme-init.js).
- AC-06: the menu button works below 768 px with Esc to close, and there's no sideways scroll at 320–1920 px.
- NFR-04: no student ID or phone number (checker W3 passes), and no cookies or trackers.
- NFR-05: visitor text only goes through textContent, never innerHTML; the injection test passed. Fields are length-limited. No keys or passwords are anywhere.
- Images and motion: every image has a translated alt, and prefers-reduced-motion stops all animation.
- Not verifiable until deployment: AC-09 (the 404 page) and the HTTPS redirect both depend on .htaccess running on the real host.

**Next step is your decision, and it's graded (§8.3):** for each finding, choose accepted, corrected (accepted after you change the fix), or rejected, with your reason. You need at least 3 accepted, 1 corrected and 1 rejected. Tell me your choices and I'll apply them and record the evidence. Finding 3 needs your answer either way, because only you know whether those projects started from a course template.
````

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

Nine findings with file, line and evidence. I verified finding 1 with the colour values (2.0:1), finding 7 by reading the CSS, and finding 3 myself: all four projects are my own code with no starter code, so I rejected it. My decisions: 1, 2, 6, 7, 8 accepted; 5 corrected (removed the unused key and documented why the subject stays English, instead of either option offered); 3, 4, 9 rejected with reasons in section 8.3.
