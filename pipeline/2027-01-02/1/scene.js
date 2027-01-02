// 2027-01-02-1 — آخر كوبك أحلى من أوله؟ (القهوة وهي تبرد)
const W_=(i,w,d=0,n=0)=>WORD(i,w,n)+d;
const T=[0,1,2,3,4,5,6].map(i=>LINE(i));
const bump=(t,a,d=.4)=>{const k=P(t,a,a+d);return k<=0||k>=1?0:Math.sin(Math.PI*k);};
const BR='rgba(82,20,2,.86)';
const soft=(c,b=22,y=10)=>{c.shadowColor='rgba(40,10,0,.45)';c.shadowBlur=b*SC;c.shadowOffsetY=y*SC;};
// مستوى ينزل على دفعات: [[وقت، مستوى]...]
const steps=(t,v0,L,d=.24)=>L.reduce((v,[a,x])=>lerp(v,x,ioS(P(t,a,a+d))),v0);

// ===== أدوات هذا المقطع =====
// كوب زجاج بمقطع: نفس شكل cup، بس نقدر نرسم شي وراه السائل (ملعقة) وشي جوا القهوة (جزيئات)
const cupPath=c=>{c.moveTo(-150,-120);c.lineTo(150,-120);c.bezierCurveTo(150,20,118,120,60,130);c.lineTo(-60,130);c.bezierCurveTo(-118,120,-150,20,-150,-120);c.closePath();};
const lvY=f=>lerp(126,-104,f);
function vessel(c,x,y,s,o={}){const {fill=.8,t=0,wob=0,under,inside,foot=190,rings=[]}=o,yy=lvY(fill)+1.6*Math.sin(t*2.3);
  at(c,x,y,s,0,c=>{glass(c,cupPath,{tint:CR(.15),box:[-150,-120,300,250],shadow:.45});
    c.save();c.beginPath();cupPath(c);c.clip();rings.forEach(([f,a])=>{if(a<=.01)return;c.strokeStyle=`rgba(90,21,0,${.5*a})`;c.lineWidth=2.6;c.beginPath();c.ellipse(0,lvY(f)-3,152,5,0,0,Math.PI);c.stroke();});c.restore();});
  if(under)under(c);
  at(c,x,y,s,0,c=>{c.save();c.beginPath();cupPath(c);c.clip();
    const g=c.createLinearGradient(0,yy,0,yy+230);g.addColorStop(0,C.coffeeHi);g.addColorStop(.06,'#6E2203');g.addColorStop(.35,'#451202');g.addColorStop(1,C.coffee);c.fillStyle=g;
    c.beginPath();c.moveTo(-170,yy);for(let u=-170;u<=170;u+=10)c.lineTo(u,yy+wob*Math.sin(u*.045+t*9)+.9*Math.sin(u*.03-t*3));c.lineTo(170,200);c.lineTo(-170,200);c.closePath();c.fill();
    c.strokeStyle='rgba(255,180,110,.75)';c.lineWidth=3.4;c.beginPath();for(let u=-170;u<=170;u+=10){const v=yy+wob*Math.sin(u*.045+t*9)+.9*Math.sin(u*.03-t*3);u===-170?c.moveTo(u,v):c.lineTo(u,v);}c.stroke();
    if(inside)inside(c,yy);
    c.strokeStyle=WH(.3);c.lineWidth=11;c.lineCap='round';c.beginPath();c.moveTo(-132,-84);c.quadraticCurveTo(-128,30,-88,92);c.stroke();c.restore();
    if(foot)pane(c,-foot,138,2*foot,24,12,{tint:CR(.24),shadow:.35});});}
// بلورة المرارة: سداسية بأوجه
function crystal(c,x,y,r,o={}){const {a=1,glow=0}=o;if(a<=.01||r<=.5)return;c.save();c.globalAlpha*=a;c.translate(x,y);const V=(i,R=r)=>[R*Math.sin(i*TAU/6),-R*Math.cos(i*TAU/6)];
  c.save();if(glow>.02){c.shadowColor=C.orange;c.shadowBlur=52*glow*SC;}else soft(c,14,5);c.fillStyle='#C94A00';c.beginPath();poly(c,[0,1,2,3,4,5].map(i=>V(i)));c.fill();c.restore();
  ['#FF9440','#E85C00','#A83600','#8E2A00','#D45000','#FFB36B'].forEach((col,i)=>{c.fillStyle=col;c.beginPath();poly(c,[V(i),V(i+1),V(i+1,r*.5),V(i,r*.5)]);c.fill();});
  const g=c.createLinearGradient(-r*.4,-r*.5,r*.4,r*.5);g.addColorStop(0,'#FFC58A');g.addColorStop(.5,'#FE7A18');g.addColorStop(1,'#D24C00');c.fillStyle=g;c.beginPath();poly(c,[0,1,2,3,4,5].map(i=>V(i,r*.5)));c.fill();
  c.strokeStyle=WH(.6);c.lineWidth=r*.05;c.lineJoin='round';c.beginPath();poly(c,[0,1,2,3,4,5].map(i=>V(i)));c.stroke();c.restore();}
