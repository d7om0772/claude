// حبة سودا ممكن تطلّع البُن من المختصة — 2026-12-31-2
// كل التوقيت من الصوت (LINE/WORD/END). الأرقام من script.md: عينة 350، حبة سودا: 0، عيوب صغيرة: 5 (كل 5 حبات مكسورة عيب)، الدرجة من 100، البداية 80.
const W_=(i,w,d=0,n=0)=>WORD(i,w,n)+d,S0=i=>LINE(i).s;
const T1=S0(1)-.12,T2=S0(2)-.12,T2b=W_(2,'ولو',-.12),T3=S0(3)-.12,T3b=W_(3,'وكل',-.12),T4=S0(4)-.12,T4b=W_(4,'ويذوقونه',-.14),T5=S0(5)-.1,T6=S0(6)-.12;
const pt=(t,y0,y1,z0,z1,a,b)=>({y:lerp(y0,y1,P(t,a,b)),z:lerp(z0,z1,ioS(P(t,a,b)))});
const bump=(t,a,w=.16)=>Math.exp(-Math.pow((t-a)/w,2));

// ===== حبة بن مرسومة خفيفة (نرسم منها مئات) ===== r نص الطول. cut: مكسورة من فوق
const GRN=i=>mixC('#97A06A','#CBC795',rnd(i*3.7)),BLACK='#1D110C';
function jag(c,r,s=1){c.moveTo(-r*1.2,s*r*1.3);c.lineTo(-r*1.2,-r*.02);[-.8,-.45,-.15,.2,.5,.85].forEach((x,k)=>c.lineTo(x*r,(k%2?.16:-.12)*r));c.lineTo(r*1.2,r*.04);c.lineTo(r*1.2,s*r*1.3);c.closePath();}
function gb(c,x,y,r,rot,col,o={}){c.save();c.translate(x,y);c.rotate(rot);const w=r*.72;
  if(o.cut){c.save();c.beginPath();c.save();c.scale(1,1);jag(c,r);c.restore();c.clip();}
  const g=c.createRadialGradient(-w*.4,-r*.42,r*.06,0,0,r*1.12);g.addColorStop(0,mixC(col,'#FFFBE6',o.dark?.34:.6));g.addColorStop(.5,col);g.addColorStop(1,mixC(col,'#1C1604',o.dark?.6:.46));
  c.fillStyle=g;c.beginPath();c.ellipse(0,0,w,r,0,0,TAU);c.fill();
  c.strokeStyle=mixC(col,o.dark?'#000000':'#2E2A0C',.62);c.lineWidth=r*.085;c.lineCap='round';c.beginPath();c.moveTo(w*.1,-r*.93);c.bezierCurveTo(-w*.42,-r*.4,w*.46,r*.3,-w*.08,r*.93);c.stroke();
  c.strokeStyle=WH(o.dark?.22:.5);c.lineWidth=r*.03;c.beginPath();c.ellipse(0,0,w*.96,r*.97,0,Math.PI*.95,Math.PI*1.5);c.stroke();
  if(o.cut){c.restore();c.strokeStyle='#F6EFD0';c.lineWidth=r*.1;c.lineJoin='round';c.beginPath();c.save();c.beginPath();c.ellipse(0,0,w,r,0,0,TAU);c.clip();c.beginPath();c.moveTo(-r*1.2,-r*.02);[-.8,-.45,-.15,.2,.5,.85].forEach((x,k)=>c.lineTo(x*r,(k%2?.16:-.12)*r));c.lineTo(r*1.2,r*.04);c.stroke();c.restore();}
  c.restore();}
// حبة كبيرة بظل
const big=(c,x,y,r,rot,col,o={})=>{c.save();c.shadowColor='rgba(60,30,6,.42)';c.shadowBlur=r*.22*SC;c.shadowOffsetY=r*.1*SC;c.fillStyle=col;c.beginPath();c.ellipse(x,y,r*.7,r*.98,rot,0,TAU);if(!o.cut)c.fill();c.restore();gb(c,x,y,r,rot,col,o);};

