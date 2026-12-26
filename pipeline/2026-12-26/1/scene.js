// قهوتك خفيفة؟ ارفع إبريقك أول — 2026-12-26-1
// كل التوقيت من الصوت (LINE/WORD/END). 30 سم حد سلامة (بدون صح ولا «أفضل»)، و5 إلى 10% تقدير.
const W_=(i,w,d=0,n=0)=>WORD(i,w,n)+d,S0=i=>LINE(i).s;
// بدايات اللقطات: 0 هوك، 1 صبّة قريبة، 2 الرفع والحفر (نفس اللقطة تكمل)، 3 الانهيار، 4 الكوبين، 5 المسطرة، 6 القطرات، 7 التقليل
const K=[0,S0(1)-.14,S0(2)-.1,S0(3)-.14,S0(4)-.12,S0(5)-.14,S0(6)-.12,S0(7)-.14];
const under=(y,z)=>y+(SIZE.y+30-H/2)/z; // مكان كبسولة النص بإحداثيات الكاميرا: الخيط ينزل من تحتها
const LIGHT=['#D8893C','#F3BC7C'],STRONG=['#3A0E00','#A8430A'],JET='#FFF0DA';

// ===== إبريق من قدام: متناظر وواقف، y مكان فتحة الصب =====
function pot(c,x,y,s,t){at(c,x,y,s,0,c=>{const body=c=>{c.moveTo(-94,-306);c.lineTo(94,-306);c.lineTo(140,-92);c.quadraticCurveTo(142,-70,120,-70);c.lineTo(-120,-70);c.quadraticCurveTo(-142,-70,-140,-92);c.closePath();};
  glass(c,body,{box:[-142,-306,284,236],tint:CR(.2),lw:6,edge:1.1,shadow:.5});
  c.save();c.beginPath();body(c);c.clip();const yy=-226+3*Math.sin(t*3),g=c.createLinearGradient(0,yy,0,-70);g.addColorStop(0,'rgba(240,180,110,.75)');g.addColorStop(1,'rgba(206,124,62,.8)');c.fillStyle=g;c.fillRect(-160,yy,320,200);c.fillStyle=WH(.6);c.fillRect(-160,yy,320,4);c.restore();
  pane(c,-108,-328,216,28,14,{tint:OR(.8),hi:.3,shadow:.3});pane(c,-20,-364,40,40,14,{tint:OR(.8),hi:.3,shadow:.2});
  glass(c,c=>{c.moveTo(-42,-176);c.quadraticCurveTo(0,-206,42,-176);c.lineTo(20,-6);c.quadraticCurveTo(0,6,-20,-6);c.closePath();},{box:[-42,-196,84,196],tint:OR(.86),hi:.4,lw:5,edge:1.2,shadow:.5});
  c.fillStyle='#5A1500';c.beginPath();c.ellipse(0,-5,17,6,0,0,TAU);c.fill();});}
