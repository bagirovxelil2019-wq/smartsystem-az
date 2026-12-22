# Hendese koməkçiləri. y yuxari, x serq, z cenub (kuce terefi)
import numpy as np, math, json
import mapbox_earcut as earcut
from shapely.geometry import Polygon, box as sbox, MultiPolygon
from shapely.ops import unary_union
from shapely import affinity
L=dict(stone=0,plaster=1,paving=2,batten=3,oak=4,parquet=5,lawn=6,asphalt=7,marble=8,linen=9,wool=10,bark=11,mosaic=12,gravel=13,white=14,shebeke=15,olive=16,cypress=17,lavender=18,bookshelf=19,chair=20,hpleaf=21,aspleaf=22,pots=23,art=24)
SC=dict(stone=1.9,plaster=3.,paving=2.4,batten=1.3,oak=1.6,parquet=1.7,lawn=4.5,asphalt=3.,marble=2.6,linen=.55,wool=.6,bark=1.1,mosaic=1.2,gravel=4.,white=1.)
# orta albedo (mono, xetti)
import glob
from PIL import Image
def lin(c): c=np.asarray(c,float); return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
ALB={}
for f in glob.glob('/home/claude/ev/out/tex/*.png'):
    a=np.asarray(Image.open(f).convert('RGBA')).astype(float)/255; w=a[...,3:]>.5; c=lin(a[...,:3]); ALB[int(f.split('/')[-1][:2])]=((c*w).sum((0,1))/w.sum())
class M:
    def __init__(s,layer,tint=(1,1,1),gloss=.1,em=None,ems=0.,dens=1.,cls='LM',grp='static',scale=None,rot=0,metal=0,twosided=False):
        s.layer=L[layer];s.name=layer;s.tint=tint;s.gloss=gloss;s.em=255 if em is None else em;s.ems=ems;s.dens=dens;s.cls=cls;s.grp=grp;s.scale=scale or SC.get(layer,1.);s.rot=rot;s.metal=metal;s.two=twosided
        s.alb=float((ALB[s.layer]*np.array(tint)*[.30,.59,.11]).sum())
    def __call__(s,**k):
        n=M.__new__(M);n.__dict__.update(s.__dict__)
        for a,b in k.items():
            if a=='layer': n.layer=L[b];n.name=b;n.scale=SC.get(b,1.)
            else: setattr(n,a,b)
        n.alb=float((ALB[n.layer]*np.array(n.tint)*[.30,.59,.11]).sum());return n
parts=[]  # her biri: pos,nrm,uv,idx,mat,(channels yox)
def add(P,N,UV,F,m,vt=None):
    P=np.asarray(P,np.float32);N=np.asarray(N,np.float32);N=N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
    F=np.asarray(F,np.int64).reshape(-1,3)
    if len(F)==0: return
    parts.append(dict(pos=P,nrm=N,uv=np.asarray(UV,np.float32),idx=F,mat=m,vt=None if vt is None else np.asarray(vt,np.float32)))
def buv(P,n,m):
    a=int(np.argmax(np.abs(n)));P=np.asarray(P)
    if a==0:u,v=P[:,2],P[:,1]
    elif a==1:u,v=P[:,0],P[:,2]
    else:u,v=P[:,0],P[:,1]
    if m.rot:u,v=v,u
    return np.stack([u,v],1)/m.scale
def fix(P,F,N):
    P=np.asarray(P);F=np.asarray(F).reshape(-1,3);g=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]);d=(g*np.asarray(N)[F[:,0]]).sum(1);F=F.copy();b=d<0;F[b]=F[b][:,::-1];return F
