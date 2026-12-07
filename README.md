<p align="center">
  <img src=".github/assets/banner.png" alt="Heist Fever: Last Light. Survive the night. Play your cards. Beat the blind." width="100%">
</p>

<p align="center">
  <b>A survivors-style roguelite with a gambler's deck, in pixel art, with a chiptune heart.</b><br>
  The horde comes every night. Your weapons fire on their own. Your cards decide how they grow.
</p>

<p align="center">
  <img alt="Platforms" src="https://img.shields.io/badge/platforms-Windows%20%7C%20Linux%20%7C%20Browser-2f7a1e?style=flat-square">
  <img alt="Bazzite ready" src="https://img.shields.io/badge/Bazzite%20%2F%20Steam%20Deck-ready-6844fc?style=flat-square">
  <a href="https://github.com/slipciok85/cien-wrozki/releases/latest"><img alt="Download" src="https://img.shields.io/github/v/release/slipciok85/cien-wrozki?style=flat-square&label=download&color=e45c10"></a>
  <img alt="Offline" src="https://img.shields.io/badge/runs-offline-ac7c00?style=flat-square">
  <img alt="License" src="https://img.shields.io/badge/license-all%20rights%20reserved-a81000?style=flat-square">
  <img alt="Gamepad" src="https://img.shields.io/badge/gamepad-supported-0058f8?style=flat-square">
</p>

<p align="center"><img src=".github/assets/play.png" alt="A boss blind: the thief in a ring of embers, knives flying, a hound pack and the Witch-seer closing in" width="720"></p>

## What the game is

The Order of Dawn has stolen the sun, and every night the dead, the goblins and the Order's own guards pour out of the dark. You are a thief of the **Hollow Hand**, and you have one night at a time to survive it.

**Heist Fever: Last Light** plays like a survivors game: you only move, and your weapons attack on their own while the horde closes in. It scores like a deck-building poker roguelite: every kill adds **Chips**, every level-up makes you play a **poker hand** that adds Chips and **Mult**, and your **Score = Chips × Mult** has to beat the blind's target before time runs out.

