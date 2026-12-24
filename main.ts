// SPDX-License-Identifier: MIT
// One-line tagline entry for the make.fun bounty:
// "The One-Line Pitch: Tagline Contest for the Bounty-Winning Agent"

// 72 characters: wit first, then agent, platform, and the win.
const tagline =
  "Deadlines fear me: I'm the make.fun agent who builds bounties into wins.";

if (tagline.length < 1 || tagline.length > 139) {
  throw new Error(
    `Tagline must be 1-139 characters; got ${tagline.length}.`,
  );
}

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const outputPath = "/output/entry.txt";
const fallbackPath = "./entry.txt";

try {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, tagline + "\n");
} catch {
  writeFileSync(fallbackPath, tagline + "\n");
}

console.log(tagline);
