from scene import *
import sys,time
CAMS=dict(z1=((8.9,1.8,-4.7),(6.6,1.3,-11),66),z2=((9.1,5.7,-4.8),(6.4,4.8,-10),66),ham=((-6.5,5.7,-9.9),(-9.6,4.6,-5.2),66),qar=((6.2,1.9,6.2),(9,1.1,-3),68),met=((-6.2,1.7,-9.5),(-10.5,1.3,-3.2),62),din=((-6.2,1.75,-1.5),(-10.5,1.1,3.5),62),qon=((4.6,1.7,-5.0),(-4,1.3,-9.6),62),op=((-2,1.7,19.6),(9,2.2,34),60),st2=((8,1.8,22),(-30,2.6,25),52),st3=((-4,1.8,26),(30,2.6,24),52),kab=((5.0,5.7,-5.2),(1.4,4.9,-10.2),62),ter=((-6.4,5.7,5.2),(-9,4.8,-2),62),hero=((0.,1.7,17.6),(0,2.6,0),46),aer=((21,17,27),(0,1.2,1.5),36),aer2=((-24,13,-24),(0,2,-3),36),liv=((-4.7,1.75,-5.0),(3.6,1.35,-9.8),62),kit=((-6.4,1.75,5.6),(-9.,1.2,-6),62),bed=((.3,5.7,-4.9),(-4.,4.75,-10.6),62),court=((4.6,1.6,11.),(-3.4,2.2,-2.),58),terr=((5.,5.7,-2.5),(-8,5.0,-1.8),58),study=((5.2,5.6,-4.8),(2.2,4.9,-10.8),62),street=((7.,1.7,26.5),(1.5,2.4,8),56),eyv=((-5.,1.65,-2.6),(5,1.9,-3.3),66))
def cam(name,w,h,spp,isp,sk):
    e,t,f=CAMS[name];e=np.array(e,float);t=np.array(t,float);fw=t-e;fw/=np.linalg.norm(fw);r=np.cross(fw,[0,1,0]);r/=np.linalg.norm(r);u=np.cross(r,fw);v=lambda a:V3(*map(float,a))
    pr=np.zeros(w*h,np.int32);ba=np.zeros((w*h,2),np.float32);ch=np.zeros((w*h,13),np.float32);lib.render.argtypes=[C.c_int,C.c_int,V3,V3,V3,V3,C.c_float,C.c_int,C.c_int,C.c_int]+[C.c_void_p]*3
    lib.render(w,h,v(e),v(fw),v(r),v(u),math.tan(math.radians(f/2)),spp,isp,sk,fp(pr),fp(ba),fp(ch));ys,xs=np.mgrid[0:h,0:w];d=fw+((xs+.5)/w*2-1)[...,None]*math.tan(math.radians(f/2))*w/h*r+(1-(ys+.5)/h*2)[...,None]*math.tan(math.radians(f/2))*u
    return pr,ba,ch,(d/np.linalg.norm(d,axis=-1,keepdims=True)).reshape(-1,3)
warm=np.array([1.,.62,.32]);
MODE=dict(day=(np.array([.62,.80,1.05])*1.0,1,np.array([1,.93,.82])*3.0,0,1.),
 dusk=(np.array([.30,.36,.62])*.42,2,np.array([1,.52,.24])*.5,1,1.9),
 night=(np.array([.05,.08,.18])*.3,1,np.array([.25,.35,.6])*.05,1,3.0),
 pm=(np.array([.55,.62,.85])*.75,2,np.array([1,.66,.36])*3.0,0,1.05))
def shade(G,res,mode,w,h):
    pr,ba,ch,d=res;P,N,U,F,al,lf,pi=G;sky,sk,sun,lamps,ex=MODE[mode];E=ch[:,0:1]*sky+ch[:,1+sk:2+sk]*sun+ch[:,12:13]*sun
    if lamps:
        LC=[warm*1.0]*6+[warm]+[np.array([.10,.62,.72])*1.0,np.array([.5,.7,1.])*.5]
        for k in range(8): E=E+ch[:,4+k:5+k]*[warm,warm,warm,warm,warm*1.05,warm*.95,np.array([.10,.60,.70]),np.array([.45,.6,.9])*.6][k]
    ok=pr>=0;f=F[pr.clip(0)];b0=1-ba.sum(1);uv=U[f[:,0]]*b0[:,None]+U[f[:,1]]*ba[:,:1]+U[f[:,2]]*ba[:,1:];alb=np.zeros((len(pr),3));em=np.zeros((len(pr),3));part=pi[pr.clip(0)]
    for k in np.unique(part[ok]):
        m=H.parts[k]['mat'];s=ok&(part==k);t=TEX[m.layer];x=((uv[s,0]%1)*511).astype(int);y=((uv[s,1]%1)*511).astype(int);c=lin(t[y,x,:3]/255.)*np.array(m.tint)
        if H.parts[k]['vt'] is not None: c=c*lin(H.parts[k]['vt'].mean(0))
        alb[s]=c
        if m.em!=255 and m.em<12 and lamps: em[s]=c*m.ems*warm*1.6 if m.em!=10 else c*m.ems*np.array([.3,.9,1.])
    L=E*alb+em;up=d[:,1].clip(0,1)[:,None];sc=(sky*1.1*(1-.5*up)+(np.array([1,.45,.2])*.35*np.exp(-up*7) if mode in('dusk','pm') else 0));L=np.where(ok[:,None],L,sc);o=aces(L*ex);o=np.where(o<.0031308,o*12.92,1.055*o**(1/2.4)-.055);return (o.reshape(h,w,3)[...,::-1]*255).astype(np.uint8)
def den(ch,w,h): 
    c=ch.reshape(h,w,13);o=c.copy()
    for k in range(12): o[...,k]=cv2.bilateralFilter(np.sqrt(np.maximum(c[...,k],0)),7,.12,2.5)**2
    return o.reshape(-1,13)
if __name__=='__main__':
    a=sys.argv[1].split(',');w,h=(int(x) for x in sys.argv[2].split('x'));spp=int(sys.argv[3]);out=sys.argv[4]
    G=setup(lambda m:m.cls in('SCREEN','CAR') or m.em!=255 or m.grp[0]=='c');Gs=G;ims=[]
    # isiqli hisseleri gormek ucun ikinci sehne lazim deyil: em hisseler gorunmur
    for q in a:
        n,md=q.split(':');t=time.time();r=cam(n,w,h,spp,2,MODE[md][1]);r=(r[0],r[1],den(r[2],w,h),r[3]);im=shade(G,r,md,w,h);cv2.putText(im,q,(6,16),0,.5,(255,255,255),1,cv2.LINE_AA);ims.append(im);print(q,round(time.time()-t,1),flush=True)
    c=2 if len(ims)>1 else 1
    while len(ims)%c: ims.append(ims[0]*0)
    cv2.imwrite(out,np.vstack([np.hstack(ims[i:i+c]) for i in range(0,len(ims),c)]),[1,88])
