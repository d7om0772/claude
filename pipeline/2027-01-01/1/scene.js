// 2027-01-01-1 — كيسك يقول توت وكوبك لا؟ (شكل القمع)
const W_=(i,w,d=0,n=0)=>WORD(i,w,n)+d;
const T=[0,1,2,3,4,5,6].map(i=>LINE(i));
const bump=(t,a,d=.4)=>{const k=P(t,a,a+d);return k<=0||k>=1?0:Math.sin(Math.PI*k);};
const BR='rgba(82,20,2,.86)';

// ===== أدوات هذا المقطع =====
// قمع يتحوّل: m=0 مخروطي (V60) ← 1 مسطّح القاع. نفس كمية البن، فالطبقة عميقة في المخروطي وضحلة في المسطّح
const DG=m=>({top:-190,bot:lerp(170,84,m),wt:235,wb:lerp(26,166,m)});
const DW=(m,y)=>{const G=DG(m);return lerp(G.wt,G.wb,(y-G.top)/(G.bot-G.top));};
const bedTop=(m,bed=1)=>DG(m).bot-lerp(188,80,m)*bed;
const surf=(m,level,bed=1)=>lerp(bedTop(m,bed),-172,level);
const spoutY=m=>DG(m).bot+68;
function mdrip(c,x,y,s,o={}){const {m=0,level=0,bed=1,t=0,glow=0,flow=0,grain=7,trace=1}=o,G=DG(m),out=26;
  const body=c=>poly(c,[[-G.wt-out,G.top-14],[G.wt+out,G.top-14],[G.wb+out+4,G.bot+6],[-G.wb-out-4,G.bot+6]]);
  at(c,x,y,s,0,c=>{
    glass(c,body,{box:[-G.wt-out,G.top-14,2*(G.wt+out),G.bot-G.top+20],tint:OR(.34),hi:.34,lw:6,edge:1.3,shadow:.6});
    c.strokeStyle=WH(.55);c.lineWidth=5;c.lineCap='round';for(let i=-3;i<=3;i++){if(!i)continue;const xb=lerp(11,50,m)*i;c.beginPath();c.moveTo(i*62,G.top+18);c.quadraticCurveTo(lerp(i*40,(i*62+xb)/2,m),lerp(-10,-50,m),xb,G.bot-22);c.stroke();}
    const yb=bedTop(m,bed),lv=surf(m,level,bed);
    c.save();c.beginPath();poly(c,[[-DW(m,G.top),G.top],[DW(m,G.top),G.top],[G.wb,G.bot],[-G.wb,G.bot]]);c.clip();
    if(level>.01){const g=c.createLinearGradient(0,lv,0,G.bot);g.addColorStop(0,'rgba(190,96,36,.92)');g.addColorStop(1,'rgba(74,22,4,.95)');c.fillStyle=g;c.fillRect(-300,lv+5*Math.sin(t*3),600,500);
      c.fillStyle=WH(.5);c.beginPath();c.ellipse(0,lv+3,DW(m,lv)-2,7,0,0,TAU);c.fill();}
    if(bed>.02){c.fillStyle='#2B0A00';c.beginPath();c.moveTo(-DW(m,yb),yb+10);c.quadraticCurveTo(0,yb-6,DW(m,yb),yb+10);c.lineTo(G.wb,G.bot);c.lineTo(-G.wb,G.bot);c.closePath();c.fill();
      let i=0;for(let yy=yb+10;yy<G.bot;yy+=grain*1.7){const w=DW(m,yy);for(let xx=0;xx<w;xx+=grain*1.9)for(const sg of [-1,1]){i++;const r=grain*(.55+.65*rnd(i));c.fillStyle=mixC('#4A1400','#B8561A',rnd(i*3.3)*.75);c.globalAlpha=.95;c.beginPath();c.ellipse(sg*xx+grain*(rnd(i*1.7)-.5),yy+grain*(rnd(i*2.3)-.5),r,r*.78,rnd(i)*3,0,TAU);c.fill();}}c.globalAlpha=1;}
    // خطوط مشي الموية: تتجمع في المخروطي، وتنزل على عرض القاع في المسطّح
    if(flow>.01){c.save();const N=9,y0=yb-26,y1=G.bot+4;for(let i=0;i<N;i++){const u=(i-(N-1)/2)/((N-1)/2)*.86,X=yy=>u*DW(m,yy);
        c.globalAlpha=flow*.38;c.strokeStyle='#FFD9A8';c.lineWidth=3;c.beginPath();c.moveTo(X(y0),y0);c.lineTo(X(y1),y1);c.stroke();
        for(let j=0;j<2;j++){const k=(t*.75+rnd(i*4.1)*.6+j*.5)%1,a=lerp(y0,y1,k),b=lerp(y0,y1,Math.min(1,k+lerp(.2,.34,m)));c.globalAlpha=flow*Math.sin(Math.PI*cl(k*.9+.1));c.strokeStyle='#FFE7C4';c.shadowColor=C.amber;c.shadowBlur=14*SC;c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(X(a),a);c.lineTo(X(b),b);c.stroke();c.shadowBlur=0;}}c.restore();}
    c.restore();
    c.strokeStyle='rgba(255,253,247,.96)';c.lineWidth=9;c.lineJoin='round';c.beginPath();c.moveTo(-G.wt+3,G.top-8);c.lineTo(-G.wb,G.bot-4);c.lineTo(G.wb,G.bot-4);c.lineTo(G.wt-3,G.top-8);c.stroke();
    const bw=lerp(150,214,m),sw=lerp(30,96,m);
    pane(c,-bw,G.bot+4,2*bw,32,16,{tint:OR(.88),hi:.3,shadow:.5});
    pane(c,-sw,G.bot+34,2*sw,34,10,{tint:OR(.75),hi:.2,shadow:.1});
    if(glow>.01){c.save();c.globalAlpha*=Math.min(1,glow);const L=[[0,G.bot+4],[G.wb+out+2,G.bot+4],[G.wt+out,G.top-14]];for(const sg of [-1,1])glowStroke(c,11,c=>{const n=[0,...L.slice(1).map((p,i)=>Math.hypot(p[0]-L[i][0],p[1]-L[i][1]))],tot=n[1]+n[2],d=tot*trace;c.beginPath();c.moveTo(0,L[0][1]);let r=d;for(let i=1;i<3&&r>0;i++){const k=Math.min(1,r/n[i]);c.lineTo(sg*lerp(L[i-1][0],L[i][0],k),lerp(L[i-1][1],L[i][1],k));r-=n[i];}c.stroke();},C.orange);c.restore();}
  });}
