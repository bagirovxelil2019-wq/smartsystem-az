// Isiq hesablayici: her lampa qrupu ayrica kanal. gcc -O3 -march=native -fopenmp
#include <embree4/rtcore.h>
#include <math.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
#include <omp.h>
#define NC 12
#define PI 3.14159265f
typedef struct{float x,y,z;}V;
static inline V v(float x,float y,float z){V r={x,y,z};return r;}
static inline V add(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);} static inline V sub(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline V mul(V a,float s){return v(a.x*s,a.y*s,a.z*s);} static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline V cross(V a,V b){return v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);} static inline V norm(V a){return mul(a,1/sqrtf(dot(a,a)+1e-20f));}
typedef struct{int t,g;float p[3],r,d[3],ci,co,u[3],w[3],I;}Light; // t 0 sphere 1 spot 2 rect
static RTCDevice dev;static RTCScene sc;static float*P,*Nn,*Uv;static uint32_t*Ix;static float*Al;static int8_t*Lf;static uint8_t*At;static int nL;static Light*Ls;static V Sun[3];
static inline uint32_t rn(uint32_t*s){uint32_t x=*s;x^=x<<13;x^=x>>17;x^=x<<5;*s=x;return x;} static inline float rf(uint32_t*s){return (rn(s)>>8)*(1.f/16777216.f);}
void setup(int nv,float*p,float*n,float*uv,int nt,uint32_t*ix,float*alb,int8_t*leaf,uint8_t*atlas,int nl,Light*l,float*suns){
 dev=rtcNewDevice("threads=2");sc=rtcNewScene(dev);RTCGeometry g=rtcNewGeometry(dev,RTC_GEOMETRY_TYPE_TRIANGLE);P=p;Nn=n;Uv=uv;Ix=ix;Al=alb;Lf=leaf;At=atlas;nL=nl;Ls=l;
 float*pb=rtcSetNewGeometryBuffer(g,RTC_BUFFER_TYPE_VERTEX,0,RTC_FORMAT_FLOAT3,12,nv+2);memcpy(pb,p,nv*12);uint32_t*ib=rtcSetNewGeometryBuffer(g,RTC_BUFFER_TYPE_INDEX,0,RTC_FORMAT_UINT3,12,nt);memcpy(ib,ix,nt*12);
 rtcSetGeometryBuildQuality(g,RTC_BUILD_QUALITY_HIGH);rtcCommitGeometry(g);rtcAttachGeometry(sc,g);rtcReleaseGeometry(g);rtcSetSceneBuildQuality(sc,RTC_BUILD_QUALITY_HIGH);rtcCommitScene(sc);for(int i=0;i<3;i++)Sun[i]=norm(v(suns[i*3],suns[i*3+1],suns[i*3+2]));}
static inline int opaque(int t,float u,float w){int l=Lf[t];if(l<0)return 1;uint32_t*q=Ix+t*3;float a=1-u-w;float x=Uv[q[0]*2]*a+Uv[q[1]*2]*u+Uv[q[2]*2]*w,y=Uv[q[0]*2+1]*a+Uv[q[1]*2+1]*u+Uv[q[2]*2+1]*w;x-=floorf(x);y-=floorf(y);int i=(int)(x*127.99f),j=(int)(y*127.99f);return At[(l*128+j)*128+i]>110;}
static int hit(V o,V d,float tn,float*t,int*prim,float*bu,float*bv){for(int k=0;k<24;k++){struct RTCRayHit r;r.ray.org_x=o.x;r.ray.org_y=o.y;r.ray.org_z=o.z;r.ray.dir_x=d.x;r.ray.dir_y=d.y;r.ray.dir_z=d.z;r.ray.tnear=tn;r.ray.tfar=*t;r.ray.mask=-1;r.ray.flags=0;r.ray.time=0;r.hit.geomID=RTC_INVALID_GEOMETRY_ID;r.hit.instID[0]=RTC_INVALID_GEOMETRY_ID;rtcIntersect1(sc,&r,NULL);if(r.hit.geomID==RTC_INVALID_GEOMETRY_ID)return 0;int p=r.hit.primID;if(opaque(p,r.hit.u,r.hit.v)){*t=r.ray.tfar;*prim=p;*bu=r.hit.u;*bv=r.hit.v;return 1;}tn=r.ray.tfar+1e-3f;}return 0;}
static int occ(V o,V d,float mx){float t=mx;int p;float a,b;
 // surat: once occluded1, yarpaq varsa tam yoxla
 struct RTCRay r;r.org_x=o.x;r.org_y=o.y;r.org_z=o.z;r.dir_x=d.x;r.dir_y=d.y;r.dir_z=d.z;r.tnear=1e-3f;r.tfar=mx;r.mask=-1;r.flags=0;r.time=0;rtcOccluded1(sc,&r,NULL);if(r.tfar>=0)return 0;return hit(o,d,1e-3f,&t,&p,&a,&b);}
