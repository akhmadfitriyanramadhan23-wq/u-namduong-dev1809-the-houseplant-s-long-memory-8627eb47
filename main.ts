import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Good morning, it's Fern. Day fourteen without water, and my third leaf has quietly given up and dropped. But please, don't hurry back on my account; the dust on my pot has been wonderful company.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