// ظل ناعم تحت الأشكال الطايرة
const soft=(c,b=22,y=10)=>{c.shadowColor='rgba(70,20,0,.38)';c.shadowBlur=b*SC;c.shadowOffsetY=y*SC;};
// توت: حبيبات زجاجية متراصة وورق صغير (s=1 ≈ 185×215)
const BROWS=[[-52,4,37],[-22,5,34],[8,4,35],[37,3,34],[64,2,31],[86,1,0]];
function berry(c,x,y,s,o={}){const {a=1,glow=0}=o;if(a<=.01||s<=.01)return;at(c,x,y,s,0,c=>{c.globalAlpha*=a;
  c.save();if(glow)(c.shadowColor=C.orange,c.shadowBlur=46*glow*SC);else soft(c);c.fillStyle='#6E0E22';c.beginPath();c.moveTo(0,112);c.bezierCurveTo(-58,96,-112,14,-86,-38);c.bezierCurveTo(-66,-80,66,-80,86,-38);c.bezierCurveTo(112,14,58,96,0,112);c.closePath();c.fill();c.restore();
  BROWS.forEach(([yy,n,dx],r)=>{for(let j=0;j<n;j++){const xx=(j-(n-1)/2)*dx,R=22,g=c.createRadialGradient(xx-7,yy-9,1,xx,yy,R);g.addColorStop(0,'#FFC2BE');g.addColorStop(.32,'#D93A50');g.addColorStop(1,'#8A1430');c.fillStyle=g;c.beginPath();c.arc(xx,yy,R,0,TAU);c.fill();c.fillStyle=WH(.8);c.beginPath();c.ellipse(xx-8,yy-10,4.6,3.2,0,0,TAU);c.fill();}});
  c.fillStyle='#7F8C36';for(const u of [-2,-1,0,1,2]){c.save();c.translate(u*17,-66+Math.abs(u)*5);c.rotate(u*.62);c.beginPath();c.moveTo(-11,6);c.quadraticCurveTo(-9,-22,0,-36);c.quadraticCurveTo(9,-22,11,6);c.closePath();c.fill();c.restore();}
  c.strokeStyle='#66702A';c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(0,-70);c.lineTo(0,-108);c.stroke();});}
