// كل يوم بطعم؟ ناظر سطح البن — trial-2026-12-27-1
// كل التوقيت من الصوت (LINE/WORD). «ثانيتين» و«٧ ثواني» و٤:٢٨ و٥:١٨ من تجربة شخص واحد، والفرق للتقطيرة كلها.
const W_=(i,w,d=0,n=0)=>WORD(i,w,n)+d,S0=i=>LINE(i).s;
// بدايات اللقطات في السكتات: 0 هوك،1 الموية ما تتساوى،2 القناة،3 النكهة،4 الكوب،5 السطح والحفرة،6 القناة تتفكك،7 اللفّة،8 نفس اللفّة،9 الناعم،10 التجربة
const K=[0,S0(1)-.14,S0(2)-.13,S0(3)-.13,S0(4)-.13,S0(5)-.16,S0(7)-.16,W_(7,'لف',-.22),S0(8)-.12,S0(9)-.14,S0(10)-.1];
const WET='#FFD7A0',FINE='#FFAE58';
const cam=(c,y,z,fn)=>camera(c,{y,z},c=>fn(c,y+(SIZE.y+20-H/2)/z)); // py = مكان كبسولة النص داخل اللقطة، عشان الصبة تنزل من تحتها
const zoom=(lt,d,a,b)=>lerp(a,b,ioS(P(lt,0,d)));

// ===== قمع يلف حول محوره وهو واقف: الحبيبات والموية تدور، والقمع ما يميل =====
function spinDripper(c,x,y,s,ang,o={}){const {level=.5,bed=.42,t=0,sp=0,fines=0,grain=9}=o;{const b=CONE.bot-14,yb=lerp(b,CONE.top+20,bed),lv=lerp(yb,CONE.top+14,level);dripper(c,x,y,s,{level:(b-lv)/(b-CONE.top-14),bed:0,t,ribs:false});}
  at(c,x,y,s,0,c=>{const {top,bot}=CONE,yb=lerp(bot-14,top+20,bed),lv=lerp(yb,top+14,level);
    c.save();c.beginPath();poly(c,[[-coneW(top),top],[coneW(top),top],[coneW(bot)-4,bot-6],[-coneW(bot)+4,bot-6]]);c.clip();
    for(let i=0;i<14;i++){const a=i/14*TAU+ang,k=Math.cos(a);if(k<.05)continue;const f=yy=>coneW(yy)*.9*Math.sin(a);c.globalAlpha=.75*k;c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(f(top+16),top+16);c.lineTo(f(lv-12),Math.max(top+16,lv-12));c.stroke();}
    if(level>.02)for(let i=0;i<22;i++){const a=rnd(i*2.9)*TAU+ang*1.15,k=Math.cos(a);if(k<.05)continue;const yy=lerp(lv+16,yb-6,rnd(i*5.3)),w=coneW(yy)*.93,L=.12+.34*sp;c.globalAlpha=k*(.3+.5*sp);c.strokeStyle='#FFD9A8';c.lineWidth=4;c.lineCap='round';c.beginPath();for(let j=0;j<=6;j++){const q=a-L*j/6;c[j?'lineTo':'moveTo'](w*Math.sin(q),yy);}c.stroke();}
    c.globalAlpha=1;c.fillStyle='#2B0A00';c.fillRect(-240,yb+4,480,400);let n=0;
    for(let yy=yb+8;yy<bot;yy+=grain*1.45){const w=coneW(yy),m=Math.max(6,Math.round(w*TAU/(grain*2)));for(let j=0;j<m;j++){n++;const a=(j+.6*rnd(n))/m*TAU+ang,k=Math.cos(a);if(k<=.08)continue;const r=grain*(.55+.6*rnd(n*1.3));c.fillStyle=mixC('#4A1400','#C4641F',rnd(n*3.3)*.8);c.globalAlpha=.35+.65*k;c.beginPath();c.ellipse(w*Math.sin(a),yy+grain*(rnd(n*2.3)-.5),r*Math.sqrt(k),r*.8,0,0,TAU);c.fill();}}
    if(fines>0)for(let i=0;i<130*fines;i++){const u=rnd(i*1.9),yy=lerp(bot-10,yb+70,u*u),w=coneW(yy)-5,sd=rnd(i*7.7)<.5?-1:1;c.globalAlpha=.95;c.fillStyle=mixC('#FFC27A','#F08A2A',rnd(i*6.1));c.beginPath();c.arc(sd*w*rnd(i*3.1),yy,3+2.8*rnd(i*8.3),0,TAU);c.fill();}
    if(o.lanes)o.lanes(c,yb);c.restore();});}
// خيوط الموية داخل البن (إحداثيات القمع): u=0 موزعة، u=1 أغلبها في طريق واحد
const laneX=k=>60*Math.sin(Math.PI*Math.min(1,.22+.78*k));
function lanes(c,t,yb,{u=0,go=1,a=1,hot=0}){if(a<=0)return;const y1=162,wb=coneW(yb),pt=(i,k)=>{const y=lerp(yb+4,y1,k),ev=i*.21*(coneW(y)-6)*1.02,stay=i===-4||i===-2||i===4,g=stay?0:ioS(k/.42)*u;return [lerp(ev,laneX(k)+i*3.2,g),y];};
  const line=(i,b,w,col,al)=>{c.globalAlpha=al*a;c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(let j=0;j<=24;j++){const p=pt(i,b*j/24);c[j?'lineTo':'moveTo'](...p);}c.stroke();};c.save();c.lineCap='round';c.lineJoin='round';
  if(u>.02){c.save();c.shadowColor=C.orange;c.shadowBlur=24*SC*(.5+hot);c.globalAlpha=a*u;c.strokeStyle=C.orange;c.lineWidth=(16+16*hot)*u;c.beginPath();for(let j=0;j<=20;j++){const k=lerp(.3,go,j/20);c[j?'lineTo':'moveTo'](laneX(k),lerp(yb+4,y1,k));}if(go>.32)c.stroke();c.restore();}
  for(let i=-4;i<=4;i++){const stay=i===-4||i===-2||i===4;line(i,go,stay?lerp(6,3.5,u):6,WET,stay?lerp(.85,.6,u):.85);}
  for(let i=0;i<34;i++){const l=i%9-4,stay=l===-4||l===-2||l===4,k=(t*(stay?lerp(.8,.35,u):lerp(.8,1.25,u))*.9+rnd(i*3.9))%1;if(k>go)continue;const p=pt(l,k);c.globalAlpha=a;c.fillStyle='#FFFFFF';c.beginPath();c.arc(p[0],p[1],5.5,0,TAU);c.fill();}c.restore();}
// سهم اللفّة: حلقة حول القمع. back الجزء اللي ورا، وfront اللي قدام
function orbit(c,x,y,rx,ry,p1,len,side,a=1,lw=14){if(a<=.02||len<=.05)return;c.save();c.globalAlpha*=a;const pt=p=>[x+rx*Math.sin(p),y+ry*Math.cos(p)],n=70;c.lineCap='round';c.lineJoin='round';c.strokeStyle=C.orange;
  for(let i=0;i<n;i++){const q=p1-len*(i/n),q2=p1-len*((i+1)/n);if((Math.cos((q+q2)/2)>0?'front':'back')!==side)continue;c.lineWidth=lw*(1-.86*i/n);c.beginPath();c.moveTo(...pt(q));c.lineTo(...pt(q2));c.stroke();}
  if((Math.cos(p1)>0?'front':'back')===side){const [hx,hy]=pt(p1+.06),dx=rx*Math.cos(p1),dy=-ry*Math.sin(p1),A=Math.atan2(dy,dx),h=lw*2.6;c.lineWidth=lw;c.beginPath();c.moveTo(hx-h*Math.cos(A-.62),hy-h*Math.sin(A-.62));c.lineTo(hx,hy);c.lineTo(hx-h*Math.cos(A+.62),hy-h*Math.sin(A+.62));c.stroke();}c.restore();}

