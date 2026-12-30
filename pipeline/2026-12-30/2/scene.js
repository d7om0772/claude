// ليش بطل العالم يصب خمس مرات؟ سر الـ4 والـ6 — 2026-12-30-2
// كل التوقيت من الصوت (LINE/WORD/END). الأرقام من script.md: 20 بن، 300 موية، 60 × 5، 0:00 0:45 1:30 2:15 2:45، 40%، 180.
const W_=(i,w,d=0,n=0)=>WORD(i,w,n)+d,S0=i=>LINE(i).s;
const T1=S0(1)-.12,T1b=W_(1,'وثلاثميه',-.12),T2=S0(2)-.14,T3=S0(3)-.12,T4=S0(4)-.12,T5=S0(5)-.1,T5b=W_(5,'ثلاث',-.34),T6=S0(6)-.12;
const under=(y,z)=>y+(SIZE.y+30-H/2)/z; // بداية الصبة: ورا كبسولة النص، داخل الكاميرا
const pt=(t,y0,y1,z0,z1,a,b)=>({y:lerp(y0,y1,P(t,a,b)),z:lerp(z0,z1,ioS(P(t,a,b)))});

// ===== حبيبات بن تنزل =====
const MID=i=>mixC('#3A0F00','#B85A1C',rnd(i*3.7)*.85);
function gr(c,x,y,r,i,col){if(r<.6)return;c.fillStyle=col;c.beginPath();for(let k=0;k<7;k++){const a=k/7*TAU+rnd(i)*6,q=r*(.84+.32*rnd(i*9+k));c[k?'lineTo':'moveTo'](x+q*Math.cos(a),y+q*Math.sin(a));}c.closePath();c.fill();}
function fall(c,t,a,b,n,y1,y2,sp,r=10,seed=0){for(let i=0;i<n;i++){const d=.32+.12*rnd(i*1.9+seed),t0=lerp(a,b-d,(i+rnd(i*3.3+seed)*.8)/n),k=(t-t0)/d;if(k<=0||k>=1)continue;c.save();c.globalAlpha*=cl(k*6);gr(c,CX+(rnd(i*5.1+seed)-.5)*2*sp*lerp(1,.55,k),lerp(y1,y2(),k*k),r*(.75+.6*rnd(i*2.7)),i+seed,MID(i+seed));c.restore();}}

// ===== صبات: قائمة نوافذ [بداية،نهاية] ← هل الصبة شغالة، وكم مستوى الموية في القمع =====
const onAt=(t,Q,d=.07)=>Q.reduce((m,[a,b])=>Math.max(m,P(t,a,a+d)*(1-P(t,b,b+d))),0);
const lvAt=(t,Q,amp,tau)=>Math.min(.95,Q.reduce((s,[a,b])=>s+(t<a?0:amp*oC(P(t,a,b))*Math.exp(-Math.max(0,t-b)/tau)),0));
const nAt=(t,Q)=>Q.filter(([a])=>t>=a).length;

// قرص عداد: باهت، ويتعبى برتقالي لما تجي صبته
function pip(c,x,y,r,k,txt,o={}){const e=oB(k),on=cl(k*3);glass(c,c=>c.arc(x,y,r,0,TAU),{box:[x-r,y-r,2*r,2*r],tint:CR(.13),lw:4,edge:.9,shadow:.3});
  if(k>0){c.save();c.fillStyle=o.col||C.orange;c.shadowColor=o.col||C.orange;c.shadowBlur=22*SC*(1-P(k,.6,1))+8*SC;c.beginPath();c.arc(x,y,Math.max(0,(r-6)*e),0,TAU);c.fill();c.restore();}
  if(txt)bigNum(c,txt,x,y+r*.05,r*(o.fs||1.05),lerp(.45,1,on),k>.3?(o.ink||C.cream):C.brown);}

