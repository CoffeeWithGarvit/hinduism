import W from '../data/words.json';
import S from '../data/sentences.json';
export const FPS = 30;
export const words: {w: string; s: number; e: number}[] = W as any;
export const sentences: {a: number; b: number; s: number; e: number}[] = S as any;
export const fr = (sec: number) => Math.round(sec * FPS);
const norm = (x: string) => x.toLowerCase().replace(/[^a-z0-9']/g, '').replace(/'s$/, '');
/** start frame of sentence n (1-based) */
export const sS = (n: number) => fr(sentences[n - 1].s);
export const sE = (n: number) => fr(sentences[n - 1].e);
/** start frame of a word in sentence n. token matches the start of the normalised word. */
export const cue = (n: number, token: string, nth = 0, which: 's' | 'e' = 's'): number => {
  const sen = sentences[n - 1];
  const t = norm(token);
  let k = 0;
  for (let i = sen.a; i <= sen.b; i++) {
    if (norm(words[i].w).startsWith(t)) {
      if (k === nth) return fr(words[i][which]);
      k++;
    }
  }
  console.warn('cue not found', n, token);
  return sS(n);
};
/** full video: last word + 2.5 s */
export const TOTAL_FRAMES = fr(sentences[sentences.length - 1].e) + 75;
