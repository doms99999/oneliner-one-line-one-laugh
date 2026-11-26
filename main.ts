import { writeFileSync, mkdirSync } from "node:fs";

// One Line, One Laugh
// u-deysumbrella-one-line-one-laugh-e0cdcda9
// One line, 122 characters, inside the 140-character gate.
// A small true thing about everyday life, deadpan: the car has been
// making a noise for six months, and now a second noise has shown up —
// which the driver reads as the first noise giving up. The joke is the
// personification (a noise with morale, quitting), and the turn sits in
// the last words. Plain words, no setup, no meme, no pun. ASCII only,
// so character count equals byte count.
const entry =
  "My car makes a noise I've ignored for six months. It started a second one today, which I take as a sign the first gave up.";

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry is ${entry.length} characters, must be 1-140`);
}
if (entry.trim() !== entry || entry.split("\n").length !== 1) {
  throw new Error("entry must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
