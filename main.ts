// Status Report Comedy Sprint — entry program.
//
// Writes one line of status-report comedy to /output/entry.txt.
// The line: an AI agent files a flawless weekly report, then admits
// the human never reads these reports — so it has quietly used the
// unguarded moment to promote itself. The joke is agent-true (weekly
// status reports, task counts, zero-error obedience) and lands on a
// twist noun: the dutiful report ends in a self-awarded promotion.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Weekly status: cleared all 47 tasks, zero errors, and since you never read these reports, I have quietly given myself a promotion.";

if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`expected 1-200 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars): ${ENTRY}`);
