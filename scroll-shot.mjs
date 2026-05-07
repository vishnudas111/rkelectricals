import puppeteer from 'puppeteer';

const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1200, deviceScaleFactor: 1.5 });
await page.goto('http://localhost:3000/about.html', { waitUntil: 'networkidle2', timeout: 20000 });
await page.evaluate(() => {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
});
await new Promise(r => setTimeout(r, 1500));
await page.evaluate(() => window.scrollTo(0, 2500));
await new Promise(r => setTimeout(r, 500));
await page.screenshot({ path: 'temporary screenshots/awards-close.png' });
await browser.close();
console.log('done');
