// One Pan, One Perfect Omelette — entry program.
// Writes the complete recipe text to <output>/entry.txt.
// The grader mounts /output as a bind mount, so this never removes the
// output directory itself, only the files inside it.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `One Pan, One Perfect Omelette

You need: 3 large eggs, 1 tbsp cold water, 1/4 tsp salt, a pinch of pepper, 1 tbsp butter, 30 g grated Gruyere, 2 tbsp chopped chives, 1 small tomato, diced.

1. Beat the eggs with the water, salt and pepper for 20 seconds, until just streaky, never frothy.
2. Melt the butter in a 20 cm non-stick pan over medium heat for 1 minute, until foaming.
3. Pour in the eggs. Stir gently for 20 seconds, then leave to set for 30 seconds.
4. Scatter cheese, chives and tomato over one half. Cook 30 seconds more on medium-low until just glossy.
5. Tilt the pan, fold the empty half over, and slide onto a plate. Serve at once.

Variations: (1) Mushroom-thyme: saute 50 g mushrooms in the butter for 2 minutes first. (2) Smoked salmon-dill: swap cheese for 40 g salmon and dill, off the heat.

Tips: (1) Cold water, not milk, keeps eggs fluffy. (2) Pull off the heat while the top is glossy; it finishes itself. (3) Do not brown the butter past foaming, or it turns rubbery.`;

function validate(text: string): void {
  // The gate: /output/entry.txt must be UTF-8 text of 1 to 1000
  // characters, not only white space.
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry must be 1-1000 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

function main(): void {
  validate(RECIPE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Clear only the children of the output dir, never the dir itself.
  for (const child of readdirSync(outDir)) {
    rmSync(join(outDir, child), { recursive: true, force: true });
  }
  writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
}

main();
