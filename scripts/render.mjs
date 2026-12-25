// رندر صفحة تقطيرة (نفس عقد glass-motion-skill: window.renderAt/TOTAL/ready).
//   render.mjs stills page.html outDir [--scale .5] t1 t2 ...
//   render.mjs video  page.html out.mp4 --audio mix.wav [--fps 30] [--scale 1] [--jobs 4]
//   render.mjs probe  page.html out.json      ← بيانات المشهد + صناديق النص كل 0.1 ث (للفحص الآلي)
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {spawn} from 'node:child_process';
import {readFileSync,writeFileSync,mkdirSync,existsSync,statSync,rmSync} from 'node:fs';import {resolve,dirname,join,extname,basename} from 'node:path';
const {chromium}=(()=>{for(const b of [import.meta.url,'/opt/node22/lib/node_modules/','/usr/lib/node_modules/','/usr/local/lib/node_modules/'])try{return createRequire(b)('playwright');}catch{}return createRequire(join(process.cwd(),'x.js'))('playwright');})();
const A=process.argv.slice(2),opt=(k,d)=>{const i=A.indexOf(k);if(i<0)return d;return A.splice(i,2)[1];};
const FPS=+opt('--fps',30),SCALE=+opt('--scale',1),AUDIO=opt('--audio',null),JOBS=+opt('--jobs',4);const [mode,pageArg,out,...ts]=A;
const page=resolve(pageArg),root=dirname(page),MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.woff2':'font/woff2','.png':'image/png'};
const srv=createServer((q,r)=>{const p=join(root,decodeURIComponent(q.url.split('?')[0]));if(!p.startsWith(root)||!existsSync(p)||statSync(p).isDirectory()){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':MIME[extname(p)]||'application/octet-stream'});r.end(readFileSync(p));});
await new Promise(k=>srv.listen(0,'127.0.0.1',k));const url=s=>`http://127.0.0.1:${srv.address().port}/${basename(page)}?t=0&scale=${s}`;
const browsers=[];const open=async s=>{const b=await chromium.launch();browsers.push(b);const p=await b.newPage({viewport:{width:540,height:960}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&!/404/.test(m.text())&&errs.push(m.text()));
  await p.goto(url(s));try{await p.waitForFunction('typeof window.renderAt==="function"',null,{timeout:15000});}catch{throw new Error('scene.js ما اشتغل: '+errs.join(' | '));}await p.evaluate('window.ready');p.errs=errs;return p;};
const grab=async(p,t,q)=>Buffer.from(await p.evaluate(([t,q])=>{window.renderAt(t);return document.getElementById('c').toDataURL('image/jpeg',q).split(',')[1];},[t,q]),'base64');
let code=0;try{
 if(mode==='stills'){mkdirSync(out,{recursive:true});const T=ts.map(Number),n=Math.min(3,T.length);await Promise.all([...Array(n).keys()].map(async j=>{const p=await open(SCALE);for(let i=j;i<T.length;i+=n)writeFileSync(join(out,T[i].toFixed(2).padStart(5,'0')+'.jpg'),await grab(p,T[i],.92));if(p.errs.length)throw new Error(p.errs[0]);}));console.log('stills',T.length,'->',out);}
 else if(mode==='probe'){const p=await open(.15);const d=await p.evaluate(()=>{const fr=[];for(let t=0;t<TOTAL;t+=.1){renderAt(t);fr.push({t:+t.toFixed(2),text:TEXTBOX.map(b=>b.slice()),badge:badgeRect(t),box:Math.round(t*10)%3===0||badgeRect(t)?contentBox(t,badgeRect(t)):null});}return {total:TOTAL,sponsor:window.SPONSOR||[],outro:window.OUTRO||null,events:EVENTS,text:TEXT,shots:SHOTS.map(({id,a,b,trans})=>({id,a,b,trans})),frames:fr};});if(p.errs.length)throw new Error(p.errs[0]);writeFileSync(out,JSON.stringify(d));}
 else if(mode==='video'){const p0=await open(SCALE),total=await p0.evaluate('window.TOTAL'),n=Math.round(total*FPS),tmp=out+'.parts';rmSync(tmp,{recursive:true,force:true});mkdirSync(tmp,{recursive:true});const J=Math.max(1,Math.min(JOBS,Math.ceil(n/30)));const t0=Date.now();
  await Promise.all([...Array(J).keys()].map(async j=>{const p=j?await open(SCALE):p0,a=Math.round(n*j/J),b=Math.round(n*(j+1)/J);const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',FPS,'-c:v','mjpeg','-i','-','-c:v','libx264','-threads','2','-preset','fast','-crf','17','-pix_fmt','yuv420p','-color_range','tv','-vf','scale=in_range=pc:out_range=tv',join(tmp,j+'.mp4')],{stdio:['pipe','ignore','inherit']});const done=new Promise((k,x)=>ff.on('close',c=>c?x(new Error('ffmpeg')):k()));
   for(let f=a;f<b;f++)if(!ff.stdin.write(await grab(p,f/FPS,.95)))await new Promise(k=>ff.stdin.once('drain',k));ff.stdin.end();await done;if(p.errs.length)throw new Error(p.errs[0]);}));
  writeFileSync(join(tmp,'l.txt'),[...Array(J).keys()].map(j=>`file '${j}.mp4'`).join('\n'));
  await new Promise((k,x)=>spawn('ffmpeg',['-y','-loglevel','error','-f','concat','-i',join(tmp,'l.txt'),...(AUDIO?['-i',AUDIO,'-map','0:v','-map','1:a','-c:a','aac','-b:a','192k']:[]),'-c:v','copy','-movflags','+faststart','-t',n/FPS,out],{stdio:'inherit'}).on('close',c=>c?x(new Error('concat')):k()));rmSync(tmp,{recursive:true});console.log(`video ${out} ${n} frames in ${((Date.now()-t0)/1000).toFixed(0)}s`);}
}catch(e){console.error('FAILED',e.message);code=1;}
await Promise.all(browsers.map(b=>b.close().catch(()=>{})));srv.close();process.exit(code);