// ===== القمع بزاوية: th=زاوية الكاميرا (٢٤° من قدام ← ٩٠° من فوق بالضبط). lift يرفع الفلتر من القمع =====
function cone3(c,x,y,R,th,t,o={}){const {water=0,hole=0,flow=0,rest=0,lift=0,ang=0}=o,s=Math.sin(th),q=Math.max(0,Math.cos(th)),D=1.4*R,rp=.93*R,rb=.72*R,zOf=r=>(rp-r)/(.76*R)*D,zb=zOf(rb),Y=z=>y+z*q;
  const E=(c,z,r)=>c.ellipse(x,Y(z),r,r*s,0,0,TAU);
  const hull=(c,z1,r1,z2,r2)=>{const d=(z2-z1)*q/s,f=d>r1-r2?Math.acos((r1-r2)/d):0,n=40,p=(z,r,a)=>[x+r*Math.sin(a),Y(z)+r*Math.cos(a)*s];if(!f){E(c,z1,r1);return;}for(let i=0;i<=n;i++)c[i?'lineTo':'moveTo'](...p(z1,r1,lerp(f,TAU-f,i/n)));for(let i=0;i<=n;i++)c.lineTo(...p(z2,r2,lerp(-f,f,i/n)));c.closePath();};
  if(q>.02){glass(c,c=>hull(c,D-6,.52*R,D+26,.52*R),{box:[x-.52*R,Y(D)-.52*R*s,1.04*R,1.04*R*s+26],tint:OR(.88),hi:.3,shadow:.5});glass(c,c=>hull(c,D+20,.13*R,D+66,.11*R),{box:[x-.13*R,Y(D),.26*R,80],tint:OR(.8),hi:.2,shadow:.1});}
  const paper=c=>{c.fillStyle='#F6E6CB';c.beginPath();hull(c,-lift,rp,D-8-lift,.17*R);c.fill();if(q>.02){const g=c.createLinearGradient(0,Y(zb-lift-20),0,Y(D));g.addColorStop(0,'rgba(120,52,14,0)');g.addColorStop(.16,'rgba(120,52,14,.62)');g.addColorStop(1,'rgba(74,22,4,.9)');c.fillStyle=g;c.beginPath();hull(c,-lift,rp,D-8-lift,.17*R);c.fill();}};
  if(q>.02)paper(c);
  glass(c,c=>hull(c,0,R,D,.21*R),{box:[x-R,y-R*s,2*R,2*R*s+D*q],tint:OR(lerp(.3,.62,ioS(P(th,.9,1.5)))),hi:.36,lw:6,edge:1.3,shadow:.6,noBlur:q>.02});
  if(q>.02)for(let i=-3;i<=3;i++){if(!i)continue;const a=i*.36;c.strokeStyle=WH(.5*q);c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(x+R*Math.sin(a),Y(20)+R*Math.cos(a)*s);c.lineTo(x+.3*R*Math.sin(a),Y(D*.9)+.3*R*Math.cos(a)*s);c.stroke();}
  c.save();c.beginPath();c.rect(x-2*R,y-3*R,4*R,3*R);E(c,0,R);c.clip(); // اللي فوق حافة القمع الأمامية
  if(q>.02){c.strokeStyle=OR(.9*(1-P(th,1.2,1.5)));c.lineWidth=R*.035;c.beginPath();c.ellipse(x,y,R*.985,R*.985*s,0,Math.PI,TAU);c.stroke();}
  if(lift>1)paper(c);
  c.save();c.beginPath();E(c,-lift,rp);c.clip();const g=c.createRadialGradient(0,0,rb*.9,0,0,rp);g.addColorStop(0,'#D9A873');g.addColorStop(.4,'#F3DDBB');g.addColorStop(1,'#FFFBF0');c.save();c.translate(x,Y(-lift)+.5*zb*q);c.scale(1,s);c.fillStyle=g;c.fillRect(-2*R,-3*R,4*R,6*R);c.restore();
  const p3=(r,a)=>[x+r*Math.cos(a),Y(zOf(r)-lift)+r*Math.sin(a)*s];c.lineCap='round';for(let i=0;i<48;i++){const a=i/48*TAU+ang,big=i%12===0;c.strokeStyle=CR(big?.55:.2);c.lineWidth=big?R*.018:R*.008;c.beginPath();c.moveTo(...p3(rb,a));c.lineTo(...p3(.92*R,a));c.stroke();}
  for(let i=0;i<90;i++){const a=rnd(i*3.7)*TAU+ang,r=lerp(rb,R*.86,rnd(i*1.7)**2);c.fillStyle='rgba(74,20,0,.75)';c.beginPath();c.arc(...p3(r,a),R*.009*(1+rnd(i)),0,TAU);c.fill();}
  c.translate(x,Y(zb-lift));c.scale(1,s);bedTop(c,rb,R,t,{water,hole,flow,rest,ang});c.restore();c.strokeStyle='rgba(150,88,40,.7)';c.lineWidth=3.5;c.beginPath();E(c,-lift,rp);c.stroke();
  c.restore();
  if(q>.02){c.save();c.globalAlpha*=1-P(th,1.2,1.5);c.strokeStyle=OR(.95);c.lineWidth=R*.04;c.lineCap='round';c.beginPath();c.ellipse(x,y,R*.985,R*.985*s,0,0,Math.PI);c.stroke();c.restore();}}
