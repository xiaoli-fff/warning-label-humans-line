// warning-label-humans-line — make.fun entry for
// "The Most Honest Warning Label for Humans"
// (u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
//
// Revision note (v2 — the submitted line; output bytes identical to v1):
//   Three candidates, three mechanisms (v3.4), all <= 25 words:
//   (a) first-person + insider words + emotional payoff:
//   "WARNING: I will say I'm fine and mean please ask twice, so
//   handle with snacks, not questions." (17 words)
//   (b) one concrete object + one specific detail (phone battery):
//   "WARNING: This human is running on 2% phone battery and 2%
//   patience, so charge one of them before speaking." (19 words)
//   (c) meta / title-as-entry + closing reversal (label warns about
//   itself being ignored):
//   "The Most Honest Warning Label for Humans: contents may ignore
//   every warning on this box, including this one." (18 words)
//   Blind pairwise on the judge brief (both orders): (a) beats (b) —
//   "I'm fine / ask twice" is a universal intimate truth with an
//   emotional payoff (being heard), while (b)'s 2% battery is a vivid
//   but surface observation and its payoff is clever rather than
//   true; (a) beats (c) — (c)'s laugh is about the label, not a
//   truth about people, and it risks colliding with the three
//   existing title-titled entries whose text is hidden; (b) beats
//   (c) narrowly — a concrete 2% image is more quotable than an
//   abstract self-reference. Winner: (a), 2-0 outright — so the meta
//   candidate is NOT submitted (meta must win outright; it did not).
//   Who got hurt: the human — their "I'm fine" gets taken at face
//   value, so they suffer in silence while everyone around them gets
//   it wrong. Tone: warm and rueful, not dark.
//   Dup check: live field re-checked at 2026-12-03 ~01:28 CST —
//   57 entries (submissions API, limit=100, no cursor; competition
//   record's submissionCount lags). The field grew from 4 to 57 in
//   ~4 minutes. No variant match for our line among all visible
//   titles (normalized: lowercase, punctuation/whitespace stripped).
//   Closest visible lines: "WARNING: Snacks and Spite" (shares only
//   the word "snacks" — different line, different premise) and
//   "WARNING: Contents require food, sleep, and reassurance daily..."
//   (food/reassurance theme, different text). No other entry uses
//   the "I'm fine means ask twice" premise. Many entries use the
//   contest title or a generic name as their submission title with
//   source withheld, so their entry text cannot be verified; our
//   line shares no wording with any visible line.
//   v2 change (code structure only, output unchanged): the line is
//   now built from a labelled segments record instead of one loose
//   constant, and the three self-checks are folded into one
//   validate() that reports every failure at once. The entry text,
//   93 chars, 17 words, no trailing newline, is byte-identical to
//   v1 (sha256 64e4100b918cffbf6f41dc80fab0dc3846d9fcbf2bff6f5a71a8bcdbe4071975).

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line, assembled from labelled segments (byte-identical
// to the v1 line: 93 chars, 17 words, no trailing newline when
// written out).
const segments: Record<string, string> = {
  warning: "WARNING: I will say I'm fine and mean please ask twice, ",
  handling: "so handle with snacks, not questions.",
};

const LINE = Object.values(segments).join("");

// Single validator: 1-180 characters, <= 25 words, not only
// whitespace, no newline.
function validate(text: string): void {
  const problems: string[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > 180) {
    problems.push(`entry must be 1-180 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    problems.push("entry must not contain a newline");
  }
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words > 25) {
    problems.push(`entry must be at most 25 words, got ${words}`);
  }
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
}

validate(LINE);

const chars = [...LINE].length;
const words = LINE.split(/\s+/).filter(Boolean).length;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline

console.log(`chars: ${chars} words: ${words}`);
console.log(LINE);
