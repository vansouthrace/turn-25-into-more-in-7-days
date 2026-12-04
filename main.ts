import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Spend $10 on soap, sponges and a bucket and $15 on 100 flyers offering $10 driveway car washes; knock on doors today, wash two cars a day for $140 by day 7, and if nobody books, drop to $5 and offer the first wash free.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
