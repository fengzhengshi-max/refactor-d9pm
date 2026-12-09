// Small Refactor, 214 Files, One Line
// make.fun bounty entry: a program that writes one commit message to
// /output/entry.txt.
//
// The line itself is the entry, so the program holds it as a fixed string
// and writes it out byte for byte on every run. Nothing is random, nothing
// is read from the network, and two runs produce identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Small refactor: renamed one helper, touched 214 files, removed 3 lines of actual logic, and the tests still pass — merging it anyway.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
