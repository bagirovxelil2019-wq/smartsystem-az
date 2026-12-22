import {MeshoptEncoder as E} from 'meshoptimizer';import fs from 'fs';import zlib from 'zlib';await E.ready;
const O='out/exp/',W='web/d/';fs.mkdirSync(W,{recursive:true});const m=JSON.parse(fs.readFileSync(O+'meta.json'));let chunks=[];let off=0;const late=['mid','far'];const order_=Object.keys(m.groups).filter(g=>!late.includes(g)),G0=m.groups;const pass=(names)=>{};
const out_=(meta,file)=>{const all=Buffer.concat(chunks.map(c=>Buffer.from(c.buffer,c.byteOffset,c.byteLength)));const js=Buffer.from(JSON.stringify(meta));const h=Buffer.alloc(8);h.writeUInt32LE(js.length,0);const pad=Buffer.alloc((4-js.length%4)%4);const z=zlib.gzipSync(Buffer.concat([h,js,pad,all]),{level:9});fs.writeFileSync(W+file,z);console.log(file,z.length>>10,'KB');chunks=[];off=0};const put=b=>{const r=[off,b.length];chunks.push(b);off+=b.length;const p=(4-off%4)%4;if(p){chunks.push(new Uint8Array(p));off+=p}return r};
const T={float16:2,int16:2,uint16:2,int8:1,uint8:1,uint32:4};const main=[];
const L2={};for(const g of [...late.filter(g=>m.groups[g]),'|',...order_]){if(g==='|'){for(const k of late)if(m.groups[k]){L2[k]=m.groups[k];delete m.groups[k]}out_({groups:L2},'ev2.bin');continue}const G=m.groups[g];const n=G.a.pos[2];const parts={};let stride=0;const order=['pos','nrm','uv','mat','tint','lm','ch'].filter(k=>G.a[k]);const lay={};for(const k of order){const s=T[G.a[k][0]]*G.a[k][1];lay[k]=[stride,G.a[k][1],G.a[k][0]];stride+=s;parts[k]=[new Uint8Array(fs.readFileSync(O+g+'.'+k)),s]}
 let v=new Uint8Array(n*stride);for(const k of order){const[b,s]=parts[k];const o=lay[k][0];for(let i=0;i<n;i++)v.set(b.subarray(i*s,i*s+s),i*stride+o)}
 let ix=new Uint32Array(fs.readFileSync(O+g+'.idx').buffer.slice(0));const ib=fs.readFileSync(O+g+'.idx');ix=new Uint32Array(ib.buffer.slice(ib.byteOffset,ib.byteOffset+ib.length));
 // eyni tepeleri birlesdir
 const map=new Map(),re=new Uint32Array(n);const keep=[];const dv=Buffer.from(v.buffer);for(let i=0;i<n;i++){const key=dv.toString('latin1',i*stride,(i+1)*stride);let r=map.get(key);if(r===undefined){r=keep.length;map.set(key,r);keep.push(i)}re[i]=r}
 let v2=new Uint8Array(keep.length*stride);keep.forEach((s,i)=>v2.set(v.subarray(s*stride,(s+1)*stride),i*stride));ix=ix.map(i=>re[i]);
 const[rm,uniq]=E.reorderMesh(ix,true,true);const v3=new Uint8Array(uniq*stride);for(let i=0;i<keep.length;i++)if(rm[i]!==0xffffffff)v3.set(v2.subarray(i*stride,(i+1)*stride),rm[i]*stride);
 m.groups[g]={off:G.off,sca:G.sca,n:uniq,ni:ix.length,stride,lay,v:put(E.encodeVertexBuffer(v3,uniq,stride)),i:put(E.encodeIndexBuffer(new Uint8Array(ix.buffer),ix.length,4))};console.log(g,n,'->',uniq,stride)}
const L=fs.readFileSync(O+'leaf.inst');m.leaf.b=put(E.encodeVertexBuffer(new Uint8Array(L),m.leaf.n,m.leaf.stride));
m.glassB=[put(new Uint8Array(fs.readFileSync(O+'glass.v'))),put(new Uint8Array(fs.readFileSync(O+'glass.i')))];
out_(m,'ev.bin');
