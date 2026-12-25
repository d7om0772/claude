// محرك تقطيرة: زجاج + ضوء + نص عربي + كاميرا. مبني على محرك glass-motion-skill بألوان الثيم (theme.js).
const W=1080,H=1920,q=new URLSearchParams(location.search),SC=parseFloat(q.get('scale')||'1');
const cv=document.getElementById('c');cv.width=W*SC;cv.height=H*SC;const ctx=cv.getContext('2d');
const mk=()=>{const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;return c;};
const TAU=Math.PI*2,cl=v=>Math.max(0,Math.min(1,v)),lerp=(a,b,k)=>a+(b-a)*k,P=(t,a,b)=>Array.isArray(a)?cl((t-a[0])/(a[1]-a[0])):cl((t-a)/(b-a));
const oC=k=>1-Math.pow(1-cl(k),3),oQ=k=>1-Math.pow(1-cl(k),4),ioC=k=>{k=cl(k);return k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;};
const ioS=k=>0.5-0.5*Math.cos(Math.PI*cl(k)),ioQ=k=>{k=cl(k);return k<.5?16*k**5:1-Math.pow(-2*k+2,5)/2;};
const oB=k=>{k=cl(k);const c=1.35;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2);}; // استقرار ناعم مع زيادة بسيطة
// ظهور واختفاء: inout(t,a,b,din,dout) → 0..1..0
const inout=(t,a,b,di=.45,dq=.35)=>oC((t-a)/di)*(1-oC((t-b)/dq));
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);}; // عشوائي ثابت (نفس الفريم نفس النتيجة)
const toRGB=s=>s[0]==='#'?[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)):s.match(/\d+(\.\d+)?/g).slice(0,3).map(Number);
const mixC=(a,b,k)=>{const A=toRGB(a),B=toRGB(b);return `rgb(${A.map((v,i)=>Math.round(lerp(v,B[i],k))).join(',')})`;};
const rgba=(s,a)=>`rgba(${toRGB(s).join(',')},${a})`;
const toAr=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]).replace('.','٫');
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,Math.max(0,Math.min(r,w/2,h/2)));}
function poly(c,pts,close=true){pts.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));if(close)c.closePath();}

// ===== الزجاج =====  snap(c) قبل كل طبقة زجاج، وبعدها glass(c, path, opts). path ما ينادي beginPath.
const GLASS={blur:34};
function snap(c){const s=c.canvas;let b=s.__b;if(!b){b=s.__b=document.createElement('canvas');b.width=Math.ceil(s.width/8);b.height=Math.ceil(s.height/8);}
  const x=b.getContext('2d');x.setTransform(1,0,0,1,0,0);x.filter='none';x.globalAlpha=1;x.fillStyle=C.night;x.fillRect(0,0,b.width,b.height);
  x.imageSmoothingQuality='high';x.filter=`blur(${GLASS.blur*SC/8}px)`;x.drawImage(s,0,0,b.width,b.height);x.filter='none';}
