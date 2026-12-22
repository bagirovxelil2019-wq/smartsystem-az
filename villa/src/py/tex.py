import numpy as np, os, cv2
from PIL import Image, ImageDraw, ImageFilter
A='/home/claude/ev/assets/';P='/home/claude/ev/out/props/';O='/home/claude/ev/out/tex/';os.makedirs(O,exist_ok=True)
S=512;rng=np.random.default_rng(7)
def load(f,s=S): return np.asarray(Image.open(f).convert('RGB').resize((s,s),Image.LANCZOS)).astype(np.float32)/255
def recolor(a,mean,con=1.,sat=1.):
    g=a.mean(-1,keepdims=True); a=g+(a-g)*sat; m=a.mean((0,1)); return np.clip((a/m-1)*con+1,0,3)*np.array(mean)/255
def save(i,n,a,al=None):
    a=np.clip(a,0,1);im=(a*255+.5).astype(np.uint8)
    if al is not None: im=np.dstack([im,(np.clip(al,0,1)*255).astype(np.uint8)])
    Image.fromarray(im).save(f'{O}{i:02d}-{n}.png')
def noise(s=S,oct=(4,8,16,32,64),p=.6):
    t=np.zeros((s,s));a=1
    for o in oct:
        n=rng.random((o,o));n=np.pad(n,((0,1),(0,1)),mode='wrap');yy,xx=np.mgrid[0:s,0:s]*o/s;y=yy.astype(int);x=xx.astype(int);fy=yy-y;fx=xx-x;fy=fy*fy*(3-2*fy);fx=fx*fx*(3-2*fx)
        t+=a*((n[y,x]*(1-fx)+n[y,x+1]*fx)*(1-fy)+(n[y+1,x]*(1-fx)+n[y+1,x+1]*fx)*fy);a*=p
    return (t-t.min())/(t.max()-t.min())
yy,xx=np.mgrid[0:S,0:S]/S
save(0,'stone',recolor(load(A+'marble.jpg'),(226,212,189),.62,.55))
save(1,'plaster',recolor(load(A+'wall.jpg'),(234,227,215),1.6,.5)*(1-.035*noise()[...,None]))
save(2,'paving',recolor(load(A+'ground.jpg'),(206,195,175),.42,.35))
save(3,'batten',recolor(load(A+'floor.jpg'),(128,97,69),.75,.42))
save(4,'oak',recolor(load(A+'wood.jpg'),(184,149,108),1.5,.82))
# chevron parket
w=np.asarray(Image.open(A+'wood.jpg').convert('RGB').resize((1024,1024))).astype(np.float32)/255
cols=4;u=xx*cols;c=np.floor(u).astype(int);fx=u-c;sgn=np.where(c%2==0,1,-1);v=yy*cols*1.0+np.where(sgn>0,fx,1-fx)*.9;pl=5;pv=v*pl;pid=np.floor(pv).astype(int);fv=pv-pid
pid=pid%(cols*pl);r=rng.random((cols,cols*pl))[c,pid];r2=rng.random((cols,cols*pl))[c,pid]
tx=((fx*170+r*700)%1024).astype(int);ty=((fv*46+r2*900)%1024).astype(int)
pq=w[ty,tx]*(.80+.34*r[...,None]);edge=np.minimum(np.minimum(fv,1-fv)*1.0/pl*cols*0+np.minimum(fv,1-fv)*S/(cols*pl),np.minimum(fx,1-fx)*S/cols)
pq*=(.62+.38*np.clip(edge/1.6,0,1))[...,None]
save(5,'parquet',recolor(pq,(148,113,79),1.0,.80))
save(6,'lawn',recolor(load(A+'lawn.jpg'),(104,116,62),1.0,.95))
save(7,'asphalt',recolor(load(A+'gravel.jpg'),(92,90,88),.8,.5))
m=noise(oct=(3,6,12,24,48));m2=noise(oct=(5,10,20,40));vein=np.exp(-np.abs(np.sin((xx*2+m*2.2)*np.pi*2))*9)*m2**1.2+np.exp(-np.abs(np.sin((yy*3+xx+m2*1.7)*np.pi*2))*16)*.35*m
save(8,'marble',np.array([.92,.905,.88])*(1-.42*np.clip(vein,0,1))[...,None]*(1-.05*m[...,None]))
wv=(.5+.5*np.sin(xx*np.pi*2*96))*(.5+.5*np.sign(np.sin(yy*np.pi*2*48)))+(.5+.5*np.sin(yy*np.pi*2*96))*(.5-.5*np.sign(np.sin(xx*np.pi*2*48)))
save(9,'linen',np.array([.86,.83,.77])*(.86+.16*wv+.05*(rng.random((S,S))-.5)+.05*noise(oct=(16,32,64,128)))[...,None])
b=noise(oct=(48,96,128),p=.9);save(10,'wool',np.array([.87,.84,.78])*(.70+.36*b)[...,None])
save(11,'bark',recolor(load(A+'bark.jpg'),(122,106,90),1.05,.35))
n=24;gx=np.floor(xx*n).astype(int);gy=np.floor(yy*n).astype(int);R=rng.random((n,n));fxx=xx*n-gx;fyy=yy*n-gy;gr=np.minimum(np.minimum(fxx,1-fxx),np.minimum(fyy,1-fyy))
mo=(np.array([.42,.70,.72])*(1-R[gy,gx][...,None]*.45)+np.array([.05,.06,.05])*R[gx,gy][...,None]);mo=np.where((gr>.055)[...,None],mo,np.array([.8,.83,.8]));save(12,'mosaic',mo)
save(13,'gravel',recolor(load(A+'rock.jpg'),(200,186,161),.55,.5))
save(14,'white',np.ones((S,S,3)))
# sebeke: 8-guseli ulduz sebekesi, rengli suse
im=Image.new('L',(S*2,S*2),0);d=ImageDraw.Draw(im);N=4;q=S*2/N
def L(x0,y0,x1,y1,wd=13):
    for ox in(-1,0,1):
        for oy in(-1,0,1): d.line([(x0+ox*S*2,y0+oy*S*2),(x1+ox*S*2,y1+oy*S*2)],fill=255,width=wd)
