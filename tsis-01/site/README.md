# Askar Bolat - personal website

A small static website about me (Askar Bolat, 2nd-year KBTU SITE student) in **Kazakh, Russian and
English**, with a dark and a light theme. Audience: my debate club and my friends.

## What is in it

| Path | What it is |
| --- | --- |
| `index.html`, `about.html`, `projects.html`, `contact.html`, `privacy.html`, `404.html` | the six pages |
| `css/style.css` | the only stylesheet; both themes are CSS variables |
| `js/theme-init.js` | applies the saved theme before the page is drawn |
| `js/i18n.js` | the language switch: fills every `data-i18n` key from `lang/*.js` |
| `js/main.js` | menu button, theme button, back to top, reveal animations |
| `js/forms.js` | validation of the two forms, then a `mailto:` link |
| `lang/en.js`, `lang/ru.js`, `lang/kk.js` | every visible text, one file per language, same keys |
| `img/` | my photo and the favicon |
| `.htaccess` | HTTPS redirect, 404 page, security headers (Apache / InfinityFree) |

## Run it locally

No build step and no packages. From this folder:

```bash
python -m http.server 8000
# open http://localhost:8000/  and  http://localhost:8000/about.html?lang=kk
```

(Opening the files directly also works, except the 404 page, which needs a server.)

## Deploy (InfinityFree)

1. In the InfinityFree control panel open the **File Manager** of the account.
2. Upload **the contents of this folder** (not the folder itself) into `htdocs/`, including `.htaccess`.
3. Issue the free SSL certificate in the panel and open the site with `https://`.
4. Check every page in all three languages, both themes and at phone width.

## Licences of reused parts

None. No template, framework, library, web font or icon set: the icons are inline SVG written for
this site and the fonts are the visitor's system fonts. The photo is my own.