// ===== صحن العينة من فوق ===== شبكة حبات ثابتة، push يدفعها، col لونها، n كم ظهر منها
const DISH=(R,r)=>{const L=[],dx=r*1.36,dy=r*1.2;let i=0;for(let row=-Math.ceil(R/dy)-1;row<=Math.ceil(R/dy)+1;row++)for(let k=-Math.ceil(R/dx)-1;k<=Math.ceil(R/dx)+1;k++){i++;const x=(k+(row&1?.5:0))*dx+(rnd(i*1.7)-.5)*r*.5,y=row*dy+(rnd(i*2.9)-.5)*r*.5,d=Math.hypot(x,y);if(d<R+r*.2)L.push({x,y,d,i,rot:rnd(i*5.3)*TAU});}return L.sort((a,b)=>rnd(a.i*7.7)-rnd(b.i*7.7));};
const D1=DISH(318,52),D2=DISH(318,44);
function dish(c,x,y,R,L,r,t,o={}){glass(c,c=>c.arc(x,y,R+40,0,TAU),{box:[x-R-40,y-R-40,2*R+80,2*R+80],tint:OR(.2),lw:6,edge:1.2,shadow:.6});
  c.save();c.beginPath();c.arc(x,y,R+4,0,TAU);c.clip();c.fillStyle=o.base||'#8B9060';if((o.n??1)>=1)c.fillRect(x-R-9,y-R-9,2*R+18,2*R+18);
  L.forEach(b=>{const e=o.n==null?1:oB(P(o.n*1.25,b.d/R*.95,b.d/R*.95+.3));if(e<=.02)return;const u=o.push?o.push(b):0,q=b.d||1,sp=o.def?.[b.i];gb(c,x+b.x*(1+u/q),y+b.y*(1+u/q)+(1-e)*-60,r*e,b.rot+u*.01,o.col?o.col(b):GRN(b.i),sp||{});});
  o.top?.(c);
  const g=c.createRadialGradient(x,y,R*.72,x,y,R+6);g.addColorStop(0,'rgba(60,44,10,0)');g.addColorStop(1,'rgba(60,40,10,.42)');c.fillStyle=g;c.fillRect(x-R-9,y-R-9,2*R+18,2*R+18);c.restore();
  c.save();c.strokeStyle=WH(.8);c.lineWidth=9;c.lineCap='round';c.beginPath();c.arc(x,y,R+22,Math.PI*1.08,Math.PI*1.42);c.stroke();c.strokeStyle=WH(.45);c.lineWidth=6;c.beginPath();c.arc(x,y,R+22,Math.PI*.12,Math.PI*.3);c.stroke();c.restore();}

// ١) الهوك: حبة سودا تطيح وسط البن الأخضر، وعلامة الصح تنقلب غلط
function hook(c,t){backdrop(c,t);const land=.42,{y,z}=pt(t,1000,1006,1.03,1.13,0,T1+.3),fl=W_(0,'تطلع',.1);camera(c,{y,z},c=>{const cy=1010,k=P(t,0,land),kk=k*k,hit=t>land?Math.exp(-(t-land)*4.5)*Math.cos((t-land)*17):0,sick=ioS(P(t,fl,fl+.7));
    snap(c);dish(c,CX,cy,318,D1,52,t,{push:b=>t<land?0:(30*(1-Math.exp(-(t-land)*14))+22*hit)*Math.exp(-b.d/120),col:b=>mixC(GRN(b.i),'#8C7F66',.7*sick*P(sick*1.6-b.d/420,0,.5)),
      top:c=>{const s=lerp(2.1,1,kk)*(1+.05*hit),r=112*s;c.save();c.globalAlpha=lerp(.2,.5,kk);c.fillStyle='#2A2408';c.beginPath();c.ellipse(CX+lerp(40,8,kk),cy+lerp(90,16,kk),r*.74,r,.0,0,TAU);c.fill();c.restore();}});
    const s=lerp(2.1,1,kk)*(1+.05*hit)*(1+.03*Math.sin(t*3));gb(c,CX,cy-lerp(130,0,kk),112*s,0,BLACK,{dark:1});
    if(t>land){const w=P(t,land,land+.5);if(w<1){c.save();c.globalAlpha=1-w;c.strokeStyle=C.orange;c.lineWidth=10*(1-w)+2;c.beginPath();c.arc(CX,cy,120+210*oC(w),0,TAU);c.stroke();c.restore();}}
    snap(c);const f=P(t,fl-.1,fl+.22);if(f<.5)tick(c,CX,1376,82*(1-f*1.2),1,true);else tick(c,CX,1376,82,P(f,.5,1),false);});}

