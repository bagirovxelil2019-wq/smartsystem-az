import sys;sys.path.insert(0,'/home/claude/ev/py')
from geo import *
rng=np.random.default_rng(5)
SKY,AM,NOON,PM,LIV,KIT,BED,STU,FAC,GAR,POOL,TV=range(12);CITY=12
lights=[];sprites=[];spots=[]   # sprites: (pos,group,size)
def sph(g,p,r,I,spr=0,noself=True): lights.append(dict(t='sphere',g=g,p=p,r=r,I=I));spr and sprites.append((*p,g,spr))
def spot(g,p,d,ci,co,I,spr=0): d=np.array(d,float);d/=np.linalg.norm(d);lights.append(dict(t='spot',g=g,p=p,d=d.tolist(),ci=math.cos(math.radians(ci)),co=math.cos(math.radians(co)),I=I));spr and sprites.append((*p,g,spr))
def area(g,c,u,v,n,I): lights.append(dict(t='rect',g=g,p=c,u=u,v=v,d=n,I=I))
ST=M('stone',gloss=.10);STs=ST(tint=(.96,.95,.93));COP=M('plaster',(.93,.88,.80),gloss=.15)
PL=M('plaster',(1.,.985,.96),gloss=.08,dens=1.15);CEIL=M('plaster',(1.03,1.02,1.),gloss=.05,dens=.9)
PAV=M('paving',(1.05,1.03,1.),gloss=.25);TIM=M('batten',gloss=.25);TIMh=TIM(rot=1);OAK=M('oak',gloss=.3);WAL=M('oak',(.60,.46,.36),gloss=.3)
PARQ=M('parquet',gloss=.45,dens=1.25);BRZ=M('white',(.17,.135,.10),gloss=.55,cls='LM');BRV=BRZ(cls='VL');MAR=M('marble',gloss=.6);MARD=M('marble',(.30,.27,.24),gloss=.6)
LIN=M('linen');LINw=M('linen',(1.08,1.07,1.05));WOOL=M('wool');BLK=M('white',(.06,.06,.065),gloss=.5)
V=lambda m,**k:m(cls='VL',**k)
F0=.15;CX=[-4.4,-2.2,0,2.2,4.4]
SMALL=[]
def grpart(b,x,y,z,yaw=0.):
    for q in parts[b:]: q['pos']=(roty(q['pos'],yaw)+np.array([x,y,z])).astype(np.float32);q['nrm']=roty(q['nrm'],yaw).astype(np.float32)
BC=[(.62,.20,.14),(.16,.27,.36),(.86,.80,.68),(.30,.36,.26),(.78,.55,.25),(.20,.18,.18),(.55,.62,.62),(.90,.88,.84)]
def shelf(x,y,z,w,h,yaw,seed,d=.30):
    r=np.random.default_rng(seed);b=len(parts);n=max(3,int(h/.42));W_=V(WAL)
    for a in(-1,1): cbox(a*(w/2-.015),0,d/2,.03,h,d,W_)
    cbox(0,0,.01,w,h,.02,V(WAL(tint=(.46,.35,.28))))
    for k in range(n+1): cbox(0,k*(h-.03)/n,d/2,w-.03,.03,d,W_)
    for k in range(n):
        u=-w/2+.06;y0=k*(h-.03)/n+.03;H_=(h-.03)/n-.05
        while u<w/2-.12:
            if r.random()<.17:
                c=BC[r.integers(0,8)];lathe(u+.09,y0,d*.55,[(0,0),(.05,0),(.075,.07),(.05,.14),(.03,.17),(.0,.17)],M('white',c,gloss=.3,cls='VL'),12);u+=.24+r.random()*.12
            else:
                for q in range(r.integers(3,8)):
                    t=r.uniform(.022,.048);hh=H_*r.uniform(.62,.94)
                    if u+t>w/2-.05: break
                    cbox(u+t/2,y0,d*.52,t*.94,hh,d*.62,M('white',BC[r.integers(0,8)],cls='VL',gloss=.12));u+=t
                u+=r.random()*.10+.02
    grpart(b,x,y,z,yaw)
def panel(x,y,z,nx,nz,w=.17,h=.115):   # divar paneli
    b=len(parts);cbox(0,0,.009,w+.018,h+.018,.018,M('white',(.03,.03,.035),gloss=.8,cls='VL'));cbox(0,.009,.0195,w,h,.003,M('white',(1,1,1),em=15,ems=1.,cls='VL'))
    grpart(b,x,y,z,math.atan2(nx,nz))
def cctv(x,y,z,dx,dz,w=0):   # musahide kamerasi
    b=len(parts);WB=M('white',(.93,.93,.92),gloss=.45,cls='VL');cbox(0,-.045,.16,.085,.085,.22,WB,.012);cbox(0,-.036,.275,.066,.066,.012,M('white',(.02,.02,.025),gloss=.9,cls='VL'));cbox(0,.04,.16,.11,.012,.27,WB);tube([(0,0,.10),(0,0,-.02)],.014,WB,6);lathe(.022,-.03,.283,[(0,0),(.006,0),(.006,.01),(0,.01)],M('white',(1,.05,.03),em=14,ems=.0,cls='VL'),6)
    grpart(b,x,y,z,math.atan2(dx,dz))
def vase(x,y,z,s=1.):
    lathe(x,y,z,[(0,0),(.055*s,0),(.085*s,.05*s),(.098*s,.11*s),(.080*s,.17*s),(.045*s,.215*s),(.042*s,.24*s),(.055*s,.26*s),(.045*s,.26*s),(.035*s,.22*s)],M('white',(.90,.88,.83),gloss=.35,cls='VL'),22)
# ================= torpaq =================
pool=rect(-1.9,1.9,.6,12.4)
W_=rect(-11,-5.5,-4,6.5);E_=rect(5.5,11,-4,7);MN=rect(-11,11,-12,-4);LG=rect(-5.5,5.5,-4,-1.55)
houseF=unary_union([W_,E_,MN,LG])
court=rect(-5.5,5.5,-1.55,13.2);drive=rect(5.75,10.75,7,18.6);path=rect(-1.1,1.1,13.2,18.6)
rim=pool.buffer(.45,join_style=2).difference(pool)
steps_=[rect(-9.6,-5.5,8.6+i*1.05,9.35+i*1.05) for i in range(1)]
patio=rect(-11.6,-5.5,6.5,8.2)
pavA=unary_union([court,path,patio]).difference(unary_union([pool.buffer(.45,join_style=2)]))
plot=rect(-17.6,17.6,-16.6,18.6)
gravel=unary_union([rect(-13.2,-11,-12.6,8.2),rect(11,13.2,-12.6,7.6),rect(-13.2,13.2,-14.,-12)]).difference(houseF)
lawn=plot.difference(unary_union([houseF,pavA,pool.buffer(.45,join_style=2),drive,gravel]))
def ground(p,m,y=0.): V_,F_=tri2d(p);P=emb(V_,'y',y);N=np.tile([0,1,0],(len(P),1));add(P,N,buv(P,[0,1,0],m),fix(P,F_,N),m)
ground(pavA,PAV(dens=.75));ground(drive,M('paving',(.80,.79,.78),gloss=.2,dens=.5,scale=1.6));ground(lawn,M('lawn',dens=.42));ground(gravel,M('gravel',dens=.42))
extrude(rim,'y',-.12,.05,ST(layer='plaster',tint=(.97,.93,.86),dens=.8,gloss=.35),caps='1')
# hovuz canagi
wl=M('mosaic',gloss=.5,dens=.55)
for a in((-1.9,1.9,.6,.6,(0,0,1)),(-1.9,1.9,12.4,12.4,(0,0,-1)),(-1.9,-1.9,.6,12.4,(1,0,0)),(1.9,1.9,.6,12.4,(-1,0,0))):
    x0,x1,z0,z1,n=a;P=np.array([(x0,-1.4,z0),(x1,-1.4,z1),(x1,-.0,z1),(x0,-.0,z0)],float);N=np.tile(n,(4,1));add(P,N,buv(P,np.array(n),wl),fix(P,[[0,1,2],[0,2,3]],N),wl)
