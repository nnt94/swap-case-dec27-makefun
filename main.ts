import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const dir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const file = readdirSync(dir)[0];
const text = readFileSync(dir + '/' + file);
for (const i in text) {
  if ((text[i] | 32) - 97 >>> 0 < 26) text[i] ^= 32;
}
writeFileSync(out + '/' + file.slice(0, -2) + 'out', text);