def box(x0,x1,y0,y1,z0,z1,m,bev=.0,skip='',mats=None):
    lo=np.array([x0,y0,z0],float);hi=np.array([x1,y1,z1],float);b=min(bev,(hi-lo).min()*.45)
    P=[];N=[];U=[];F=[];ix={}
    names=['-x','+x','-y','+y','-z','+z']
    for a in range(3):
        for s in(0,1):
            nm=names[a*2+s]
            n=np.zeros(3);n[a]=1 if s else -1;q=[]
            for c in((0,0),(1,0),(1,1),(0,1)):
                p=np.zeros(3);p[a]=(hi if s else lo)[a];o=[k for k in range(3) if k!=a]
                for k,t in zip(o,c): p[k]=hi[k]-b if t else lo[k]+b
                ix[(a,s,c)]=len(P);q.append(len(P));P.append(p);N.append(n)
            U.append(buv(np.array(P[-4:]),n,m))
            if nm not in skip.split(): F+=[[q[0],q[1],q[2]],[q[0],q[2],q[3]]]
    if b>0:
        for a in range(3):
            o=[k for k in range(3) if k!=a]
            for sa in(0,1):
                for sb in(0,1):
                    # kenar: a oxu boyunca, uz o0 (sa) ve uz o1 (sb)
                    def v(face,sf,other,so,t):
                        oo=[k for k in range(3) if k!=face];c=tuple(so if k==other else t for k in oo);return ix[(face,sf,c)]
                    A=v(o[0],sa,o[1],sb,0);B=v(o[0],sa,o[1],sb,1);C=v(o[1],sb,o[0],sa,0);D=v(o[1],sb,o[0],sa,1)
                    F+=[[A,B,D],[A,D,C]]
        for sx in(0,1):
            for sy in(0,1):
                for sz in(0,1): F.append([ix[(0,sx,(sy,sz))],ix[(1,sy,(sx,sz))],ix[(2,sz,(sx,sy))]])
    P=np.array(P);N=np.array(N);F=np.array(F)
    g=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]);d=(g*(N[F[:,0]]+N[F[:,1]]+N[F[:,2]])).sum(1);F[d<0]=F[d<0][:,::-1]
    add(P,N,np.concatenate(U),F,m)
def cbox(cx,cy,cz,w,h,d,m,bev=0.,**k): box(cx-w/2,cx+w/2,cy,cy+h,cz-d/2,cz+d/2,m,bev,**k)
def tri2d(poly):
    polys=poly.geoms if hasattr(poly,'geoms') else [poly];V=[];F=[];o=0
    for p in polys:
        if p.is_empty or p.geom_type!='Polygon' or p.area<1e-6: continue
        rings=[np.array(p.exterior.coords)[:-1]]+[np.array(r.coords)[:-1] for r in p.interiors];v=np.concatenate(rings);e=np.cumsum([len(r) for r in rings]).astype(np.uint32)
        t=np.asarray(earcut.triangulate_float64(v,e)).reshape(-1,3).astype(int);V.append(v);F.append(t+o);o+=len(v)
    return (np.concatenate(V),np.concatenate(F)) if V else (np.zeros((0,2)),np.zeros((0,3),int))
def emb(v,axis,c):
    c=np.broadcast_to(c,(len(v),))
    if axis=='x': return np.stack([c,v[:,1],v[:,0]],1)   # poly (z,y)
    if axis=='z': return np.stack([v[:,0],v[:,1],c],1)   # poly (x,y)
    return np.stack([v[:,0],c,v[:,1]],1)                 # poly (x,z)