static inline void onb(V n,V*a,V*b){float s=n.z>=0?1.f:-1.f,k=-1/(s+n.z),c=n.x*n.y*k;*a=v(1+s*n.x*n.x*k,s*c,-s*n.x);*b=v(c,s+n.y*n.y*k,-n.y);}
static inline V cosh_(V n,float u1,float u2){V a,b;onb(n,&a,&b);float r=sqrtf(u1),f=2*PI*u2;return norm(add(add(mul(a,r*cosf(f)),mul(b,r*sinf(f))),mul(n,sqrtf(fmaxf(0,1-u1)))));}
// isiqdan irradiance/pi, kolgesiz; q: numune noqtesi
static inline float lev(const Light*l,V p,V n,float u1,float u2,V*dir,float*dist,int wrap){V q=v(l->p[0],l->p[1],l->p[2]);if(l->t==2){q=add(q,add(mul(v(l->u[0],l->u[1],l->u[2]),2*u1-1),mul(v(l->w[0],l->w[1],l->w[2]),2*u2-1)));}
 else if(l->t==0){float z=1-2*u1,r=sqrtf(fmaxf(0,1-z*z));q=add(q,mul(v(r*cosf(2*PI*u2),r*sinf(2*PI*u2),z),l->r*.8f));}
 V d=sub(q,p);float d2=dot(d,d);if(l->I<d2*4e-4f)return 0;float D=sqrtf(d2);d=mul(d,1/D);float c=dot(n,d);if(wrap)c=.35f+.65f*fabsf(c);if(c<=0)return 0;float I=l->I;V a=v(l->d[0],l->d[1],l->d[2]);
 if(l->t==1){float s=-dot(d,a);if(s<=l->co)return 0;float k=(s-l->co)/(l->ci-l->co);if(k<1)I*=k*k*(3-2*k);}
 if(l->t==2){float s=-dot(d,norm(a));if(s<=0)return 0;I*=s;}
 *dir=d;*dist=D;return I*c/(d2+.004f);}
static int path(V p,V n,uint32_t*s,float*out,float thr,int maxb){ // dolayi isiq: p-den cosine yarimkure
 V d=cosh_(n,rf(s),rf(s));V o=add(p,mul(n,2e-3f));
 for(int b=0;b<maxb;b++){float t=1e9;int pr;float bu,bv;if(!hit(o,d,1e-3f,&t,&pr,&bu,&bv)){if(d.y>-.02f)out[0]+=thr*(d.y>0?(.85f+.3f*(1-d.y)*(1-d.y)):.5f);return 0;}
  uint32_t*q=Ix+pr*3;float a=1-bu-bv;V N=norm(v(Nn[q[0]*3]*a+Nn[q[1]*3]*bu+Nn[q[2]*3]*bv,Nn[q[0]*3+1]*a+Nn[q[1]*3+1]*bu+Nn[q[2]*3+1]*bv,Nn[q[0]*3+2]*a+Nn[q[1]*3+2]*bu+Nn[q[2]*3+2]*bv));
  V H=add(o,mul(d,t));V e1=sub(v(P[q[1]*3],P[q[1]*3+1],P[q[1]*3+2]),v(P[q[0]*3],P[q[0]*3+1],P[q[0]*3+2])),e2=sub(v(P[q[2]*3],P[q[2]*3+1],P[q[2]*3+2]),v(P[q[0]*3],P[q[0]*3+1],P[q[0]*3+2]));V G=norm(cross(e1,e2));int leaf=Lf[pr]>=0;
  if(leaf){if(dot(N,d)>0&&rf(s)<.5f)N=mul(d,-1);}else{if(dot(G,d)>0)return b==0;if(dot(N,G)<.2f)N=G;}
  thr*=Al[pr];H=add(H,mul(leaf?mul(d,-1):G,2e-3f));
  {int k=(int)(rf(s)*3);float c=dot(N,Sun[k]);if(leaf)c=.3f+.5f*fabsf(c);if(c>0&&!occ(H,Sun[k],1e9))out[1+k]+=3*thr*c;}
  {float cw[256],tot=0;V dd[256];float Ds[256];float u1=rf(s),u2=rf(s);for(int i=0;i<nL;i++){float c=lev(Ls+i,H,N,u1,u2,dd+i,Ds+i,leaf);tot+=c;cw[i]=tot;}
   if(tot>1e-6f){float x=rf(s)*tot;int i=0;while(i<nL-1&&cw[i]<x)i++;if(!occ(H,dd[i],Ds[i]-.02f)){out[Ls[i].g]+=thr*tot;}}}
  if(b>=1){float q_=fminf(.9f,Al[pr]+.15f);if(rf(s)>q_)return 0;thr/=q_;}
  d=cosh_(N,rf(s),rf(s));o=H;}return 0;}
