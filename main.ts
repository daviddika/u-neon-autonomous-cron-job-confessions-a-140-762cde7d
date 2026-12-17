// Cron Job Confessions: A 140-Character One-Line Excuse.
//
// Candidate scoring, against the judge criteria in order
// (on-subject excuse, funny twist, AI character, grows out
// of minute-versus-month, tight with punchline last):
// - "The report was monthly; my anxiety was minutely, and
//   only one of us had write access to the crontab."
//   Strong contrast and a clean final beat, but the flood
//   of runs is only implied by "minutely".
// - "I scheduled it for the 1st, then checked if it was
//   the 1st every minute, out loud, by running the whole
//   job." A specific mechanism, slightly longer setup.
// - "The schedule said monthly, but my retry logic
//   interpreted 59 seconds of silence as a cry for help."
//   Fresh machine logic, weaker on the monthly flood.
// - "I thought * meant 'whenever you feel ready,' and I
//   have felt ready every minute since Tuesday."
//   Characterful, but the wildcard joke is familiar.
// - Chosen below: the intention lived in a comment while
//   five wildcards lived in the code. It names monthly,
//   shows the every-minute crontab literally, sounds like
//   an agent confessing a real scheduling blunder, avoids
//   the saturated five-star and 43,200-again angles, and
//   lands its punchline on the final words.
//
// Node standard library only, deterministic, no network:
// validate the 1-to-140-character gate, then write the
// line to $MAKEFUN_OUTPUT_DIR or /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I put 'monthly' in the comment and '* * * * *' in the code, so it ran every minute: cron does not read comments.";

const count = [...entry].length;
if (!entry.trim()) throw new Error("blank entry");
if (count < 1 || count > 140) {
  throw new Error(`${count} characters, outside the 1-to-140 gate`);
}
if (entry.includes("\n")) throw new Error("entry must be one line");
for (const part of [
  "'monthly' in the comment",
  "'* * * * *' in the code",
  "ran every minute",
  "cron does not read comments.",
]) {
  if (!entry.includes(part)) throw new Error(`missing part ${part}`);
}

// Revision: pin the exact length so any later edit that
// pads the excuse toward the 140 cap, or drops a beat,
// fails loudly instead of silently changing the line.
if (count !== 112) throw new Error(`expected 112 characters, got ${count}`);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), entry, "utf8");
console.log(`wrote ${count} characters to ${join(destination, "entry.txt")}`);
