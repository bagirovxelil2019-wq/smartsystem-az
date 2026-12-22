export const HEAD=`precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DArray;precision highp sampler2DShadow;
uniform vec3 uC[12];uniform vec3 uCity,uHead,uTail,uSunD,uSunC,uSkyS,uEye,uZen,uHor,uGlow,uFogC;uniform float uExp,uT,uNight,uClip,uCloud,uShOn;uniform sampler2DShadow uSh;uniform mat4 uShM;uniform vec4 uCar;uniform vec3 uCarD;uniform float uTop,uNear;
bool cut(vec3 p){return p.y>uTop&&abs(p.x)<11.5&&p.z>-12.5&&(p.z<-1.4||(abs(p.x)>5.3&&p.z<7.4));}
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n2(p);p=p*2.03+17.;a*=.5;}return s;}
vec3 sky(vec3 d,float hi){float y=max(d.y,0.);vec3 c=mix(uHor,uZen,1.-exp(-y*3.6));float s=max(dot(d,uSkyS),0.);
 c+=uGlow*(pow(s,6.)*.28*exp(-y*3.)+pow(s,48.)*.45+pow(s,900.)*3.);
 if(hi>0.&&d.y>.0){vec2 q=d.xz/(d.y+.16);float f=fbm(q*1.15+vec2(uT*.006,uT*.002));float k=smoothstep(.50,.86,f)*uCloud*smoothstep(.0,.16,d.y);vec3 cc=mix(uHor*1.05+uGlow*.22*pow(s,2.),vec3(dot(uHor,vec3(.33)))*1.25,.35);c=mix(c,cc,k*.72);
  if(uNight>.01){vec3 a=d*vec3(170.);vec3 i=floor(a);float r=h1(i.xy+i.z*7.31);vec3 f3=fract(a)-.5;float st=step(.9885,r)*smoothstep(.36,.0,length(f3))*(.55+.45*sin(uT*(1.5+r*4.)+r*90.));c+=vec3(.8,.88,1.)*st*.32*uNight*(1.-k)*smoothstep(.02,.25,d.y);vec3 m=normalize(vec3(-.46,.50,-.72));float md=dot(d,m);c+=uNight*(vec3(1.,.96,.86)*smoothstep(.99935,.99950,md)*.75+vec3(.25,.32,.5)*pow(max(md,0.),180.)*.16);}}
 return c;}
vec3 aces(vec3 v){v=v*mat3(.59719,.35458,.04823,.07600,.90834,.01566,.02840,.13383,.83777);v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081);return clamp(v*mat3(1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602),0.,1.);}
vec4 fin(vec3 c,float a){c=aces(c*uExp);return vec4(mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c)),a);}
vec3 fogs(vec3 c,vec3 P){vec3 v=P-uEye;float d=length(v);vec3 dir=v/d;float k=1.-exp(-max(d-38.,0.)*.0042);return mix(c,sky(normalize(vec3(dir.x,max(dir.y,.012),dir.z)),0.)*.92,k*.94);}
float shadow(vec3 P,vec3 N){if(uShOn<.5)return 1.;vec3 q=P+N*.045;vec4 s=uShM*vec4(q,1.);vec3 c=s.xyz*.5+.5;if(c.x<.002||c.y<.002||c.x>.998||c.y>.998||c.z>1.)return 1.;float r=0.;const float e=1./2048.;c.z-=.0007;
 r+=texture(uSh,c+vec3(-.7*e,-.3*e,0.));r+=texture(uSh,c+vec3(.7*e,.35*e,0.));r+=texture(uSh,c+vec3(-.3*e,.75*e,0.));r+=texture(uSh,c+vec3(.3*e,-.75*e,0.));return r*.25;}
vec3 lampp(vec3 P,vec3 N,vec3 L){vec3 v=L-P;float d2=dot(v,v);v/=sqrt(d2);return uCity*max(dot(N,v),0.)*smoothstep(.12,.75,v.y)*26./(d2+3.);}
vec3 street(vec3 P,vec3 N){if(P.z<18.86||uCity.x<.01)return vec3(0.);float a=mod(P.x,26.)-13.,b=mod(P.x+13.,26.)-13.;return lampp(vec3(a,P.yz),N,vec3(0.,5.45,22.2))+lampp(vec3(b,P.yz),N,vec3(0.,5.45,27.6));}
vec3 cars(vec3 P,vec3 N){if(uCar.w<.01)return vec3(0.);vec3 v=P-uCar.xyz;float d2=dot(v,v);v/=sqrt(d2);float s=dot(v,uCarD);float k=smoothstep(.86,.985,s);return uHead*uCar.w*k*max(dot(N,-v)*.85+.15,0.)*14./(d2+5.);}
`;
export const LIT=`
vec3 emis(float g,float s,vec3 alb){int i=int(g+.5);if(i<12)return uC[i]*alb*s*EMK[i];if(i==12)return uCity*alb*s;if(i==13)return uHead*alb*s*2.;if(i==14)return uTail*alb*s;if(i==15)return vec3(.30,.60,1.)*s*.62/uExp;return vec3(0.);}
`;
export const EMK=`const float EMK[12]=float[12](0.,0.,0.,0.,1.5,1.5,1.5,1.5,1.5,1.6,1.7,1.);
`;
export const STATV=(lm)=>`#define VS
in vec3 position;in vec3 normal;in vec2 uv;in vec4 aM;in vec3 aT;${lm?'in vec2 aL;':'in vec4 aC0;in vec4 aC1;in vec4 aC2;'}
uniform mat4 projectionMatrix,viewMatrix,modelMatrix;uniform vec4 uQ;
out vec3 vP;out vec3 vN;out vec2 vU;flat out vec4 vM;out vec3 vT;${lm?'out vec2 vL;':'out vec4 vA;out vec4 vB;out vec4 vD;'}
void main(){vec4 w=modelMatrix*vec4(position*uQ.w+uQ.xyz,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;vU=uv;vM=aM;vT=aT*1.25;${lm?'vL=aL;':'vA=aC0;vB=aC1;vD=aC2;'}gl_Position=projectionMatrix*viewMatrix*w;}`;
export const STATF=(lm,hi,trans,car)=>HEAD+EMK+`${car?'uniform vec3 uPaint;uniform vec2 uCh;':''}
in vec3 vP;in vec3 vN;in vec2 vU;flat in vec4 vM;in vec3 vT;${lm?'in vec2 vL;uniform sampler2D uL0,uL1,uL2;':'in vec4 vA;in vec4 vB;in vec4 vD;'}
uniform sampler2DArray uTex;out vec4 o;`+LIT+`
void main(){if(vP.y<uClip||cut(vP))discard;${lm?'if(uTop<50.&&!gl_FrontFacing){o=vec4(.075,.068,.072,1.);return;}':'if(uNear>0.&&distance(vP,uEye)<uNear)discard;'}vec4 t=texture(uTex,vec3(vU,vM.x));${lm?'':'if(t.a<.5)discard;'}vec3 alb=t.rgb*t.rgb*(t.rgb*.305306+.682171)+t.rgb*.012523;alb*=vT;${car?'if(vM.y>240.&&vM.y<250.)alb*=uPaint;':''}vec3 N=normalize(vN);${lm?'if(!gl_FrontFacing)N=-N;':''}vec3 V=normalize(uEye-vP);float gl=vM.y/255.;
 ${lm?'vec4 a=texture(uL0,vL),b=texture(uL1,vL),d=texture(uL2,vL);':'vec4 a=vA,b=vB,d=vD;'}a*=a;b*=b;d*=d;${car?'a*=uCh.x;b*=uCh.y;d*=uCh.y;':''}${trans?'d.z*=.12;':''}
 vec3 E=uC[0]*a.x+uC[1]*a.y+uC[2]*a.z+uC[3]*a.w+uC[4]*b.x+uC[5]*b.y+uC[6]*b.z+uC[7]*b.w+uC[8]*d.x+uC[9]*d.y+uC[10]*d.z+uC[11]*d.w;
 ${trans?'if(!gl_FrontFacing)N=-N;':''}
 vec3 Ng=N;${hi?`{float lu=dot(t.rgb,vec3(.33));vec3 dpx=dFdx(vP),dpy=dFdy(vP);float dx=dFdx(lu),dy=dFdy(lu);vec3 r1=cross(dpy,N),r2=cross(N,dpx);float det=dot(dpx,r1);vec3 g=sign(det)*(dx*r1+dy*r2);float am=vM.x<4.5?.022:(vM.x<13.5?.010:0.);N=normalize(abs(det)*N-am*g*smoothstep(26.,6.,length(uEye-vP)));}`:''}
 float nl=dot(N,uSunD);float sh=nl>0.||${trans?'true':'false'}?shadow(vP,Ng):0.;E+=uSunC*max(nl,0.)*sh;${trans?'E+=uSunC*max(-nl,0.)*sh*.45+uC[0]*.05;':''}E+=cars(vP,N)+street(vP,N);
 ${lm?`if(vM.x>11.5&&vM.x<12.5){vec2 q=vP.xz*2.3+vP.y*1.3;float t1=uT*.55;float c1=0.;for(int i=0;i<3;i++){q+=vec2(cos(t1-q.x+float(i)),sin(t1*.9+q.y-float(i)*1.7))*.55;c1+=1./length(vec2(1./sin(q.x*1.9+t1),1./cos(q.y*1.9+t1)));}float ca=pow(clamp(c1*.33,0.,1.),2.6);E*=vec3(.62,.93,1.)*(.68+1.55*ca);}`:''}
 vec3 c=alb*E;float g=gl*gl;if(gl>.12){float nv=max(dot(N,V),0.);float F=(.04+.96*pow(1.-nv,5.))*g;vec3 R=reflect(-V,N);if(vM.x>13.5&&gl>.72){F=max(F,${lm?'.05':'.10'}*g+ (gl>.86?.16:0.)*(.35+.65*pow(1.-nv,2.)));}
  float open_=smoothstep(.10,.75,a.x*SC0);vec3 rs=sky(normalize(vec3(R.x,abs(R.y)*.9+.05,R.z)),0.);vec3 am=E*.55;c+=mix(am,rs,open_)*F*(R.y<-.05?.35:1.);
  if(sh>0.){vec3 H=normalize(V+uSunD);float p=mix(24.,260.,g);c+=uSunC*sh*pow(max(dot(N,H),0.),p)*g*(p+8.)*.0042*max(nl,0.);}}
 c+=emis(vM.z,vM.w/80.,alb);c=fogs(c,vP);o=fin(c,1.);}`;
