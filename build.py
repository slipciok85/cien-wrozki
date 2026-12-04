# Bundles the game into a single HTML file (offline: font, graphics and music are embedded).
# Output: docs/index.html (GitHub Pages) and electron/index.html (desktop build).
import os, shutil
d = os.path.dirname(os.path.abspath(__file__))
src = lambda f: open(os.path.join(d, 'src', f), encoding='utf-8').read()
css = src('style.css').replace('__FONT__', src('font.b64').strip())
order = ['data.js', 'gfx_util.js', 'gfx_icons.js', 'gfx_sprites.js', 'units.js','rig.js', 'audio.js', 'parallax.js','render.js', 'game.js', 'story.js', 'world.js', 'player.js', 'meta.js', 'i18n.js', 'i18n_pl.js', 'heist.js', 'extras.js', 'city.js', 'fx.js', 'art.js', 'polish.js', 'guide.js', 'guild.js', 'flora.js','foliage.js','hill.js', 'streets.js', 'under.js', 'fantasy.js', 'foes.js','physics.js', 'interior.js', 'saga.js','duel.js','ace.js','voice.js', 'humor.js','look.js','craft.js','scale.js','more.js', 'ui.js']
js = '\n'.join(src(f) for f in order)
html = src('template.html').replace('__CSS__', css).replace('__JS__', js)
for out in ['docs', 'electron']:
    os.makedirs(os.path.join(d, out), exist_ok=True)
    open(os.path.join(d, out, 'index.html'), 'w', encoding='utf-8').write(html)
print('Built:', len(html), 'bytes')
