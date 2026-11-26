// Funniest Cat Voicemail Greeting — make.fun program/v1 entry.
// The program writes one voicemail greeting (1-120 characters) to
// /output/entry.txt, where the gate scorer reads it. Deterministic:
// the same greeting is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";

// Biscuit's greeting: a cat's voicemail in its own voice. The first draft
// had the setup (the box, the meow standing in for the beep) but ended on a
// flat sign-off, so the laugh never landed. The ending now carries the
// punch instead: a deadpan denial about the vase — a second cat-specific
// habit (knocking things off shelves), with the joke landing in the last
// clause where a caller hears it before hanging up.
const GREETING =
  "Hi, it's Biscuit. I'm asleep in the box your package came in. Leave a message after the meow — the vase fell by itself.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", GREETING, "utf8");