// حد التوت بس (التوت اللي مو موجود)
function berryGhost(c,x,y,s,a){if(a<=.01)return;at(c,x,y,s,0,c=>{c.globalAlpha*=a;c.strokeStyle=C.cream;c.lineWidth=7/Math.max(s,.3)*.6;c.setLineDash([16,13]);c.lineCap='round';c.beginPath();c.moveTo(0,112);c.bezierCurveTo(-58,96,-112,14,-86,-38);c.bezierCurveTo(-66,-80,66,-80,86,-38);c.bezierCurveTo(112,14,58,96,0,112);c.closePath();c.stroke();});}
// شريحة ليمون (s=1 ≈ 190)
function lemon(c,x,y,s,o={}){const {a=1,glow=0}=o;if(a<=.01||s<=.01)return;at(c,x,y,s,0,c=>{c.globalAlpha*=a;c.save();if(glow)(c.shadowColor=C.amber,c.shadowBlur=46*glow*SC);else soft(c);c.fillStyle='#F2B80F';c.beginPath();c.arc(0,0,95,0,TAU);c.fill();c.restore();
  c.fillStyle='#FFF6D8';c.beginPath();c.arc(0,0,83,0,TAU);c.fill();
  for(let i=0;i<8;i++){const m=i/8*TAU+TAU/16,h=TAU/16-.075,g=c.createRadialGradient(0,0,8,0,0,76);g.addColorStop(0,'#FFE98C');g.addColorStop(1,'#F7C21E');c.fillStyle=g;c.beginPath();c.moveTo(Math.cos(m)*13,Math.sin(m)*13);c.lineTo(Math.cos(m-h)*66,Math.sin(m-h)*66);c.quadraticCurveTo(Math.cos(m)*86,Math.sin(m)*86,Math.cos(m+h)*66,Math.sin(m+h)*66);c.closePath();c.fill();}
  c.strokeStyle=WH(.75);c.lineWidth=6;c.lineCap='round';c.beginPath();c.arc(0,0,89,Math.PI*1.02,Math.PI*1.5);c.stroke();});}
// قطرة عسل
function honey(c,x,y,r,o={}){const {a=1,glow=1}=o;if(a<=.01||r<=1)return;c.save();c.globalAlpha*=a;const g=c.createLinearGradient(x-r*.4,y-r*1.6,x+r*.4,y+r*1.1);g.addColorStop(0,'#FFDC8A');g.addColorStop(.45,'#FFB02E');g.addColorStop(1,'#D9730A');c.save();c.shadowColor=C.amber;c.shadowBlur=(26+30*glow)*SC;c.fillStyle=g;c.beginPath();dropPath(c,x,y,r);c.fill();c.restore();
  c.strokeStyle=WH(.6);c.lineWidth=r*.045;c.beginPath();dropPath(c,x,y,r);c.stroke();c.strokeStyle=WH(.8);c.lineWidth=r*.14;c.lineCap='round';c.beginPath();c.arc(x,y+r*.1,r*.68,Math.PI*.72,Math.PI*1.08);c.stroke();c.restore();}

// ===== التوقيت =====
const cut1=W_(1,'ففي',-.12),cut2=T[2].s-.15,cut3=T[3].s-.14,cut4=T[4].s-.2,cut4b=W_(4,'جرب',-.08),cut4c=W_(4,'بعشرين',-.24),cut5=T[5].s-.18,cut6=T[6].s-.2;

// ===== 1: الكيس عليه توت، والكوب لا =====
const wT=W_(0,'توت'),wK=W_(0,'وكوبك'),wLa=W_(0,'لا'),wSh=W_(1,'شكل');
function hook(c,t){backdrop(c,t);const z=ioC(P(t,T[1].s-.1,T[1].s+.55)),oa=1-P(z,.08,.5),DY=1030,ds=.84*lerp(.45,1,z);
  camera(c,{y:lerp(960,972,z),z:lerp(1,1.52,z)+.02*P(t,0,2)*(1-z)+.03*P(t,2.6,4)},c=>{snap(c);
    // الكيس فوق وعليه التوتة، والكوب تحت
    if(oa>.01){const by=782-330*z,cy=1232+330*z;c.save();c.globalAlpha=oa;
      cup(c,CX,cy,1.38*(1+.04*bump(t,wK-.05,.4)),{fill:lerp(.66,.76,P(t,0,2)),t,steam:.7});
      berryGhost(c,CX,cy+44,1.12,oC(P(t,wK-.05,wK+.25)));
      {const k=P(t,wT+.02,wT+.5);if(k>0&&k<1)berry(c,CX,lerp(by+150,cy+20,k*k),.5*(1-P(k,.8,1)),{});}
      tick(c,CX,cy+50,66,P(t,wLa-.06,wLa+.24),false);
      snap(c);sack(c,CX,by,1.1);berry(c,CX,by+32,1.12*(1+.2*bump(t,wT-.05,.42)+.025*Math.sin(t*5)),{glow:.9*bump(t,wT-.08,.75)});c.restore();}
    // القمع يطلع من بينهم
    if(z>.1){c.save();c.globalAlpha=P(z,.1,.5);const lv=.62+.1*Math.sin(t*1.3),sy=DY+ds*surf(0,lv);
      pour(c,CX,676,sy,t,{w:17,ripple:70,on:P(z,.7,1)});
      mdrip(c,CX,DY,ds,{m:0,level:lv,t,glow:oC(P(t,wSh-.1,wSh+.15))*(.8+.2*Math.sin(t*7)),trace:ioS(P(t,wSh-.1,wSh+.6))});
      drips(c,CX,DY+ds*spoutY(0),1290,t,{n:2,r:9,rate:1.5});c.restore();}
  });}