// ===== ملعقة بن من الجنب، أفقية. مركز الصحن على x. h ارتفاع الكومة، dir جهة اليد =====
const heap=(w,h,open)=>c=>{c.moveTo(-w*.95,2);c.bezierCurveTo(-w*.62,-h*.5,-w*.4,-h,0,-h);c.bezierCurveTo(w*.4,-h,w*.62,-h*.5,w*.95,2);if(!open)c.closePath();};
function spoon(c,x,y,s,o={}){const {h=104,h0=104,dir=1,len=235,ghost=0,glow=0}=o,w=130,d=84;at(c,x,y,s,0,c=>{const bowl=c=>{c.moveTo(-w,0);c.bezierCurveTo(-w*.95,d*.8,-w*.5,d,0,d);c.bezierCurveTo(w*.5,d,w*.95,d*.8,w,0);c.closePath();};
  pane(c,dir>0?w-14:-w+14-len,-12,len,24,12,{tint:OR(.86),hi:.35,shadow:.4});
  if(glow>0)glowFill(c,c=>{bowl(c);heap(w,h)(c);},rgba(C.orange,.9*glow),40*glow);
  glass(c,bowl,{box:[-w,0,2*w,d],tint:OR(.5),lw:6,edge:1.2,shadow:.5});
  c.save();c.beginPath();heap(w,h)(c);c.moveTo(-w*.9,0);c.bezierCurveTo(-w*.84,d*.66,-w*.45,d*.84,0,d*.84);c.bezierCurveTo(w*.45,d*.84,w*.84,d*.66,w*.9,0);c.closePath();c.clip();c.fillStyle='#2B0A00';c.fillRect(-w,-h0-20,2*w,h0+d+20);grounds(c,-w,-h0-14,2*w,h0+d+14,17,{density:1.25});c.restore();
  c.strokeStyle=OR(.9);c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(-w,0);c.bezierCurveTo(-w*.95,d*.8,-w*.5,d,0,d);c.bezierCurveTo(w*.5,d,w*.95,d*.8,w,0);c.stroke();
  if(ghost>0){c.save();c.globalAlpha*=ghost;c.strokeStyle=C.orange;c.lineWidth=5;c.setLineDash([14,12]);c.beginPath();heap(w,h0+4,true)(c);c.stroke();c.restore();}});}

