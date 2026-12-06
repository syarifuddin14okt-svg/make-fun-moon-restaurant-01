// One-Sentence Moon Restaurant Review — a single-sentence review of the
// Moon as a restaurant, from a diner who has just eaten there. Writes the
// fixed line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised in-session: the first draft trailed off on vague complaints
// ("very quiet", "far too much money"). The revision leads with a critic's
// verdict (book it for the view, not the food), makes each complaint
// concrete — soup escaping its bowl, a waiter silent for 4.5 billion
// years, a $38,000 ride home on the bill — and closes on a three-beat
// verdict that lands the recommendation in one breath.
const LINE =
  "Book the Moon for Earthrise, not dinner: the soup drifted out of its bowl, our waiter hasn't spoken in 4.5 billion years, and the bill added $38,000 for the ride home — unforgettable, inedible, and absolutely unrepeatable.";

// Gate enforcement: UTF-8 text, 1-240 characters, not only whitespace —
// mirrors the competition's sealed scorer.
const chars = [...LINE].length;
if (chars < 1 || chars > 240) {
  throw new Error(`entry must be 1-240 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${chars} chars) to ${outDir}`);
