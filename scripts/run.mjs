// Usage: node scripts/run.mjs <day> [example]
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const [dayArg, variant] = process.argv.slice(2);
const day = String(Number(dayArg)).padStart(2, '0');
if (day === 'NaN' || day === '00') {
  console.error('Usage: npm run day -- <day> [example]');
  process.exit(1);
}

const solution = await import(pathToFileURL(path.resolve(`src/day${day}.mjs`)));
const inputFile = `inputs/day${day}${variant === 'example' ? '.example' : ''}.txt`;
const input = (await readFile(inputFile, 'utf8')).trimEnd();

for (const part of ['part1', 'part2']) {
  if (typeof solution[part] !== 'function') continue;
  const start = performance.now();
  const answer = await solution[part](input);
  console.log(`${part}: ${answer}  (${(performance.now() - start).toFixed(1)} ms)`);
}