const zoomOf=c=>{const m=c.getTransform();return (Math.hypot(m.a,m.b)/SC)||1;};
function glass(c,path,o={}){
  const m=c.getTransform(),k=zoomOf(c),px=1/k,rule=o.rule||'nonzero',box=o.box,ea=o.edge??0.75,sh=o.shadow??0.35;
  c.save();if(o.a!=null)c.globalAlpha*=o.a;
  if(sh>0){c.save();c.beginPath();c.rect(-1e6,-1e6,2e6,2e6);path(c);c.clip('evenodd');
    c.shadowColor=`rgba(18,4,0,${sh})`;c.shadowBlur=Math.min(90,(o.sb??30)*k)*SC;c.shadowOffsetY=Math.min(40,(o.sy??12)*k)*SC;
    c.fillStyle='#000';c.beginPath();path(c);c.fill(rule);c.restore();}
  c.save();c.beginPath();path(c);c.clip(rule);
  const b=c.canvas.__b;if(b&&!o.noBlur){c.setTransform(1,0,0,1,0,0);c.drawImage(b,0,0,c.canvas.width,c.canvas.height);c.setTransform(m);}
  c.fillStyle=o.tint||CR(0.14);c.fill(rule);
  if(box){const [x,y,w,h]=box,g=c.createLinearGradient(x,y,x+w*0.5,y+h);
    g.addColorStop(0,CR(o.hi??0.24));g.addColorStop(0.5,CR(0.03));g.addColorStop(1,CR(0.08));c.fillStyle=g;c.fill(rule);}
  if(o.sheen){const {x:sx,w:sw}=o.sheen,y0=box?box[1]:0,g=c.createLinearGradient(sx-sw,y0,sx+sw,y0+sw*0.9);
    g.addColorStop(0,CR(0));g.addColorStop(0.5,CR(o.sheen.a??0.3));g.addColorStop(1,CR(0));c.fillStyle=g;c.fill(rule);}
  c.restore();
  c.beginPath();path(c);c.lineWidth=(o.lw??2)*px;c.lineJoin='round';
  if(box){const [x,y,w,h]=box,g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,CR(ea));g.addColorStop(0.5,CR(ea*0.2));g.addColorStop(1,CR(ea*0.5));c.strokeStyle=g;}
  else c.strokeStyle=CR(ea*0.6);
  c.stroke();c.restore();}
const pane=(c,x,y,w,h,r,o={})=>glass(c,c=>c.roundRect(x,y,w,h,Math.min(r,w/2,h/2)),Object.assign({box:[x,y,w,h]},o));
// كرة ضوء: حافة واضحة + هالة. لازم يكون فيه شي ورا كل لوح زجاج وإلا ما يبان الزجاج.
function orb(c,x,y,r,col,a=1){c.save();c.globalAlpha*=a;
  let g=c.createRadialGradient(x,y,r*0.7,x,y,r*2);g.addColorStop(0,rgba(col,0.34));g.addColorStop(1,rgba(col,0));c.fillStyle=g;c.fillRect(x-2*r,y-2*r,4*r,4*r);
  g=c.createRadialGradient(x-r*0.38,y-r*0.42,r*0.04,x-r*0.1,y-r*0.1,r*1.05);g.addColorStop(0,mixC(col,'#FFF3DC',0.55));g.addColorStop(0.5,col);g.addColorStop(1,mixC(col,C.night,0.6));
  c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.restore();}
// الخلفية: تدرّج بني غامق. dim 0..1 يعتّمها
function bg(c,dim=0){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,mixC(C.night,'#0A0200',0.7*dim));g.addColorStop(1,mixC(C.base2,'#1A0500',0.8*dim));c.fillStyle=g;c.fillRect(-W,-H,3*W,3*H);}
// كرات جاهزة تتحرك ببطء. preset 0..3 عشان كل لقطة لها توزيع مختلف. (cx,cy) إزاحة الكاميرا (بارالاكس)
const ORBS=[
  [[190,520,230,'copper'],[930,940,210,'orange'],[240,1420,260,'rust'],[900,1690,170,'amber'],[660,260,110,'orange']],
  [[900,480,250,'orange'],[150,980,200,'rust'],[860,1450,230,'copper'],[220,1700,150,'orange'],[330,280,120,'amber']],
  [[540,960,330,'copper'],[120,420,170,'orange'],[980,600,140,'amber'],[960,1600,220,'rust'],[150,1560,190,'orange']],
  [[250,760,280,'orange'],[900,1180,260,'copper'],[860,360,150,'rust'],[300,1640,180,'amber'],[1000,1720,130,'orange']]];