// حبة محمصة (ريحة وطعم التحميص)
const roastB=(c,x,y,s,o={})=>{if((o.a??1)>.01&&s>.005)bean(c,x,y,s,Object.assign({roast:.58},o));};
// شريحة حمضيات (حموضة)
function citrus(c,x,y,s,o={}){const {a=1,glow=0}=o;if(a<=.01||s<=.01)return;at(c,x,y,s,0,c=>{c.globalAlpha*=a;c.save();if(glow>.02){c.shadowColor='#FFC21E';c.shadowBlur=56*glow*SC;}else soft(c,14,5);c.fillStyle='#F2B80F';c.beginPath();c.arc(0,0,95,0,TAU);c.fill();c.restore();
  c.fillStyle='#FFF6D8';c.beginPath();c.arc(0,0,83,0,TAU);c.fill();
  for(let i=0;i<8;i++){const m=i/8*TAU+TAU/16,h=TAU/16-.075,g=c.createRadialGradient(0,0,8,0,0,76);g.addColorStop(0,'#FFE98C');g.addColorStop(1,'#F7C21E');c.fillStyle=g;c.beginPath();c.moveTo(Math.cos(m)*13,Math.sin(m)*13);c.lineTo(Math.cos(m-h)*66,Math.sin(m-h)*66);c.quadraticCurveTo(Math.cos(m)*86,Math.sin(m)*86,Math.cos(m+h)*66,Math.sin(m+h)*66);c.closePath();c.fill();}
  c.strokeStyle=WH(.75);c.lineWidth=6;c.lineCap='round';c.beginPath();c.arc(0,0,89,Math.PI*1.02,Math.PI*1.5);c.stroke();});}
// قطرة عسل (حلاوة)
function honey(c,x,y,r,o={}){const {a=1,glow=0}=o;if(a<=.01||r<=.5)return;c.save();c.globalAlpha*=a;const g=c.createLinearGradient(x-r*.4,y-r*1.6,x+r*.4,y+r*1.1);g.addColorStop(0,'#FFDC8A');g.addColorStop(.45,'#FFB02E');g.addColorStop(1,'#D9730A');c.save();if(glow>.02){c.shadowColor=C.amber;c.shadowBlur=50*glow*SC;}else soft(c,14,5);c.fillStyle=g;c.beginPath();dropPath(c,x,y,r);c.fill();c.restore();
  c.strokeStyle=WH(.8);c.lineWidth=r*.14;c.lineCap='round';c.beginPath();c.arc(x,y+r*.1,r*.68,Math.PI*.72,Math.PI*1.08);c.stroke();c.restore();}
// ملعقة تذوق: (x,y) مركز فتحة الملعقة، الفتحة مستوية دايماً. dir: up (المقبض فوق) | left | right (المقبض أفقي)
function cspoon(c,x,y,s,o={}){const {dir='up',L=300,coffee=1,a=1,glow=0,t=0}=o;if(a<=.01)return;at(c,x,y,s,0,c=>{c.globalAlpha*=a;
  const metal=(x0,y0,x1,y1)=>{const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'#B98E6C');g.addColorStop(.3,'#FFF6E8');g.addColorStop(.6,'#DDBE9F');g.addColorStop(1,'#94694A');return g;};
  // المقبض
  c.save();if(dir!=='up')c.rotate(dir==='left'?-Math.PI/2:Math.PI/2);if(glow>.02){c.shadowColor=C.orange;c.shadowBlur=34*glow*SC;}else soft(c,18,8);c.fillStyle=metal(-16,0,16,0);const b=dir==='up'?-6:-92;
  c.beginPath();c.moveTo(-9,b);c.bezierCurveTo(-8,b-90,-15,-L+60,-17,-L+18);c.quadraticCurveTo(-17,-L,0,-L);c.quadraticCurveTo(17,-L,17,-L+18);c.bezierCurveTo(15,-L+60,8,b-90,9,b);c.closePath();c.fill();c.restore();
  // الحوض
  c.save();if(glow>.02){c.shadowColor=C.orange;c.shadowBlur=40*glow*SC;}else soft(c,24,12);c.fillStyle=metal(-100,0,100,40);c.beginPath();c.moveTo(-100,0);c.bezierCurveTo(-96,62,-52,90,0,90);c.bezierCurveTo(52,90,96,62,100,0);c.ellipse(0,0,100,27,0,0,Math.PI,true);c.closePath();c.fill();c.restore();
  c.strokeStyle=WH(.75);c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(-74,34);c.quadraticCurveTo(-54,70,-18,77);c.stroke();
  c.fillStyle='#8A6246';c.beginPath();c.ellipse(0,0,100,27,0,0,TAU);c.fill();c.fillStyle='#F4DFC6';c.beginPath();c.ellipse(0,2,92,22,0,0,TAU);c.fill();
  if(coffee>.01){const g=c.createLinearGradient(0,-16,0,24);g.addColorStop(0,'#5A1900');g.addColorStop(1,'#8C3407');c.fillStyle=g;c.globalAlpha*=coffee;c.beginPath();c.ellipse(0,4,86,18,0,0,TAU);c.fill();c.fillStyle='rgba(255,200,150,.55)';c.beginPath();c.ellipse(-30+8*Math.sin(t*2.4),1,26,4,0,0,TAU);c.fill();}
  });}