AX=dict(x=0,y=1,z=2)
def extrude(poly,axis,c0,c1,m,m1=None,ms=None,caps='01',sides=True,smooth=True,sideskip=None):
    """poly-ni ox boyunca c0..c1 qalinlasdirir. m: c0 terefi, m1: c1 terefi, ms: yanlar"""
    m1=m1 or m;ms=ms or m;V,F=tri2d(poly);a=AX[axis]
    for cc,mm,s,t in((c0,m,-1,'0'),(c1,m1,1,'1')):
        if t in caps and len(F):
            n=np.zeros(3);n[a]=s;P=emb(V,axis,cc);N=np.tile(n,(len(P),1));add(P,N,buv(P,n,mm),fix(P,F,N),mm)
    if not sides: return
    for p in (poly.geoms if hasattr(poly,'geoms') else [poly]):
        if p.geom_type!='Polygon':continue
        from shapely.geometry.polygon import orient
        p=orient(p,1)
        for r in [p.exterior]+list(p.interiors):
            v=np.array(r.coords)[:-1];n=len(v);e=np.roll(v,-1,0)-v;ln=np.linalg.norm(e,axis=1);en=np.stack([e[:,1],-e[:,0]],1)/np.maximum(ln,1e-9)[:,None]
            PP=[];NN=[];UU=[];FF=[];al=0
            for i in range(n):
                j=(i+1)%n
                if ln[i]<1e-6: continue
                if sideskip and sideskip(v[i],v[j]): al+=ln[i];continue
                na=en[i];nb=en[i]
                if smooth:
                    q=en[i-1];
                    if q@en[i]>.86: na=q+en[i]
                    q=en[j]
                    if q@en[i]>.86: nb=q+en[i]
                b=len(PP)
                for (pt,nn_,u) in((v[i],na,al),(v[j],nb,al+ln[i])):
                    for cc in(c0,c1):
                        PP.append(emb(np.array([pt]),axis,cc)[0]);NN.append(emb(np.array([nn_]),axis,0.)[0]);UU.append(((cc)/ms.scale,u/ms.scale) if not ms.rot else (u/ms.scale,cc/ms.scale))
                FF+=[[b,b+1,b+3],[b,b+3,b+2]];al+=ln[i]
            if PP: add(PP,NN,UU,fix(np.array(PP),FF,np.array(NN)),ms)
def arch(c,w,y0,sp,k=.72,n=9):
    """ucuna dogru sivri tag"""
    R=k*w;o=R-w/2;top=math.sqrt(R*R-o*o);pts=[(c-w/2,y0),(c+w/2,y0),(c+w/2,sp)]
    a1=math.atan2(top,o);
    for i in range(1,n+1):
        a=a1*i/n;pts.append((c-o+R*math.cos(a),sp+R*math.sin(a)))
    for i in range(n-1,-1,-1):
        a=a1*i/n;pts.append((c+o-R*math.cos(a),sp+R*math.sin(a)))
    return Polygon(pts)
def rect(a0,a1,b0,b1): return sbox(a0,b0,a1,b1)
def rounded(cx,cy,cz,w,h,d,r,m,puff=0.,seg=3,mid=2,yaw=0.,tilt=0.,uvs=None):
    """yumsaq kunclu yastiq; cy alt sevıyyə"""
    H=np.array([w,h,d])/2.;r=min(r,H.min()*.98)
    def ax(k):
        a=[math.sin(t*math.pi/2) for t in np.linspace(0,1,seg+1)];c=H[k]-r
        lo=[-c-r*s for s in reversed(a)];return np.array(lo[:-1]+list(np.linspace(-c,c,mid+1))+[c+r*s for s in a[1:]])
    P=[];N=[];U=[];F=[]
    for a in range(3):
        o=[k for k in range(3) if k!=a];A=ax(o[0]);B=ax(o[1])
        for s in(-1,1):
            b=len(P)
            for i in A:
                for j in B:
                    p=np.zeros(3);p[a]=s*H[a];p[o[0]]=i;p[o[1]]=j;q=np.clip(p,-(H-r),H-r);nn=p-q;l=np.linalg.norm(nn);nn=nn/l if l>0 else nn;pp=q+nn*r
                    if puff: pp[1]+=puff*(1-(pp[0]/H[0])**2)*(1-(pp[2]/H[2])**2)*(1 if pp[1]>0 else -.2)
                    P.append(pp);N.append(nn);U.append((pp[o[0]]/m.scale,pp[o[1]]/m.scale))
            nb=len(B)
            for i in range(len(A)-1):
                for j in range(nb-1):
                    q=b+i*nb+j;F+=[[q,q+1,q+nb+1],[q,q+nb+1,q+nb]]
    P=np.array(P);N=np.array(N);F=fix(P,F,N)
    if tilt: P=rotx(P,tilt);N=rotx(N,tilt)
    if yaw: P=roty(P,yaw);N=roty(N,yaw)
    add(P+np.array([cx,cy+h/2,cz]),N,U,F,m)
