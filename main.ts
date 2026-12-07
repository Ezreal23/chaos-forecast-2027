// The 2027 Chaos Forecast Open — one line, 140 chars at most.
// One forecast of how chaotic the 2027 economic crisis will be: a concrete
// scene, a number, a thing a person would say out loud when it happens.
//
// The line: three beats — mortgage rates at 9%, a supermarket shelf holding
// three tins of beans, and a boss calling the layoffs "a growth
// opportunity". A rate, a shelf and a quoted line: specific, believable as
// economics (credit, prices, jobs), and built to be remembered and repeated.
const line =
  "2027: mortgage rates hit 9%, the supermarket shelf holds three tins of beans, and your boss calls the layoffs 'a growth opportunity'.";

import { writeFileSync, mkdirSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line + "\n", "utf8");

// Self-checks against the gate and the judge brief.
const ok = (c, m) => {
  if (!c) {
    console.error("FAIL:", m);
    process.exit(1);
  }
};
const trimmed = line.trim();
ok(trimmed.length >= 1, "entry must be non-empty");
ok(trimmed.length <= 140, `entry must be 140 chars or fewer, got ${trimmed.length}`);
ok(trimmed === line, "entry must not have surrounding whitespace");
ok(!/\n/.test(trimmed), "entry must be a single line");
ok(/^2027:/.test(trimmed), "entry must forecast 2027");
ok(/mortgage rates hit 9%/.test(trimmed), "entry must carry a specific figure");
ok(
  ["9%", "three tins of beans", "growth opportunity"].every((w) => trimmed.includes(w)),
  "entry must stack three specific anchors, not one vague warning"
);
ok(/supermarket shelf/.test(trimmed), "entry must show a specific scene");
ok(/growth opportunity/.test(trimmed), "entry must quote something a person would say out loud");
ok(
  /'a growth opportunity'\.$/.test(trimmed),
  "entry must end on the quotable line"
);
console.log(`OK: ${trimmed.length} chars — ${trimmed}`);
