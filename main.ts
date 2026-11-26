import { mkdirSync, writeFileSync } from "node:fs";

// Final: same concrete moment, tightened rhythm, and a closing turn so the
// sentence lands instead of trailing off.
const entry =
  "At a night stall in Surabaya, my father pushed his last sate kambing skewer onto my plate, fat still crackling, smoke sweet in my nose, and said nothing — his way of saying everything.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