function orbs(c,t,preset=0,cx=0,cy=0,a=1){ORBS[preset%ORBS.length].forEach(([x,y,r,col],i)=>orb(c,x-cx*(0.25+0.08*i)+26*Math.sin(t*0.32+i*1.7),y-cy*(0.25+0.08*i)+22*Math.cos(t*0.28+i),r,C[col],a));}
const backdrop=(c,t,preset=0,cx=0,cy=0,dim=0)=>{bg(c,dim);orbs(c,t,preset,cx,cy,1-0.6*dim);snap(c);};
// خط متوهج للشي المهم بس
function glowStroke(c,lw,fn,col=C.ember){c.save();c.strokeStyle=col;c.lineWidth=lw;c.lineJoin='round';c.lineCap='round';c.shadowColor=col;c.shadowBlur=22*SC;fn(c);c.restore();}
function glowFill(c,fn,col=C.ember,b=26){c.save();c.fillStyle=col;c.shadowColor=col;c.shadowBlur=b*SC;c.beginPath();fn(c);c.fill();c.restore();}
// كاميرا: camera(c,{x,y,z,roll}, fn) — x,y مركز المشهد (العالم 1080×1920)
function camera(c,{x=W/2,y=H/2,z=1,roll=0},fn){c.save();c.translate(W/2,H/2);c.rotate(roll);c.scale(z,z);c.translate(-x,-y);fn(c);c.restore();}

// ===== النص =====
// كبسولة زجاج + كلمات تظهر وحدة وحدة. T={s,a,b,y,size,col,hl:[كلمات برتقالية],x}
const FONT=(s,px)=>s?`600 ${px}px Px, Rx, sans-serif`:`700 ${px}px Rx, Px, sans-serif`;
const TEXTBOX=[]; // صناديق النص المرسومة في آخر فريم (للفحص الآلي)
function pillGeo(c,T){c.save();c.direction='rtl';let size=T.size||92;const maxW=T.maxW||900;c.font=FONT(0,size);
  const lines=T.s.split('\n');let w=Math.max(...lines.map(l=>c.measureText(l).width));
  if(w+size*1.1>maxW){size*=maxW/(w+size*1.1);w=Math.max(...lines.map(l=>{c.font=FONT(0,size);return c.measureText(l).width;}));}
  c.restore();const lh=size*1.38,ph=lh*lines.length+size*0.3,pw=w+size*1.1,x=T.x??W/2;return {size,lines,lh,pw,ph,x};}