// ===== عدسة بدون يد =====
function lens(c,x,y,R,z,a,draw){if(a<=.01)return;const e=oB(a),r=R*e;c.save();c.shadowColor='rgba(80,36,8,.5)';c.shadowBlur=40*SC;c.shadowOffsetY=18*SC;c.fillStyle='#FBF1DC';c.beginPath();c.arc(x,y,r+12,0,TAU);c.fill();c.restore();
  c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();c.save();c.translate(x,y);c.scale(z,z);c.translate(-x,-y);draw(c);c.restore();const g=c.createLinearGradient(x-r,y-r,x+r*.4,y+r);g.addColorStop(0,WH(.5));g.addColorStop(.35,WH(.04));g.addColorStop(1,WH(0));c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore();
  c.save();c.strokeStyle=C.orange;c.lineWidth=16;c.beginPath();c.arc(x,y,r+4,0,TAU);c.stroke();c.strokeStyle=WH(.7);c.lineWidth=4;c.beginPath();c.arc(x,y,r+7,Math.PI*1.05,Math.PI*1.5);c.stroke();c.restore();}

// ٢) العينة تتعبى في الصحن، ثم العدسة تدوّر العيوب
const near=(L,x,y)=>L.reduce((m,b)=>Math.hypot(b.x-x,b.y-y)<Math.hypot(m.x-x,m.y-y)?b:m,L[0]);
const F=[near(D2,170,-120),near(D2,-165,-30),near(D2,40,165)],DEF={[F[0].i]:{cut:1},[F[1].i]:{cut:1},[F[2].i]:{cut:1}};
D2.sort((a,b)=>(DEF[a.i]?1:0)-(DEF[b.i]?1:0));
function sample(c,t){backdrop(c,t);const {y,z}=pt(t,1000,1000,1,1.05,T1,T2+.3),cy=1040,st=[W_(1,'ولسا',.05),W_(1,'جهات',.02),W_(1,'تمشي',.12)];camera(c,{y,z},c=>{const n=P(t,T1+.12,W_(1,'القديم',.1)),D=c=>dish(c,CX,cy,318,D2,44,t,{n:n>=1?1.3:n,def:DEF,col:b=>DEF[b.i]?'#B9A86A':GRN(b.i)});
    snap(c);D(c);
    const la=ioS(P(t,W_(1,'القديم',-.05),W_(1,'القديم',.25)));label(c,'بُن أخضر، قبل التحميص',CX,1486,{a:la*(1-P(t,T2-.14,T2)),size:54});
    const lk=P(t,st[0]-.12,st[0]+.2);if(lk>0){const m1=ioC(P(t,st[1]-.3,st[1]+.08)),m2=ioC(P(t,st[2]-.22,st[2]+.14)),X=CX+lerp(lerp(F[0].x,F[1].x,m1),F[2].x,m2),Y=cy+lerp(lerp(F[0].y,F[1].y,m1),F[2].y,m2)+4*Math.sin(t*3);
      F.forEach((b,i)=>{const a=P(t,st[i]+(i?.12:.2),st[i]+(i?.3:.4));if(a>0){c.save();c.strokeStyle=C.orange;c.lineWidth=8;c.globalAlpha=a;c.beginPath();c.arc(CX+b.x,cy+b.y,54+18*(1-oC(a)),0,TAU);c.stroke();c.restore();}});
      lens(c,X,Y,150,2.05,lk,D);}});}

