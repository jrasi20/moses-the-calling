import pw from '/opt/node22/lib/node_modules/playwright/index.js';
const { chromium } = pw;
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const HTML = pathToFileURL(path.resolve('sower-craft-pack.html')).href;
const EXE = '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const jobs = [
  { ed:'color', sz:'letter', fmt:'Letter', out:'Sower_CraftPack_COLOR_LETTER.pdf' },
  { ed:'color', sz:'a4',     fmt:'A4',     out:'Sower_CraftPack_COLOR_A4.pdf' },
  { ed:'bw',    sz:'letter', fmt:'Letter', out:'Sower_CraftPack_BW_LETTER.pdf' },
  { ed:'bw',    sz:'a4',     fmt:'A4',     out:'Sower_CraftPack_BW_A4.pdf' },
];

const browser = await chromium.launch({ executablePath: EXE });
for (const j of jobs) {
  const page = await browser.newPage();
  await page.goto(`${HTML}?ed=${j.ed}&sz=${j.sz}`, { waitUntil: 'networkidle' });
  await page.pdf({ path: j.out, format: j.fmt, printBackground: true, preferCSSPageSize: true });
  await page.close();
  console.log('wrote', j.out);
}
await browser.close();