// ===== مقطع القمع: سطح البن دالة، فالحفرة والانهيار والتقليب كلها من نفس الشكل =====
// pit عمق الحفرة، fall انهيار الجوانب (الحفرة تتوسع وتضحل)، stir اهتزاز السطح، circ حبيبات تطلع وتدور، dark غمقان الموية، slide حبيبات تنزلق للحفرة
function sect(c,x,y,s,t,o={}){const {pit=0,fall=0,stir=0,circ=0,dark=0,slide=0,bed=.62,lv=-122,grain=8,jet=null,ripple=1,arrows=0,turn=1}=o,{top,bot}=CONE,yb=lerp(156,-170,bed);
  const D=pit*lerp(138,66,fall),wp=lerp(40,96,fall),px=lerp(3.4,2,fall),rim=pit*(1-fall)*20;
  const S=X=>{const a=Math.abs(X);return yb+D*Math.exp(-Math.pow(a/wp,px))-rim*Math.exp(-Math.pow((a-wp*1.75)/(wp*.6),2));};
  dripper(c,x,y,s,{level:(156-lv)/(156-top-14),bed:0,t,ribs:false});
  at(c,x,y,s,0,c=>{const cone=c=>poly(c,[[-coneW(top)+5,top],[coneW(top)-5,top],[coneW(bot)-4,bot-7],[-coneW(bot)+4,bot-7]]);
    c.save();c.beginPath();cone(c);c.clip();
    const wt=mixC('#F2C58E','#A9571F',dark),wb=mixC('#DE9A55','#6E2C0A',dark),g=c.createLinearGradient(0,lv,0,bot);g.addColorStop(0,wt);g.addColorStop(1,wb);c.fillStyle='#FBEBD0';c.fillRect(-300,top,600,lv-top+10);c.fillStyle=g;c.beginPath();c.moveTo(-300,bot);for(let X=-300;X<=300;X+=20)c.lineTo(X,lv+3*Math.sin(t*3.1+X*.03));c.lineTo(300,bot);c.closePath();c.fill();
    c.fillStyle=WH(.55);c.beginPath();c.ellipse(0,lv+3,coneW(lv)-6,6,0,0,TAU);c.fill();
    // دوامة غامقة تنتشر في الموية
    if(dark>0)for(let i=0;i<18;i++){const sd=i%2?1:-1,k=(t*.35+rnd(i*3.3))%1,X=sd*lerp(14,coneW(lv)*.86,k),Y=lerp(S(X)-12,lv+16,Math.sin(Math.PI*.5*Math.min(1,k*1.5)));c.globalAlpha=.34*dark*Math.sin(Math.PI*k);c.fillStyle='#4A1604';c.beginPath();c.ellipse(X,Y,30+22*k,13+8*k,0,0,TAU);c.fill();}
    c.globalAlpha=1;
    // كومة البن
    c.fillStyle='#2B0A00';c.beginPath();c.moveTo(-300,bot);for(let X=-240;X<=240;X+=6)c.lineTo(X,S(X));c.lineTo(300,bot);c.closePath();c.fill();
    let n=0;for(let y0=yb+5;y0<bot;y0+=grain*1.62){const w=coneW(y0)+8;for(let X=-Math.floor(w/(grain*1.8))*grain*1.8;X<=w;X+=grain*1.8){n++;const v=(y0-yb)/(bot-yb),sx=S(X),near=Math.exp(-Math.pow(X/(wp*2.4),2))*(1-v)*stir,X1=X+grain*.7*(rnd(n*1.7)-.5)+near*5*Math.sin(t*13+n*2),Y1=sx+5+v*(bot-sx)+grain*.7*(rnd(n*2.3)-.5)-near*6*Math.abs(Math.sin(t*11+n)),r=grain*(.55+.5*rnd(n));
      c.fillStyle=mixC('#4A1400','#C4641F',rnd(n*3.3)*.85);c.beginPath();c.ellipse(X1,Y1,r,r*.8,rnd(n)*3,0,TAU);c.fill();}}
    const g1=(X,Y,r,i,a=1)=>{c.globalAlpha=a;c.fillStyle=mixC('#4A1400','#B8561A',rnd(i*3.3)*.9);c.beginPath();c.ellipse(X,Y,r,r*.8,t*2+i,0,TAU);c.fill();c.globalAlpha=1;};
    // الجوانب تنزلق للحفرة
    if(slide>0)for(let i=0;i<54;i++){const sd=i%2?1:-1,k=(t*(.75+.4*rnd(i))+rnd(i*5.7))%1,X=sd*lerp(wp*2.3,wp*.12,Math.pow(k,.8));g1(X,S(X)-4-11*rnd(i*2.2),grain*(.75+.6*rnd(i*4)),i,slide*cl(k*6)*cl((1-k)*7));}
    // تطلع جنب الخيط وترجع تنزل من برا: دورة على كل جهة
    if(circ>0)for(let i=0;i<64;i++){const sd=i%2?1:-1,q=.35+.65*rnd(i*4.1),a=-(t*(1.9+1.2*rnd(i*2.7))+rnd(i*9.3)*TAU),cy=(lv+S(wp*.8))/2+14,rx=wp*.72*q,ry=(S(wp*.4)-lv)*.52*q,X=sd*(wp*.9-rx*Math.cos(a)),Y=cy-ry*Math.sin(a);if(i/64<circ)g1(X,Math.min(Y,S(X)-3),grain*(.7+.6*rnd(i*6)),i);}
    if(jet!=null){const jb=S(0)-2;c.fillStyle=JET;c.globalAlpha=.96*jet.a;c.beginPath();c.moveTo(-jet.w/2,lv-4);for(let j=0;j<=10;j++){const Y=lerp(lv,jb,j/10);c.lineTo(-jet.w*(.5+.25*j/10)+1.6*Math.sin(Y*.09-t*17),Y);}for(let j=10;j>=0;j--){const Y=lerp(lv,jb,j/10);c.lineTo(jet.w*(.5+.25*j/10)+1.6*Math.sin(Y*.09-t*17+1),Y);}c.closePath();c.fill();c.globalAlpha=1;
      for(let i=0;i<8;i++){const k=(t*1.7+i/8)%1,sd=i%2?1:-1;c.globalAlpha=.8*jet.a*(1-k);c.strokeStyle=JET;c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(sd*(6+k*wp*.5),jb-4-k*30);c.lineTo(sd*(12+k*wp*.62),jb-10-k*44);c.stroke();}c.globalAlpha=1;}
    if(ripple>0)for(let i=0;i<3;i++){const k=(t*.9+i/3)%1;c.globalAlpha=ripple*.75*(1-k);c.strokeStyle='#FFFFFF';c.lineWidth=3.5;c.beginPath();c.ellipse(0,lv+3,12+k*(coneW(lv)-30),(12+k*90)*.12,0,0,TAU);c.stroke();}
    c.globalAlpha=1;
    if(arrows>0)[-1,1].forEach(sd=>{const cx=sd*wp*.86,cy=(lv+S(wp*.8))/2+16,rx=wp*.46,ry=(S(wp*.4)-lv)*.36,A0=-.7,AL=lerp(.4,4.1,turn),pt=a=>[cx-sd*rx*Math.cos(a),cy-ry*Math.sin(a)];c.save();c.globalAlpha=arrows;glowStroke(c,8,c=>{c.beginPath();for(let j=0;j<=26;j++)c[j?'lineTo':'moveTo'](...pt(A0+j/26*AL));c.stroke();const e=pt(A0+AL),p=pt(A0+AL-.2),an=Math.atan2(e[1]-p[1],e[0]-p[0]);c.beginPath();c.moveTo(e[0]-20*Math.cos(an-.65),e[1]-20*Math.sin(an-.65));c.lineTo(...e);c.lineTo(e[0]-20*Math.cos(an+.65),e[1]-20*Math.sin(an+.65));c.stroke();},C.orange);c.restore();});
    c.restore();
    c.strokeStyle='rgba(255,253,247,.96)';c.lineWidth=9;c.lineJoin='round';c.beginPath();c.moveTo(-coneW(top)+3,top-8);c.lineTo(-CONE.wb,bot-4);c.lineTo(CONE.wb,bot-4);c.lineTo(coneW(top)-3,top-8);c.stroke();});
  return {surf:y+s*lv,bedY:y+s*S(0)};}