// ٣أ) الميزان: الحبات تنزل والعداد يوصل 350
function weigh(c,t){backdrop(c,t);const {y,z}=pt(t,1010,1010,1,1.06,T2,T2b+.3);camera(c,{y,z},c=>{const a=T2+.1,b=W_(2,'وخمسين',.3),k=ioS(P(t,a,b)),bx=c=>{c.moveTo(CX-310,800);c.lineTo(CX+310,800);c.bezierCurveTo(CX+300,1060,CX+210,1190,CX+110,1200);c.lineTo(CX-110,1200);c.bezierCurveTo(CX-210,1190,CX-300,1060,CX-310,800);c.closePath();};
    snap(c);const top=lerp(1190,850,k);glass(c,bx,{box:[CX-310,800,620,400],tint:OR(.16),lw:6,edge:1.2,shadow:.45});
    c.save();c.beginPath();bx(c);c.clip();for(let r=12;r>=0;r--)for(let j=-6;j<=6;j++){const i=r*31+j+200,X=CX+j*56+(r%2?28:0)+(rnd(i)-.5)*18,Y=1176-r*32+(rnd(i*2.3)-.5)*12-24*Math.cos(j/6*1.2)*0;const e=P(top,Y+20,Y-14);if(e>0)gb(c,X,Y-(1-e)*60,42,rnd(i*5.1)*TAU,GRN(i),{});}c.restore();
    if(k<1)for(let i=0;i<20;i++){const t0=lerp(a-.1,b-.35,i/20),q=(t-t0)/.36;if(q<=0||q>=1)continue;gb(c,CX+(rnd(i*4.1)-.5)*300,lerp(560,top+10,q*q),38,rnd(i)*6+q*3,GRN(i+50),{});}
    c.save();c.strokeStyle=WH(.75);c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(CX-276,850);c.quadraticCurveTo(CX-262,1010,CX-196,1112);c.stroke();c.restore();
    snap(c);scale(c,CX,1268,1.5,{val:String(Math.round(350*k)),unit:'جرام'});});}

// ٣ب) من قريب جداً: حبة سودا كاملة بين الحبات
function macro(c,t){backdrop(c,t,.4);const no=W_(2,'تنحسب',-.05),{y,z}=pt(t,1030,1036,1,1.14,T2b,T3+.3);camera(c,{y,z},c=>{const cy=1040;
    [[-430,-250,.5],[430,-230,-.6],[-400,250,-.4],[420,260,.7],[0,-420,1.5],[0,440,1.62],[-560,10,.1],[560,20,-.1]].forEach(([dx,dy,r],i)=>big(c,CX+dx*(1+.04*ioS(P(t,T2b,T3))),cy+dy*(1+.03*Math.sin(t*1.4+i)),236,r+.03*Math.sin(t*1.2+i),GRN(i+3)));
    const g=c.createRadialGradient(CX,cy,150,CX,cy,560);g.addColorStop(0,'rgba(253,244,226,0)');g.addColorStop(1,'rgba(253,244,226,.72)');c.fillStyle=g;c.fillRect(-1200,-1000,3500,4000);
    const s=1+.12*oB(P(t,W_(2,'سودا',-.06),W_(2,'سودا',.3)));big(c,CX,cy,252*s,0,BLACK,{dark:1});
    const h=P(t,W_(2,'كامله',-.1),W_(2,'كامله',.35));if(h>0){c.save();c.strokeStyle=C.orange;c.lineWidth=12;c.shadowColor=C.orange;c.shadowBlur=20*SC;c.lineCap='round';c.beginPath();c.ellipse(CX,cy,222*s,300*s,0,-Math.PI/2,-Math.PI/2+TAU*ioS(h));c.stroke();c.restore();}
    snap(c);tick(c,CX,cy,104,P(t,no,no+.3),false);label(c,'عيب كبير: المسموح 0',CX,1462,{a:oC(P(t,W_(2,'كامله',.05),W_(2,'كامله',.35)))*(1-P(t,T3-.14,T3)),size:58});});}