import math
for i in range(N):
    for j in range(N):
        cx,cy=(i+.5)*q,(j+.5)*q
        for R0,rot in((.36*q,0),(.36*q,45)):
            pts=[(cx+R0*math.cos(math.radians(rot+45+90*k)),cy+R0*math.sin(math.radians(rot+45+90*k))) for k in range(4)]
            for k in range(4): L(*pts[k],*pts[(k+1)%4])
        for k in range(8):
            a=math.radians(45*k);a2=math.radians(45*k)
            r0=.36*q;r1=.5*q/max(abs(math.cos(a)),abs(math.sin(a)));L(cx+r0*math.cos(a),cy+r0*math.sin(a),cx+r1*math.cos(a),cy+r1*math.sin(a))
lat=np.asarray(im.resize((S,S),Image.LANCZOS)).astype(np.float32)/255
gc=np.zeros((S,S,3));cx=(xx*N)%1-.5;cy=(yy*N)%1-.5;rad=np.hypot(cx,cy);oct_=np.maximum(np.maximum(abs(cx),abs(cy)),(abs(cx)+abs(cy))/1.414)
sel=(np.floor(xx*N)+np.floor(yy*N)).astype(int)%2
gc[:]=(.96,.80,.50);gc[(oct_<.255)&(sel==0)]=(.90,.36,.16);gc[(oct_<.255)&(sel==1)]=(.12,.42,.66);gc[(oct_>.40)]=(.20,.55,.50)
wd=np.array([.36,.225,.13])*(.85+.3*noise(oct=(8,64,128)))[...,None]
save(15,'shebeke',gc*(1-lat[...,None])+wd*lat[...,None],.42+.58*lat)
def sum_mean(s,ww): return s.sum((0,1))/ww.sum()
def leaf(f,hue,sat,br):
    a=np.asarray(Image.open(f).convert('RGBA').resize((S,S),Image.LANCZOS)).astype(np.float32)/255;al=a[...,3];g=a[...,:3].mean(-1,keepdims=True);c=g*np.array(hue)*br;
    # sahe renginin kenara dasmasi
    solid=np.where((al>.5)[...,None],c,0);w_=(al>.5).astype(np.float32)
    s=cv2.GaussianBlur(solid.astype(np.float32),(0,0),9);ww=cv2.GaussianBlur(w_,(0,0),9)[...,None]
    return np.where((al>.5)[...,None],c,np.where(ww>.02,s/np.maximum(ww,.02),sum_mean(s,ww))),al
