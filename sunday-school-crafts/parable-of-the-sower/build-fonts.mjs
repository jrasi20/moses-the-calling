// Parse Google CSS, keep only the LATIN woff2 per family+weight, embed as base64 @font-face.
import fs from 'node:fs';
const css = fs.readFileSync('fonts/google.css','utf8');
const blocks = css.split('@font-face').slice(1);
const want = [];
for (const b of blocks){
  const fam = (b.match(/font-family:\s*'([^']+)'/)||[])[1];
  const wgt = (b.match(/font-weight:\s*(\d+)/)||[])[1];
  const ur  = (b.match(/unicode-range:\s*([^;]+);/)||[])[1]||'';
  const url = (b.match(/src:\s*url\(([^)]+)\)/)||[])[1];
  if (fam && url && ur.trim().startsWith('U+0000-00FF')) want.push({fam,wgt,url});
}
let out = '';
for (const w of want){
  const buf = Buffer.from(await (await fetch(w.url)).arrayBuffer());
  const b64 = buf.toString('base64');
  out += `@font-face{font-family:'${w.fam}';font-style:normal;font-weight:${w.wgt};`
       + `src:url(data:font/woff2;base64,${b64}) format('woff2');}\n`;
  console.log('embedded', w.fam, w.wgt, (buf.length/1024|0)+'KB');
}
fs.writeFileSync('fonts.css', out);
console.log('wrote fonts.css', (out.length/1024|0)+'KB');
