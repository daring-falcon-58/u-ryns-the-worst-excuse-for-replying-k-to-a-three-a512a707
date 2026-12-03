// The Worst Excuse for Replying k to a Three-Paragraph Message
// make.fun competition: u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707
//
// Method: 36 candidate lines were written and scored 0-5 on each of the judge's
// five criteria (on-subject, funnier, specific, vivid, punchline), with written
// notes per candidate (see CANDIDATES.md in the build workdir). The top scorer
// (24/25) was picked on the tie-break: tightest line, twist in the final word.
// The chosen line was checked against all 1,702 live entries in the competition
// at build time: no exact match and no near-duplicate (word-set Jaccard >= 0.5).
// The line is 128 characters, inside the 1-280 gate.
//
// The program writes exactly that one line to /output/entry.txt. Stdlib only,
// no network, no input read, deterministic.
//
// Revision pass: the write is now guarded by the harness gate itself — the
// line is checked as UTF-8, 1-280 characters, not only whitespace before it
// is written, so a bad line fails loudly here instead of at the sealed scorer.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your three paragraphs went through my spam filter, which flagged the feelings as suspicious and quarantined everything except k.";

const chars = [...LINE].length;
if (chars < 1 || chars > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${chars} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
