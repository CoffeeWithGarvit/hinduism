// usage: node tools/stills.mjs outdir step scale [from] [to]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const [out, step='30', scale='0.25', from='0', to] = process.argv.slice(2);
fs.mkdirSync(out, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const browser = await openBrowser('chrome', {browserExecutable: '/usr/bin/google-chrome'});
const comp = await selectComposition({serveUrl, id: 'Raktabija', puppeteerInstance: browser});
const end = to ? +to : comp.durationInFrames;
for (let f = +from; f < end; f += +step) {
  await renderStill({composition: comp, serveUrl, frame: f, output: `${out}/f${String(f).padStart(5,'0')}.jpg`, imageFormat: 'jpeg', scale: +scale, puppeteerInstance: browser});
}
await browser.close({silent: true});
console.log('done');
