// Render the camera variation demo: node work/render_cam_demo.mjs [out.mp4]  (or: node work/render_cam_demo.mjs stills dir 0,100,...)
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const root = process.cwd();
process.env.VIDEO = 'cam_demo';
const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts'), webpackOverride: (c) => ({...c, resolve: {...c.resolve, alias: {...(c.resolve?.alias ?? {}), '@story': path.join(root, 'src/videos/cam_demo')}}})});
const o = {serveUrl, browserExecutable: process.env.CHROME || undefined, chromiumOptions: {gl: process.env.GL || 'angle'}, timeoutInMilliseconds: 240000};
const composition = await selectComposition({...o, id: 'Preview'});
if (process.argv[2] === 'stills') {
  for (const f of process.argv[4].split(',')) await renderStill({...o, composition, frame: +f, output: `${process.argv[3]}/f${f}.png`, overwrite: true});
} else await renderMedia({...o, composition, codec: 'h264', outputLocation: process.argv[2] || 'out/cam_demo.mp4'});