// ===== التوقيت =====
const wMk=W_(1,'ممكن'),wLn=W_(1,'لان'),wQ=W_(1,'قهوتك'),wMx=W_(1,'المختصه'),wHt=W_(1,'حاره'),wTb=W_(1,'تبرز'),wBi=W_(1,'مرارتها'),wTm=W_(1,'وطعم'),wRo=W_(1,'تحميصها');
const wCo=W_(2,'تبرد'),w40=W_(2,'اربعين'),wDg=W_(2,'درجه'),wTn=W_(2,'تبان'),wAc=W_(2,'حموضتها'),wMr=W_(2,'اكثر'),wMy=W_(2,'وممكن'),wSw=W_(2,'حلاوتها');
const cut2=wLn-.2,cut3=T[2].s-.15,cut4=T[3].s-.28,cut5=T[4].s-.18,cut6=T[5].s-.2,cut6b=W_(5,'بن',.08),cut7=T[6].s+.06;

// ===== 1: الكوب ينزل مستواه، وآخره يلمع =====
const wK=W_(0,'كوبك'),wAh=W_(0,'احلى'),wAw=W_(0,'اوله');
function hook(c,t){backdrop(c,t);const back=ioC(P(t,wMk-.02,wMk+.72)),z=ioC(P(t,wMk+.05,cut2+.5)),f=lerp(steps(t,.93,[[.04,.72],[wK+.02,.5],[wAh-.14,.27]],.22),.93,back),gl=oC(P(t,wAh-.06,wAh+.2))*(1-back);
  camera(c,{y:lerp(960,1010,z),z:1+.03*P(t,0,wMk)+.46*z},c=>{snap(c);const s=1.95,y=1060;
    vessel(c,CX,y,s,{fill:f,t,foot:lerp(190,136,z),wob:3*(bump(t,.04,.5)+bump(t,wK,.5)+bump(t,wAh-.14,.6))+2*bump(t,wMk,.8),rings:[[.93,P(t,.1,.25)*(1-back)*(1+.9*bump(t,wAw-.05,.5))],[.72,P(t,wK+.1,wK+.25)*(1-back)],[.5,P(t,wAh,wAh+.1)*(1-back)]]});
    // آخر الكوب يتوهج بحافة الزجاج بس (لون القهوة ما يتغيّر)
    if(gl>.01)at(c,CX,y,s,0,c=>{c.save();c.globalAlpha=gl*(.85+.15*Math.sin(t*9));c.beginPath();c.rect(-400,lvY(.27)-4,800,400);c.clip();glowStroke(c,7,c=>{c.beginPath();cupPath(c);c.stroke();},C.orange);c.restore();});
    steam(c,CX,y-120*s+lerp(0,90,1-f),1.35,t,lerp(.9,.35,P(t,0,wAh))*(1-back)+1.1*back);
  });}

