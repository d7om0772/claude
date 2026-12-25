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
  const x=b.getContext('2d');x.setTransform(1,0,0,1,0,0);x.filter='none';x.globalAlpha=1;x.fillStyle=C.bg1;x.fillRect(0,0,b.width,b.height);
  x.imageSmoothingQuality='high';x.filter=`blur(${GLASS.blur*SC/8}px)`;x.drawImage(s,0,0,b.width,b.height);x.filter='none';}
const zoomOf=c=>{const m=c.getTransform();return (Math.hypot(m.a,m.b)/SC)||1;};
function glass(c,path,o={}){
  const m=c.getTransform(),k=zoomOf(c),px=1/k,rule=o.rule||'nonzero',box=o.box,ea=o.edge??0.75,sh=o.shadow??0.35;
  c.save();if(o.a!=null)c.globalAlpha*=o.a;
  if(sh>0){c.save();c.beginPath();c.rect(-1e6,-1e6,2e6,2e6);path(c);c.clip('evenodd');
    c.shadowColor=`rgba(96,44,12,${sh*0.6})`;c.shadowBlur=Math.min(90,(o.sb??30)*k)*SC;c.shadowOffsetY=Math.min(40,(o.sy??12)*k)*SC;
    c.fillStyle='#000';c.beginPath();path(c);c.fill(rule);c.restore();}
  c.save();c.beginPath();path(c);c.clip(rule);
  const b=c.canvas.__b;if(b&&!o.noBlur){c.setTransform(1,0,0,1,0,0);c.drawImage(b,0,0,c.canvas.width,c.canvas.height);c.setTransform(m);}
  c.fillStyle=o.tint||CR(0.14);c.fill(rule);
  if(box){const [x,y,w,h]=box,g=c.createLinearGradient(x,y,x+w*0.5,y+h);
    const hi=o.hi??0.5;g.addColorStop(0,WH(hi));g.addColorStop(0.5,WH(hi*.12));g.addColorStop(1,WH(hi*.3));c.fillStyle=g;c.fill(rule);}
  if(o.sheen){const {x:sx,w:sw}=o.sheen,y0=box?box[1]:0,g=c.createLinearGradient(sx-sw,y0,sx+sw,y0+sw*0.9);
    g.addColorStop(0,WH(0));g.addColorStop(0.5,WH(o.sheen.a??0.4));g.addColorStop(1,WH(0));c.fillStyle=g;c.fill(rule);}
  c.restore();
  c.beginPath();path(c);c.lineWidth=(o.lw??3)*px;c.lineJoin='round';
  if(box){const [x,y,w,h]=box,g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,CR(ea*.75));g.addColorStop(0.5,CR(ea*0.45));g.addColorStop(1,CR(ea*0.8));c.strokeStyle=g;}
  else c.strokeStyle=CR(ea*0.6);
  c.stroke();c.restore();}
const pane=(c,x,y,w,h,r,o={})=>glass(c,c=>c.roundRect(x,y,w,h,Math.min(r,w/2,h/2)),Object.assign({box:[x,y,w,h]},o));
// الخلفية: تدرّج بيج من لون خلفية الشعار. بدون كور ولا أشكال ورا العنصر. dim 0..1 يغمقها شوي
function bg(c,dim=0){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,mixC(C.bg0,C.bg2,.7*dim));g.addColorStop(.45,mixC(C.bg1,C.bg2,.8*dim));g.addColorStop(1,mixC(C.bg2,'#E6CFA8',.7*dim));c.fillStyle=g;c.fillRect(-W,-H,3*W,3*H);}
const backdrop=(c,t,dim=0)=>{bg(c,dim);snap(c);};
// المسرح: العنصر الرئيسي دايماً في المنتصف. CX مركزه، والمساحة y من 640 إلى 1380 (فوقها النص، وتحتها وفوقها أماكن الشارة)
const CX=W/2,STAGE={y0:660,y1:1440,cy:1050};
// خط متوهج للشي المهم بس
function glowStroke(c,lw,fn,col=C.ember){c.save();c.strokeStyle=col;c.lineWidth=lw;c.lineJoin='round';c.lineCap='round';c.shadowColor=col;c.shadowBlur=22*SC;fn(c);c.restore();}
function glowFill(c,fn,col=C.ember,b=26){c.save();c.fillStyle=col;c.shadowColor=col;c.shadowBlur=b*SC;c.beginPath();fn(c);c.fill();c.restore();}
// كاميرا: زوم وحركة فوق/تحت بس. ما تميل ولا تنزاح يمين أو يسار، عشان العنصر يبقى في المنتصف
function camera(c,{y=H/2,z=1},fn){c.save();c.translate(W/2,H/2);c.scale(z,z);c.translate(-W/2,-y);fn(c);c.restore();}

