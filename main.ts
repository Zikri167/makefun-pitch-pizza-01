import fs from "node:fs";
import path from "node:path";

const pitch: string =
  "Bake this 1 kg high-protein pizza tonight: 168g protein, 21g a slice, 8 slices. Mix 260g bread flour, 50g gluten, 80g Greek yogurt, 60g egg white, 110g water, 5g yeast, 5g salt — dough gives 81g protein, 37g from gluten. Knead 4 min, rest 1h; stretch on parchment-lined pan, par-bake 4 min at 250°C, crisp center. Top: 100g tangy-sweet passata, 150g mozzarella, 150g cooked chicken, 20g Parmesan, 10g pepper/onion — topping adds 87g protein, 46g from chicken. Bake 10 min till rim blisters, chars, cheese melts in stretchy pulls, chicken edges crisp. In 90 min, first bite is hot, chewy.";

if (pitch.trim().length === 0) {
  throw new Error("pitch must not be blank");
}
if (pitch.length < 1 || pitch.length > 600) {
  throw new Error("pitch length must be between 1 and 600 characters");
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), pitch, "utf8");