// سطح البن (المركز 0,0)
function bedTop(c,rb,r,t,{water=0,hole=0,flow=0,rest=0,ang=0}){const rh=r*.17;c.save();c.beginPath();c.arc(0,0,rb,0,TAU);c.clip();c.fillStyle='#2B0A00';c.fillRect(-rb,-rb,2*rb,2*rb);
  const st=r*.034;let n=0;for(let p=st*.5;p<rb+st;p+=st*1.35){const m=Math.max(4,Math.round(TAU*p/(st*1.7)));for(let j=0;j<m;j++){n++;const a=(j+.7*rnd(n))/m*TAU+ang,q=st*(.5+.5*rnd(n*1.7)),pp=p+st*(rnd(n*2.9)-.5);c.fillStyle=mixC('#4A1400','#C4641F',rnd(n*3.3)*.85);c.beginPath();c.ellipse(pp*Math.cos(a),pp*Math.sin(a),q,q*.78,a,0,TAU);c.fill();}}
  const g=c.createRadialGradient(0,0,rb*.6,0,0,rb);g.addColorStop(0,'rgba(20,5,0,0)');g.addColorStop(1,'rgba(20,5,0,.5)');c.fillStyle=g;c.fillRect(-rb,-rb,2*rb,2*rb);
  if(hole>0){const R=rh*oB(hole),N=11,V=(i,k)=>{const a=i/N*TAU,q=R*k*(.86+.26*rnd((i%N)*5.7+2));return [q*Math.cos(a),q*Math.sin(a)];},bl=(c,k)=>{for(let i=0;i<=N;i++){const A=V(i,k),B=V(i+1,k),m=[(A[0]+B[0])/2,(A[1]+B[1])/2];i?c.quadraticCurveTo(...A,...m):c.moveTo(...m);}c.closePath();};
    c.lineJoin='round';glowFill(c,c=>bl(c,1.24+.04*Math.sin(t*5)),rgba(C.orange,.95),46+14*Math.sin(t*5));const h=c.createRadialGradient(0,R*.2,R*.1,0,0,R);h.addColorStop(0,'#050100');h.addColorStop(.75,'#1A0500');h.addColorStop(1,'#4A1200');c.fillStyle=h;c.beginPath();bl(c,1);c.fill();}
  if(rest>0)for(let i=0;i<9;i++){const a=i/9*TAU+.3,p=rb*(.7+.16*rnd(i*4.3)),k=(t*.45+rnd(i*3.1))%1;c.globalAlpha=rest*(1-k);c.strokeStyle='#FFDCAE';c.lineWidth=r*.012;c.beginPath();c.arc(p*Math.cos(a),p*Math.sin(a),r*(.018+.07*k),0,TAU);c.stroke();c.globalAlpha=rest;c.fillStyle='#FFDCAE';c.beginPath();c.arc(p*Math.cos(a),p*Math.sin(a),r*.016,0,TAU);c.fill();}
  if(flow>0)for(let i=0;i<30;i++){const k=(t*(.75+.3*rnd(i*2.2))+rnd(i*9.1))%1,a=i/30*TAU+.12*Math.sin(i*4),p=lerp(rb*lerp(.96,.56,rest),rh*.72,k*k),L=r*(.05+.1*k);c.strokeStyle='#FFDCAE';c.globalAlpha=flow*Math.sin(Math.PI*Math.min(1,k*1.02))*.95;c.lineWidth=r*.02;c.beginPath();c.moveTo(p*Math.cos(a),p*Math.sin(a));c.lineTo((p+L)*Math.cos(a),(p+L)*Math.sin(a));c.stroke();}
  c.globalAlpha=1;
  if(water>0){c.fillStyle=`rgba(214,122,52,${.85*water})`;c.beginPath();c.arc(0,0,rb,0,TAU);c.fill();c.strokeStyle='#FFE2BC';c.lineWidth=r*.013;for(let i=0;i<4;i++){const k=(t*.5+i/4)%1;c.globalAlpha=water*.55*(1-k);c.beginPath();c.arc(0,0,rb*k,0,TAU);c.stroke();}c.globalAlpha=1;}
  c.restore();}

// ===== بين الحبيبات: open=1 قناة مفتوحة في المنتصف، spread=1 الموية متوزعة على الكل. لون الحبيبات ثابت (كلها توصلها موية) =====
const grainPath=(c,x,y,r,id)=>{for(let k=0;k<8;k++){const a=k/8*TAU+rnd(id),q=r*(.84+.24*rnd(id*9+k));c[k?'lineTo':'moveTo'](x+q*Math.cos(a),y+q*Math.sin(a));}c.closePath();};
const chX=y=>CX+16*Math.sin(y*.013);
function macro(c,t,o={}){const {open=1,spread=0,rush=0,mark=0,x=160,y=690,w=760,h=716}=o;
  glass(c,c=>c.roundRect(x-14,y-14,w+28,h+28,84),{box:[x,y,w,h],tint:OR(.34),hi:.34,lw:6,edge:1.3,shadow:.6});
  c.save();rr(c,x,y,w,h,70);c.clip();c.fillStyle='#F3D3A6';c.fillRect(x,y,w,h);
  const st=78;if(open>.02){const g=c.createLinearGradient(CX-120,0,CX+120,0);g.addColorStop(0,'rgba(254,104,1,0)');g.addColorStop(.3,rgba('#F08A2A',.9*open));g.addColorStop(.5,rgba(mixC('#F0A048','#FE8A2A',rush),open));g.addColorStop(.7,rgba('#F08A2A',.9*open));g.addColorStop(1,'rgba(254,104,1,0)');c.fillStyle=g;c.fillRect(CX-120,y,240,h);}
  let id=0;for(let row=0;row*st*.88<h+st;row++){const yy=y+10+row*st*.88,odd=row%2;for(let k=odd?0:1;k<=6;k++)for(const sd of (odd&&k===0?[1]:[-1,1])){id++;const bx=(odd?k*st:(k-.5)*st)*sd,plug=odd&&k===0;let gx=chX(yy)*open+CX*(1-open)+bx+sd*open*(plug?0:(odd?30:46)*Math.exp(-Math.pow(bx/190,2))),gy=yy+9*(rnd(id)-.5)+2.2*Math.sin(t*3+id),r=st*.5*(.88+.2*rnd(id*1.9)),a=1;
      if(plug){const e=cl(1-open*1.25);if(e<=0)continue;gy-=(1-ioC(e))*120;a=e;}
      c.globalAlpha=a;c.fillStyle=mixC('#7A3A14','#4A1604',rnd(id*2.7));c.beginPath();grainPath(c,gx,gy,r,id);c.fill();c.strokeStyle=WH(.16);c.lineWidth=3;c.stroke();c.fillStyle=WH(.1);c.beginPath();c.ellipse(gx-r*.3,gy-r*.34,r*.32,r*.18,-.6,0,TAU);c.fill();}}
  c.globalAlpha=1;c.lineCap='round';
  for(let i=0;i<72;i++){const keep=i%6===0,v=lerp(lerp(1.0,1.5,rush),.5,spread)*(.8+.4*rnd(i*3)),lane=x+30+(w-60)*((i*.618)%1),e=keep?1:ioS(cl(spread*1.6-.6*rnd(i*2.1))),k=keep?(t*.3+rnd(i*7.3))%1:(t*(.8+.4*rnd(i*3))*lerp(.95,1.35,rush*(1-e))+rnd(i*7.3))%1,yy=lerp(y-60,y+h+60,k),tx=chX(yy)+(rnd(i*5)-.5)*78,px=lerp(tx,lane+20*Math.sin(yy*.021+i*1.7)*(keep?.5:1),e),L=lerp(64,44,e);c.globalAlpha=.97;c.strokeStyle=i%3?'#FFE4BD':'#FFFFFF';c.lineWidth=lerp(7,10,e);c.beginPath();c.moveTo(px,yy-L);c.lineTo(px,yy);c.stroke();}
  if(mark>0)[-1,1].forEach(sd=>{c.save();c.globalAlpha=1;c.strokeStyle=C.orange;c.shadowColor=C.orange;c.shadowBlur=(26+10*Math.sin(t*6))*SC;c.lineWidth=13;c.beginPath();for(let j=0;j<=30;j++){const yy=lerp(y-10,y-10+(h+20)*mark,j/30);c[j?'lineTo':'moveTo'](chX(yy)+sd*66,yy);}c.stroke();c.restore();});
  c.restore();}

