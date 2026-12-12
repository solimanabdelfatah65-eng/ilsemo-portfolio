import { chromium } from 'playwright-core';

const exe = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const url = 'https://rg-lime-mu.vercel.app';
const browser = await chromium.launch({ executablePath: exe });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

const errors = [];
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForTimeout(2500);

const info = await page.evaluate(() => ({
  title: document.title,
  h1: document.querySelector('h1')?.innerText?.slice(0, 120) || null,
  navPresent: !!document.querySelector('.topbar'),
  portraitPresent: !!document.querySelector('.portrait-placeholder'),
  workspacePresent: !!document.querySelector('.workspace-art'),
  portraitImg: document.querySelector('.portrait-photo') ? { src: document.querySelector('.portrait-photo').getAttribute('src'), complete: document.querySelector('.portrait-photo').complete, naturalWidth: document.querySelector('.portrait-photo').naturalWidth } : null,
  workspaceImg: document.querySelector('.workspace-photo') ? { src: document.querySelector('.workspace-photo').getAttribute('src'), complete: document.querySelector('.workspace-photo').complete, naturalWidth: document.querySelector('.workspace-photo').naturalWidth } : null,
  projects: document.querySelectorAll('.project-card').length,
  footer: document.querySelector('.footer-bottom span')?.textContent?.trim() || null,
  dir: document.documentElement.dir,
  lang: document.documentElement.lang,
  overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
  rootChildren: document.getElementById('root')?.childElementCount ?? -1,
}));

console.log('INFO ' + JSON.stringify(info));
console.log('ERRORS ' + JSON.stringify(errors.slice(0, 10)));

await page.locator('.language-toggle').click();
await page.waitForTimeout(600);
console.log('RTL ' + JSON.stringify(await page.evaluate(() => ({ dir: document.documentElement.dir, lang: document.documentElement.lang }))));
await page.locator('.theme-toggle').click();
await page.waitForTimeout(600);
console.log('THEME ' + (await page.evaluate(() => document.documentElement.dataset.theme)));

await page.screenshot({ path: 'C:/tmp/shot-prod.png' });
await browser.close();
console.log('PROD_CHECK_DONE');