// ===== إبريق زجاج مدرّج. العنصر الرئيسي في الوصفة. bands من تحت لفوق =====
function jug(c,yt,yb,w,fn,o={}){const x=CX-w/2,path=c=>{c.moveTo(x,yt);c.lineTo(x+w,yt);c.lineTo(x+w,yb-64);c.quadraticCurveTo(x+w,yb,x+w-64,yb);c.lineTo(x+64,yb);c.quadraticCurveTo(x,yb,x,yb-64);c.closePath();};
  glass(c,path,{box:[x,yt,w,yb-yt],tint:CR(.1),lw:7,edge:1.25,shadow:.5});
  c.save();c.beginPath();c.roundRect(x+15,yt+4,w-30,yb-yt-19,[0,0,52,52]);c.clip();fn(c);c.restore();
  c.save();c.strokeStyle=WH(.6);c.lineWidth=13;c.lineCap='round';c.beginPath();c.moveTo(x+40,yt+70);c.lineTo(x+40,yb-150);c.stroke();c.restore();
  pane(c,x-20,yt-18,w+40,32,16,{tint:CR(.3),hi:.6,shadow:.35});}
const WAT=['#F4D6A8','#EFC48C'];
// طبقة سائل بين y0 (تحت) و y1 (فوق) بموجة على السطح
function band(c,w,y0,y1,col,t,o={}){const amp=o.amp??3,f=X=>y1+amp*Math.sin(t*4.6+X*.021)+amp*.6*Math.sin(t*6.8-X*.037);c.save();const g=c.createLinearGradient(0,y1,0,y0);g.addColorStop(0,mixC(col,'#FFFFFF',.28));g.addColorStop(.35,col);g.addColorStop(1,mixC(col,'#A04A10',.13));c.fillStyle=g;
  if(o.glow>0){c.shadowColor=C.orange;c.shadowBlur=40*SC*o.glow;}c.beginPath();c.moveTo(CX-w/2,y0);for(let X=-w/2;X<=w/2;X+=12)c.lineTo(CX+X,f(X));c.lineTo(CX+w/2,y0);c.closePath();c.fill();c.shadowBlur=0;
  c.strokeStyle=WH(.85);c.lineWidth=5;c.beginPath();for(let X=-w/2;X<=w/2;X+=12)c[X>-w/2?'lineTo':'moveTo'](CX+X,f(X)+3);c.stroke();c.restore();}
const rings=(c,t,y,w,a)=>{if(a<=0)return;c.save();for(let i=0;i<3;i++){const k=(t*1.5+i/3)%1;c.globalAlpha=a*(1-k);c.strokeStyle='#FFF';c.lineWidth=5;c.beginPath();c.ellipse(CX,y+8,16+w*.42*k,(16+w*.42*k)*.09,0,0,TAU);c.stroke();}c.restore();};

// نقاط الطعم تطلع من الكوب: كثيرة وواضحة أو قليلة وباهتة
function taste(c,x,y,w,h,t,k){const n=Math.round(20*k);for(let i=0;i<n;i++){const q=(t*(.42+.3*rnd(i*1.3))+rnd(i*7.1))%1,r=(9+11*rnd(i*3.1))*(.55+.45*k);c.save();c.globalAlpha=Math.sin(Math.PI*q)*lerp(.35,1,k);c.fillStyle=i%3?C.orange:i%2?'#A8430A':C.amber;c.beginPath();c.arc(x+(rnd(i*5.3)-.5)*w+14*Math.sin(t*2+i),y-q*h,r,0,TAU);c.fill();c.restore();}}

// ١) الهوك: خمس صبات ورا بعض في القمع، والعداد يمشي من 1 إلى 5
const HQ=[0,1,2,3,4].map(i=>[-.12+i*.43,.16+i*.43]);
function hook(c,t){backdrop(c,t);const {y,z}=pt(t,975,985,1,1.07,0,T1+.3);camera(c,{y,z},c=>{const cy=930,s=1.42,lv=lvAt(t+.05,HQ,.42,.5),yb=lerp(CONE.bot-14,CONE.top+20,.36),sf=cy+s*lerp(yb,CONE.top+14,lv);
    snap(c);dripper(c,CX,cy,s,{level:lv,bed:.36,t:t*2,bloom:.25*lv});const on=onAt(t,HQ,.05);pour(c,CX,under(y,z),sf+6,t,{on,w:26,ripple:150});
    drips(c,CX,cy+s*240,1330,t,{n:3,r:11,rate:1.9});
    snap(c);for(let i=0;i<5;i++)pip(c,CX+248-124*i,1412,52,P(t,HQ[i][0]+(i?0:-.3),HQ[i][0]+.2),String(i+1));});}