// ===== النص =====
// كل اللي ينقال ينكتب على الشاشة، جملة ورا جملة ومع الصوت (قرار صاحب الحساب 2026-12-25). يطلع لحاله من words.json، والمشهد يحدد الكلمات البرتقالية بس (hl).
// الكلمة اللي لسا ما انقالت باهتة، وتوضح لحظة نطقها. الهوك كامل وواضح من أول فريم.
const SIZE={hook:104,head:78,y:342}; // مقاسات النص ثابتة في كل المقاطع. y = مركز الكبسولة (سطر أو سطرين)
const FONT=(s,px)=>s?`600 ${px}px Px, Rx, sans-serif`:`700 ${px}px Rx, Px, sans-serif`;
const TEXTBOX=[]; // صناديق النص المرسومة في آخر فريم (للفحص الآلي)
const MAXW=900,PADX=1.1; // أعرض كبسولة، والهامش الداخلي (ضرب المقاس)
const shown=w=>w.replace(/[\u064B-\u0652\u0670\u0640]/g,''); // نشيل تشكيل النطق
const LINK=new Set('من في على عن لو ما اللي كل بعد قبل بين مع اذا او يا لا مو عند لين عشان لما ان انه انها ولا وما فيه هذا هذي هو هي اكثر اقل حوالي ليش وش كيف لان لانه لانها يعني بس ثم اول ثاني اكسيد واحد ثلاث ثلاثه اربع اربعه خمس خمسه ست سته سبع سبعه ثمان ثمانيه تسع تسعه عشر عشره عشرين ثلاثين اربعين خمسين ستين سبعين ثمانين تسعين ميه'.split(' ')),sticky=w=>{w=nrm(w);return LINK.has(w)||(/^[وف]/.test(w)&&LINK.has(w.slice(1)));}; // ما تنتهي فيها كبسولة
function buildCaps(hl={}){const c=ctx;c.save();c.font=FONT(0,SIZE.head);const mw=w=>c.measureText(w).width,maxIn=MAXW-SIZE.head*PADX;const caps=[];
  const map=(CFG.screen_words||[]).map(([k,v])=>[k.split(' ').map(nrm),v]);
  VOX.lines.forEach((ln,i)=>{const W0=VOX.words.filter(w=>w.line===i),T=[];
    for(let j=0;j<W0.length;){const m=map.find(([k])=>k.every((x,n)=>W0[j+n]&&nrm(W0[j+n].w)===x)),n=m?m[0].length:1,last=W0[j+n-1];
      T.push({w:m?m[1]+(last.w.match(/[؟?!،,.:]+$/)?.[0]||''):shown(W0[j].w),s:W0[j].s,e:last.e});j+=n;}
    const want=(hl[i]||[]).map(nrm);want.forEach(x=>{if(!T.some(q=>nrm(q.w)===x))throw new Error(`hl: ما لقيت «${x}» في الجملة ${i}: ${T.map(q=>q.w).join(' ')}`);});
    T.forEach(q=>q.hot=want.includes(nrm(q.w)));
    const width=(a,b)=>{let x=0;for(let k=a;k<b;k++)x+=mw(T[k].w)+(k>a?mw(' '):0);return x;};
    // أحسن مكان نكسر فيه السطر: متوازن، بعد فاصلة لو فيه، ومو بعد حرف جر. يرجع null لو ما يكفي سطرين
    const fold=(a,b,lim)=>{if(width(a,b)<=lim)return {cut:0,pen:0};let r=null;for(let k=a+1;k<b;k++){const m=Math.max(width(a,k),width(k,b));if(m>lim)continue;const v=m+(/[،؟.]$/.test(T[k-1].w)?-150:0)+(sticky(T[k-1].w)?220:0);if(!r||v<r.v)r={cut:k,v,pen:sticky(T[k-1].w)?1:0};}return r;};
    const N=T.length;if(i===0){c.font=FONT(0,SIZE.hook);const f=fold(0,N,MAXW-SIZE.hook*PADX)||{cut:Math.ceil(N/2)};caps.push({rows:f.cut?[T.slice(0,f.cut),T.slice(f.cut)]:[T],hook:true,line:0});c.font=FONT(0,SIZE.head);return;}
    // أفضل تقسيم للجملة: عبارة كاملة في كل كبسولة، القطع عند الفواصل، وما نقطع عند حرف جر ولا نترك كلمة لحالها
    const cost=Array(N+1).fill(1e9),from=[];cost[0]=0;
    for(let b=1;b<=N;b++)for(let a=0;a<b;a++){const f=fold(a,b,maxIn),n=b-a;if(!f&&n>1)continue;const d=(T[b]?.s??ln.e)-T[a].s,end=T[b-1].w;
      let v=2+(f?.pen||0);if(n>10)v+=6;if(n===1&&N>1)v+=5;if(d<1.1)v+=3;if(d>3.6)v+=2;if(b<N)v+=/[،,:؟?.]$/.test(end)?0:sticky(end)?7:2.5;for(let k=a;k<b-1;k++)if(/[؟?.]$/.test(T[k].w))v+=4;
      if(cost[a]+v<cost[b]){cost[b]=cost[a]+v;from[b]=[a,f?.cut||0];}}
    const cuts=[];for(let b=N;b>0;b=from[b][0])cuts.unshift([from[b][0],b,from[b][1]]);cuts.forEach(([a,b,m])=>caps.push({rows:m?[T.slice(a,m),T.slice(m,b)]:[T.slice(a,b)],line:i}));});
  caps.forEach((C1,k)=>{const L=C1.rows.at(-1).at(-1);L.w=L.w.replace(/[،,.:]+$/,'');C1.size=C1.hook?SIZE.hook:SIZE.head;c.font=FONT(0,C1.size);
    const rw=()=>Math.max(...C1.rows.map(r=>r.reduce((x,q,n)=>x+mw(q.w)+(n?mw(' '):0),0)));let w=rw();if(w+C1.size*PADX>MAXW){C1.size*=MAXW/(w+C1.size*PADX);c.font=FONT(0,C1.size);w=rw();}
    C1.lh=C1.size*1.38;C1.h=C1.lh*C1.rows.length+C1.size*.3;C1.w=w+C1.size*PADX;C1.y=Math.max(SIZE.y,224+C1.h/2);C1.s=C1.rows.map(r=>r.map(q=>q.w).join(' ')).join(' ');C1.a=k?C1.rows[0][0].s-.1:0;});
  caps.forEach((C1,k)=>C1.b=caps[k+1]?.a??window.END+1);c.restore();return caps;}