// ٤أ) المسموح خمسة عيوب صغيرة: خمس خانات تتعبى، وفي كل خانة خمس حبات مكسورة
const SLOT=i=>CX+332-166*i,FIVE=W_(3,'خمسه',-.12),QX=[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]];
function limit(c,t){backdrop(c,t);const {y,z}=pt(t,1010,1010,1,1.06,T3,T3b+.3);camera(c,{y,z},c=>{const n=[0,1,2,3,4].reduce((m,i)=>m+(t>=FIVE+i*.13+.04?1:0),0);
    snap(c);bigNum(c,n?String(n):'0',CX,880,300*(1+.1*[0,1,2,3,4].reduce((m,i)=>m+bump(t,FIVE+i*.13+.1,.07),0)),oC(P(t,T3+.05,T3+.35)),n===5?C.orange:C.brown);
    snap(c);for(let i=0;i<5;i++){const a=FIVE+i*.13,k=P(t,a,a+.26),x=SLOT(i),e=oC(P(t,T3+.12+i*.06,T3+.42+i*.06));if(e<=0)continue;c.save();c.globalAlpha*=e;pane(c,x-77,1080,154,270,40,{tint:k>0?rgba(C.orange,.16+.5*oC(k)):OR(.12),shadow:.45,lw:5,edge:1.1});
      if(k>0){const q=oB(k);QX.forEach(([ox,oy],j)=>gb(c,x+ox*35*q,1218+oy*72*q-(1-k)*90,34*q,rnd(i*5+j)*.5-.25,GRN(i*7+j),{cut:1}));}c.restore();}
    const last=P(t,W_(3,'بالكثير',-.05),W_(3,'بالكثير',.25));if(last>0){c.save();c.strokeStyle=C.orange;c.lineWidth=12;c.lineCap='round';const L=(SLOT(0)-SLOT(4)+154)*oC(last);c.beginPath();c.moveTo(CX-L/2,1396);c.lineTo(CX+L/2,1396);c.stroke();c.restore();}
    label(c,'عيوب صغيرة: 5 بالكثير',CX,1482,{a:oC(last)*(1-P(t,T3b-.12,T3b)),size:54});});}

// ٤ب) ندخل خانة وحدة: خمس حبات تنكسر، ومجموعها عيب واحد
function one(c,t){backdrop(c,t);const {y,z}=pt(t,1010,1010,1,1.06,T3b,T4+.3),br=W_(3,'مكسوره',-.02),w1=W_(3,'عيب',-.06);camera(c,{y,z},c=>{const hot=ioS(P(t,w1,w1+.35));
    snap(c);pane(c,CX-320,720,640,640,90,{tint:rgba(C.orange,.12+.4*hot),shadow:.55,lw:7,edge:1.2});
    QX.forEach(([ox,oy],j)=>{const a=T3b+.12+j*.09,e=oB(P(t,a,a+.3));if(e<=.02)return;const x=CX+ox*176,Y=1040+oy*172,b0=br+j*.07,g=oB(P(t,b0,b0+.26)),sh=t<b0?3.5*Math.sin(t*48+j)*P(t,br-.3,br):0;
      if(g<=0)big(c,x+sh,Y,98*e,0,GRN(j+11));else{[1,-1].forEach(q=>{c.save();c.translate(x,Y+q*(3+15*g));c.scale(1,q);gb(c,0,0,98,0,GRN(j+11),{cut:1});c.restore();});
        for(let i=0;i<8;i++){const q=P(t,b0,b0+.5);if(q>=1)break;const an=rnd(i+j*9)*TAU,d=34+120*oC(q);c.save();c.globalAlpha=1-q;c.fillStyle='#D8CF9F';c.beginPath();c.arc(x+Math.cos(an)*d,Y+Math.sin(an)*d*.6,4+5*rnd(i*3+j),0,TAU);c.fill();c.restore();}}});
    if(hot>0){c.save();c.globalAlpha=hot;c.strokeStyle=C.orange;c.lineWidth=12;c.shadowColor=C.orange;c.shadowBlur=20*SC;rr(c,CX-320,720,640,640,90);c.stroke();c.restore();}
    label(c,'5 حبات مكسورة = عيب واحد',CX,1452,{a:oC(P(t,w1,w1+.28))*(1-P(t,T4-.12,T4)),size:54});});}

