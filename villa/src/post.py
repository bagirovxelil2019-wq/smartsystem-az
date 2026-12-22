# isiq xeritelerini temizle, hereketli qapilarin isigini duzelt
import json,numpy as np,cv2,os,shutil
m=json.load(open('out/exp/meta.json'))
out={'+z':[125,18,48,30,0,4,0,0,95,58,18,0],'-z':[60,12,30,14,30,6,0,0,60,30,10,0]}
D={'door':{'+z':[62,20,52,44,22,4,0,0,125,34,30,6],'-z':[42,24,40,8,120,24,0,0,20,8,4,40]},'gdoor':{'+z':[130,16,48,34,0,2,0,0,120,70,6,0],'-z':[8,0,4,4,0,0,0,0,90,0,0,0]}}
for g in('door','gdoor','pgL','pgR','gate'):
    f=f'out/exp/{g}.ch';ch=np.fromfile(f,np.uint8).reshape(-1,12).copy();N=np.fromfile(f'out/exp/{g}.nrm',np.int8).reshape(-1,4);bad=(ch.astype(int).sum(1)<(400 if g in('door','gdoor') else 45))
    if g=='door':
        P=np.fromfile('out/exp/door.pos',np.int16).reshape(-1,4)[:,:3]*m['groups'][g]['sca']+m['groups'][g]['off'];bad=(P[:,2]>-4.185)&(P[:,2]<-4.10)&((P[:,0]<3.63)|(P[:,0]>5.17))
    for i in np.where(bad)[0]: ch[i]=D.get(g,out)['+z' if N[i,2]>40 else '-z' if N[i,2]<-40 else '+z']
    ch.tofile(f);print(g,bad.sum(),len(bad))
for c in range(12):
    f=f'out/exp/lm{c}.png';a=cv2.imread(f,0)
    for _ in range(2): md=cv2.medianBlur(a,5);hot=(a.astype(int)-md>12)|(md.astype(int)-a>16);a=np.where(hot,md,a).astype(np.uint8)
    cv2.imwrite(f,a)