// ١) الهوك: كوب خفيف، ملعقة بن تقرب وتوقف، ومع «ارفع» يجي الإبريق بدالها ويرتفع
function hook(c,t,lt){const up=W_(0,'ارفع',0),out=ioC(P(t,up,up+.3)),dn=oC(P(t,.2,.8)),pi=oC(P(t,up+.2,up+.55)),ri=ioS(P(t,W_(0,'ابريقك',.14),K[1]+.25)),pr=oC(P(t,up+.45,up+.6)),z=lerp(1,1.05,P(t,0,K[1]+.4)),y=lerp(968,975,P(t,0,K[1]));backdrop(c,t);
  camera(c,{y,z},c=>{snap(c);const cy=1200,fl=lerp(.5,.66,P(t,0,K[1]+.4)),sy=cy+1.7*lerp(126,-104,fl);
    drips(c,CX,540,sy,t+.36,{n:3,rate:1.5,r:17,col:LIGHT[0],a:1-P(t,.3,.5)});
    const tip=lerp(lerp(420,930,pi),800,ri);
    if(pr>0)pour(c,CX,tip-8,sy,t,{on:pr,w:18,ripple:120});
    cup(c,CX,cy,1.7,{fill:fl,t,col:LIGHT[0],hi:LIGHT[1],steam:.7});
    snap(c);if(dn>0&&out<1){c.save();c.globalAlpha=1-P(out,.7,1);spoon(c,CX,lerp(lerp(370,815,dn),370,out)+5*Math.sin(t*6),1.02,{len:230});c.restore();}
    if(pi>0){c.save();c.globalAlpha=P(pi,0,.25);pot(c,CX,tip,.66,t);c.restore();}});}
// ٢+٣) لقطة وحدة تكمل: صبّة قريبة وهادية، وبعدها يرتفع الإبريق والخيط يحفر
function near(c,t){const dg=W_(2,'يحفر',-.12),rs=ioC(P(t,W_(2,'رفعت',-.12),W_(2,'رفعت',.95))),pit=ioS(P(t,dg,dg+1.15)),push=ioS(P(t,W_(2,'رفعت',.1),dg+.9)),low=ioS(P(t,K[1]+.35,W_(1,'قريب',.15)));
  const end=P(t,dg+.9,K[3]+.4),z=lerp(lerp(1,1.05,P(t,K[1],K[2])),1.24,push)+.05*end,y=lerp(960,1068,push);backdrop(c,t);
  camera(c,{y,z},c=>{snap(c);const cy=1100,tip=lerp(lerp(738,782,low),-420,rs),mv=ioS(P(t,W_(1,'تكفي',-.1),W_(1,'تكفي',.3)));
    const q=sect(c,CX,cy,1.3,t,{pit:pit+.02*Math.sin(t*4)*pit,stir:lerp(.12+.16*mv,1,pit),dark:.12*pit,jet:pit>.01?{a:P(pit,0,.2),w:15}:null,ripple:.9,circ:.22*P(pit,.6,1)});
    pour(c,CX,Math.max(tip-6,under(y,z)),q.surf+4,t,{on:P(t,K[1]-.2,K[1]+.35),w:lerp(13,21,rs),ripple:10});
    if(tip>-400){snap(c);pot(c,CX,tip,.7,t);}});}
