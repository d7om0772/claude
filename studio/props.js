// مكتبة أدوات القهوة (زجاج مرسوم بالكود). كل دالة: prop(c, x, y, s, opts) — (x,y) مركز العنصر، s مقياس (1 ≈ 400px).
// كل الأدوات متناظرة ومركزها x بالضبط: حط x=CX (المنتصف). المقابض مطفية (handle:true لو لازم)، وما فيه أي عنصر مايل.
// قاعدة: snap(c) قبل كل مجموعة. ممنوع أشخاص/أيادي/حيوانات. بدون شعارات.
const at=(c,x,y,s,r,fn)=>{c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(s,s);fn(c);c.restore();};
const liquid=(c,x,y,w,h,col=C.coffee,hi=C.coffeeHi)=>{const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,hi);g.addColorStop(Math.min(1,14/Math.max(h,15)),mixC(hi,col,0.7));g.addColorStop(1,col);c.fillStyle=g;c.fillRect(x,y,w,h);};
function dropPath(c,x,y,r){c.moveTo(x,y-r*1.75);c.bezierCurveTo(x+r*0.35,y-r*1.0,x+r,y-r*0.45,x+r,y+r*0.12);c.arc(x,y+r*0.12,r,0,Math.PI);c.bezierCurveTo(x-r,y-r*0.45,x-r*0.35,y-r*1.0,x,y-r*1.75);c.closePath();}
function drop(c,x,y,r,o={}){glass(c,c=>dropPath(c,x,y,r),Object.assign({box:[x-r,y-r*1.8,2*r,2.9*r],tint:CR(0.3),shadow:0.2},o));}

// ===== القمع V60 (مقطع جانبي) ===== level: ارتفاع الموية 0..1، bed: ارتفاع البن 0..1، t للحركة، bloom 0..1 انتفاخ
const CONE={top:-190,bot:170,wt:235,wb:26};
const coneW=y=>lerp(CONE.wt,CONE.wb,(y-CONE.top)/(CONE.bot-CONE.top));
function dripper(c,x,y,s,o={}){const {level=0,bed=0.42,t=0,bloom=0,grain=7,handle=false,hot=0,ribs=true,wet=1}=o;at(c,x,y,s,0,c=>{
  const {top,bot,wt,wb}=CONE,out=26;
  if(handle)glass(c,c=>{c.moveTo(wt-6,-128);c.bezierCurveTo(wt+150,-140,wt+140,70,wt-92,62);c.lineTo(wt-78,28);c.bezierCurveTo(wt+84,38,wt+88,-92,wt-22,-86);c.closePath();},{box:[wt-90,-140,240,210],tint:CR(0.16),shadow:0.25});
  // جسم القمع
  glass(c,c=>poly(c,[[-wt-out,top-14],[wt+out,top-14],[wb+out+4,bot+6],[-wb-out-4,bot+6]]),{box:[-wt-out,top-14,2*(wt+out),bot-top+20],tint:OR(.34),hi:.34,lw:6,edge:1.3,shadow:0.6});
  if(ribs){c.strokeStyle=WH(0.55);c.lineWidth=5;c.lineCap='round';for(let i=-3;i<=3;i++){if(!i)continue;c.beginPath();c.moveTo(i*62,top+18);c.quadraticCurveTo(i*40,-10,i*11,bot-22);c.stroke();}}
  // داخل: موية + بن
  const yb=lerp(bot-14,top+20,bed),lv=lerp(yb,top+14,level);
  c.save();c.beginPath();poly(c,[[-coneW(top),top],[coneW(top),top],[coneW(bot),bot],[-coneW(bot),bot]]);c.clip();
  if(level>0.01){const g=c.createLinearGradient(0,lv,0,bot);g.addColorStop(0,'rgba(190,96,36,0.92)');g.addColorStop(1,'rgba(74,22,4,0.95)');c.fillStyle=g;c.fillRect(-300,lv+5*Math.sin(t*3),600,500);
    c.fillStyle=WH(0.5);c.beginPath();c.ellipse(0,lv+3,coneW(lv)-2,7,0,0,TAU);c.fill();}
  bedFill(c,yb-34*bloom,bot,{t,bloom,grain,hot});
  c.restore();
  // ورق الفلتر
  c.strokeStyle='rgba(255,253,247,.96)';c.lineWidth=9;c.lineJoin='round';c.beginPath();c.moveTo(-coneW(top)+3,top-8);c.lineTo(-wb,bot-4);c.lineTo(wb,bot-4);c.lineTo(coneW(top)-3,top-8);c.stroke();
  // القاعدة
  pane(c,-150,bot+4,300,32,16,{tint:OR(.88),hi:.3,shadow:0.5});
  pane(c,-30,bot+34,60,34,10,{tint:OR(.75),hi:.2,shadow:0.1});
});}
// كومة البن المطحون داخل القمع: حبيبات ثابتة العشوائية
function bedFill(c,yt,yb,{t=0,bloom=0,grain=7,hot=0}={}){c.fillStyle='#2B0A00';c.beginPath();c.moveTo(-coneW(yt),yt+12);c.quadraticCurveTo(0,yt-26*bloom-4,coneW(yt),yt+12);c.lineTo(coneW(yb),yb);c.lineTo(-coneW(yb),yb);c.closePath();c.fill();
  let i=0;for(let y=yt+10;y<yb;y+=grain*1.7){const w=coneW(y);for(let x=-w;x<w;x+=grain*1.9){i++;const r=grain*(0.55+0.65*rnd(i));c.fillStyle=mixC('#4A1400','#B8561A',rnd(i*3.3)*0.75);c.globalAlpha=0.95;c.beginPath();c.ellipse(x+grain*(rnd(i*1.7)-.5),y+grain*(rnd(i*2.3)-.5)-6*bloom*Math.sin(t*2+i),r,r*0.78,rnd(i)*3,0,TAU);c.fill();}}c.globalAlpha=1;}
