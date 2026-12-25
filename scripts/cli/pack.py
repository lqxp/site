"""pack.py FILE.json OUT.json [FPS]   The cells of a recording, picture by picture, as differences.
{cols, rows, colours, frames: [[seconds, [place, ink, ground, style, text], …]]}; a run of cells of one look is one entry."""
import sys, json, gzip
from grid import Grid
def pack(rec, fps=30, start=None, end=None):
    g = Grid(rec['cols'], rec['rows']); colours = ['']; index = {None: 0}; frames = []; prev = [[(' ', None, None, 0)] * g.c for _ in range(g.r)]
    def col(c):
        if c not in index: index[c] = len(colours); colours.append(c)
        return index[c]
    def shot(t):
        nonlocal prev
        ops = []
        for y, row in enumerate(g.g):
            x = 0
            while x < g.c:
                if row[x] == prev[y][x]: x += 1; continue
                a = x; look = row[x][1:]; s = ''
                while x < g.c and row[x][1:] == look and row[x] != prev[y][x]: s += row[x][0]; x += 1
                ops.append([y * g.c + a, col(look[0]), col(look[1]), look[2], s])
        if ops: frames.append([round(t, 2)] + ops); prev = [list(r) for r in g.g]
    due = None; log = rec['log']
    for n, (t, s) in enumerate(log):
        g.feed(s)
        nxt = log[n + 1][0] if n + 1 < len(log) else 1e9
        if g.sync: continue
        if due is None or t >= due or nxt - t > 1.5 / fps: shot(t); due = t + .9 / fps
    if g.odd: print('ODD', g.odd)
    return {'cols': g.c, 'rows': g.r, 'colours': colours, 'frames': frames}, g
if __name__ == '__main__':
    d, g = pack(json.load(open(sys.argv[1])), float(sys.argv[3]) if len(sys.argv) > 3 else 30)
    s = json.dumps(d, ensure_ascii=False, separators=(',', ':')); open(sys.argv[2], 'w').write(s)
    print(sys.argv[1], 'frames', len(d['frames']), 'colours', len(d['colours']), 'kB', len(s) // 1000, 'gz', len(gzip.compress(s.encode())) // 1000, 'chars', ''.join(sorted({c for f in d['frames'] for o in f[1:] for c in o[4] if ord(c) > 0x2000})))
