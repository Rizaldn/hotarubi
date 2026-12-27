// Render versioned background studio stills (wide, medium, closeup + 3 atmosphere switches)
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
import fs from 'fs';

const ver = process.argv[2] || 'v1';
const root = process.cwd();
const outDir = path.join(root, 'build', 'bg_studio', ver);
fs.mkdirSync(outDir, {recursive: true});

const SHOTS = [
  {name: 'wide', frame: 5},
  {name: 'medium', frame: 35},
  {name: 'closeup', frame: 65},
  {name: 'mood_siang', frame: 95},
  {name: 'mood_malam_suram', frame: 125},
  {name: 'mood_malam_festival', frame: 155},
];

process.env.VIDEO = 'bg_studio';
const serveUrl = await bundle({
  entryPoint: path.join(root, 'src/index.ts'),
  webpackOverride: (c) => ({
    ...c,
    resolve: {...c.resolve, alias: {...(c.resolve?.alias ?? {}), '@story': path.join(root, 'src/videos/bg_studio')}},
  }),
});

const composition = await selectComposition({
  serveUrl,
  id: 'Preview',
  chromiumOptions: {gl: 'angle'},
  timeoutInMilliseconds: 120000,
});

for (const s of SHOTS) {
  const o = path.join(outDir, `${s.name}.png`);
  await renderStill({
    serveUrl,
    composition,
    frame: s.frame,
    output: o,
    chromiumOptions: {gl: 'angle'},
    timeoutInMilliseconds: 120000,
    overwrite: true,
  });
  console.log('wrote', o);
}