// ١) الهوك: كيس واحد وكوبين، نفس البن وكل كوب لون
function hook(c,t,lt){const d=K[1],pw=ioS(P(t,W_(0,'بطعم',-.1),W_(0,'بطعم',.35))),fl=lerp(.42,.76,oC(P(t,-.1,1.6))),df=lerp(.7,1,ioS(P(t,.1,1.3)));backdrop(c,t);
  camera(c,{y:lerp(1000,1014,P(lt,0,d)),z:zoom(lt,d+.4,1,1.05)},c=>{snap(c);sack(c,CX,815,1.05,{txt:'بُن'});
    for(let i=0;i<10;i++){const sd=i%2?1:-1,k=(t*.8+Math.floor(i/2)/5)%1,x=CX+sd*lerp(56,236,k),y=lerp(690,1090,k)-110*Math.sin(Math.PI*Math.pow(k,.8)),e=cl(k*7)*cl((1-k)*8);if(e>0)bean(c,x,y,.17*e,{rot:sd*(k*5+i),roast:.62});}
    snap(c);[[-1,'#B0601E','#F0A95A'],[1,'#1E0500','#54190A']].forEach(([sd,col,hi])=>cup(c,CX+sd*228,1200,.86+.05*pw,{fill:fl,t:t+sd,col:mixC('#4E1A04',col,df),hi:mixC('#A8430A',hi,df),steam:.9*P(t,-.3,.6)}));});}
// ٢) القمع: الموية تنزل موزعة، وأغلبها يميل لجهة وحدة
function uneven(c,t,lt){const d=K[2]-K[1],go=ioS(P(t,K[1]+.05,W_(1,'المويه',.2))),u=ioS(P(t,W_(1,'ما تمر'.split(' ')[1],-.25),W_(1,'كله',.1))),hot=ioS(P(t,W_(1,'بالتساوي',-.1),W_(1,'بالتساوي',.4)));backdrop(c,t);
  cam(c,lerp(1000,1012,ioS(P(lt,0,d))),zoom(lt,d+.5,1,1.07),(c,py)=>{snap(c);const s=1.5,cy=985,bed=.74,yb=lerp(156,-170,bed);dripper(c,CX,cy,s,{level:.82+.02*Math.sin(t*2),bed,t,grain:9});pour(c,CX,py,cy+s*(-150),t,{on:1,w:17,ripple:90});
    at(c,CX,cy,s,0,c=>{c.save();c.beginPath();poly(c,[[-coneW(yb)+4,yb],[coneW(yb)-4,yb],[24,164],[-24,164]]);c.clip();lanes(c,t,yb,{u,go,hot});c.restore();});
    drips(c,CX,1350,1480,t,{n:3,r:13,rate:1.8,a:P(go,.9,1)});});}
// ٣) بين الحبيبات: تدوّر، تلقى أسهل طريق، وأغلبها يمشي منه
function channel(c,t,lt){const d=K[3]-K[2],op=ioS(P(t,W_(2,'طريق',-.1),W_(2,'لقته',.35)));backdrop(c,t);
  camera(c,{y:lerp(984,978,P(lt,0,d)),z:zoom(lt,d+.5,.97,1.03)},c=>{snap(c);macro(c,t,{open:lerp(.12,1,op),spread:1-op,rush:ioS(P(t,W_(2,'مشت'),W_(2,'اكثر',.3))),mark:ioS(P(t,W_(2,'القناه',-.15),W_(2,'القناه',.4)))});});}
// ٤) نكهة الحبيبات: اللي على الطريق تفضى، والبعيدة توصلها موية أقل فيطلع منها أقل
const BIG=[];for(let r=0;r<5;r++)[[-1,1],[1,1],[-1,2],[1,2]].forEach(([sd,k])=>BIG.push({x:CX+sd*(k===1?152:310),y:(k===1?742:662)+r*166,sd,k,id:BIG.length+1}));
const DOTS=[0,1,2,3,4,5,6].map(p=>p<6?[44*Math.cos(p/6*TAU),44*Math.sin(p/6*TAU)]:[0,0]);
function flavor(c,t,lt){const d=K[4]-K[3],a=W_(3,'ينسحب',-.15),b=W_(3,'زياده',.55),f0=W_(3,'ممكن',-.05);backdrop(c,t);
  camera(c,{y:lerp(990,1000,P(lt,0,d)),z:zoom(lt,d+.5,.98,1.03)},c=>{snap(c);const X=140,Y=684,WW=800,HH=690;glass(c,c=>c.roundRect(X-14,Y-14,WW+28,HH+28,84),{box:[X,Y,WW,HH],tint:OR(.34),hi:.34,lw:6,edge:1.3,shadow:.6});
    c.save();rr(c,X,Y,WW,HH,70);c.clip();c.fillStyle='#FBE8CB';c.fillRect(X,Y,WW,HH);const g=c.createLinearGradient(CX-100,0,CX+100,0);g.addColorStop(0,'rgba(240,138,42,0)');g.addColorStop(.5,'rgba(240,138,42,.8)');g.addColorStop(1,'rgba(240,138,42,0)');c.fillStyle=g;c.fillRect(CX-100,Y,200,HH);c.lineCap='round';
    for(let i=0;i<26;i++){const k=(t*(.95+.4*rnd(i))+rnd(i*7.3))%1,yy=lerp(Y-60,Y+HH+60,k),x=chX(yy)+(rnd(i*5)-.5)*70;c.globalAlpha=.9;c.strokeStyle=i%3?'#E8862E':'#FFFFFF';c.lineWidth=8;c.beginPath();c.moveTo(x,yy-60);c.lineTo(x,yy);c.stroke();}
    for(let i=0;i<10;i++){const sd=i%2?1:-1,k=(t*.26+rnd(i*3.3))%1,yy=lerp(Y-40,Y+HH+40,k);c.globalAlpha=.8;c.strokeStyle='#E8862E';c.lineWidth=6;c.beginPath();c.moveTo(CX+sd*(231+6*Math.sin(yy*.03+i)),yy-26);c.lineTo(CX+sd*(231+6*Math.sin(yy*.03+i)),yy);c.stroke();}c.globalAlpha=1;
    BIG.forEach(G=>{const near=G.k===1,x=G.x+3*Math.sin(t*2+G.id),y=G.y+3*Math.cos(t*1.7+G.id*2);c.save();c.shadowColor='rgba(90,40,10,.35)';c.shadowBlur=16*SC;c.fillStyle='#7A3A14';c.beginPath();grainPath(c,x,y,78,G.id);c.fill();c.restore();DOTS.forEach(([dx,dy])=>{c.fillStyle='#4E1C06';c.beginPath();c.arc(x+dx,y+dy,16,0,TAU);c.fill();});});
    BIG.forEach(G=>{const near=G.k===1,x=G.x+3*Math.sin(t*2+G.id),y=G.y+3*Math.cos(t*1.7+G.id*2);DOTS.forEach(([dx,dy],p)=>{const o=.35*rnd(G.id*2.3),q=near?P(t,lerp(a,b,.13*p*.9+.12*o),lerp(a,b,.13*p*.9+.12*o)+.8):((p===(G.sd<0?0:3)||(p===1&&G.id%2))?P(t,f0+(p===1?.55:0)+o*.4,f0+(p===1?.55:0)+o*.4+1.3):0);if(q>=1)return;
      const m=ioS(P(q,0,.5)),dn=P(q,.45,1),gx=lerp(x+dx,near?CX+G.sd*14:CX+G.sd*231,m),gy=lerp(y+dy,y+dy+30,m)+dn*dn*(near?420:190);c.globalAlpha=1-P(q,.85,1);c.fillStyle='#FFAE3C';c.beginPath();c.arc(gx,gy,13,0,TAU);c.fill();c.globalAlpha=1;});});c.restore();
    label(c,'أكثر',CX,1452,{a:oC(P(t,W_(3,'زياده',-.05),W_(3,'زياده',.3))),size:52,col:'orange'});[-1,1].forEach(sd=>label(c,'أقل',CX+sd*300,1452,{a:oC(P(t,W_(3,'ياخذ',-.1),W_(3,'ياخذ',.25))),size:52}));});}
