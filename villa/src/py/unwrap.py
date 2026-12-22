import sys;sys.path.insert(0,'/home/claude/ev/py')
import house as H,numpy as np,xatlas,time,pickle
R=int(sys.argv[1]) if len(sys.argv)>1 else 2048
lm=[p for p in H.parts if p['mat'].cls=='LM']
# eyni sixliqda olanlari birlesdir
def run(tpu):
    a=xatlas.Atlas()
    for p in lm: a.add_mesh((p['pos']*p['mat'].dens).astype(np.float32),p['idx'].astype(np.uint32),p['nrm'])
    co=xatlas.ChartOptions();co.max_iterations=2;co.normal_deviation_weight=3.;co.max_cost=2.2
    po=xatlas.PackOptions();po.resolution=R;po.padding=2;po.bilinear=True;po.texels_per_unit=tpu;po.create_image=False;po.rotate_charts=True
    a.generate(co,po);return a
lo,hi=8.,40.;best=None
t=23.
for it in range(7):
    t0=time.time();a=run(t);ok=a.atlas_count==1 and a.width<=R and a.height<=R;print('tpu',t,'atlas',a.atlas_count,a.width,a.height,'charts',a.chart_count,'util',round(a.utilization,3),round(time.time()-t0,1),'s',flush=True)
    if ok: best=(t,a);lo=t
    else: hi=t
    t=(lo+hi)/2
    if hi-lo<.5: break
t,a=best;out=[]
for i in range(len(lm)):
    vm,ix,uv=a[i];out.append((vm.astype(np.int64),ix.astype(np.int64),uv.astype(np.float32)*[a.width/R,a.height/R]))
pickle.dump(dict(R=R,tpu=t,m=out),open('/home/claude/ev/out/uv.pkl','wb'));print('done',t,sum(len(o[0]) for o in out))
