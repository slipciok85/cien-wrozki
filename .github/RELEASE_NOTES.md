<p align="center"><img src="https://raw.githubusercontent.com/slipciok85/cien-wrozki/main/.github/assets/banner.png" width="100%"></p>

## Download

| System | File | How |
|---|---|---|
| **Any Linux** — Bazzite, SteamOS, Steam Deck, Fedora, Ubuntu, Arch… | `install.sh` | `curl -fsSL https://raw.githubusercontent.com/slipciok85/cien-wrozki/main/install.sh \| bash` — installs for your user, adds a menu entry, no root needed |
| Debian, Ubuntu, Mint, Pop!_OS | `heist-fever_*_amd64.deb` | `sudo apt install ./heist-fever_*_amd64.deb` |
| Fedora, openSUSE | `heist-fever-*.x86_64.rpm` | `sudo dnf install ./heist-fever-*.x86_64.rpm` |
| Linux, no install | `Heist-Fever-*-x86_64.AppImage` | `chmod +x` it and run |
| **Windows 10/11** | `Heist-Fever-*-Windows.exe` | portable — download and double-click, no install. If SmartScreen warns, click *More info → Run anyway* (the exe is not code-signed). |

On **Bazzite / SteamOS** use `install.sh` (or the AppImage) — the system is read-only, so .rpm layering is not recommended.
Add the game to Steam (*Games → Add a Non-Steam Game*) to play it in Game Mode; it starts fullscreen there and the gamepad works out of the box.

Verify downloads with `SHA256SUMS.txt`.
