import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path';
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts'), onProgress: () => {}});
const comp = await selectComposition({serveUrl, id: 'Dadhichi', inputProps: {perf: process.env.PERF || ''}});
const puppeteerInstance = await openBrowser('chrome', {});
for (const t of process.argv.slice(2)) {
  const frame = Math.round(parseFloat(t) * 30);
  for (let k = 0; k < 2; k++) {
    const s = Date.now();
    await renderStill({composition: comp, serveUrl, output: path.resolve('out/b.png'), frame: frame + k, scale: 0.6666666666666666, puppeteerInstance, inputProps: {perf: process.env.PERF || ''}});
    if (k) console.log(t, Date.now() - s, 'ms');
  }
}
await puppeteerInstance.close();
