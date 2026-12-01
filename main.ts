import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pitch =
  "Tonight: a 1kg pizza with 160g protein — 20g per slice — that eats like pizza, not diet food. " +
  "Protein-packed crust: 280g bread flour, 40g vital wheat gluten, 120g 0% Greek yogurt, 50g egg white, 60g water, 10g olive oil, 10g yeast and salt. " +
  "Top with 110g thick tomato sauce, 140g low-moisture mozzarella, 130g cooked chicken breast, 20g Parmesan, 30g peppers and onion. " +
  "Pre-bake 5 minutes on hot steel, pat chicken dry: crisp base, no sogginess. Bake at 260°C, 10–12 minutes, till blistered and bubbling. " +
  "Chewy, molten, savoury: eight slices, one supermarket shop, no compromise.";

const length = [...pitch].length;
if (length < 1 || length > 600 || pitch.trim().length === 0) {
  throw new Error(`Pitch must be 1-600 non-whitespace characters, got ${length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), pitch, "utf8");