// ٥) من نفس طبقة البن: الأطراف تنزل فاتح، والقناة تنزل غامق، وكلهم في كوب واحد
function oneCup(c,t,lt){const d=K[5]-K[4],ha=P(t,W_(4,'حموضه',-.35),W_(4,'حموضه')),mo=P(t,W_(4,'ومراره',-.3),W_(4,'ومراره',.05)),mx=ioS(P(t,W_(4,'نفس',-.25),LINE(4).e+.3)),f=lerp(.2,.76,ioS(P(t,K[4]+.2,K[5]+.5))),s=1.42,cy=1192;backdrop(c,t);
  camera(c,{y:lerp(1012,1000,P(lt,0,d)),z:zoom(lt,d+.5,1.04,.99)},c=>{snap(c);const X=200,Y=686,WW=680,HH=196;
    cup(c,CX,cy,s,{fill:f,t,col:'#8A3C0C',hi:'#D98A3A',steam:0});
    at(c,CX,cy,s,0,c=>{c.save();c.beginPath();c.moveTo(-146,-116);c.lineTo(146,-116);c.bezierCurveTo(146,20,116,116,60,126);c.lineTo(-60,126);c.bezierCurveTo(-116,116,-146,20,-146,-116);c.clip();const yy=lerp(126,-104,f)+4;c.beginPath();c.rect(-160,yy,320,300);c.clip();let g=c.createLinearGradient(0,yy,0,126);g.addColorStop(0,'#F0A440');g.addColorStop(1,'#C46A1C');c.fillStyle=g;c.fillRect(-160,yy,320,300);
      const hw=(v,sd)=>ioS(P(t,W_(4,'ومراره'),W_(4,'ومراره',.4)))*(30+lerp(10,46,mx)+lerp(6,40,mx)*Math.sin(v*lerp(.03,.075,mx)-t*2.6+sd*.9)+7*Math.sin(v*.12+t*3+sd));if(mo>0){g=c.createLinearGradient(0,yy,0,126);g.addColorStop(0,'#5A1C04');g.addColorStop(1,'#1E0600');c.fillStyle=g;c.beginPath();for(let v=yy-10;v<=136;v+=5)c[v===yy-10?'moveTo':'lineTo'](hw(v,1),v);for(let v=136;v>=yy-10;v-=5)c.lineTo(-hw(v,-1),v);c.closePath();c.fill();
        if(mx>.05)for(let i=0;i<4;i++){const sd=i%2?1:-1,yc=lerp(yy+30,108,(i+.5)/4);c.globalAlpha=.75*mx;c.strokeStyle=i%2?'#2A0800':'#F0A440';c.lineWidth=11;c.lineCap='round';c.beginPath();for(let j=0;j<=20;j++){const x=lerp(-120,120,j/20);c[j?'lineTo':'moveTo'](x,yc+13*Math.sin(x*.045+sd*t*3+i*2));}c.stroke();}c.globalAlpha=1;}
      c.strokeStyle='rgba(255,226,184,.75)';c.lineWidth=4;c.beginPath();c.moveTo(-160,yy+1);c.lineTo(160,yy+1);c.stroke();c.strokeStyle=WH(.32);c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(-112,-60);c.quadraticCurveTo(-108,40,-66,94);c.stroke();c.restore();});
    const ys=cy+s*lerp(126,-104,f),pre=k=>P(t,K[4]+.3,K[4]+.6)*(1-k);[-1,1].forEach(sd=>{drips(c,CX+sd*148,Y+HH+20,ys,t+sd*.13,{n:2,r:11,rate:1.4,col:'#F0A440',a:pre(ha)});pour(c,CX+sd*148,Y+HH+4,ys,t+sd,{on:ha,w:20,col:'#F0A440',ripple:36});});drips(c,CX,Y+HH+20,ys,t+.3,{n:2,r:12,rate:1.4,col:'#3A0E00',a:pre(mo)});pour(c,CX,Y+HH+4,ys,t+2,{on:mo,w:30,col:'#3A0E00',ripple:44});
    snap(c);glass(c,c=>c.roundRect(X-12,Y-12,WW+24,HH+24,64),{box:[X,Y,WW,HH],tint:OR(.34),hi:.34,lw:6,edge:1.3,shadow:.6});c.save();rr(c,X,Y,WW,HH,52);c.clip();c.fillStyle='#FBE8CB';c.fillRect(X,Y,WW,HH);const g=c.createLinearGradient(CX-70,0,CX+70,0);g.addColorStop(0,'rgba(240,138,42,0)');g.addColorStop(.5,'rgba(240,138,42,.9)');g.addColorStop(1,'rgba(240,138,42,0)');c.fillStyle=g;c.fillRect(CX-70,Y,140,HH);c.lineCap='round';
    for(let i=0;i<14;i++){const k=(t*(1.3+.5*rnd(i))+rnd(i*7.3))%1,yy=lerp(Y-40,Y+HH+50,k),x=CX+(rnd(i*5)-.5)*52;c.strokeStyle=i%3?'#E8862E':'#FFFFFF';c.lineWidth=7;c.beginPath();c.moveTo(x,yy-44);c.lineTo(x,yy);c.stroke();}
    [[-1,1],[1,1],[-1,2],[1,2]].forEach(([sd,k],i)=>[0,1].forEach(r=>{const id=i+1+r*4,x=CX+sd*(k===1?104:246),y=Y+(k===1?46:56)+r*102+2*Math.sin(t*2+id);c.fillStyle='#7A3A14';c.beginPath();grainPath(c,x,y,k===1?50:62,id);c.fill();DOTS.forEach(([dx,dy],p)=>{const full=k===2&&p!==(sd<0?0:3);c.fillStyle=full?'#FFAE3C':'#4E1C06';c.beginPath();c.arc(x+dx*(k===1?.6:.76),y+dy*(k===1?.6:.76),k===1?9:11,0,TAU);c.fill();});}));c.restore();});}
// ٦) الفلتر ينرفع شوي ويرجع، الكاميرا تطلع وتناظر السطح من فوق، ثم الحفرة تنوّر والموية تروح لها
function surface(c,t,lt){const w=1-ioS(P(t,K[5]+.2,W_(5,'ما',.1))),lf=ioS(P(t,W_(5,'ترمي',-.15),W_(5,'ترمي',.3)))*(1-ioS(P(t,W_(5,'ناظر',-.3),W_(5,'ناظر',.05)))),tl=ioS(P(t,W_(5,'ناظر',-.05),W_(5,'البن',.05))),h=P(t,W_(6,'حفره',-.12),W_(6,'حفره',.35)),fw=ioS(P(t,W_(6,'المويه',-.1),W_(6,'هربت',.1))),rs=ioS(P(t,W_(6,'توزعت',-.25),W_(6,'زين',.1)));backdrop(c,t);
  const drift=.045*lt;camera(c,{y:985,z:lerp(1+.04*P(lt,0,4),1.1,ioS(P(t,W_(6,'حفره',-.2),K[6]+.6)))},c=>{snap(c);if(tl<.5)drips(c,CX,lerp(1350,1200,tl),1480,t,{n:2,r:12,rate:1.5,a:1-P(lt,.9,1.6)});cone3(c,CX,lerp(890,1055,tl),lerp(312,352,tl),lerp(.44,Math.PI/2,tl),t,{water:w,hole:h,flow:fw,rest:rs,lift:62*lf,ang:drift});});}