// ٤) من داخل القمع: الجوانب تنهار، والحبيبات تطلع وتدور، والموية تغمق
function collapse(c,t,lt){const f0=W_(3,'تنهار',-.1),r0=W_(3,'ويتقلب',-.1),m0=W_(3,'فيختلط',-.1),fall=ioS(P(t,f0,f0+1.25)),circ=ioS(P(t,r0,r0+.7)),dark=.12+.88*ioS(P(t,m0-.5,m0+1.1));backdrop(c,t);const z=lerp(1,1.07,ioS(P(t,K[3],K[4]+.4))),y=lerp(985,1000,P(t,K[3],K[4]));
  camera(c,{y,z},c=>{snap(c);const q=sect(c,CX,1050,1.66,t,{pit:1-.12*Math.sin(t*3)*circ,fall,stir:lerp(.9,1.3,circ),slide:inout(t,f0-.1,r0+.5,.25,.6),circ,dark,jet:{a:1,w:12},ripple:.9,grain:7.4,arrows:inout(t,r0,m0+.5,.2,.35),turn:oC(P(t,r0,r0+.7))});pour(c,CX,under(y,z),q.surf+4,t,{w:22,ripple:10});});}
// ٥) نفس كمية البن: صبة قريبة وصبة من أعلى
function nozzle(c,x,y){pane(c,x-26,y-56,52,52,16,{tint:OR(.86),hi:.4,shadow:.4});c.fillStyle='#5A1500';c.beginPath();c.ellipse(x,y-6,15,5,0,0,TAU);c.fill();}
function gap(c,y1,y2,a,hot){if(a<=.02)return;c.save();c.globalAlpha*=a;const X=832,col=hot?C.orange:C.brown;c.strokeStyle=rgba(col,.55);c.lineWidth=4;c.setLineDash([12,10]);[y1,y2].forEach(y=>{c.beginPath();c.moveTo(CX+(y===y1?44:150),y);c.lineTo(X+92,y);c.stroke();});c.setLineDash([]);c.strokeStyle=col;c.lineWidth=hot?12:9;c.lineCap='round';c.lineJoin='round';const m=y2-y1,h=Math.min(26,m*.3);c.beginPath();c.moveTo(X,y1+12);c.lineTo(X,y2-12);[[y1+10,1],[y2-10,-1]].forEach(([y,d])=>{c.moveTo(X-h,y+d*h);c.lineTo(X,y);c.lineTo(X+h,y+d*h);});c.stroke();c.restore();}
function versus(c,t,lt){const hi=ioC(P(t,W_(4,'الصب',-.05),W_(4,'اعلي',.4))),st=ioS(P(t,W_(4,'طلع',-.1),W_(4,'اقوي',.35))),same=W_(4,'بنفس',-.08),pu=inout(t,same,same+.7,.25,.5),z=lerp(1,1.035,ioS(P(t,K[4],K[5]+.4)));backdrop(c,t);
  camera(c,{y:lerp(968,975,P(lt,0,5)),z},c=>{snap(c);const y1=862,y2=1396,f=lerp(.34,.72,P(t,K[4]+.1,W_(4,'اقوي',.2))),sf=y=>y+.8*lerp(126,-104,f),n1=758,n2=lerp(1292,1078,hi);
    pour(c,CX,n1-8,sf(y1)+2,t,{w:15,ripple:46});pour(c,CX,n2-8,sf(y2)+2,t,{w:lerp(15,20,hi),ripple:60});
    const e=oB(P(lt,.2,.75)),sp=.74*(1+.1*pu);
    cup(c,CX,y1,.8,{fill:f,t,col:LIGHT[0],hi:LIGHT[1]});cup(c,CX,y2,.8,{fill:f,t:t+1,col:mixC(LIGHT[0],STRONG[0],st),hi:mixC(LIGHT[1],STRONG[1],st),steam:.8*st});
    if(st>.4)glowStroke(c,7*P(st,.4,1),c=>{c.beginPath();c.moveTo(CX-120,y2-96);c.bezierCurveTo(CX-120,y2+16,CX-94,y2+96,CX-48,y2+104);c.lineTo(CX+48,y2+104);c.bezierCurveTo(CX+94,y2+96,CX+120,y2+16,CX+120,y2-96);c.stroke();},C.orange);
    snap(c);nozzle(c,CX,n1);nozzle(c,CX,n2);gap(c,n1,sf(y1),e,false);gap(c,n2,sf(y2),e,hi>.3);
    if(e>0){snap(c);[y1+10,y2+10].forEach(y=>spoon(c,302,y,sp*e,{dir:-1,len:86,glow:.55*pu}));}
    label(c,'نفس كمية البن',290,1150,{a:oC(P(t,same,same+.35)),size:42});});}
