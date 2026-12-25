"""films.py QXP FOLDER   Records qxp setup, doctor and backup as a person runs them, in two languages and two sizes.
Real keys, a real server and a real database, all thrown away at the end. Needs PostgreSQL (QXP_TEST_POSTGRES_URL) and Linux."""
import os,sys,subprocess,json,re,time,shutil,socket
HERE=os.path.dirname(os.path.abspath(__file__));BIN=os.path.abspath(sys.argv[1]);OUT=os.path.abspath(sys.argv[2]);os.makedirs(OUT,exist_ok=True)
from urllib.parse import urlsplit
ADMIN=os.environ['QXP_TEST_POSTGRES_URL'];u=urlsplit(ADMIN);TAG='film'+os.urandom(5).hex();H='/tmp/qxchat';os.mkdir(H)
os.makedirs(H+'/bin');os.symlink(BIN,H+'/bin/qxp');os.environ['PATH']=H+'/bin:'+os.environ['PATH']
def run(*a,cwd=H):return subprocess.run(['qxp',*a],env={**os.environ,'NO_COLOR':'1','RUST_LOG':'error','QXP_LANG':'en'},cwd=cwd,capture_output=True,text=True,stdin=subprocess.DEVNULL)
def sql(q,db='postgres'):return subprocess.run(['psql','-X','-A','-t','-h',u.hostname,'-p',str(u.port),'-U',u.username,'-d',db,'-c',q],env={**os.environ,'PGPASSWORD':u.password or ''},capture_output=True,text=True).stdout.strip()
SIZES={'pc':(100,30),'phone':(44,32)}
def film(name,lang,size,cwd,secs,keys):
    c,r=SIZES[size];out=f'{OUT}/{name}-{lang}-{size}.json'
    p=subprocess.run([sys.executable,HERE+'/record.py',str(c),str(r),out,str(secs),keys,'--','unshare','-r','--uts','sh','-c','hostname vps-01; exec qxp'],cwd=cwd,env={**os.environ,'QXP_LANG':lang,'RECHOME':H},capture_output=True,text=True);print(p.stdout,p.stderr[-600:],flush=True)
srv=None
try:
    d=H+'/a';os.makedirs(d+'/witness')
    r=run('setup','--dir',H+'/s0','--domain','chat.example.org','--yes');assert r.returncode==0,r.stderr
    shutil.copytree(H+'/s0/data/planes/keys',d+'/keys')
    r=run('db-init','--admin-url',ADMIN,'--database',TAG,'--password-dir',d+'/pw','--role-prefix',TAG);assert r.returncode==0,r.stderr
    urls=re.sub(r'<([^>]*)>',lambda m:open(m[1]).read().strip(),r.stdout)
    pub=[l for l in open(H+'/s0/data/planes/planes.toml') if l.startswith(('admin_keys','first_reg','vitrine_log_key'))]
    open(d+'/planes.toml','w').write(f'key_dir = "{d}/keys"\nwitness_state_dir = "{d}/witness"\nvitrine_url = "http://127.0.0.1:18091"\nissuer = "guichet.chat.example.org"\norigin = "poste.chat.example.org"\n'+''.join(pub)+urls);os.chmod(d+'/planes.toml',0o600)
    srv=subprocess.Popen(['qxp','serve','--config',d+'/planes.toml','--listen','127.0.0.1:18090','--vitrine-listen','127.0.0.1:18091','--admin-listen','127.0.0.1:18092'],env={**os.environ,'RUST_LOG':'info'},stdin=subprocess.DEVNULL,stdout=open(H+'/serve.log','w'),stderr=subprocess.STDOUT)
    for _ in range(90):
        time.sleep(1)
        try:socket.create_connection(('127.0.0.1',18090),1).close();break
        except OSError:pass
    time.sleep(3);print('server',srv.poll(),open(H+'/serve.log').read()[-500:],flush=True)
    for lang in('fr','en'):
        quit,dom,folder,name=('quitter','domaine','Quel dossier','sauvegardes') if lang=='fr' else ('quit','Domain name','Which folder','backups')
        for size in SIZES:
            w=f'{H}/{lang}-{size}';os.mkdir(w);film('setup',lang,size,w,24,f'~{quit}=\\r;~{dom}=chat.example.org;0.5=\\r;2.2=\\r;2.2=\\r')
            w=f'{d}/{lang}-{size}';os.mkdir(w);os.symlink(d+'/planes.toml',w+'/planes.toml')
            film('doctor',lang,size,w,17,f'~{quit}=2;0.6=\\r')
            film('backup',lang,size,w,21,f'~{quit}=3;0.6=\\r;~{folder}={name};0.5=\\r')
finally:
    if srv and srv.poll() is None:srv.terminate();srv.wait()
    sql(f'DROP DATABASE IF EXISTS {TAG} WITH (FORCE)')
    for r in('guichet','poste','vitrine'):sql(f'DROP ROLE IF EXISTS {TAG}_{r}')
    shutil.rmtree(H,ignore_errors=True)
