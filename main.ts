import fs from "node:fs";
import path from "node:path";

process.umask(0o022);

const line = "By June 2027 bread is up 40%, the ATM queue wraps the block by dawn, and landlords quote rent in dollars, payable in chickens.";

const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = path.join(outDir, "entry.txt");
fs.writeFileSync(outFile, line + "\n", "utf8");
fs.chmodSync(outFile, 0o644);
