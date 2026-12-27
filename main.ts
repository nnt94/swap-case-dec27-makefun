import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const inputDirectory = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const fileName = readdirSync(inputDirectory)[0];
const data = readFileSync(join(inputDirectory, fileName));

for (let index = 0; index < data.length; index++) {
  const byte = data[index];
  if ((byte >= 65 && byte <= 90) || (byte >= 97 && byte <= 122)) {
    data[index] = byte ^ 32;
  }
}

writeFileSync(join(outputDirectory, fileName.replace(/in$/, 'out')), data);