// فقاعات غاز تطلع (بلوم)
function bubbles(c,x,y,w,h,t,n=14,a=1){for(let i=0;i<n;i++){const k=(t*(0.35+0.4*rnd(i))+rnd(i*7))%1,r=(6+16*rnd(i*3))*(0.5+k*0.7);c.save();c.globalAlpha=a*Math.sin(Math.PI*k);c.strokeStyle=CR(0.8);c.lineWidth=3.5;c.fillStyle=WH(0.55);c.beginPath();c.arc(x+(rnd(i*5)-.5)*w+10*Math.sin(t*2+i),y-k*h,r,0,TAU);c.fill();c.stroke();c.restore();}}
// ===== الدورق ===== fill 0..1
function serverPot(c,x,y,s,o={}){const {fill=0.4,t=0,handle=false}=o;at(c,x,y,s,0,c=>{const path=c=>{c.moveTo(-88,-170);c.lineTo(88,-170);c.lineTo(104,-110);c.bezierCurveTo(215,-20,220,150,150,176);c.lineTo(-150,176);c.bezierCurveTo(-220,150,-215,-20,-104,-110);c.closePath();};
  if(handle)glass(c,c=>{c.moveTo(150,-60);c.bezierCurveTo(290,-70,290,120,172,120);c.lineTo(180,88);c.bezierCurveTo(250,84,250,-30,160,-24);c.closePath();},{tint:CR(0.16),box:[140,-70,150,190],shadow:0.2});
  glass(c,path,{box:[-215,-170,430,346],tint:CR(0.12),shadow:0.45});
  if(fill>0){c.save();c.beginPath();path(c);c.clip();const yy=lerp(170,-90,fill)+3*Math.sin(t*2.4);liquid(c,-230,yy,460,300);c.fillStyle='rgba(255,170,90,.55)';c.fillRect(-230,yy,460,4);c.restore();
    c.save();c.beginPath();path(c);c.clip();c.strokeStyle=WH(0.4);c.lineWidth=16;c.lineCap='round';c.beginPath();c.moveTo(-158,130);c.quadraticCurveTo(-196,40,-128,-50);c.stroke();c.restore();}
});}
// ===== الإبريق ===== واقف دايماً (ما يميل). للصب استخدم pour لحاله من فوق المنتصف
const KTIP=[-318,-108];
const kettleTip=(x,y,s)=>[x+s*(KTIP[0]+45),y+s*KTIP[1]];
function kettle(c,x,y,s,o={}){const {fill=0.6,hot=0}=o,tilt=0;at(c,x+45*s,y,s,0,c=>{
  glass(c,c=>{c.moveTo(-118,96);c.bezierCurveTo(-250,110,-190,-96,-318,-122);c.lineTo(-326,-96);c.bezierCurveTo(-232,-70,-300,150,-112,140);c.closePath();},{tint:CR(0.2),box:[-326,-122,214,262],shadow:0.25});
  glass(c,c=>{c.moveTo(108,-96);c.bezierCurveTo(270,-130,262,120,142,128);c.lineTo(138,96);c.bezierCurveTo(214,88,222,-82,112,-62);c.closePath();},{tint:'rgba(82,20,2,.86)',box:[108,-110,160,240],shadow:0.25});
  const body=c=>{c.moveTo(-100,-128);c.lineTo(100,-128);c.lineTo(146,150);c.quadraticCurveTo(146,164,130,164);c.lineTo(-130,164);c.quadraticCurveTo(-146,164,-146,150);c.closePath();};
  glass(c,body,{tint:CR(0.17),box:[-146,-128,292,292],shadow:0.45});
  if(fill>0){c.save();c.beginPath();body(c);c.clip();c.rotate(-tilt);const yy=lerp(150,-90,fill);const g=c.createLinearGradient(0,yy,0,yy+260);g.addColorStop(0,mixC('#FDE9CC',C.orange,hot*0.8));g.addColorStop(1,mixC('#C98A5A',C.orange,hot));c.globalAlpha=0.42+0.3*hot;c.fillStyle=g;c.fillRect(-400,yy,800,500);c.restore();}
  pane(c,-112,-150,224,28,14,{tint:CR(0.3),shadow:0.2});pane(c,-20,-186,40,38,14,{tint:CR(0.3),shadow:0.2});
});}
// صبّة موية من (x1,y1) إلى y2. on 0..1
function pour(c,x,y1,y2,t,o={}){const on=o.on??1,w=o.w||13,col=o.col||C.water;if(on<=0.01)return;const ye=lerp(y1,y2,on);c.save();const g=c.createLinearGradient(x-w,0,x+w,0);g.addColorStop(0,rgba(col,0.35));g.addColorStop(0.4,rgba(col,0.95));g.addColorStop(1,rgba(col,0.4));c.fillStyle=g;c.shadowColor=rgba(col,0.5);c.shadowBlur=12*SC;
  c.beginPath();c.moveTo(x-w/2,y1);for(let y=y1;y<=ye;y+=14)c.lineTo(x-w/2*(1-0.25*(y-y1)/(y2-y1))+1.6*Math.sin(y*0.05-t*16),y);for(let y=ye;y>=y1;y-=14)c.lineTo(x+w/2*(1-0.25*(y-y1)/(y2-y1))+1.6*Math.sin(y*0.05-t*16+1),y);c.closePath();c.fill();
  if(on>0.97)for(let i=0;i<3;i++){const k=(t*1.6+i/3)%1;c.globalAlpha=(1-k)*0.6;c.strokeStyle=rgba(col,0.9);c.lineWidth=2.5;c.beginPath();c.ellipse(x,y2,10+k*(o.ripple||60),(10+k*(o.ripple||60))*0.22,0,0,TAU);c.stroke();}c.restore();}
