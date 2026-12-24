import {build} from 'esbuild';import fs from 'fs';
fs.mkdirSync('dist',{recursive:true});
const o={entryPoints:['villa3d.js'],bundle:true,minify:true,format:'iife',target:['es2018','safari12'],legalComments:'none',logLevel:'warning'};
await build({...o,outfile:'dist/villa3d.bundle.js'});
if(!process.env.FAST)await build({...o,outfile:'dist/villa3d.gl1.js',plugins:[{name:'t162',setup(b){b.onResolve({filter:/^three($|\/)/},a=>a.pluginData?.x?undefined:b.resolve(a.path.replace(/^three/,'three162'),{resolveDir:process.cwd(),kind:'import-statement',pluginData:{x:1}}))}}]});
for(const f of fs.readdirSync('.'))if(/\.(html|css|webp)$/.test(f)||['site.js','config.js','plus.js','villa6.js'].includes(f))fs.copyFileSync(f,'dist/'+f);
fs.copyFileSync('dist/3d.html','dist/index.html');
