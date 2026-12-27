// Render specified cast frames (default 0..35 for gin, hotaru, hotaru_remaja)
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
import fs from 'fs';

const root = process.cwd();
const rawDir = path.join(root, 'build', 'castsheet', 'raw');
fs.mkdirSync(rawDir, {recursive: true});

const fromF = Number(process.argv[2] ?? 0);
const toF = Number(process.argv[3] ?? 35);

process.env.VIDEO = 'castsheet';
const serveUrl = await bundle({
  entryPoint: path.join(root, 'src/index.ts'),
  webpackOverride: (c) => ({
    ...c,
    resolve: {...c.resolve, alias: {...(c.resolve?.alias ?? {}), '@story': path.join(root, 'src/videos/castsheet')}},
  }),
});

const composition = await selectComposition({
  serveUrl,
  id: 'Preview',
  chromiumOptions: {gl: 'angle'},
  timeoutInMilliseconds: 120000,
});

for (let f = fromF; f <= toF; f++) {
  const o = path.join(rawDir, `f${String(f).padStart(4, '0')}.png`);
  await renderStill({
    serveUrl,
    composition,
    frame: f,
    output: o,
    chromiumOptions: {gl: 'angle'},
    timeoutInMilliseconds: 120000,
    overwrite: true,
  });
  if ((f - fromF + 1) % 12 === 0) console.log(`Rendered ${f - fromF + 1}/${toF - fromF + 1} frames`);
}