ground(pool,wl,-1.4);cbox(0,-1.4,1.2,3.8,.45,1.2,wl);cbox(0,-1.4,2.1,3.8,.22,.6,wl)
# ================= kuce, divar =================
ground(rect(-60,60,18.95,20.6),M('paving',(.86,.85,.84),dens=.16));ground(rect(-60,60,20.6,27.4),M('asphalt',dens=.13,gloss=.2),-.1)
box(-60,60,-.1,.0,20.45,20.6,M('plaster',(.8,.78,.75),dens=.2),skip='-y')
for x in np.arange(-58,58,4.): ground(rect(x,x+2,23.95,24.07),M('white',(.8,.8,.78),dens=.2),-.095)
WH=2.25;SW=ST(dens=.62)
def yard(p0,p1,ax,c,h=WH,t=.35,op=[],cop=True):
    a,b=min(p0,p1),max(p0,p1);poly=rect(a,b,0,h)
    for o in op: poly=poly.difference(o)
    extrude(poly,ax,c-t/2,c+t/2,SW,sideskip=lambda p,q:p[1]<.01 and q[1]<.01)
    if cop:
        if ax=='z': box(a-.05,b+.05,h,h+.10,c-t/2-.06,c+t/2+.06,COP(dens=.5),.015)
        else: box(c-t/2-.06,c+t/2+.06,h,h+.10,a-.05,b+.05,COP(dens=.5),.015)
FZ=18.77
yard(-17.95,-2.2,'z',FZ);yard(2.2,5.75,'z',FZ);yard(10.75,17.95,'z',FZ)
yard(-16.95,18.6,'x',-17.77);yard(-16.95,18.6,'x',17.77);yard(-17.6,17.6,'z',-16.77)
# darvaza portali (sivri tagli)
port=rect(-2.2,2.2,0,4.1);pa=arch(0,1.9,0,1.95);pf=rect(-1.65,1.65,0,3.72)
extrude(port.difference(pf),'z',FZ-.42,FZ+.42,SW);extrude(pf.difference(pa),'z',FZ-.24,FZ+.24,SW)
extrude(pa.buffer(.13).intersection(rect(-2,2,0,5)).difference(pa),'z',FZ-.30,FZ+.30,COP(dens=.6))
box(-2.3,2.3,4.1,4.24,FZ-.5,FZ+.5,COP(dens=.5),.02)
for x in(5.55,10.95): cbox(x,0,FZ,.62,2.75,.62,SW,.02);cbox(x,2.75,FZ,.74,.1,.74,COP,.02)
gm=V(TIM,grp='gate',dens=1)
box(5.9,10.6,.12,2.05,FZ+.05,FZ+.13,gm,.01);box(5.86,10.64,.08,.16,FZ+.0,FZ+.18,BRV(grp='gate'),.01);box(5.86,10.64,2.05,2.13,FZ+.0,FZ+.18,BRV(grp='gate'),.01)
for s,g in((-1,'pgL'),(1,'pgR')):
    leaf=pa.buffer(-.02).intersection(rect(0,1,0,5) if s>0 else rect(-1,0,0,5));extrude(leaf,'z',FZ-.03,FZ+.04,V(TIM,grp=g));cbox(s*.12,.95,FZ,.03,.5,.16,BRV(grp=g),.008)
# ================= villa qabigi =================
def wallz(z0,z1,x0,x1,y0,y1,op,mo,mi,ms=None,out=1):
    p=rect(x0,x1,y0,y1)
    for o in op:p=p.difference(o)
    a,b=(mi,mo) if out>0 else (mo,mi);extrude(p,'z',z0,z1,a,b,ms or mo(dens=mo.dens),sideskip=lambda p_,q:(abs(p_[1]-y0)<.01 and abs(q[1]-y0)<.01) or (abs(p_[1]-y1)<.01 and abs(q[1]-y1)<.01))
def wallx(x0,x1,z0,z1,y0,y1,op,mo,mi,ms=None,out=1):
    p=rect(z0,z1,y0,y1)
    for o in op:p=p.difference(o)
    a,b=(mi,mo) if out>0 else (mo,mi);extrude(p,'x',x0,x1,a,b,ms or mo,sideskip=lambda p_,q:(abs(p_[1]-y0)<.01 and abs(q[1]-y0)<.01) or (abs(p_[1]-y1)<.01 and abs(q[1]-y1)<.01))
glass=[]
def pane(axis,c,poly,g=0): glass.append((axis,c,poly,g))
def window(axis,c,poly,mull=(),trans=None,g=0,fr=.055,d=.07):
    b=poly.bounds;f=poly.difference(poly.buffer(-fr))
    for m in mull:f=f.union(rect(m-.022,m+.022,b[1],b[3]).intersection(poly))
    if trans:f=f.union(rect(b[0],b[2],trans-.022,trans+.022).intersection(poly))
    extrude(f,axis,c-d/2,c+d/2,BRZ(dens=.35));pane(axis,c,poly.buffer(-fr*.5),g)
def trim(axis,c,s,poly,w=.12,t=.05,y0=0):
    r=poly.buffer(w,join_style=1).intersection(rect(-30,30,y0,20)).difference(poly);a,b=(c,c+s*t) if s>0 else (c+s*t,c);extrude(r,axis,a,b,COP(dens=.7),caps='1' if s>0 else '0')
# --- 1-ci mertebe cenub (qonaq otagi -> eyvan) ---
g1=[arch(c,1.7,F0,2.15) for c in CX]
wallz(-4.3,-4,-5.5,5.5,F0,3.6,g1,ST,PL)
for i,(c,o) in enumerate(zip(CX,g1)):
    trim('z',-4,1,o,y0=F0)
    if i<4: window('z',-4.15,o,mull=(c,),trans=2.2)
    else:
        extrude(o.difference(o.buffer(-.07)).union(rect(c-.8,c+.8,2.2,2.27).intersection(o)),'z',-4.22,-4.08,BRZ(dens=.35));pane('z',-4.15,o.intersection(rect(c-1,c+1,2.25,5)))
        extrude(rect(c-.78,c+.78,F0,2.2),'z',-4.18,-4.11,V(TIM,grp='door'));cbox(c+.62,1.0,-4.145,.035,.7,.16,BRV(grp='door'),.01)
# eyvan (arkada)
ark=[arch(c,1.7,0,2.2) for c in CX]
p=rect(-5.5,5.5,0,4.95)
for o in ark:p=p.difference(o)
extrude(p,'z',-2.2,-1.8,ST,sideskip=lambda a,b:a[1]<.01 and b[1]<.01)
for o in ark: trim('z',-1.8,1,o,.13,.06);trim('z',-2.2,-1,o,.13,.04)
box(-5.5,5.5,4.95,5.06,-2.28,-1.72,COP,.02)
box(-5.5,5.5,3.42,3.52,-1.8,-1.70,COP,.015,skip='-z')
for c in [-5.5+2.2*i for i in range(6)]:
    if abs(c)<5.4:
        cbox(c,0,-1.74,.34,.30,.14,COP(dens=.7),.012,skip='-z -y');cbox(c,2.12,-1.75,.42,.12,.12,COP(dens=.7),.012,skip='-z')
extrude(LG,'y',.0,F0,PAV,PAV,PAV,caps='1',sides=False);box(-5.5,5.5,0,F0,-1.6,-1.55,PAV,skip='-y -z')
extrude(rect(-5.5,5.5,-4,-2.2),'y',3.6,3.62,TIM(rot=1,dens=.9),caps='0',sides=False)
# eyvanin dami = terras
extrude(rect(-5.5,5.5,-4,-2.2),'y',4.0,4.02,PAV,caps='1',sides=False)
# --- qerb qanadi (metbex-yemek) ---
wa=[arch(z,2.1,F0,1.85) for z in(-.05,2.45,4.95)]
wallx(-5.8,-5.5,-4,6.5,F0,4.0,wa,ST,PL)
for o,z in zip(wa,(-.05,2.45,4.95)): trim('x',-5.5,1,o,y0=F0);window('x',-5.65,o,mull=(z-.35,z+.35),trans=1.9)
box(-5.5,-5.45,0,F0,-1.55,6.5,COP,skip='-x -y');extrude(rect(-1.55,6.5,0,F0),'x',-5.5,-5.499,ST,caps='1',sides=False)
so=arch(-8.25,2.8,F0,1.55)
wallz(6.2,6.5,-11,-5.5,0,4.0,[so],ST,PL);trim('z',6.5,1,so,y0=F0);window('z',6.35,so,mull=(-8.7,-7.8),trans=1.6)
ww=[arch(z,.8,1.1,2.35) for z in(-10.2,-7.6,-2,.5,3,5.2)]
wallx(-11,-10.7,-12,6.5,0,4.0,ww,ST,PL,out=-1)
for o in ww: window('x',-10.85,o);trim('x',-11,-1,o,.09,.04)
# --- serq qanadi (qaraj) ---
gd=rect(6.05,10.45,0,2.65)
wallz(6.7,7.0,5.5,11,0,4.0,[gd],ST,PL);box(5.9,10.6,2.65,2.85,6.98,7.08,COP,.015)
box(6.05,10.45,.0,2.65,6.78,6.86,V(TIM(rot=1),grp='gdoor'))
ew=[arch(z,1.5,.35,2.0) for z in(.1,2.6,5.0)]
wallx(5.5,5.8,-4,7,0,4.0,[],ST,PL,out=-1)
for z in(.1,2.6,5.0):  # kor taglar (nis)
    o=arch(z,1.5,.35,2.0);trim('x',5.5,-1,o,.12,.05,0);extrude(o,'x',5.44,5.5,TIM,caps='0',sides=False)
