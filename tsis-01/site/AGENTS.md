# AGENTS.md - instructions for AI assistants working on this site

## Scope
A static personal website for Bolat Askar (KBTU SITE, 2nd year): pages Home, About, Projects,
Contact (message form + problem report), Privacy and 404, in Kazakh (kk), Russian (ru) and English
(en), with a dark / light theme. Hosted on InfinityFree (static files, Apache, HTTPS).
Out of scope: login, database, server-side code, analytics, cookies, external libraries or CDNs.

## Commands
- Run locally: `python -m http.server 8000` in `site/`, then open http://localhost:8000/
- Check the assignment: `python tests/check_tsis.py` from `tsis-01/`
- There is no build, no package manager and nothing to install.

## Conventions
- Plain HTML5, one stylesheet `css/style.css`, vanilla JavaScript in `js/`. No inline scripts or styles (the CSP forbids them).
- Every visible text has a key: `data-i18n="section.name"` in the HTML and the same key in **all three** of `lang/en.js`, `lang/ru.js`, `lang/kk.js`. English is also written in the HTML as the fallback.
- Insert text with `textContent` only, never `innerHTML` (visitor text must never become HTML).
- Colours come from the CSS variables of both themes; keep text contrast at 4.5:1 or more.
- Every image has a translated `alt` (`data-i18n-alt`); every control is reachable with the keyboard.
- Animations must stop under `prefers-reduced-motion: reduce`.
- Never add a student ID, phone number, home address, grades, documents, teammates' names, keys or passwords.
- Every claim about Bolat must be true; projects only from github.com/notdvong.

## Acceptance criteria (report section 2.3)
- AC-01 switching language keeps the page and translates menu, buttons and title (`?lang=xx`).
- AC-02 Projects shows the real projects with description, technologies and role.
- AC-03 the message form refuses empty or invalid fields with a translated message; valid input opens the mail app.
- AC-04 the problem form opens the mail app with the subject "Problem report" and page, kind, description.
- AC-05 the theme choice survives a reload and a page change.
- AC-06 at 375 px the menu button opens all links and there is no horizontal scrolling.
- AC-07 About shows study at KBTU SITE, four interests and the game-development goal.
- AC-08 Privacy says what is collected (nothing) and what is not published.
- AC-09 an unknown address shows the 404 page with a link to Home.