// ٦) المسطرة: يرتفع شوي شوي ويوقف عند الحد والخيط متصل
function ruler(c,x,y,w,h,mark,step){pane(c,x,y,w,h,26,{tint:OR(.2),hi:.5,shadow:.45});c.strokeStyle=C.brown;c.lineCap='round';for(let i=-3;;i++){const yy=mark+i*step;if(yy>y+h-16)break;if(yy<y+14)continue;const big=i%5===0;c.lineWidth=big?6:3.5;c.globalAlpha=big?.95:.6;c.beginPath();c.moveTo(x+w-10,yy);c.lineTo(x+w-10-(big?74:42),yy);c.stroke();}c.globalAlpha=1;}
function limit(c,t,lt){const a0=W_(5,'شوي',-.25),a1=W_(5,'ثلاثين',.12),k=ioS(P(t,a0,a1)),hot=oC(P(t,a1-.18,a1+.15)),pulse=hot*(1+.35*Math.sin((t-a1)*7)*Math.exp(-Math.max(0,t-a1)*.8)),z=lerp(1,1.05,ioS(P(t,K[5],K[6]+.3)));backdrop(c,t);
  camera(c,{y:lerp(985,995,P(lt,0,5)),z},c=>{snap(c);const mark=812,step=13.4,tip=lerp(1062,mark,k);ruler(c,186,700,160,424,mark,step);
    c.save();c.lineCap='round';c.strokeStyle=mixC('#C98A5A',C.orange,hot);c.lineWidth=lerp(5,10,hot);if(hot>.05){c.shadowColor=C.orange;c.shadowBlur=26*pulse*SC;}c.setLineDash(hot>.6?[]:[18,16]);c.beginPath();c.moveTo(180,mark);c.lineTo(936,mark);c.stroke();c.restore();
    snap(c);const q=sect(c,CX,1316,.86,t,{pit:.25+.7*k,stir:.4+.6*k,dark:.15+.3*k,jet:{a:1,w:18},circ:.35*k,ripple:.9,grain:10});
    pour(c,CX,tip-8,q.surf+4,t,{w:lerp(15,20,k),ripple:10});snap(c);pot(c,CX,tip,.68,t);
    label(c,'30 سم بالكثير',796,mark,{a:oC(P(t,a1-.1,a1+.25)),size:42});});}