we=[arch(z,.8,1.4,2.4) for z in(-10.5,-7.8,-5.2)]
wallx(10.7,11,-12,7,0,4.0,we,ST,PL)
for o in we: window('x',10.85,o);trim('x',11,1,o,.09,.04)
# --- simal ---
nw=[arch(c,1.4,.55,2.3) for c in(-3.4,0,3.4)]+[rect(-10.2,-6.4,1.35,2.35),arch(7.4,1.1,F0,2.05)]
wallz(-12,-11.7,-11,11,0,4.0,nw,ST,PL,out=-1)
for o in nw: window('z',-11.85,o,mull=((o.bounds[0]+o.bounds[2])/2,));trim('z',-12,-1,o,.10,.04)
# --- 2-ci mertebe ---
u5=[arch(c,1.5,4.02,5.85) for c in CX];ux=[arch(c,.95,4.95,5.95) for c in(-9.4,-7.5,7.5,9.4)]
wallz(-4.3,-4,-11,11,4.0,7.0,u5+ux,ST,PL)
for c,o in zip(CX,u5): trim('z',-4,1,o,.11,.05,4.0);window('z',-4.15,o,mull=(c,),trans=5.9,g=1)
for o in ux: trim('z',-4,1,o,.09,.05,4.0);window('z',-4.15,o,g=1)
un=[arch(c,.95,4.9,5.95) for c in(-9.6,-7.6,-3.6,-1.6,2.6,4.4,8.6)]
wallz(-12,-11.7,-11,11,4.0,7.0,un,ST,PL,out=-1)
for o in un: window('z',-11.85,o,g=1);trim('z',-12,-1,o,.09,.04)
us=[arch(z,.95,4.9,5.95) for z in(-10,-8,-6)]
wallx(-11,-10.7,-12,-4,4.0,7.0,us,ST,PL,out=-1);wallx(10.7,11,-12,-4,4.0,7.0,us,ST,PL)
for o in us:
    for x,s in((-10.85,-1),(10.85,1)): window('x',x,o,g=1);trim('x',s*11,s,o,.09,.04)
box(-11.06,11.06,3.94,4.06,-12.06,-3.94,COP,.015) if 0 else None
# dam + parapet
def parapet(x0,x1,z0,z1,y,h,skip=''):
    t=.28
    for nm,b in(('n',(x0,x1,z0,z0+t)),('s',(x0,x1,z1-t,z1)),('w',(x0,x0+t,z0+t,z1-t)),('e',(x1-t,x1,z0+t,z1-t))):
        if nm in skip: continue
        box(b[0],b[1],y,y+h,b[2],b[3],ST(dens=.7),skip='-y');box(b[0]-.05,b[1]+.05,y+h,y+h+.09,b[2]-.05,b[3]+.05,COP(dens=.6),.015)
RG=M('gravel',(1.02,1.01,1.),dens=.5)
box(-11,11,7.0,7.35,-12,-4,ST(dens=.7),skip='-y +y');ground(rect(-10.72,10.72,-11.72,-4.28),RG,7.36);parapet(-11,11,-12,-4,7.35,.5)
box(-11.12,11.12,6.96,7.08,-12.12,-3.88,COP(dens=.6),.02,skip='')
for x0,x1,z1 in((-11,-5.5,6.5),(5.5,11,7.0)):
    ground(rect(x0+.28,x1-.28,-4,z1-.28),PAV(dens=.6) if x0<0 else RG,4.02);parapet(x0,x1,-4,z1,4.0,.62,'n')
extrude(rect(-10.72,-5.4,-4.32,-3.98),'y',3.6,3.62,CEIL,caps='0',sides=False);extrude(rect(5.4,10.72,-4.32,-3.84),'y',3.6,3.62,CEIL,caps='0',sides=False)
box(-10.9,10.9,3.93,4.018,-4.34,-3.94,PARQ,skip='-y')
extrude(rect(-10.7,-5.8,-4,6.2),'y',3.6,3.62,CEIL,caps='0',sides=False);extrude(rect(5.8,10.7,-4,6.7),'y',3.6,3.62,CEIL,caps='0',sides=False)
# pilleken qulesi + isiqliq
box(7.6,10.7,7.35,9.35,-11.7,-8.4,ST(dens=.6),skip='-y');box(7.5,10.8,9.35,9.5,-11.8,-8.3,COP(dens=.5),.02)
for x in(8.4,9.15,9.9):
    o=arch(x,.46,8.0,8.55);trim('z',-8.4,1,o,.06,.04,0);extrude(o,'z',-8.4,-8.385,M('white',(1,.80,.52),em=STU,ems=.9,dens=.6),caps='1',sides=False)
# gunes panelleri (serq qanadi dami) ve pergola (qerb)
SOL=M('white',(.035,.055,.11),gloss=.9,dens=.5)
for i in range(3):
    for j in range(3):
        x=6.9+i*1.35;z=-2.2+j*2.9;b=len(parts);cbox(0,0,0,1.25,.045,1.75,SOL,.006);cbox(0,-.03,0,1.29,.04,1.79,M('white',(.6,.6,.6),gloss=.6,dens=.3))
        for q in parts[b:]: q['pos']=(rotx(q['pos'],math.radians(17))+np.array([x,4.58,z])).astype(np.float32);q['nrm']=rotx(q['nrm'],math.radians(17)).astype(np.float32)
        for s in(-.5,.5): cbox(x+s,4.02,z-.72,.04,.75,.04,BRZ(dens=.2));cbox(x+s,4.02,z+.72,.04,.32,.04,BRZ(dens=.2))
PG=(-10.6,-6.,-3.2,5.4)
for x in(PG[0]+.2,PG[1]-.2):
    for z in(-2.8,1.1,5.): cbox(x,4.02,z,.14,2.5,.14,V(WAL),.01)
    box(x-.08,x+.08,6.52,6.72,PG[2],PG[3],V(WAL),.01)
for z in np.arange(-3.0,5.4,.42): box(PG[0]-.2,PG[1]+.2,6.72,6.84,z-.03,z+.03,V(WAL))
# ================= ic mekan: dosemeler, tavanlar, arakesmeler =================
ground(rect(-5.5,5.5,-11.7,-4.3),PARQ,F0);ground(rect(-10.7,-5.5,-11.7,6.2),PAV(tint=(1.1,1.08,1.04),gloss=.5,dens=1.1),F0);ground(rect(5.5,10.7,-11.7,-4),PARQ,F0);ground(rect(5.8,10.7,-3.85,6.75),M('plaster',(.55,.54,.53),gloss=.35,dens=.6),.02)
for a in((-5.5,5.5,-4.31,-3.99),(-9.7,-6.8,6.19,6.51)): ground(rect(*a),PAV,F0+.001)
ground(rect(-5.81,-5.49,-1.6,6.2),PAV,F0+.001);ground(rect(-2.3,10.95,18.55,18.96),PAV(dens=.5),.0);ground(rect(-5.5,5.5,-4.31,-3.99),PARQ,4.021);ground(rect(6.05,10.45,6.7,7.01),PAV(dens=.5),.0)
st_hole=rect(9.3,10.7,-11,-5.2)
extrude(rect(-10.7,10.7,-11.7,-4.3).difference(st_hole),'y',3.6,3.98,CEIL,PARQ,PL)
extrude(rect(-10.7,10.7,-11.7,-4.3),'y',7.0,7.02,CEIL,caps='0',sides=False)
IW=lambda **k:PL(**k)
def iw(axis,c,a0,a1,y0,y1,op=[],t=.16,m=None,m1=None):
    p=rect(a0,a1,y0,y1)
    for o in op:p=p.difference(o)
    extrude(p,axis,c-t/2,c+t/2,m or PL,m1 or m or PL,PL,sideskip=lambda p_,q:abs(p_[1]-q[1])<1e-6 and (abs(p_[1]-y0)<.01 or abs(p_[1]-y1)<.01))