// ===== 2: مكينة تقطير، والسلة بس تتغيّر =====
const wSw=W_(1,'بدلوا'),wSemi=W_(1,'شبه'),wFlat=W_(1,'مسطح'),mM=t=>lerp(.24,1,ioC(P(t,wFlat-.14,wFlat+.34)));
function machine(c,t,lt){backdrop(c,t);const v=ioS(P(t,wSw-.05,wSw+.35)),m=mM(t);
  camera(c,{y:984,z:lerp(.985,1.03,P(t,cut1,cut2))},c=>{snap(c);
    pane(c,CX-232,690,464,730,28,{tint:'rgba(90,30,8,.30)',hi:.3,shadow:.4});
    snap(c);pane(c,CX-292,566,584,168,40,{tint:CR(.22),shadow:.5});
    c.save();rr(c,CX-284,574,568,152,34);c.clip();const wl=lerp(600,672,P(t,cut1,cut2))+3*Math.sin(t*4);c.fillStyle='rgba(232,164,104,.62)';c.fillRect(CX-300,wl,600,200);c.fillStyle=WH(.7);c.fillRect(CX-300,wl,600,4);c.restore();
    bubbles(c,CX,722,460,722-wl-8,t,16,.85);
    pane(c,CX-304,542,608,34,17,{tint:BR,shadow:.35});pane(c,CX-104,730,208,34,14,{tint:BR,shadow:.35});
    snap(c);serverPot(c,CX,1262,.74,{fill:lerp(.16,.72,P(t,cut1,cut2)),t});
    drips(c,CX,930+.8*spoutY(m)+4,1262-.74*lerp(-125,60,P(t,cut1,cut2)),t,{n:3,r:10,rate:1.7});
    pane(c,CX-292,1398,584,66,28,{tint:BR,shadow:.55});glowFill(c,c=>c.roundRect(CX-46,1424,92,14,7),C.orange,20+10*Math.sin(t*5));
    if(v>0){c.fillStyle=rgba(C.bg1,.44*v);c.fillRect(-100,470,W+200,H);snap(c);}
    const lv=.5+.06*Math.sin(t*2),sy=930+.8*surf(m,lv);for(const u of [-54,0,54])pour(c,CX+u,764,sy,t+(u+54)*.011,{w:9,ripple:26});
    mdrip(c,CX,930,.8*(1+.07*bump(t,wSw,.45)+.05*bump(t,wSemi-.04,.4)+.05*bump(t,wFlat+.1,.4)),{m,level:lv,t,glow:v*(.82+.18*Math.sin(t*6))});
  });
  label(c,'شبه مخروطية',CX,1514,{a:oC(P(t,wSemi-.06,wSemi+.22))*(1-P(t,wFlat-.16,wFlat-.02)),size:50});
  label(c,'مسطّحة',CX,1514,{a:oC(P(t,wFlat+.02,wFlat+.28)),size:50});}

// ===== 3: خمسة وأربعين، ثلاثة أكواب، 25، وحد الحظ 15 =====
const w45=W_(2,'خمسة'),w45b=W_(2,'اربعين'),w3=W_(2,'ثلاثة'),wAk=W_(2,'اكواب'),wDiff=W_(2,'المختلف'),w25=W_(2,'خمسة',0,1),w25b=W_(2,'وعشرين'),wLk=W_(2,'والحظ'),w15=W_(2,'خمسطعش');
const G0=1398,GX=128,GY=92,GG=80;
function grid(c,t){const gap=ioC(P(t,wLk-.08,wLk+.38)),cnt=t>w25-.3;
  for(let i=0;i<45;i++){const col=i%5,row=Math.floor(i/5),x=CX+(col-2)*GX,y=G0-row*GY-(row>=3?gap*GG:0);
    const a=cnt?1:oC(P(t,w45-.2+i*.010,w45+.04+i*.010));if(a<=.01)continue;const li=w25-.02+i*.034,on=i<25?oC(P(t,li,li+.16)):0,off=cnt?P(t,w25-.1,w25+.3):0;
    const pl=1+.16*bump(t,li,.3)*(i<25?1:0)+.1*(i<15?bump(t,w15-.05+row*.05,.4):0)+.02*Math.sin(t*3+i*.7);
    c.save();c.globalAlpha=a;const base=mixC(C.coffee,'#D9BC97',off),hi=mixC(C.coffeeHi,'#E8D2B2',off);
    if(on>.5){c.shadowColor=C.orange;c.shadowBlur=0;}
    cup(c,x,y,.272*pl*lerp(.6,1,a),{fill:.8,t:t+i,col:on>0?mixC(base,'#F05A00',on):base,hi:on>0?mixC(hi,'#FFA24A',on):hi});c.restore();}
  if(gap>0){const ly=G0-2*GY-GY/2-GG/2+4,e=ioS(P(t,wLk+.1,wLk+.6));c.save();c.strokeStyle=C.brown;c.lineWidth=9;c.lineCap='round';c.setLineDash([22,18]);for(const sg of [-1,1]){c.beginPath();c.moveTo(CX+sg*150,ly);c.lineTo(CX+sg*lerp(150,352,e),ly);if(e>.02)c.stroke();}c.restore();return ly;}}