// ٥أ) الصحن يتحمّص من أخضر لبني
const toRoast=k=>k<.4?mixC('#B4B37E','#C88A44',k/.4):mixC('#C88A44','#5C2A10',(k-.4)/.6);
function roast(c,t){backdrop(c,t);const {y,z}=pt(t,1010,1010,1,1.07,T4,T4b+.3);camera(c,{y,z},c=>{const a=W_(4,'يحمصون',-.12),b=T4b+.1;snap(c);const kk=P(t,a,b);
    c.save();c.globalAlpha=.55*kk;const g=c.createRadialGradient(CX,1040,280,CX,1040,470);g.addColorStop(0,OR(.75));g.addColorStop(1,OR(0));c.fillStyle=g;c.fillRect(CX-480,560,960,960);c.restore();
    dish(c,CX,1040,318,D2,44,t,{base:mixC('#8B9060','#3A1606',kk),push:b=>3.5*Math.sin(t*22+b.i*1.9)*P(t,a,a+.3),col:b=>{const k=cl(kk*1.7-b.d/318*.55-.15*rnd(b.i));return mixC(toRoast(k),GRN(b.i),.35*(1-k));}});});}

// ===== عداد الدرجة: نص دايرة من 0 إلى 100 =====
const ang=v=>Math.PI*(1+v/100);
function gauge(c,x,y,R,v,o={}){const lw=o.lw||64,a=o.a??1,arc=(p,q,col,w=lw,glow=0)=>{c.save();c.strokeStyle=col;c.lineWidth=w;if(glow){c.shadowColor=C.orange;c.shadowBlur=glow*SC;}c.beginPath();c.arc(x,y,R,ang(p),ang(q));c.stroke();c.restore();};
  if(a<=.01)return;c.save();c.globalAlpha*=a;
  glass(c,c=>{c.arc(x,y,R+lw/2+14,Math.PI,TAU);c.arc(x,y,R-lw/2-14,TAU,Math.PI,true);c.closePath();},{box:[x-R-lw,y-R-lw,2*(R+lw),R+lw],tint:CR(.12),lw:5,edge:1,shadow:.5});
  arc(0,100,CR(.14));if(o.zone>0)arc(80,80+20*o.zone,rgba('#FFB982',.95));if(v>0)arc(0,Math.min(v,80),v>=79.5&&o.hit?C.orange:'#B5662F');if(v>80)arc(80,v,C.orange,lw,14);
  c.strokeStyle=CR(.55);c.lineWidth=5;for(let i=10;i<100;i+=10){const q=ang(i),r1=R-lw/2-30,r2=r1-(i===50?26:18);c.beginPath();c.moveTo(x+Math.cos(q)*r1,y+Math.sin(q)*r1);c.lineTo(x+Math.cos(q)*r2,y+Math.sin(q)*r2);c.stroke();}
  const q=ang(v),kx=x+Math.cos(q)*R,ky=y+Math.sin(q)*R;c.save();c.shadowColor='rgba(80,30,6,.5)';c.shadowBlur=18*SC;c.fillStyle='#FFFDF7';c.beginPath();c.arc(kx,ky,lw*.62,0,TAU);c.fill();c.restore();c.fillStyle=C.orange;c.beginPath();c.arc(kx,ky,lw*.36,0,TAU);c.fill();
  c.restore();}

// ٥ب) كوب التذوق، ثم العداد يطلع فوقه
function taste(c,t){backdrop(c,t);const d=W_(4,'درجه',-.12),m=W_(4,'ميه',-.1),{y,z}=pt(t,1010,1010,1.02,1.08,T4b,T5+.3);camera(c,{y,z},c=>{const k=ioC(P(t,d-.18,d+.22)),gy=1230,v=lerp(0,62,ioS(P(t,d+.1,T5+.3)))+2*Math.sin(t*5)*k;
    snap(c);gauge(c,CX,gy,318,v,{a:k});cup(c,CX,lerp(1060,1120,k),lerp(1.75,.98,k),{fill:.35+.42*ioS(P(t,T4b,T4b+.6)),t:t*1.5,col:'#6A2A0C',hi:'#B8641F',steam:1-k});
    const e=oC(P(t,m,m+.25));bigNum(c,'0',CX-318,gy+64,60,k,C.brown);bigNum(c,'100',CX+318,gy+64,60*(1+.14*bump(t,m+.12)),k,t>m?C.copper:C.brown);label(c,'الدرجة من 100',CX,1440,{a:e,size:58});});}

