# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Bolat Askar
**Group:** CSCI2208
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Claude.ai (claude.ai chat with code tools), Pro plan: a paid personal subscription I already had, not bought for this course; I asked the instructor in Teams on 2026-12-11 whether it is acceptable |
| Assistant (tool) | Claude (claude.ai) |
| Exact model (with its version, or `not displayed`) | Claude Opus 5.5 (`claude-opus-5-5`) |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | HTML5, CSS3, vanilla JavaScript; no CSS framework, no build step; Apache `.htaccess` on the host |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh, Russian, English |
| Hosting (InfinityFree, the subdomain) | InfinityFree free hosting, subdomain bolat-askar.infinityfreeapp.com (https://bolat-askar.infinityfreeapp.com) |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | My debate club and my friends (including people I play cybersport and pool with): people who already know me a little and want to see who I am, what I build and how to reach me. They read Kazakh, Russian or English, mostly on a phone. |
| User goals | Learn who I am (2nd-year SITE student at KBTU, debater, aiming at game development); see my real projects with a short description; contact me or report a problem with the site without needing my phone number; read the site in their own language and theme. |
| Scope | A static personal website of six pages (Home, About, Projects, Contact, Privacy, 404) in Kazakh, Russian and English, with a dark/light theme, a contact form and a problem-report form, hosted on a free InfinityFree subdomain over HTTPS. |
| Constraints | Free tools only (no bought host, domain or subscription); InfinityFree serves static files and PHP but its free plan cannot send e-mail from PHP, so forms hand the message to the visitor's mail app; no build step; deadline 11 Dec 2026, 23:59. |
| Risks | Publishing too much personal data; machine-translated Kazakh with mistakes; InfinityFree SSL certificate not issued in time; AI-generated text claiming things I did not do; teammates' names published without permission. |
| Exclusions | No login or private area, no database, no blog or comments, no analytics or cookies, no CV or certificate files, no grades. |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The visitor can switch the language between Kazakh, Russian and English from the header of every page, and stays on the same page after switching. |
| FR-02 | The visitor can see a Projects page listing my real projects, each with a title, a short description, the technologies used and my role. |
| FR-03 | The visitor can send me a message through a contact form (name, e-mail, message) that is validated and then opened in their mail app addressed to my public e-mail. |
| FR-04 | The visitor can report a problem with the site through a second form (page, kind of problem, description) that is validated and sent the same way with the subject "Problem report". |
| FR-05 | The visitor can switch between a dark and a light theme, and the choice is remembered on the next visit. |
| FR-06 | Every page has the same navigation menu (Home, About, Projects, Contact) and footer; on a phone the menu collapses into a menu button, and a "back to top" button appears on long pages. |
| FR-07 | The visitor can read an About page with my education at KBTU SITE, my interests (debating, boxing, cybersport, 8-ball pool) and my plan to work in game development. |
| FR-08 | The visitor can read a short privacy statement saying what the site collects (nothing is stored; forms only open the visitor's mail app) and what I chose not to publish. |
| FR-09 | A visitor who opens an address that does not exist sees a friendly 404 page in the chosen language with links back to Home. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | responsiveness | Every page is usable from 320 px to 1920 px wide with no horizontal scrolling; the menu switches to a menu button below 768 px. |
| NFR-02 | usability | Every page is reachable from Home in at most 2 clicks, and the language and theme switches are visible in the header without scrolling. |
| NFR-03 | accessibility | Lighthouse accessibility score of 90 or more on every page; every image has alt text; text contrast at least 4.5:1 in both themes; every control works with the keyboard. |
| NFR-04 | privacy | No student ID, phone number, home address, grades or documents anywhere in the source or on the site; no cookies, analytics or third-party trackers. |
| NFR-05 | security | The site is served over HTTPS only; no password, key or token is in the repository; every form field is validated and length-limited, and visitor text is never inserted as HTML. |
| NFR-06 | performance | Lighthouse performance score of 85 or more on mobile for Home; every page under 1 MB in total, the photograph under 200 KB. |
| NFR-07 | maintainability | All visible texts live in one file per language (kk, ru, en) instead of three copies of each page; one shared stylesheet and one shared script; the W3C HTML validator reports 0 errors. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a Kazakh- or Russian-speaking visitor I want to switch the site to my language on any page so that I can read everything without a translator. |
| US-02 | As a friend I want to see the projects Askar has made, with what he did and the technologies, so that I can see what he builds and try his games. |
| US-03 | As a member of Askar's debate club I want to send Askar a message from the site so that I can contact him without knowing his phone number. |
| US-04 | As a visitor who found a broken link or a wrong translation I want to report the problem so that Askar can fix it. |
| US-05 | As a visitor reading at night I want to switch to a dark theme so that the page is comfortable for my eyes, and I want it to stay dark when I come back. |
| US-06 | As a phone user I want a compact menu and readable pages so that I can browse the whole site on a small screen. |
| US-07 | As a visitor I want to read about Askar's study, interests and goals so that I know who he is. |
| US-08 | As a privacy-conscious visitor I want to know what the site collects so that I can trust the forms. |
| US-09 | As a visitor who mistyped an address I want a helpful error page so that I can get back to the site. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | I am on the Projects page in English | I choose "Қазақша" in the header | the Projects page reloads in Kazakh, including the menu, buttons and page title, and the address keeps `?lang=kk` |
| AC-02 | US-02 | I open the Projects page | the page loads | I see at least four real projects, each with a title, a description, technologies and my role, and no project I did not do |
| AC-03 | US-03 | I am on the Contact page | I submit the message form with an empty name or an invalid e-mail | the form is not sent and a message in my language says which field is wrong; with valid fields my mail app opens addressed to Askar |
| AC-04 | US-04 | I am on the Contact page | I fill the problem form with a page, a kind and a description of 10+ characters and submit | my mail app opens with the subject "Problem report" and the page, kind and description in the body |
| AC-05 | US-05 | the site is in the light theme | I press the theme button and then reload or open another page | the dark theme is applied and stays applied |
| AC-06 | US-06 | I open any page on a 375 px wide screen | I press the menu button | the menu opens with all links, and the page has no horizontal scrolling |
| AC-07 | US-07 | I open the About page | the page loads | I see my study at KBTU SITE (2nd year), my four interests and my game-development goal |
| AC-08 | US-08 | I open the Privacy page from the footer | the page loads | it says that nothing is stored, that the forms only open my mail app, and what is deliberately not published |
| AC-09 | US-09 | I open a non-existent address on the site | the server answers 404 | I see the 404 page with a link back to Home |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Page structure, shared header, footer and navigation | US-06, FR-06, NFR-01, NFR-02 | must | 1 | done |
| Three-language texts and the language switch | US-01, FR-01, NFR-07 | must | 1 | done |
| Home and About pages | US-07, FR-07 | must | 1 | done |
| Projects page with real projects | US-02, FR-02 | must | 1 | done |
| Contact form with validation | US-03, FR-03, NFR-05 | must | 1 | done |
| Dark / light theme, remembered | US-05, FR-05 | should | 2 | done |
| Problem-report form | US-04, FR-04 | should | 2 | done |
| Privacy page and 404 page | US-08, US-09, FR-08, FR-09, NFR-04 | should | 2 | done |
| Animations on scroll (respecting reduced motion) | NFR-03 | could | 2 | done |
| Deploy to InfinityFree over HTTPS and test there | NFR-05, all ACs | must | 2 | to do |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | a764af0 | none | baseline, 9 FR, 7 NFR, 9 stories with criteria, backlog in 2 iterations, content inventory, privacy decisions, risks, contact method; draft PR #7 opened |
| CP2 Design | 2026-12-11 | 4f02440, 02f9024 | none | sitemap, desktop and mobile wireframes (PlantUML salt), use-case and component diagrams, architecture with the language-switch mechanism, 3 design decisions, reused components (none) |
| CP3 Prototype | 2026-12-11 | 98f5192 (first output), CP3 commit after it | none | audience changed to my debate club and friends (02f9024); first AI output committed unchanged in site/; my photo added with the background removed; setup and the initial prompt recorded. Risks seen: Kazakh and Russian texts need my own review; the back-to-top button shows at the top of the page; InfinityFree SSL not yet issued |
| CP4 Quality | 2026-12-11 | 83fedbd, ecd7999, 2025043, 025f346 and this commit | none | automated checks (site_checks.py, form_checks.py): first run FAIL (30, sideways scroll in RU/KK), fixed; back-to-top bug fixed; forms.js refactored with tests before and after; agentic review with 9 findings (5 accepted, 1 corrected, 3 rejected); name order corrected (Askar Bolat); translations table; 13 local tests executed; ai-evidence.md with 6 exchanges |
| CP5 Launch | 2026-12-11 | 0170ddd (site), 98a8f2a (release tag tsis-01-release) and the report commits after it | none | deployed to https://bolat-askar.infinityfreeapp.com over HTTPS, security headers verified in DevTools, tested on desktop and my Samsung S24, user test with my sister led to rewriting 15 Kazakh texts, launch record, deployed checks, reflection. Two later site changes (an About sentence, code links) were tried and reverted, so the live site still equals the release |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Header, navigation, footer (all pages) | yes | yes | yes | written by me with AI help; owner: me | my own work |
| Home: greeting, short introduction | yes | yes | yes | written by me; owner: me | my own work |
| About: education, interests, goal | yes | yes | yes | written by me; owner: me | my own work |
| Projects: Ultimate Racer, Database Snake, Pygame Paint, PhoneBook (PostgreSQL), Tourism IS security work | yes | yes | yes | my own repositories (github.com/notdvong); Tourism IS is a team project, only my own part is described | my own work; teammates are not named |
| Contact form and problem-report form, with validation messages | yes | yes | yes | written by me with AI help | my own work |
| Privacy statement | yes | yes | yes | written by me | my own work |
| 404 page | yes | yes | yes | written by me | my own work |
| My photograph (background removed, on a colour gradient) | n/a | n/a | n/a | a selfie taken by me; owner: me | my own photo, no other person in it |
| Icons (menu, sun/moon, arrows, GitHub, mail) | n/a | n/a | n/a | inline SVG drawn in the site's code | my own work |
| Fonts | n/a | n/a | n/a | the visitor's system fonts, nothing downloaded | none needed |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Full name (Askar Bolat; Askar is my first name, Bolat my surname) | public | needed so my debate club and friends know whose site it is |
| Photograph of me (background removed) | public | helps friends recognise me; the room behind me is removed, so nothing about my home is shown; no other person in it |
| University, school and year (KBTU, SITE, 2nd year) | public | tells friends from outside university where I study |
| Interests (debating, boxing, cybersport, 8-ball pool) | public | shows who I am beyond study |
| E-mail (a separate account for the site) | public | a contact method that is not my personal inbox |
| GitHub username (notdvong) | public | shows my real code |
| Phone number | omitted | could be used for spam or calls from strangers |
| Grades | omitted | private, and not needed to judge my projects |
| KBTU documents (student card, transcript, certificates as files) | omitted | contain private identifiers |
| Student ID | omitted | a private identifier; the brief forbids it, also in the subdomain |
| Home address and exact date of birth | omitted | could be used to find me or steal my identity |
| Teammates' names on Tourism IS | omitted | I do not have their permission; I describe only my own part |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Putting my phone, student ID or documents online, or linking to a page that shows my student ID | phone, ID, grades and documents omitted (§3.2); I link to my GitHub profile, not to the Tourism IS README, which lists student IDs; the checker scans site/ for IDs and phone numbers |
| Copyright | Using a template, photo, font or icon set I have no right to | own photo, inline SVG icons drawn in the code, system fonts, no template; every reused part is listed in §4.5 |
| False claims | The AI inventing skills, awards or projects I did not do | every project on the site is in my GitHub; I removed generated claims I cannot prove (§5.2) |
| Bias in generated text | Generated text being boastful or stereotyped ("passionate gamer"), or wrong in Kazakh | I rewrote the generated texts in my own words and checked the Kazakh and Russian myself (§6.2) |
| Account security | Someone taking over my InfinityFree, GitHub or e-mail account and changing the site | strong unique passwords, 2FA on GitHub and e-mail, no credentials committed anywhere |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

A contact form on the Contact page plus a public e-mail address (emailmetestacc0@gmail.com, a separate account made for this site, not my personal inbox) and my GitHub link. The form is validated in the browser and then opens the visitor's own mail app with the message filled in, so the site stores nothing and needs no server, password or key. No phone number, no address and no messenger account is shown.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Home (index.html)                 header on every page: menu, KK | RU | EN, theme button
├── About (about.html)            education, interests, goal
├── Projects (projects.html)      5 project cards
├── Contact (contact.html)
│   ├── Message form              -> visitor's mail app
│   └── Problem-report form       -> visitor's mail app
├── Privacy (privacy.html)        linked from the footer
└── 404 (404.html)                any unknown address (.htaccess ErrorDocument)
Every page: ?lang=kk | ru | en
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | `design/wireframe-desktop.puml` (PlantUML salt); rendered: `design/rendered/wireframe-desktop.png` |
| Mobile | `design/wireframe-mobile.puml` (PlantUML salt); rendered: `design/rendered/wireframe-mobile.png` |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | use-case | `design/use-case.puml`; rendered: `design/rendered/use-case.png` |
| Structure | component | `design/components.puml`; rendered: `design/rendered/components.png` |

The rendered images were added after the defence at the instructor's request; how they were drawn is in `design/rendered/README.md`.

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | Six static HTML pages sharing one header, footer, stylesheet (`css/style.css`) and scripts (`js/main.js`, `js/i18n.js`, `js/forms.js`); see `design/components.puml`. |
| Navigation | The same menu on every page (Home, About, Projects, Contact; Privacy in the footer); below 768 px it collapses into a menu button; a back-to-top button on long pages. |
| Language switching | Every visible text has a key (`data-i18n="nav.about"`); `lang/kk.js`, `lang/ru.js` and `lang/en.js` hold the texts. The switch reloads the same page with `?lang=xx`, `i18n.js` fills every key, sets `<html lang>`, the title and the description. Without `?lang` the last choice (localStorage) or English is used. |
| Storage | No server storage and no database. Only the theme and language choice are kept in the visitor's own localStorage. Forms are not stored: they open a `mailto:` link. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Plain HTML, CSS and JavaScript with no framework or build step | React + Vite, as in my team project | Simple to upload to InfinityFree and to explain, nothing to install; but the header is repeated in six HTML files |
| 2 | Texts in one file per language, applied by keys | three copies of every page (index-kk.html, …) | one place to fix a text and no page can be forgotten in one language; but text appears only after the script runs (English is in the HTML as a fallback) |
| 3 | Forms open the visitor's mail app (`mailto:`) | a PHP mail script or a form service like Formspree | no server, password or third party, and InfinityFree's free plan blocks PHP mail anyway; but the visitor needs a mail app, and I cannot see messages that were not sent |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | no template, CSS framework, icon set, web font or library: icons are inline SVG written for this site, fonts are the visitor's system fonts | n/a |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** 98f5192

The exact initial prompt:

```text
Build the first version of my personal website as plain HTML, CSS and JavaScript (no framework, no build step, no external libraries, fonts or CDNs) so it can be uploaded as static files to a free InfinityFree host.

Context: I am Bolat Askar, a 2nd-year student at KBTU, School of IT and Engineering (SITE). I want to work in game development. Interests: debating, boxing, cybersport, 8-ball pool. Audience: my debate club and my friends. Public contact: emailmetestacc0@gmail.com and github.com/notdvong. Never include a student ID, phone number, address, grades or documents.

Requirements (from my report, section 2): FR-01 switch language kk / ru / en on every page, staying on the same page (?lang=xx); FR-02 a Projects page; FR-03 a validated contact form (name, e-mail, message) that opens the visitor's mail app via mailto; FR-04 a problem-report form (page, kind, description) sent the same way with the subject "Problem report"; FR-05 a dark / light theme remembered in localStorage; FR-06 the same menu on every page, a menu button below 768 px, a back-to-top button; FR-07 an About page; FR-08 a privacy statement; FR-09 a 404 page. NFRs: 320-1920 px with no horizontal scroll, Lighthouse accessibility 90+, alt on every image, 4.5:1 contrast in both themes, keyboard accessible, no cookies or trackers, visitor text never inserted as HTML, all texts in one file per language.

Design (report section 4): pages index.html, about.html, projects.html, contact.html, privacy.html, 404.html; css/style.css with CSS variables for both themes; js/main.js (menu, theme, back to top, reveal animations that respect prefers-reduced-motion); js/i18n.js applying data-i18n keys from lang/kk.js, lang/ru.js, lang/en.js and setting html lang, the title and the meta description; js/forms.js for validation and mailto; .htaccess forcing HTTPS and ErrorDocument 404. Style: colourful, with a dark and a light theme, smooth animations. Inline SVG icons only. My photo will be img/bolat.jpg.

Projects (only these, all real): Ultimate Racer (Python, Pygame, racing game with leaderboard and settings); Database Snake (Python, Pygame, PostgreSQL, snake with levels and saved personal best); Pygame Paint (Python, Pygame, drawing app with tools and shapes); PhoneBook (Python, PostgreSQL, procedures and SQL schema); Tourism IS (team project, Go and React: my part was TOTP two-factor login, AES-256-GCM secret encryption, recovery codes, per-IP rate limiting, security headers and the threat model; do not name teammates).

Also write site/README.md (what it is, how to run and deploy, licences) and site/AGENTS.md (scope, commands, conventions, acceptance criteria). Give me all files complete.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | the language key `form.problemSubject` in all three files was never used (review finding 5): removed in 2025043; `grep` for every `data-i18n` key against the three files (site_checks.py) finds no missing or extra key |
| Placeholder text | none found: `grep -rniE "lorem|ipsum|john doe|todo|fixme|example.com" site/` returns only the hint `name@example.com` in the e-mail error message, which is intended |
| Fabricated claims | none kept: I compared each project text with my repositories (PP2 TSIS1-4 and the Tourism IS README) and confirmed I wrote all four PP2 projects without starter code; the team project lists only my own part; my name order was wrong (Askar is my first name) and was corrected in 025f346 |
| Exposed secrets | none found: `grep -rniE "password|secret|token|api_key|PRIVATE KEY" site/` returns only the rule in AGENTS.md and the word "secrets" in a project description; the forms need no key (mailto) |
| Unnecessary packages | none found: there is no `package.json`, no `node_modules`, no CDN; the only external URL in `site/` is my GitHub profile |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Menu: About | navigation | Мен туралы | Обо мне | About |
| Menu: Projects | navigation | Жобалар | Проекты | Projects |
| Menu: Contact | navigation | Байланыс | Контакты | Contact |
| Button on Home | button | Жобаларым | Мои проекты | See my projects |
| Theme button label (screen readers) | button | Қараңғы және ашық тақырыпты ауыстыру | Переключить тёмную и светлую тему | Switch between dark and light theme |
| Form send button | button | Жіберу | Отправить | Send |
| Empty field | validation | Бұл өрісті толтырыңыз. | Заполните это поле. | Please fill in this field. |
| Invalid e-mail | validation | Дұрыс поштаны жазыңыз, мысалы name@example.com. | Введите правильную почту, например name@example.com. | Please write a valid e-mail, like name@example.com. |
| Page title of Projects | metadata | Асқар Болат \| Жобалар | Аскар Болат \| Проекты | Askar Bolat \| Projects |
| Photo alt text | metadata | Асқар Болаттың портреті | Портрет Аскара Болата | Portrait of Askar Bolat |
| My name | content | Асқар Болат | Аскар Болат | Askar Bolat |
| 404 heading | content | Мұндай бет жоқ | Такой страницы нет | This page does not exist |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | The first texts in all three languages were written by Claude (Opus 5.5). I read every page in Kazakh and Russian on the deployed site myself; Russian was fine. My sister, a native Kazakh speaker, found the Kazakh too literal (§7.4), so 15 Kazakh strings were rewritten in a natural, first-person style and I checked them again on the site. No other translation tool was used. |
| How the switch keeps the visitor on the same page | the KK / RU / EN links only change `?lang=` in the current address (`js/i18n.js` builds them from `location.pathname`), so About stays About (`evidence/lang-*.png`: about.html?lang=ru, ?lang=en); internal links carry `?lang` to the next page; the choice is also saved in localStorage |
| `lang` attribute per language | `i18n.js` sets `<html lang="kk">`, `"ru"` or `"en"`; site_checks.py checks it on every page in every language (30 loads, PASS) |
| UTF-8 and Kazakh letters checked on the deployed site | every page has `<meta charset="utf-8">` and the server sends `Content-Type: text/html; charset=UTF-8` (`evidence/deployed-headers.png`); Kazakh letters ә, ғ, қ, ң, ө, ұ, ү, і show correctly on the live site (`evidence/lang-kk.png`) |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, NFR-07 | T-02, T-03 | PASS |
| AC-02 | FR-02 | T-06; projects checked against my repositories (section 5.2) | PASS |
| AC-03 | FR-03, NFR-05 | T-07, T-08, T-13 | PASS |
| AC-04 | FR-04 | T-08 | PASS |
| AC-05 | FR-05 | T-10, T-11; theme kept after reload and on another page (light -> dark -> dark) | PASS |
| AC-06 | FR-06, NFR-01 | T-01, T-04 (FAIL), T-05 | PASS |
| AC-07 | FR-07 | T-03 (About renders); content read on the About page | PASS |
| AC-08 | FR-08, NFR-04 | T-06 (Privacy reachable from the footer); content read on the Privacy page | PASS |
| AC-09 | FR-09 | T-15 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | At 375 px open Home, press the menu button, then press Esc | menu hidden, opens with all links, `aria-expanded=true`, closes on Esc | hidden before, visible after click, aria-expanded=true, closed by Esc | PASS | local, Chromium 1243 (Playwright), 375x800 |
| T-02 | language switching | On Projects in English choose KK in the header | same page in Kazakh, `lang=kk`, translated title | URL /projects.html?lang=kk, lang=kk, title "Асқар Болат \| Жобалар", h1 "Жобалар" | PASS | local, Chromium 1243, 1280x900 |
| T-03 | language switching | Choose RU, then click About in the menu | About opens in Russian | URL /about.html?lang=ru, h1 "Обо мне" | PASS | local, Chromium 1243 |
| T-04 | responsive layout | site_checks.py: 5 pages x 3 languages x 2 themes at 320, 375, 768, 1280, 1920 px (first run) | no horizontal scroll anywhere | 30 problems: RU sideways scroll at 320/375 px (395 px wide), KK at 320 px (324 px) | FAIL | local, Chromium 1243, at f7f4898 (before 83fedbd) |
| T-05 | responsive layout | Same run after the fix in 83fedbd | no horizontal scroll anywhere | "no problems found, RESULT: PASS (0 problem(s))" | PASS | local, Chromium 1243, at 83fedbd |
| T-06 | links | site_checks.py requests every internal link of every page (English, light) | every link answers 200 | no broken link reported | PASS | local, Chromium 1243 |
| T-07 | forms | form_checks.py: submit the message form empty, then with "not-an-email", then a 2-letter message, in kk / ru / en | translated error, focus on the first wrong field, nothing opened | all 3 languages: correct error texts, focus on the name field, no mailto opened | PASS | local, Chromium 1243 |
| T-08 | forms | form_checks.py: valid message; then problem report (projects, translation, description) | mailto to emailmetestacc0@gmail.com; report subject "Problem report" with page, kind, description | both opened correctly in kk, ru and en; 36/36 checks | PASS | local, Chromium 1243 |
| T-09 | accessibility | site_checks.py: alt on every image and text contrast in both themes; press Tab once on Home | every image has alt; contrast 4.5:1 or more; first Tab reaches the skip link | no image without alt, no contrast problem; first Tab: "Skip to content", visible | PASS | local, Chromium 1243 |
| T-10 | accessibility | Read `aria-pressed` of the theme button in light theme, click, read again | false, then true | false -> true | PASS | local, Chromium 1243 |
| T-11 | error handling | Block localStorage (it throws), open About in Kazakh and click the theme button | page still works, no script error | 0 page errors, h1 "Мен туралы", theme switched to dark | PASS | local, Chromium 1243, storage disabled |
| T-12 | error handling | Block the request for img/bolat.jpg and open Home in Russian | the alt text is shown and the layout does not break | alt "Портрет Аскара Болата", page width 1280 px (no overflow) | PASS | local, Chromium 1243, image blocked |
| T-13 | error handling | form_checks.py: type `<img src=x onerror=alert(1)>` as the name and send | no element is created from visitor text | 0 `img[src=x]` elements | PASS | local, Chromium 1243 |
| T-14 | browser compatibility | Open the public URL on my phone; switch KK / RU / EN and the theme; open the menu | everything works as on desktop | compact header with the menu button, dark theme, all three languages, menu and theme button worked (`evidence/launch-mobile.png`) | PASS | deployed, Samsung Galaxy S24, Chrome (Android) |
| T-15 | deployed-site | Open https://bolat-askar.infinityfreeapp.com and https://bolat-askar.infinityfreeapp.com/xyz; DevTools Network on Home | HTTPS with no warning; my 404 page for /xyz; every file 200 | no "Not secure" warning; /xyz showed my 404 page; all 10 site files 200 OK, CSP and security headers present (`evidence/deployed-network.png`, `evidence/deployed-headers.png`) | PASS | deployed, Chrome on my Windows laptop |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| `tests/site_checks.py` (Playwright, Chromium) | 30 page loads: html lang, translated keys, alt text, contrast 4.5:1, no horizontal scroll at 5 widths, console errors, internal links | first run FAIL (30), after 83fedbd PASS (0) |
| `tests/form_checks.py` (Playwright, Chromium) | both forms in kk / ru / en: required, e-mail, length, focus, mailto contents, HTML injection | PASS 36/36, before and after the refactoring |
| `tests/check_tsis.py` (course checker) | site hygiene W1-W6 (no ID / phone, UTF-8, alt, languages, AGENTS.md) | W1-W6 PASS |
| `node --check` | JavaScript syntax of js/*.js | no errors |

```text
30 page loads checked (5 pages x 3 languages x 2 themes, widths [320, 375, 768, 1280, 1920])
about.html kk dark: horizontal scroll at 320px (324px)
about.html kk light: horizontal scroll at 320px (324px)
about.html ru dark: horizontal scroll at 320px (395px)
... (30 lines, full output in ai-evidence.md exchange 3)
RESULT: FAIL (30 problem(s))

--- after 83fedbd and after the review fixes (025f346):
30 page loads checked (5 pages x 3 languages x 2 themes, widths [320, 375, 768, 1280, 1920])
no problems found
RESULT: PASS (0 problem(s))

--- form_checks.py:
PASS [en] empty message form shows a 'required' error
PASS [en] focus moves to the first invalid field
PASS [en] invalid e-mail is refused
... (36 lines)
RESULT: PASS (36/36 checks passed)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| My sister (native Kazakh speaker), on her phone | opened https://bolat-askar.infinityfreeapp.com, switched the language, found the projects, filled the "Write to me" form | everything worked and looked good, she liked the photo; but the Kazakh texts were "sometimes confusing or even bad": "Сәлем, мен / Асқар Болат" read like a word-for-word translation, not like a person talking | rewrote 15 Kazakh strings in `site/lang/kk.js` to sound natural, e.g. "Сәлем, мен" → "Сәлем! Менің атым", "Маған жазу" → "Маған жазыңыз", "Пул (8 шар)" → "Бильярд (пул)", the Home introduction and every About text; re-ran site_checks.py (PASS, 0 problems) and form_checks.py (36/36) and uploaded the new kk.js |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | ok | the site opens at https://bolat-askar.infinityfreeapp.com without a warning; `.htaccess` redirects HTTP to HTTPS (T-15) |
| Input validation | ok | both forms check every field in the browser (required, 2-80 / 10-1000 characters, e-mail format, a choice); visitor text is only set with `textContent`; form_checks.py 36/36, including the HTML-injection case (T-07, T-08, T-13) |
| Secret handling | ok | no password, key or token anywhere: the forms use `mailto:`, so no mail server or API key is needed; `grep` for secrets finds none (§5.2) |
| Authentication (`none`, or the threat model) | none | the site has no login and no private content: everything on it is meant to be public (§3.2) |
| Graceful failure | ok | blocked localStorage: the page still works (T-11); a missing photo shows its alt text (T-12); an unknown address gets my 404 page (T-15); no JavaScript: the English text is in the HTML |
| Backup of source files | ok | the whole source is in git, branch `tsis-01` of github.com/notdvong/se-practice, and in `site/` of every checkpoint commit; the host is only a copy |

Security headers on the deployed site (review finding 2), read in DevTools: `Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; form-action 'self' mailto:; frame-ancestors 'none'; base-uri 'self'`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()` (`evidence/deployed-headers.png`).

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | FR-01 to FR-09 and the NFRs were pasted into the initial prompt (exchange 2); the review prompt pointed to report.md section 2; site/AGENTS.md repeats the acceptance criteria |
| Repository map | the file layout was in the initial prompt (pages, css/, js/, lang/); site/README.md has a table of every file and its job |
| Constraints | free static hosting (InfinityFree), no framework, no CDN, no student ID / phone / address, mailto instead of a mail server, texts in one file per language, contrast 4.5:1 |
| Relevant files | for testing and debugging: tests/site_checks.py and css/style.css; for refactoring: js/forms.js and contact.html; for the review: the whole site/ at ecd7999, read-only |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
Review the code in tsis-01/site in read-only mode: do not change any file. Check it against my requirements and acceptance criteria in report.md section 2, and against security, accessibility and maintainability. For each finding give the file and line, a severity and the evidence, and a suggested fix.
```

The full response with all nine findings is exchange 6 in `ai-evidence.md`.

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Light-theme name gradient ends in amber #f59e0b, about 2.0:1 on the background (NFR-03) | accepted | large text needs 3:1; I checked the colour values myself | `css/style.css` line 13 changed to #c2410c in 2025043; site_checks.py PASS |
| 2 | Security headers in `.htaccess` may be skipped if the host has no mod_headers (NFR-05) | accepted | cannot be known before deployment, so it must be checked on the live site | the response headers on the deployed site, recorded in section 7.5 |
| 3 | Theme button does not say which theme is on | accepted | screen-reader users should hear the state | `aria-pressed` added (HTML) and kept in sync in `js/main.js`, 2025043; test: false in light, true after click |
| 4 | `color-mix()` header background is dropped by older browsers | accepted | one line fixes it with no downside | fallback `background: var(--bg)` in `css/style.css` line 56, 2025043 |
| 5 | GitHub link opens a new tab without saying so | accepted | it surprises keyboard and screen-reader users | hidden "(opens in a new tab)" text in three languages, `ui.newTab`, 2025043; the Russian footer reads "GitHub(откроется в новой вкладке)" to a screen reader |
| 6 | Unused key `form.problemSubject`: delete it or use it | corrected | neither option alone: I deleted the key and added a comment in `js/forms.js` saying why the subject stays English (I filter reports by that subject in my inbox) | 2025043: key removed from the three files, comment above `subject: "Problem report"`; form_checks.py 36/36 |
| 7 | "My role: everything" on four projects may be unsupported (AC-02) | rejected | I wrote Ultimate Racer, Database Snake, Pygame Paint and PhoneBook myself, with no starter code | my repository github.com/notdvong/PP2_Ask, folders TSIS1-TSIS4 |
| 8 | Header and footer copied into six pages: move to PHP includes | rejected | for six pages PHP adds server code that is harder to test locally and goes against design decision 1 (no server code); the trade-off is documented | section 4.4, decision 1 |
| 9 | Public e-mail can be harvested by spam bots | rejected | it is a separate account made for this site, and hiding it would break the mailto links AC-03 and AC-04 need | section 3.2 (e-mail row), section 3.4 |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://bolat-askar.infinityfreeapp.com |
| Final commit | 98a8f2a (tagged tsis-01-release as the GitHub release "TSIS release"; `site/` is identical to 0170ddd, the last commit that changed the site, and is what is on the host) |
| Release tag | tsis-01-release |
| Launch date | 2026-12-11 |
| Hosting limitations | InfinityFree free plan: no PHP mail, so the forms use `mailto:`; the server sends `Cache-Control: max-age=2592000` (30 days), so a returning visitor may see an old version until a hard refresh; a free subdomain only; files uploaded by hand through the File Manager (no deployment from git) |
| Known limitations | the forms need a mail app on the visitor's device and I cannot see messages that were never sent; the header and footer are copied into six HTML files (review finding 4, rejected); the vibe-coding assistant was used on my existing Claude Pro plan (§1), question sent to the instructor; the Kazakh texts were reviewed by me and a native speaker, not by a professional translator |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | KK, RU and EN on Home and About on the live site, including my name, the menu and the switch (`evidence/lang-kk.png`, `lang-ru.png`, `lang-en.png`); the rewritten kk.js checked again after upload |
| Every navigation path | PASS | menu Home / About / Projects / Contact, Privacy in the footer, the 404 page for /xyz with its link to Home; the menu button on my phone (T-14, T-15) |
| Every asset (images, fonts, styles) | PASS | DevTools Network: the page, style.css, theme-init.js, bolat.jpg, en.js, ru.js, kk.js, i18n.js, main.js and favicon.svg all 200 OK (`evidence/deployed-network.png`); no web fonts are used |
| Every form | PASS | my sister filled the "Write to me" form on her phone and it opened her mail app; the problem report tested locally with form_checks.py (36/36) |
| Mobile layout | PASS | Samsung Galaxy S24, Chrome: compact header, menu button, no sideways scrolling (`evidence/launch-mobile.png`) |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L1 | The vibe-coding platform was Claude.ai on my Pro plan, a paid personal subscription I already had before this course; I did not buy it for TSIS. I asked the instructor in Teams on 2026-12-11 whether that is acceptable and had no answer before the deadline. I report it instead of writing "free". |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->

At first I wanted my site for internship programs, but changed my mind because I think I will be doing that later, when I have a little bigger portfolio and some more projects I have laid my hands on, so I decided my site would be for my debate club members and friends, it made my site much more unprofessional and more playful to match the intent that I was going for. The first prompts just described the pages, features like 3 languages, dark and light theme, forms and my projects. I use Claude to vibecode and I have a Pro subscription on it, I did not buy it for this task but I had it before and Im really used to Claude and my github is linked to it and much more stuff, so I dont think it is quite the problem, but more of my choice as the tokens usage were not far away from free version. The grammar on Russian and Kazakh language was poor so I had to check it and change it, my sister helped me test some features and mentioned the bad grammar on the Kazakh version like "Сәлем, мен", which is fixed in the final version. I was planning to use more official photo, but as I mentioned earlier my target audience has changed so has the photo to funny one. I removed the background and kind of made it look similar to the design of the whole site. Several bugs were found while testing, on the phone version the page scrolled sideways, but only in Russian and Kazakh languages, not English. The core problem was the long word "Конфиденциальность", it simply did not fit into the screen. Buttons covered each other, for example the back to top button showed at the top and covered write to me. The 404 page works, the security headers really came and the AI was not sure they would work on InfinityFree. Also wanted to give the repo links to my projects but because it has my student ID and some information I would not want to share, I decided to keep it less info, if anyone was interested they could write me about that and then I would decide if I wanted to give them the info and access. The orange gradient text was faint in light theme and the theme button was not showing which theme is on, that is fixed. For some reasons AI requested to change roles in my project because it thought that I have not done all that by myself, I rejected that because I have done so. AI also suggested using PHP to avoid copying the header into the 6 pages, I rejected that too because adding server code for a small site might be overkill. The email could be spammed, but I had already made a separate email for the site, so I kept it. Im looking forward for next improvements, for example the contact form to be sending the email directly, not opening a mail app. I am also considering the headers suggestion the AI gave me, as It would definitely be better having header in one shared file.