function people(c,t){backdrop(c,t);const zi=ioC(P(t,w3-.24,w3+.1)),zo=ioC(P(t,w25-.36,w25-.02)),inn=zi*(1-zo);
  if(inn<.98){c.save();c.globalAlpha=1-P(inn,.25,.85);const L=mk3();camera(L,{y:lerp(960,G0-4*GY,inn),z:lerp(1,4.6,inn)},c=>{snap(c);grid(c,t);});c.setTransform(1,0,0,1,0,0);c.drawImage(L.canvas,0,0,c.canvas.width,c.canvas.height);c.restore();}
  if(inn>.02){const a=P(inn,.4,1);camera(c,{y:960,z:lerp(.55,1,inn)+.02*P(t,w3,w25)},c=>{snap(c);[0,1,2].forEach(i=>{const s0=[w3-.12,w3+.12,wAk-.06][i],k=oB(P(t,s0,s0+.34)),d=ioS(P(t,wDiff-.08,wDiff+.24)),hot=i===1;if(k<=.01)return;
      c.save();c.globalAlpha=a*cl(k*1.5)*(hot?1:lerp(1,.5,d));const y=672+i*312,s=.99*k*(hot?1+.1*d+.02*Math.sin(t*5)*d:1-.06*d);
      if(hot&&d>0){c.save();c.globalAlpha*=d;glowStroke(c,11,c=>{c.beginPath();c.roundRect(CX-242,y-158*1.02,484,350,70);c.stroke();},C.orange);c.restore();}
      cup(c,CX,y,s,{fill:.74,t:t+i*2,steam:.8,col:hot?mixC(C.coffee,'#B4460A',d):C.coffee,hi:hot?mixC(C.coffeeHi,'#FF9A3D',d):C.coffeeHi});c.restore();});});}
  label(c,'45 شخص',CX,1508,{a:oC(P(t,w45+.02,w45+.26))*(1-P(t,w3-.3,w3-.18)),size:54});
  label(c,'25 من 45',CX,1508,{a:oC(P(t,w25b,w25b+.28)),size:54});
  if(t>wLk)label(c,'بالحظ 15',CX,G0-2*GY-GY/2-GG/2+4,{a:oC(P(t,w15-.12,w15+.16)),size:46});}
// طبقة جانبية للشبكة عشان تتلاشى كقطعة وحدة
let _L3;function mk3(){if(!_L3)_L3=mk();const g=_L3.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,_L3.width,_L3.height);g.setTransform(SC,0,0,SC,0,0);return g;}

// ===== 4: داخل القمعين =====
const wShp=W_(3,'الشكل'),wCh=W_(3,'يغير'),wGo=W_(3,'مشي'),wTg=W_(3,'فتتغير'),wNo=W_(3,'الايحاءات'),wTm=W_(3,'الطعمات');
function note(c,fn,t,a,x0,y0,x1,y1,s,o={}){const k=oC(P(t,a,a+.6));if(k<=0)return;fn(c,lerp(x0,x1,k),lerp(y0,y1,k)-60*Math.sin(Math.PI*k)*(o.arc??1)+5*Math.sin(t*2.6+x1),s*oB(P(t,a,a+.5))*(1+.12*bump(t,o.p??-9,.45)),Object.assign({glow:.8*bump(t,a+.1,.8)+.5*bump(t,o.p??-9,.6)},o));}
function inside(c,t){backdrop(c,t);const g=oC(P(t,wShp-.08,wShp+.2))*(1-P(t,wGo+.1,wGo+.7)),tr=ioS(P(t,wShp-.08,wShp+.5)),fl=ioS(P(t,wGo-.2,wGo+.3)),s=.88;
  camera(c,{y:960,z:1+.03*P(t,cut3,cut4)},c=>{snap(c);const Y=[866,1322],lv=.52+.05*Math.sin(t*1.8);
    [0,1].forEach(m=>{const bp=1+.035*bump(t,wCh-.02+m*.12,.4);mdrip(c,CX,Y[m],s*bp,{m,level:lv,t:t+m,glow:g,trace:tr,flow:fl});
      const sy=Y[m]+s*spoutY(m);if(m===0)drips(c,CX,sy,sy+64,t,{n:2,r:10,rate:1.9});else for(const u of [-54,0,54])drips(c,CX+u,sy,sy+64,t+u*.013,{n:1,r:8,rate:1.9});});
    const y0=Y[0]+s*spoutY(0)-16,y1=Y[1]+s*spoutY(1)-16;
    note(c,berry,t,wNo-.1,CX,y0,CX-256,y0-46,.86,{p:wTm});note(c,lemon,t,wNo+.12,CX,y0,CX+256,y0-46,.8,{p:wTm+.12});
    note(c,berry,t,wNo+.3,CX,y1,CX-318,y1-40,.5,{a:.82,p:wTm+.24});note(c,lemon,t,wNo+.42,CX,y1,CX+318,y1-40,.47,{a:.82,p:wTm+.36});
  });}