| | |
|---|---|
| ![Playing a hand on level-up](.github/assets/hand.png) | ![A Flush being scored](.github/assets/scoring.png) |
| **Level up = play a hand.** Pick up to 5 of your 8 cards. Better hands give more Chips, more Mult and more weapon levels. | **Suits are weapons.** ♠ Knives, ♥ Ember Ward, ♦ Coin Shot, ♣ Bramble: every scoring card levels up the weapon of its suit. |
| ![Ante, blinds and the boss rule](.github/assets/blinds.png) | ![The fence's shop](.github/assets/shop.png) |
| **Eight antes, three blinds each.** Small, Big and a Boss Blind with a rule that bends the night. Beat ante 8 to win, then keep going in endless mode. | **The shop.** Jokers that change the rules, Constellations that level up hands, Sigils that reshape your deck, card packs, potions, rerolls, interest. |

## Features

### Survive
- **Auto-attacking weapons** that keep levelling past their peak: every level beyond 8 adds damage, so a late run is a storm of blades, coins, embers and thorns.
- **A horde that grows**: skeletons, goblins, wolf packs, cultists who shoot, Order guards, orcs and elites, with encircling swarms every few seconds.
- **Eight-way walking**: the thief and every foe walk front, back, sideways and on the diagonals, so you read the horde at a glance.
- **Bosses**: the Thief-taker, the Witch-seer with her rings of bolts, and on the last night the Inquisitor himself.
- **A breather when you level up**: a shockwave throws the horde back and wipes nearby bolts while you choose your cards, and a force field keeps them off you for two seconds after you play.
- **The Dawn Watch**: miss the target before time runs out and an unkillable hunter comes for you until your Score gets there.

### A thief's hands
- **Dash-steal** (Space): dash through foes to pick their pockets for Chips and gold.
- **Streak**: every kill and theft builds a streak that multiplies your Chips up to ×5. Take a hit and it breaks.
- **Smoke bombs** (Q): stun everything around you. Stunned foes can be robbed again, for double.
- **Locked chests on the map**: stand next to one and it slowly opens. Press E on the beat of the music to crack it fast. No misses = a clean job and double loot: gold, Chips, smoke bombs, enhanced cards, even Jokers.

### Play your cards
- **Ten poker hands** from High Card to Five of a Kind, each with its own level.
- **A real deck** of 52 that you reshape: Bonus, Mult, Gilded, Steel, Glass and Wild cards, extra Aces, suit Sigils, the Shears.
- **32 Jokers**: flat Mult, ×Mult, suit bonuses, hand bonuses, a raven familiar, an alley cat that saves your life once, the Loot Chain, the Usurer's Crown and more. Five slots.
- **Opening hand** at the start of every blind, **discards** to dig for better hands, **tags** for skipping a blind.
- **Boss rules**: the Hound, the Tithe, the Fog, the Bramble, the Gallows, the Witch, the Lantern, and Last Light.

### Eight thieves
Pip, Whiskers, Mist, Cog, Magpie, Whisper, Rook and Vesper of the Hollow Hand, each with a starting weapon and a perk.

<p align="center"><img src=".github/assets/heroes.png" alt="Choosing a thief" width="720"></p>

### Comfort
- **English and Polish**, switchable any time.
- **Keyboard, gamepad or touch**, Steam Deck ready, screen-shake toggle, fullscreen.
- **Original NES-style chiptune** soundtrack and sound effects.

## Download & play

Grab the latest build from **[Releases](https://github.com/slipciok85/cien-wrozki/releases/latest)**:

| System | File | How |
|---|---|---|
| **Windows 10/11** | `Heist-Fever-…-Windows.exe` | portable — download and double-click. If SmartScreen warns, click *More info → Run anyway* (the exe is not code-signed). |
| **Any Linux** (Bazzite, SteamOS, Fedora, Ubuntu, Arch…) | `install.sh` | one-line installer, below |
| Debian / Ubuntu / Mint | `heist-fever_…_amd64.deb` | `sudo apt install ./heist-fever_*_amd64.deb` |
| Fedora / openSUSE | `heist-fever-….x86_64.rpm` | `sudo dnf install ./heist-fever-*.x86_64.rpm` |
| Linux, no install | `Heist-Fever-…-x86_64.AppImage` | `chmod +x` and run |
| Browser | — | open `docs/index.html`, a single offline file |

### Linux installer

```bash
curl -fsSL https://raw.githubusercontent.com/slipciok85/cien-wrozki/main/install.sh | bash
```

It downloads the latest AppImage, puts it in `~/.local/share/heist-fever`, adds the game to your app menu and a `heist-fever` command.
It installs for your user only — no root, no system changes. Run it again to update; `install.sh --uninstall` removes it; `install.sh --steam` also adds it to Steam on SteamOS/Bazzite.

### Bazzite, SteamOS and Steam Deck

Use the installer above (in Desktop Mode, from Konsole). The system image is read-only, so the installer is a better fit than layering the .rpm.
For **Game Mode**: in Steam on the desktop choose *Games* → *Add a Non-Steam Game* → *Heist Fever* (or run the installer with `--steam`). In Game Mode it starts fullscreen and the gamepad works out of the box.

Add `--fullscreen` to the launch options to force fullscreen outside Game Mode.

## Controls

| Action | Keyboard | Gamepad |
|---|---|---|
| Move | WASD / arrows | left stick, D-pad |
| Dash-steal | Space | A |
| Pick a lock (on the beat) | E | X |
| Smoke bomb | Q | Y |
| Cards: select · play · discard · sort | click or 1–9 · Enter · D · S | D-pad + A · X · Y · LB |
| Pause | Esc / P | Start |
| Fullscreen · mute music | F · M | — |

## Building (for the author)

These notes are for the copyright holder. Python 3 is required. After changing anything in `src/`:

```
python build.py
```

This writes `docs/index.html` and `electron/index.html`.

To run or package the desktop app locally (Node.js 18+):

```
cd electron
npm install
npm start            # play in a window
npm run dist         # portable .exe in electron/release/
npm run dist:linux   # AppImage, .deb and .rpm in electron/release/ (build on Linux)
```

## Project layout

| Path | Contents |
|---|---|
| `src/sv_data.js` | content and balance: suits, poker hands, weapons, foes, bosses, boss rules, blinds, Jokers, Constellations, Sigils, thieves |
| `src/sv_core.js` | screen scaling, English and Polish text, keyboard, gamepad and touch input, saves |
| `src/sv_cards.js` | the deck, poker hand evaluation, scoring, card and Joker faces |
| `src/sv_game.js` | the run and the blind, spawning, weapons, damage, pickups, and the thief kit: dash-steal, streak, smoke, rhythm lockpicking |
| `src/sv_draw.js` | the renderer: ground, decor, the horde, effects, HUD |
| `src/sv_ui.js` | menus, the hand, cash out, the shop, pause, game over, the main loop |
| `src/data.js`, `src/gfx_*.js`, `src/units.js`, `src/rig.js`, `src/pal.js` | procedural pixel art: the jointed character rig, factions, hounds, loot, icons, the 64-colour palette |
| `src/audio.js` | NES-style chiptune: sequencer, songs, sound effects |
| `tools/mkfont.py` | generator for the embedded pixel font (fontTools) |
| `electron/` | desktop wrapper for Windows and Linux |
| `install.sh` | per-user Linux installer (works on Bazzite/SteamOS) |

## Releasing

Bump `version` in `electron/package.json` and push to `main` (or push a `v*` tag). GitHub Actions builds the .exe, AppImage, .deb and .rpm and publishes them, with `install.sh` and checksums, as a GitHub Release.

## License

**© 2026 slipciok85. All rights reserved.**

Heist Fever is **not** open source. You may download the official releases and play the game for your own private, non-commercial use. You may **not** copy, modify, redistribute, sell or reuse the game, its code, art, music, story or characters, in whole or in part, without written permission. See [LICENSE](LICENSE) for the full terms.

<p align="center"><img src=".github/assets/icon.png" alt="" width="96"></p>