function capRows(c,C1,t,a,dy){if(a<=.01)return;c.font=FONT(0,C1.size);const sp=c.measureText(' ').width;
  C1.rows.forEach((r,li)=>{const wd=r.map(q=>c.measureText(q.w).width);let x=W/2+(wd.reduce((m,v)=>m+v,0)+sp*(r.length-1))/2;const by=C1.y-C1.h/2+C1.size*.15+C1.lh*(li+1)-C1.lh*.30+dy;
    r.forEach((q,n)=>{const on=C1.hook?1:oC(P(t,q.s-.07,q.s+.1));c.globalAlpha=a*lerp(.55,1,on);c.fillStyle=q.hot?C.orange:C.cream;c.fillText(q.w,x,by);x-=wd[n]+sp;});});}
function captions(c,t){if(!TEXT.length)return;let i=TEXT.length-1;while(i>0&&t<TEXT[i].a)i--;const A=TEXT[i],B=TEXT[i-1],k=B?P(t,A.a,A.a+.2):1,e=ioS(k),m=f=>B?lerp(B[f],A[f],e):A[f],w=m('w'),h=m('h'),y=m('y');
  TEXTBOX.push([W/2-w/2,y-h/2,w,h,A.s]);c.save();
  glass(c,c=>c.roundRect(W/2-w/2,y-h/2,w,h,Math.min(h/2,78)),{a:1,box:[W/2-w/2,y-h/2,w,h],tint:PILL,hi:0.05,edge:.3,shadow:0.5,sb:36,sy:14});
  c.beginPath();c.roundRect(W/2-w/2,y-h/2,w,h,Math.min(h/2,78));c.clip();c.direction='rtl';c.textAlign='right';c.textBaseline='alphabetic';if(B)capRows(c,B,t,1-P(k,0,.4),-14*k);capRows(c,A,t,B?P(k,.35,1):1,B?14*(1-e):0);c.restore();}
