import path from 'path';
import fs from 'fs';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';

process.env.VIDEO = 'ep2';
const outDir = path.join(process.cwd(), 'build', 'ep2_spotcheck', 'v2');
fs.mkdirSync(outDir, {recursive: true});

const targets = [
  ['01_stumble_1633.png', 1633],
  ['02_glow_rise_3890.png', 3890],
  ['03_glow_peak_3942.png', 3942],
  ['04_glow_fade_3990.png', 3990],
];

const serveUrl = await bundle({
  entryPoint: path.join(process.cwd(), 'src/index.ts'),
  webpackOverride: (c) => ({
    ...c,
    resolve: {...c.resolve, alias: {...(c.resolve?.alias ?? {}), '@story': path.resolve(process.cwd(), 'src/videos/ep2')}},
  }),
});

const comp = await selectComposition({serveUrl, id: 'Preview', chromiumOptions: {gl: 'angle'}});
for (const [name, f] of targets) {
  await renderStill({
    composition: comp,
    serveUrl,
    output: path.join(outDir, name),
    frame: f,
    chromiumOptions: {gl: 'angle'},
    timeoutInMilliseconds: 120000,
  });
  console.log(`rendered ${name} (frame ${f})`);
}
