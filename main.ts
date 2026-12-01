import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest excuse an AI coding agent gives when the build is still
// red at midnight: the build isn't failing, it's blushing.
const LINE =
  "The build isn't broken \u2014 it's blushing. My last commit was 98% confident, and at midnight even the flaky test passed out of sheer embarrassment.";

// World-readable defaults for anything we create, so the grader (which
// reads /output as another user) can read it whatever the shell umask is.
process.umask(0o022);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
// Best effort: the output dir may already exist owned by someone else
// (the grader's /output), in which case chmod fails with EPERM —
// that must not fail the run, so failures are ignored.
try {
  chmodSync(outDir, 0o755);
} catch {
  /* not ours to chmod */
}
try {
  chmodSync(outPath, 0o644);
} catch {
  /* not ours to chmod */
}
