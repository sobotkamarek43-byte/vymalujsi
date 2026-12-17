import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const origin = 'http://127.0.0.1:4173';
const browser = await chromium.launch({ executablePath: process.env.BROWSER_PATH ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
const page = await context.newPage();
const errors = [];
const external = new Set();
page.on('pageerror', (error) => errors.push(error.message));
page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
page.on('request', (request) => { if (!request.url().startsWith(origin) && !request.url().startsWith('data:')) external.add(request.url()); });
page.on('response', (response) => { if (response.status() >= 400 && !response.url().endsWith('/neexistujici-stranka/')) errors.push(`HTTP ${response.status()} ${response.url()}`); });
await mkdir('test-results', { recursive: true });
const response = await page.goto(origin);
assert.equal(response.status(), 200);
await page.evaluate(() => document.fonts.ready);
await page.getByRole('button', { name: 'Další políčko' }).waitFor({ state: 'visible' });
assert.equal(await page.locator('h1').count(), 1);
assert.equal(await page.locator('html').getAttribute('lang'), 'cs');
assert.match(await page.title(), /Hachette.*POSCA/);
assert.equal(await page.locator('meta[name=robots]').getAttribute('content'), 'noindex,follow');
assert.equal(await page.evaluate(() => getComputedStyle(document.body).fontSize), '16px');
assert.match(await page.evaluate(() => getComputedStyle(document.body).fontFamily), /Nunito/);
assert.equal(await page.evaluate(() => document.fonts.check('16px "Nunito Sans Variable"')), true);
await page.locator('article img').evaluateAll(async (images) => { await Promise.all(images.map((image) => image.decode())); });
assert.equal(await page.locator('article img').evaluateAll((images) => images.every((image) => image.complete && image.naturalWidth > 0)), true);
assert.ok((await (await fetch(origin)).text()).includes('Malý rituál.'));
assert.equal(await page.getByRole('button', { name: 'Spustit animaci' }).getAttribute('aria-pressed'), 'false');
const initial = await page.locator('.coloring-region').first().getAttribute('fill');
await page.waitForTimeout(300);
assert.equal(await page.locator('.coloring-region').first().getAttribute('fill'), initial);
await page.getByRole('button', { name: 'Znovu', exact: true }).click();
assert.equal(await page.locator('.coloring-region').first().getAttribute('fill'), '#ffffff');
await page.getByRole('button', { name: 'Další políčko' }).focus();
await page.keyboard.press('Enter');
assert.notEqual(await page.locator('.coloring-region').first().getAttribute('fill'), '#ffffff');
await page.getByRole('button', { name: 'Vybarvit vše' }).click();
assert.equal(await page.locator('.coloring-region[fill="#ffffff"]').count(), 0);

await page.getByLabel('Najít omalovánky').fill('žádná-kniha');
assert.equal(await page.locator('article').count(), 0);
await page.getByLabel('Najít omalovánky').fill('');
await page.getByLabel('Pro začátečníky', { exact: true }).check();
assert.equal(await page.locator('article').count(), 1);
await page.getByLabel('Pro začátečníky', { exact: true }).uncheck();
const productButton = page.getByRole('button', { name: 'Prohlédnout Grands classiques' });
await productButton.click();
await page.getByRole('dialog').waitFor({ state: 'visible' });
await page.keyboard.press('Escape');
assert.equal(await page.getByRole('dialog').count(), 0);
assert.equal(await productButton.evaluate((element) => element === document.activeElement), true);

const widths = [320, 390, 768, 1440, 1920];
for (const width of widths) {
  await page.setViewportSize({ width, height: 1000 });
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `Horizontal overflow at ${width}px`);
}
await page.setViewportSize({ width: 390, height: 844 });
await page.getByRole('button', { name: 'Otevřít menu' }).click();
await page.getByRole('navigation', { name: 'Mobilní navigace' }).getByRole('link', { name: 'Kontakt' }).waitFor({ state: 'visible' });
await page.getByRole('button', { name: 'Zavřít menu' }).click();
await page.screenshot({ path: 'test-results/mobile.png', fullPage: true });
await page.setViewportSize({ width: 1440, height: 1000 });
await page.screenshot({ path: 'test-results/desktop.png', fullPage: true });

const internalPaths = await page.locator('a[href^="/"]').evaluateAll((anchors) => [...new Set(anchors.map((a) => new URL(a.href).pathname))]);
const axeResults = [];
for (const path of internalPaths) {
  const result = await page.goto(origin + path);
  assert.equal(result.status(), 200, `Broken link ${path}`);
  await page.evaluate(() => document.fonts.ready);
  const accessibility = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  axeResults.push({ path, violations: accessibility.violations });
}
await page.goto(origin + '/odstoupeni-od-smlouvy/');
await page.getByLabel('Jméno a příjmení').fill('Testovací zákazník');
await page.getByLabel('E-mail', { exact: true }).fill('test@example.invalid');
await page.getByLabel('Číslo objednávky').fill('TEST-123');
await page.getByRole('button', { name: 'Připravit ukázku prohlášení' }).click();
await page.getByText('Prohlášení nebylo odesláno.', { exact: true }).waitFor();
assert.equal((await context.cookies()).length, 0);
assert.equal(await page.evaluate(() => localStorage.length), 0);
assert.equal(external.size, 0, 'External network requests');
const notFound = await page.goto(origin + '/neexistujici-stranka/');
assert.equal(notFound.status(), 404);
await page.goto(origin);
await page.keyboard.press('Tab');
assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Přejít na hlavní obsah');
await page.keyboard.press('Enter');
assert.equal(await page.evaluate(() => document.activeElement.id), 'hlavni-obsah');

const normal = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'no-preference' });
const animated = await normal.newPage();
await animated.goto(origin);
const pause = animated.getByRole('button', { name: 'Pozastavit animaci' });
await pause.waitFor();
await pause.click();
const fills = await animated.locator('.coloring-region').evaluateAll((nodes) => nodes.map((node) => node.getAttribute('fill')));
await animated.waitForTimeout(500);
assert.deepEqual(await animated.locator('.coloring-region').evaluateAll((nodes) => nodes.map((node) => node.getAttribute('fill'))), fills);