// ===== 5أ: حبوب فاتحة على الميزان =====
const wRo=W_(4,'تحميصك'),wLi=W_(4,'فاتح');
const PILE=[];[6,5,4,3,2].forEach((n,r)=>{for(let j=0;j<n;j++)PILE.push([(j-(n-1)/2)*98,-r*84,r]);});
function beans(c,t){backdrop(c,t);const li=ioS(P(t,wLi-.1,wLi+.3));camera(c,{y:960,z:1+.06*P(t,cut4,cut4b+.4)},c=>{snap(c);
    scale(c,CX,1318,1.32,{val:'',unit:''});pane(c,CX-318,1246,636,30,15,{tint:CR(.42),shadow:.35});
    PILE.forEach(([dx,dy,r],i)=>{const a=cut4+.02+r*.09+.05*rnd(i),k=P(t,a,a+.34),y=lerp(560,1172+dy,k*k)-16*bump(t,wLi-.06+r*.05,.34);if(k<=0)return;
      bean(c,CX+dx,y-10*bump(t,a+.34,.2),.5,{roast:lerp(.56,.27,li),rot:(rnd(i*3.1)-.5)*1.1,a:cl(k*3)});});
  });}
// ===== 5ب: المخروطي ثم المسطّح =====
const wCo=W_(4,'المخروطي'),wFl=W_(4,'والمسطح');
function shapes(c,t){backdrop(c,t);const m=ioC(P(t,wFl-.16,wFl+.36)),s=1.4,y=1040;camera(c,{y:960,z:lerp(.98,1.05,P(t,cut4b,cut4c+.4))},c=>{snap(c);const lv=.5+.12*Math.sin(t*1.5-1);
    pour(c,CX,520,y+s*surf(m,lv),t,{w:22,ripple:110,on:P(t,cut4b+.1,cut4b+.42)});
    mdrip(c,CX,y,s*(1+.04*bump(t,wCo-.05,.4)+.03*bump(t,wFl+.2,.4)),{m,level:lv,t,grain:8,glow:Math.max(oC(P(t,wCo-.1,wCo+.15))*(1-P(t,wCo+.7,wCo+1.05)),oC(P(t,wFl+.02,wFl+.3)))*(.85+.15*Math.sin(t*7)),trace:t<wFl-.1?ioS(P(t,wCo-.1,wCo+.4)):1});
    const sy=y+s*spoutY(m);for(const u of m>.5?[-80,0,80]:[0])drips(c,CX+u,sy,1520,t+u*.01,{n:2,r:12,rate:1.5});});}
// ===== 5ج: الوصفة على الميزان =====
const w20=W_(4,'بعشرين'),wGr=W_(4,'جرام'),w300=W_(4,'وثلاثمية'),wMo=LINE(4).e;
function recipe(c,t){backdrop(c,t);const kb=ioS(P(t,w20,wGr+.05)),kw=ioS(P(t,w300-.02,wMo-.42)),lv=.72*oC(P(t,w300,w300+.8))*(1+.05*Math.sin(t*4)),s=.88,y=910;
  camera(c,{y:974,z:1+.03*P(t,cut4c,cut5)},c=>{snap(c);
    const v=t<w20?'':t<w300-.08?String(Math.max(1,Math.round(20*kb))):String(Math.max(5,Math.round(300*kw/5)*5));
    serverPot(c,CX,1202,.63,{fill:lerp(.02,.5,P(t,w300+.3,cut5+.5)),t});scale(c,CX,1352,1.2,{val:v,unit:v?'جم':''});
    if(kb>0&&t<w300-.2){c.save();for(let i=0;i<46;i++){const k=P(t,w20-.1+i*.016,w20+.24+i*.016);if(k<=0||k>=1)continue;c.fillStyle=mixC('#3A0F00','#B8561A',rnd(i*3)*.7);c.beginPath();c.arc(CX+(rnd(i)-.5)*70*(1+k),lerp(520,y+s*(bedTop(1,kb)+16),k*k),7+5*rnd(i*7),0,TAU);c.fill();}c.restore();}
    if(t>w300-.2)pour(c,CX,520,y+s*(lv>.02?surf(1,lv):bedTop(1)),t,{w:18,ripple:80,on:P(t,w300-.2,w300+.06)});
    mdrip(c,CX,y,s*(1+.03*bump(t,wGr,.35)),{m:1,level:lv,bed:Math.max(.001,kb),t});
    if(t>w300+.25)for(const u of [-40,0,40])drips(c,CX+u,y+s*spoutY(1),1202+30,t+u*.02,{n:1,r:8,rate:2});
  });
  label(c,'20 جم بن',CX+176*ioC(P(t,w300-.22,w300+.1)),1514,{a:oC(P(t,w20+.1,w20+.4)),size:50});label(c,'300 جم موية',CX-160,1514,{a:oC(P(t,w300+.05,w300+.35)),size:50});}

