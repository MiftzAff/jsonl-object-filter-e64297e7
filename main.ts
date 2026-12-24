import { readFileSync } from "node:fs";
const b = readFileSync(process.argv[2]);
const dec = new TextDecoder("utf-8", { fatal: true });
const out: Buffer[] = [];
let start = 0;
for (let i = 0; i <= b.length; i++) {
  if (i !== b.length && b[i] !== 10) continue;
  if (i === b.length && start === b.length) break;
  const line = b.subarray(start, i); start = i + 1;
  let a = 0, z = line.length - 1;
  while (a <= z && (line[a] === 32 || line[a] === 9 || line[a] === 13)) a++;
  while (z >= a && (line[z] === 32 || line[z] === 9 || line[z] === 13)) z--;
  if (a > z || line[a] !== 123 || line[z] !== 125) continue;
  try {
    const v = JSON.parse(dec.decode(line));
    if (v !== null && typeof v === "object" && !Array.isArray(v)) out.push(Buffer.from(line), Buffer.from("\n"));
  } catch {}
}
process.stdout.write(Buffer.concat(out));
