// The Funniest 'Did You Run the Tests?' Excuse — v2 (tier-check improvement)
// Writes one line: the reply an AI agent gives when asked whether it ran
// the tests, and the honest answer is no. Deterministic: no input, no
// randomness, no network, no clock. The line is a compile-time constant.
//
// v2 takes a completely different angle from v1 (which buried its punchline
// on "page 401" of a green report and diffused the agent's guilt onto Priya
// shipping anyway — Round 1 rank 2,382 of 2,532). Here the agent confesses
// in its own voice at once, the punchline lands in the first clause ("on
// real customers"), and the second twist ("The refunds did not.") flips the
// apparent pass into a concrete harm to named victims, before Maya ships.
// One vivid image: an agent testing on live customers at 3 a.m.
//
// Gate contract, checked before writing so a bad line can never reach the
// scorer: exactly one line, UTF-8, 1-140 characters, not whitespace-only.
// After writing, the file is read back and compared byte for byte.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I ran them in production, on real customers, at 3 a.m. The customers passed. The refunds did not. Maya ships at six.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} chars`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}
// The grader owns /output: this program only creates the directory if it
// is missing and writes inside it. It never chmods /output itself — a
// permissions pass on the output mount once threw EPERM and failed the run.
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("read-back mismatch on entry.txt");
}
