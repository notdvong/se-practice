# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Bolat Askar
**Group:** 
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
| US-02 | As a friend I want to see the projects Bolat has made, with what he did and the technologies, so that I can see what he builds and try his games. |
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
| AC-03 | US-03 | I am on the Contact page | I submit the message form with an empty name or an invalid e-mail | the form is not sent and a message in my language says which field is wrong; with valid fields my mail app opens addressed to Bolat |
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
| Dark / light theme, remembered | US-05, FR-05 | should | 2 | to do |
| Problem-report form | US-04, FR-04 | should | 2 | to do |
| Privacy page and 404 page | US-08, US-09, FR-08, FR-09, NFR-04 | should | 2 | to do |
| Animations on scroll (respecting reduced motion) | NFR-03 | could | 2 | to do |
| Deploy to InfinityFree over HTTPS and test there | NFR-05, all ACs | must | 2 | to do |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | a764af0 | none | baseline, 9 FR, 7 NFR, 9 stories with criteria, backlog in 2 iterations, content inventory, privacy decisions, risks, contact method; draft PR #7 opened |
| CP2 Design | 2026-12-11 | 4f02440, 02f9024 | none | sitemap, desktop and mobile wireframes (PlantUML salt), use-case and component diagrams, architecture with the language-switch mechanism, 3 design decisions, reused components (none) |
| CP3 Prototype | 2026-12-11 | 98f5192 (first output), CP3 commit after it | none | audience changed to my debate club and friends (02f9024); first AI output committed unchanged in site/; my photo added with the background removed; setup and the initial prompt recorded. Risks seen: Kazakh and Russian texts need my own review; the back-to-top button shows at the top of the page; InfinityFree SSL not yet issued |
| CP4 Quality | | | | |
| CP5 Launch | | | | |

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
| Desktop | `design/wireframe-desktop.puml` (PlantUML salt) |
| Mobile | `design/wireframe-mobile.puml` (PlantUML salt) |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | use-case | `design/use-case.puml` |
| Structure | component | `design/components.puml` |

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

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
