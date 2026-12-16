// node stills.mjs out/name.jpg t1 t2 ...  (seconds) -> contact sheet via python
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
import fs from 'fs';
import {execFileSync} from 'child_process';
const [,, outName, ...ts] = process.argv;
const cacheFile = '.bundle-path';
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts'), onProgress: () => {}});
const comp = await selectComposition({serveUrl, id: 'Yayati'});
fs.mkdirSync('out/stills', {recursive: true});
const files = [];
for (const t of ts) {
  const frame = Math.min(comp.durationInFrames - 1, Math.round(parseFloat(t) * 30));
  const file = path.resolve(`out/stills/f${frame}.jpg`);
  await renderStill({composition: comp, serveUrl, output: file, frame, imageFormat: 'jpeg', jpegQuality: 80, scale: 0.5});
  files.push(file + '|' + t);
}
execFileSync('python', ['grid.py', outName, ...files], {stdio: 'inherit'});
