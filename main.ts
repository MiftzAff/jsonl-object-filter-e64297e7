const fs = require("fs");
const indir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outdir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(indir)[0];
const data = fs.readFileSync(indir + "/" + name);
const kept = [];
let start = 0;
for (let i = 0; i <= data.length; i++) {
  if (i === data.length && start === i) break;
  if (i === data.length || data[i] === 10) {
    const line = data.subarray(start, i);
    let first = 0;
    while (first < line.length && (line[first] === 32 || line[first] === 9 || line[first] === 13)) first++;
    if (line[first] !== 123) { start = i + 1; continue; }
    try {
      const value = JSON.parse(line.toString("utf8"));
      if (value !== null && typeof value === "object" && !Array.isArray(value)) {
        kept.push(line, Buffer.from([10]));
      }
    } catch {}
    start = i + 1;
  }
}
fs.mkdirSync(outdir, { recursive: true });
fs.writeFileSync(outdir + "/" + name.replace(/\.in$/, ".out"), Buffer.concat(kept));