function words(c,T,t){if(t<T.a-0.25||t>T.b+0.6)return;const g=pillGeo(c,T),{size,lines,lh,pw,ph,x:cx}=g;
  const ce=(T.instant?1:oC((t-T.a+0.18)/0.45))*(1-oC((t-T.b-0.15)/0.35));
  if(ce>0.45)TEXTBOX.push([cx-pw/2,T.y-ph/2,pw,ph,T.s]);
  c.save();c.direction='rtl';c.textAlign='right';c.textBaseline='alphabetic';
  if(ce>0.01){const s=lerp(0.92,1,ce),sh=P(t,T.a+0.1,T.a+1.2);c.save();c.translate(cx,T.y+(1-ce)*18);c.scale(s,s);
    glass(c,c=>c.roundRect(-pw/2,-ph/2,pw,ph,Math.min(ph/2,size*0.85)),{a:ce,box:[-pw/2,-ph/2,pw,ph],tint:'rgba(60,16,2,0.34)',hi:0.2,shadow:0.4,sb:36,sy:14,
      sheen:sh>0&&sh<1?{x:lerp(pw/2+80,-pw/2-80,ioS(sh)),w:60,a:0.24}:null});c.restore();}
  c.font=FONT(0,size);c.shadowColor='rgba(20,4,0,0.45)';c.shadowBlur=14*SC;c.shadowOffsetY=3*SC;
  const sp=c.measureText(' ').width;let n=0;
  lines.forEach((ln,li)=>{const ws=ln.split(' '),wd=ws.map(w=>c.measureText(w).width),tot=wd.reduce((a,b)=>a+b,0)+sp*(ws.length-1);
    let x=cx+tot/2;const by=T.y-ph/2+size*0.15+lh*(li+1)-lh*0.30;
    ws.forEach((w,i)=>{const ein=T.instant?1:oC((t-T.a-n*0.08)/0.42),eout=oC((t-T.b-n*0.04)/0.32),e=ein*(1-eout);n++;
      if(e>0.01){c.globalAlpha=e;c.filter=e<0.98?`blur(${(1-e)*12*SC}px)`:'none';
        const bare=w.replace(/[؟?!،.:«»"]/g,'');c.fillStyle=T.col?C[T.col]||T.col:(T.hl||[]).includes(bare)?C.orange:C.cream;
        c.fillText(w,x,by+(1-ein)*26-eout*18);}
      x-=wd[i]+sp;});});
  c.restore();}
// ملصق صغير (اسم جزء، رقم) على كبسولة زجاج. يدخل ويطلع بـ a
function label(c,s,x,y,o={}){const a=o.a??1;if(a<=0.01)return;const size=Math.max(36,o.size||44);c.save();c.direction='rtl';c.font=FONT(1,size);const w=c.measureText(s).width+size*1.3,h=size*1.65;
  TEXTBOX.push([x-w/2,y-h/2,w,h,s]);
  pane(c,x-w/2,y-h/2+(1-a)*14,w,h,h/2,{a,tint:o.dark===false?CR(0.16):'rgba(60,16,2,0.42)',shadow:0.3,sb:24,sy:8});
  c.globalAlpha*=a;c.textAlign='center';c.textBaseline='middle';c.fillStyle=o.col?C[o.col]||o.col:C.cream;c.fillText(s,x,y+(1-a)*14+size*0.06);c.restore();}
// رقم كبير متوهج
function bigNum(c,s,x,y,size,a=1,col=C.cream){if(a<=0.01)return;c.save();c.globalAlpha*=a;c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.font=FONT(0,size);
  c.shadowColor=col===C.cream?'rgba(20,4,0,.5)':col;c.shadowBlur=24*SC;c.fillStyle=col;c.fillText(s,x,y);const w=c.measureText(s).width;TEXTBOX.push([x-w/2,y-size*0.55,w,size*1.1,s]);c.restore();}

// ===== الانتقالات =====
const L1=mk(),L2=mk();
function layer(L,fn){const c=L.getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.filter='none';c.clearRect(0,0,cv.width,cv.height);c.setTransform(SC,0,0,SC,0,0);fn(c);return L;}
function rim(g,fn,a){if(a<=0.01)return;g.save();g.strokeStyle=CR(a);g.lineWidth=3;g.shadowColor=CR(0.6);g.shadowBlur=18*SC;g.beginPath();fn(g);g.stroke();g.restore();}
const base=g=>{g.setTransform(SC,0,0,SC,0,0);g.globalAlpha=1;g.filter='none';};
const TRANS={
  // دائرة تكبر من نقطة (x,y) وتصير اللقطة الجاية
  flood(g,k,A,B,t,o={}){A(g);const e=ioC(k),x=o.x??W/2,y=o.y??H/2,rad=lerp(o.r||0,Math.hypot(Math.max(x,W-x),Math.max(y,H-y))+20,e);layer(L1,B);base(g);
    g.save();g.beginPath();g.arc(x,y,rad,0,TAU);g.clip();g.fillStyle=C.night;g.fillRect(0,0,W,H);const s=lerp(0.93,1,P(e,0.1,1));g.translate(W/2*(1-s),H/2*(1-s));g.scale(s,s);g.globalAlpha=P(e,0.05,0.4);g.drawImage(L1,0,0,W,H);g.restore();
    rim(g,c=>c.arc(x,y,rad,0,TAU),0.8*(1-e));},
  // دفعة كاميرا سريعة مع أثر حركة. dir: up/down/left/right
  whip(g,k,A,B,t,o={}){const d={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[o.dir||'up'];layer(L1,A);layer(L2,B);base(g);g.fillStyle=C.night;g.fillRect(0,0,W,H);const n=7;
    for(let i=0;i<n;i++){const e=ioC(cl(k-i*0.022));g.globalAlpha=1/(i+1);g.drawImage(L1,d[0]*W*e,d[1]*H*e,W,H);g.drawImage(L2,d[0]*W*(e-1),d[1]*H*(e-1),W,H);}g.globalAlpha=1;},
  // لوح زجاج يعبر قدام العدسة من اليمين لليسار ويبدّل المشهد وراه
  wipe(g,k,A,B,t,o={}){const e=ioS(k),pw=W*0.9,mid=lerp(W+pw/2+40,-pw/2-40,e);layer(L1,A);layer(L2,B);base(g);g.drawImage(L1,0,0,W,H);
    g.save();g.beginPath();g.rect(mid,0,W*3,H);g.clip();g.drawImage(L2,0,0,W,H);g.restore();snap(g);pane(g,mid-pw/2,-60,pw,H+120,60,{tint:CR(0.12),shadow:0.5});}
};
// ===== التوقيت من الصوت ===== VO يجي من words.js (يتولد من words.json). LINE(i).s/.e وقت الجملة، WORD(i,'كلمة') وقت الكلمة
const VOX=window.VO||{lines:[],words:[],duration:10};
const nrm=w=>w.replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[^\u0621-\u064A\w]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');
const LINE=i=>{const l=VOX.lines[i];if(!l)throw new Error('ما فيه جملة رقم '+i);return l;};
const WORD=(i,w,n=0)=>{const m=VOX.words.filter(x=>x.line===i&&nrm(x.w).includes(nrm(w)))[n];if(!m)throw new Error(`ما لقيت كلمة "${w}" في الجملة ${i}`);return m.s;};
// ===== المؤلّف =====
// SHOTS=[{id,a,b,draw(c,t,lt), trans:{type,dur,...}}] — trans = كيف تدخل هاللقطة (يبدأ عند a وياخذ dur)
let SHOTS=[],TEXT=[],TOTAL_=10;
function compose(t){const g=ctx;base(g);TEXTBOX.length=0;
  let i=SHOTS.findIndex(s=>t<s.b);if(i<0)i=SHOTS.length-1;const s=SHOTS[i],d=s.trans?.dur||0;
  if(i>0&&d&&t<s.a+d){const p=SHOTS[i-1];TRANS[s.trans.type](g,(t-s.a)/d,c=>p.draw(c,t,t-p.a),c=>s.draw(c,t,t-s.a),t,s.trans);}
  else s.draw(g,t,t-s.a);
  base(g);
  if(TEXT.some(T=>t>=T.a-0.25&&t<=T.b+0.6)){snap(g);TEXT.forEach(T=>words(g,T,t));}
  if(window.drawSponsor)window.drawSponsor(g,t);
  base(g);
  if(window.drawOutro)window.drawOutro(g,t);}
const IMG={};const loadImg=(k,src)=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{IMG[k]=i;ok();};i.onerror=()=>no(new Error('image '+src));i.src=src;});
// يستدعى مرة في آخر scene.js
function start({shots,text,total,events}){SHOTS=shots;TEXT=text;TOTAL_=total;window.TOTAL=total;window.EVENTS=events||[];window.renderAt=t=>compose(t);
  window.ready=Promise.all([...['700 80px Rx','600 60px Px'].map(f=>document.fonts.load(f,'ليش قهوتك ٩٣ V60 ؟')),loadImg('brand',CFG.logo),loadImg('sponsor',CFG.sponsor.logo)])
    .then(()=>{if(q.has('t'))compose(parseFloat(q.get('t')));else(function tick(n){compose((n/1000)%TOTAL_);requestAnimationFrame(tick);})(0);return true;});}