// ٧) الخيط متصل يحفر، ثم يتقطع قطرات فتختفي الحفرة وتهدا الحبيبات
function broken(c,t,lt){const b0=W_(6,'صار',0),b1=W_(6,'قطرات',.25),br=ioS(P(t,b0,b1)),calm=ioS(P(t,b0+.25,W_(6,'يقلب',.35))),z=lerp(1.03,1.1,ioS(P(t,K[6],K[7]+.4))),y=lerp(985,1000,P(t,K[6],K[7]));backdrop(c,t);
  camera(c,{y,z},c=>{snap(c);const cy=1075,ys=under(y,z);const q=sect(c,CX,cy,1.52,t,{pit:1-calm,fall:.35*(1-calm),stir:lerp(1,.1,calm),circ:.6*(1-calm),dark:.4-.12*calm,jet:br<.98?{a:1-br,w:14}:null,ripple:lerp(.9,.55,br),grain:8});
    const cut=lerp(q.surf+4,708,br);pour(c,CX,ys,cut,t,{on:br>0?.96:1,w:lerp(21,13,br),ripple:10});
    if(br>0)for(let i=0;i<4;i++){const k=(t*1.55+i/4)%1,Y=lerp(704,q.surf-6,Math.pow(k,1.35));if(Y<cut-6)continue;c.save();c.globalAlpha=br;c.fillStyle=C.water;c.strokeStyle='#C97A38';c.lineWidth=3;c.beginPath();dropPath(c,CX,Y,17*cl(k*7+.2));c.fill();c.stroke();c.restore();}
    if(br>.5)for(let i=0;i<4;i++){const k=((t*1.55+i/4)%1);if(k>.34)continue;const u=k/.34;[-1,1].forEach(sd=>{c.globalAlpha=(1-u)*br;c.fillStyle='#E09A56';c.beginPath();c.arc(CX+sd*(14+46*u),q.surf-8-46*Math.sin(Math.PI*u),7*(1-.5*u),0,TAU);c.fill();});}c.globalAlpha=1;});}
// ٨) كذا ممكن تقلل البن شوي، والكوب بنفس لونه
function less(c,t,lt){const s0=W_(7,'كذا',-.15),n0=W_(7,'خمسه',-.15),off=ioS(P(t,s0,s0+.35)),sp=oC(P(t,s0+.2,s0+.75)),cutk=ioS(P(t,n0,n0+.7)),z=lerp(1,1.06,ioS(P(t,K[7],END+1)));backdrop(c,t);const y=lerp(960,975,P(t,K[7],END+1));
  camera(c,{y,z},c=>{snap(c);const cy=1240,fl=lerp(.46,.74,P(t,K[7],s0+.3)),sy=cy+1.6*lerp(126,-104,fl),yt=under(y,z);
    if(off<1){const a=lerp(yt,sy-20,off);pour(c,CX,a,sy,t,{w:22,ripple:120});}
    cup(c,CX,cy,1.6,{fill:fl,t,col:STRONG[0],hi:STRONG[1],steam:1});
    if(sp>.01){snap(c);const Y=lerp(330,832,sp)+5*Math.sin(t*4.4),h=lerp(118,104,cutk);spoon(c,CX,Y,1.12,{h,h0:118,len:190,ghost:P(t,n0,n0+.3)});
      for(let i=0;i<30;i++){const t0=n0+.06+rnd(i*3.1)*1.5,k=(t-t0)/.95;if(k<=0||k>=1)continue;const X=CX+(rnd(i*7.7)-.5)*150,a=Math.sin(Math.PI*Math.min(1,k*1.15+.1));c.globalAlpha=cl(a);c.fillStyle=mixC('#5A1C04','#C4641F',rnd(i*2.2));c.beginPath();c.ellipse(X+(X-CX)*.5*k,Y-106-8*rnd(i)-66*oQ(k*.7),8+4*rnd(i),7+3*rnd(i),i,0,TAU);c.fill();}c.globalAlpha=1;}
    label(c,'تقدير: 5 إلى 10% أقل',CX,588,{a:oC(P(t,n0,n0+.35)),size:46});});}