// ملصق صغير (اسم جزء، رقم) على كبسولة زجاج. يدخل ويطلع بـ a
function label(c,s,x,y,o={}){const a=o.a??1;if(a<=0.01)return;const size=Math.max(38,o.size||46);c.save();c.direction='rtl';c.font=FONT(1,size);const w=c.measureText(s).width+size*1.3,h=size*1.65;
  TEXTBOX.push([x-w/2,y-h/2,w,h,s]);
  pane(c,x-w/2,y-h/2+(1-a)*14,w,h,h/2,{a,tint:PILL,hi:.05,edge:.3,shadow:0.35,sb:24,sy:8});
  c.globalAlpha*=a;c.textAlign='center';c.textBaseline='middle';c.fillStyle=o.col?C[o.col]||o.col:C.cream;c.fillText(s,x,y+(1-a)*14+size*0.06);c.restore();}
// رقم كبير متوهج
function bigNum(c,s,x,y,size,a=1,col=C.brown){if(a<=0.01)return;c.save();c.globalAlpha*=a;c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.font=FONT(0,size);
  c.fillStyle=col;c.fillText(s,x,y);const w=c.measureText(s).width;TEXTBOX.push([x-w/2,y-size*0.55,w,size*1.1,s]);c.restore();}

// ===== الانتقالات =====
const L1=mk(),L2=mk();
function layer(L,fn){const c=L.getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.filter='none';c.clearRect(0,0,cv.width,cv.height);c.setTransform(SC,0,0,SC,0,0);fn(c);return L;}
function rim(g,fn,a){if(a<=0.01)return;g.save();g.strokeStyle=OR(a);g.lineWidth=6;g.shadowColor=OR(0.5);g.shadowBlur=18*SC;g.beginPath();fn(g);g.stroke();g.restore();}
const base=g=>{g.setTransform(SC,0,0,SC,0,0);g.globalAlpha=1;g.filter='none';};
const TRANS={
  // دائرة تكبر من نقطة (x,y) وتصير اللقطة الجاية
  flood(g,k,A,B,t,o={}){A(g);const e=ioC(k),x=o.x??W/2,y=o.y??H/2,rad=lerp(o.r||0,Math.hypot(Math.max(x,W-x),Math.max(y,H-y))+20,e);layer(L1,B);base(g);
    g.save();g.beginPath();g.arc(x,y,rad,0,TAU);g.clip();g.fillStyle=C.bg1;g.fillRect(0,0,W,H);const s=lerp(0.93,1,P(e,0.1,1));g.translate(W/2*(1-s),H/2*(1-s));g.scale(s,s);g.globalAlpha=P(e,0.05,0.4);g.drawImage(L1,0,0,W,H);g.restore();
    rim(g,c=>c.arc(x,y,rad,0,TAU),0.8*(1-e));},
  // دفعة كاميرا سريعة مع أثر حركة. dir: up/down/left/right
  whip(g,k,A,B,t,o={}){const d={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[o.dir||'up'];layer(L1,A);layer(L2,B);base(g);g.fillStyle=C.bg1;g.fillRect(0,0,W,H);const n=7;
    for(let i=0;i<n;i++){const e=ioC(cl(k-i*0.022));g.globalAlpha=1/(i+1);g.drawImage(L1,d[0]*W*e,d[1]*H*e,W,H);g.drawImage(L2,d[0]*W*(e-1),d[1]*H*(e-1),W,H);}g.globalAlpha=1;},
  // لوح زجاج يعبر قدام العدسة من اليمين لليسار ويبدّل المشهد وراه
  wipe(g,k,A,B,t,o={}){const e=ioS(k),pw=W*0.9,mid=lerp(W+pw/2+40,-pw/2-40,e);layer(L1,A);layer(L2,B);base(g);g.drawImage(L1,0,0,W,H);
    g.save();g.beginPath();g.rect(mid,0,W*3,H);g.clip();g.drawImage(L2,0,0,W,H);g.restore();snap(g);pane(g,mid-pw/2,-60,pw,H+120,60,{tint:'rgba(253,248,235,.45)',hi:.6,shadow:0.6});}
};
// ===== التوقيت من الصوت ===== VO يجي من words.js (يتولد من words.json). LINE(i).s/.e وقت الجملة، WORD(i,'كلمة') وقت الكلمة
const VOX=window.VO||{lines:[],words:[],duration:10};
const nrm=w=>w.replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[^\u0621-\u064A\w]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');
const LINE=i=>{const l=VOX.lines[i];if(!l)throw new Error('ما فيه جملة رقم '+i);return l;};
const WORD=(i,w,n=0)=>{const m=VOX.words.filter(x=>x.line===i&&nrm(x.w).includes(nrm(w)))[n];if(!m)throw new Error(`ما لقيت كلمة "${w}" في الجملة ${i}`);return m.s;};
// نهاية المقطع: قطع مباشر أول ما يخلص صوت آخر كلمة. بدون شاشة ختام ولا تلاشي (قرار صاحب الحساب 2026-12-25)
window.END=Math.ceil((Math.max(VOX.duration||0,VOX.lines.at(-1)?.e||0)+.04)*30)/30;
// ===== المؤلّف =====
// SHOTS=[{id,a,b,draw(c,t,lt), trans:{type,dur,...}}] — trans = كيف تدخل هاللقطة (يبدأ عند a وياخذ dur)
let SHOTS=[],TEXT=[],TOTAL_=10;
function compose(t){const g=ctx;base(g);TEXTBOX.length=0;
  let i=SHOTS.findIndex(s=>t<s.b);if(i<0)i=SHOTS.length-1;const s=SHOTS[i],d=s.trans?.dur||0;
  if(i>0&&d&&t<s.a+d){const p=SHOTS[i-1];TRANS[s.trans.type](g,(t-s.a)/d,c=>p.draw(c,t,t-p.a),c=>s.draw(c,t,t-s.a),t,s.trans);}
  else s.draw(g,t,t-s.a);
  base(g);
  snap(g);captions(g,t);
  if(window.drawSponsor)window.drawSponsor(g,t);
}
// حدود اللي مرسوم في اللقطة (بدون نص ولا شارة): يرجع [x0,y0,x1,y1] أو null. يستخدمه الفحص عشان يتأكد إن العنصر في المنتصف
function contentBox(t,badge){const s=SHOTS.find(s=>t<s.b)||SHOTS[SHOTS.length-1];const px=fn=>{layer(L1,fn);return L1.getContext('2d').getImageData(0,0,cv.width,cv.height).data;};
  const A=px(c=>s.draw(c,t,t-s.a)),B=px(c=>bg(c)),w=cv.width,h=cv.height,cols=new Array(w).fill(0),rows=new Array(h).fill(0);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=4*(y*w+x);if(Math.abs(A[i]-B[i])+Math.abs(A[i+1]-B[i+1])+Math.abs(A[i+2]-B[i+2])>54){cols[x]++;rows[y]++;}}
  const f=a=>a.findIndex(v=>v>1),l=a=>a.length-1-[...a].reverse().findIndex(v=>v>1);if(f(cols)<0)return null;const r=[f(cols)/SC,f(rows)/SC,(l(cols)+1)/SC,(l(rows)+1)/SC].map(Math.round);
  if(badge){let n=0,m=0;const [bx,by,bw,bh]=badge.map(v=>Math.round(v*SC));for(let y=by;y<by+bh;y++)for(let x=bx;x<bx+bw;x++){const i=4*(y*w+x);m++;if(Math.abs(A[i]-B[i])+Math.abs(A[i+1]-B[i+1])+Math.abs(A[i+2]-B[i+2])>54)n++;}r.push(+(n/m).toFixed(3));}return r;}
const IMG={};const loadImg=(k,src)=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{IMG[k]=i;ok();};i.onerror=()=>no(new Error('image '+src));i.src=src;});
// يستدعى مرة في آخر scene.js
function start({shots,hl,text,total=window.END,events}){if(text)throw new Error('النص يطلع من الصوت لحاله. شيل text واكتب hl:{رقم الجملة:[كلمات برتقالية]}');buildCaps(hl);SHOTS=shots;TOTAL_=total;window.TOTAL=total;window.EVENTS=events||[];window.renderAt=t=>compose(t);
  window.ready=Promise.all([...['700 80px Rx','600 60px Px'].map(f=>document.fonts.load(f,'ليش قهوتك ٩٣ V60 ؟')),loadImg('sponsor',CFG.sponsor.logo)])
    .then(()=>{TEXT=buildCaps(hl);if(q.has('t'))compose(parseFloat(q.get('t')));else(function tick(n){compose((n/1000)%TOTAL_);requestAnimationFrame(tick);})(0);return true;});}
