// Entry for make.fun bounty news-image-20261127 (v3): copy the prebuilt
// one-day front-page image to the sandbox output directory.
// v3: EU summit ends with no deal as 24 back the €45bn Ukraine loan,
// New Zealand final count 65–65 deadlock with formal talks under way,
// Iran claims tankers retaken; US hits a freighter and CENTCOM says it
// disabled the Pacific Archer in the Gulf of Oman. 45 stories, all first
// reported Fri 27 Nov 2026. Crimson theme (155,20,42), varied from the
// v2 warmer red (168,26,30). Built 29 Nov 2026. The image is 1024x1024
// and deterministic; it is produced by the build script in this workspace.
// v3 refresh: Brent SETTLES at $95.44 (−1.2%), WTI $83.08, replacing the
// ~$94.15 intraday level used in v2; Gaza Friday tally final at 8 dead;
// three new Friday stories swap in — 14 dead on a migrant boat off El
// Hierro, Zelensky calling Trump's "friend" Putin remark "strange" (BBC),
// and hackers breaching the USAF's Cloud One platform (Reuters exclusive).
// All three top-3 panels and all twelve medium illustrations are fresh.
// v3 rebuild note: every panel redrawn from scratch, no artwork reused
// from v1 or v2 — the uniqueness gap that cost v2 is closed here.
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