// ٧) جوا البن: القناة تتفكك والموية تتوزع
function loosen(c,t,lt){const d=K[7]-K[6],k=ioS(P(t,W_(7,'تساعد',-.1),W_(7,'تتوزع',.35)));backdrop(c,t);camera(c,{y:lerp(990,985,P(lt,0,d)),z:zoom(lt,d+.5,1.03,.98)},c=>{snap(c);macro(c,t,{open:1-k,spread:k,rush:1-k});});}
// ٨) الصبة توقف، ثم القمع يلف مكانه ثانيتين حقيقيتين، والخيوط داخله تتوزع
function swirl(c,t,lt){const d=K[8]-K[7],e=W_(7,'ثانيتين',.06),a=e-2,k=ioS(P(t,a-.05,e+.15)),ang=k*TAU*1.15,sp=Math.sin(Math.PI*P(t,a-.05,e+.15)),fl=1-P(t,a-.42,a-.15),el=cl((t-a)/2)*2,on=oC(P(t,a-.1,a+.3)),len=4.3*P(k,0,.45);backdrop(c,t);
  cam(c,lerp(990,1000,P(lt,0,d)),zoom(lt,d+.5,1,1.05),(c,py)=>{snap(c);orbit(c,CX,930,350,66,-1.1+ang,len,'back',on,18);snap(c);const cy=918,s=1.2;pour(c,CX,py,cy-s*120,t,{on:fl,w:17,ripple:10});spinDripper(c,CX,cy,s,ang,{level:.62-.12*P(t,a,K[8]+.4),bed:.6,t,sp,lanes:(c,yb)=>lanes(c,t,yb,{u:1-ioS(P(t,a+.3,e-.2)),go:1,hot:.6})});pour(c,CX,py,cy-s*78,t,{on:fl,w:17,ripple:80});orbit(c,CX,930,350,66,-1.1+ang,len,'front',on,18);
    snap(c);timer(c,CX,1362,122,el/2,toAr(Math.floor(el+.001))+' ث',{fs:.48,a:oC(P(t,K[7]+.25,K[7]+.6))});});}
// ساعة إيقاف بدون أرقام: k نسبة التقدم
function clock(c,x,y,r,k){const a=-Math.PI/2+TAU*k;pane(c,x-r*.15,y-r*1.2,r*.3,r*.26,8,{tint:PILL,hi:.05,edge:.3,shadow:.3});glass(c,c=>c.arc(x,y,r,0,TAU),{box:[x-r,y-r,2*r,2*r],tint:PILL,hi:.05,edge:.3,shadow:.5});c.save();c.lineCap='round';c.strokeStyle='rgba(253,248,235,.2)';c.lineWidth=r*.13;c.beginPath();c.arc(x,y,r*.82,0,TAU);c.stroke();if(k>0)glowStroke(c,r*.13,c=>{c.beginPath();c.arc(x,y,r*.82,-Math.PI/2,a);c.stroke();});
  c.strokeStyle='rgba(253,248,235,.55)';c.lineWidth=5;for(let i=0;i<12;i++){const q=i/12*TAU;c.beginPath();c.moveTo(x+r*.62*Math.cos(q),y+r*.62*Math.sin(q));c.lineTo(x+r*.68*Math.cos(q),y+r*.68*Math.sin(q));c.stroke();}c.strokeStyle=C.cream;c.lineWidth=r*.08;c.beginPath();c.moveTo(x,y);c.lineTo(x+r*.56*Math.cos(a),y+r*.56*Math.sin(a));c.stroke();c.fillStyle=C.orange;c.beginPath();c.arc(x,y,r*.1,0,TAU);c.fill();c.restore();}
// ٩) قمعين يلفون نفس اللفّة والساعتين مع بعض، ثم اليسار تختلف لفّته وتتأخر ساعته
const XS=CX+214,XL=CX-214; // القصيرة يمين، الطويلة يسار (ترتيب القراءة)
function same(c,t,lt){const d=K[9]-K[8],a=S0(8)+.16,x0=W_(8,'فاختلافها',.1),k=ioS(P(t,a,x0+.1)),ex=ioS(P(t,x0+.05,K[9]+.5)),run=P(t,a,W_(8,'تقطيرك',.25)),dv=ioS(P(t,x0+.1,W_(8,'تقطيرك',.25)));backdrop(c,t);
  camera(c,{y:lerp(988,984,P(lt,0,d)),z:zoom(lt,d+.4,1,1.04)},c=>{[[XS,0],[XL,1]].forEach(([x,L])=>{const ang=k*TAU*1.1+L*ex*TAU*1.3,sp=Math.max(Math.sin(Math.PI*P(t,a,x0+.1)),L*Math.sin(Math.PI*P(t,x0+.05,K[9]+.5))),on=oC(P(lt,.1,.5))*(L?1:1-P(t,x0,x0+.35)),len=4.1*P(k,0,.42)+L*1.2*ex;snap(c);orbit(c,x,866,184,38,-1.1+ang,len,'back',on,12+4*L*ex);spinDripper(c,x,856,.7,ang,{level:lerp(.66,L?.32:.08,run),bed:.44,t,sp,grain:11});orbit(c,x,866,184,38,-1.1+ang,len,'front',on,12+4*L*ex);
    clock(c,x,1240,128,run*(L?1-.26*dv:1)*.97);});});}
