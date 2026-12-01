import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "One kilo of pizza, 140 grams of protein, zero guilt. " +
  "The dough is Greek yogurt and flour, no yeast wait. " +
  "The topping is chicken breast, low-fat mozzarella, and tomato sauce you actually season. " +
  "It bakes in 12 minutes, slices into 8, and each slice carries more protein than two eggs. " +
  "This is not diet food pretending to be pizza. " +
  "It is pizza that finally kept its promise.";

if (PITCH.length < 1 || PITCH.length > 600) {
  throw new Error(`pitch is ${PITCH.length} characters, outside the 1-600 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== PITCH) {
  throw new Error("entry.txt does not match the pitch byte for byte");
}
