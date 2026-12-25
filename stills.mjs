// node stills.mjs name t1 t2 ...  (seconds) -> out/<name>.jpg contact sheet. Bundles once, renders in 3 processes (each one page at a time).
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path';
import fs from 'fs';
import {execFileSync} from 'child_process';
const [, , name, ...ts] = process.argv;
const B = '/usr/bin/google-chrome';
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts'), onProgress: () => {}});
fs.mkdirSync('out/stills', {recursive: true});
const N = 3, files = Array(ts.length);
await Promise.all(Array.from({length: N}, async (_, k) => {
  const br = await openBrowser('chrome', {browserExecutable: B});
  const comp = await selectComposition({serveUrl, id: 'Tripura', browserExecutable: B, puppeteerInstance: br});
  for (let i = k; i < ts.length; i += N) {
    const frame = Math.min(comp.durationInFrames - 1, Math.round(parseFloat(ts[i]) * 30));
    const file = path.resolve(`out/stills/${name}_${frame}.jpg`);
    await renderStill({composition: comp, serveUrl, output: file, frame, imageFormat: 'jpeg', jpegQuality: 80, scale: 1 / 3, puppeteerInstance: br, browserExecutable: B});
    files[i] = file + '|' + ts[i];
  }
  await br.close({silent: true});
}));
execFileSync('python3', ['grid.py', `out/${name}.jpg`, ...files], {stdio: 'inherit'});
process.exit(0);