// ===== 2 و3: داخل القهوة: حارة ← تبرد =====
const ph=t=>t<wCo?t:wCo+(t-wCo)*.55; // الحركة تهدا لما تبرد
// الجزيئات بإحداثيات الكوب. حارة [x,y,حجم] ← باردة [x,y,حجم]
const BIT=[[62,-22,35,62,64,13],[-28,90,18,-30,102,11],[110,-46,16,122,-2,10],[-72,76,15,-104,44,10]];
const RST=[[-62,-22,.2,-60,64,.082],[28,86,.11,24,102,.07],[-116,-70,.095,-122,8,.062],[76,78,.09,100,40,.064]];
const ACD=[[0,-62,.1,86,-34,.43],[-16,8,.085,46,-84,.13],[108,8,.08,122,-72,.12]];
const SWT=[[0,46,8.5,-86,-26,25],[-112,20,7.5,-44,-80,8.5],[34,-66,7.5,-122,-66,7.5]];
const flo=(t,i,A)=>[A*Math.sin(ph(t)*1.15+i*2.1),A*Math.cos(ph(t)*1.45+i*1.7)];
function brew(c,t){backdrop(c,t);const k=ioC(P(t,cut3+.02,cut3+.72)),cool=ioS(P(t,wCo,wDg+.3)),s=lerp(2.72,2.2,k)*lerp(1,1.03,P(t,cut2,cut3)),y=lerp(1030,1128,k);
  const hot=oC(P(t,wHt-.1,wHt+.25))*(1-cool),kb=oB(P(t,wTb-.05,wBi+.12)),kr=oB(P(t,wTm-.05,wRo+.1)),ka=oB(P(t,wTn-.1,wAc+.16)),ks=oC(P(t,wMy+.05,wSw+.2)),drop_=oC(P(t,cut3+.1,wCo+.12)),v=lerp(70,40,ioS(P(t,wCo,w40+.34)));
  camera(c,{y:960,z:lerp(.9,1,oC(P(t,cut2,cut2+.7)))+.025*P(t,wDg,cut4+.5)},c=>{snap(c);
    const sy=y+s*lvY(.9);
    steam(c,CX,sy-14,lerp(1.15,.9,k)*(1+.25*hot),t,lerp(.65,.12,cool)+.75*hot);
    // ريحة التحميص بس تطلع مع البخار
    if(t>wRo-.25)for(let i=0;i<9;i++){const q=(t-wRo+.25)*.62-i*.14,kk=q%1;if(q<=0)continue;roastB(c,CX+(i%3-1)*96+26*Math.sin(t*2+i*2),sy-20-235*kk,.085*(1-.35*kk),{a:.62*Math.sin(Math.PI*kk)*(1-cool),roast:.5});}
    vessel(c,CX,y,s,{fill:.9,t,wob:1.6*hot,foot:lerp(118,170,k),inside:(c,yy)=>{
      // تيارات الحرارة: قوية وهي حارة وتهدا
      const fl=.16+.5*hot;c.save();c.strokeStyle='#FFB36B';c.lineCap='round';for(let i=0;i<8;i++){const sg=i%2?1:-1,q=(ph(t)*.42+rnd(i*3))%1,x0=18+15*(i>>1);c.globalAlpha=fl*Math.sin(Math.PI*q)*(1-.45*cool);c.lineWidth=2.2;c.beginPath();for(let j=0;j<=10;j++){const u=q-.16+j*.03,an=Math.PI*u*1.15,X=sg*(x0+ (100-x0*.4)*(1-Math.cos(an))/2),Y=78-150*Math.sin(Math.min(Math.PI,Math.max(0,an)))*.92;j?c.lineTo(X,Y):c.moveTo(X,Y);}c.stroke();}c.restore();
      const wave=i=>.25*bump(t,wMx-.1+i*.07,.4);
      SWT.forEach((q,i)=>{const [dx,dy]=flo(t,i+9,lerp(5,3,cool)),m=i?ks*.9:ks;honey(c,lerp(q[0],q[3],k)+dx,lerp(q[1],q[4],k)+dy,lerp(q[2],q[5],m)*(1+wave(i)),{a:lerp(.5,.92,m),glow:.42*m*(1+.5*Math.sin(t*4))});});
      ACD.forEach((q,i)=>{const [dx,dy]=flo(t,i+5,lerp(5,3,cool));citrus(c,lerp(q[0],q[3],k)+dx,lerp(q[1],q[4],k)+dy,lerp(q[2],q[5],ka)*(1+wave(i+3)+.12*bump(t,wMr-.05,.45)),{a:lerp(.5,1,ka),glow:ka*(.75+.25*Math.sin(t*5)+.5*bump(t,wMr-.05,.5))});});
      BIT.forEach((q,i)=>{const [dx,dy]=flo(t,i,lerp(6,3,cool)),m=kb*(1-cool);crystal(c,lerp(q[0],q[3],k)+dx,lerp(q[1],q[4],k)+dy,lerp(lerp(q[2]*.58,q[2],kb),q[5],cool)*(1+wave(i+1)+.1*bump(t,wBi-.02,.4)),{a:lerp(lerp(.72,1,kb),.5,cool),glow:m*(.8+.2*Math.sin(t*6+i))});});
      RST.forEach((q,i)=>{const [dx,dy]=flo(t,i+14,lerp(6,3,cool)),m=kr*(1-cool);roastB(c,lerp(q[0],q[3],k)+dx,lerp(q[1],q[4],k)+dy,lerp(lerp(q[2]*.6,q[2],kr),q[5],cool)*(1+wave(i+2)+.1*bump(t,wRo-.02,.4)),{a:lerp(lerp(.72,1,kr),.5,cool),glow:m*(.75+.2*Math.sin(t*6+i))});});
    }});
    if(t>cut3){c.save();c.globalAlpha=P(t,cut3+.1,cut3+.34);thermo(c,CX,952-100*(1-drop_)+3*Math.sin(t*1.7),1.08,{v,lo:20,hi:80});c.restore();}
  });
  const la=1-P(t,cut3-.02,cut3+.16);
  label(c,'مرارة',CX+176,1138,{a:oC(P(t,wBi-.04,wBi+.2))*la,size:54});label(c,'تحميص',CX-176,1138,{a:oC(P(t,wRo-.04,wRo+.2))*la,size:54});
  if(t>cut3)label(c,t<wDg-.1?Math.round(v)+'°':'40° تقريبا',CX,546,{a:oC(P(t,wCo-.1,wCo+.12))*(1-P(t,cut4,cut4+.22)),size:70});
  if(t>cut3)label(c,'حموضة أوضح',CX+226,1206,{a:oC(P(t,wAc-.02,wAc+.24)),size:46});
  if(t>cut3)label(c,'ممكن حلاوة',CX-226,1206,{a:oC(P(t,wMy+.12,wSw+.05)),size:46});}

