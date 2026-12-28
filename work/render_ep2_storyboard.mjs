// Render 15 storyboard stills (540x960) directly from src/videos/ep2/ via Remotion bundle + renderStill
import path from 'path';
import fs from 'fs';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';

process.env.VIDEO = 'ep2';
const ver = process.argv[2] || 'ep2_v1';
const outDir = path.join(process.cwd(), 'build', 'storyboard', `${ver}_raw`);
fs.mkdirSync(outDir, {recursive: true});

const frames = [240, 540, 840, 1500, 1728, 1995, 2430, 3120, 3336, 3555, 3939, 3975, 4086, 4380, 4926];

console.log('Bundling ep2...');
const serveUrl = await bundle({
  entryPoint: path.join(process.cwd(), 'src/index.ts'),
  webpackOverride: (c) => ({
    ...c,
    resolve: {...c.resolve, alias: {...(c.resolve?.alias ?? {}), '@story': path.resolve(process.cwd(), 'src/videos/ep2')}},
  }),
});

const comp = await selectComposition({serveUrl, id: 'Preview', chromiumOptions: {gl: 'angle'}});
console.log(`Rendering ${frames.length} stills (${comp.width}x${comp.height}) to ${outDir}...`);

for (let i = 0; i < frames.length; i++) {
  const f = frames[i];
  const out = path.join(outDir, `f${String(i + 1).padStart(2, '0')}.png`);
  await renderStill({
    composition: comp,
    serveUrl,
    output: out,
    frame: f,
    chromiumOptions: {gl: 'angle'},
    timeoutInMilliseconds: 120000,
  });
  console.log(`  [${i + 1}/${frames.length}] frame ${f} -> ${path.basename(out)}`);
}
console.log('DONE');