// قطرات متتابعة
function drips(c,x,y1,y2,t,o={}){const n=o.n||2,col=o.col||C.coffeeHi;for(let i=0;i<n;i++){const k=(t*(o.rate||1.3)+i/n)%1,y=lerp(y1,y2,k*k);c.save();c.fillStyle=col;c.globalAlpha=o.a??1;c.beginPath();dropPath(c,x,y,(o.r||9)*cl(k*6));c.fill();c.restore();}}
// ===== الكوب ===== fill 0..1، liquidCol
function cup(c,x,y,s,o={}){const {fill=0.75,t=0,col=C.coffee,hi=C.coffeeHi,steam:st=0,glow=0,handle=false}=o;at(c,x,y,s,0,c=>{
  const path=c=>{c.moveTo(-150,-120);c.lineTo(150,-120);c.bezierCurveTo(150,20,118,120,60,130);c.lineTo(-60,130);c.bezierCurveTo(-118,120,-150,20,-150,-120);c.closePath();};
  if(handle)glass(c,c=>{c.moveTo(142,-84);c.bezierCurveTo(262,-96,250,72,114,66);c.lineTo(124,36);c.bezierCurveTo(206,40,210,-60,144,-54);c.closePath();},{tint:CR(0.18),box:[110,-96,150,170],shadow:0.25});
  glass(c,path,{tint:CR(0.15),box:[-150,-120,300,250],shadow:0.45});
  if(fill>0){c.save();c.beginPath();path(c);c.clip();const yy=lerp(126,-104,fill)+2.5*Math.sin(t*2.2);liquid(c,-170,yy,340,300,col,hi);if(glow){c.fillStyle=rgba(C.orange,0.35*glow);c.fillRect(-170,yy,340,300);}c.fillStyle='rgba(255,180,110,.6)';c.fillRect(-170,yy,340,4);
    c.strokeStyle=WH(0.32);c.lineWidth=14;c.lineCap='round';c.beginPath();c.moveTo(-112,-60);c.quadraticCurveTo(-108,40,-66,94);c.stroke();c.restore();}
  pane(c,-190,138,380,24,12,{tint:CR(0.24),shadow:0.35});
});if(st>0)steam(c,x,y-130*s,s,t,st);}
function steam(c,x,y,s,t,a=1){c.save();c.lineCap='round';for(let i=-1;i<=1;i++){for(let j=0;j<26;j++){const k=j/26,yy=y-k*230*s,xx=x+i*62*s+Math.sin(k*5+t*1.6+i*2)*24*s*(0.3+k);c.globalAlpha=a*0.075*(1-k)*Math.min(1,k*5+0.2);c.fillStyle='#A8743F';c.beginPath();c.arc(xx,yy,(11+k*24)*s,0,TAU);c.fill();}}c.restore();}
// ===== حبة البن ===== roast 0 خضرا (كريمي مخضر) .. 1 غامقة. cut: يورّي داخلها
const roastCol=k=>k<0.35?mixC('#B9A878','#C27A3A',k/0.35):mixC('#C27A3A','#2E0D02',(k-0.35)/0.65);
function bean(c,x,y,s,o={}){const {rot=0,roast=0.65,glow=0,a=1}=o;at(c,x,y,s,rot,c=>{c.globalAlpha*=a;const col=roastCol(roast);
  c.save();c.shadowColor=glow?C.orange:'rgba(18,4,0,.45)';c.shadowBlur=(glow?50*glow:26)*SC;c.shadowOffsetY=glow?0:10*SC;const g=c.createRadialGradient(-50,-60,10,0,0,190);g.addColorStop(0,mixC(col,'#FFE3BF',0.55));g.addColorStop(0.45,col);g.addColorStop(1,mixC(col,'#120300',0.5));c.fillStyle=g;c.beginPath();c.ellipse(0,0,118,168,0,0,TAU);c.fill();c.restore();
  c.strokeStyle=mixC(col,'#0E0200',0.72);c.lineWidth=15;c.lineCap='round';c.beginPath();c.moveTo(12,-158);c.bezierCurveTo(-52,-70,56,50,-10,158);c.stroke();
  c.strokeStyle=WH(0.22);c.lineWidth=4;c.beginPath();c.moveTo(24,-146);c.bezierCurveTo(-38,-66,70,50,6,146);c.stroke();
  c.strokeStyle=WH(0.5);c.lineWidth=3;c.beginPath();c.ellipse(0,0,117,167,0,Math.PI*0.95,Math.PI*1.55);c.stroke();});}
