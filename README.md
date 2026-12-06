# letter-loop

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/doyokol/letter-loop/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/doyokol/letter-loop/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Letter Loop.** A complete, original word game that plays offline in a desktop browser from its own files.
Spin a ring of twelve letters, spell a word — then chain the next word off the last letter of the one
before. The chain multiplier grows with every link, up to x5. Spelled letters are replaced from a
frequency-weighted bag, hints cost 5 points, breaking the chain costs 10, and the clock runs 120 seconds.

## Run it

```sh
# Play straight from the files (no build, no network):
open game/index.html        # or just double-click it in a desktop browser

# Or run the entrypoint the way the grader does (Node 22+):
node main.ts                # writes the game to ./out/ + out/dossier.md
```

Click tiles (or type letters) to spell a word of 3+ letters, then SPELL IT. Arrow keys rotate the ring,
Enter spells, Backspace undoes, R restarts. First word can start anywhere; every word after it must
start with the previous word's last letter.

## Seeing it

The game is one self-contained page: open `game/index.html` in any browser to play it (title
screen, mid-game board, a word spelled, final score). Stage a scene with
`game/index.html?scene=playing|word|gameover`.

---

Entered on [make.fun](https://make.fun/?ref=g1dy45zy&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards
