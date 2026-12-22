# ================= elave otaqlar, qaraj, bag, mehelle =================
for x,y,z,k,sd in SMALL: pot(x,z,.30 if k<.5 else .34,.46,(.80,.52,.36));[q.__setitem__('pos',q['pos']+np.array([0,y,0],np.float32)) for q in parts[-1:]];olive(x,z,k,y+.38,sd,n=230)
# --- asagi zal (pilleken) ---
ground(rect(6.2,8.7,-10.9,-5.0),M('wool',(.86,.50,.34),dens=.8),F0+.016);ground(rect(6.38,8.52,-10.72,-5.18),M('wool',(1.,.93,.82),dens=.8),F0+.019)
art('x',5.7,1,-9.6,1.2,1.5,1.5,k=2);panel(5.71,1.45,-5.15,1,0)
b=len(parts);cbox(0,0,0,1.5,.42,.42,V(WAL),.01);rounded(0,.42,0,1.46,.10,.40,.04,M('linen',(.95,.90,.82),cls='VL'));grpart(b,5.98,F0,-9.6,math.pi/2)
for k,z in enumerate(np.arange(-4.75,-4.1,.155)): pass
for x in np.arange(6.0,9.2,.14): box(x,x+.055,F0,2.35,-4.36,-4.315,V(WAL),skip='-z -y')
for x in(6.5,7.2,7.9,8.6): lathe(x,1.72,-4.42,[(0,0),(.022,0),(.022,.05),(0,.05)],BRV,8);
for x,c in((6.5,(.35,.24,.17)),(7.2,(.18,.24,.30)),(8.6,(.80,.76,.68))): rounded(x,.98,-4.47,.42,.78,.13,.05,M('wool',c,cls='VL'),puff=.02)
tube([(9.33,F0+.95,-5.0),(9.33,F0+.95+3.83,-5.2-19*.29-.2)],.022,V(WAL),8)
for i in range(0,20,2):
    y=F0+(i+1)*(3.83/20);z=-5.35-i*.29;tube([(9.33,y-.02,z),(9.33,y+.93,z)],.008,BRV,5)
