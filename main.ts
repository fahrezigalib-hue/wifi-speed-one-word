import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Archaeological — buffering since the dial-up era, proudly.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
