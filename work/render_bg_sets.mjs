// Render versioned stills for Set 2 (Festival) and Set 3 (Meadow)
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
import fs from 'fs';

const ver = process.argv[2] || 'v1';
const root = process.cwd();
const outDir = path.join(root, 'build', 'bg_sets', ver);
fs.mkdirSync(outDir, {recursive: true});

const SHOTS = [
  {name: 'set2_festival_wide', frame: 5},
  {name: 'set2_festival_medium', frame: 35},
  {name: 'set2_festival_closeup', frame: 65},
  {name: 'set3_meadow_wide', frame: 95},
  {name: 'set3_meadow_medium', frame: 125},
  {name: 'set3_meadow_closeup', frame: 155},
];

process.env.VIDEO = 'bg_sets';
const serveUrl = await bundle({
  entryPoint: path.join(root, 'src/index.ts'),
  webpackOverride: (c) => ({
    ...c,
    resolve: {...c.resolve, alias: {...(c.resolve?.alias ?? {}), '@story': path.join(root, 'src/videos/bg_sets')}},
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