await page.goto(origin);
await page.getByRole('button', { name: 'Znovu', exact: true }).click();
const painting = page.getByRole('img', { name: 'Sova mezi květinami' });
const box = await painting.boundingBox();
await page.mouse.move(box.x + box.width * 0.48, box.y + box.height * 0.5);
assert.ok(await page.locator('.coloring-region:not([fill="#ffffff"])').count() > 0, 'Pointer painting');

const touchContext = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
const touch = await touchContext.newPage();
await touch.goto(origin);
await touch.getByRole('button', { name: 'Znovu', exact: true }).click();
await touch.getByRole('img', { name: 'Sova mezi květinami' }).scrollIntoViewIfNeeded();
const touchBox = await touch.getByRole('img', { name: 'Sova mezi květinami' }).boundingBox();
await touch.touchscreen.tap(touchBox.x + touchBox.width * 0.48, touchBox.y + touchBox.height * 0.5);
assert.ok(await touch.locator('.coloring-region:not([fill="#ffffff"])').count() > 0, 'Touch painting');

const staticContext = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
const staticPage = await staticContext.newPage();
await staticPage.goto(origin);
await staticPage.getByRole('heading', { level: 1 }).waitFor({ state: 'visible' });
await staticPage.getByRole('navigation', { name: 'Navigace bez JavaScriptu' }).waitFor({ state: 'visible' });
assert.equal(await staticPage.locator('article').count(), 2);
assert.equal(await staticPage.getByRole('img', { name: 'Sova mezi květinami' }).count(), 1);

await writeFile('test-results/report.json', JSON.stringify({ widths, externalRequests: [...external], browserErrors: errors.filter((error) => !error.includes('404')), expected404Verified: true, keyboardPointerTouchVerified: true, reducedMotionVerified: true, noJavaScriptVerified: true, accessibility: axeResults }, null, 2));
const violations = axeResults.flatMap((r) => r.violations.map((v) => `${r.path}: ${v.id} — ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`));
assert.deepEqual(violations, [], 'Accessibility violations');
assert.deepEqual(errors.filter((error) => !error.includes('404')), []);
console.log(`PASS — ${internalPaths.length} pages, 5 viewport widths, zero axe violations, keyboard/pointer/touch controls, forms, no external requests/cookies, reduced motion, animation pause and no-JavaScript rendering.`);
await browser.close();
