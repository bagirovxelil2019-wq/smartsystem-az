from scene import *
import pickle,json,os
OUT='/home/claude/ev/out/exp/';os.makedirs(OUT,exist_ok=True);NC=12
U=pickle.load(open('/home/claude/ev/out/uv.pkl','rb'));R=U['R'];Z=np.load('/home/claude/ev/out/lm.npz');s=Z['s'];ok0=Z['ok']
full=lambda a:(lambda f:(f.__setitem__(s,a),f)[1])(np.zeros((R*R,a.shape[1]),np.float32))
A=full(Z['a'].astype(np.float32));D=full(Z['d'].astype(np.float32));pos=full(Z['pos']);nrm=full(Z['nrm']);bad=np.zeros(R*R,np.float32);bad[s]=Z['b'];ok=((ok0>0)&(bad<.22)).astype(np.uint8);tmp=np.zeros_like(A)
lib.atrous.argtypes=[C.c_int]+[C.c_void_p]*5+[C.c_int,C.c_float,C.c_float]
# otaqlarda sonme: kanallari miqyasla ki, cekiler beraber olsun
sc=np.maximum(np.percentile(A[ok>0],99,axis=0),1e-4);A/=sc;lib.atrous(R,fp(pos),fp(nrm),fp(ok),fp(A),fp(tmp),4,.09,.55);A*=sc
sd=np.maximum(np.percentile(D[ok>0],99,axis=0),1e-4);D/=sd;lib.atrous(R,fp(pos),fp(nrm),fp(ok),fp(D),fp(tmp),2,.07,5.);D*=sd
E=A+D
# yarasiz tekselleri qonsudan doldur
from numpy import roll
e=E.reshape(R,R,NC);o=ok.reshape(R,R).astype(bool)
for it in range(40):
    if o.all(): break
    acc=np.zeros_like(e);cnt=np.zeros((R,R,1),np.float32)
    for dy,dx in((0,1),(0,-1),(1,0),(-1,0),(1,1),(1,-1),(-1,1),(-1,-1)):
        q=np.roll(o,(dy,dx),(0,1));acc+=np.roll(e,(dy,dx),(0,1))*q[...,None];cnt[...,0]+=q
    n=(~o)&(cnt[...,0]>0);e[n]=acc[n]/cnt[n];o|=n
VZ=np.load('/home/claude/ev/out/vl.npz');VE=VZ['a']+VZ['d'];vb=VZ['b'];ixs={int(k):(int(a),int(n)) for k,a,n in VZ['ix']}
scale=np.array([max(np.percentile(e[...,c][ok.reshape(R,R)>0],99.6),.02)*1.25 for c in range(NC)],np.float32);scale[0]=max(scale[0],1.0);print('scale',np.round(scale,3))
q=lambda v:(np.sqrt(np.clip(v/scale,0,1))*255+.5).astype(np.uint8)
L8=q(e)
for c in range(NC): cv2.imwrite(f'{OUT}lm{c}.png',L8[...,c])
# hendese
def f16(u): return u.astype(np.float16)
def qpos(P,off,sca): return np.clip(np.round((P-off)/sca),-32767,32767).astype(np.int16)
meta=dict(scale=scale.tolist(),groups={},R=R,sun=SUN.tolist())
def pack(items,name,lm=False):
    Ps=np.concatenate([i['pos'] for i in items]);lo,hi=Ps.min(0),Ps.max(0);off=(lo+hi)/2;sca=max((hi-lo).max()/2/32767,1e-6)
    P=[];N=[];T=[];LMU=[];MM=[];TI=[];CH=[];F=[];o=0
    for i in items:
        m=i['m'];n=len(i['pos']);P.append(np.concatenate([qpos(i['pos'],off,sca),np.full((n,1),0,np.int16)],1));N.append(np.concatenate([np.round(i['nrm']*127),np.zeros((n,1))],1).astype(np.int8));u=i['uv'].copy()
        if not getattr(m,'leaf',False) and m.name not in('bookshelf','chair','pots','art'): u-=np.floor(u.mean(0))
        T.append(f16(u));t=np.array(m.tint)[None]*np.ones((n,3));t=t if i['vt'] is None else t*lin(i['vt'])**(1/2.2) if False else t*(1 if i['vt'] is None else i['vt'])
        # tint: sRGB fezasinda saxla (kvadrat koke yaxin), 1.25 ehtiyat
        TI.append(np.concatenate([np.clip(t/1.25*255,0,255),np.zeros((n,1))],1).astype(np.uint8));em=m.em if m.em!=255 else 255
        MM.append(np.tile(np.array([m.layer,min(255,int(m.gloss*255)),em,min(255,int(m.ems*80))],np.uint8),(n,1)))
        if lm: LMU.append(np.clip(np.round(i['lmuv']*65535),0,65535).astype(np.uint16))
        else: CH.append(i['ch'])
        F.append(i['idx']+o);o+=n
    b=dict(pos=np.concatenate(P),nrm=np.concatenate(N),uv=np.concatenate(T),mat=np.concatenate(MM),tint=np.concatenate(TI),idx=np.concatenate(F).astype(np.uint32))
    if lm:b['lm']=np.concatenate(LMU)
    else:b['ch']=np.concatenate(CH)
    np.savez(OUT+name+'.npz') if 0 else None
    g=dict(off=off.tolist(),sca=float(sca),a={})
    for k,v in b.items(): v.tofile(f'{OUT}{name}.{k}');g['a'][k]=[str(v.dtype),v.shape[1] if v.ndim>1 else 1,len(v)]
    meta['groups'][name]=g;print(name,'verts',len(b['pos']),'tris',len(b['idx']))