// ١٠) داخل القمع مع لفّة طويلة: الكبيرة للجدران، والناعمة تنزل على ورق الفلتر، والتنقيط يبطى
const FX={y0:700,y1:1330,w0:352,w1:60},fw=y=>lerp(FX.w0,FX.w1,(y-FX.y0)/(FX.y1-FX.y0));
const COARSE=[];for(let r=0;r<8;r++){const y=850+r*58,n=Math.max(1,Math.round(fw(y)/38));for(let i=0;i<n;i++)COARSE.push({f:n<2?.05:lerp(-.84,.84,(i+.5*(r%2)*.6+.2*rnd(r*9+i))/(n-.5)),y,id:COARSE.length+3});}
const FINES=[...Array(150).keys()].map(i=>{const u=(i+.5)/150;return {f:lerp(-.88,.88,rnd(i*3.3)),y:lerp(830,1230,rnd(i*5.9)),ty:lerp(1322,1168,Math.pow(u,.62)),tf:lerp(-.93,.93,rnd(i*8.7)),o:rnd(i*2.1),r:5.5+3.5*rnd(i*6.1)};});
function clog(c,t,lt){const d=K[10]-K[9],a=W_(9,'بس',.1),m=ioS(P(t,W_(9,'تطولها',.1),W_(9,'الناعمه',.2))),f0=W_(9,'الناعمه',.1),f1=W_(9,'وتسد',.15),jam=ioS(P(t,W_(9,'تحت'),W_(9,'الفلتر'))),ang=2.9*TAU*ioS(P(t,a-.3,K[10]+.5)),sp=Math.sin(Math.PI*P(t,a-.5,K[10]+.4));backdrop(c,t);
  camera(c,{y:lerp(1000,1050,ioS(P(t,f0-.2,f1))),z:lerp(.99,1.09,ioS(P(t,f0-.2,f1+.4)))},c=>{snap(c);const {y0,y1,w0,w1}=FX,lv=y0+78+3*Math.sin(t*4);orbit(c,CX,y0+66,404,50,-1.1+ang,4.6*P(t,a-.1,a+.7),'back',1,17);
    snap(c);glass(c,c=>poly(c,[[CX-w0-40,y0-16],[CX+w0+40,y0-16],[CX+w1+34,y1+14],[CX-w1-34,y1+14]]),{box:[CX-w0-40,y0-16,2*w0+80,y1-y0+30],tint:OR(.34),hi:.34,lw:6,edge:1.3,shadow:.6});
    c.save();c.beginPath();poly(c,[[CX-w0,y0],[CX+w0,y0],[CX+w1,y1],[CX-w1,y1]]);c.clip();c.fillStyle='#FFF3DF';c.fillRect(CX-w0,y0,2*w0,200);const g=c.createLinearGradient(0,lv,0,y1);g.addColorStop(0,'#D98A4A');g.addColorStop(.5,'#B4602A');g.addColorStop(1,'#7A3410');c.fillStyle=g;c.fillRect(CX-w0,lv,2*w0,800);c.fillStyle=WH(.5);c.beginPath();c.ellipse(CX,lv+3,fw(lv)-2,9,0,0,TAU);c.fill();c.lineCap='round';
    for(let i=0;i<26;i++){const q=rnd(i*2.9)*TAU+ang*1.1,kk=Math.cos(q);if(kk<.05)continue;const yy=lerp(lv+20,1130,rnd(i*5.3)),w=fw(yy)*.93,L=.1+.42*sp;c.globalAlpha=kk*(.2+.55*sp);c.strokeStyle='#FFE3BE';c.lineWidth=6;c.beginPath();for(let j=0;j<=6;j++){const p=q-L*j/6;c[j?'lineTo':'moveTo'](CX+w*Math.sin(p),yy);}c.stroke();}c.globalAlpha=1;
    COARSE.forEach(G=>{const sd=G.f<0?-1:1,y=G.y+6*Math.sin(t*3+G.id),r=30+9*rnd(G.id*1.7),w=fw(y)-r*.9,f=lerp(G.f,sd*lerp(.74,1,Math.pow(Math.abs(G.f),.6)),m),x=CX+w*f+10*sp*Math.sin(t*7+G.id)*(1-.5*m);c.fillStyle=mixC('#5A2208','#3A0E00',rnd(G.id*2.7));c.beginPath();grainPath(c,x,y,r,G.id);c.fill();c.strokeStyle=WH(.2);c.lineWidth=3;c.stroke();c.fillStyle=WH(.12);c.beginPath();c.ellipse(x-r*.3,y-r*.34,r*.32,r*.18,-.6,0,TAU);c.fill();});
    if(jam>0){c.save();c.globalAlpha=.85*jam;c.shadowColor=C.orange;c.shadowBlur=50*SC;c.fillStyle='rgba(254,104,1,.55)';c.beginPath();poly(c,[[CX-fw(1176),1176],[CX+fw(1176),1176],[CX+w1,y1],[CX-w1,y1]]);c.fill();c.restore();}
    FINES.forEach((G,i)=>{const q=P(t,lerp(f0,f1-.75,.25*G.o+.75*(i/150)),lerp(f0,f1-.75,.25*G.o+.75*(i/150))+.8),e=ioS(q),y=lerp(G.y+8*Math.sin(t*4+i),G.ty,e*e*.4+e*.6),x=CX+(fw(y)-8)*lerp(G.f,G.tf,e)+(1-e)*12*sp*Math.sin(t*6+i*2);c.fillStyle=mixC('#FFC98A',FINE,rnd(i*4.4));c.strokeStyle='rgba(90,30,4,.55)';c.lineWidth=2;c.beginPath();c.arc(x,y,G.r,0,TAU);c.fill();c.stroke();});c.restore();
    c.strokeStyle='rgba(255,253,247,.98)';c.lineWidth=15;c.lineJoin='round';c.lineCap='round';c.beginPath();c.moveTo(CX-w0+3,y0-10);c.lineTo(CX-w1,y1);c.lineTo(CX+w1,y1);c.lineTo(CX+w0-3,y0-10);c.stroke();
    orbit(c,CX,y0+66,404,50,-1.1+ang,4.6*P(t,a-.1,a+.7),'front',1,17);
    let ph=0;for(let x=K[9];x<t;x+=1/60)ph+=lerp(3.4,.95,ioS(P(x,f0+.3,f1)))/60;for(let i=0;i<4;i++){const n=Math.floor(ph)-i,s=ph-n;if(n<0)continue;const age=s/lerp(3.4,1.25,jam),y=y1+34+430*age*age+60*age;if(y>1500)continue;c.fillStyle=C.coffeeHi;c.globalAlpha=1-P(y,1440,1500);c.beginPath();dropPath(c,CX,y,15*cl(age*9));c.fill();c.globalAlpha=1;}
    pane(c,CX-60,y1+12,120,26,10,{tint:OR(.9),hi:.3,shadow:.3});});}
// ١١) قمعين: ٢ ث يمين و٧ ث يسار. مؤقت التقطيرة يوقف على ٤:٢٨ في اليمين، ويكمل إلى ٥:١٨ في اليسار مع آخر كلمة
const mmss=s=>{s=Math.round(s);return toAr(Math.floor(s/60))+':'+toAr(String(s%60).padStart(2,'0'));};
function test(c,t,lt){const s0=W_(10,'سكستي',.2),late=W_(10,'تقطيره',-.12),done=LINE(10).e-.14,p=P(t,K[10]+.5,late),q=P(t,late,done),nL=P(t,W_(10,'سبع',-.3),W_(10,'ثواني',.3)),nS=P(t,W_(10,'ثانيتين',-.12),W_(10,'ثانيتين',.45)),aL=oC(P(t,W_(10,'لفه',-.15),W_(10,'لفه',.2))),aS=oC(P(t,W_(10,'بدل',-.05),W_(10,'بدل',.25))),pr=P(t,K[10]+.35,K[10]+.6)*(1-P(t,s0-.25,s0));backdrop(c,t);
  cam(c,lerp(962,975,P(lt,0,END+1-K[10])),zoom(lt,END+1-K[10],1,1.07),(c,py)=>{[[XL,1],[XS,0]].forEach(([x,L])=>{snap(c);const up=ioS(P(t,K[10]+.4,s0)),gone=L?.62*p+.38*P(t,late,END+.9):p,lv=.66*up*(1-gone),ang=(L?nL*TAU*1.5+.7*P(t,W_(10,'ثواني',.3),END+1):nS*TAU*.45),sp=L?Math.sin(Math.PI*nL):Math.sin(Math.PI*nS),fl=.06+.5*(.15*up+.85*gone),run=P(t,K[10]+.7,K[10]+.95)*(L?1:1-P(t,late-.15,late+.15)),len=(L?5.2*P(nL,0,.4):3.2*P(nS,0,.7)),on=L?P(nL,0,.1)*(1-P(t,late-.3,late)):P(nS,0,.1)*(1-P(t,late-.3,late)),cy=806,s=.64;
      serverPot(c,x,1092,.62,{fill:fl,t});drips(c,x,964,1092+.62*lerp(170,-90,fl),t,{n:L?2:4,r:10,rate:L?1.5:2.3,a:run});orbit(c,x,cy+6,176,34,-1.1+ang*1.2,len,'back',on,13);spinDripper(c,x,cy,s,ang,{level:lv,bed:.44,t,sp,grain:11,fines:L?ioS(P(t,W_(10,'سبع'),late+.4)):0});pour(c,x,py,lerp(cy-10,cy-s*150*up,up),t,{on:pr,w:13,ripple:44});orbit(c,x,cy+6,176,34,-1.1+ang*1.2,len,'front',on,13);
      const w=290,h=128,yy=1294,hot=L&&q>0;if(hot)glowFill(c,c=>c.roundRect(x-w/2-5,yy-h/2-5,w+10,h+10,46),C.orange,30+12*Math.sin(t*9));pane(c,x-w/2,yy-h/2,w,h,42,{tint:PILL,hi:.05,edge:.3,shadow:.5});bigNum(c,mmss(268*p+(L?50*q:0)),x,yy+4,84,1,hot?C.orange:C.cream);
      label(c,toAr(L?Math.max(1,Math.ceil(7*nL)):Math.max(1,Math.ceil(2*nS)))+' ث',x,596,{size:58,a:L?aL:aS,col:L?'orange':'cream'});});});}