// ٦) كيس بدون اسم، والعدسة على الدرجة
function bag(c,t){backdrop(c,t);const {y,z}=pt(t,975,1010,1,1.08,T5,T6+.3),dk=W_(5,'الدرجه',-.08),lk=W_(5,'شيك',-.1);camera(c,{y,z},c=>{const up=oB(P(t,T5,T5+.4)),dy=(1-up)*120,B=c=>{c.save();c.translate(0,dy);
      glass(c,c=>{c.moveTo(CX-262,690);c.lineTo(CX+262,690);c.lineTo(CX+262,776);c.bezierCurveTo(CX+300,860,CX+306,1300,CX+286,1430);c.quadraticCurveTo(CX,1452,CX-286,1430);c.bezierCurveTo(CX-306,1300,CX-300,860,CX-262,776);c.closePath();},{box:[CX-306,690,612,760],tint:rgba('#D9A066',.9),lw:5,edge:1,shadow:.6});
      c.strokeStyle='rgba(120,66,20,.5)';c.lineWidth=5;[716,740,764].forEach(q=>{c.beginPath();c.moveTo(CX-258,q);c.lineTo(CX+258,q);c.stroke();});
      c.fillStyle='rgba(90,40,10,.35)';c.beginPath();c.arc(CX,824,20,0,TAU);c.fill();
      c.fillStyle='#FDF8EB';rr(c,CX-222,872,444,510,30);c.fill();c.direction='rtl';c.textBaseline='middle';
      ['المنطقة','المعالجة','الإيحاءات'].forEach((s,i)=>{const Y=926+i*78,a=oC(P(t,T5+.25+i*.12,T5+.55+i*.12));c.globalAlpha=a;c.textAlign='right';c.font=FONT(1,42);c.fillStyle=C.brown;c.fillText(s,CX+190,Y);c.fillStyle=CR(.2);rr(c,CX-190,Y-14,160,28,14);c.fill();});c.globalAlpha=1;
      const o=P(t,dk,dk+.3);c.fillStyle=o>0?mixC('#F3E4C9','#FFD9B8',oC(o)):'#F3E4C9';rr(c,CX-196,1148,392,212,26);c.fill();if(o>0){c.strokeStyle=rgba(C.orange,oC(o));c.lineWidth=8;rr(c,CX-196,1148,392,212,26);c.stroke();}
      c.textAlign='center';c.font=FONT(1,44);c.fillStyle=C.brown;c.fillText('الدرجة',CX,1190);c.font=FONT(0,112);c.fillStyle=C.copper;c.fillText('86',CX,1288);c.restore();};
    snap(c);B(c);const a=P(t,lk,lk+.3);if(a>0){const m=ioC(P(t,lk,lk+.45));lens(c,CX,lerp(1000,1276,m),168,1.42,a,B);}});}

// ٧) العداد يوصل ثمانين، والمنطقة فوقها تتعبى لين القطع
function eighty(c,t){backdrop(c,t);const h=W_(6,'ثمانين',.12),{y,z}=pt(t,1010,1004,1,1.09,T6,END+1);camera(c,{y,z},c=>{const v=t<h?80*ioS(P(t,T6+.12,h)):80+19*P(t,h+.1,END+1.1),p=bump(t,h+.06,.14),gy=1210;
    snap(c);gauge(c,CX,gy,330,v,{lw:80,zone:oC(P(t,W_(6,'المختصه',-.1),W_(6,'المختصه',.3))),hit:1});
    bigNum(c,String(Math.round(Math.min(80,v))),CX,1100,216*(1+.12*p),1,t<h-.03?C.brown:C.orange);bigNum(c,'0',CX-330,gy+74,60,1,C.brown);bigNum(c,'100',CX+330,gy+74,60,1,C.brown);
    if(p>.02){c.save();c.globalAlpha=p;c.strokeStyle=C.orange;c.lineWidth=8;c.beginPath();c.arc(CX,1100,140+80*P(t,h-.1,h+.4),0,TAU);c.stroke();c.restore();}
    label(c,'المتعارف عليه: 80 وفوق',CX,1420,{a:oC(P(t,h-.02,h+.22)),size:62});});}

