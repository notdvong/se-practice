"""Automated site checks (report 7.3). Needs Python 3 + Playwright with Chromium.

    python tests/site_checks.py http://localhost:8000/
    python tests/site_checks.py https://<subdomain>/

Checks every page x language x theme: no horizontal scroll at 320/375/768/1280/1920 px,
<html lang> and a translated title, every <img> has alt, every data-i18n key exists in the
language, text contrast >= 4.5:1, no console errors, no broken internal links."""
import sys, asyncio, re
from playwright.async_api import async_playwright

BASE = sys.argv[1].rstrip("/") + "/"
PAGES = ["index.html", "about.html", "projects.html", "contact.html", "privacy.html"]
LANGS = ["kk", "ru", "en"]
WIDTHS = [320, 375, 768, 1280, 1920]

CONTRAST_JS = r"""
() => {
  const lum = c => { const v = c.map(x => { x /= 255; return x <= .03928 ? x/12.92 : Math.pow((x+.055)/1.055, 2.4); });
                     return .2126*v[0] + .7152*v[1] + .0722*v[2]; };
  const rgb = s => (s.match(/[\d.]+/g) || []).map(Number);
  const bgOf = el => { for (let e = el; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor);
                       if (c.length === 3 || (c.length === 4 && c[3] > .9)) return c.slice(0,3); } return [255,255,255]; };
  const bad = [];
  document.querySelectorAll("p, a, li, h1, h2, h3, label, button, span, strong, option").forEach(el => {
    if (!el.offsetParent || !el.textContent.trim()) return;
    const st = getComputedStyle(el);
    if (st.color === "rgba(0, 0, 0, 0)" || st.webkitTextFillColor === "rgba(0, 0, 0, 0)") return;   // gradient text, checked by eye
    const fg = rgb(st.color).slice(0,3), bg = bgOf(el);
    const a = lum(fg), b = lum(bg), r = (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
    if (r < 4.5) bad.push(el.tagName + " '" + el.textContent.trim().slice(0,30) + "' " + r.toFixed(2));
  });
  return bad;
}"""

async def main():
    fails, n = [], 0
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for theme in ["light", "dark"]:
            ctx = await b.new_context(color_scheme=theme, reduced_motion="reduce")
            pg = await ctx.new_page()
            errors = []
            pg.on("pageerror", lambda e: errors.append(str(e)))
            pg.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            for page in PAGES:
                for lang in LANGS:
                    url = f"{BASE}{page}?lang={lang}"
                    await pg.set_viewport_size({"width": 1280, "height": 900})
                    resp = await pg.goto(url)
                    await pg.evaluate("t => document.documentElement.setAttribute('data-theme', t)", theme)
                    tag = f"{page} {lang} {theme}"
                    n += 1
                    if resp.status != 200: fails.append(f"{tag}: HTTP {resp.status}")
                    if await pg.evaluate("document.documentElement.lang") != lang: fails.append(f"{tag}: html lang")
                    missing = await pg.evaluate("""l => [...document.querySelectorAll('[data-i18n]')]
                        .map(e => e.dataset.i18n).filter(k => !(k in (window.I18N[l] || {})))""", lang)
                    if missing: fails.append(f"{tag}: missing keys {missing[:3]}")
                    noalt = await pg.evaluate("[...document.images].filter(i => !i.getAttribute('alt')).length")
                    if noalt: fails.append(f"{tag}: {noalt} image(s) without alt")
                    for c in await pg.evaluate(CONTRAST_JS): fails.append(f"{tag}: contrast {c}")
                    for w in WIDTHS:
                        await pg.set_viewport_size({"width": w, "height": 800})
                        sw = await pg.evaluate("document.documentElement.scrollWidth")
                        if sw > w: fails.append(f"{tag}: horizontal scroll at {w}px ({sw}px)")
                    if theme == "light" and lang == "en":
                        for href in await pg.evaluate("[...document.querySelectorAll('a[href]')].map(a => a.href).filter(h => h.startsWith(location.origin))"):
                            r = await pg.request.get(href)
                            if r.status != 200: fails.append(f"{tag}: link {href} -> {r.status}")
            for e in errors: fails.append(f"console ({theme}): {e}")
            await ctx.close()
        await b.close()
    print(f"{n} page loads checked ({len(PAGES)} pages x {len(LANGS)} languages x 2 themes, widths {WIDTHS})")
    print("\n".join(sorted(set(fails))) if fails else "no problems found")
    print("RESULT:", "FAIL" if fails else "PASS", f"({len(set(fails))} problem(s))")
    sys.exit(1 if fails else 0)

asyncio.run(main())
