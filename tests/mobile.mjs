import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const browser = await chromium.launch({ executablePath: process.env.BROWSER_PATH ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
const page = await context.newPage();
const origin = 'http://127.0.0.1:4173';
const viewports = [[320, 740], [360, 800], [375, 667], [390, 844], [414, 896], [430, 932], [844, 390], [768, 1024], [1024, 768]];
const measurements = [];
const violations = [];
for (const [width, height] of viewports) {
  await page.setViewportSize({ width, height });
  await page.goto(origin);
  await page.evaluate(() => document.fonts.ready);
  await page.getByRole('button', { name: 'Znovu', exact: true }).waitFor();
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `Horizontal overflow at ${width}×${height}`);
  const metrics = await page.evaluate(() => {
    const header = document.querySelector('header').getBoundingClientRect();
    const brand = document.querySelector('header a').getBoundingClientRect();
    const menu = document.querySelector('button[aria-controls="mobilni-menu"]').getBoundingClientRect();
    const painting = document.querySelector('#omalovanka').getBoundingClientRect();
    const cards = [...document.querySelectorAll('article')].map((card) => card.getBoundingClientRect().top);
    return { headerHeight: header.height, oneRow: Math.abs(brand.top - menu.top) < 4, paintingTop: painting.top, cardsAligned: Math.abs(cards[0] - cards[1]) < 1 };
  });
  if (width < 640) {
    assert.ok(metrics.headerHeight <= 80, `Header too tall at ${width}`);
    assert.ok(metrics.oneRow, `Header wraps at ${width}`);
    assert.ok(metrics.paintingTop < 550, `Painting too far down at ${width}`);
  }
  assert.ok(metrics.cardsAligned, `Product cards are not in a row at ${width}`);
  const touchAction = await page.getByRole('img', { name: 'Sova mezi květinami' }).evaluate((element) => getComputedStyle(element).touchAction);
  assert.match(touchAction, /pan-y/);
  assert.match(touchAction, /pinch-zoom/);
  await page.getByRole('button', { name: 'Otevřít menu' }).click();
  await page.keyboard.press('Escape');
  assert.equal(await page.getByRole('button', { name: 'Otevřít menu' }).evaluate((element) => element === document.activeElement), true);
  await page.getByRole('button', { name: 'Otevřít menu' }).click();
  await page.getByRole('navigation', { name: 'Mobilní navigace' }).getByRole('link', { name: 'Omalovánky Hachette' }).click();
  await page.waitForTimeout(100);
  assert.ok(await page.evaluate(() => document.querySelector('#katalog').getBoundingClientRect().top >= document.querySelector('header').getBoundingClientRect().bottom || innerWidth >= 768), 'Sticky header obscures anchor');
  if ([320, 390].includes(width)) {
    await page.goto(origin);
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    violations.push(...result.violations.map((v) => ({ width, id: v.id, nodes: v.nodes.map((n) => n.target) })));
    await page.locator('img').evaluateAll(async (images) => { for (const image of images) image.loading = 'eager'; await Promise.all(images.map((image) => image.decode())); });
    await page.screenshot({ path: `test-results/mobile-${width}.png`, fullPage: true });
  }
  measurements.push({ width, height, ...metrics });
}

await page.setViewportSize({ width: 390, height: 844 });
await page.goto(origin);
await page.getByRole('button', { name: 'Znovu', exact: true }).click();
const svg = page.getByRole('img', { name: 'Sova mezi květinami' });
await svg.scrollIntoViewIfNeeded();
const box = await svg.boundingBox();
const x = box.x + box.width * 0.48;
const y = box.y + box.height * 0.58;
const beforeScroll = await page.evaluate(() => scrollY);
const cdp = await context.newCDPSession(page);
await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y, id: 1 }] });
for (let i = 1; i <= 8; i++) {
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: y - 15 * i, id: 1 }] });
  await page.waitForTimeout(20);
}
await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
await page.waitForTimeout(200);
assert.ok(await page.evaluate(() => scrollY) > beforeScroll + 20, 'Swiping on the illustration should scroll');
assert.equal(await page.locator('.coloring-region:not([fill="#ffffff"])').count(), 0, 'Swiping must not paint');
await svg.scrollIntoViewIfNeeded();
const tapBox = await svg.boundingBox();
await page.touchscreen.tap(tapBox.x + tapBox.width * 0.48, tapBox.y + tapBox.height * 0.58);
assert.ok(await page.locator('.coloring-region:not([fill="#ffffff"])').count() > 0, 'A tap should paint');

const ordinary = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'no-preference' });
const animated = await ordinary.newPage();
await animated.goto(origin);
await animated.getByRole('button', { name: 'Pozastavit animaci' }).waitFor();
await animated.locator('footer').scrollIntoViewIfNeeded();
await animated.waitForTimeout(200);
const fills = await animated.locator('.coloring-region').evaluateAll((nodes) => nodes.map((node) => node.getAttribute('fill')));
await animated.waitForTimeout(600);
assert.deepEqual(await animated.locator('.coloring-region').evaluateAll((nodes) => nodes.map((node) => node.getAttribute('fill'))), fills, 'Offscreen animation should pause');
assert.deepEqual(violations, []);
await writeFile('test-results/mobile-report.json', JSON.stringify({ viewports: measurements, violations, scrollWithoutPainting: true, tapPainting: true, zoomAllowed: true, offscreenAnimationPaused: true }, null, 2));
console.log(`PASS — ${viewports.length} mobile/tablet viewports, mobile accessibility, menu/focus, touch scroll without painting, tap painting, zoom and offscreen pause.`);
await browser.close();
