// Render 15 storyboard stills (540x960) for Episode 1 — stills only, NO video render!
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
import fs from 'fs';

const ver = process.argv[2] || 'v1';
const root = process.cwd();
const rawDir = path.join(root, 'build', 'storyboard', `${ver}_raw`);
fs.mkdirSync(rawDir, {recursive: true});

process.env.VIDEO = 'ep1_storyboard';
const serveUrl = await bundle({
  entryPoint: path.join(root, 'src/index.ts'),
  webpackOverride: (c) => ({
    ...c,
    resolve: {...c.resolve, alias: {...(c.resolve?.alias ?? {}), '@story': path.join(root, 'src/videos/ep1_storyboard')}},
  }),
});

const composition = await selectComposition({
  serveUrl,
  id: 'Preview',
  chromiumOptions: {gl: 'angle'},
  timeoutInMilliseconds: 120000,
});

for (let i = 0; i < 15; i++) {
  const frame = i * 30 + 5;
  const out = path.join(rawDir, `f${String(i + 1).padStart(2, '0')}.png`);
  await renderStill({
    serveUrl,
    composition,
    frame,
    output: out,
    chromiumOptions: {gl: 'angle'},
    timeoutInMilliseconds: 120000,
    overwrite: true,
  });
  console.log(`Rendered storyboard still ${i + 1}/15 -> ${out}`);
}
