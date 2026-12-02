<p align="center">
  <img src=".github/assets/banner.png" alt="Heist Fever — Steal. Sneak. Stash it all before dawn." width="100%">
</p>

<p align="center">
  <b>A stealth roguelite in 90s-RTS pixel art.</b><br>
  The arena turned inside out: the guards hunt — you don't fight, you steal.
</p>

<p align="center">
  <img alt="Platforms" src="https://img.shields.io/badge/platforms-Windows%20%7C%20Linux%20%7C%20Browser-2f7a1e?style=flat-square">
  <img alt="Bazzite ready" src="https://img.shields.io/badge/Bazzite%20%2F%20Steam%20Deck-ready-6844fc?style=flat-square">
  <img alt="Offline" src="https://img.shields.io/badge/runs-offline-ac7c00?style=flat-square">
  <img alt="Gamepad" src="https://img.shields.io/badge/gamepad-supported-0058f8?style=flat-square">
</p>

<p align="center">
  <img src=".github/assets/gameplay.gif" alt="Gameplay: sneaking behind a guard, a knockout, stashing loot" width="640">
</p>

## About

Slip through the dark, pick the guards' pockets, douse the torches, build your **loot chain** and make it back to the hideout before dawn.
Between nights you build up your thief with gadgets, items, charms and constellations. Twelve nights. One dawn. One Heart of Dawn to steal.

| Pixie Garden | Merchant's Vault | Cathedral of Dawn |
|---|---|---|
| ![Pixie Garden](.github/assets/garden.png) | ![Merchant's Vault](.github/assets/vault.png) | ![Cathedral of Dawn](.github/assets/cathedral.png) |

## Features

- **Stealth that reads at a glance** — a visibility gem, torchlight and real cast shadows, noisy gravel and silent moss, vision cones, suspicion and chases.
- **Thievery** — lift purses from behind, pick chest locks, grab gems from the torchlight.
- **Loot chain** — your sack counts as chips, every theft raises the multiplier, and the hideout pays out chips × mult. Get spotted and the chain breaks.
- **Run building** — level-ups, a fence's shop with mergeable gadget tiers, items, charms (5 slots), constellations, and a curse every third night.
- **A living world** — guards with health and speech bubbles (they chat, nap on duty, trip on gravel), sheep, pigs, rats, a cat, crows, frogs and bats, wind gusts that carry leaves across the map.
- **Look and sound** — pixel art in the spirit of 90s RTS games, modern colored lighting with soft shadows, and an original NES-style chiptune soundtrack.
- **The finale** — on night 12, steal the Heart of Dawn from the Inquisitor and run.

<p align="center"><img src=".github/assets/shop.png" alt="The Back-Alley Fence shop" width="720"></p>

## Play

- **Browser:** open `docs/index.html` — a single offline file.
- **Desktop app:** *Actions* → *Build game (Windows .exe + Linux AppImage)* → *Run workflow*, then download `heist-fever-windows` (.exe) or `heist-fever-linux` (.AppImage) from the run's artifacts. Pushing a `v*` tag builds them too.

### Bazzite, SteamOS and Steam Deck

The game ships as an AppImage, so nothing is installed into the system — a good fit for atomic distros.

1. Download `Heist-Fever-…-x86_64.AppImage` from the `heist-fever-linux` artifact.
2. Make it executable: right-click → *Properties* → *Permissions* → *Executable*, or `chmod +x Heist-Fever-*.AppImage`.
3. Run it. To add it to your app menu, use **Gear Lever** (Bazaar / Flathub).
4. For **Game Mode**: in Steam on the desktop choose *Games* → *Add a Non-Steam Game* → pick the AppImage. In Game Mode it starts fullscreen and the gamepad works out of the box.

Add `--fullscreen` to the launch options to force fullscreen outside Game Mode.

## Controls

| Action | Keyboard | Gamepad |
|---|---|---|
| Move | WASD / arrows | left stick, D-pad |
| Sneak | Shift (hold) or C | B / trigger |
| Dodge | Space | A |
| Hit | E | X |
| Pause | P / Esc | Start |
| Fullscreen · mute · classic NES lighting | F · M · N | — |

On touch screens the left half of the screen is a joystick, with buttons on the right.

## Building

Python 3 is required. After changing anything in `src/`:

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
npm run dist:linux   # AppImage in electron/release/ (build on Linux)
```

## Project layout

| Path | Contents |
|---|---|
| `src/data.js` | balance and content: thieves, gadgets, items, charms, constellations, curses |
| `src/gfx_*.js` | procedural pixel art: characters, critters, tiles, obstacles, icons |
| `src/audio.js` | NES-style chiptune: sequencer, songs, sound effects |
| `src/render.js` | console-resolution renderer, NES palette, colored lighting, HUD |
| `src/game.js` | game logic: level generation, guard AI, gadgets, wind, critters |
| `src/ui.js` | menus, shop and game flow |
| `tools/mkfont.py` | generator for the embedded pixel font (fontTools) |
| `electron/` | desktop wrapper for Windows and Linux |

<p align="center"><img src=".github/assets/icon.png" alt="" width="96"></p>
