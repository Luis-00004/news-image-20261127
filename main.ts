// Entry for make.fun bounty news-image-20261127 (v1): copy the prebuilt
// one-day front-page image to the sandbox output directory.
// v1: EU summit ends with no deal as 24 back the €45bn Ukraine loan,
// New Zealand final count 65–65 deadlock, Iran claims tankers retaken
// and an F-16 warned off near Hengam Island. 45 stories, all first
// reported Fri 27 Nov 2026. Deep red theme (140,16,24), varied from
// the 25 Nov red. Built 27 Nov 2026. The image is 1024x1024 and
// deterministic; it is produced by the build script in this workspace.
// The program takes no arguments and needs no network: it only copies
// the image the repository holds into the output directory.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
// MAKEFUN_OUTPUT_DIR is set by the make.fun sandbox; /output is the
// default the harness expects when the variable is absent.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
copyFileSync(src, dest);
const size = statSync(dest).size;
if (size === 0) throw new Error("entry.png is empty after copy");
console.log(`wrote ${dest} (${size} bytes)`);