def roty(P,a):
    c,s=math.cos(a),math.sin(a);P=np.asarray(P);return np.stack([P[:,0]*c+P[:,2]*s,P[:,1],-P[:,0]*s+P[:,2]*c],1)
def rotx(P,a):
    c,s=math.cos(a),math.sin(a);P=np.asarray(P);return np.stack([P[:,0],P[:,1]*c-P[:,2]*s,P[:,1]*s+P[:,2]*c],1)
def lathe(cx,cy,cz,prof,m,n=24,sharp=.6):
    """prof: [(r,y)...] asagidan yuxari"""
    pr=np.array(prof,float);P=[];N=[];U=[];F=[]
    for k in range(len(pr)-1):
        (r0,y0),(r1,y1)=pr[k],pr[k+1];d=np.array([r1-r0,y1-y0]);l=np.linalg.norm(d)
        if l<1e-6:continue
        n0=np.array([d[1],-d[0]])/l
        def nb(kk):
            if kk<0 or kk>=len(pr)-1:return n0
            e=pr[kk+1]-pr[kk];q=np.array([e[1],-e[0]])/max(np.linalg.norm(e),1e-9);return (q+n0) if q@n0>sharp else n0
        na=nb(k-1);nb_=nb(k+1);b=len(P)
        for i in range(n+1):
            a=i/n*2*math.pi;c,s=math.cos(a),math.sin(a)
            for (r,y,nn) in((r0,y0,na),(r1,y1,nb_)):
                P.append((cx+r*c,cy+y,cz+r*s));N.append((nn[0]*c,nn[1],nn[0]*s));U.append((i/n*max(1,round(2*math.pi*max(r0,r1)/m.scale)),y/m.scale))
        for i in range(n):
            q=b+i*2;F+=[[q,q+1,q+3],[q,q+3,q+2]]
    P=np.array(P);N=np.array(N);add(P,N,U,fix(P,F,N),m)
def disc(cx,cy,cz,r,m,up=1,n=24):
    a=np.linspace(0,2*math.pi,n,endpoint=False);P=np.stack([cx+r*np.cos(a),np.full(n,cy),cz+r*np.sin(a)],1);N=np.tile([0,up,0],(n,1));F=[[0,i,i+1] for i in range(1,n-1)];add(P,N,buv(P,[0,1,0],m),fix(P,F,N),m)
def tube(pts,rad,m,n=8,caps=False):
    pts=np.array(pts,float);rad=np.broadcast_to(rad,(len(pts),));T=np.gradient(pts,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True)
    up=np.array([0,1,0.]) if abs(T[0][1])<.9 else np.array([1.,0,0]);P=[];N=[];U=[];F=[];ln=0
    for k,(p,t,r) in enumerate(zip(pts,T,rad)):
        up=up-t*(up@t);up/=np.linalg.norm(up);b=np.cross(t,up)
        if k: ln+=np.linalg.norm(p-pts[k-1])
        for i in range(n+1):
            a=i/n*2*math.pi;d=up*math.cos(a)+b*math.sin(a);P.append(p+d*r);N.append(d);U.append((i/n*max(1,round(2*math.pi*r/m.scale)),ln/m.scale))
    for k in range(len(pts)-1):
        for i in range(n):
            q=k*(n+1)+i;F+=[[q,q+1,q+n+2],[q,q+n+2,q+n+1]]
    P=np.array(P);N=np.array(N);add(P,N,U,fix(P,F,N),m)
