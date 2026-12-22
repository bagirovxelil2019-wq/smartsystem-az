from scene import *
import pickle,time,sys
t0=time.time();log=lambda *a:print(round(time.time()-t0),*a,flush=True)
SPP=int(sys.argv[1]);DS=int(sys.argv[2])
noc=lambda m:m.cls in('SCREEN','CAR') or m.em!=255 or m.grp[0]=='c' or m.grp=='vac'
G=setup(noc);NC=12
def bake(P,N,lf,spp,ds):
    P=P.astype(np.float32).copy();N=N.astype(np.float32).copy();lf=lf.astype(np.uint8).copy();n=len(P);a=np.zeros((n,NC),np.float32);d=np.zeros((n,NC),np.float32);b=np.zeros(n,np.float32)
    lib.bake.argtypes=[C.c_int]+[C.c_void_p]*3+[C.c_int,C.c_int]+[C.c_void_p]*3;step=400000
    for i in range(0,n,step):
        s=slice(i,i+step);m=len(P[s]);lib.bake(m,fp(P[s]),fp(N[s]),fp(lf[s]),spp,ds,fp(a[s]),fp(d[s]),fp(b[s]));log('bake',i+m,'/',n)
    return a,d,b
what=sys.argv[3] if len(sys.argv)>3 else 'all'
if what in('all','vl'):
    vl=[(k,p) for k,p in enumerate(H.parts) if p['mat'].cls in('VL','CAR')];P=[];N=[];lf=[];ix=[];o=0
    for k,p in vl:
        if 'inst' in p: q,n_=p['inst']['o']+p['inst']['y']*.5,p['inst']['n']
        else:
            q,n_=p['pos'],p['nrm']
            if p['mat'].cls=='CAR': q=roty_(q) if 0 else np.stack([-q[:,0],q[:,1]+.02,-q[:,2]],1)+[8.25,0,12.6];n_=np.stack([-n_[:,0],n_[:,1],-n_[:,2]],1)
            q=q+n_*.012
            if len(q) and p['mat'].cls=='VL' and p['mat'].grp=='static' and (q[:,2].min()>27 or np.abs(q[:,0]).min()>17.9 or q[:,2].max()<-16.6):   # mehelle: kunc noqtelerini uzun icine cek
                ce=(p['pos'].min(0)+p['pos'].max(0))/2;v=ce-q;v-=n_*(v*n_).sum(1,keepdims=True);l=np.linalg.norm(v,axis=1,keepdims=True);q=q+v/np.maximum(l,1e-6)*np.minimum(l*.3,.22)
        P.append(q);N.append(n_);lf.append(np.full(len(q),1 if getattr(p['mat'],'leaf',False) else 0));ix.append((k,o,len(q)));o+=len(q)
    P=np.concatenate(P);N=np.concatenate(N);lf=np.concatenate(lf);a,d,b=bake(P,N,lf,SPP*2,max(4,DS//2));np.savez('/home/claude/ev/out/vl.npz',a=a,d=d,b=b,ix=np.array(ix));log('vl ok')
if what in('all','lm'):
    U=pickle.load(open('/home/claude/ev/out/uv.pkl','rb'));R=U['R'];lm=[p for p in H.parts if p['mat'].cls=='LM'];pos=np.zeros((R*R,3),np.float32);nrm=np.zeros((R*R,3),np.float32);ok=np.zeros(R*R,np.uint8)
    pp=[];nn=[];uu=[];ff=[];o=0
    for p,(vm,ix,uv) in zip(lm,U['m']): pp.append(p['pos'][vm]);nn.append(p['nrm'][vm]);uu.append(uv);ff.append(ix+o);o+=len(vm)
    pp=np.concatenate(pp).astype(np.float32);nn=np.concatenate(nn).astype(np.float32);uu=np.concatenate(uu).astype(np.float32);ff=np.concatenate(ff).astype(np.uint32)
    lib.raster(R,len(ff),fp(ff),fp(uu),fp(pp),fp(nn),fp(pos),fp(nrm),fp(ok),1);nrm/=np.maximum(np.linalg.norm(nrm,axis=1,keepdims=True),1e-6);s=np.flatnonzero(ok);log('teksel',len(s),len(s)/R/R)
    # kesh ucun qarisdirilmis bloklar
    a,d,b=bake(pos[s]+nrm[s]*.004,nrm[s],np.zeros(len(s)),SPP,DS);np.savez('/home/claude/ev/out/lm.npz',s=s,a=a.astype(np.float16),d=d.astype(np.float16),b=b,pos=pos[s],nrm=nrm[s],ok=ok);log('lm ok')