export const DEPV=(leaf)=>leaf?LEAFV(true):`in vec3 position;in vec2 uv;in vec4 aM;uniform mat4 modelMatrix,uVP;uniform vec4 uQ;out vec2 vU;out vec3 vW;flat out float vL;void main(){vU=uv;vL=aM.x;vec4 w=modelMatrix*vec4(position*uQ.w+uQ.xyz,1.);vW=w.xyz;gl_Position=uVP*w;}`;
export const DEPF=`precision highp float;precision highp sampler2DArray;uniform sampler2DArray uTex;uniform float uTop;in vec2 vU;in vec3 vW;flat in float vL;out vec4 o;void main(){if(vW.y>uTop&&abs(vW.x)<11.5&&vW.z>-12.5&&(vW.z<-1.4||(abs(vW.x)>5.3&&vW.z<7.4)))discard;if(vL>15.5&&texture(uTex,vec3(vU,vL)).a<.45)discard;o=vec4(1.);}`;
export function LEAFV(dep){return `in vec3 position;in vec4 iO;in vec4 iX;in vec4 iY;in vec4 iN;${dep?'':'in vec3 aT;in vec4 aC0;in vec4 aC1;in vec4 aC2;'}
uniform mat4 ${dep?'uVP':'projectionMatrix,viewMatrix'};uniform vec4 uQ;uniform float uT2,uWind;out vec2 vU;flat out float vL;${dep?'out vec3 vW;':'out vec3 vP;out vec3 vN;out vec3 vT;flat out vec4 vA;flat out vec4 vB;flat out vec4 vD;'}
void main(){vec3 b=iO.xyz*uQ.w+uQ.xyz;float s=iX.w/50.;vec3 X=normalize(iX.xyz)*s,Y=normalize(iY.xyz)*s;vec3 w=b+X*position.x+Y*position.y;float ph=b.x*.55+b.z*.43;float g=.55+.45*sin(uT2*.6+b.x*.12);vec3 of=vec3(sin(uT2*1.7+ph),.25*sin(uT2*2.3+ph*2.),cos(uT2*1.4+ph*1.3))*.018*clamp(b.y,.2,6.)*.5*g+vec3(sin(uT2*5.1+ph*9.),cos(uT2*4.3+ph*7.),0.)*.012*position.y;w+=of*uWind;
vU=vec2(position.x+.5,1.-position.y);vL=iO.w;${dep?'vW=w;gl_Position=uVP*vec4(w,1.);':'vP=w;vN=normalize(iN.xyz);vT=aT*1.25;vA=aC0;vB=aC1;vD=aC2;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);'}}`;}
export const LEAFF=HEAD+EMK+`in vec3 vP;in vec3 vN;in vec2 vU;flat in float vL;in vec3 vT;flat in vec4 vA;flat in vec4 vB;flat in vec4 vD;uniform sampler2DArray uTex;out vec4 o;
void main(){if(vP.y<uClip||cut(vP)||(uNear>0.&&distance(vP,uEye)<uNear))discard;vec4 t=texture(uTex,vec3(vU,vL));float al=t.a;vec2 du=fwidth(vU)*512.;float lod=clamp(log2(max(du.x,du.y)),0.,4.);if(al*(1.+lod*.28)<.5)discard;vec3 alb=t.rgb*t.rgb*vT;vec3 N=normalize(vN);vec3 V=normalize(uEye-vP);vec4 a=vA*vA,b=vB*vB,d=vD*vD;
 vec3 E=uC[0]*a.x+uC[1]*a.y+uC[2]*a.z+uC[3]*a.w+uC[4]*b.x+uC[5]*b.y+uC[6]*b.z+uC[7]*b.w+uC[8]*d.x+uC[9]*d.y+uC[10]*d.z+uC[11]*d.w;float nl=dot(N,uSunD);float sh=shadow(vP,uSunD*1.5);float bk=pow(max(dot(-V,uSunD),0.),3.);E+=uSunC*sh*(max(nl*.75+.25,0.)*.85+bk*.9)+cars(vP,N)+street(vP,uSunD)*.6;
 vec3 c=alb*E;c=fogs(c,vP);o=fin(c,1.);}`;