// حبيبات طحن حرة في مستطيل: size بكسل (ناعم 5 ← خشن 26)
function grounds(c,x,y,w,h,size,o={}){const {a=1,t=0,seed=0,density=1}=o;c.save();c.globalAlpha*=a;let i=seed*999;const st=size*1.75/density;for(let yy=y+size/2;yy<y+h;yy+=st)for(let xx=x+size/2;xx<x+w;xx+=st){i++;const r=size*(0.4+0.22*rnd(i)),px=xx+(rnd(i*1.3)-.5)*size*.6,py=yy+(rnd(i*2.1)-.5)*size*.6;c.fillStyle=mixC('#3A0F00','#C4641F',rnd(i*3.7)*0.8);c.beginPath();const n=6;for(let k=0;k<n;k++){const an=k/n*TAU+rnd(i),rr2=r*(0.78+0.4*rnd(i*9+k));c[k?'lineTo':'moveTo'](px+rr2*Math.cos(an),py+rr2*Math.sin(an));}c.closePath();c.fill();}c.restore();}
// ===== كرزة البن (مقطع بالطبقات) ===== open 0..1 يفرد الطبقات. hl: اسم الطبقة المضيئة
const CHERRY=[['skin','#A5200A',190],['mucilage','#FFB061',158],['parchment','#F3DDB4',128],['bean','#B7A777',104]];
function cherry(c,x,y,s,o={}){const {open=0,hl=null,cut=1}=o;at(c,x,y,s,0,c=>{CHERRY.forEach(([n,col,r],i)=>{const k=hl===n?1:0,dx=[-391,-23,283,517][i]*open;c.save();c.shadowColor=k?C.orange:'rgba(18,4,0,.4)';c.shadowBlur=(k?48:22)*SC;const g=c.createRadialGradient(dx-r*.35,-r*.4,r*.1,dx,0,r*1.1);g.addColorStop(0,mixC(col,'#FFF3DC',.5));g.addColorStop(.55,col);g.addColorStop(1,mixC(col,C.night,.45));c.fillStyle=g;c.globalAlpha=hl&&!k?0.55:1;c.beginPath();c.ellipse(dx,0,r*(n==='bean'?.82:1),r*1.08,0,0,TAU);c.fill();c.restore();
    c.strokeStyle=WH(.55);c.lineWidth=3;c.beginPath();c.ellipse(dx,0,r*(n==='bean'?.82:1),r*1.08,0,Math.PI*.95,Math.PI*1.6);c.stroke();
    if(n==='bean'){c.strokeStyle='#5E5230';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(dx+6,-92);c.bezierCurveTo(dx-28,-40,dx+30,30,dx-6,92);c.stroke();}});});}
// ===== ميزان حرارة ===== v الحرارة الحالية ضمن [lo,hi]، band=[a,b] المدى المضبوط (متوهج)
function thermo(c,x,y,s,o={}){const {v=93,lo=60,hi=100,band=null,h=620}=o;at(c,x,y,s,0,c=>{pane(c,-48,-h/2,96,h,48,{tint:CR(.14),shadow:.4});const Y=d=>lerp(h/2-96,-h/2+44,(d-lo)/(hi-lo));
  if(band){c.save();c.fillStyle=rgba(C.orange,.35);c.shadowColor=C.orange;c.shadowBlur=30*SC;rr(c,-44,Y(band[1]),88,Y(band[0])-Y(band[1]),14);c.fill();c.restore();}
  c.fillStyle=INK(.6);rr(c,-13,-h/2+34,26,h-110,13);c.fill();c.save();c.fillStyle=C.orange;c.shadowColor=C.orange;c.shadowBlur=18*SC;rr(c,-13,Y(v),26,h/2-60-Y(v),13);c.fill();c.beginPath();c.arc(0,h/2-54,34,0,TAU);c.fill();c.restore();
  c.fillStyle=CR(.6);for(let d=lo;d<=hi;d+=5){c.fillRect(24,Y(d)-1.5,d%10?10:17,3);}});}