prop('potted-aspidistra',8.9,F0,-11.2,yaw=.4,s=1.15);lathe(6.6,1.35,-11.655,[(0,0),(.0,0)],BRV,3) if 0 else None
extrude(affinity.scale(rect(-1,1,-1,1).buffer(0),1,1) if 0 else Polygon([(6.55+.42*math.cos(a),1.85+.42*math.sin(a)) for a in np.linspace(0,2*math.pi,40,endpoint=False)]),'z',-11.69,-11.665,M('white',(.82,.86,.88),gloss=.97,cls='VL'),caps='1',sides=False)
# --- yuxari zal: oxu kunci ---
ground(rect(5.95,8.7,-10.6,-7.2),M('wool',(.42,.52,.52),dens=.8),U0+.016);shelf(5.70,U0,-9.0,2.5,2.35,math.pi/2,11)
prop('armchair',7.6,U0,-9.9,yaw=-.7,s=1.1,tint=(1.,.98,1.05));prop('armchair',7.7,U0,-7.6,yaw=-2.3,s=1.1,tint=(1.,.98,1.05));lathe(7.9,U0,-8.75,[(0,0),(.26,0),(.28,.03),(.05,.06),(.05,.44),(.30,.46),(.30,.49),(0,.49)],V(WAL),26);vase(7.9,U0+.49,-8.75,.9)
tube([(8.75,U0,-10.9),(8.75,U0+1.72,-10.9),(8.6,U0+1.9,-10.75),(8.35,U0+1.93,-10.55)],.014,BRV,8);lathe(8.75,U0,-10.9,[(0,0),(.17,0),(.17,.02),(0,.02)],BRV,20);lathe(8.35,U0+1.60,-10.55,[(0,.02),(.21,0),(.14,.27),(0,.28)],M('linen',(1,.9,.72),em=STU,ems=1.1,cls='VL'),22);sph(STU,(8.35,U0+1.54,-10.55),.11,1.2,.55)
prop('potted-houseplant',6.3,U0,-4.95,yaw=2.1,s=1.15);art('z',-4.3,-1,8.5,5.0,.9,1.2,k=0) if 0 else None;panel(5.71,U0+1.45,-6.75,1,0)
# --- hamam ve qarderob ---
ground(rect(-10.68,-6.2,-7.0,-4.32),M('marble',gloss=.7,dens=1.),U0+.012);prop('bathtub',-9.15,U0+.012,-5.55,yaw=0,s=1.0,gl=.7)
tube([(-7.95,U0,-5.55),(-7.95,U0+.92,-5.55),(-8.05,U0+.99,-5.55),(-8.25,U0+.98,-5.55),(-8.27,U0+.93,-5.55)],.017,BRV,8)
cbox(-6.42,U0+.42,-7.9,.46,.42,1.7,V(WAL),.01);cbox(-6.42,U0+.84,-7.9,.50,.035,1.74,V(MAR),.006);lathe(-6.42,U0+.875,-8.3,[(0,0),(.12,0),(.19,.10),(.18,.105),(.11,.015),(0,.015)],M('white',(.96,.95,.93),gloss=.7,cls='VL'),24);lathe(-6.42,U0+.875,-7.5,[(0,0),(.12,0),(.19,.10),(.18,.105),(.11,.015),(0,.015)],M('white',(.96,.95,.93),gloss=.7,cls='VL'),24)
extrude(rect(-8.6,-7.2,5.15,6.25).buffer(.12),'x',-6.21,-6.185,M('white',(.82,.86,.88),gloss=.97,cls='VL'),caps='0',sides=False);area(BED,(-6.30,6.5,-7.9),(0,0,.75),(.03,0,0),(-1,-.25,0),.8)
box(-6.24,-6.2,6.46,6.49,-8.65,-7.15,M('white',(1,.88,.68),em=BED,ems=1.2,cls='VL'))
r_=np.random.default_rng(8);cbox(-8.4,U0+2.05,-10.88,3.5,.03,.03,BRV)
for x in np.arange(-10.,-6.75,.115):
    if r_.random()<.88:
        c=BC[r_.integers(0,8)];L_=r_.uniform(.70,1.12);t=U0+1.98;w=.21;extrude(Polygon([(-10.87-w*.92,t-L_),(-10.87+w*.92,t-L_),(-10.87+w,t-.13),(-10.87+.07,t),(-10.87-.07,t),(-10.87-w,t-.13)]),'x',x-.026,x+.026,M('linen',c,cls='VL'));tube([(x,t-.01,-10.87),(x,t+.09,-10.87)],.004,BRV,3)
prop('potted-aspidistra',-10.2,U0,-4.85,yaw=1.2,s=1.0);panel(-6.19,U0+1.45,-6.7,-1,0);panel(.98 if 0 else 1.01,U0+1.45,-6.45,-1,0) if 0 else panel(-6.01,U0+1.45,-6.75,1,0)
# --- kabinet ---
art('x',5.5,-1,-8.7,5.05,1.5,1.5,k=1);panel(1.19,U0+1.45,-6.6,1,0)
# --- metbex ---
cbox(-10.08,1.12,-4.0,.02,.52,.62,M('white',(.02,.02,.025),gloss=.95,cls='VL'));cbox(-10.075,1.50,-4.0,.022,.05,.30,M('white',(1,1,1),em=15,ems=.8,cls='VL'));cbox(-10.08,1.72,-4.0,.02,.40,.62,M('white',(.02,.02,.025),gloss=.95,cls='VL'))
for y in(1.62,2.02): cbox(-10.56,y,-5.75,.26,.03,1.5,V(WAL))
for k,z in enumerate(np.arange(-6.35,-5.1,.17)):
    c=BC[(k*3)%8];lathe(-10.54,1.65,z,[(0,0),(.05,0),(.055,.02),(.055,.13),(.04,.15),(0,.15)],M('white',c,gloss=.35,cls='VL'),12)
    if k%2==0: lathe(-10.54,2.05,z,[(0,0),(.06,0),(.10,.07),(.095,.075),(.05,.01),(0,.01)],M('white',(.93,.90,.84),gloss=.45,cls='VL'),16)