const badge=(i,d)=>({a:K[i]+d,b:Math.min(K[i+1]-.12,K[i]+d+2.6)});
window.SPONSOR=[badge(2,.6),{a:K[5]+.55,b:K[5]+3.1},badge(8,.45)];
const F=(id,i,draw,trans)=>({id,a:K[i],b:i===10?END+1:K[i+1],draw,trans});
start({
  shots:[F('hook',0,hook),F('uneven',1,uneven,{type:'whip',dir:'left',dur:.45}),F('channel',2,channel,{type:'flood',dur:.55,x:CX+90,y:1040}),F('flavor',3,flavor,{type:'whip',dir:'up',dur:.45}),F('cup',4,oneCup,{type:'flood',dur:.5,x:CX,y:1050}),F('surface',5,surface,{type:'wipe',dur:.55}),
    F('loosen',6,loosen,{type:'flood',dur:.55,x:CX,y:965}),F('swirl',7,swirl,{type:'whip',dir:'down',dur:.45}),F('same',8,same,{type:'whip',dir:'left',dur:.45}),F('clog',9,clog,{type:'flood',dur:.5,x:XL,y:830}),F('test',10,test,{type:'wipe',dur:.5})],
  hl:{0:['مختلف'],1:['بالتساوي'],2:['أسهل','القناة'],3:['زيادة','كفايته'],4:['حموضة','ومرارة'],5:['سطح'],6:['حفرة'],7:['خفيفة','ثانيتين'],8:['نفس'],9:['الناعمة','وتسد'],10:['سبع','خمسين']},
  events:[{at:.1,sfx:'pour',len:1.4,db:-22},{at:.3,sfx:'tap',db:-22},{at:.8,sfx:'tap',pitch:1.2,db:-23},{at:W_(0,'بطعم'),sfx:'pop',db:-20},
    {at:K[1]+.2,sfx:'whip',db:-18},{at:K[1]+.4,sfx:'pour',len:K[2]-K[1]-.3,db:-23},{at:W_(1,'بالتساوي'),sfx:'whoosh',pitch:.8,db:-21},
    {at:K[2]+.27,sfx:'whoosh',db:-18},{at:W_(2,'تدور'),sfx:'bubble',len:1.1,db:-24},{at:W_(2,'لقته'),sfx:'pop',db:-20},{at:W_(2,'مشت'),sfx:'pour',len:1.9,db:-20,pitch:1.2},{at:W_(2,'القناه'),sfx:'glass',db:-21},
    {at:K[3]+.22,sfx:'whip',db:-18},...[0,1,2,3,4].map(k=>({at:W_(3,'ينسحب')+k*.22,sfx:'pop',pitch:.8+k*.1,db:-22})),{at:W_(3,'ممكن'),sfx:'drip',pitch:.8,db:-21},{at:W_(3,'ياخذ'),sfx:'drip',pitch:.7,db:-20},
    {at:K[4]+.25,sfx:'whoosh',db:-19},{at:W_(4,'ممكن'),sfx:'drip',db:-22},{at:W_(4,'حموضه',-.15),sfx:'pour',len:1.7,db:-21},{at:W_(4,'ومراره',-.1),sfx:'drip',pitch:.6,db:-19},{at:W_(4,'نفس',-.1),sfx:'bubble',len:.8,db:-22},
    {at:K[5]+.27,sfx:'whoosh',db:-19},{at:K[5]+.7,sfx:'drip',db:-22},{at:W_(5,'ترمي'),sfx:'tap',db:-21},{at:W_(5,'ناظر',.05),sfx:'whoosh',pitch:.85,db:-19},{at:W_(6,'حفره'),sfx:'hit',db:-17},{at:W_(6,'المويه'),sfx:'pour',len:1.4,db:-21,pitch:.8},...[0,.4,.8].map(k=>({at:W_(6,'توزعت')+k,sfx:'drip',pitch:1.1,db:-23})),
    {at:K[6]+.27,sfx:'whoosh',db:-19},{at:W_(7,'تساعد'),sfx:'grind',len:.7,db:-25},{at:W_(7,'تتوزع'),sfx:'pour',len:.8,db:-22},
    {at:K[7]+.22,sfx:'whip',db:-18},{at:W_(7,'ثانيتين')-1.9,sfx:'whoosh',pitch:.8,db:-20},{at:W_(7,'ثانيتين')-.94,sfx:'tick',db:-19},{at:W_(7,'ثانيتين')+.06,sfx:'tick',pitch:1.2,db:-18},
    {at:K[8]+.22,sfx:'whip',db:-18},...[0,.45,.9,1.35,1.8,2.25,2.7].map(k=>({at:S0(8)+.25+k,sfx:'tick',db:-22})),{at:W_(8,'فاختلافها',.15),sfx:'whoosh',pitch:.75,db:-20},
    {at:K[9]+.25,sfx:'whoosh',db:-19},{at:W_(9,'تطولها'),sfx:'pour',len:1.6,db:-22,pitch:.8},{at:W_(9,'الناعمه'),sfx:'grind',len:1.1,db:-24},{at:W_(9,'وتسد'),sfx:'tap',pitch:.7,db:-19},
    {at:K[10]+.25,sfx:'whoosh',db:-19},{at:K[10]+.45,sfx:'pour',len:1.4,db:-22},...[0,1,2,3,4,5,6].map(k=>({at:lerp(W_(10,'سبع',-.3),W_(10,'ثواني',.3),k/7),sfx:'tick',db:-21})),{at:W_(10,'ثانيتين'),sfx:'tick',pitch:1.25,db:-20},{at:W_(10,'ثانيتين',.3),sfx:'tick',pitch:1.25,db:-20},
    {at:W_(10,'تقطيره',-.12),sfx:'tap',db:-19},{at:W_(10,'تقطيره'),sfx:'pour',len:2,db:-25},...[.15,.4,.65,.9,1.15].map(k=>({at:W_(10,'تقطيره')+k,sfx:'tick',db:-21}))]});
