// Screenshot a deck with every build at its last step (?build=all) and report
// elements that spill outside the slide. The slide-by-slide harness
// (screenshot-ai-os.js) captures step 0 of each build; this one captures the
// finished figure, which is where label collisions in a stepped build hide.
//
// Run:  LECTURE=<name> PORT=<port> node tests/screenshot-build-all.js
//       ONLY=slide-id,slide-id  limits the run; OUT=<dir> sets the output folder
//       (default pw-results/<lecture>-build-all).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8123;
const LECTURE = process.env.LECTURE || 'open_pathology_ecosystem';
const OUT = process.env.OUT || path.join(__dirname, '..', 'pw-results', LECTURE + '-build-all');
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean);
const URL = `http://localhost:${PORT}/lecture.html?lecture=${LECTURE}&build=all`;

(async () => {
    fs.mkdirSync(OUT, { recursive: true });
    const browser = await chromium.launch();
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.addInitScript(() => {
        try {
            sessionStorage.setItem('showOptional', 'true');
            localStorage.setItem('pathInfoPresenter', JSON.stringify({
                name: 'Peter Gershkovich', title: 'M.D., M.H.A.', credentials: 'MD, MHA',
                institution: 'Yale University School of Medicine', email: 'peter.gershkovich@yale.edu',
                coi: 'Consultant for Applicate Technologies Inc.', skipped: false
            }));
        } catch (e) {}
    });
    const errs = [];
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    page.on('pageerror', e => errs.push('PAGEERROR: ' + e.message));
    await page.goto(URL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(2500);
    const slides = await page.evaluate(() => Array.from(document.querySelectorAll('.reveal .slides > section')).map(s => s.id || '(no id)'));
    for (let i = 0; i < slides.length; i++) {
        if (ONLY.length && ONLY.indexOf(slides[i]) < 0) continue;
        await page.evaluate(idx => { if (window.Reveal) window.Reveal.slide(idx); }, i);
        await page.waitForTimeout(3200);
        const m = await page.evaluate(() => {
            const cur = document.querySelector('.reveal .slides section.present');
            if (!cur) return { overflow: [] };
            const rect = cur.getBoundingClientRect();
            const overflow = [];
            cur.querySelectorAll('*').forEach(el => {
                const r = el.getBoundingClientRect();
                if (r.width === 0 || r.height === 0) return;
                const cls = (el.className && el.className.baseVal !== undefined) ? el.className.baseVal : (el.className || '');
                if (String(cls).indexOf('takeaway-comment') >= 0) return;
                if (r.left < rect.left - 2 || r.right > rect.right + 2 || r.top < rect.top - 2 || r.bottom > rect.bottom + 2) {
                    overflow.push({ tag: el.tagName.toLowerCase(), text: (el.textContent || '').slice(0, 60).trim(),
                        dx: Math.round(Math.max(rect.left - r.left, r.right - rect.right, 0)),
                        dy: Math.round(Math.max(rect.top - r.top, r.bottom - rect.bottom, 0)) });
                }
            });
            return { overflow };
        });
        const file = path.join(OUT, String(i).padStart(2, '0') + '-' + slides[i] + '.png');
        await page.screenshot({ path: file });
        console.log(String(i).padStart(2, '0'), slides[i].padEnd(28), 'overflow:' + m.overflow.length,
            m.overflow.slice(0, 3).map(o => `${o.tag}"${o.text}" dx${o.dx} dy${o.dy}`).join(' | '));
    }
    console.log(errs.length ? 'CONSOLE ERRORS:\n' + errs.join('\n') : 'No console errors.');
    await browser.close();
})();
