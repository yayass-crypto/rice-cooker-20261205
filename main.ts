// What Your Rice Cooker Has Been Waiting to Say
// make.fun entry: one line in the voice of a rice cooker that has watched
// the kitchen for years and finally gets to speak.
//
// The line is written byte-exact, with no trailing newline, so the file
// holds exactly the 122 characters the entry was judged on.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Six years, 2,190 dinners, one metal spoon scraping my non-stick — and I still show up: that's not a warranty, that's love.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