// ===== 6 و7: المخروطي أوضح بالتوت والحمضيات، والمسطّح أحلى =====
const wTr=W_(5,'مدربين'),wC5=W_(5,'المخروطي'),wCl=W_(5,'اوضح'),wBe=W_(5,'بالتوت'),wCi=W_(5,'والحمضيات'),wAc=W_(5,'والحموضة'),wLt=W_(5,'مع'),wF6=W_(6,'المسطح'),wSwt=W_(6,'احلى');
function taste(c,t){backdrop(c,t);const m=ioC(P(t,wF6-.14,wF6+.42)),s=.85,Y=852,CY=1346,cs=1.06,gone=1-ioS(P(t,cut6+.02,cut6+.42)),z6=ioS(P(t,cut6+.1,END+1));
  camera(c,{y:lerp(960,1000,z6),z:1+.015*Math.sin((t-cut5)*.9)+.1*z6},c=>{snap(c);
    const on1=P(t,cut5+.25,cut5+.45)*(1-P(t,SPONSOR[1].a-.35,SPONSOR[1].a-.12)),on2=P(t,SPONSOR[1].b+.02,SPONSOR[1].b+.3),lv=lerp(.62,.4,P(t,SPONSOR[1].a,SPONSOR[1].b))+.26*P(t,SPONSOR[1].b+.2,wBe)+.04*Math.sin(t*2.2);
    pour(c,CX,500,Y+s*surf(m,lv),t,{w:17,ripple:80,on:Math.max(on1,on2)});
    mdrip(c,CX,Y,s*(1+.05*bump(t,wC5-.04,.42)+.05*bump(t,wF6+.18,.42)),{m,level:lv,t,flow:.9*ioS(P(t,cut5+.2,cut5+.7)),glow:Math.max(oC(P(t,wC5-.1,wC5+.15))*(1-P(t,wCl+.5,wCl+1)),oC(P(t,wF6+.02,wF6+.3)))*(.85+.15*Math.sin(t*7)),trace:t<wF6-.2?ioS(P(t,wC5-.1,wC5+.45)):1});
    const sy=Y+s*spoutY(m),cf=.52+.2*P(t,cut5,cut6)+.06*P(t,cut6,END+1),top=CY+cs*lerp(126,-104,cf);
    for(const u of m>.5?[-48,0,48]:[0])drips(c,CX+u,sy,top,t+u*.013,{n:2,r:10,rate:1.35});
    cup(c,CX,CY,cs*(1+.03*bump(t,wBe,.35)+.03*bump(t,wCi,.35)+.03*bump(t,wSwt-.1,.4)),{fill:cf,t,steam:.7,col:mixC(C.coffee,'#8A3A0C',.55),hi:'#C8641E'});
    // خيال باهت للنوتات أول، وتوضح مع «أوضح» ثم كلمة كل وحدة
    [[berry,wBe,-1],[lemon,wCi,1]].forEach(([fn,w,sg],i)=>{const r=oC(P(t,wTr-.1+i*.2,wTr+.7+i*.2)),on=oC(P(t,w-.08,w+.2));if(r<=0||gone<=0)return;
      const a=gone*lerp(lerp(0,.2,r)+.22*P(t,wCl-.05,wCl+.3),1,on),X=lerp(CX+sg*286,CX,1-Math.min(r,gone)),yy=lerp(1128,top,1-Math.min(r,gone))+7*Math.sin(t*2.4+i*2);
      fn(c,X,yy,lerp(.72,1.08,on)*(1+.14*bump(t,w,.45)+.08*bump(t,wAc+.1*i,.4))*lerp(.3,1,Math.min(r,gone)),{a,glow:.9*bump(t,w-.05,.9)+.5*bump(t,wAc+.1*i,.6)});});
    // رذاذ حموضة من الكوب
    if(t>wAc-.05&&gone>0)for(let i=0;i<14;i++){const k=((t-wAc)*.95+rnd(i*5)*.35)-Math.floor(i/7)*.45;if(k<=0)continue;const kk=k%1,sg=i%2?1:-1,vx=46+118*rnd(i*3);c.save();c.globalAlpha=gone*Math.sin(Math.PI*kk);c.fillStyle=i%3?'#FFC21E':C.amber;soft(c,10,4);c.beginPath();dropPath(c,CX+sg*vx*kk,top-(760*kk-720*kk*kk)*(.6+.5*rnd(i)),8+7*rnd(i*2));c.fill();c.restore();}
    [-1,1].forEach((sg,i)=>{const k=oB(P(t,wLt-.06+i*.1,wLt+.3+i*.1));if(k>0.01&&gone>0)bean(c,CX+sg*306,1424,.46*k,{roast:.27,a:gone,glow:.5*bump(t,wLt+.1,.6)});});
    // قطرة عسل وحدة تطلع من الكوب
    const h=P(t,wSwt-.22,wSwt+1.5);if(h>0){const e=oC(h);honey(c,CX,lerp(top+20,1140,e)+5*Math.sin(t*3),lerp(12,68,oC(P(t,wSwt-.22,wSwt+.5)))+7*h,{glow:.7+.3*Math.sin(t*6),a:cl(h*8)});}
  });}

