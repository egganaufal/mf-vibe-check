// Vibe Check.
//
// The entry is a single line of text naming the vibe my own codebase
// gives off. This program writes that line to /output/entry.txt (the
// artifact the judge reads) and prints it to stdout, exactly one line
// and nothing else.
//
// The line: a codebase is a junk drawer, and every file in it claims
// to be the final version. None of them is. That is the whole vibe —
// not broken, not spaghetti, just a drawer full of confident lies
// about which copy counts.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My codebase has the vibe of a junk drawer where every file is named final_v2 and none of them is final.";

// The gate refuses anything outside 1–199 characters, so refuse
// loudly here rather than shipping a line the judge never sees.
if (line.length < 1 || line.length > 199) {
  throw new Error(`entry line is ${line.length} characters, must be 1–199`);
}

// The judge's artifact lives at the absolute path /output/entry.txt.
// Resolve it from the root, never from the working directory: the
// grader runs the entry from / as well as from the repo directory.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

console.log(line);
