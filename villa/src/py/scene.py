import sys;sys.path.insert(0,'/home/claude/ev/py')
import numpy as np, ctypes as C, math, cv2
import house as H
from geo import lin
SUN=np.array([[.86,.34,.36],[.38,.80,.50],[-.80,.30,.50]],np.float32);SUN/=np.linalg.norm(SUN,axis=1,keepdims=True)
class V3(C.Structure): _fields_=[('x',C.c_float),('y',C.c_float),('z',C.c_float)]
class Lt(C.Structure): _fields_=[('t',C.c_int),('g',C.c_int),('p',C.c_float*3),('r',C.c_float),('d',C.c_float*3),('ci',C.c_float),('co',C.c_float),('u',C.c_float*3),('w',C.c_float*3),('I',C.c_float)]
lib=C.CDLL('/home/claude/ev/c/libtrace.so');fp=lambda a:a.ctypes.data_as(C.c_void_p)
def lights():
    A=(Lt*len(H.lights))()
    for a,l in zip(A,H.lights):
        a.t=dict(sphere=0,spot=1,rect=2)[l['t']];a.g=l['g'];a.p[:]=[float(x) for x in l['p']];a.I=l['I'];a.r=l.get('r',0)
        if 'd' in l:a.d[:]=[float(x) for x in l['d']]
        if a.t==1:a.ci=l['ci'];a.co=l['co']
        if a.t==2:a.u[:]=[float(x) for x in l['u']];a.w[:]=[float(x) for x in l['v']]
    return A
def assemble(skip=lambda m:False):
    P=[];N=[];U=[];F=[];al=[];lf=[];pi=[];o=0
    for k,p in enumerate(H.parts):
        m=p['mat']
        if skip(m): continue
        P.append(p['pos']);N.append(p['nrm']);U.append(p['uv']);F.append(p['idx']+o);o+=len(p['pos']);n=len(p['idx'])
        a=m.alb if p['vt'] is None else m.alb*float((lin(p['vt']).mean(0)*[.3,.59,.11]).sum())
        al.append(np.full(n,min(a,.85)));lf.append(np.full(n,m.layer if getattr(m,'leaf',False) else -1));pi.append(np.full(n,k))
    return [np.concatenate(P).astype(np.float32).copy(),np.concatenate(N).astype(np.float32).copy(),np.concatenate(U).astype(np.float32).copy(),np.concatenate(F).astype(np.uint32).copy(),np.concatenate(al).astype(np.float32),np.concatenate(lf).astype(np.int8),np.concatenate(pi)]
import glob
TEX={}
for f in sorted(glob.glob('/home/claude/ev/out/tex/*.png')): TEX[int(f.split('/')[-1][:2])]=cv2.cvtColor(cv2.imread(f,-1),cv2.COLOR_BGRA2RGBA) if cv2.imread(f,-1).shape[2]==4 else np.dstack([cv2.imread(f)[...,::-1],np.full((512,512),255,np.uint8)])
ATL=np.zeros((25,128,128),np.uint8)
for k,t in TEX.items(): ATL[k]=cv2.resize(t[...,3],(128,128),interpolation=cv2.INTER_AREA)
_keep=[]
def setup(skip):
    G=assemble(skip);L=lights();_keep.append((G,L))
    lib.setup(len(G[0]),fp(G[0]),fp(G[1]),fp(G[2]),len(G[3]),fp(G[3]),fp(G[4]),fp(G[5]),fp(ATL),len(H.lights),L,fp(SUN));return G
def aces(x):
    a=np.array([[.59719,.35458,.04823],[.07600,.90834,.01566],[.02840,.13383,.83777]]);b=np.array([[1.60475,-.53108,-.07367],[-.10208,1.10813,-.00605],[-.00327,-.07276,1.07602]]);v=x@a.T;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081);return np.clip(v@b.T,0,1)