window.SPONSOR=[{a:T[3].s+.52,b:T[3].s+2.92},{a:T[5].s+.6,b:T[5].s+3}];
const ev=(at,sfx,db,o={})=>Object.assign({at,sfx,db},o);
start({shots:[
  {id:'hook',a:0,b:cut1,draw:hook},
  {id:'machine',a:cut1,b:cut2,draw:machine,trans:{type:'flood',dur:.6,x:CX,y:1060}},
  {id:'people',a:cut2,b:cut3,draw:people,trans:{type:'whip',dur:.5,dir:'up'}},
  {id:'inside',a:cut3,b:cut4,draw:inside,trans:{type:'wipe',dur:.6}},
  {id:'beans',a:cut4,b:cut4b,draw:beans,trans:{type:'whip',dur:.45,dir:'down'}},
  {id:'shapes',a:cut4b,b:cut4c,draw:shapes,trans:{type:'flood',dur:.5,x:CX,y:1000}},
  {id:'recipe',a:cut4c,b:cut5,draw:recipe,trans:{type:'whip',dur:.42,dir:'up'}},
  {id:'taste',a:cut5,b:cut6,draw:taste,trans:{type:'wipe',dur:.6}},
  {id:'sweet',a:cut6,b:END+1,draw:taste},
],hl:{0:['توت'],1:['السلة'],2:['وعشرين'],3:['الإيحاءات'],4:['المخروطي'],5:['بالتوت'],6:['أحلى']},
events:[
  ev(.06,'tap',-25),ev(T[1].s+.3,'pour',-26,{len:1.5}),ev(T[1].s-.08,'whoosh',-25),ev(wT,'pop',-23),ev(wT+.5,'drip',-22),ev(wLa,'tap',-22),ev(wSh,'glass',-25),
  ev(cut1,'whoosh',-24),ev(cut1+.5,'bubble',-26,{len:4}),ev(wSw,'tap',-22),ev(wSemi,'tick',-23),ev(wFlat,'pop',-22),
  ev(cut2,'whip',-24),ev(w45,'tick',-24),ev(w45b,'tick',-24),ev(w3,'pop',-23),ev(w3+.24,'pop',-24),ev(wAk,'pop',-23),ev(wDiff,'glass',-24),
  ev(w25,'tick',-24),ev(w25+.3,'tick',-24),ev(w25+.6,'tick',-24),ev(wLk,'whoosh',-26),ev(w15,'tap',-22),
  ev(cut3,'whoosh',-24),ev(wShp,'glass',-26),ev(wGo-.1,'pour',-26,{len:3}),ev(wNo,'pop',-23),ev(wNo+.22,'pop',-24),ev(wTm,'drip',-23),
  ev(cut4,'whip',-24),ev(cut4+.4,'tap',-24),ev(wLi,'glass',-26),ev(cut4b,'whoosh',-25),ev(cut4b+.2,'pour',-26,{len:2.1}),ev(wCo,'tick',-24),ev(wFl,'pop',-22),
  ev(cut4c,'whip',-25),ev(w20,'grind',-27,{len:.8}),ev(wGr,'tap',-23),ev(w300,'pour',-25,{len:1.3}),
  ev(cut5,'whoosh',-24),ev(cut5+.6,'drip',-23),ev(wTr,'bubble',-27,{len:1.6}),ev(wC5,'tick',-24),ev(wBe,'pop',-22),ev(wCi,'pop',-22),ev(wAc,'drip',-22),ev(wLt+.1,'tick',-24),
  ev(cut6,'pour',-26,{len:4}),ev(wF6+.1,'pop',-22),
]});