// ===== 4: ذوقها حارة، وخل ربع الكوب يدفا، وذوقه ثاني =====
const wZ=W_(3,'ذوقها'),wH3=W_(3,'حاره'),wKh=W_(3,'وخل'),wRb=W_(3,'ربع'),wKb=W_(3,'الكوب'),wYs=W_(3,'يصير'),wDf=W_(3,'دافي'),wZ2=W_(3,'وذوقه'),wTh=W_(3,'ثاني');
function sip(c,t){backdrop(c,t);const s=1.8,y=1192,f=steps(t,.88,[[wKh,.66],[wRb-.16,.45],[wRb+.16,.25]],.26),heat=1-ioS(P(t,wKh+.2,wDf+.2));
  camera(c,{y:lerp(975,990,P(t,cut4,cut5)),z:lerp(1,1.05,P(t,cut4,cut5+.4))},c=>{snap(c);const surf=y+s*lvY(f),up1=880,
      d1=ioS(P(t,wZ-.42,wZ+.02)),u1=ioS(P(t,wZ+.22,wH3-.08)),g1=ioS(P(t,wKh-.06,wKh+.3)),
      d2=ioS(P(t,wDf+.14,wZ2+.1)),u2=ioS(P(t,wZ2+.2,wTh+.26));
    const second=t>wKh+.5,Y=second?lerp(lerp(up1-150,surf+26,d2),up1-8,u2):lerp(lerp(up1-10,surf+36,d1),up1,u1)-170*g1,a=second?P(t,wDf+.1,wDf+.32):P(t,cut4,cut4+.2)*(1-P(t,wKh,wKh+.28)),full=second?P(t,wZ2+.1,wZ2+.2):P(t,wZ,wZ+.1);
    steam(c,CX,surf-14,1.1,t,lerp(.1,.85,heat)*(1-.45*(1-heat)));
    vessel(c,CX,y,s,{fill:f,t,wob:3.2*(bump(t,wZ-.1,.6)+bump(t,wKh,.4)+bump(t,wRb-.16,.4)+bump(t,wRb+.16,.5)+bump(t,wZ2,.6)),rings:[[.88,P(t,wKh+.1,wKh+.3)],[.66,P(t,wRb-.06,wRb+.1)]],
      under:c=>cspoon(c,CX,Y,.78,{L:272,coffee:full,a,t,glow:second?.5*bump(t,wTh,.6):.9*bump(t,wH3-.1,.8)})});
    // قطرات من الملعقة بعد ما تطلع
    const dr=second?u2:u1*(1-g1);if(dr>.3&&a>.5)drips(c,CX,Y+74,surf,t,{n:1,r:9,rate:1.9,a});
    if(!second)steam(c,CX,Y-6,.62,t,1.3*oC(P(t,wH3-.25,wH3+.1))*(1-g1));
    // خط ربع الكوب
    const q=oC(P(t,wRb-.02,wRb+.3))*(1-P(t,wDf+.06,wDf+.28));if(q>.01){c.save();c.globalAlpha=q;c.setLineDash([20,15]);const ly=y+s*lvY(.25);for(const sg of [-1,1])glowStroke(c,8,c=>{c.beginPath();c.moveTo(CX+sg*214,ly);c.lineTo(CX+sg*lerp(214,352,q),ly);c.stroke();},C.orange);c.restore();}
  });
  label(c,'ربع الكوب',CX,1236,{a:oC(P(t,wRb+.08,wRb+.34))*(1-P(t,wDf+.02,wDf+.2)),size:50});}

// ===== 5: قارن بين الملعقتين =====
const wQr=W_(4,'وقارن'),wQb=W_(4,'قبل'),wHk=W_(4,'تحكم'),wMh=W_(4,'المحصول'),wHr=W_(4,'الحراره'),wTg=W_(4,'تغير'),wTa=W_(4,'طعمه');
// مقطع داخل حوض الملعقة: الطعم يبقى في القهوة نفسها، ما يطلع مع البخار
function inBowl(c,x,y,s,k,fn){if(k<=.01)return;at(c,x,y,s,0,c=>{c.save();c.globalAlpha*=cl(k*1.5);
  const g=c.createLinearGradient(0,10,0,84);g.addColorStop(0,'#7A2A04');g.addColorStop(1,'#3A1000');c.beginPath();c.moveTo(-88,6);c.bezierCurveTo(-84,56,-46,81,0,81);c.bezierCurveTo(46,81,84,56,88,6);c.ellipse(0,4,86,18,0,0,Math.PI,true);c.closePath();c.fillStyle=g;c.fill();c.restore();fn(c);});}