// ===== عداد وقت دائري ===== k 0..1 التقدم، s النص بالوسط
function timer(c,x,y,r,k,txt,o={}){const a=o.a??1;if(a<=0.01)return;c.save();c.globalAlpha*=a;glass(c,c=>c.arc(x,y,r,0,TAU),{box:[x-r,y-r,2*r,2*r],tint:PILL,hi:.05,edge:.3,shadow:.5});c.strokeStyle='rgba(253,248,235,.2)';c.lineWidth=r*.12;c.beginPath();c.arc(x,y,r*.82,0,TAU);c.stroke();
  if(k>0)glowStroke(c,r*.12,c=>{c.beginPath();c.arc(x,y,r*.82,-Math.PI/2,-Math.PI/2+TAU*cl(k));c.stroke();});c.restore();bigNum(c,txt,x,y+r*.03,r*(o.fs||.56),a,C.cream);}
// ===== الميزان ===== val نص الشاشة
function scale(c,x,y,s,o={}){const {val='٠',unit='جم',on=1}=o;at(c,x,y,s,0,c=>{pane(c,-230,-34,460,26,13,{tint:CR(.3),shadow:.25});pane(c,-250,-8,500,86,26,{tint:CR(.18),shadow:.45});c.fillStyle=INK(.94);rr(c,-120,6,240,58,14);c.fill();c.save();c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.font=FONT(0,40);c.fillStyle=on?C.orange:'rgba(253,248,235,.4)';if(on){c.shadowColor=C.orange;c.shadowBlur=14*SC;}c.fillText(val+' '+unit,0,37);c.restore();});}
// ===== مطحنة يدوية ===== rot دوران الذراع
function grinder(c,x,y,s,o={}){const {rot=0,fill=.5}=o;at(c,x,y,s,0,c=>{const ax=Math.cos(rot)*170;c.lineCap='round';c.strokeStyle=CR(.8);c.lineWidth=16;c.beginPath();c.moveTo(0,-268);c.lineTo(ax,-268);c.stroke();c.lineWidth=12;c.beginPath();c.moveTo(0,-268);c.lineTo(0,-210);c.stroke();glass(c,c=>c.ellipse(ax,-300,30,38,0,0,TAU),{box:[ax-30,-338,60,76],tint:rgba(C.orange,.75),shadow:.3});
  pane(c,-92,-214,184,42,18,{tint:CR(.3),shadow:.3});pane(c,-84,-172,168,220,14,{tint:CR(.15),shadow:.4});for(let i=0;i<26*fill;i++){c.save();c.translate(-62+(i%6)*25+(rnd(i)*8),30-Math.floor(i/6)*36);c.rotate(rnd(i)*3);c.fillStyle=roastCol(.6+.25*rnd(i*2));c.beginPath();c.ellipse(0,0,12,17,0,0,TAU);c.fill();c.restore();}
  pane(c,-92,48,184,46,12,{tint:'rgba(82,20,2,.86)',shadow:.3});pane(c,-80,94,160,170,20,{tint:CR(.15),shadow:.4});c.save();rr(c,-74,100,148,158,16);c.clip();grounds(c,-74,258-150*(o.out??.5),148,150*(o.out??.5),11);c.restore();});}
// ===== إسبريسو =====
function portafilter(c,x,y,s,o={}){const {bed=1,handle=false}=o;at(c,x,y,s,0,c=>{if(handle)pane(c,128,-30,330,52,26,{tint:'rgba(82,20,2,.86)',shadow:.4});pane(c,-140,-62,280,34,12,{tint:CR(.32),shadow:.3});glass(c,c=>{c.moveTo(-124,-28);c.lineTo(124,-28);c.lineTo(108,60);c.lineTo(-108,60);c.closePath();},{box:[-124,-28,248,88],tint:CR(.16),shadow:.4});c.save();c.beginPath();c.moveTo(-116,-24);c.lineTo(116,-24);c.lineTo(102,54);c.lineTo(-102,54);c.closePath();c.clip();grounds(c,-120,54-78*bed,240,78*bed,8);c.restore();
  glass(c,c=>{c.moveTo(-44,60);c.lineTo(44,60);c.lineTo(60,104);c.lineTo(26,104);c.lineTo(16,80);c.lineTo(-16,80);c.lineTo(-26,104);c.lineTo(-60,104);c.closePath();},{box:[-60,60,120,44],tint:CR(.28),shadow:.2});});}