cbox(-10.45,F0,1.75,.42,.74,2.4,V(WAL(rot=1)),.01);vase(-10.45,F0+.74,1.1,1.2);lathe(-10.45,F0+.74,2.5,[(0,0),(.07,0),(.075,.05),(.05,.16),(.02,.18),(0,.18)],V(MAR),18);lathe(-10.45,F0+.90,2.5,[(.02,0),(.15,0),(.11,.22),(0,.22)],M('linen',(1,.9,.72),em=KIT,ems=1.3,cls='VL'),22);sph(KIT,(-10.45,F0+1.02,2.5),.10,.7,.5);panel(-5.63,1.45,-2.6,-1,0) if 0 else panel(-5.81,1.45,1.2,-1,0)
# --- qaraj ---
for x in(7.0,9.5): area(FAC,(x,3.52,1.2),(.05,0,0),(0,0,2.2),(0,-1,0),2.6);box(x-.05,x+.05,3.54,3.60,-1.0,3.4,M('white',(1,.92,.80),em=FAC,ems=1.7,cls='VL'))
b=len(parts);MT=M('white',(.22,.23,.24),gloss=.4,cls='VL')
for a in(-1.1,0,1.1): cbox(a,0,.02,.04,2.2,.04,MT);cbox(a,0,.42,.04,2.2,.04,MT)
r_=np.random.default_rng(3)
for y in(.35,.95,1.55,2.12):
    cbox(0,y,.22,2.24,.03,.46,MT);u=-1.0
    while u<.9: w=r_.uniform(.22,.42);r_.random()<.8 and cbox(u+w/2,y+.03,.22,w*.92,r_.uniform(.18,.36),.36,M('white',[(.62,.47,.32),(.30,.36,.40),(.82,.78,.70),(.60,.24,.16)][r_.integers(0,4)],cls='VL'),.01);u+=w+.03
grpart(b,8.25,.02,-3.84,0)
b=len(parts);cbox(0,0,.06,.30,.44,.12,M('white',(.94,.94,.93),gloss=.5,cls='VL'),.03);cbox(0,.28,.122,.18,.03,.004,M('white',(1,1,1),em=15,ems=1.3,cls='VL'));tube([(.0,.02,.1),(.05,-.35,.12),(.25,-.62,.14),(.45,-.35,.12),(.40,.08,.10),(.22,.18,.10)],.017,BLK(cls='VL'),7);grpart(b,10.69,1.25,3.0,-math.pi/2)
for k in range(4): lathe(6.35,.02+k*.21,-3.2,[(.17,0),(.31,.0),(.335,.04),(.335,.16),(.31,.20),(.17,.20)],M('white',(.05,.05,.055),cls='VL',gloss=.1),24)
def bike(x,y,z,yaw,c):
    b=len(parts);RB=M('white',(.04,.04,.045),cls='VL');m=M('white',c,gloss=.6,cls='VL')
    for o in(-.52,.52): tube([(o+.33*math.cos(a),.34+.33*math.sin(a),0) for a in np.linspace(0,2*math.pi,21)],.017,RB,5);[tube([(o,.34,0),(o+.32*math.cos(a),.34+.32*math.sin(a),0)],.003,MT,3) for a in np.linspace(0,2*math.pi,10)[:-1]]
    for q in([(-.52,.34,0),(-.08,.32,0),(-.2,.78,0),(-.52,.34,0)],[(-.08,.32,0),(.36,.76,0),(-.18,.72,0)],[(.52,.34,0),(.34,.86,0)]): tube(q,.018,m,6)
    cbox(-.21,.80,0,.24,.05,.11,RB,.02);tube([(.30,.92,-.25),(.36,.90,0),(.30,.92,.25)],.014,RB,5);grpart(b,x,y,z,yaw)
bike(6.08,.02,.6,math.pi/2+.06,(.62,.20,.14));bike(6.32,.02,2.6,math.pi/2-.05,(.16,.33,.36));cbox(10.55,.02,-1.6,.30,.95,1.0,M('white',(.90,.90,.89),gloss=.4,cls='VL'),.02);cbox(10.395,.62,-1.6,.006,.02,.5,M('white',(1,1,1),em=15,ems=1.,cls='VL'))
# --- terras isiqlari ve bitkiler ---
for i,z in enumerate(np.linspace(-2.6,4.8,8)):
    for x in(-9.4,-7.2): lathe(x,6.36+.05*math.sin(i*2.1+x),z,[(0,0),(.035,.01),(.045,.05),(.02,.09),(0,.1)],M('white',(1,.84,.58),em=FAC,ems=2.,cls='VL'),10);sprites.append((x,6.4,z,FAC,.34))