function compare(c,t){backdrop(c,t);camera(c,{y:lerp(985,972,P(t,cut5,cut6)),z:lerp(.98,1.03,P(t,cut5,cut6+.4))},c=>{snap(c);
    const a1=oC(P(t,cut5+.02,wQr+.3)),a2=oC(P(t,cut5+.14,wQr+.46)),Y1=716+6*Math.sin(t*1.9)-14*bump(t,wQr,.5),Y2=986+6*Math.sin(t*1.9+1.6)-14*bump(t,wQr+.18,.5),B=212;
    // كيس المحصول
    const k=oB(P(t,wQb-.5,wQb+.02)),sb=1.0*k*(1+.05*bump(t,wMh-.02,.45)),ySack=1322;
    if(k>.01){sack(c,CX,ySack,sb);at(c,CX,ySack,sb,0,c=>{c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.fillStyle=C.brown;c.font=FONT(0,62);c.fillText('محصول',0,12);c.fillText('مختص',0,88);});}
    snap(c);
    // حارة: الحوض يمين. دافية: الحوض يسار
    steam(c,CX+B,Y1-10,.95,t,a1*(.95+.5*bump(t,wHr-.05,.8)));
    cspoon(c,CX+B+700*(1-a1),Y1,1.34,{dir:'left',L:408,t,glow:.7*bump(t,wHr-.05,.7)});
    cspoon(c,CX-B-700*(1-a2),Y2,1.34,{dir:'right',L:408,t,glow:.5*bump(t,wHr+.25,.7)});
    // نفس المحصول، وطعم مختلف مع الحرارة
    const p1=oB(P(t,wTg-.1,wTg+.3)),p2=oB(P(t,wTa-.16,wTa+.22));
    inBowl(c,CX+B,Y1,1.34,p1,c=>{crystal(c,0,43+2*Math.sin(t*4),34*p1,{glow:.7});crystal(c,-54,36+2*Math.sin(t*3+1),13*p1,{glow:.3});crystal(c,53,37+2*Math.sin(t*3+2),14*p1,{glow:.3});});
    inBowl(c,CX-B,Y2,1.34,p2,c=>{citrus(c,0,43+2*Math.sin(t*4+1),.35*p2,{glow:.6});citrus(c,-54,36+2*Math.sin(t*3),.14*p2);citrus(c,53,37+2*Math.sin(t*3+2),.145*p2);});
    label(c,'حارة',CX-120,Y1+2,{a:oC(P(t,wQr+.1,wQr+.36)),size:54});label(c,'دافية',CX+120,Y2+2,{a:oC(P(t,wQr+.28,wQr+.56)),size:54});
  });}

// ===== 6أ: ستة ملاعق تذوق، وحدة لكل متذوق =====
const wEx=W_(5,'تجربه'),w6=W_(5,'سته'),wTs=W_(5,'متذوقين'),wTd=W_(5,'مدربين'),wDq=W_(5,'ذاقوا');
function six(c,t){backdrop(c,t);camera(c,{y:985,z:lerp(.985,1.03,P(t,cut6,cut6b+.3))},c=>{snap(c);
    for(let i=0;i<6;i++){const col=i%3,row=Math.floor(i/3),x=CX+(1-col)*262,y=908+row*390,s=.66*oB(P(t,cut6+.06+i*.05,cut6+.42+i*.05))*(1+.05*bump(t,wEx-.04+i*.03,.4)),on=w6-.06+i*.085,k=oB(P(t,on,on+.3)),dip=Math.sin(Math.PI*ioS(P(t,wDq-.12+i*.02,wDq+.5+i*.02)));
      if(s<=.02)continue;const Y=lerp(y-120*.66-62,y-40,dip)-70*(1-k)+5*Math.sin(t*2.6+i);
      steam(c,x,y-78,.5,t+i,.8);
      vessel(c,x,y,s,{fill:.72,t:t+i,wob:3*bump(t,wDq+.1+i*.02,.5),under:c=>{if(k>.01)cspoon(c,x,Y,.5,{L:184,coffee:P(t,wDq+.1,wDq+.25),a:cl(k*1.6),t,glow:.9*bump(t,on,.5)+.7*bump(t,wTd-.05+i*.05,.5)});}});}
  });
  label(c,'6 متذوقين',CX,1492,{a:oC(P(t,w6+.02,w6+.3)),size:58});}

