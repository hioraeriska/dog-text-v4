import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The dog texts like it types with paws: panic first, hostage negotiation second.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const text =
  "dad. DAD. the Roomba has my tail. we did 3 laps. " +
  "it knows where i sleep now. i ate ur sock as a hostage trade. " +
  "bring scissors. and cheese";

writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
