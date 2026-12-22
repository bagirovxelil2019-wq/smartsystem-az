import cv2,numpy as np,glob,os
W='/home/claude/ev/web/d/';os.makedirs(W,exist_ok=True);t=0
for c in range(12):
    a=cv2.imread(f'/home/claude/ev/out/exp/lm{c}.png',0)
    for s,q in((2048,80),(1024,84)):
        b=a if s==2048 else cv2.resize(a,(s,s),interpolation=cv2.INTER_AREA);cv2.imwrite(f'{W}l{s}-{c}.webp',b,[cv2.IMWRITE_WEBP_QUALITY,q]);
print('lm2048',sum(os.path.getsize(f) for f in glob.glob(W+'l2048*'))//1024,'lm1024',sum(os.path.getsize(f) for f in glob.glob(W+'l1024*'))//1024)
fs=sorted(glob.glob('/home/claude/ev/out/tex/*.png'));A=[]
for f in fs:
    i=cv2.imread(f,-1);A.append(i if i.shape[2]==4 else np.dstack([i,np.full(i.shape[:2],255,np.uint8)]))
S=np.concatenate(A)
from PIL import Image
im=Image.fromarray(S[...,[2,1,0,3]]);im.save(W+'tex.webp',quality=78,method=6,exact=True,alpha_quality=80);print('tex',os.path.getsize(W+'tex.webp')//1024,im.size)
Image.open('/home/claude/ev/assets/tv.jpg').save(W+'tv.webp',quality=70)
