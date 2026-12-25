"""site.py FOLDER   Packs the films of films.py into the site: public/cli and app/utils/cli-screens.json."""
import json, sys, gzip, glob, os
from pack import pack
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); os.makedirs(S + '/public/cli', exist_ok=True); last = {}
Q = {'▖': 4, '▗': 8, '▘': 1, '▙': 13, '▚': 9, '▛': 7, '▜': 11, '▝': 2, '▞': 6, '▟': 14, '▀': 3, '▐': 10}
for c in ('setup', 'doctor', 'backup'):
    for l in ('fr', 'en'):
        for z in ('pc', 'phone'):
            f = glob.glob(f'{sys.argv[1]}/**/{c}-{l}-{z}.json', recursive=True)[0]; rec = json.load(open(f)); d, g = pack(rec, 20)
            t0 = d['frames'][0][0]
            for fr in d['frames']: fr[0] = round(fr[0] - t0, 2)
            s = json.dumps(d, ensure_ascii=False, separators=(',', ':')); open(f'{S}/public/cli/{c}-{l}-{z}.json', 'w').write(s)
            rows = []; paths = {}
            def rect(colour, x, y, w, h): paths.setdefault(colour, []).append(f'M{x:g} {y:g}h{w:g}v{h:g}h-{w:g}z')
            for y, r in enumerate(g.g):
                runs = []
                for x, (ch, fg, bg, st) in enumerate(r):
                    # The cube goes in a picture under the text: a unit is a cell's width, a cell is two high.
                    if bg: rect(bg, x, 2 * y, 1, 2)
                    if ch in '▁▂▃▄▅▆▇█': n = '▁▂▃▄▅▆▇█'.index(ch) + 1; rect(fg, x, 2 * y + 2 - n / 4, 1, n / 4); ch = ' '
                    elif ch in '▏▎▍▌▋▊▉': rect(fg, x, 2 * y, ('▏▎▍▌▋▊▉'.index(ch) + 1) / 8, 2); ch = ' '
                    elif ch in Q:
                        for i in range(4):
                            if Q[ch] >> i & 1: rect(fg, x + i % 2 / 2, 2 * y + i // 2, .5, 1)
                        ch = ' '
                    if ch == ' ' and runs: fg, st = runs[-1][1] or None, runs[-1][2]
                    if runs and runs[-1][1:] == [fg or '', st]: runs[-1][0] += ch
                    else: runs.append([ch, fg or '', st])
                if runs and not runs[-1][0].strip(): runs.pop()
                elif runs: runs[-1][0] = runs[-1][0].rstrip()
                rows.append(runs)
            if paths: open(f'{S}/public/cli/{c}-{l}-{z}.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {g.c} {2 * g.r}" shape-rendering="crispEdges">' + ''.join(f'<path fill="{k}" d="{"".join(v)}"/>' for k, v in paths.items()) + '</svg>')
            last.setdefault(c, {}).setdefault(l, {})[z] = rows
            print(c, l, z, 'frames', len(d['frames']), 'secs', d['frames'][-1][0], 'kB', len(s) // 1000, 'gz', len(gzip.compress(s.encode())) // 1000, sorted({ch for r in rows for run in r for ch in run[0] if ord(ch) > 0x17f}))
json.dump(last, open(S + '/app/utils/cli-screens.json', 'w'), ensure_ascii=False, separators=(',', ':'))
