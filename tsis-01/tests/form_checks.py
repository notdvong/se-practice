"""Behaviour checks for the two forms (FR-03, FR-04, AC-03, AC-04). Needs Playwright + Chromium.

    python tests/form_checks.py http://localhost:8000/

The mailto: navigation is read through the DevTools protocol; headless Chromium opens no mail app."""
import sys, asyncio
from urllib.parse import unquote
from playwright.async_api import async_playwright

BASE = sys.argv[1].rstrip("/") + "/"
results = []
def check(name, ok, got=""):
    results.append(ok); print(("PASS " if ok else "FAIL ") + name + ("" if ok else f"  (got: {got})"))

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for lang, err_req, err_mail in [("en", "Please fill in this field.", "Please write a valid e-mail, like name@example.com."),
                                        ("ru", "Заполните это поле.", "Введите правильную почту, например name@example.com."),
                                        ("kk", "Бұл өрісті толтырыңыз.", "Дұрыс поштаны жазыңыз, мысалы name@example.com.")]:
            pg = await b.new_page()
            await pg.goto(f"{BASE}contact.html?lang={lang}")
            mails = []
            cdp = await pg.context.new_cdp_session(pg)
            await cdp.send("Page.enable")
            cdp.on("Page.frameRequestedNavigation", lambda e: mails.append(e["url"]) if e["url"].startswith("mailto:") else None)
            async def last_mail():
                await pg.wait_for_timeout(150)
                return mails[-1] if mails else None
            # message form: empty
            await pg.click("#message-form button[type=submit]")
            check(f"[{lang}] empty message form shows a 'required' error", await pg.text_content("#m-name-err") == err_req, await pg.text_content("#m-name-err"))
            check(f"[{lang}] focus moves to the first invalid field", await pg.evaluate("document.activeElement.id") == "m-name")
            # invalid e-mail
            await pg.fill("#m-name", "Aruzhan"); await pg.fill("#m-email", "not-an-email"); await pg.fill("#m-message", "Hello, see you at the debate on Friday!")
            await pg.click("#message-form button[type=submit]")
            check(f"[{lang}] invalid e-mail is refused", await pg.text_content("#m-email-err") == err_mail, await pg.text_content("#m-email-err"))
            check(f"[{lang}] nothing opened while a field is invalid", await last_mail() is None)
            # short message
            await pg.fill("#m-email", "aru@example.com"); await pg.fill("#m-message", "hi")
            await pg.click("#message-form button[type=submit]")
            check(f"[{lang}] a message under 10 characters is refused", (await pg.text_content("#m-message-err")) != "")
            # valid
            await pg.fill("#m-message", "Hello, see you at the debate on Friday!")
            await pg.click("#message-form button[type=submit]")
            mail = unquote(await last_mail() or "")
            check(f"[{lang}] valid message opens mailto: to the public address", mail.startswith("mailto:emailmetestacc0@gmail.com?subject="), mail[:60])
            check(f"[{lang}] the body carries the message and sender", "see you at the debate" in mail and "aru@example.com" in mail, mail[:80])
            check(f"[{lang}] errors are cleared after a valid send", await pg.text_content("#m-email-err") == "")
            # HTML is not interpreted
            await pg.fill("#m-name", "<img src=x onerror=alert(1)>")
            await pg.click("#message-form button[type=submit]")
            check(f"[{lang}] a name with HTML creates no element", await pg.evaluate("document.querySelectorAll('img[src=x]').length") == 0)
            # problem form
            mails.clear()
            await pg.click("#problem-form button[type=submit]")
            check(f"[{lang}] empty problem form asks to choose a page", (await pg.text_content("#p-page-err")) != "")
            await pg.select_option("#p-page", "projects"); await pg.select_option("#p-kind", "translation")
            await pg.fill("#p-description", "The Kazakh title of Projects has a typo.")
            await pg.click("#problem-form button[type=submit]")
            mail = unquote(await last_mail() or "")
            check(f"[{lang}] problem report opens mailto: with subject 'Problem report'", mail.startswith("mailto:emailmetestacc0@gmail.com?subject=Problem report"), mail[:70])
            check(f"[{lang}] the report body has page, kind and description", "Page: projects" in mail and "Kind: translation" in mail and "typo" in mail, mail[:120])
            await pg.close()
        await b.close()
    print(f"RESULT: {'PASS' if all(results) else 'FAIL'} ({sum(results)}/{len(results)} checks passed)")
    sys.exit(0 if all(results) else 1)

asyncio.run(main())