for z in(-1.6,1.2,4.0): sph(FAC,(-8.3,6.2,z),.10,.95)
for z in(-2.6,.1,2.8): 
    cbox(-10.5,4.02,z+.9,.34,.42,1.9,M('plaster',(.80,.52,.36),cls='VL'),.02);bush(-10.5,z+.45,.28,.55,'lavender',12,int(z*10)+50,y=4.4);bush(-10.5,z+1.35,.28,.55,'lavender',12,int(z*10)+60,y=4.4)
pot(-6.35,5.7,.32,.5);parts[-1]['pos']+=np.array([0,4.02,0],np.float32);olive(-6.35,5.7,.5,4.44,31,n=230)
# --- musahide kameralari, domofon ---
cctv(-5.85,3.35,6.52,.3,1);cctv(10.9,3.3,7.02,.1,1);cctv(-10.9,3.3,6.52,-.5,1);cctv(-1.85,3.75,19.21,-.5,.9);cctv(2.0,3.3,-1.75,-.4,1);cctv(10.9,6.3,-12.02,.3,-1);cctv(-10.9,6.3,-12.02,-.3,-1);cctv(5.55,2.42,19.10,.5,.9)
panel(1.98,1.35,19.20,0,1,.11,.17);panel(5.30,1.42,-4.0,0,1,.10,.15);panel(5.55,1.25,19.09,0,1,.11,.17)
# --- bag: ekin yataqlari, skamya, cigir daslari ---
for z in(-3.2,-.2,2.8,5.8):
    extrude(rect(13.6,16.2,z-.65,z+.65).difference(rect(13.68,16.12,z-.57,z+.57)),'y',0,.42,V(WAL),V(WAL),V(WAL));ground(rect(13.68,16.12,z-.57,z+.57),M('gravel',(.40,.30,.22),cls='VL'),.36)
    for x in(14.1,14.7,15.3,15.8): bush(x,z,.30,.42,'olive',9,int(x*10+z),(.75,1.05,.45) if x<15 else (.95,.9,.5),y=.34)