// ===== 6ب: ثلاثة محاصيل، وأربع محطات حرارة =====
const wEt=W_(5,'اثيوبي'),wKe=W_(5,'وكيني'),wCl=W_(5,'وكولومبي'),wFr=W_(5,'من'),wHa=W_(5,'حار'),wLi=W_(5,'لين'),wBa=W_(5,'بارد');
const ST=[[70,wFr-.2],[55,wHa-.16],[40,wHa+.2],[25,wLi+.12]];
function origins(c,t){backdrop(c,t);camera(c,{y:985,z:lerp(1,1.03,P(t,cut6b,cut7+.4))},c=>{snap(c);
    [['إثيوبي',wEt],['كيني',wKe],['كولومبي',wCl]].forEach(([n,w],i)=>{const x=CX+(1-i)*272,y=782,b=bump(t,w-.04,.45),on=oC(P(t,w-.06,w+.14));
      at(c,x,y+4*Math.sin(t*2+i)-16*b,.8*(1+.07*b),0,c=>{if(b>.02){c.save();c.shadowColor=C.orange;c.shadowBlur=50*b*SC;c.fillStyle='#E8B078';c.beginPath();c.roundRect(-130,-130,260,310,60);c.fill();c.restore();}sack(c,0,0,1);c.save();c.globalAlpha*=on;c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.fillStyle=C.brown;c.font=FONT(0,64);c.fillText(n,0,50);c.restore();});});
    // العداد: مسار من حار لين بارد بأربع محطات
    const X=i=>CX+(1.5-i)*206,ty=1338,pos=steps(t,0,[[ST[1][1]-.16,1],[ST[2][1]-.16,2],[ST[3][1]-.16,3]],.2);
    pane(c,X(3)-60,ty-13,X(0)-X(3)+120,26,13,{tint:CR(.28),shadow:.35});glowFill(c,c=>c.roundRect(X(pos),ty-7,X(0)-X(pos)+46,14,7),C.orange,16);
    ST.forEach(([v,w],i)=>{const on=oC(P(t,w-.06,w+.12)),b=bump(t,w-.04,.36),cs=.56*oB(P(t,cut6b+.1+i*.06,cut6b+.5+i*.06))*(1+.1*b);if(cs<.02)return;
      steam(c,X(i),1206-120*cs*.9,.52,t+i,[1.25,.7,.25,.04][i]*lerp(.55,1,on));
      vessel(c,X(i),1206,cs,{fill:.78-.03*i,t:t+i,wob:2.5*b,foot:165});});
    glowFill(c,c=>c.arc(X(pos),ty,21,0,TAU),C.orange,30);c.fillStyle=C.cream;c.beginPath();c.arc(X(pos),ty,8,0,TAU);c.fill();
  });
  ST.forEach(([v,w],i)=>label(c,v+'°',CX+(1.5-i)*204,1444,{a:oC(P(t,w-.06,w+.14)),size:54+4*bump(t,w-.04,.36)}));}

// ===== 7: حصة الحرارة وحصة المحصول، بنفس المقياس =====
const w63=W_(6,'ثلاثه'),w63b=W_(6,'وستين'),wPc=W_(6,'بالميه'),wRj=W_(6,'راجع'),wTh6=W_(6,'للحراره'),w21=W_(6,'وواحد'),w21b=W_(6,'وعشرين'),wNo=W_(6,'لنوع'),wM6=W_(6,'المحصول'),wTq=W_(6,'تقييمهم');
const BASE=1378,FULL=660,CW=252;
function column(c,x,k,t,o,t0=t){const w=CW,y0=BASE-FULL;pane(c,x-w/2,y0,w,FULL,34,{tint:CR(.13),shadow:.45});
  c.save();rr(c,x-w/2+3,y0,w-6,FULL-3,32);c.clip();for(let i=1;i<10;i++){const b=bump(t0,cut7+.3+i*.1,.5);c.fillStyle=b>.05?OR(.3+.7*b):CR(.3);const L=(i===5?46:28)+70*b;c.fillRect(x+w/2-L,BASE-FULL*i/10-2-2*b,L+12,4+4*b);}
  if(k>.002){const yy=BASE-FULL*k,g=c.createLinearGradient(0,yy,0,BASE);g.addColorStop(0,o.hi);g.addColorStop(1,o.col);c.fillStyle=g;c.beginPath();c.moveTo(x-w/2,BASE);for(let u=-w/2;u<=w/2;u+=8)c.lineTo(x+u,yy+5*Math.sin(u*.035+t*4.4)+3*Math.sin(u*.06-t*6));c.lineTo(x+w/2,BASE);c.closePath();c.fill();
    c.strokeStyle='rgba(255,214,160,.9)';c.lineWidth=5;c.beginPath();for(let u=-w/2;u<=w/2;u+=8){const v=yy+5*Math.sin(u*.035+t*4.4)+3*Math.sin(u*.06-t*6);u===-w/2?c.moveTo(x+u,v):c.lineTo(x+u,v);}c.stroke();
    for(let i=0;i<o.n;i++){const q=(t*(.5+.3*rnd(i*3))+rnd(i*7))%1;c.globalAlpha=.6*Math.sin(Math.PI*q);c.fillStyle='#FFE0B8';c.beginPath();c.arc(x+(rnd(i*5)-.5)*(w-60),lerp(BASE-10,yy+16,q),5+6*rnd(i*2),0,TAU);c.fill();}c.globalAlpha=1;}
  c.strokeStyle=WH(.5);c.lineWidth=14;c.lineCap='round';c.beginPath();c.moveTo(x-w/2+24,y0+50);c.lineTo(x-w/2+24,BASE-50);c.stroke();c.restore();}
