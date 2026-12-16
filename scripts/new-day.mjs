// Usage: node scripts/new-day.mjs <day>  ->  creates src/dayNN.mjs and empty input files
import { writeFile, mkdir, access } from 'node:fs/promises';

const day = String(Number(process.argv[2])).padStart(2, '0');
if (day === 'NaN' || day === '00') {
  console.error('Usage: npm run new -- <day>');
  process.exit(1);
}

const file = `src/day${day}.mjs`;
try {
  await access(file);
  console.error(`${file} already exists`);
  process.exit(1);
} catch {}

await writeFile(file, `// Day ${Number(day)}: https://adventofcode.com/2026/day/${Number(day)}

const parse = (input) => input.split('\\n');

export function part1(input) {
  const lines = parse(input);
  return lines.length;
}

export function part2(input) {
  const lines = parse(input);
  return lines.length;
}
`);
await mkdir('inputs', { recursive: true });
for (const f of [`inputs/day${day}.txt`, `inputs/day${day}.example.txt`]) {
  try { await access(f); } catch { await writeFile(f, ''); }
}
console.log(`Created ${file}. Paste your input into inputs/day${day}.txt`);