for i in range(7): t=i/6;x=-11.9-3.0*t;z=7.4-2.2*t+.35*math.sin(t*6);lathe(x,.0,z,[(0,0),(.36,0),(.38,.02),(.36,.035),(0,.035)],V(PAV),14)
b=len(parts)
for k in range(4): cbox(0,.42,-.18+k*.12,1.7,.035,.10,V(TIM))
for k in range(3): cbox(0,.60+k*.13,-.27,1.7,.10,.03,V(TIM))
for a in(-.7,.7): cbox(a,0,-.02,.05,.42,.42,BRV);cbox(a,.42,-.27,.04,.50,.03,BRV)
grpart(b,-15.4,0,4.9,math.pi/2)
# ================= mehelle =================
TN=[(1.,.97,.92),(.96,.90,.80),(1.03,1.01,.98),(.92,.84,.72),(.98,.94,.90)]
r=np.random.default_rng(21);GRN=M('lawn',cls='VL');FD=M('white',(.10,.12,.14),gloss=.7,cls='VL');NW=M('stone',cls='VL')
def nhouse(x,z,w,d,h,near=1,front=1):
    tn=TN[r.integers(0,5)];m=NW(tint=tuple(np.array(tn)*r.uniform(.92,1.04)),layer='plaster' if r.random()<.45 else 'stone');cp=NW(tint=(.92,.88,.82))
    ys=[0.,h*.5,h-.02];xs=np.linspace(x-w/2,x+w/2,3);zs=np.linspace(z-d/2,z+d/2,3)
    for a in range(2):   # divarlar bolunur ki isiq duz paylansin
        for c in range(2):
            for s in(-1,1):
                P=[(xs[a],ys[c],z+s*d/2),(xs[a+1],ys[c],z+s*d/2),(xs[a+1],ys[c+1],z+s*d/2),(xs[a],ys[c+1],z+s*d/2)];n=np.tile([0,0,s],(4,1));add(P,n,buv(np.array(P),np.array([0,0,1]),m),fix(np.array(P,float),[[0,1,2],[0,2,3]],n),m)
                P=[(x+s*w/2,ys[c],zs[a]),(x+s*w/2,ys[c],zs[a+1]),(x+s*w/2,ys[c+1],zs[a+1]),(x+s*w/2,ys[c+1],zs[a])];n=np.tile([s,0,0],(4,1));add(P,n,buv(np.array(P),np.array([1,0,0]),m),fix(np.array(P,float),[[0,1,2],[0,2,3]],n),m)
    box(x-w/2-.16,x+w/2+.16,h,h+.16,z-d/2-.16,z+d/2+.16,cp,skip='-y');box(x-w/2,x+w/2,h+.16,h+.62,z-d/2,z+d/2,m,skip='-y')
    if near: box(x-w*.32,x-w*.05,h+.62,h+2.2,z-d*.2,z+d*.15,m,skip='-y');cbox(x+w*.25,h+.62,z,1.2,.9,.9,NW(tint=(.7,.72,.74),layer='plaster'))
    fl=int(h//2.9);k=int((w-1.2)//2.1);dr=r.integers(0,max(k,1))
    for f in range(fl):
        for i in range(k):
            cx=x-w/2+1.5+i*(w-3.)/max(k-1,1)
            for s in(-1,1):
                y0=f*3+(.95 if not(f==0 and i==dr and s==front) else .05);on=r.random()<.42;H_=1.25 if y0>f*3+.5 else 2.0;a_=arch(cx,1.0,y0,y0+H_,n=5);zz=z+s*(d/2+.015)
                g=M('white',(1,.80,.52) if on else (.13,.17,.20),em=CITY if on else None,ems=.75 if on else 0,cls='VL',gloss=.8)
                if H_>1.5: g=V(TIM)
                extrude(a_,'z',zz-.005,zz+.005,g,caps='1' if s>0 else '0',sides=False)
                if near and s==front: extrude(a_.buffer(.11).difference(a_.buffer(-.005)).intersection(rect(cx-3,cx+3,y0-.1,y0+4)),'z',min(zz,zz+s*.07),max(zz,zz+s*.07),cp,caps='1' if s>0 else '0')
        for i in range(int((d-1.6)//2.6)):
            for s in(-1,1):
                on=r.random()<.38;a_=arch(z-d/2+1.9+i*2.6,.9,f*3+1.,f*3+2.2,n=4);xx=x+s*(w/2+.015);extrude(a_,'x',xx-.005,xx+.005,M('white',(1,.80,.52) if on else (.13,.17,.20),em=CITY if on else None,ems=.75 if on else 0,cls='VL',gloss=.8),caps='1' if s>0 else '0',sides=False)
def nwall(ax,a,b_,c,h=1.95,t=.26):
    n=max(1,int(abs(b_-a)//7));q=np.linspace(a,b_,n+1)
    for i in range(n):
        if ax=='z': box(q[i],q[i+1],0,h,c-t/2,c+t/2,NW(tint=(.97,.94,.88)),skip='-y');box(q[i],q[i+1],h,h+.09,c-t/2-.05,c+t/2+.05,NW(tint=(.90,.85,.77)),skip='-y')
        else: box(c-t/2,c+t/2,0,h,q[i],q[i+1],NW(tint=(.97,.94,.88)),skip='-y');box(c-t/2-.05,c+t/2+.05,h,h+.09,q[i],q[i+1],NW(tint=(.90,.85,.77)),skip='-y')
def grid(x0,x1,z0,z1,m,y,s=8.):
    for a in np.arange(x0,x1-.1,s):
        for c in np.arange(z0,z1-.1,s): ground(rect(a,min(a+s,x1),c,min(c+s,z1)),m,y)
# qarsi teref: seki, hasar, qapilar, evler
ground(rect(-60,60,27.4,29.25),M('paving',(.86,.85,.84),dens=.14),.0);box(-60,60,-.1,.0,27.4,27.55,M('plaster',(.8,.78,.75),dens=.2),skip='-y +z')
X=[-60,-44,-29.5,-15,.6,16,30.5,45,60]
for i in range(8):
    a,c=X[i],X[i+1];g0=a+(2.2 if i%2 else c-a-5.4);nwall('z',a,g0,29.4);nwall('z',g0+3.2,c,29.4)
    for q in(g0-.18,g0+3.38): cbox(q,0,29.4,.44,2.35,.44,NW(tint=(.97,.94,.88)));cbox(q,2.35,29.4,.54,.08,.54,NW(tint=(.90,.85,.77)))
    cm=[V(TIM),M('white',(.17,.20,.20),gloss=.4,cls='VL'),V(WAL)][i%3];box(g0+.04,g0+3.16,.08,1.95,29.36,29.44,cm)
    nwall('x',29.5,54,c) if i<7 else None;grid(a,c,29.5,54,GRN,-.01);ground(rect(g0+.2,g0+3.0,29.5,35.),NW(layer='paving'),.0)
    w=r.uniform(9.5,12);nhouse((a+c)/2+r.uniform(-.8,.8),40.5+r.uniform(-1,1.2),min(w,c-a-2.6),r.uniform(8.5,10.5),6.2 if i%3!=1 else 3.4,1,-1)
    for t in range(2): shrub(a+1.6+t*(c-a-3.2),30.6,.7,300+i*2+t,(.85,1.,.65),n=46)
for i,(x,z,h) in enumerate(((-52,66,6),(-33,68,3.5),(-14,65,6.3),(6,69,6),(25,66,3.5),(44,68,6.3),(63,64,6))): nhouse(x,z,12+i%3,10,h,0,-1)
# eyni terefdeki qonsular
for s in(-1,1):
    nwall('z',*(sorted((s*18.,s*24.))),18.77,2.25,.35);nwall('z',*(sorted((s*27.4,s*60.))),18.77,2.25,.35);box(min(s*24.05,s*27.35),max(s*24.05,s*27.35),.08,2.0,18.74,18.82,V(WAL) if s>0 else V(TIM))
    for q in(24.,27.4): cbox(s*q,0,18.77,.5,2.6,.5,NW(tint=(.97,.94,.88)));cbox(s*q,2.6,18.77,.62,.09,.62,NW(tint=(.90,.85,.77)))
    nwall('x',-16.7,18.6,s*37.5,2.);nwall('z',*(sorted((s*18.,s*60.))),-16.77,2.);grid(min(s*18.,s*60),max(s*18.,s*60),-16.7,18.6,GRN,-.015);ground(rect(min(s*24.2,s*27.2),max(s*24.2,s*27.2),6,18.6),NW(layer='paving'),.0)
    nhouse(s*28.5,.5,12.5,11,6.2 if s<0 else 3.4,1,1);nhouse(s*48.5,-1,13,11,3.4 if s<0 else 6.3,1,1);[cypress(s*(20.2+k*2.1),16.6,4.4+k%2*.5,80+k+int(s)) for k in range(2)]
# simal: alcaq evler, deniz gorunsun
for x,z,w,h in((-40,-34,12,3.4),(-19,-38,11,3.4),(24,-36,12,3.4),(44,-33,12,6.2)): nhouse(x,z,w,9,h,0,1)
# uzaq seher silueti
for i in range(58):
    a=r.uniform(-.15,math.pi+.15);R_=r.uniform(95,250);x,z=R_*math.cos(a),R_*math.sin(a);w,d,h=r.uniform(11,20),r.uniform(10,16),r.choice([4,7,7,10,13,16 if R_>150 else 7]);tn=np.array(TN[r.integers(0,5)])*.95
    box(x-w/2,x+w/2,-2.5,h,z-d/2,z+d/2,NW(tint=tuple(tn),layer='plaster'),skip='-y')
    s=-1 if z>0 else 1
    for f in range(int(h//3.2)):
        for k in range(int(w//3.4)):
            if r.random()<.36: xx=x-w/2+1.8+k*3.4;P=np.array([(xx-.55,f*3.2+1,z+s*(d/2+.04)),(xx+.55,f*3.2+1,z+s*(d/2+.04)),(xx+.55,f*3.2+2.3,z+s*(d/2+.04)),(xx-.55,f*3.2+2.3,z+s*(d/2+.04))],float);n=np.tile([0,0,s],(4,1));g=M('white',(1,.80,.52),em=CITY,ems=.6,cls='VL');add(P,n,np.zeros((4,2)),fix(P,[[0,1,2],[0,2,3]],n),g)
