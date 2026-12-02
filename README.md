# Cień Wróżki

Skradankowy roguelite w pixel arcie w stylu NES. Odwrócona arena: strażnicy polują, a ty nie walczysz — kradniesz.
Przemykaj w mroku, okradaj strażników z sakiewek, gaś pochodnie, buduj łańcuch łupów i wracaj do kryjówki przed świtem.
Między nocami rozwijasz złodzieja: gadżety, przedmioty, talizmany i konstelacje. Dwanaście nocy, jeden świt.

## Zagraj
- **W przeglądarce:** otwórz `docs/index.html` (działa offline, jeden plik).
- **Jako program:** zakładka *Actions* → *Zbuduj grę (Windows .exe + Linux AppImage)* → *Run workflow*. Gotowe pliki pobierzesz z artefaktów: `cien-wrozki-windows` (.exe) i `cien-wrozki-linux` (.AppImage). Workflow uruchamia się też po wypchnięciu tagu `v*`.

## Bazzite (i SteamOS / Steam Deck)
Gra działa na Bazzite jako AppImage — nic nie instalujesz w systemie, więc pasuje do niezmiennego (atomic) systemu.

**Pulpit (KDE/GNOME):**
1. Pobierz `Cien-Wrozki-…-x86_64.AppImage` z artefaktu `cien-wrozki-linux`.
2. Nadaj prawo uruchamiania: prawy klik → *Właściwości* → *Uprawnienia* → *Wykonywalny*, albo w terminalu `chmod +x Cien-Wrozki-*.AppImage`.
3. Uruchom dwuklikiem. Opcjonalnie dodaj do menu aplikacji przez **Gear Lever** (dostępny w Bazzite przez Bazaar/Flathub).

**Tryb gry Steam (Game Mode):**
1. Na pulpicie otwórz Steam → *Gry* → *Dodaj grę spoza Steam* → wskaż plik AppImage.
2. Przełącz się do trybu gry — gra startuje od razu na pełnym ekranie (wykrywa gamescope/Steam).
3. Sterowanie padem działa od razu (układ Xbox: A — skok, X — cios, B/spust — skradanie, Start — pauza; krzyżak i A w menu). Kursor myszy chowa się podczas gry.

Własne uruchamianie na pełnym ekranie poza trybem gry: dodaj opcję `--fullscreen` (we właściwościach skrótu w Steam: *Opcje uruchamiania*).

## Najważniejsze mechaniki
- **Skradanie:** światło i cień (klejnot widoczności), hałas kroków (żwir głośny, mech i dywany ciche), stożki wzroku, podejrzliwość i pościg.
- **Kradzież:** sakiewki zza pleców strażników, skrzynie z zamkami, klejnoty w blasku pochodni.
- **Łańcuch łupów:** worek (żetony) × mnożnik — wnosisz go do kryjówki; wykrycie zrywa łańcuch.
- **Rozwój między nocami:** awanse, sklep z gadżetami (łączenie poziomów), przedmioty, talizmany (5 miejsc), konstelacje, klątwy co trzecią noc.
- **Żywy świat:** strażnicy z życiem i dymkami (rozmowy, drzemki, potknięcia), szczury, kot, ćmy, ptaki, nietoperze, żaby.
- **Finał:** noc 12 — ukradnij Inkwizytorowi Serce Świtu i ucieknij.

## Sterowanie
| Akcja | Klawiatura | Pad |
|---|---|---|
| Ruch | WASD / strzałki | lewa gałka, krzyżak |
| Skradanie | Shift (trzymaj) lub C | B / spust |
| Skok | Spacja | A |
| Cios | E | X |
| Pauza | P / Esc | Start |
| Pełny ekran · cisza · filtr NES | F · M · N | — |

Na ekranach dotykowych: lewa część ekranu to drążek, przyciski po prawej.

## Budowanie
Wymagany Python 3. Po zmianach w `src/`:
```
python build.py
```
Powstają `docs/index.html` i `electron/index.html`.

Lokalnie jako program (wymagany Node.js 18+):
```
cd electron
npm install
npm start        # okno gry
npm run dist        # przenośny .exe w electron/release/
npm run dist:linux  # AppImage w electron/release/ (budować na Linuksie)
```

## Struktura
| Plik | Zawartość |
|---|---|
| `src/data.js` | balans i zawartość: postacie, gadżety, przedmioty, talizmany, konstelacje, klątwy |
| `src/gfx_*.js` | proceduralny pixel art: sprite'y, kafle, ikony |
| `src/audio.js` | chiptune w stylu NES: sekwencer, utwory, efekty |
| `src/render.js` | renderowanie w rozdzielczości konsolowej, paleta NES, światło |
| `src/game.js` | logika: poziomy, AI strażników, gadżety, zwierzęta |
| `src/ui.js` | menu, sklep, przepływ gry |
| `tools/mkfont.py` | generator pikselowego fontu z polskimi znakami (fontTools) |