META=json.load(open('/home/claude/ev/out/props/meta.json'))
TX={'armchair':(.47,.33,.02)}
def prop(name,x,y,z,yaw=0,s=1.,cls='VL',grp='static',tint=None,gl=.12,matf=None):
    raw=open(f'/home/claude/ev/out/props/{name}.bin','rb').read()
    for q in META[name]['parts']:
        g=lambda k,t:np.frombuffer(raw,t,q[k][1],q[k][0]);P=g('pos',np.float32).reshape(-1,3);N=g('nrm',np.float32).reshape(-1,3);uv=g('uv',np.float32).reshape(-1,2);I=g('idx',np.uint32).reshape(-1,3).astype(int)
        tx=q['tex'];vt=None;m=None
        if matf:
            r=matf(q)
            if r is None: continue
            m=r
        elif tx in('potted-houseplant-1.png','potted-aspidistra-4.png'): m=M('hpleaf' if 'house' in tx else 'aspleaf',cls='VL',gloss=.25,scale=1.);m.leaf=True
        elif tx=='potted-houseplant-4.png': m=M('pots',cls='VL');uv=np.stack([uv[:,0]%1,(uv[:,1]%1)*.5],1)
        elif tx=='potted-aspidistra-1.png': m=M('pots',cls='VL');uv=np.stack([uv[:,0]%1,.5+(uv[:,1]%1)*.5],1)
        elif name in('bookshelf','dining-chair'): m=M('bookshelf' if name=='bookshelf' else 'chair',cls='VL',gloss=.15)
        else:
            m=M('white',cls='VL',gloss=gl)
            if tx:
                im=np.asarray(Image.open('/home/claude/ev/out/props/'+tx).convert('RGB')).astype(float)/255;h,w=im.shape[:2];vt=im[np.clip(((uv[:,1]%1)*h).astype(int),0,h-1),np.clip(((uv[:,0]%1)*w).astype(int),0,w-1)]
            else: vt=np.tile(np.array(q['col'][:3])**(1/2.2),(len(P),1))
        m.grp=grp;m.cls=cls
        if tint is not None: vt=(np.ones((len(P),3)) if vt is None else vt)*np.array(tint)
        P2=roty(P*s,yaw)+np.array([x,y,z]);add(P2,roty(N,yaw),uv,I,m,vt)
def cards(cent,nrm,size,layer,m,rng,tilt=None,up=None,vt=None):
    """yarpaq kartlari: her merkezde bir kvadrat"""
    n=len(cent);cent=np.asarray(cent,float);nrm=np.asarray(nrm,float);size=np.broadcast_to(size,(n,))
    P=np.zeros((n*4,3));N=np.zeros((n*4,3));U=np.zeros((n*4,2));F=np.zeros((n*2,3),int)
    for i in range(n):
        u=up[i] if up is not None else rng.normal(size=3)+nrm[i]*1.2;u=u/np.linalg.norm(u);r=np.cross(u,rng.normal(size=3));r/=np.linalg.norm(r);s=size[i]
        for k,(a,b) in enumerate(((-.5,0),(.5,0),(.5,1),(-.5,1))): P[i*4+k]=cent[i]+r*a*s+u*(b-.12)*s;U[i*4+k]=(a+.5,1-b);N[i*4+k]=nrm[i]
        F[i*2]=[i*4,i*4+1,i*4+2];F[i*2+1]=[i*4,i*4+2,i*4+3]
    m=m(layer=layer);m.scale=1.;m.leaf=True;add(P,N,U,F,m,None if vt is None else np.repeat(vt,4,0))
    parts[-1]['inst']=dict(c=cent.astype(np.float32),x=(P[1::4]-P[0::4]).astype(np.float32),y=(P[3::4]-P[0::4]).astype(np.float32),o=((P[0::4]+P[1::4])/2).astype(np.float32),n=nrm.astype(np.float32),vt=np.ones((n,3)) if vt is None else np.broadcast_to(vt,(n,3)))
