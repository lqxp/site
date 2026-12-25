"""record.py COLS ROWS OUT SECS KEYS -- command...   Records what a command really writes on a terminal: [seconds, text] lines.
KEYS: "~words=text" types text, letter by letter, 0.9 s after these words are on the screen; "2=text" 2 s after the key before."""
import sys, os, pty, time, select, struct, fcntl, termios, json, signal
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from grid import Grid
i = sys.argv.index('--'); cols, rows, out, secs, keys = sys.argv[1:i]; cols, rows = int(cols), int(rows); cmd = sys.argv[i + 1:]
keys = [k.split('=', 1) for k in keys.split(';') if k]
env = {'PATH': os.environ['PATH'], 'HOME': os.environ.get('RECHOME', os.environ['HOME']), 'TERM': 'xterm-256color', 'COLORTERM': 'truecolor', 'LANG': 'C.UTF-8', 'RUST_LOG': 'error', 'QXP_LANG': os.environ['QXP_LANG']}
pid, m = pty.fork()
if not pid:
    os.environ.clear(); os.environ.update(env); time.sleep(.2); os.execvp(cmd[0], cmd)
fcntl.ioctl(m, termios.TIOCSWINSZ, struct.pack('HHHH', rows, cols, 0, 0))
g = Grid(cols, rows); log = []; t0 = time.time(); typing = []; at = None; last = t0; buf = b''
while time.time() - t0 < float(secs):
    now = time.time()
    if select.select([m], [], [], .004)[0]:
        try: data = os.read(m, 1 << 16)
        except OSError: break
        if not data: break
        # The answers of an ordinary terminal with a dark background.
        if b'\x1b]11;?' in data: os.write(m, b'\x1b]11;rgb:1111/1313/1818\x1b\\')
        if b'\x1b[c' in data or b'\x1b[0c' in data: os.write(m, b'\x1b[?62;22c')
        buf += data
        try: s = buf.decode(); buf = b''
        except UnicodeDecodeError as e: s = buf[:e.start].decode(); buf = buf[e.start:]
        log.append([round(now - t0, 3), s]); g.feed(s)
    if typing:
        if now >= typing[0][0]: os.write(m, typing.pop(0)[1].encode()); last = now
    elif keys:
        want, text = keys[0]; text = text.encode().decode('unicode_escape')
        if want[0] == '~':
            if at is None and want[1:] in ' '.join(g.text().split()): at = now + .9
        elif at is None: at = last + float(want)
        if at is not None and now >= at: typing = [[now + n * .085, c] for n, c in enumerate(text)]; keys.pop(0); at = None; last = now
code = None
try:
    p, st = os.waitpid(pid, os.WNOHANG)
    if not p: os.kill(pid, signal.SIGTERM); p, st = os.waitpid(pid, 0)
    code = os.waitstatus_to_exitcode(st)
except ChildProcessError: pass
json.dump({'cols': cols, 'rows': rows, 'command': cmd, 'code': code, 'log': log}, open(out, 'w'), ensure_ascii=False)
print(out, 'exit', code, 'keys left', keys, 'bytes', sum(len(s) for _, s in log), 'last', log and log[-1][0]); print(g.text())