ka=arch(-8,2.9,F0,1.55);iw('x',-5.5,-11.7,-4.3,F0,3.6,[ka],.24);iw('x',5.6,-11.7,-4.3,F0,3.6,[arch(-6.4,1.9,F0,2.05)],.2);iw('z',-3.93,5.8,10.7,.0,3.6,[],.14)
iw('x',1.1,-11.7,-4.3,4,7,[rect(-6.2,-5.2,4,6.2)]);iw('x',-6.1,-11.7,-4.3,4,7,[rect(-6.4,-5.4,4,6.2)]);iw('x',5.6,-11.7,-4.3,4,7,[rect(-6.4,-5.4,4,6.2)])
# pilleken
for i in range(20):
    y=F0+(i+1)*(3.83/20);z=-5.2-i*.29;box(9.35,10.7,y-.05,y,z-.31,z,OAK(dens=.8),.008);box(9.4,10.7,y-.19,y-.05,z-.29,z-.27,PL(dens=.6),skip='-z')
# ---------- qonaq otagi ----------
# buxari-TV divari (simal divarinda, pencerelerin arasinda yox: serq divari x=5.5 terefde)
FX=5.5
box(FX-.42,FX,F0,3.6,-11.3,-7.9,M('stone',(.82,.80,.78),dens=1.1),.01,skip='+x -y +y')
tvm=M('white',(.02,.02,.02),gloss=.85,em=TV,ems=0,dens=.8)
box(FX-.50,FX-.42,1.55,3.0,-10.85,-8.35,BLK,.01);extrude(rect(-10.8,-8.4,1.6,2.95),'x',FX-.506,FX-.505,M('white',(.02,.02,.02),gloss=.9,cls='SCREEN'),caps='0',sides=False)
box(FX-.44,FX-.40,.55,1.05,-10.7,-8.5,BLK);cbox(FX-.52,F0,-9.6,.28,.32,3.6,MAR,.012)
area(TV,(FX-.56,2.27,-9.6),(0,0,1.2),(0,.67,0),(-1,0,0),3.2);area(LIV,(FX-.47,.72,-9.6),(0,0,1.0),(0,.10,0),(-1,.1,0),.5)
cbox(FX-.47,.60,-9.6,.03,.10,2.0,M('white',(1,.42,.12),em=LIV,ems=1.3,cls='VL'))
# divan: L formasi, TV-ye baxir (+x)
def sofa(x,z,L_,m,yaw,dep=1.0,arms=(1,1),n=3):
    b=len(parts);rounded(0,.12,0,L_,.24,dep,.05,V(m));w=(L_-.1)/n
    for i in range(n):
        cx=-L_/2+.05+w*(i+.5);rounded(cx,.36,.10,w-.02,.20,dep-.26,.075,V(m),puff=.03);rounded(cx,.44,-dep/2+.20,w-.03,.46,.24,.095,V(m),puff=.0,tilt=-.16)
    rounded(0,.12,-dep/2+.07,L_,.62,.16,.06,V(m))
    for s,o in((-1,arms[0]),(1,arms[1])):
        if o: rounded(s*(L_/2-.08),.12,0,.18,.50,dep,.07,V(m))
    for q in parts[b:]: q['pos']=(roty(q['pos'],yaw)+np.array([x,F0,z])).astype(np.float32);q['nrm']=roty(q['nrm'],yaw).astype(np.float32)
