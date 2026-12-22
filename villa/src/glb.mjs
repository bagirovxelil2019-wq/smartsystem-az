import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {MeshoptDecoder,MeshoptSimplifier,MeshoptEncoder} from 'meshoptimizer';import {dequantize,flatten,weld} from '@gltf-transform/functions';import fs from 'fs';
await MeshoptDecoder.ready;await MeshoptSimplifier.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder});
const T={'armchair':1500,'bookshelf':1300,'dining-chair':700,'office-chair':1100,'drip-coffee-maker':1200,'potted-houseplant':2600,'potted-aspidistra':1178,'potted-pruned-pine-large':2582,'ribbed-white-vase':1000,'smart-speaker':700,'bathtub':1600,'classic-coupe':11000};
const out={};fs.mkdirSync('out/props',{recursive:true});
for(const n in T){
 const doc=await io.read(`assets/${n}.glb`);await doc.transform(dequantize(),flatten());
 const parts=[];let total=0;
 for(const node of doc.getRoot().listNodes()){const m=node.getMesh();if(!m)continue;const W=node.getWorldMatrix();
  for(const p of m.listPrimitives()){const P=p.getAttribute('POSITION'),N=p.getAttribute('NORMAL'),U=p.getAttribute('TEXCOORD_0'),I=p.getIndices();const c=P.getCount();const pos=new Float32Array(c*3),nr=new Float32Array(c*3),uv=new Float32Array(c*2);const t=[];
   for(let i=0;i<c;i++){P.getElement(i,t);const[x,y,z]=t;for(let k=0;k<3;k++)pos[i*3+k]=W[k]*x+W[4+k]*y+W[8+k]*z+W[12+k];N.getElement(i,t);const[a,b,d]=t;const v=[0,1,2].map(k=>W[k]*a+W[4+k]*b+W[8+k]*d);const l=Math.hypot(...v)||1;for(let k=0;k<3;k++)nr[i*3+k]=v[k]/l;if(U){U.getElement(i,t);uv[i*2]=t[0];uv[i*2+1]=t[1]}}
   const mt=p.getMaterial();const idx=new Uint32Array(I.getArray());total+=idx.length/3;parts.push({pos,nr,uv,idx,mt})}}
 const r=Math.min(1,T[n]/total);const meta=[];const bufs=[];let off=0;const put=a=>{const b=Buffer.from(a.buffer,a.byteOffset,a.byteLength);const o=off;bufs.push(b);off+=b.length;return[o,a.length]};
 let bb=[1e9,1e9,1e9,-1e9,-1e9,-1e9];
 for(const q of parts){let idx=q.idx;if(r<.98){const at=new Float32Array(q.pos.length/3*5);for(let i=0;i<q.pos.length/3;i++){at.set(q.nr.subarray(i*3,i*3+3),i*5);at.set(q.uv.subarray(i*2,i*2+2),i*5+3)}
   const tgt=Math.max(12,Math.floor(idx.length*r/3)*3);idx=MeshoptSimplifier.simplifyWithAttributes(idx,q.pos,3,at,5,[.4,.4,.4,.6,.6],null,tgt,.12,['Permissive'])[0]}
  const map=new Map(),ni=new Uint32Array(idx.length),pp=[],nn=[],uu=[];for(let i=0;i<idx.length;i++){let v=map.get(idx[i]);if(v===undefined){v=map.size;map.set(idx[i],v);const s=idx[i];pp.push(q.pos[s*3],q.pos[s*3+1],q.pos[s*3+2]);nn.push(q.nr[s*3],q.nr[s*3+1],q.nr[s*3+2]);uu.push(q.uv[s*2],q.uv[s*2+1])}ni[i]=v}
  for(let i=0;i<pp.length;i++){bb[i%3]=Math.min(bb[i%3],pp[i]);bb[3+i%3]=Math.max(bb[3+i%3],pp[i])}
  const m=q.mt,tx=m.getBaseColorTexture();let tex=null;if(tx){tex=`${n}-${doc.getRoot().listTextures().indexOf(tx)}.${tx.getMimeType().split('/')[1]}`;fs.writeFileSync('out/props/'+tex,tx.getImage())}
  meta.push({pos:put(new Float32Array(pp)),nrm:put(new Float32Array(nn)),uv:put(new Float32Array(uu)),idx:put(ni),mat:m.getName(),col:m.getBaseColorFactor(),em:m.getEmissiveFactor(),rough:m.getRoughnessFactor(),metal:m.getMetallicFactor(),alpha:m.getAlphaMode(),trans:!!m.getExtension('KHR_materials_transmission'),tex})}
 fs.writeFileSync(`out/props/${n}.bin`,Buffer.concat(bufs));out[n]={parts:meta,bb};console.log(n,'tris',meta.reduce((a,m)=>a+m.idx[1]/3,0),'verts',meta.reduce((a,m)=>a+m.pos[1]/3,0),'bb',bb.map(v=>+v.toFixed(2)).join(' '),'parts',meta.length)}
fs.writeFileSync('out/props/meta.json',JSON.stringify(out));
