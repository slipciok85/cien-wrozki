# Składa grę w jeden plik HTML (offline: font, grafika i muzyka są wbudowane).
# Wynik: docs/index.html (GitHub Pages) oraz electron/index.html (wersja .exe).
import os, shutil
d = os.path.dirname(os.path.abspath(__file__))
src = lambda f: open(os.path.join(d, 'src', f), encoding='utf-8').read()
css = src('style.css').replace('__FONT__', src('font.b64').strip())
order = ['data.js', 'gfx_util.js', 'gfx_icons.js', 'gfx_sprites.js', 'audio.js', 'render.js', 'game.js', 'ui.js']
js = '\n'.join(src(f) for f in order)
html = src('template.html').replace('__CSS__', css).replace('__JS__', js)
for out in ['docs', 'electron']:
    os.makedirs(os.path.join(d, out), exist_ok=True)
    open(os.path.join(d, out, 'index.html'), 'w', encoding='utf-8').write(html)
print('Zbudowano:', len(html), 'bajtów')
