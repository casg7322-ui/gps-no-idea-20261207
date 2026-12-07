import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One spoken GPS line. Mechanism: the unit narrates the driver's two missed
// exits as if they were the route all along, then calmly rebrands the
// failure as "the new plan" — cheerful confidence enacted, not described.
// The punch sits on the final words so it lands on first read and improves
// when seen coming: the second missed exit loads the rebrand. Revised from
// a longer draft that said "cheerfully" outright and ended on "for us" —
// cut so the calm rebrand shows the cheer and "the new plan" is heard last.
const line =
  "Continue past the exit you wanted, then past the next one. I will call this the new plan.";

// Gate: UTF-8 text of 1-200 characters, not only whitespace.
const length = [...line].length;
if (length < 1 || length > 200 || line.trim().length === 0) {
  throw new Error(`entry.txt must be 1-200 non-whitespace characters, got ${length}`);
}

// Write only inside the output directory the harness provides; never the cwd.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
