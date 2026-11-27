// Entry for make.fun bounty news-image-20261127 (v2): copy the prebuilt
// one-day front-page image to the sandbox output directory.
// v2: EU summit ends with no deal as 24 back the €45bn Ukraine loan,
// New Zealand final count 65–65 deadlock with formal talks under way,
// Iran claims tankers retaken; US hits a freighter and CENTCOM says it
// disabled the Pacific Archer in the Gulf of Oman. 45 stories, all first
// reported Fri 27 Nov 2026. Warmer red theme (168,26,30), varied from
// the v1 deep red (140,16,24). Built 28 Nov 2026. The image is 1024x1024
// and deterministic; it is produced by the build script in this workspace.
// v2 refresh: real market closes (STAR 50 +15.07%, Dow/S&P/Nasdaq records,
// Brent ~$94.15 late Friday) replace the intraday figures used in v1.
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
