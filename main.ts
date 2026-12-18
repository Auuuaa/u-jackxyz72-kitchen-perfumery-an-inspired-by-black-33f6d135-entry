import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const recipe = `Midnight Coffee Vanilla — inspired by Black Opium (not the original formula)
30.0g batch, ~15% fragrance in perfumer's alcohol:
Perfumer's alcohol 25.5g
Vanilla fragrance oil 1.2g
Black coffee fragrance oil 1.0g
Jasmine fragrance oil 0.6g
Orange blossom fragrance oil 0.4g
Pear fragrance oil 0.4g
Pink pepper essential oil 0.2g
Patchouli essential oil 0.4g
Cedarwood essential oil 0.3g
Total: 30.0g

1. Tare a clean glass spray bottle on a 0.1g scale; add the alcohol.
2. Add oils heaviest first: vanilla, coffee, patchouli, cedar, then jasmine, orange blossom, pear, pink pepper last.
3. Cap tightly and shake 1 minute until clear.
4. Macerate 14 days in a dark, cool cupboard; shake gently every 2-3 days.
5. Rest 24h, label with the date, then spray lightly on pulse points.

Safety: Patch-test on inner elbow, wait 24h; stop if irritated. Keep away from eyes, flames and heat — alcohol is flammable. External use only; not for children or broken skin.`;

console.log(recipe);

const scriptDir = dirname(fileURLToPath(import.meta.url));
const candidates = [process.env.MAKEFUN_OUTPUT_DIR, "/output", scriptDir];

for (const dir of candidates) {
  if (!dir) continue;
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), recipe + "\n", "utf8");
    break;
  } catch {
    // Try the next candidate directory.
  }
}
