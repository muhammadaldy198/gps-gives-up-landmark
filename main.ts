import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
// The warning is now part of the map itself.
const line = "I have marked your car as a landmark. Future drivers will be warned.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
chmodSync("/output/entry.txt", 0o644);
