#!/usr/bin/env bash
# Heist Fever — Linux installer (Bazzite, SteamOS, Steam Deck, Fedora, Ubuntu, Arch, …)
#
# Installs the game for the current user only: no root, no system changes,
# so it is safe on atomic distros like Bazzite and SteamOS.
#
#   Install the latest release:   curl -fsSL https://raw.githubusercontent.com/slipciok85/cien-wrozki/main/install.sh | bash
#   Install a downloaded file:    ./install.sh Heist-Fever-3.0.0-x86_64.AppImage
#   Uninstall:                    ./install.sh --uninstall
#   Also add to Steam:            ./install.sh --steam   (then restart Steam)
set -euo pipefail

REPO="slipciok85/cien-wrozki"
APP="heist-fever"
NAME="Heist Fever"
DATA="${XDG_DATA_HOME:-$HOME/.local/share}"
DEST="$DATA/$APP"
BIN="$HOME/.local/bin"
DESKTOP="$DATA/applications/$APP.desktop"
ICON="$DATA/icons/hicolor/256x256/apps/$APP.png"

say()  { printf '\033[1;33m▸\033[0m %s\n' "$*"; }
ok()   { printf '\033[1;32m✔\033[0m %s\n' "$*"; }
die()  { printf '\033[1;31m✘\033[0m %s\n' "$*" >&2; exit 1; }
need() { command -v "$1" >/dev/null 2>&1; }

uninstall() {
  rm -rf "$DEST" "$BIN/$APP" "$DESKTOP" "$ICON"
  need update-desktop-database && update-desktop-database "$DATA/applications" >/dev/null 2>&1 || true
  ok "$NAME removed. (Saves live in ~/.config/Heist Fever — delete that folder too for a clean slate.)"
  exit 0
}

STEAM=0; SRC=""
for a in "$@"; do
  case "$a" in
    --uninstall|-u) uninstall ;;
    --steam) STEAM=1 ;;
    -h|--help) sed -n '2,12p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    *) SRC="$a" ;;
  esac
done

[ "$(uname -s)" = "Linux" ] || die "This installer is for Linux."
case "$(uname -m)" in
  x86_64|amd64) ARCH="x86_64" ;;
  *) die "Only x86_64 builds are published right now (your CPU: $(uname -m))." ;;
esac

mkdir -p "$DEST" "$BIN" "$(dirname "$DESKTOP")" "$(dirname "$ICON")"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT

fetch() { # url out
  if need curl; then curl -fL --progress-bar -o "$2" "$1"
  elif need wget; then wget -q --show-progress -O "$2" "$1"
  else die "Please install curl or wget."; fi
}

if [ -n "$SRC" ]; then
  [ -f "$SRC" ] || die "File not found: $SRC"
  cp "$SRC" "$TMP/game.AppImage"
else
  say "Looking up the latest release of $NAME…"
  API="https://api.github.com/repos/$REPO/releases/latest"
  if need curl; then JSON="$(curl -fsSL "$API")"; else JSON="$(wget -qO- "$API")"; fi
  URL="$(printf '%s' "$JSON" | grep -o '"browser_download_url": *"[^"]*'"$ARCH"'\.AppImage"' | head -n1 | sed 's/.*"\(https[^"]*\)"/\1/')"
  [ -n "$URL" ] || die "No AppImage found in the latest release. Download one from https://github.com/$REPO/releases and run: ./install.sh <file>"
  say "Downloading $(basename "$URL")"
  fetch "$URL" "$TMP/game.AppImage"
fi

install -m 755 "$TMP/game.AppImage" "$DEST/$NAME.AppImage"

# Launcher: falls back to extract-and-run when FUSE is missing (some minimal distros)
cat > "$DEST/run.sh" <<RUN
#!/usr/bin/env bash
APPIMG="$DEST/$NAME.AppImage"
if [ -e /dev/fuse ] && { command -v fusermount >/dev/null 2>&1 || command -v fusermount3 >/dev/null 2>&1; }; then
  exec "\$APPIMG" "\$@"
fi
exec env APPIMAGE_EXTRACT_AND_RUN=1 "\$APPIMG" "\$@"
RUN
chmod 755 "$DEST/run.sh"
ln -sf "$DEST/run.sh" "$BIN/$APP"

# Icon: pull it out of the AppImage, or fall back to the one in the repo
ICON_OK=0
( cd "$TMP" && "$DEST/$NAME.AppImage" --appimage-extract '*.png' >/dev/null 2>&1 ) || true
for f in "$TMP"/squashfs-root/usr/share/icons/hicolor/256x256/apps/*.png "$TMP"/squashfs-root/*.png; do
  [ -f "$f" ] && { cp "$f" "$ICON"; ICON_OK=1; break; }
done
[ $ICON_OK = 1 ] || fetch "https://raw.githubusercontent.com/$REPO/main/electron/icon.png" "$ICON" 2>/dev/null || true

cat > "$DESKTOP" <<DESK
[Desktop Entry]
Type=Application
Name=$NAME
Comment=Survive the night. Play your cards. Beat the blind.
Exec=$DEST/run.sh %U
Icon=$APP
Terminal=false
Categories=Game;ActionGame;
Keywords=survivors;roguelite;cards;poker;pixel;
StartupWMClass=Heist Fever
DESK
chmod 644 "$DESKTOP"
need update-desktop-database && update-desktop-database "$DATA/applications" >/dev/null 2>&1 || true
need gtk-update-icon-cache && gtk-update-icon-cache -q "$DATA/icons/hicolor" >/dev/null 2>&1 || true

if [ $STEAM = 1 ]; then
  if need steamos-add-to-steam; then steamos-add-to-steam "$DESKTOP" && ok "Added to Steam."
  else say "Automatic Steam shortcut is only available on SteamOS/Bazzite. In Steam: Games → Add a Non-Steam Game → $NAME."; fi
fi

ok "$NAME installed!"
echo "   • Start it from your app menu, or run: $APP"
case ":$PATH:" in *":$BIN:"*) ;; *) echo "   • (Add ~/.local/bin to PATH to use the '$APP' command.)";; esac
echo "   • Game Mode: in Steam choose Games → Add a Non-Steam Game → $NAME"
echo "   • Update: run this installer again. Remove: ./install.sh --uninstall"
