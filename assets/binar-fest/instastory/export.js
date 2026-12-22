// Ekspor frame Instastory Binar Fest.
// Pakai:  node export.js                → frame-binar-fest.png (transparan) + preview.png
//         node export.js foto.jpg       → story-binar-fest.png (foto + frame, siap unggah)
// Butuh Playwright (npm i -D playwright && npx playwright install chromium).
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const foto = process.argv[2];
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 2300, height: 2000 } });
  const url = 'file://' + path.join(__dirname, 'Frame Instastory Binar Fest.html') + (foto ? '?foto=' + encodeURIComponent(foto) : '');
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(600);
  if (foto) {
    await (await page.$('#preview')).screenshot({ path: 'story-binar-fest.png' });
    console.log('Tersimpan: story-binar-fest.png');
  } else {
    await page.addStyleTag({ content: 'body{background:transparent!important}' });
    await (await page.$('#frame')).screenshot({ path: 'frame-binar-fest.png', omitBackground: true });
    await (await page.$('#preview')).screenshot({ path: 'preview.png' });
    console.log('Tersimpan: frame-binar-fest.png, preview.png');
  }
  await browser.close();
})();