function bars(c,t){backdrop(c,t);const k1=.63*ioS(P(t,w63-.06,wPc+.02)),k2=.21*ioS(P(t,w21-.06,w21b+.42)),xs=172,z=1+.035*P(t,cut7,END+1),in1=oC(P(t,cut7+.02,cut7+.5));
  camera(c,{y:1000,z},c=>{snap(c);const dy=60*(1-in1);c.save();c.translate(0,dy);
    column(c,CX+xs,k1,t,{hi:'#FF8A2A',col:'#D24C00',n:12});column(c,CX-xs,k2,t+1,{hi:'#9A3A0A',col:C.coffee,n:6},t);
    const g1=.9*bump(t,wTh6-.05,.8),g2=.9*bump(t,wNo-.05,.8);[[CX+xs,g1],[CX-xs,g2]].forEach(([x,g])=>{if(g>.02){c.save();c.globalAlpha=g;glowStroke(c,8,c=>{c.beginPath();c.roundRect(x-CW/2,BASE-FULL,CW,FULL,34);c.stroke();},C.orange);c.restore();}});
    pane(c,CX-340,BASE,680,26,13,{tint:BR,shadow:.5});
    c.restore();
    if(t>w63-.08)bigNum(c,Math.max(1,Math.round(k1*100))+'%',CX+xs,BASE-FULL*k1-78,100*(1+.08*bump(t,wPc-.1,.45)),oC(P(t,w63-.08,w63+.1)));
    if(t>w21-.08)bigNum(c,Math.max(1,Math.round(k2*100))+'%',CX-xs,BASE-FULL*k2-78,100*(1+.08*bump(t,w21b+.3,.45)+.09*bump(t,wM6+.02,.95)),oC(P(t,w21-.08,w21+.1)));
  });
  label(c,'من اختلاف التقييم في التجربة',CX,562,{a:1,size:50+4*bump(t,wTq-.05,.5)});
  label(c,'حرارة الكوب',CX+xs,1466,{a:oC(P(t,wRj-.02,wTh6)),size:48});label(c,'نوع المحصول',CX-xs,1466,{a:oC(P(t,wNo-.06,wNo+.22)),size:48});}

window.SPONSOR=[{a:cut4+.3,b:cut4+2.4},{a:cut4+.3+10.66,b:cut4+.3+10.66+2.02}];
const ev=(at,sfx,db,o={})=>Object.assign({at,sfx,db},o);
start({shots:[
  {id:'hook',a:0,b:cut2,draw:hook},
  {id:'hot',a:cut2,b:cut3,draw:brew,trans:{type:'flood',dur:.55,x:CX,y:1030}},
  {id:'cool',a:cut3,b:cut4,draw:brew},
  {id:'sip',a:cut4,b:cut5,draw:sip,trans:{type:'wipe',dur:.5}},
  {id:'compare',a:cut5,b:cut6,draw:compare,trans:{type:'whip',dur:.45,dir:'up'}},
  {id:'six',a:cut6,b:cut6b,draw:six,trans:{type:'flood',dur:.5,x:CX,y:1060}},
  {id:'origins',a:cut6b,b:cut7,draw:origins,trans:{type:'whip',dur:.4,dir:'left'}},
  {id:'bars',a:cut7,b:END+1,draw:bars,trans:{type:'wipe',dur:.5}},
],hl:{0:['أحلى'],1:['مرارتها'],2:['أربعين'],3:['ربع'],4:['وقارن'],5:['تجربة'],6:['ثلاثة','وستين']},
events:[
  ev(.05,'drip',-22),ev(wK+.04,'drip',-22),ev(wAh-.1,'drip',-21),ev(wAh+.04,'glass',-25),ev(wMk,'pour',-25,{len:.8}),
  ev(cut2,'whoosh',-24),ev(cut2+.4,'bubble',-26,{len:3}),ev(wMx,'tick',-25),ev(wHt-.1,'steam',-25,{len:1.4}),ev(wBi,'pop',-22),ev(wRo,'pop',-22),
  ev(cut3+.1,'whoosh',-25),ev(wCo+.1,'tick',-24),ev(wCo+.45,'tick',-24),ev(w40+.3,'tap',-22),ev(wAc,'glass',-24),ev(wMr,'pop',-24),ev(wSw-.1,'drip',-23),
  ev(cut4,'whoosh',-24),ev(wZ-.06,'drip',-21),ev(wH3-.1,'steam',-25,{len:.9}),ev(wKh+.02,'drip',-22),ev(wRb-.12,'drip',-22),ev(wRb+.18,'tap',-22),ev(wZ2,'drip',-21),ev(wTh,'pop',-24),
  ev(cut5,'whip',-24),ev(wQr+.2,'tap',-23),ev(wQb-.1,'pop',-23),ev(wHr,'steam',-26,{len:.8}),ev(wTg,'pop',-22),ev(wTa,'pop',-22),
  ev(cut6,'whoosh',-24),ev(wEx,'tick',-24),ev(w6,'tick',-23),ev(w6+.18,'tick',-23),ev(w6+.36,'tick',-23),ev(wTd,'glass',-26),ev(wDq+.08,'drip',-22),
  ev(cut6b,'whip',-25),ev(wEt,'tap',-22),ev(wKe,'tap',-22),ev(wCl,'tap',-22),ev(ST[0][1],'tick',-22),ev(ST[1][1],'tick',-22),ev(ST[2][1],'tick',-22),ev(ST[3][1],'tick',-22),
  ev(cut7,'whoosh',-24),ev(wTq,'tick',-25),ev(w63-.04,'pour',-24,{len:.8}),ev(wPc,'pop',-22),ev(wTh6,'tap',-23),ev(w21-.04,'pour',-25,{len:.9}),ev(w21b+.35,'pop',-23),ev(wNo,'tap',-24),
]});