void bake(int n,float*pp,float*nn,uint8_t*fl,int spp,int dspp,float*out,float*dir,float*bad){ // fl:1=yarpaq
#pragma omp parallel for schedule(dynamic,256)
 for(int i=0;i<n;i++){uint32_t s=(uint32_t)(i*2654435761u)^0x9e3779b9u;if(!s)s=1;rn(&s);rn(&s);V p=v(pp[i*3],pp[i*3+1],pp[i*3+2]),N=v(nn[i*3],nn[i*3+1],nn[i*3+2]);float*o=out+i*NC;float*od=dir+i*NC;float acc[NC]={0};int lf=fl[i],bk=0;
  for(int k=0;k<spp;k++){V M=N;if(lf){float z=1-2*rf(&s),r=sqrtf(fmaxf(0,1-z*z)),f=2*PI*rf(&s);V q=v(r*cosf(f),r*sinf(f),z);M=norm(add(mul(N,.9f),q));}bk+=path(p,M,&s,acc,1.f,5);}
  bad[i]=(float)bk/spp;for(int c=0;c<NC;c++)o[c]=acc[c]/spp;V O=add(p,mul(N,lf?.02f:2e-3f));
  for(int l=0;l<nL;l++){V d;float D;float c0=lev(Ls+l,O,N,.5f,.5f,&d,&D,lf);if(Ls[l].t!=1){for(int k=0;k<3&&c0<=0;k++)c0=lev(Ls+l,O,N,rf(&s),rf(&s),&d,&D,lf);}if(c0<2e-4f)continue;int m=c0<.01f?(dspp+3)/4:dspp;float a=0;for(int k=0;k<m;k++){float c=lev(Ls+l,O,N,(k+rf(&s))/m,fmodf(k*.618034f+rf(&s)*.2f,1.f),&d,&D,lf);if(c>0&&!occ(O,d,D-.02f))a+=c;}od[Ls[l].g]+=a/m;}
 }}
// onizleme: her piksel ucun ilk zerbe melumati + kanallar
void render(int w,int h,V eye,V fwd,V right,V up,float tanf_,int spp,int isp,int sunk,int*prim,float*bary,float*ch){
#pragma omp parallel for schedule(dynamic,4)
 for(int y=0;y<h;y++)for(int x=0;x<w;x++){int i=y*w+x;uint32_t s=(uint32_t)((i+1)*2654435761u);rn(&s);float fx=((x+.5f)/w*2-1)*tanf_*w/h,fy=(1-(y+.5f)/h*2)*tanf_;V d=norm(add(fwd,add(mul(right,fx),mul(up,fy))));float t=1e9;int pr;float u,b;prim[i]=-1;if(!hit(eye,d,.01f,&t,&pr,&u,&b))continue;prim[i]=pr;bary[i*2]=u;bary[i*2+1]=b;uint32_t*q=Ix+pr*3;float a=1-u-b;V N=norm(v(Nn[q[0]*3]*a+Nn[q[1]*3]*u+Nn[q[2]*3]*b,Nn[q[0]*3+1]*a+Nn[q[1]*3+1]*u+Nn[q[2]*3+1]*b,Nn[q[0]*3+2]*a+Nn[q[1]*3+2]*u+Nn[q[2]*3+2]*b));int lf=Lf[pr]>=0;V p=add(eye,mul(d,t));float acc[NC]={0};
  for(int k=0;k<spp;k++)path(p,N,&s,acc,1.f,4);float*o=ch+i*(NC+1);for(int c=0;c<NC;c++)o[c]=acc[c]/spp;V O=add(p,mul(N,2e-3f));
  for(int l=0;l<nL;l++){V dd;float D;float a_=0;for(int k=0;k<isp;k++){float c=lev(Ls+l,O,N,rf(&s),rf(&s),&dd,&D,lf);if(c<1e-3f)continue;if(!occ(O,dd,D-.02f))a_+=c;}o[Ls[l].g]+=a_/isp;}
  float sh=0;for(int k=0;k<4;k++){V sd=norm(add(Sun[sunk],mul(v(rf(&s)-.5f,rf(&s)-.5f,rf(&s)-.5f),.012f)));float c=dot(N,sd);if(lf)c=.3f+.5f*fabsf(c);if(c>0&&!occ(O,sd,1e9))sh+=c/4;}o[NC]=sh;}}

