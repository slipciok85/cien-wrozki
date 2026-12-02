# Cień Wróżki

Skradankowy roguelite w pixel arcie w stylu NES. Odwrócona arena: strażnicy polują, a ty nie walczysz — kradniesz.
Przemykaj w mroku, okradaj strażników z sakiewek, gaś pochodnie, buduj łańcuch łupów i wracaj do kryjówki przed świtem.
Między nocami rozwijasz złodzieja: gadżety, przedmioty, talizmany i konstelacje. Dwanaście nocy, jeden świt.

## Zagraj
- **W przeglądarce:** otwórz `docs/index.html` (działa offline, jeden plik).
- **Jako program (.exe):** zakładka *Actions* → *Zbuduj .exe (Windows)* → *Run workflow*; gotowy plik pobierzesz z artefaktów. Workflow uruchamia się też po wypchnięciu tagu `v*`.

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
npm run dist     # przenośny .exe w electron/release/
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
