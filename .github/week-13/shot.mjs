// Screenshot of the built page for 11:30 + 121 minutes (case C3). Prints the PNG as base64 between
// markers, because the log is the only CI output the author can read back. Used by week-13.yml.
import { chromium } from 'playwright';
const [, , url, name] = process.argv;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
await p.goto(url);
await p.fill('#now', '09:00');
await p.fill('#start', '11:30');
await p.fill('#duration', '121');
await p.click('.check-button');
await p.waitForTimeout(300);
const msg = await p.locator('.result-message').first().textContent().catch(() => '');
console.log('PAGE MESSAGE:', (msg || '').trim());
const png = await p.screenshot({ fullPage: false });
console.log(`-----BEGIN ${name}-----\n${png.toString('base64')}\n-----END ${name}-----`);
await b.close();
