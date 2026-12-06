// Best One Line of Python — entry program.
//
// Writes the Python one-liner (a twin-prime sieve: every pair of primes
// two apart below 200, found in a single comprehension) to entry.txt.
//
// The grader runs this on Node 22.18+ with MAKEFUN_OUTPUT_DIR set to the
// mounted /output directory. When that variable is set we write there and
// nowhere else; otherwise we fall back to a repo-local output/ directory.
// We never delete or chmod the output directory itself: on the grader
// /output is a root-owned mount point, so only its entries may be cleared,
// never the dir — chmod on it would fail with EPERM and exit 1.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "print([(p,p+2)for p in range(3,200,2)if all(p%d and(p+2)%d for d in range(3,int((p+2)**.5)+1,2))])";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  join(dirname(fileURLToPath(import.meta.url)), "output");

mkdirSync(outDir, { recursive: true, mode: 0o755 });

const target = join(outDir, "entry.txt");
writeFileSync(target, LINE + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(target, 0o644);

console.log(`wrote ${target} (${LINE.length} chars, 1 line)`);