// ===== أدوات ثانية: chemex · frenchPress · aeropress · moka · dallah · finjan · sack =====
function chemex(c,x,y,s,o={}){const {fill=.45,t=0}=o;at(c,x,y,s,0,c=>{const p=c=>{c.moveTo(-150,-270);c.lineTo(150,-270);c.lineTo(38,-30);c.bezierCurveTo(60,30,200,120,176,250);c.quadraticCurveTo(172,268,150,268);c.lineTo(-150,268);c.quadraticCurveTo(-172,268,-176,250);c.bezierCurveTo(-200,120,-60,30,-38,-30);c.closePath();};glass(c,p,{box:[-180,-270,360,538],tint:CR(.13),shadow:.45});c.save();c.beginPath();p(c);c.clip();liquid(c,-200,lerp(262,60,fill)+2*Math.sin(t*2),400,300);c.restore();pane(c,-62,-74,124,88,22,{tint:rgba('#B8561A',.6),shadow:.3});c.strokeStyle=C.cream;c.lineWidth=5;c.beginPath();c.moveTo(-62,-30);c.lineTo(62,-30);c.stroke();});}
function frenchPress(c,x,y,s,o={}){const {plunge=0,fill=.8,t=0,handle=false}=o;at(c,x,y,s,0,c=>{const top=-150,py=lerp(-120,150,plunge);if(handle)glass(c,c=>{c.moveTo(130,-90);c.bezierCurveTo(260,-100,260,120,130,110);c.lineTo(130,78);c.bezierCurveTo(212,80,212,-60,130,-58);c.closePath();},{box:[130,-100,130,210],tint:'rgba(82,20,2,.86)',shadow:.3});pane(c,-130,top,260,360,24,{tint:CR(.13),shadow:.45});c.save();rr(c,-124,top+4,248,350,20);c.clip();liquid(c,-130,lerp(204,-110,fill),260,400);grounds(c,-124,plunge>0.02?Math.max(py+16,150):lerp(204,-110,fill),248,46,12);c.restore();c.fillStyle=CR(.85);c.fillRect(-5,-290+ (py+120)*1,10,py+290-(py+120));pane(c,-118,py,236,16,8,{tint:CR(.6),shadow:.2});pane(c,-140,top-30,280,34,14,{tint:CR(.32),shadow:.3});glass(c,c=>c.arc(0,-300+(py+120),26,0,TAU),{box:[-26,-326+(py+120),52,52],tint:rgba(C.orange,.7),shadow:.3});});}
function aeropress(c,x,y,s,o={}){const {plunge=.3,fill=.6}=o;at(c,x,y,s,0,c=>{const py=lerp(-250,-20,plunge);pane(c,-70,py-60,140,260,12,{tint:CR(.2),shadow:.3});pane(c,-90,py-86,180,30,12,{tint:CR(.34),shadow:.3});pane(c,-88,-110,176,300,10,{tint:CR(.12),shadow:.4});c.save();rr(c,-82,-104,164,288,8);c.clip();const yy=Math.max(py+200,lerp(170,-40,fill));liquid(c,-90,yy,180,400);c.restore();pane(c,-130,186,260,22,10,{tint:CR(.3),shadow:.3});pane(c,-94,208,188,34,12,{tint:'rgba(82,20,2,.86)',shadow:.3});});}
function moka(c,x,y,s,o={}){const {fill=.5,heat=0}=o;at(c,x-20*s,y,s,0,c=>{if(heat)glowFill(c,c=>c.ellipse(0,264,130,18,0,0,TAU));glass(c,c=>poly(c,[[96,-190],[190,-170],[170,30],[140,30],[150,-138],[90,-150]]),{box:[90,-190,100,220],tint:'rgba(82,20,2,.86)',shadow:.3});glass(c,c=>poly(c,[[-104,-200],[-150,-226],[104,-200],[76,16],[-76,16]]),{box:[-150,-226,254,242],tint:CR(.17),shadow:.4});c.save();c.beginPath();poly(c,[[-100,-196],[100,-196],[74,12],[-74,12]]);c.clip();liquid(c,-120,lerp(12,-170,fill),240,260);c.restore();pane(c,-88,14,176,28,8,{tint:CR(.4),shadow:.2});glass(c,c=>poly(c,[[-80,42],[80,42],[116,244],[-116,244]]),{box:[-116,42,232,202],tint:CR(.2),shadow:.45});pane(c,-108,-222,216,22,10,{tint:CR(.34),shadow:.2});glass(c,c=>c.arc(0,-240,18,0,TAU),{box:[-18,-258,36,36],tint:rgba(C.orange,.7),shadow:.2});});}
function dallah(c,x,y,s,o={}){const {gold=0}=o;at(c,x+13*s,y,s,0,c=>{const tn=gold?rgba('#FF9A3D',.6):CR(.24);
  glass(c,c=>{c.moveTo(86,-122);c.bezierCurveTo(230,-150,236,90,118,120);c.lineTo(112,86);c.bezierCurveTo(184,56,182,-104,82,-86);c.closePath();},{box:[80,-150,156,270],tint:'rgba(82,20,2,.86)',shadow:.3});
  glass(c,c=>{c.moveTo(-70,-108);c.bezierCurveTo(-150,-120,-196,-170,-262,-150);c.bezierCurveTo(-214,-120,-190,-60,-88,-30);c.closePath();},{box:[-262,-170,200,140],tint:tn,shadow:.3});
  glass(c,c=>{c.moveTo(-74,-128);c.lineTo(74,-128);c.bezierCurveTo(64,-60,60,-40,96,20);c.bezierCurveTo(150,110,140,190,112,206);c.lineTo(-112,206);c.bezierCurveTo(-140,190,-150,110,-96,20);c.bezierCurveTo(-60,-40,-64,-60,-74,-128);c.closePath();},{box:[-140,-128,280,334],tint:tn,shadow:.45});
  glass(c,c=>{c.moveTo(-82,-128);c.lineTo(82,-128);c.bezierCurveTo(60,-190,26,-210,14,-250);c.lineTo(-14,-250);c.bezierCurveTo(-26,-210,-60,-190,-82,-128);c.closePath();},{box:[-82,-250,164,122],tint:gold?rgba('#FF9A3D',.75):CR(.3),shadow:.3});
  glowFill(c,c=>c.arc(0,-264,13,0,TAU),C.orange,16);c.strokeStyle=CR(.45);c.lineWidth=4;[-34,24,150].forEach(yy=>{const w=yy<0?66:yy<100?98:134;c.beginPath();c.moveTo(-w,yy);c.quadraticCurveTo(0,yy+16,w,yy);c.stroke();});});}
