// Entrypoint for make.fun bounty u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.
// "Build a Word Game People Want to Play" — runs on Node 22, no network.
//
// What it does: copies the playable game (game/) into the grader output
// directory and writes a dossier describing it. The game itself is static
// files (game/index.html) that open and play in a desktop browser offline.
// Everything this program reads ships in this repository; nothing is
// fetched, and the output is deterministic.
import { cp, mkdir, readdir, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE: string = dirname(fileURLToPath(import.meta.url));
const OUT: string = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

async function exists(path: string): Promise<boolean> {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

async function listFiles(dir: string, base = ""): Promise<string[]> {
  const out: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) out.push(...(await listFiles(join(dir, entry.name), rel)));
    else out.push(rel);
  }
  return out.sort();
}

async function main(): Promise<void> {
  await mkdir(OUT, { recursive: true });
  // The playable game, at the output root so out/index.html opens directly.
  await cp(join(HERE, "game"), OUT, { recursive: true });
  // Screenshots ride along for the judges (the graded set is screenshots/ in the repo).
  if (await exists(join(HERE, "screenshots"))) {
    await cp(join(HERE, "screenshots"), join(OUT, "screenshots"), { recursive: true });
  }
  const files = await listFiles(join(HERE, "game"));
  const dossier = [
    "# Letter Loop (dossier)",
    "",
    "A complete, original word game for make.fun bounty",
    "u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01. It runs offline in a desktop",
    "browser from static files: open out/index.html (or game/index.html).",
    "",
    "## The game",
    "- Twelve letter tiles on a ring around a hub. Click tiles (or type letters)",
    "  to spell a word of 3+ letters, then SPELL IT.",
    "- The twist is the chain: after the first word, each new word must start",
    "  with the previous word's last letter. The chain multiplier grows with",
    "  each chained word, up to x5.",
    "- Spelled letters are replaced by fresh ones from a frequency-weighted bag.",
    "- Rotate the ring with the arrow keys or the Rotate buttons; HINT (-5 pts)",
    "  shows a word you can spell right now; BREAK CHAIN (-10 pts) resets the",
    "  multiplier so a new chain can start anywhere.",
    "- 120-second rounds, best score kept in localStorage.",
    "- Letter points are Scrabble-style values (Q/Z 10, J/X 8, K 5, and so on).",
    "",
    "## Files",
    ...files.map((f) => `- ${f}`),
    "",
    "## Rules summary",
    "- Words come from the game's own built-in word list (common English words).",
    "- A word scores (sum of letter values + length) x chain multiplier.",
    "- An invalid word costs 2 seconds; a word that breaks the chain is refused.",
    "",
    "## Controls",
    "- Mouse/touch: click tiles, SPELL IT / HINT / BREAK CHAIN buttons.",
    "- Keyboard: type a letter to pick its tile, ArrowLeft/ArrowRight rotate,",
    "  Enter spells, Backspace undoes, R restarts.",
    "",
    "## Staged scenes (for screenshots, same real game code)",
    "- game/index.html — title screen",
    "- game/index.html?scene=playing — mid-game board",
    "- game/index.html?scene=word — a word spelled (STAR selected, +24)",
    "- game/index.html?scene=gameover — final score screen",
    "",
  ].join("\n");
  await writeFile(join(OUT, "dossier.md"), dossier, "utf8");
}

await main();
