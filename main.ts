// A goose took my parking spot.
// Sixteen candidates were written and compared this round.
// late-again r2 741/3645; this version changes the scene.
// Concrete scene, unexpected turn at the end.
// Edit alpha this session: hook kept, wording tightened.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Sorry I'm late — the bus came early, my alarm came late, and a goose took my parking spot.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Edit beta this session: final line locked, 90 characters.