const B1=W_(2,'يحفر',.15),B2=W_(4,'فيزياء',-.1),B3=W_(6,'متصل',0);
window.SPONSOR=[{a:B1,b:Math.min(B1+2.6,K[3]-.1)},{a:B2,b:B2+2.5},{a:B3,b:B3+2.5}];
start({
  shots:[{id:'hook',a:0,b:K[1],draw:hook},{id:'near',a:K[1],b:K[2],draw:near,trans:{type:'flood',dur:.55,x:CX,y:1120}},{id:'dig',a:K[2],b:K[3],draw:near},{id:'collapse',a:K[3],b:K[4],draw:collapse,trans:{type:'flood',dur:.5,x:CX,y:1080}},
    {id:'versus',a:K[4],b:K[5],draw:versus,trans:{type:'wipe',dur:.6}},{id:'limit',a:K[5],b:K[6],draw:limit,trans:{type:'whip',dir:'up',dur:.45}},{id:'broken',a:K[6],b:K[7],draw:broken,trans:{type:'whip',dir:'down',dur:.45}},{id:'less',a:K[7],b:END+1,draw:less,trans:{type:'wipe',dur:.55}}],
  hl:{0:['خفيفة'],1:['قريب'],2:['يحفر'],3:['ويتقلب'],4:['أقوى'],5:['ثلاثين'],6:['قطرات'],7:['خمسة','إلى','عشرة','بالمية']},
  events:[{at:.12,sfx:'drip',db:-20},{at:.74,sfx:'tap',db:-22},{at:W_(0,'ارفع',-.1),sfx:'whoosh',db:-21},{at:W_(0,'ارفع',.35),sfx:'pour',len:1,db:-22},
    {at:K[1]+.2,sfx:'whoosh',db:-20},{at:K[1]+.5,sfx:'pour',len:K[2]-K[1]-.4,db:-25},{at:W_(1,'قريب'),sfx:'tick',db:-23},{at:W_(1,'تكفي'),sfx:'bubble',len:.8,db:-25},
    {at:W_(2,'رفعت'),sfx:'whoosh',db:-19},{at:W_(2,'يحفر'),sfx:'grind',len:1.2,db:-22},{at:W_(2,'يحفر',.1),sfx:'pour',len:K[3]-W_(2,'يحفر'),db:-20},
    {at:K[3]+.15,sfx:'whoosh',db:-21},{at:W_(3,'تنهار'),sfx:'grind',len:1.3,db:-20},{at:W_(3,'ويتقلب'),sfx:'bubble',len:1.6,db:-21},{at:W_(3,'فيختلط'),sfx:'pour',len:1.4,db:-23},
    {at:K[4]+.25,sfx:'glass',db:-23},{at:W_(4,'الصب'),sfx:'whoosh',db:-21},{at:W_(4,'اعلي',.2),sfx:'pour',len:1.6,db:-21},{at:W_(4,'اقوي'),sfx:'hit',db:-20},{at:W_(4,'بنفس'),sfx:'pop',db:-21},
    {at:K[5]+.2,sfx:'whip',db:-20},...[0,.4,.8,1.2,1.6].map((k,i)=>({at:W_(5,'شوي')+k,sfx:'tick',db:-24,pitch:.9+.08*i})),{at:W_(5,'ثلاثين',.1),sfx:'hit',db:-19},{at:W_(5,'السلامه'),sfx:'pour',len:.9,db:-24},
    {at:K[6]+.2,sfx:'whip',db:-20},{at:K[6]+.4,sfx:'pour',len:W_(6,'صار')-K[6]-.3,db:-21},...[0,.32,.64,.97,1.3].map(k=>({at:W_(6,'قطرات',.1)+k,sfx:'drip',db:-20,pitch:1+.1*Math.sin(k*9)})),
    {at:K[7]+.25,sfx:'whoosh',db:-21},{at:K[7]+.45,sfx:'pour',len:1.4,db:-22},{at:W_(7,'كذا',.1),sfx:'tap',db:-21},{at:W_(7,'خمسه',-.1),sfx:'pop',db:-20},{at:W_(7,'خمسه',.05),sfx:'grind',len:END-W_(7,'خمسه'),db:-25}]});