function finjan(c,x,y,s,o={}){const {fill=.7,col='#B8701F',hi='#F0B45A'}=o;at(c,x,y,s,0,c=>{const p=c=>{c.moveTo(-110,-84);c.lineTo(110,-84);c.bezierCurveTo(104,30,70,84,40,96);c.lineTo(-40,96);c.bezierCurveTo(-70,84,-104,30,-110,-84);c.closePath();};glass(c,p,{box:[-110,-84,220,180],tint:CR(.17),shadow:.4});c.save();c.beginPath();p(c);c.clip();liquid(c,-120,lerp(92,-70,fill),240,220,col,hi);c.restore();});}
function sack(c,x,y,s,o={}){const {txt=''}=o;at(c,x,y,s,0,c=>{glass(c,c=>{c.moveTo(-96,-170);c.quadraticCurveTo(0,-150,96,-170);c.bezierCurveTo(84,-120,150,-90,158,20);c.bezierCurveTo(166,130,150,186,110,196);c.quadraticCurveTo(0,214,-110,196);c.bezierCurveTo(-150,186,-166,130,-158,20);c.bezierCurveTo(-150,-90,-84,-120,-96,-170);c.closePath();},{box:[-160,-170,320,370],tint:rgba('#D9A066',.85),shadow:.45});c.strokeStyle=CR(.6);c.lineWidth=8;c.beginPath();c.moveTo(-88,-122);c.quadraticCurveTo(0,-104,88,-122);c.stroke();if(txt){c.save();c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.font=FONT(0,64);c.fillStyle=C.brown;c.fillText(txt,0,50);c.restore();}});}
// ===== طبيعة: جبل بارتفاعات · شمس · غصن =====
function mountain(c,x,y,w,h,o={}){const {tint=CR(.13)}=o;glass(c,c=>{c.moveTo(x-w/2,y);c.lineTo(x-w*.2,y-h*.62);c.lineTo(x-w*.1,y-h*.52);c.lineTo(x+w*.06,y-h);c.lineTo(x+w*.2,y-h*.56);c.lineTo(x+w*.28,y-h*.64);c.lineTo(x+w/2,y);c.closePath();},{box:[x-w/2,y-h,w,h],tint,shadow:.35});}
function sun(c,x,y,r,t){glowFill(c,c=>c.arc(x,y,r,0,TAU),C.amber,60);c.save();c.strokeStyle=rgba(C.amber,.8);c.lineWidth=r*.12;c.lineCap='round';for(let i=0;i<12;i++){const a=i/12*TAU+t*.2;c.beginPath();c.moveTo(x+Math.cos(a)*r*1.35,y+Math.sin(a)*r*1.35);c.lineTo(x+Math.cos(a)*r*1.62,y+Math.sin(a)*r*1.62);c.stroke();}c.restore();}
function branch(c,x,y,s,o={}){const {ripe=1}=o;at(c,x,y,s,o.rot||0,c=>{c.strokeStyle='#8A4A1E';c.lineWidth=16;c.lineCap='round';c.beginPath();c.moveTo(-300,30);c.quadraticCurveTo(0,-30,300,10);c.stroke();[[-190,0,-.7],[-60,-20,-.9],[90,-14,-.6],[220,0,-.8],[-130,20,.8],[20,0,.9],[170,14,.7]].forEach(([lx,ly,a])=>{c.save();c.translate(lx,ly);c.rotate(a);glass(c,c=>{c.moveTo(0,0);c.bezierCurveTo(40,-54,130,-46,176,0);c.bezierCurveTo(130,40,40,40,0,0);c.closePath();},{box:[0,-50,176,90],tint:'rgba(150,160,70,.45)',shadow:.25});c.strokeStyle=CR(.4);c.lineWidth=3;c.beginPath();c.moveTo(6,0);c.lineTo(160,0);c.stroke();c.restore();});[[-150,36],[-116,48],[0,24],[34,34],[130,38],[164,28]].forEach(([bx,by],i)=>{const g=c.createRadialGradient(bx-8,by-10,3,bx,by,30);const col=mixC('#8FA050','#C2280C',ripe);g.addColorStop(0,mixC(col,'#FFF3DC',.6));g.addColorStop(.5,col);g.addColorStop(1,mixC(col,C.night,.5));c.fillStyle=g;c.beginPath();c.arc(bx,by,27,0,TAU);c.fill();});});}
// ===== خرايط ===== GEO من geo.js (حدود مبسطة من Natural Earth، ملكية عامة). geo(c,['ETH'],x,y,size,{hl:['ETH']})
function geoFit(ids,size){let a=1e9,b=1e9,d=-1e9,e=-1e9;ids.forEach(i=>GEO[i].forEach(r=>r.forEach(([x,y])=>{a=Math.min(a,x);d=Math.max(d,x);b=Math.min(b,y);e=Math.max(e,y);})));const k=size/Math.max(d-a,e-b);return {k,cx:(a+d)/2,cy:(b+e)/2};}
const geoXY=(fit,x,y,lon,lat)=>[x+(lon-fit.cx)*fit.k,y+(geoY(lat)-fit.cy)*fit.k];
const geoY=lat=>-Math.log(Math.tan(Math.PI/4+lat*Math.PI/360))*180/Math.PI;
function geo(c,ids,x,y,size,o={}){const fit=o.fit||geoFit(ids,size);ids.forEach(id=>{const on=(o.hl||[]).includes(id);const box=[x-size/2,y-size/2,size,size];const path=c=>GEO[id].forEach(r=>{r.forEach(([lo,la],i)=>c[i?'lineTo':'moveTo'](x+(lo-fit.cx)*fit.k,y+(la-fit.cy)*fit.k));c.closePath();});glass(c,path,{box,tint:on?rgba(C.orange,.62):CR(.14),shadow:on?.5:.25,edge:on?1:.6});});return fit;}
function pin(c,x,y,s,a=1){if(a<=0.01)return;c.save();c.globalAlpha*=a;glowFill(c,c=>{c.moveTo(x,y);c.bezierCurveTo(x-10*s,y-24*s,x-34*s,y-40*s,x-34*s,y-66*s);c.arc(x,y-66*s,34*s,Math.PI,0);c.bezierCurveTo(x+34*s,y-40*s,x+10*s,y-24*s,x,y);c.closePath();});c.fillStyle=C.cream;c.beginPath();c.arc(x,y-66*s,13*s,0,TAU);c.fill();c.restore();}
// ===== رسوم بيانية بسيطة =====
function arrow(c,x1,y1,x2,y2,k=1,o={}){const x=lerp(x1,x2,oC(k)),y=lerp(y1,y2,oC(k)),a=Math.atan2(y2-y1,x2-x1),w=o.w||12;if(k<=0.01)return;const d=(o.col?glowStroke:glowStroke);d(c,w,c=>{c.beginPath();c.moveTo(x1,y1);c.lineTo(x,y);c.stroke();c.beginPath();c.moveTo(x-Math.cos(a-.6)*w*3,y-Math.sin(a-.6)*w*3);c.lineTo(x,y);c.lineTo(x-Math.cos(a+.6)*w*3,y-Math.sin(a+.6)*w*3);c.stroke();},o.col||C.ember);}
function tick(c,x,y,r,k,ok=true){if(k<=0.01)return;const e=oB(k);c.save();c.translate(x,y);c.scale(e,e);glass(c,c=>c.arc(0,0,r,0,TAU),{box:[-r,-r,2*r,2*r],tint:ok?'rgba(255,253,247,.96)':rgba(C.orange,.92),shadow:.4});c.strokeStyle=ok?C.brown:C.cream;c.lineWidth=r*.2;c.lineCap='round';c.lineJoin='round';c.beginPath();if(ok){c.moveTo(-r*.42,r*.04);c.lineTo(-r*.1,r*.36);c.lineTo(r*.44,-r*.32);}else{c.moveTo(-r*.34,-r*.34);c.lineTo(r*.34,r*.34);c.moveTo(r*.34,-r*.34);c.lineTo(-r*.34,r*.34);}c.stroke();c.restore();}
function slider(c,x,y,w,v,l1,l2,o={}){const a=o.a??1;if(a<=.01)return;c.save();c.globalAlpha*=a;pane(c,x-w/2,y-20,w,40,20,{tint:CR(.14),shadow:.35});if(o.band){glowFill(c,c=>c.roundRect(x-w/2+w*o.band[0],y-13,w*(o.band[1]-o.band[0]),26,13));}glass(c,c=>c.arc(x-w/2+w*v,y,38,0,TAU),{box:[x-w/2+w*v-38,y-38,76,76],tint:'rgba(255,253,247,.96)',shadow:.6});c.restore();label(c,l1,x-w/2+60,y+82,{a,size:38});label(c,l2,x+w/2-60,y+82,{a,size:38});}
// قسمة الشاشة نصين (يمين/يسار) بفاصل زجاجي — للمقارنات. k 0..1 ظهور
function split(c,t,left,right,k=1){const m=lerp(W+40,W/2,ioC(k));c.save();c.beginPath();c.rect(0,0,m,H);c.clip();left(c);c.restore();c.save();c.beginPath();c.rect(m,0,W-m,H);c.clip();right(c);c.restore();snap(c);pane(c,m-9,-20,18,H+40,9,{tint:CR(.5),shadow:.5});}