// ٢) الوصفة: 20 جرام بن في القمع
function dose(c,t){const a=T1+.22,b=W_(1,'جرام',.3);backdrop(c,t);const {y,z}=pt(t,985,985,1,1.06,T1,T1b+.3);camera(c,{y,z},c=>{const cy=900,s=1.45,bed=lerp(0,.5,Math.pow(P(t,a+.3,b),.8));
    snap(c);dripper(c,CX,cy,s,{level:0,bed,t});fall(c,t,a,b+.06,120,under(y,z)+70,()=>cy+s*lerp(CONE.bot-24,CONE.top+20,bed),150,12);
    label(c,'20 جرام بن',CX,1395,{a:oC(P(t,W_(1,'عشرين',-.04),W_(1,'عشرين',.24))),size:66});});}

// ٣) نفس الإبريق: خط 300، ثم خمس دفعات كل وحدة 60 والمؤقت يمشي
const PT=(()=>{const a=W_(1,'تصب',.02),b=T2-.72;return [0,1,2,3,4].map(i=>{const s=lerp(a,b,i/4);return [s,s+.34];});})(),SEC=[0,45,90,135,165];
const JG={yt:690,yb:1180,w:560},JB=JG.yb-15,JH=(JB-(JG.yt+64))/5;
const secAt=t=>{let i=nAt(t,PT)-1;if(i<0)return 0;if(i>=4)return 165;return lerp(SEC[i],SEC[i+1],P(t,PT[i][0]+.16,PT[i+1][0]));};
function pours(c,t){backdrop(c,t);const {y,z}=pt(t,1000,990,1,1.05,T1b,T2+.3);camera(c,{y,z},c=>{const f=PT.reduce((s,[a,b])=>s+oC(P(t,a+.05,b+.06)),0),top=JB-f*JH,on=onAt(t,PT,.06),lk=ioS(P(t,T1b+.25,W_(1,'مويه',.1)));
    snap(c);if(on>0)pour(c,CX,under(y,z),f>.02?top+8:JB,t,{on,w:26,ripple:0});
    jug(c,JG.yt,JG.yb,JG.w,c=>{for(let i=0;i<5;i++){const k=cl(f-i);if(k<=0)continue;const y0=JB-i*JH,fresh=1-P(t,PT[i][1],PT[i][1]+.5);band(c,JG.w,y0+2,y0-JH*k,mixC(WAT[i%2],C.orange,.75*fresh),t,{amp:i===Math.min(4,Math.floor(f-.001))?5:1.2});}
      if(on>0)rings(c,t,top,JG.w,on);
      if(on>0&&f>.02)pour(c,CX,JG.yt,top+10,t,{on,w:26,ripple:0});
      for(let i=0;i<5;i++)bigNum(c,'60',CX,JB-(i+.5)*JH+3,62,oC(P(t,PT[i][1]-.12,PT[i][1]+.08)),C.brown);});
    // خط الهدف 300
    if(lk>0){const yl=JB-5*JH,L=(JG.w-60)*lk;c.save();c.strokeStyle=C.orange;c.lineWidth=8;c.lineCap='round';c.setLineDash([22,18]);c.lineDashOffset=-t*40;c.beginPath();c.moveTo(CX-L/2,yl);c.lineTo(CX+L/2,yl);c.stroke();c.restore();}
    const m=ioS(P(t,PT[0][0]-.14,PT[0][0]+.12)),sec=Math.round(secAt(t)/5)*5;label(c,'300 جرام موية',CX,1330,{a:oC(P(t,T1b+.47,T1b+.72))*(1-P(t,PT[0][0]-.36,PT[0][0]-.16)),size:66});
    if(m>0){snap(c);timer(c,CX,1345,128,sec/165,Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'),{a:m,fs:.5});}});}

// ===== الأكواب =====
const CUPC=[['#2B0900','#8A3508'],['#3F1200','#A8430A'],['#8E4614','#C9792F'],['#AE6320','#D98F3C'],['#C98436','#E9B368']],EMP=['#CB9C6C','#EBC493'];
// ٤) كل صبة لها كوب جديد: صف أكواب يتحرك تحت القمع
const ST=[W_(2,'جاته',.18),W_(2,'القمع',-.02),W_(2,'جديد',-.04),W_(2,'كل',.1)];
const DW=[T2+.1,...ST.map(x=>x+.34)],LV=[...ST,T3+.4]; // وصول ومغادرة كل كوب
const CQ=DW.map((a,i)=>[a+.02,Math.min(a+.26,LV[i]-.06)]);
function cups(c,t){backdrop(c,t);const {y,z}=pt(t,1000,1010,1,1.05,T2,T3+.3);camera(c,{y,z},c=>{const pos=ST.reduce((s,a)=>s+ioC(P(t,a,a+.36)),0),dy=865,s=.88,cy=1262,cs=.86,gap=372,lv=lvAt(t,CQ,.62,.42);
    snap(c);for(let n=-3;n<9;n++){const x=CX+(n-pos)*gap;if(x<-260||x>W+260)continue;const real=n>=0&&n<5,f=real?.74*ioS(P(t,DW[n]+.1,LV[n]-.02)):0;cup(c,x,cy,cs,{fill:f,t:t+n,col:real?CUPC[n][0]:EMP[0],hi:real?CUPC[n][1]:EMP[1]});}
    const n=Math.round(pos),still=1-Math.min(1,Math.abs(pos-n)*6);if(still>0){const f=.74*ioS(P(t,DW[n]+.1,LV[n]-.02));pour(c,CX,dy+s*236,cy+cs*lerp(126,-104,f),t,{on:still*P(t,DW[n],DW[n]+.12),w:13,col:CUPC[n][1],ripple:40});}
    const tk=P(t,W_(2,'ويذوق',-.05),W_(2,'ويذوق',.25));if(tk>0)[-2,-1,0,1].forEach(d=>{const m=n+d;if(m<0||m>4)return;const x=CX+(m-pos)*gap;if(d)taste(c,x,cy-70,150,250,t+m,tk*[1,.9,.4,.25,.15][m]);});
    snap(c);const on=onAt(t,CQ,.06),yb=lerp(CONE.bot-14,CONE.top+20,.36);if(on>0)pour(c,CX,under(y,z),dy+s*lerp(yb,CONE.top+14,lv)+6,t,{on,w:20,ripple:90});dripper(c,CX,dy,s,{level:lv,bed:.36,t:t*1.5});
    if(on>0)pour(c,CX,dy-s*208,dy+s*lerp(yb,CONE.top+14,lv)+6,t,{on,w:20,ripple:90});
    label(c,'بطل العالم للتحضير 2016',CX,1470,{a:oC(P(t,T2+.42,T2+.75)),size:50});});}

// ٥) الكوب قريب: أول اثنين غامقين وطعمهم واضح، والباقي يبهت
const S4=[W_(3,'بعد',.12),W_(3,'الباقي',-.12),W_(3,'طعمه',-.02),W_(3,'مو',-.02,1)];
function fade(c,t){backdrop(c,t);const {y,z}=pt(t,1000,1000,1,1.06,T3,T4+.3);camera(c,{y,z},c=>{const pos=S4.reduce((s,a)=>s+ioC(P(t,a,a+.38)),0),cy=985,s=1.55,gap=860;
    snap(c);for(let n=0;n<5;n++){const x=CX+(n-pos)*gap;if(x<-320||x>W+320)continue;const str=[1,.85,.3,.16,.07][n];taste(c,x,cy-150,330,190,t+n,str);cup(c,x,cy,s,{fill:.8,t:t*1.5+n,col:CUPC[n][0],hi:CUPC[n][1]});}
    snap(c);const px=i=>CX+248-124*i,k40=oC(P(t,W_(3,'اربعين',-.05),W_(3,'اربعين',.25)));for(let i=0;i<5;i++){const a=i?S4[i-1]+.1:T3+.2;pip(c,px(i),1330,50,P(t,a,a+.3),String(i+1),i>1?{col:CUPC[i][1],ink:C.brown}:{});}
    if(k40>0){const w=(px(0)-px(1)+100)*k40,m=(px(0)+px(1))/2;c.save();c.strokeStyle=C.orange;c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(m-w/2,1404);c.lineTo(m+w/2,1404);c.stroke();c.restore();label(c,'40%',m,1470,{a:k40,size:58});}});}

// ٦) من داخل الإبريق: أول 40% تنفصل وتنور (صبتين)، ثم الباقي ينور (قوة)
const BJ={yt:705,yb:1385,w:660},BB=BJ.yb-15,BH=(BB-(BJ.yt+66))/5.2;
function layers(c,t){backdrop(c,t);const {y,z}=pt(t,1010,1000,1,1.07,T4,T5b+.3);camera(c,{y,z},c=>{
    const s0=W_(4,'خصص',.1),s1=W_(4,'هالاربعين',.12),p1=W_(4,'اول',.02),p2=W_(4,'صبتين',.05),lo=ioS(P(t,s0,s1))*(1-ioS(P(t,T5,T5+.3))),hi=ioS(P(t,W_(5,'الباقي',-.05),W_(5,'فخلاه',.05))),gap=BH*.2*ioC(P(t,s0,s1)),pu=(a)=>Math.exp(-Math.pow((t-a-.12)/.16,2)),cut=ioC(P(t,p1-.32,p1-.06));
    snap(c);jug(c,BJ.yt,BJ.yb,BJ.w,c=>{const lift=6*Math.sin(t*2.6);
      const c1=mixC(WAT[1],C.orange,.92*lo),c2=mixC(WAT[0],C.orange,.92*hi);
      for(let i=0;i<5;i++){const up=i>1?gap+(gap?lift*.6:0):0,y0=BB-i*BH-up,pk=i===0?pu(p1):i===1?pu(p2):0;band(c,BJ.w,y0+3,y0-BH,mixC(i<2?c1:c2,'#FFC98F',.6*pk),t+(i>1?1.3:0),{amp:i===4||(i===1&&gap>4)?6:1.2,glow:i<2?lo*.4:hi*.4});}
      // فواصل الصبات
      const ln=(i,a,up)=>{if(a<=0)return;const Y=BB-i*BH-up;c.save();c.globalAlpha=a;c.strokeStyle=WH(.95);c.lineWidth=7;c.beginPath();c.moveTo(CX-BJ.w/2*a,Y);c.lineTo(CX+BJ.w/2*a,Y);c.stroke();c.restore();};
      if(cut<1&&lo>0)bigNum(c,'40%',CX,BB-BH+4,150,lo*(1-cut),C.cream);
      ln(1,cut,0);if(cut>0)[p1,p2].forEach((a,i)=>bigNum(c,'60',CX,BB-(i+.5)*BH+4,92*(1+.18*pu(a)),oC(P(t,a,a+.18)),lo>.4?C.cream:C.brown));
      if(hi>0)bigNum(c,'180',CX,BB-3.5*BH-gap+4,170*(1+.05*Math.sin(t*4)),hi,C.cream);
      bubbles(c,CX,BB-20,BJ.w-120,BB-BJ.yt-120,t,16,.55);});
    const sw=oC(P(t,W_(4,'للحلاوه',-.04),W_(4,'للحلاوه',.24)))*(1-P(t,T5-.1,T5+.12)),ac=t>=W_(4,'والحموضه',-.04);label(c,ac?'طعم: حلاوة وحموضة':'طعم: حلاوة',CX,1470,{a:sw,size:56});
    label(c,'قوة',CX,1470,{a:oC(P(t,W_(5,'للقوه',-.04),W_(5,'للقوه',.2)))*(1-P(t,T5b-.16,T5b-.02)),size:64});});}

// ===== القمع فوق الكوب: نفس الترتيب للمقارنة =====
const DR={y:862,s:.92,cy:1244,cs:1.04};
function rig(c,t,y,z,o){const {lv,on,w=22,fill,col,hi,stream=1,glow=0}=o,{y:dy,s,cy,cs}=DR,yb=lerp(CONE.bot-14,CONE.top+20,.36),sf=dy+s*lerp(yb,CONE.top+14,lv);
  snap(c);cup(c,CX,cy,cs,{fill,t:t*1.6,col,hi,glow});pour(c,CX,dy+s*236,cy+cs*lerp(126,-104,fill),t,{on:stream,w:o.sw||14,col:hi,ripple:46});
  snap(c);if(on>0)pour(c,CX,under(y,z),sf+6,t,{on,w,ripple:0});dripper(c,CX,dy,s,{level:lv,bed:.36,t:t*1.7});if(on>0)pour(c,CX,dy-s*208,sf+6,t,{on,w,ripple:110});}
// ٧) ثلاث صبات 60: الكوب يغمق مع كل وحدة
const Q3=[W_(5,'ثلاث',-.02),W_(5,'صبات',.04),W_(5,'تطلع',.08)].map(a=>[a,a+.24]),px3=i=>CX+124-124*i;
function three(c,t){backdrop(c,t);const {y,z}=pt(t,1005,1010,1,1.05,T5b,T6+.3);camera(c,{y,z},c=>{const k=Q3.reduce((s,[a,b])=>s+ioS(P(t,a+.05,b+.22)),0)/3;
    rig(c,t,y,z,{lv:lvAt(t,Q3,.55,.45),on:onAt(t,Q3,.05),fill:lerp(.3,.84,k),col:mixC('#A9601F','#1C0500',k),hi:mixC('#D88F40','#6E2605',k),glow:0,stream:P(t,T5b+.1,T5b+.3)});
    snap(c);for(let i=0;i<3;i++)pip(c,px3(i),1490,50,P(t,Q3[i][0],Q3[i][0]+.26),t>Q3[i][0]+.05?'60':'',{fs:.86});});}
// ٨) الثلاث تندمج في صبة وحدة 180 والكوب أفتح. الصبة مستمرة لين القطع
function once(c,t){backdrop(c,t);const a=W_(6,'صبيت',.02),m0=W_(6,'الباقي',.08),m1=W_(6,'وحده',.06),lt=ioS(P(t,W_(6,'بيطلع',-.1),W_(6,'اخف',.15))),{y,z}=pt(t,1005,1012,1,1.09,T6,END+1);
  camera(c,{y,z},c=>{const lv=.93*oC(P(t,a,a+1.5))+.018*Math.sin(t*5)*P(t,a+1,a+1.6),f=lerp(.12,.86,P(t,a+.2,END+1));
    rig(c,t,y,z,{lv,on:P(t,a,a+.08),w:30,fill:f,col:mixC('#A9601F','#CB8536',lt),hi:mixC('#D88F40','#EDB86E',lt),sw:16,stream:P(t,a+.15,a+.3)});
    const k=ioC(P(t,m0,m1)),L=oC(P(t,m1-.06,m1+.16));snap(c);if(L<1){c.save();c.globalAlpha*=1-L;for(let i=0;i<3;i++)pip(c,lerp(px3(i),CX,k),1490,lerp(50,56,k),P(t,T6+.4+i*.05,T6+.62+i*.05),t>T6+.44+i*.05&&k<.35?'60':'',{fs:.86});c.restore();}
    label(c,'صبة وحدة 180 جرام',CX,1490,{a:L,size:58});});}

const B1=W_(2,'جاته',.3),B2=W_(4,'هالاربعين',.7);
window.SPONSOR=[{a:B1,b:B1+2.6},{a:B2,b:B2+2.6}];
start({
  shots:[{id:'hook',a:0,b:T1,draw:hook},{id:'dose',a:T1,b:T1b,draw:dose,trans:{type:'whip',dir:'up',dur:.4}},{id:'pours',a:T1b,b:T2,draw:pours,trans:{type:'flood',dur:.45,x:CX,y:1000}},{id:'cups',a:T2,b:T3,draw:cups,trans:{type:'wipe',dur:.5}},
    {id:'fade',a:T3,b:T4,draw:fade,trans:{type:'flood',dur:.48,x:CX,y:1240}},{id:'sweet',a:T4,b:T5,draw:layers,trans:{type:'whip',dir:'up',dur:.42}},{id:'strong',a:T5,b:T5b,draw:layers},{id:'three',a:T5b,b:T6,draw:three,trans:{type:'wipe',dur:.36}},{id:'once',a:T6,b:END+1,draw:once,trans:{type:'whip',dir:'up',dur:.4}}],
  hl:{0:['خمس'],1:['ستين'],2:['لكوب'],3:['أربعين'],4:['صبّتين'],5:['أقوى'],6:['أخف']},
  events:[...HQ.map(([a],i)=>({at:Math.max(.02,a+.02),sfx:'pour',len:.3,db:-20})),...HQ.slice(1).map(([a],i)=>({at:a+.12,sfx:'pop',db:-21,pitch:.85+.09*i})),
    {at:T1+.12,sfx:'whoosh',db:-21},{at:T1+.4,sfx:'grind',len:1.3,db:-22},{at:W_(1,'عشرين'),sfx:'pop',db:-20},{at:T1b+.14,sfx:'whoosh',db:-21},{at:W_(1,'وثلاثميه',.12),sfx:'glass',db:-23},...PT.map(([a],i)=>({at:a,sfx:'pour',len:.36,db:-20})),...PT.map(([,b],i)=>({at:b-.04,sfx:'tick',db:-21,pitch:.9+.06*i})),
    {at:T2+.18,sfx:'whoosh',db:-21},...ST.map((a,i)=>({at:a+.08,sfx:'glass',db:-24,pitch:.92+.05*i})),...CQ.slice(1).map(([a])=>({at:a+.03,sfx:'pour',len:.28,db:-22})),{at:W_(2,'ويذوق'),sfx:'bubble',len:.6,db:-23},
    {at:T3+.18,sfx:'whoosh',db:-21},{at:T3+.7,sfx:'bubble',len:.7,db:-24},{at:S4[0]+.08,sfx:'glass',db:-23},{at:W_(3,'اربعين'),sfx:'pop',db:-19},{at:S4[1]+.08,sfx:'glass',db:-23,pitch:1.05},{at:S4[2]+.08,sfx:'glass',db:-24,pitch:1.1},{at:S4[3]+.08,sfx:'glass',db:-24,pitch:1.15},
    {at:T4+.16,sfx:'whip',db:-21},{at:W_(4,'خصص',.1),sfx:'bubble',len:.7,db:-23},{at:W_(4,'اول',.04),sfx:'pop',db:-20,pitch:.9},{at:W_(4,'صبتين',.08),sfx:'pop',db:-20,pitch:1.05},{at:W_(4,'للحلاوه'),sfx:'tick',db:-20},{at:W_(4,'والحموضه'),sfx:'tick',db:-20,pitch:1.15},
    {at:W_(5,'الباقي'),sfx:'bubble',len:.6,db:-23},{at:W_(5,'للقوه'),sfx:'pop',db:-20,pitch:.8},{at:T5b+.14,sfx:'whoosh',db:-21},...Q3.map(([a])=>({at:a,sfx:'pour',len:.28,db:-20})),...Q3.map(([,b],i)=>({at:b-.02,sfx:'tick',db:-21,pitch:1-.08*i})),
    {at:T6+.14,sfx:'whip',db:-21},{at:W_(6,'صبيت',.04),sfx:'pour',len:END-W_(6,'صبيت')+.2,db:-21},{at:W_(6,'وحده',.04),sfx:'pop',db:-19},{at:W_(6,'اخف'),sfx:'tick',db:-20}]});