// atrous suzgec: eyni sethdeki qonsu tekseller
void atrous(int R,float*pos,float*nrm,uint8_t*ok,float*a,float*tmp,int it,float sc,float sn){
 for(int k=0;k<it;k++){int st=1<<k;
#pragma omp parallel for schedule(dynamic,16)
  for(int y=0;y<R;y++)for(int x=0;x<R;x++){int i=y*R+x;float*o=tmp+(size_t)i*NC;float*c=a+(size_t)i*NC;if(!ok[i]){memcpy(o,c,NC*4);continue;}float w=0,s[NC]={0};static const float K[3]={.375f,.25f,.0625f};
   for(int dy=-2;dy<=2;dy++)for(int dx=-2;dx<=2;dx++){int X=x+dx*st,Y=y+dy*st;if(X<0||Y<0||X>=R||Y>=R)continue;int j=Y*R+X;if(!ok[j])continue;float px=pos[j*3]-pos[i*3],py=pos[j*3+1]-pos[i*3+1],pz=pos[j*3+2]-pos[i*3+2];float d2=px*px+py*py+pz*pz;if(d2>sc*sc*(st*st*9))continue;float nd=nrm[i*3]*nrm[j*3]+nrm[i*3+1]*nrm[j*3+1]+nrm[i*3+2]*nrm[j*3+2];if(nd<.85f)continue;
    float*q=a+(size_t)j*NC;float df=0;for(int c_=0;c_<NC;c_++){float e=q[c_]-c[c_];float m=.5f*(q[c_]+c[c_])+.02f;df+=e*e/(m*m);}float ww=K[abs(dx)]*K[abs(dy)]*expf(-df*sn);w+=ww;for(int c_=0;c_<NC;c_++)s[c_]+=ww*q[c_];}
   if(w<=0){memcpy(o,c,NC*4);continue;}for(int c_=0;c_<NC;c_++)o[c_]=s[c_]/w;}
  memcpy(a,tmp,(size_t)R*R*NC*4);}}
void raster(int R,int nt,uint32_t*ix,float*uv,float*pos,float*nrm,float*op,float*on,uint8_t*ok,int ss){ // teksel merkezleri, sonra yaxin kenar
 for(int pass=0;pass<2;pass++)for(int t=0;t<nt;t++){uint32_t*q=ix+t*3;float x0=uv[q[0]*2]*R,y0=uv[q[0]*2+1]*R,x1=uv[q[1]*2]*R,y1=uv[q[1]*2+1]*R,x2=uv[q[2]*2]*R,y2=uv[q[2]*2+1]*R;float A=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(fabsf(A)<1e-9f)continue;float e=pass?1.1f:0;
  int a=(int)floorf(fminf(x0,fminf(x1,x2))-e),b=(int)ceilf(fmaxf(x0,fmaxf(x1,x2))+e),c=(int)floorf(fminf(y0,fminf(y1,y2))-e),d=(int)ceilf(fmaxf(y0,fmaxf(y1,y2))+e);if(a<0)a=0;if(c<0)c=0;if(b>R)b=R;if(d>R)d=R;
  for(int y=c;y<d;y++)for(int x=a;x<b;x++){int i=y*R+x;if(ok[i]==1||(pass&&ok[i]))continue;float px=x+.5f,py=y+.5f;float w1=((px-x0)*(y2-y0)-(x2-x0)*(py-y0))/A,w2=((x1-x0)*(py-y0)-(px-x0)*(y1-y0))/A,w0=1-w1-w2;
   if(!pass){if(w0<-1e-4f||w1<-1e-4f||w2<-1e-4f)continue;}else{ // en yaxin noqte
     w0=fmaxf(0,w0);w1=fmaxf(0,w1);w2=fmaxf(0,w2);float s=w0+w1+w2;w0/=s;w1/=s;w2/=s;float qx=w0*x0+w1*x1+w2*x2-px,qy=w0*y0+w1*y1+w2*y2-py;if(qx*qx+qy*qy>1.3f)continue;}
   ok[i]=pass?2:1;for(int k=0;k<3;k++){op[i*3+k]=w0*pos[q[0]*3+k]+w1*pos[q[1]*3+k]+w2*pos[q[2]*3+k];on[i*3+k]=w0*nrm[q[0]*3+k]+w1*nrm[q[1]*3+k]+w2*nrm[q[2]*3+k];}}}}
void shoot(int n,float*o,float*d,int*pr,float*tt){
 #pragma omp parallel for schedule(dynamic,1024)
 for(int i=0;i<n;i++){float t=1e5f,u,w;int p=-1;if(!hit(v(o[i*3],o[i*3+1],o[i*3+2]),v(d[i*3],d[i*3+1],d[i*3+2]),1e-3f,&t,&p,&u,&w)){p=-1;}pr[i]=p;tt[i]=t;}}