c,al=leaf(A+'ash.png',(1.02,1.10,.80),1,1.35);save(16,'olive',c,al)
# sərv / şam: iynə budaq
def spray(kind):
    im=Image.new('RGBA',(1024,1024),(0,0,0,0));d=ImageDraw.Draw(im);r=np.random.default_rng(3)
    if kind=='cyp':
        for b in range(70):
            t=r.random()**.8;x=512+(r.random()-.5)*60*(1-t);y=1010-t*960;side=1 if b%2 else -1;L_=(230*(1-t)+70);a=math.radians(-90+side*(20+r.random()*32))
            for k in range(30):
                u=k/30;px=x+math.cos(a)*L_*u;py=y+math.sin(a)*L_*u
                for s in(-1,1):
                    aa=a+s*.75;l=34*(1-u*.6);g=70+int(r.random()*70);d.line([(px,py),(px+math.cos(aa)*l,py+math.sin(aa)*l)],fill=(int(g*.62),g,int(g*.50),255),width=9)
    if kind=='grass':
        for b in range(120):
            x=512+(r.random()-.5)*430;h=350+r.random()*600;lean=(r.random()-.5)*330+(x-512)*.55;g=95+int(r.random()*70);pts=[]
            for k in range(14):
                u=k/13;pts.append((x+lean*u*u,1020-h*u))
            lav=r.random()<.45
            for k in range(13): d.line([pts[k],pts[k+1]],fill=(int(g*.86),g,int(g*.62),255),width=max(2,int(9*(1-k/14))))
            if lav:
                for k in range(26):
                    u=.70+.30*k/26;px=x+lean*u*u;py=1020-h*u;s=11;v=120+int(r.random()*60);d.ellipse([px-s+r.integers(-7,7),py-s,px+s,py+s],fill=(int(v*.80),int(v*.62),v,255))
    a=np.asarray(im.resize((S,S),Image.LANCZOS)).astype(np.float32)/255;Image.fromarray((a*255).astype(np.uint8)).save('/tmp/_sp.png')
    al=a[...,3];sol=np.where((al>.4)[...,None],a[...,:3]/np.maximum(al,.4)[...,None],0);w_=(al>.4).astype(np.float32)
    s=cv2.GaussianBlur(sol.astype(np.float32),(0,0),8);ww=cv2.GaussianBlur(w_,(0,0),8)[...,None]
    return np.where((al>.4)[...,None],sol,np.where(ww>.02,s/np.maximum(ww,.02),sum_mean(s,ww))),al
c,al=spray('cyp');save(17,'cypress',c,al);c,al=spray('grass');save(18,'lavender',c,al)
save(19,'bookshelf',load(P+'bookshelf-2.jpeg'));save(20,'chair',load(P+'dining-chair-2.jpeg'))
def rgba(f):
    a=np.asarray(Image.open(f).convert('RGBA').resize((S,S),Image.LANCZOS)).astype(np.float32)/255;return a[...,:3],a[...,3]
c,al=rgba(P+'potted-houseplant-1.png');save(21,'hpleaf',c*1.25,al)
c,al=rgba(P+'potted-aspidistra-4.png');save(22,'aspleaf',c*1.3,al)
a=Image.new('RGB',(S,S));a.paste(Image.open(P+'potted-houseplant-4.png').convert('RGB').resize((S,S//2)),(0,0));a.paste(Image.open(P+'potted-aspidistra-1.png').convert('RGB').resize((S,S//2)),(0,S//2));save(23,'pots',np.asarray(a).astype(np.float32)/255)
# divar panosu: xezri / qoruq ruhunda abstrakt
im=Image.new('RGB',(1024,1024),(226,214,192));d=ImageDraw.Draw(im);cs=[(150,62,38),(28,62,78),(201,148,72),(94,104,72),(52,42,36)]
r=np.random.default_rng(11)
d.ellipse([560,120,860,420],fill=cs[2])
for k in range(7):
    y=430+k*85;pts=[(0,1024),(0,y)]+[(x,y+math.sin(x/170+k*1.3)*46+math.sin(x/61+k)*12) for x in range(0,1025,16)]+[(1024,1024)];col=[cs[1],(74,112,118),(142,160,150),(206,180,136),cs[0],(96,44,30),cs[4]][k];d.polygon(pts,fill=col)
an=np.asarray(im.resize((S,S),Image.LANCZOS)).astype(np.float32)/255;save(24,'art',an*(.93+.1*noise(oct=(64,128)))[...,None])
import glob
fs=sorted(glob.glob(O+'*.png'));T=Image.new('RGB',(9*170,3*185),(90,120,170))
for i,f in enumerate(fs):
    q_=Image.open(f).convert('RGBA').resize((166,166));T.paste(q_,((i%9)*170,(i//9)*185),q_);ImageDraw.Draw(T).text(((i%9)*170,(i//9)*185+168),os.path.basename(f))
T.save('/tmp/texs.jpg',quality=88);print(len(fs))
