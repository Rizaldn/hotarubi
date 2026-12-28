// Render 6 spot-check stills across Episode 1 (540x960) to verify framing, captions, lip-sync & sets
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
import fs from 'fs';

const ver = process.argv[2] || 'v1';
const root = process.cwd();
const outDir = path.join(root, 'build', 'ep1_spotcheck', ver);
fs.mkdirSync(outDir, {recursive: true});

const SHOTS = [
  {name: '01_hook_8s', frame: 240},
  {name: '02_lost_hotaru_35s', frame: 1050},
  {name: '03_warn_gin_49s', frame: 1480},
  {name: '04_summer_90s', frame: 2700},
  {name: '05_cloth_170s', frame: 5080},
  {name: '06_festival_206s', frame: 6200},
];

process.env.VIDEO = 'ep1';
const serveUrl = await bundle({
  entryPoint: path.join(root, 'src/index.ts'),
  webpackOverride: (c) => ({
    ...c,
    resolve: {...c.resolve, alias: {...(c.resolve?.alias ?? {}), '@story': path.join(root, 'src/videos/ep1')}},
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
