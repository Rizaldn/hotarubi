// Stitch already-rendered build/castsheet/raw/f0000..f0047.png into 6x2 model sheets + ALL.png
import fs from 'fs';
import path from 'path';
import {execFileSync} from 'child_process';

const root = process.cwd();
const outDir = path.join(root, 'build', 'castsheet');
const rawDir = path.join(outDir, 'raw');
const chrome = path.join(root, 'node_modules', '.remotion', 'chrome-headless-shell', 'win64', 'chrome-headless-shell-win64', 'chrome-headless-shell.exe');

const CAST = [
  {id: 'gin', name: 'Gin', role: 'Pemuda bertopeng rubah putih (skala 1.0)', propLabel: 'prop: kain', never: ['angry']},
  {id: 'hotaru', name: 'Hotaru (Kecil)', role: 'Gadis kecil ceria (skala 0.68)', propLabel: 'lipat tangan', never: ['smug']},
  {id: 'hotaru_remaja', name: 'Hotaru (Remaja)', role: 'Remaja ber-yukata sakura (skala 0.90)', propLabel: 'prop: kipas', never: ['angry', 'smug']},
  {id: 'anak_kecil', name: 'Anak Kecil', role: 'Anak manusia di festival (skala 0.64)', propLabel: 'lipat tangan', never: ['angry', 'smug']},
];

const LABELS = ['depan', '3/4', 'samping', 'belakang', 'senang', 'tertawa', 'marah', 'sedih', 'kaget', 'cemas', 'menunjuk', 'prop'];
const EX_IDX = {4: 'happy', 5: 'laugh', 6: 'angry', 7: 'sad', 8: 'surprised', 9: 'worried', 10: 'smug'};

const cellW = 270;
const cellH = 410;
const pad = 4;
const headH = 66;
const cols = 6;
const rows = 2;
const sheetW = cols * cellW + (cols + 1) * pad;
const sheetH = headH + rows * cellH + (rows + 1) * pad;

function shotHtml(htmlPath, outPng, w, h) {
  const url = 'file:///' + htmlPath.replace(/\\/g, '/');
  execFileSync(chrome, [
    '--headless',
    '--disable-gpu',
    '--hide-scrollbars',
    `--window-size=${w},${h}`,
    `--screenshot=${outPng}`,
    url,
  ], {stdio: 'pipe'});
}

const sheetFiles = [];
for (let ci = 0; ci < CAST.length; ci++) {
  const ch = CAST[ci];
  const cells = [];
  for (let p = 0; p < 12; p++) {
    const fp = path.join(rawDir, `f${String(ci * 12 + p).padStart(4, '0')}.png`);
    const fileUrl = 'file:///' + fp.replace(/\\/g, '/');
    const ex = EX_IDX[p];
    const bad = ex && ch.never.includes(ex);
    const baseLabel = p === 11 ? ch.propLabel : LABELS[p];
    const label = bad ? `${baseLabel} (dilarang)` : baseLabel;
    cells.push({src: fileUrl, label, bad});
  }

  const html = `<!doctype html><html><body style="margin:0;background:#c8c0b0;font-family:Segoe UI,Arial,sans-serif;overflow:hidden;">
    <div style="height:${headH}px;background:#2a2026;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 20px;box-sizing:border-box;">
      <div style="font-size:26px;font-weight:700;">${ch.name} <span style="font-weight:400;font-size:18px;color:#d6ccd2;margin-left:10px;">· ${ch.role}</span></div>
      <div style="font-size:22px;font-weight:700;color:#e8c060;">${ch.id}</div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(${cols},${cellW}px);gap:${pad}px;padding:${pad}px;">
      ${cells.map((c) => `
        <div style="position:relative;width:${cellW}px;height:${cellH}px;overflow:hidden;background:#e8e2d8;">
          <img src="${c.src}" style="width:270px;height:480px;object-fit:cover;object-position:center -30px;display:block;" />
          <div style="position:absolute;bottom:8px;left:50%;transform:translateX(-50%);background:rgba(255,255,255,0.88);color:${c.bad ? '#c02828' : '#2a2026'};font-size:16px;font-weight:700;padding:2px 8px;border-radius:4px;white-space:nowrap;">${c.label}</div>
        </div>
      `).join('')}
    </div>
  </body></html>`;

  const htmlPath = path.join(rawDir, `${ch.id}.html`);
  const outPng = path.join(outDir, `${ch.id}.png`);
  fs.writeFileSync(htmlPath, html);
  shotHtml(htmlPath, outPng, sheetW, sheetH);
  console.log('wrote', outPng);
  sheetFiles.push('file:///' + outPng.replace(/\\/g, '/'));
}

const allHtml = `<!doctype html><html><body style="margin:0;background:#2a2026;overflow:hidden;">
  ${sheetFiles.map((u) => `<img src="${u}" style="display:block;width:${sheetW}px;height:${sheetH}px;" />`).join('')}
</body></html>`;
const allHtmlPath = path.join(rawDir, 'ALL.html');
const allPng = path.join(outDir, 'ALL.png');
fs.writeFileSync(allHtmlPath, allHtml);
shotHtml(allHtmlPath, allPng, sheetW, sheetH * CAST.length);
console.log('wrote', allPng);
