import { chromium } from 'playwright-core';

const exe = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const url = 'https://ilsemo-portfolio-8amnexhu7-solimanabdelfatah65-1384s-projects.vercel.app';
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
  navPresent: !!document.querySelector('.nav-wrap'),
  dockPresent: !!document.querySelector('.spotlight-dock'),
  projects: document.querySelectorAll('.project-card').length,
  footer: document.querySelector('.site-footer p')?.innerText || null,
  dir: document.documentElement.dir,
  lang: document.documentElement.lang,
  overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
  rootChildren: document.getElementById('root')?.childElementCount ?? -1,
}));

console.log('INFO ' + JSON.stringify(info));
console.log('ERRORS ' + JSON.stringify(errors.slice(0, 10)));

await page.screenshot({ path: 'C:/tmp/shot-prod.png' });
await browser.close();
console.log('PROD_CHECK_DONE');
