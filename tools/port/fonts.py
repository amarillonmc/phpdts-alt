"""Optional development step: python tools/port/fonts.py (fonttools, brotli).
The distribution includes its CSS and WOFF2 outputs, never a Python runtime.
Only use the supplied OFL pixel faces; do not modify any other family.
"""
from pathlib import Path
from hashlib import sha256
from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.pens.recordingPen import RecordingPen
import sys

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'public' / 'shell' / 'pixel'
OUT.mkdir(exist_ok=True)
FONT = ROOT / 'public' / 'img' / 'assets' / 'font'


def ui_characters():
    used = set()
    for folder in ('resources/ui', 'resources/messages', 'resources/names', 'public/shell'):
        for file in (ROOT / folder).rglob('*'):
            if file.suffix in ('.js', '.css', '.json') and file.parent != OUT and 'client' not in file.parts:
                used.update(map(ord, file.read_text(encoding='utf-8')))
    return used


def consecutive(chars, gap=0):
    blocks = []
    for c in sorted(chars):
        if not blocks or c > blocks[-1][1] + 1 + gap:
            blocks.append([c, c])
        else:
            blocks[-1][1] = c
    return blocks


def ranges(groups):
    return ','.join(f'U+{a:X}-{b:X}' if b > a else f'U+{a:X}' for a, b in groups)


def make_font(file, size, kind, codes):
    font = TTFont(file, recalcTimestamp=False)
    options = subset.Options()
    options.name_IDs = ['*']
    options.name_languages = ['*']
    options.notdef_outline = True
    worker = subset.Subsetter(options)
    worker.populate(unicodes=codes)
    worker.subset(font)
    # Use a new family, full name, unique ID, CFF and PostScript names.
    # Preserve the upstream copyright, license and author attribution.
    family = f'Bay Bitmap {size} {kind}'
    ps_name = family.replace(' ', '-') + '-Regular'
    names = {1: family, 2: 'Regular', 3: ps_name, 4: family+' Regular',
             6: ps_name, 16: family, 17: 'Regular', 18: family, 21: family, 22: 'Regular'}
    for record in font['name'].names:
        value = names.get(record.nameID)
        if value is not None:
            record.string = value.encode(record.getEncoding())
    if 'CFF ' in font:
        cff = font['CFF '].cff
        cff.fontNames[0] = ps_name
        cff.topDictIndex[0].FullName = family + ' Regular'
        cff.topDictIndex[0].FamilyName = family
    font.flavor = 'woff2'
    from io import BytesIO
    out = BytesIO()
    font.save(out)
    data = out.getvalue()
    name = f'bay-{size}-{kind.lower()}-{sha256(data).hexdigest()[:12]}.woff2'
    (OUT / name).write_bytes(data)
    return name


def verify(file, slices):
    src = TTFont(file)
    cmap = src.getBestCmap()
    covered = set()
    original = src.getGlyphSet()
    paths = '--outlines' in sys.argv
    for name, assigned in slices:
        dst = TTFont(OUT / name)
        glyphs = dst.getGlyphSet()
        keys = dst.getBestCmap()
        assert set(keys) == assigned, name
        assert not covered.intersection(keys)
        covered.update(keys)
        assert not any('Fusion Pixel' in dst['name'].getDebugName(i) for i in [1, 4, 6])
        for attr in ('ascent', 'descent', 'lineGap'):
            assert getattr(src['hhea'], attr) == getattr(dst['hhea'], attr)
        for point, glyph in keys.items():
            assert src['hmtx'][cmap[point]] == dst['hmtx'][glyph], (name, point)
            if paths:
                a, b = RecordingPen(), RecordingPen()
                original[cmap[point]].draw(a)
                glyphs[glyph].draw(b)
                assert a.value == b.value, (name, point)
    assert covered == set(cmap), (file, len(covered), len(cmap))
    print(file.name, len(cmap), 'verified', 'outlines' if paths else 'widths', flush=True)


def main():
    # Keep English pages and the language selector in a small first slice.
    # The second covers all three shipped dictionaries; arbitrary user names
    # and future edits keep the original coverage through the last slice.
    basic = set(range(0x500)) | set(range(0x2000, 0x3040)) | set(range(0xff00, 0xfff0))
    basic.update(map(ord, '简体中文繁體'))
    ui = ui_characters() - basic
    compact = consecutive(ui, gap=1)
    common = {cp for lo, hi in compact for cp in range(lo, hi+1)} - basic
    # Share one CSS range list for all sizes to allow effective compression.
    extra = []
    prev = -1
    for start, end in consecutive(basic | common) + [[0x110000, 0x110000]]:
        if start > prev + 1:
            extra.append([prev+1, start-1])
        prev = end
    css = ['/* Bay Bitmap · SIL OFL 1.1 · licenses/img-assets-font-OFL.txt */']
    for size in (8, 10, 12):
        file = FONT / f'fusion-pixel-{size}px-proportional-zh_hans.woff2'
        all_codes = set(TTFont(file).getBestCmap())
        slices = []
        chunks = [('Text', basic, consecutive(basic)), ('UI', common, consecutive(common)),
                  ('Extra', all_codes-basic-common, extra)]
        for kind, requested, groups in chunks:
            assigned = requested & all_codes
            name = make_font(file, size, kind, assigned)
            slices.append((name, assigned))
            css.append("@font-face{font-family:'FusionPixel"+str(size)+"px';src:url('/shell/pixel/"+
                       name+"') format('woff2');font-display:swap;unicode-range:"+ranges(groups)+"}")
            print(name, len(assigned), (OUT / name).stat().st_size, flush=True)
        verify(file, slices)
    # Group equal ranges so even a 32 KiB gzip window reuses them.
    css = [css[0], *css[1::3], *css[2::3], *css[3::3]]
    (OUT / 'faces.css').write_text('\n'.join(css)+'\n', encoding='utf-8', newline='\n')


if __name__ == '__main__':
    main()
