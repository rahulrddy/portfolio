import { expect, test } from '@playwright/test';

test('root redirects; built page, scripts, styles, fonts and anchors stay under /portfolio/', async ({ page, request }) => {
  const errors: string[] = [];
  const badRequests: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.status() >= 400) badRequests.push(response.url());
  });
  await page.goto('/');
  await expect(page).toHaveURL(/\/portfolio\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Rahul Origanti');
  await page.evaluate(() => document.fonts.ready);
  const assets = await page.evaluate(() => performance.getEntriesByType('resource').map(entry => entry.name));
  expect(assets.some(url => url.endsWith('.woff2'))).toBeTruthy();
  expect(assets.every(url => new URL(url).pathname.startsWith('/portfolio/'))).toBeTruthy();
  expect(errors).toEqual([]);
  expect(badRequests).toEqual([]);
  const bad = await request.get('/portfolio/missing-asset.woff2');
  expect(bad.status()).toBe(404);
  await page.getByRole('link', { name: 'Explore selected work' }).click();
  await expect(page).toHaveURL(/#projects$/);
});

test('architecture drilldown, accessible case study details, filters, theme persistence and contact', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./');
  const layer = page.getByRole('button', { name: /Service architecture/ });
  await layer.click();
  await expect(layer).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('Explicit contracts and reliable services', { exact: false })).toBeVisible();

  const detail = page.locator('#case-quality');
  await detail.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(detail).toHaveAttribute('open', '');
  await expect(detail.getByText(/Frontend unit-test coverage increased from 23% to 99%/)).toBeVisible();
  await detail.locator('summary').click();
  await expect(detail).not.toHaveAttribute('open', '');

  await page.getByRole('button', { name: 'Frontend & UI craft' }).click();
  await expect(page.locator('.skill-panel:visible')).toHaveCount(1);
  await expect(page.getByText('Type-safe interfaces', { exact: false })).toBeVisible();
  await page.getByRole('button', { name: 'All skills' }).click();
  await expect(page.locator('.skill-panel:visible')).toHaveCount(3);

  const html = page.locator('html');
  const current = await html.getAttribute('data-theme');
  const target = current === 'dark' ? 'light' : 'dark';
  await page.getByRole('button', { name: `Switch to ${target} theme` }).click();
  await expect(html).toHaveAttribute('data-theme', target);
  await expect(page.locator('.theme-toggle svg:visible')).toHaveCount(1);
  await page.reload();
  await expect(html).toHaveAttribute('data-theme', target);
  await page.getByRole('button', { name: 'Copy email' }).click();
  await expect(page.getByRole('status')).toHaveText('Email address copied.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('Rahul.origanti@gmail.com');
  await expect(page.getByRole('link', { name: 'Send an email' })).toHaveAttribute('href', 'mailto:Rahul.origanti@gmail.com');
  await expect(page.getByRole('navigation', { name: 'Social links' }).getByRole('link', { name: /^LinkedIn/ })).toHaveAttribute('href', /linkedin\.com\/in\/rahuloriganti/);
  await expect(page.getByRole('link', { name: /^GitHub/ })).toHaveAttribute('href', 'https://github.com/rahulrddy');
});

for (const width of [320, 390, 768, 1440, 1920]) {
  test(`responsive ${width}px, dark and light, reduced motion`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
    await page.goto('./');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
    await expect(page.getByRole('link', { name: 'Explore selected work' })).toBeVisible();
    await page.getByRole('button', { name: 'Switch to light theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
    await page.getByRole('link', { name: 'Contact', exact: true }).click();
    await expect(page.getByRole('heading', { name: /Let’s make something work/ })).toBeInViewport();
  });
}

test('prerendered public content and native case details are readable before JavaScript runs', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1200, height: 900 } });
  try {
    const page = await context.newPage();
    const port = Number(process.env['PORTFOLIO_PREVIEW_PORT'] || 4178);
    await page.goto(`http://127.0.0.1:${port}/portfolio/`);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Rahul Origanti');
    await expect(page.getByText('Senior Software Engineer', { exact: false }).first()).toBeVisible();
    await page.locator('#case-quality summary').click();
    await expect(page.locator('#case-quality')).toHaveAttribute('open', '');
    await expect(page.getByText(/Frontend unit-test coverage increased from 23% to 99%/)).toBeVisible();
  } finally {
    await context.close();
  }
});