# tint-ler: python-da xetti isledilirdi (lin tex * tint) -> eyni saxla; vt sRGB-dir -> xetti et
for p in H.parts:
    if p['vt'] is not None and 'inst' not in p: p['vt']=lin(p['vt'])
lm=[p for p in H.parts if p['mat'].cls=='LM'];it=[]
for p,(vm,ix,uv) in zip(lm,U['m']): it.append(dict(m=p['mat'],pos=p['pos'][vm],nrm=p['nrm'][vm],uv=p['uv'][vm],lmuv=uv,idx=ix,vt=None if p['vt'] is None else p['vt'][vm]))
pack(it,'lm',True)
gr={};inst=[]
for k,p in enumerate(H.parts):
    m=p['mat']
    if m.cls not in('VL','CAR'): continue
    a,n=ixs[k];ch=VE[a:a+n].copy();b=vb[a:a+n]
    if m.em!=255: ch[:]=0
    elif (b>.3).any() and (b<=.3).any():   # gomulu tepeler: meshin orta deyeri
        ch[b>.3]=np.median(ch[b<=.3],axis=0)*.6
    if 'inst' in p:
        i=p['inst'];inst.append((m,i,ch))
    else: gr.setdefault('far' if m.grp=='static' and np.abs(p['pos'][:,[0,2]]).max()>62 else 'mid' if m.grp=='static' and (p['pos'][:,2].min()>27 or np.abs(p['pos'][:,0]).min()>17.96 or p['pos'][:,2].max()<-17) else m.grp,[]).append(dict(m=m,pos=p['pos'],nrm=p['nrm'],uv=p['uv'],idx=p['idx'],vt=p['vt'],ch=q(ch)))
for g,v in gr.items(): pack(v,g)
# yarpaqlar (instans)
o=np.concatenate([i['o'] for m,i,c in inst]);x=np.concatenate([i['x'] for m,i,c in inst]);y=np.concatenate([i['y'] for m,i,c in inst]);n=np.concatenate([i['n'] for m,i,c in inst]);ch=np.concatenate([q(c) for m,i,c in inst]);la=np.concatenate([np.full(len(i['o']),m.layer) for m,i,c in inst]);ti=np.concatenate([i['vt'] for m,i,c in inst])
sz=np.linalg.norm(y,axis=1);c0=np.array([0,5,0.]);S0=60/32767
rec=np.zeros(len(o),np.dtype([('o','<i2',3),('l','<i2'),('x','<i1',4),('y','<i1',4),('n','<i1',4),('t','u1',4),('ch','u1',12)]))
rec['o']=np.round((o-c0)/S0);rec['l']=la;rec['x'][:,:3]=np.round(x/np.linalg.norm(x,axis=1,keepdims=True)*127);rec['x'][:,3]=np.clip(sz*50,0,127);rec['y'][:,:3]=np.round(y/sz[:,None]*127);rec['n'][:,:3]=np.round(n/np.linalg.norm(n,axis=1,keepdims=True)*127);rec['t'][:,:3]=np.clip(ti/1.25*255,0,255);rec['ch']=ch
rng_=np.random.default_rng(1);rec=rec[rng_.permutation(len(rec))];rec.tofile(OUT+'leaf.inst');meta['leaf']=dict(n=len(rec),off=c0.tolist(),sca=S0,stride=rec.dtype.itemsize);print('yarpaq',len(rec))
meta['sprites']=[[round(float(v),3) for v in s_] for s_ in H.sprites];meta['sheb']=H.special['sheb'];meta['curt']=H.special['curt']
gl=[]
from geo import tri2d,emb
Vv=[];Ff=[];Nn=[];of=0
for ax,c,poly,g in H.glass:
    v,f=tri2d(poly);P=emb(v,ax,c);Vv.append(P);Ff.append(f+of);of+=len(P);nn=np.zeros(3);nn[dict(x=0,z=2)[ax]]=1;Nn.append(np.tile(nn,(len(P),1)))
np.concatenate([np.concatenate(Vv),np.concatenate(Nn)],1).astype(np.float32).tofile(OUT+'glass.v');np.concatenate(Ff).astype(np.uint32).tofile(OUT+'glass.i');meta['glass']=[of,int(sum(len(f) for f in Ff))]
json.dump(meta,open(OUT+'meta.json','w'))
