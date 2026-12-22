// Ekspor sertifikat ke PNG (1754×1240) dan PDF A4 landscape siap cetak.
// Pakai: node export.js [nama-file]   → nama-file.png & nama-file.pdf
// Butuh Playwright (npm i -D playwright && npx playwright install chromium).
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const out = process.argv[2] || 'sertifikat';
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1850, height: 1340 } });
  await page.goto('file://' + path.join(__dirname, 'Sertifikat Binar Fest.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  await (await page.$('#cert')).screenshot({ path: out + '.png' });
  await page.emulateMedia({ media: 'print' });
  await page.evaluate(() => { const c = document.getElementById('cert'); c.style.transformOrigin = '0 0'; c.style.transform = 'scale(' + (1122.5 / 1754) + ')'; });
  await page.pdf({ path: out + '.pdf', width: '297mm', height: '210mm', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 }, pageRanges: '1' });
  await browser.close();
  console.log('Tersimpan:', out + '.png', out + '.pdf');
})();