const B1=T1+.6,B2=T3b+.5,B3=T5+.5;
window.SPONSOR=[{a:B1,b:B1+2.5},{a:B2,b:B2+2.4},{a:B3,b:B3+2.1}];
start({
  shots:[{id:'hook',a:0,b:T1,draw:hook},{id:'sample',a:T1,b:T2,draw:sample,trans:{type:'whip',dir:'up',dur:.42}},{id:'weigh',a:T2,b:T2b,draw:weigh,trans:{type:'wipe',dur:.45}},{id:'macro',a:T2b,b:T3,draw:macro,trans:{type:'flood',dur:.5,x:CX,y:1040}},
    {id:'limit',a:T3,b:T3b,draw:limit,trans:{type:'whip',dir:'up',dur:.42}},{id:'one',a:T3b,b:T4,draw:one,trans:{type:'flood',dur:.46,x:CX,y:1215}},{id:'roast',a:T4,b:T4b,draw:roast,trans:{type:'wipe',dur:.42}},{id:'taste',a:T4b,b:T5,draw:taste,trans:{type:'flood',dur:.44,x:CX,y:1040}},{id:'bag',a:T5,b:T6,draw:bag,trans:{type:'whip',dir:'up',dur:.42}},{id:'eighty',a:T6,b:END+1,draw:eighty,trans:{type:'flood',dur:.46,x:CX,y:1280}}],
  hl:{0:['سودا'],1:['القديم'],2:['سودا'],3:['خمسة'],4:['درجة'],5:['الرقم'],6:['ثمانين']},
  events:[{at:.4,sfx:'tap',db:-18,pitch:.8},{at:W_(0,'تطلع',.14),sfx:'pop',db:-20,pitch:.75},{at:T1+.14,sfx:'whoosh',db:-22},{at:T1+.3,sfx:'grind',len:.8,db:-24},{at:W_(1,'القديم',.02),sfx:'pop',db:-21},{at:W_(1,'ولسا',.02),sfx:'glass',db:-24},{at:W_(1,'جهات',.14),sfx:'tick',db:-21},{at:W_(1,'تمشي',.26),sfx:'tick',db:-21,pitch:1.12},
    {at:T2+.14,sfx:'whoosh',db:-22},{at:T2+.25,sfx:'grind',len:1.2,db:-24},{at:W_(2,'وخمسين',.3),sfx:'tick',db:-20},{at:T2b+.16,sfx:'whoosh',db:-22},{at:W_(2,'سودا',.04),sfx:'tap',db:-20,pitch:.8},{at:W_(2,'كامله',.1),sfx:'pop',db:-21},{at:W_(2,'تنحسب'),sfx:'pop',db:-20,pitch:.75},
    {at:T3+.14,sfx:'whip',db:-22},...[0,1,2,3,4].map(i=>({at:FIVE+.04+i*.13,sfx:'tick',db:-22,pitch:.9+.07*i})),{at:W_(3,'بالكثير'),sfx:'pop',db:-21},{at:T3b+.14,sfx:'whoosh',db:-22},{at:W_(3,'مكسوره'),sfx:'tap',db:-20},{at:W_(3,'مكسوره',.2),sfx:'tap',db:-22,pitch:1.15},{at:W_(3,'عيب'),sfx:'pop',db:-21,pitch:.85},
    {at:T4+.14,sfx:'whoosh',db:-22},{at:W_(4,'يحمصون'),sfx:'grind',len:.9,db:-25},{at:T4b+.14,sfx:'whoosh',db:-23},{at:T4b+.3,sfx:'bubble',len:.7,db:-24},{at:W_(4,'درجه'),sfx:'glass',db:-24},{at:W_(4,'ميه'),sfx:'tick',db:-21},
    {at:T5+.14,sfx:'whip',db:-22},{at:W_(5,'الدرجه'),sfx:'pop',db:-21},{at:W_(5,'شيك'),sfx:'glass',db:-24},{at:W_(5,'الرقم'),sfx:'tick',db:-21},{at:T6+.14,sfx:'whoosh',db:-22},{at:W_(6,'ثمانين',.12),sfx:'pop',db:-20}]});
