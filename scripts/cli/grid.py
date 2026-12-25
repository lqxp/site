"""A small terminal: the cells the real bytes leave. Only what qxp writes; anything else stops the program."""
import re
A16 = {30: '#1b1e24', 31: '#c01c28', 32: '#26a269', 33: '#a2734c', 34: '#12488b', 35: '#a347ba', 36: '#2aa1b3', 37: '#d0cfcc', 90: '#5e5c64', 91: '#f66151', 92: '#33d17a', 93: '#e9ad0c', 94: '#2a7bde', 95: '#c061cb', 96: '#33c7de', 97: '#ffffff'}
def c256(n):
    if n < 16: return list(A16.values())[n]
    if n >= 232: return '#%02x%02x%02x' % ((8 + 10 * (n - 232),) * 3)
    n -= 16; s = [0, 95, 135, 175, 215, 255]; return '#%02x%02x%02x' % (s[n // 36], s[n // 6 % 6], s[n % 6])
tok = re.compile(r'\x1b\[([?0-9;>=]*)( ?[A-Za-z@])|\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)|\x1bP.*?\x1b\\|\x1b[78=>]|([\r\n\b\x07])|([^\x1b])', re.S)
E0 = (' ', None, None, 0)
class Grid:
    def __init__(s, cols, rows):
        s.c, s.r = cols, rows; s.main = s.blank(); s.g = s.main; s.x = s.y = 0; s.pen(); s.alt = False; s.cursor = True; s.rest = ''; s.saved = (0, 0); s.odd = set(); s.sync = False
    def blank(s): return [[E0] * s.c for _ in range(s.r)]
    def pen(s): s.f = s.b = None; s.st = 0  # 1 bold, 2 faint
    def down(s):
        if s.y == s.r - 1: s.g.pop(0); s.g.append([E0] * s.c)
        else: s.y += 1
    def feed(s, t):
        t = s.rest + t; pos = 0
        while pos < len(t):
            m = tok.match(t, pos)
            if not m: break
            pos = m.end(); a, c, k, ch = m.groups()
            if ch:
                if s.x >= s.c: s.x = 0; s.down()
                s.g[s.y][s.x] = (ch, s.f, s.b, s.st); s.x += 1
            elif k == '\r': s.x = 0
            elif k == '\n': s.down()
            elif k == '\b': s.x = max(0, s.x - 1)
            elif c: s.csi(a, c)
        s.rest = t[pos:]
        if len(s.rest) > 9999: raise SystemExit('unknown sequence ' + repr(s.rest[:40]))
    def csi(s, a, c):
        if a[:1] in ('?', '>', '='):
            on = c == 'h'
            if a == '?1049':
                if on: s.saved = (s.x, s.y); s.g = s.blank(); s.alt = True
                else: s.g = s.main; s.x, s.y = s.saved; s.alt = False
            elif a == '?25': s.cursor = on
            elif a == '?2026': s.sync = on
            return
        v = [int(q or 0) for q in a.split(';')]; n = v[0] or 1
        if c in 'Hf': s.y = min(n, s.r) - 1; s.x = min((v[1] if len(v) > 1 else 1) or 1, s.c) - 1
        elif c == 'A': s.y = max(0, s.y - n)
        elif c == 'B': s.y = min(s.r - 1, s.y + n)
        elif c == 'C': s.x = min(s.c - 1, s.x + n)
        elif c == 'D': s.x = max(0, s.x - n)
        elif c == 'G': s.x = n - 1
        elif c == 'J':
            if v[0] == 0:
                s.g[s.y][s.x:] = [E0] * (s.c - s.x)
                for y in range(s.y + 1, s.r): s.g[y] = [E0] * s.c
            else:
                for y in range(s.r): s.g[y] = [E0] * s.c
        elif c == 'K':
            if v[0] == 0: s.g[s.y][s.x:] = [(' ', None, s.b, 0)] * (s.c - s.x)
            elif v[0] == 2: s.g[s.y] = [E0] * s.c
        elif c == 'm':
            i = 0
            while i < len(v):
                n = v[i]
                if n == 0: s.pen()
                elif n == 1: s.st |= 1
                elif n == 2: s.st |= 2
                elif n == 22: s.st = 0
                elif n == 39: s.f = None
                elif n == 49: s.b = None
                elif n in (38, 48):
                    if v[i + 1] == 2: k = '#%02x%02x%02x' % tuple(v[i + 2:i + 5]); i += 4
                    else: k = c256(v[i + 2]); i += 2
                    if n == 38: s.f = k
                    else: s.b = k
                elif n in A16: s.f = A16[n]
                elif n - 10 in A16: s.b = A16[n - 10]
                else: s.odd.add(('m', n))
                i += 1
        elif c not in 'cnqtu': s.odd.add((a, c))
    def text(s): return '\n'.join(''.join(k[0] for k in r).rstrip() for r in s.g)
