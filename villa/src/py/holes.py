# otaqlarin icinden sua: susesiz cole cixan ve ya uzun arxasina deyen sualar = desik
from scene import *
import shapely
G=setup(lambda m:m.cls in('CAR','SCREEN') or m.grp[0]=='c' and m.grp!='car' or getattr(m,'leaf',False));P,N,Uv,F,al,lf,pi=G
rng=np.random.default_rng(1);n=300000
RM=dict(qonaq=(-5.2,5.2,.4,3.4,-11.5,-4.5),metbex=(-10.5,-5.9,.4,3.4,-11.5,6.0),zal1=(5.8,9.2,.4,3.4,-11.5,-4.3),yataq=(-5.9,.9,4.2,6.8,-11.5,-4.5),garderob=(-10.5,-6.3,4.2,6.8,-11.5,-4.5),kabinet=(1.3,5.4,4.2,6.8,-11.5,-4.5),zal2=(5.8,9.2,4.2,6.8,-11.5,-4.5),qaraj=(6,10.5,.3,3.4,-3.7,6.5))
lib.shoot.argtypes=[C.c_int]+[C.c_void_p]*4
FN=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]])
def cross_glass(o,d,t):
    ok=np.zeros(len(o),bool)
    for ax,c,poly,g in H.glass:
        a=dict(x=0,z=2)[ax];b=2 if a==0 else 0;s=(c-o[:,a])/np.where(abs(d[:,a])<1e-9,1e-9,d[:,a]);m=(s>0)&(s<t);q=o[m]+d[m]*s[m,None];r=np.zeros(len(o),bool);r[np.flatnonzero(m)]=shapely.contains_xy(poly.buffer(.08),q[:,b],q[:,1]);ok|=r
    return ok
for k,(x0,x1,y0,y1,z0,z1) in RM.items():
    o=rng.uniform([x0,y0,z0],[x1,y1,z1],(n,3)).astype(np.float32);d=rng.normal(size=(n,3));d/=np.linalg.norm(d,axis=1,keepdims=True);d=d.astype(np.float32).copy();o=o.copy();pr=np.zeros(n,np.int32);t=np.zeros(n,np.float32);lib.shoot(n,fp(o),fp(d),fp(pr),fp(t))
    hp=o+d*t[:,None];inh=(abs(hp[:,0])<11.02)&(hp[:,1]>-.05)&(hp[:,1]<7.4)&(((hp[:,2]>-12.02)&(hp[:,2]<-3.95))|((abs(hp[:,0])>5.4)&(hp[:,2]<7.05)&(hp[:,2]>-12)))
    lk=((pr<0)|~inh);c=lk&~cross_glass(o,d,t)
    # sizma noqtesi: ev qabigindan cixdigi yer
    e=np.full((n,3),np.nan)
    if c.any():
        oo,dd=o[c],d[c];s=np.linspace(0,14,1401);q=oo[:,None]+dd[:,None]*s[None,:,None];ins=(abs(q[...,0])<11)&(q[...,1]>0)&(q[...,1]<np.where(q[...,2]>-4,4.,7.))&(q[...,2]>-12)&((q[...,2]<-4)|((abs(q[...,0])>5.5)&(q[...,2]<np.where(q[...,0]<0,6.5,7.))));j=np.argmin(ins,axis=1);ex=q[np.arange(len(oo)),j]
        r=np.round(ex*2)/2;u,cn=np.unique(r,axis=0,return_counts=True);w=np.argsort(-cn)[:7];print(k,'CIXIR',c.sum(),[(u[i].tolist(),int(cn[i])) for i in w])
    hb=(pr>=0)&((FN[pr]*d).sum(1)>0)&inh;lm=np.array([H.parts[j]['mat'].cls=='LM' for j in pi]);hb&=lm[pr]
    if hb.any():
        r=np.round(hp[hb]*2)/2;u,cn=np.unique(r,axis=0,return_counts=True);w=np.argsort(-cn)[:6];print(k,'ARXA UZ',hb.sum(),[(u[i].tolist(),int(cn[i])) for i in w])