SF=M('linen',(.96,.93,.88),gloss=.03)
sofa(-1.15,-9.6,3.6,SF,math.pi/2,1.05);sofa(.95,-6.75,2.5,SF,math.pi,1.0,(1,1),2)
for (x,y,z,c,a) in((-1.18,F0+.60,-10.75,(.72,.33,.18),1.9),(-1.18,F0+.60,-8.5,(.20,.36,.38),1.3),(.15,F0+.6,-6.62,(.76,.56,.28),.3),(1.75,F0+.6,-6.62,(.94,.90,.82),-.3)): rounded(x,y,z,.48,.40,.16,.075,M('wool',c,cls='VL'),puff=0,yaw=a,tilt=-.2)
ground(rect(-2.6,3.6,-11.0,-6.3),M('wool',(.98,.94,.87),dens=1.),F0+.018);
lathe(1.45,F0,-9.6,[(0,0),(.52,0),(.55,.03),(.55,.30),(.52,.335),(0,.335)],V(MAR,scale=1.5),36);lathe(2.35,F0,-8.95,[(0,0),(.30,0),(.34,.02),(.34,.42),(.31,.445),(0,.445)],V(WAL),30)
prop('armchair',2.9,F0,-7.1,yaw=math.pi+.75,s=1.08,tint=(1.0,.98,1.05));vase(1.3,F0+.335,-9.75,1.1);prop('smart-speaker',2.35,F0+.445,-8.95,s=1.25)
cbox(1.62,F0+.335,-9.35,.34,.035,.25,M('white',(.62,.25,.16),cls='VL'),.004);cbox(1.61,F0+.37,-9.36,.30,.03,.22,M('white',(.86,.82,.74),cls='VL'),.004)
prop('potted-houseplant',4.98,F0,-7.72,yaw=1.,s=1.1);prop('potted-aspidistra',-4.7,F0,-4.95,yaw=.4,s=1.25);shelf(-5.36,F0,-10.7,1.3,2.35,math.pi/2,3)
# divar panosu, konsol
def art(axis,c,s,a,y,w,h,g=.05,k=0):
    fr=rect(a-w/2,a+w/2,y,y+h);cc=(c,c+s*g);e=(min(cc),max(cc));extrude(fr.buffer(.03,join_style=2).difference(fr),axis,*e,V(WAL));mm=M('art',dens=1.2);V_,F_=tri2d(fr);P=emb(V_,axis,c+s*g*.7);n=np.zeros(3);n[AX[axis]]=s;N=np.tile(n,(4,1));uu=(V_[:,0]-a+w/2)/w;uu=1-uu if (axis=='z' and s<0) or (axis=='x' and s>0) else uu;add(P,N,np.stack([(k%2+.012+.976*uu)/2,(k//2+.012+.976*(1-(V_[:,1]-y)/h))/2],1),fix(P,F_,N),mm)
art('z',-11.7,1,-1.7,1.15,1.25,1.5) ;art('z',-11.7,1,1.7,1.15,1.25,1.5,k=1);art('x',-5.38,1,-5.35,1.2,.95,1.25,k=3);panel(5.49,1.45,-5.2,-1,0);panel(-5.37,1.45,-6.25,1,0)
# lampalar: qonaq otagi
def pend(g,x,y,z,r,top,col=(1,.86,.66),I=1.,spr=.7):
    lathe(x,y-r,z,[(.0,0)]+[(r*math.sin(a),r-r*math.cos(a)) for a in np.linspace(.25,math.pi-.12,12)],M('white',col,em=g,ems=1.7,cls='VL'),20);tube([(x,y+r,z),(x,top,z)],.008,BRV,5);sph(g,(x,y,z),r*1.08,I,spr)
for (x,z,y,r) in((.9,-9.9,2.55,.17),(1.6,-9.3,2.25,.22),(2.1,-10.0,2.75,.13)): pend(LIV,x,y,z,r,3.6,I=2.1*(r/.2)**2)
tube([(-2.25,F0,-11.1),(-2.25,1.75,-11.1),(-2.1,1.95,-11.0),(-1.8,1.98,-10.85)],.014,BRV,8);lathe(-2.25,F0,-11.1,[(0,0),(.17,0),(.17,.02),(0,.02)],BRV,20);lathe(-1.8,1.62,-10.85,[(.0,.02),(.24,.0),(.16,.30),(0,.31)],M('linen',(1,.9,.72),em=LIV,ems=1.1,cls='VL'),24);sph(LIV,(-1.8,1.55,-10.85),.12,1.3,.6)
for z0,z1,x in((-11.5,-4.5,-5.2),(-11.5,-4.5,5.2)): pass
for x in(-4.,-1.4,1.4,4.): 
    for z in(-5.2,-11.2): lathe(x,3.575,z,[(.0,0),(.05,0),(.06,.03)],M('white',(1,.9,.75),em=LIV,ems=1.6,cls='VL'),12);spot(LIV,(x,3.55,z),(0,-1,0),32,52,1.35)
# ---------- metbex + yemek ----------
box(-10.7,-10.05,F0,1.05,-11.0,-4.6,WAL(rot=1),.006,skip='-x -y');box(-10.7,-10.0,1.05,1.10,-11.05,-4.55,MAR,.006)
box(-10.7,-6.2,F0,1.05,-11.7,-11.05,WAL(rot=1),.006,skip='-z -y');box(-10.7,-6.15,1.05,1.10,-11.7,-11.0,MAR,.006)
box(-10.7,-10.32,2.45,3.25,-9.6,-8.4,WAL,.006,skip='-x') ;box(-10.7,-10.33,3.25,3.6,-11.6,-4.4,PL,skip='-x +y')
for z in(-6.9,-6.2,-5.5,-4.8): box(-10.09,-10.045,.25,1.0,z-.33,z+.33,WAL(rot=1),.004,skip='-x')
box(-10.7,-10.1,F0,3.25,-4.6,-3.4,WAL(rot=1),.006,skip='-x -y')
box(-8.9,-7.7,F0,1.02,-9.9,-6.9,MAR,.012,skip='-y');box(-9.0,-7.4,1.02,1.09,-10.0,-6.8,MAR,.01)
box(-8.75,-8.25,1.091,1.096,-8.0,-7.2,BLK);tube([(-8.8,1.09,-9.2),(-8.8,1.42,-9.2),(-8.7,1.49,-9.2),(-8.55,1.45,-9.2),(-8.53,1.38,-9.2)],.016,BRV,8);cbox(-8.4,1.075,-9.2,.42,.02,.5,BLK)
prop('drip-coffee-maker',-10.35,1.10,-6.0,yaw=math.pi/2,s=1.15);vase(-8.0,1.09,-9.6,1.05)
for z in(-9.3,-8.4,-7.5):
    lathe(-7.15,F0,z,[(0,.0),(.18,0),(.18,.015),(.02,.03),(.02,.62),(.17,.64),(.19,.68),(.17,.72),(0,.73)],M('linen',(.80,.62,.44),cls='VL'),20)
for z in(-9.3,-8.4,-7.5): pend(KIT,-8.25,2.25,z,.12,3.6,I=1.15,spr=.55)
area(KIT,(-10.45,2.42,-9.0),(.12,0,0),(0,0,.55),(0,-1,0),1.1);area(KIT,(-10.3,3.22,-8),(.06,0,0),(0,0,3.2),(.5,-1,0),1.6)
box(-10.33,-10.30,3.24,3.27,-11.5,-4.5,M('white',(1,.85,.62),em=KIT,ems=1.2,dens=.3))
TB=2.45
cbox(-8.25,F0+.70,TB,1.15,.055,3.9,WAL(dens=1.4),.018)
for z in(TB-1.35,TB+1.35): cbox(-8.25,F0,z,.75,.70,.09,WAL(dens=.7),.01)
for i,z in enumerate(np.linspace(TB-1.4,TB+1.4,4)):
    prop('dining-chair',-7.45,F0,z,yaw=-math.pi/2+rng.normal()*.06,s=1.06);prop('dining-chair',-9.05,F0,z,yaw=math.pi/2+rng.normal()*.06,s=1.06)
    for x in(-7.85,-8.65): lathe(x,F0+.756,z,[(0,0),(.08,0),(.135,.014),(.13,.018),(0,.008)],M('white',(.93,.91,.87),gloss=.5,cls='VL'),24);lathe(x+(.17 if x<-8.2 else -.17)*0,F0+.756,z+.22,[(.0,0),(.032,0),(.036,.10),(.034,.10),(.03,.01)],M('white',(.62,.72,.72),gloss=.8,cls='VL'),12)
lathe(-8.25,F0+.756,TB,[(0,0),(.12,0),(.20,.07),(.19,.075),(.11,.012),(0,.012)],V(WAL),28)
for k in range(7):
    a=k*.9;lathe(-8.25+.09*math.cos(a)*(k<6),F0+.785+(.06 if k==6 else 0),TB+.09*math.sin(a)*(k<6),[(.045*math.sin(t),.045-.045*math.cos(t)) for t in np.linspace(0,math.pi,8)],M('white',(.70,.10,.07) if k%3 else (.80,.36,.08),gloss=.4,cls='VL'),12)
for z in(TB-1.,TB,TB+1.):
    lathe(-8.25,2.0,z,[(.30,0),(.27,.10),(.12,.24),(.04,.27),(0,.27)],M('wool',(.86,.70,.48),cls='VL'),28);lathe(-8.25,2.03,z,[(0,0),(.12,.0),(.12,.06),(0,.1)],M('white',(1,.88,.68),em=KIT,ems=1.7,cls='VL'),16);tube([(-8.25,2.27,z),(-8.25,3.6,z)],.007,BRV,5);sph(KIT,(-8.25,1.98,z),.10,1.35,.55)
SMALL.append((-10.05,F0,5.45,.62,21));art('x',-10.7,1,1.75,1.25,1.0,1.3,k=2)
# ---------- yataq otagi ----------
U0=3.98
ground(rect(-5.3,.2,-10.6,-6.2),M('wool',(.93,.89,.82)),U0+.018)
bx,bz=-2.5,-9.65
box(-4.7,-.3,U0,U0+1.35,-11.7,-11.55,M('batten',(1.0,.97,.93),dens=1.),.01,skip='-z -y');rounded(bx,U0+.10,bz-.02,2.05,.26,2.15,.05,V(WAL));rounded(bx,U0+.34,bz,1.96,.26,2.08,.09,V(LINw))
rounded(bx,U0+.46,bz+.30,2.10,.22,1.52,.10,M('linen',(1.02,.99,.93),cls='VL'),puff=.035);rounded(bx,U0+.55,bz+.72,2.14,.17,.60,.075,M('wool',(.45,.52,.42),cls='VL'),puff=.02)
for x,c,z,y in((bx-.5,(1.08,1.07,1.05),bz-.72,.62),(bx+.5,(1.08,1.07,1.05),bz-.72,.62),(bx-.42,(.80,.55,.33),bz-.50,.64),(bx+.42,(.80,.55,.33),bz-.50,.64)): rounded(x,U0+y-.02,z,.70 if y<.63 else .5,.17,.44,.082,M('linen',c,cls='VL'),puff=.03,tilt=.55)
for s in(-1,1):
    x=bx+s*1.45;rounded(x,U0,bz-1.0,.5,.44,.42,.03,V(WAL));lathe(x,U0+.44,bz-1.0,[(0,0),(.07,0),(.075,.05),(.05,.16),(.02,.18),(.0,.18)],V(MAR),20);lathe(x,U0+.60,bz-1.0,[(.02,.0),(.15,.0),(.11,.22),(0,.22)],M('linen',(1,.9,.72),em=BED,ems=1.35,cls='VL'),24);sph(BED,(x,U0+.70,bz-1.0),.10,.85,.5)
rounded(bx,U0+.0,-7.95,1.5,.42,.48,.09,M('wool',(.96,.92,.85),cls='VL'));prop('armchair',-5.2,U0,-5.4,yaw=2.2,s=1.05,tint=(.55,.75,.5) if 0 else None);prop('potted-aspidistra',.55,U0,-5.0,yaw=2.,s=1.2)
box(.35,1.0,U0,6.6,-11.6,-6.8,WAL(rot=1),.006,skip='+x -y');
for z in(-10.8,-9.2,-7.6): box(.33,.352,U0+.1,6.5,z-.76,z+.76,WAL(rot=1),.004,skip='+x')
area(BED,(-2.5,6.93,-11.3),(3.2,0,0),(0,0,.06),(0,-1,.35),1.5);box(-5.9,.9,6.86,6.92,-11.45,-11.38,M('white',(1,.85,.62),em=BED,ems=1.,dens=.3))
pend(BED,-2.5,5.95,-8.2,.24,7.0,I=2.4,spr=.9);sph(BED,(-8.4,6.3,-8.),.12,1.6)
art('x',-6.02,1,-9.6,5.0,1.1,1.4,k=3);cbox(-8.4,U0,-11.3,3.6,2.6,.7,WAL(rot=1),.006) ;cbox(-9.9,U0,-7.6,1.,.45,.5,V(LIN),.05)
# ---------- is otagi / pilleken holu ----------
cbox(3.4,U0+.70,-9.6,1.9,.05,.85,WAL(dens=1.4),.012);[cbox(3.4+s*.86,U0,-9.6,.05,.70,.75,BRZ(dens=.5),.006) for s in(-1,1)]
prop('office-chair',3.4,U0,-10.45,yaw=.15,s=1.0);cbox(3.4,U0+.755,-9.55,.62,.36,.03,BLK(cls='VL'),.006)
shelf(1.20,U0,-9.7,2.9,2.45,math.pi/2,7);prop('potted-houseplant',4.9,U0,-5.2,yaw=.3,s=1.2);ground(rect(2.0,4.9,-10.9,-7.6),M('wool',(.72,.60,.50)),U0+.018)
sofa_y=len(parts);rounded(3.4,U0,-5.6,2.1,.42,.85,.10,M('linen',(.52,.58,.60),cls='VL'));rounded(3.4,U0+.34,-5.25,2.1,.42,.2,.09,M('linen',(.52,.58,.60),cls='VL'))
pend(STU,3.4,5.85,-8.6,.22,7.0,I=2.3,spr=.8);sph(STU,(8.2,6.4,-7.5),.14,2.6,.6);sph(STU,(8.0,3.1,-7.6),.13,1.9,.5);lathe(8.0,2.95,-7.6,[(.0,.0),(.13,.03),(.15,.15),(.13,.27),(0,.3)],M('white',(1,.88,.68),em=STU,ems=1.5,cls='VL'),18);tube([(8,3.25,-7.6),(8,3.6,-7.6)],.008,BRV,5)
lathe(8.2,6.26,-7.5,[(.0,.0),(.13,.03),(.15,.15),(.13,.27),(0,.3)],M('white',(1,.88,.68),em=STU,ems=1.5,cls='VL'),18)
cbox(6.6,F0,-11.35,1.6,.8,.38,WAL,.01);vase(6.6,F0+.8,-11.35,1.4)
sph(FAC,(8.2,3.2,2.),.12,1.8)   # qaraj ici
# ================= heyet =================
def lantern(g,x,y,z,s=1.,I=1.,chain=0):
    w=.13*s;h=.34*s
    for a in(-1,1):
        for b in(-1,1): cbox(x+a*w,y,z+b*w,.02*s,h,.02*s,BRV)
    cbox(x,y-.02,z,2*w+.05,.025,2*w+.05,BRV,.004);cbox(x,y+h,z,2*w+.05,.025,2*w+.05,BRV,.004);lathe(x,y+h+.02,z,[(w*1.1,0),(.02,.12*s),(0,.12*s)],BRV,4);cbox(x,y+.02,z,.09*s,h*.72,.09*s,M('white',(1,.80,.52),em=g,ems=1.9,cls='VL'),.01)
    if chain: tube([(x,y+h+.1,z),(x,y+h+chain,z)],.007,BRV,5)
    sph(g,(x,y+h*.45,z),.10*s,I,.85*s)
for c in CX: lantern(FAC,c,2.62,-3.1,1.05,1.25,chain=.62)
# arka sutunlarina asagidan isiq
for c in [-5.5+2.2*i for i in range(6)]:
    x=max(-5.25,min(5.25,c));spot(FAC,(x,.06,-1.42),(0,1,-.10),14,38,2.2,.35);lathe(x,.0,-1.42,[(0,.0),(.055,0),(.055,.02),(0,.02)],M('white',(1,.85,.6),em=FAC,ems=1.6,cls='VL'),12)
for z in(-.05+1.25,2.45+1.25):
    spot(FAC,(-5.22,.06,z),(-.09,1,0),14,38,1.8,.3)
for z in(-.6,1.35,3.8,6.2):
    spot(FAC,(5.22,.06,z),(.09,1,0),14,38,1.8,.3);lathe(5.22,.0,z,[(0,.0),(.055,0),(.055,.02),(0,.02)],M('white',(1,.85,.6),em=FAC,ems=1.6,cls='VL'),12)
def scon(x,y,z,nx,nz,I=.9):
    cbox(x+nx*.05,y,z+nz*.05,.10 if nx else .11,.30,.10 if nz else .11,BRV,.01);cbox(x+nx*.05,y-.012,z+nz*.05,.07,.012,.07,M('white',(1,.85,.6),em=FAC,ems=2.,cls='VL'));cbox(x+nx*.05,y+.30,z+nz*.05,.07,.012,.07,M('white',(1,.85,.6),em=FAC,ems=2.,cls='VL'))
    for s in(-1,1): spot(FAC,(x+nx*.12,y+.15+s*.18,z+nz*.12),(0,s,0),20,62,I,.28)
for x in(-6.3,-10.2): scon(x,2.1,6.5,0,1)
for x in(5.77,10.73): scon(x,2.1,7.0,0,1)
for x in(-6.4,6.4,-10.4,10.4): scon(x,5.3,-4.0,0,1)
for z in(-9.,-3,1.8): scon(11,2.,z,1,0) ;scon(-11,2.,z-.8,-1,0)
for x in(-5.2,5.2,-1.7,1.7): scon(x,2.,-12,0,-1)
# parapet alti LED
area(FAC,(0,6.9,-3.9),(10.8,0,0),(0,0,.02),(0,-1,-.12),2.6);box(-11,11,6.93,6.955,-3.93,-3.89,M('white',(1,.84,.60),em=FAC,ems=1.,dens=.3))
# bag isiqlari
def boll(x,z,h=.55):
    cbox(x,0,z,.09,h,.09,BRV,.008);cbox(x,h,z,.10,.05,.10,M('white',(1,.85,.6),em=GAR,ems=1.9,cls='VL'));cbox(x,h+.05,z,.13,.02,.13,BRV,.004);sph(GAR,(x,h+.02,z),.055,.42,.42)
for z in(8.8,11.6,14.4,17.2): boll(5.5,z);boll(11.,z)
for z in(14.2,16.6): boll(-1.4,z);boll(1.4,z)
for x,z in((-12.1,8.8),(-9.5,10.8),(-15.8,4),(-15.8,-3),(-15.8,-10),(15.4,-10),(15.4,-3),(15.4,4),(15.4,11),(-6,-14.4),(6,-14.4),(-15.8,12)): boll(x,z)
for x in(-2.05,2.05,5.55,10.95): lantern(GAR,x,2.88 if abs(x)>3 else 2.35,FZ-.62 if abs(x)<3 else FZ,.9,.8)
for x in(-2.05,2.05): cbox(x,2.72,FZ-.52,.03,.03,.3,BRV)
for x in(-65,-39,-13,13,39,65):
    tube([(x,-.05,20.9),(x,5.2,20.9),(x,5.5,21.3),(x,5.55,22.)],[.07,.05,.045,.04],BRV,8);cbox(x,5.5,22.2,.16,.05,.55,M('white',(1,.9,.74),em=CITY,ems=2.4,cls='VL'));sprites.append((x,5.45,22.2,12,1.5))
for x in(-52,-26,0,26,52):
    tube([(x,-.05,28.9),(x,5.2,28.9),(x,5.5,28.5),(x,5.55,27.8)],[.07,.05,.045,.04],BRV,8);cbox(x,5.5,27.6,.16,.05,.55,M('white',(1,.9,.74),em=CITY,ems=2.4,cls='VL'));sprites.append((x,5.45,27.6,12,1.5))
for z in(2.6,5.5,8.4,11.2):
    for s in(-1,1): spot(POOL,(s*1.86,-.6,z),(-s,.12,0),50,88,1.5);lathe(s*1.87,-.66,z,[(0,0),(.07,0),(.07,.12),(0,.12)],M('white',(.75,.95,1),em=POOL,ems=2.2,cls='VL'),10)
# sezlonq, ocaq etrafi, masa
def lounger(x,z,yaw):
    b=len(parts);cbox(0,.20,0,.72,.06,2.0,V(TIM),.012)
    for a in(-.3,.3):
        for c in(-.85,.85): cbox(a,0,c,.05,.20,.05,V(TIM))
    rounded(0,.26,.36,.66,.11,1.26,.05,M('linen',(1.05,1.02,.97),cls='VL'));rounded(0,.40,-.62,.66,.11,.82,.05,M('linen',(1.05,1.02,.97),cls='VL'),tilt=-.62);rounded(0,.58,-.80,.42,.09,.24,.04,M('linen',(.80,.48,.28),cls='VL'),tilt=-.62)
    for q in parts[b:]: q['pos']=(roty(q['pos'],yaw)+np.array([x,0,z])).astype(np.float32);q['nrm']=roty(q['nrm'],yaw).astype(np.float32)
for z in(7.6,8.9,10.6): lounger(3.95,z,-math.pi/2)
lathe(3.7,0,9.75,[(0,0),(.05,0),(.05,.4),(.24,.42),(.24,.45),(0,.45)],V(WAL),20)
FP=(3.75,3.2)
lathe(FP[0],0,FP[1],[(0,0),(.40,0),(.60,.30),(.62,.40),(.54,.40),(.45,.26),(0,.24)],M('stone',(.80,.77,.72),cls='VL'),36);disc(FP[0],.29,FP[1],.49,M('white',(.09,.08,.07),cls='VL'));sph(GAR,(FP[0],.72,FP[1]),.16,2.0,0)
for a in(math.pi*.5,math.pi*1.5): 
    x,z=FP[0]+.0,FP[1]+1.28*(1 if a<3 else -1);b=len(parts);rounded(0,.0,0,1.9,.40,.62,.10,M('wool',(.95,.90,.82),cls='VL'));rounded(.45,.40,-.12,.42,.34,.14,.06,M('linen',(.70,.33,.18),cls='VL'),tilt=-.25);
    for q in parts[b:]: q['pos']=(roty(q['pos'],0 if z<FP[1] else math.pi)+np.array([x,0,z])).astype(np.float32);q['nrm']=roty(q['nrm'],0 if z<FP[1] else math.pi).astype(np.float32)
# eyvan mebeli
sf=len(parts);sofa(-4.35,-2.75,1.,M('linen',(.93,.90,.84)),0,.8,(1,1),1) if 0 else None
rounded(-4.4,F0,-3.62,1.6,.40,.6,.08,M('linen',(.95,.92,.86),cls='VL'));rounded(-4.4,F0+.38,-3.85,1.6,.38,.16,.07,M('linen',(.95,.92,.86),cls='VL'))
SMALL.append((3.3,F0,-3.55,.45,22))
# terras (2-ci mertebe) mebeli
rounded(-8.3,4.02,-1.4,2.6,.40,.85,.10,M('linen',(.92,.88,.81),cls='VL'));rounded(-8.3,4.40,-1.75,2.6,.36,.2,.09,M('linen',(.92,.88,.81),cls='VL'));lathe(-8.3,4.02,.1,[(0,0),(.4,0),(.42,.3),(0,.33)],V(WAL),28);prop('armchair',-9.5,4.02,1.6,yaw=2.6,s=1.05);prop('armchair',-7.2,4.02,1.6,yaw=-2.6,s=1.05)
# saxsilar
def pot(x,z,r=.34,h=.55,c=(.80,.52,.36)): lathe(x,0,z,[(0,0),(r*.66,0),(r*.92,h*.7),(r,h*.94),(r,h),(r*.86,h),(r*.84,h*.88),(0,h*.86)],M('plaster',c,cls='VL',gloss=.05),26)
# ================= bitkiler =================
def lv(tint=(1,1,1),**k): return M('olive',tint,cls='VL',gloss=.15,**k)
def olive(x,z,s=1.,y=0.,seed=0,n=560,tint=(1.,1.,1.)):
    r=np.random.default_rng(seed);tips=[]
    def br(p,d,l,ra,dep):
        pts=[p];q=np.array(p,float);dd=np.array(d,float)
        for k in range(4): dd=dd+r.normal(size=3)*.16+np.array([0,.06,0]);dd/=np.linalg.norm(dd);q=q+dd*l/4;pts.append(q.copy())
        tube(pts,np.linspace(ra,ra*.62,5),M('bark',(.95,.93,.90),cls='VL'),7 if dep<2 else 5)
        if dep>=2: tips.extend(pts[1:])
        if dep<3:
            for k in range(3 if dep else 3):
                a=r.random()*6.28+k*2.1;e=dd*.75+np.array([math.cos(a),.35,math.sin(a)])*.75;br(pts[-1 if k else -2],e,l*.68,ra*.58,dep+1)
    br((x,y,z),(r.normal()*.2,1,r.normal()*.2),1.35*s,.15*s,0);T=np.array(tips);c=T.mean(0)
    i=r.integers(0,len(T),n);C=T[i]+r.normal(size=(n,3))*.20*s;N_=C-c;N_[:,1]+=.25*s;N_/=np.linalg.norm(N_,axis=1,keepdims=True)
    cards(C,N_,r.uniform(.42,.74,n)*s,'olive',lv(tint),r,vt=np.array(tint)*(r.uniform(.78,1.16,(n,1))))
def cypress(x,z,h=6.5,seed=0,y=0.):
    r=np.random.default_rng(100+seed);n=int(66*h);t=r.random(n)**.85;rad=.62*(h/6.5)*np.sin(np.clip(t*.93+.07,0,1)*math.pi)**.62*(1-t*.35);a=r.random(n)*6.28;R=rad*r.uniform(.55,1.,n)
    C=np.stack([x+R*np.cos(a),y+.15+t*h*.95,z+R*np.sin(a)],1);N_=np.stack([np.cos(a),np.full(n,.28),np.sin(a)],1);up=np.stack([np.cos(a)*.30,np.ones(n),np.sin(a)*.30],1)+r.normal(size=(n,3))*.10
    cards(C,N_,r.uniform(.75,1.15,n)*(1-.35*t)*(h/6.5)**.5,'cypress',M('cypress',cls='VL',gloss=.05),r,up=up,vt=np.array([.86,.92,.80])*r.uniform(.68,1.1,(n,1)));tube([(x,y,z),(x,y+h*.8,z)],[.09,.03],M('bark',cls='VL'),6)
def pine(x,z,h=8.,seed=0,y=0.):
    r=np.random.default_rng(300+seed);p=[(x,y,z)];q=np.array([x,y,z],float);d=np.array([r.normal()*.12,1,r.normal()*.12])
    for k in range(6): d=d+r.normal(size=3)*[.07,0,.07];d/=np.linalg.norm(d);q=q+d*h*.72/6;p.append(q.copy())
    tube(p,np.linspace(.20,.10,7),M('bark',(1.,.86,.74),cls='VL'),7);cc=[]
    for k in range(9):
        a=k*2.4+r.random();L_=h*.30*r.uniform(.6,1.);e=q+np.array([math.cos(a)*L_,h*.13*r.uniform(.5,1.2),math.sin(a)*L_]);s=np.array(p[-1-(k%3)]);tube([s,(s+e)/2+[0,.12,0],e],[.07,.05,.03],M('bark',(1.,.86,.74),cls='VL'),5);cc.append(e)
    n=430;i=r.integers(0,9,n);cc=np.array(cc);o=r.normal(size=(n,3))*[.75,.26,.75]*(h/8);C=cc[i]+o;c=cc.mean(0);N_=C-c+np.array([0,1.1,0]);N_/=np.linalg.norm(N_,axis=1,keepdims=True)
    cards(C,N_,r.uniform(.75,1.2,n)*(h/8),'cypress',M('cypress',cls='VL',gloss=.05),r,vt=np.array([.74,.80,.60])*r.uniform(.7,1.15,(n,1)))
def bush(x,z,r0,h,layer,n,seed=0,tint=(1,1,1),y=0.,sz=.5):
    r=np.random.default_rng(500+seed);a=r.random(n)*6.28;R=r0*np.sqrt(r.random(n));C=np.stack([x+R*np.cos(a),np.full(n,y+.03),z+R*np.sin(a)],1);N_=np.stack([np.cos(a)*.4,np.full(n,.9),np.sin(a)*.4],1);up=np.stack([np.cos(a)*.35*R/r0,np.ones(n),np.sin(a)*.35*R/r0],1)
    cards(C,N_,h*r.uniform(.75,1.15,n),layer,M(layer,cls='VL',gloss=.05),r,up=up,vt=np.array(tint)*r.uniform(.8,1.15,(n,1)))
def shrub(x,z,r0,seed=0,tint=(.9,1.,.7),y=0.,n=70):
    r=np.random.default_rng(700+seed);d=r.normal(size=(n,3));d/=np.linalg.norm(d,axis=1,keepdims=True);d[:,1]=np.abs(d[:,1]);C=np.array([x,y+.1,z])+d*r0*r.uniform(.5,.95,(n,1));cards(C,d,r0*r.uniform(.55,.95,n),'olive',lv(),r,vt=np.array(tint)*r.uniform(.6,1.1,(n,1)))
# heyetdeki zeytun (dasli yataqda)
extrude(rect(-4.9,-2.95,3.6,5.6).difference(rect(-4.78,-3.07,3.72,5.48)),'y',0,.36,ST(dens=1.));ground(rect(-4.78,-3.07,3.72,5.48),M('gravel',(.52,.43,.34)),.30)
olive(-3.92,4.55,1.12,.28,3,n=760);bush(-3.92,4.55,.62,.42,'lavender',26,1,y=.3)
for z in np.linspace(7.6,12.6,7): bush(-4.4+rng.normal()*.1,z,.36,.62,'lavender',13,int(z*10))
for z in(14.0,15.2,16.4,17.6):
    for s in(-1,1): bush(s*1.95,z,.42,.62,'lavender',13,int(z*7+s))
for i,z in enumerate((9.2,11.6,14.,16.4)): cypress(-16.4,z,6.4+(i%2)*.6,i);cypress(16.4,z,6.6-(i%2)*.5,10+i)
for i,z in enumerate((-13.5,-7.5,-1.5)): cypress(-16.5,z,7.+(i%2)*.5,20+i);cypress(16.5,z,6.8,30+i)
olive(-9.3,13.9,1.35,0,11,n=820);olive(13.8,9.6,1.25,0,12,n=700);olive(-14,-5.5,1.2,0,13,n=560) ;olive(3.4,15.9,.95,0,14,n=520,tint=(.98,1.02,.8))
for k in range(16): x=-15.2+k*.95; shrub(x,17.9,.42,k) if x<-2.8 else None
for k in range(20): shrub(-16.2+k*1.7,-15.9,.55,40+k,(.85,1.,.65))
for k in range(5): shrub(12.2+k*1.05,17.9,.42,70+k)
for x,z in((-6.6,7.5),(-10.6,7.3)): pot(x,z);shrub(x,z,.40,int(x*9)+200,(.95,1.02,.75),y=.5,n=60)
for x,z in((-5.05,-1.15),(5.0,-1.15)): pot(x,z,.30,.5,(.86,.80,.70));cypress(x,z,1.7,60+int(x),.42)
for i,(x,z,h) in enumerate(((-21.5,13,8.5),(-22,-13,8.),(21.5,-13.5,8.5),(22,13.2,8),(-10,-25,8.5),(12,-27,9.),(27,-24,8),(-28,-26,8),(-21,33,7.5),(8.5,32.6,7.),(24,33,8.),(-7,33.4,6.6),(39,33,7.5),(-37,33,8))): pine(x,z,h,i)
# ================= etraf =================
ED=M('gravel',(1.02,.95,.82),dens=1,cls='VL',scale=9.)
def terrain():
    rs=[0,1];P=[];U=[];F=[];n=72
    rr=[26,34,46,64,95,150,260,460]
    for k,r in enumerate(rr):
        for i in range(n):
            a=i/n*2*math.pi;x,z=r*math.cos(a),r*math.sin(a)
            h=-.12+ (0 if r<50 else 1.8*math.sin(a*3+1)+2.2*math.sin(a*5+r*.02))*min(1,(r-50)/60)*(1 if z>-40 else 0) if True else 0
            if z<-60: h=-3-(-z-60)*.05
            P.append((x,h,z));U.append((x/9,z/9))
    for k in range(len(rr)-1):
        for i in range(n):
            a=k*n+i;b=k*n+(i+1)%n;F+=[[a,b,b+n],[a,b+n,a+n]]
    P=np.array(P);N=np.tile([0,1,0],(len(P),1));add(P,N,U,fix(P,F,N),ED)
terrain()
hole=rect(-60,60,18.6,27.4).union(rect(-17.95,17.95,-16.95,18.95));ring=sbox(-34,-34,34,34).difference(hole)
ground(ring,M('gravel',(1.02,.95,.82),dens=.14,scale=9.),-.02)
exec(open('/home/claude/ev/py/more.py').read())
b=len(parts);lathe(0,.012,0,[(0,0),(.165,0),(.175,.015),(.175,.07),(.16,.085),(0,.085)],M('white',(.10,.10,.11),gloss=.6,cls='VL',grp='vac'),28);lathe(0,.097,.03,[(0,0),(.05,0),(.05,.018),(0,.02)],M('white',(.2,.2,.22),gloss=.7,cls='VL',grp='vac'),16);cbox(0,.0985,-.09,.05,.003,.012,M('white',(1,1,1),em=15,ems=1.2,cls='VL',grp='vac'));grpart(b,1.0,F0,-5.4)
special={'sheb':[],'curt':[],'glass':[],'water':[]}
for i,c in enumerate(CX):
    o=rect(c-.86,c+.86,4.06,6.98);special['sheb'].append(dict(c=c,poly=[c-.86,c+.86,4.06,6.98],z=-3.86+.05*(i%2),park=(-6.6 if c<0 else 6.6) if c!=0 else -6.6))
def curtain(grp,x0,x1,z,y0,y1,anchor,m,axis='z',n=26):
    w=x1-x0;nx=n*4;P=[];N=[];U=[];F=[]
    for j in range(3):
        for i in range(nx+1):
            t=i/nx;a=t*n*math.pi;dz=.055*math.sin(a)*(1+.15*math.sin(t*9+j));x=x0+t*w;y=y0+(y1-y0)*j/2;P.append((x,y,z+dz) if axis=='z' else (z+dz,y,x));sl=-math.cos(a)*.055*n*math.pi/w
            nn=np.array([sl,0,1.]);nn/=np.linalg.norm(nn);N.append(nn if axis=='z' else (nn[2],0,nn[0]));U.append((t*w*1.8/.55,y/.55))
    for j in range(2):
        for i in range(nx): q=j*(nx+1)+i;F+=[[q,q+1,q+nx+2],[q,q+nx+2,q+nx+1]]
    add(P,N,U,F,m(grp=grp,cls='VL'));special['curt'].append(dict(grp=grp,axis=axis,anchor=anchor))
CU=M('linen',(1.05,1.03,.98),gloss=.02)
curtain('cL1',-5.35,-.03,-4.52,F0+.02,3.52,-5.35,CU);curtain('cL2',.03,3.3,-4.52,F0+.02,3.52,3.3,CU,n=16)
curtain('cB1',-5.95,-2.25,-4.52,U0+.02,6.95,-5.95,CU,n=18);curtain('cB2',-2.2,1.0,-4.52,U0+.02,6.95,1.0,CU,n=16)
curtain('cK1',-1.5,2.45,-6.02,F0+.02,3.5,-1.5,CU,'x',n=20);curtain('cK2',2.5,6.1,-6.02,F0+.02,3.5,6.1,CU,'x',n=18)
# masin
def carm(q):
    n=q['mat'];b=n.replace('_body','')
    if n in('panel_gap','brake_disc','caliper','interior') and False: return None
    C=dict(paint=((.055,.085,.075),.95),chrome=((.75,.74,.72),.9),chrome_body=((.75,.74,.72),.9),mirror_glass=((.5,.5,.52),.95),reflector=((.7,.7,.7),.8),rim_machined=((.72,.72,.72),.8),rim_paint=((.45,.45,.45),.7),glass=((.04,.045,.05),1.),tire=((.035,.035,.035),.05),rubber=((.03,.03,.03),.05),leather=((.42,.24,.14),.2),lamp_red=((.4,.02,.02),.8),lamp_amber=((.6,.25,.04),.8),light_front=((.95,.93,.88),.9),light_rear=((.6,.03,.03),.8),backlight=((.1,.02,.02),.8),trim_gloss=((.02,.02,.02),.8))
    c,g=C.get(b,((.03,.03,.03),.2));m=M('white',tuple(np.array(c)**(1/2.2)),gloss=g,cls='CAR',grp='car')
    if b=='light_front': m.em=13;m.ems=2.5
    if b=='light_rear': m.em=14;m.ems=1.5
    return m
prop('classic-coupe',0,0,0,cls='CAR',grp='car',matf=carm)
json.dump(dict(n=len(parts)),open('/tmp/p.json','w'))
if __name__=='__main__':
    t={}
    for p in parts: k=(p['mat'].cls,p['mat'].grp);a=t.setdefault(k,[0,0]);a[0]+=len(p['idx']);a[1]+=len(p['pos'])
    for k in sorted(t): print(k,'tris',t[k][0],'verts',t[k][1])
    print('lights',len(lights),'glass',len(glass),'sprites',len(sprites))
