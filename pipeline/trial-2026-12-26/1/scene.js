// كل يوم بطعم؟ ناظر سطح البن — trial-2026-12-26-1
// كل التوقيت من الصوت (LINE/WORD). «ثانيتين» و«٧ ثواني» و+٥٠ تجربة شخص واحد، والخمسين للتقطيرة كلها.
const W_=(i,w,d=0)=>WORD(i,w)+d,K=[0,...[1,2,3,4,5,7,8,9,10,11].map(i=>LINE(i).s-({9:.1}[i]||.02))],ON=i=>LINE(i).s+.24; // بدايات اللقطات في السكتة بين الجمل (5 و6 لقطة وحدة). ON = لحظة صوت أول كلمة فعلياً بعد السكتة
const NEAR='#F2A63C',DARK='#2A0800',WET='#FFD7A0';
// كاميرا + مكان كبسولة النص داخل اللقطة (عشان الصبة تنزل من تحتها مع أي زوم)
const cam=(c,y,z,fn)=>camera(c,{y,z},c=>fn(c,y+(SIZE.y+20-H/2)/z));
const zoom=(lt,d,a,b)=>lerp(a,b,ioS(P(lt,0,d)));

// ===== قمع يلف حول محوره وهو واقف: الحبيبات والموية تدور، والقمع ما يميل =====
function spinDripper(c,x,y,s,ang,o={}){const {level=.5,bed=.42,t=0,sp=0,fines=0,grain=9}=o;{const b=CONE.bot-14,yb=lerp(b,CONE.top+20,bed),lv=lerp(yb,CONE.top+14,level);dripper(c,x,y,s,{level:(b-lv)/(b-CONE.top-14),bed:0,t,ribs:false});}
  at(c,x,y,s,0,c=>{const {top,bot}=CONE,yb=lerp(bot-14,top+20,bed),lv=lerp(yb,top+14,level);
    c.save();c.beginPath();poly(c,[[-coneW(top),top],[coneW(top),top],[coneW(bot)-4,bot-6],[-coneW(bot)+4,bot-6]]);c.clip();
    for(let i=0;i<14;i++){const a=i/14*TAU+ang,k=Math.cos(a);if(k<.05)continue;const f=yy=>coneW(yy)*.9*Math.sin(a);c.globalAlpha=.75*k;c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(f(top+16),top+16);c.lineTo(f(lv-12),Math.max(top+16,lv-12));c.stroke();}
    if(level>.02)for(let i=0;i<22;i++){const a=rnd(i*2.9)*TAU+ang*1.15,k=Math.cos(a);if(k<.05)continue;const yy=lerp(lv+16,yb-6,rnd(i*5.3)),w=coneW(yy)*.93,L=.12+.34*sp;c.globalAlpha=k*(.3+.5*sp);c.strokeStyle='#FFD9A8';c.lineWidth=4;c.lineCap='round';c.beginPath();for(let j=0;j<=6;j++){const q=a-L*j/6;c[j?'lineTo':'moveTo'](w*Math.sin(q),yy);}c.stroke();}
    c.globalAlpha=1;c.fillStyle='#2B0A00';c.fillRect(-240,yb+4,480,400);let n=0;
    for(let yy=yb+8;yy<bot;yy+=grain*1.45){const w=coneW(yy),m=Math.max(6,Math.round(w*TAU/(grain*2)));for(let j=0;j<m;j++){n++;const a=(j+.6*rnd(n))/m*TAU+ang,k=Math.cos(a);if(k<=.08)continue;const r=grain*(.55+.6*rnd(n*1.3));c.fillStyle=mixC('#4A1400','#C4641F',rnd(n*3.3)*.8);c.globalAlpha=.35+.65*k;c.beginPath();c.ellipse(w*Math.sin(a),yy+grain*(rnd(n*2.3)-.5),r*Math.sqrt(k),r*.8,0,0,TAU);c.fill();}}
    if(fines>0)for(let i=0;i<150*fines;i++){const u=rnd(i*1.9),yy=lerp(bot-10,yb+70,u*u),w=coneW(yy)-5,e=1-.42*rnd(i*4.1)*(1-u),sd=rnd(i*7.7)<.5?-1:1;c.globalAlpha=.95;c.fillStyle=mixC('#FFE0B0','#E39A4E',rnd(i*6.1));c.beginPath();c.arc(sd*w*(u<.12?rnd(i*3.1):e),yy,2.6+2.6*rnd(i*8.3),0,TAU);c.fill();}
    c.restore();});}
// سهم اللفّة: حلقة حول القمع. back الجزء اللي ورا، وfront اللي قدام
function orbit(c,x,y,rx,ry,p1,len,side,a=1,lw=14){if(a<=.02||len<=.05)return;c.save();c.globalAlpha*=a;const pt=p=>[x+rx*Math.sin(p),y+ry*Math.cos(p)],n=70;c.lineCap='round';c.lineJoin='round';c.strokeStyle=C.orange;c.shadowColor=C.orange;c.shadowBlur=0;
  for(let i=0;i<n;i++){const q=p1-len*(i/n),q2=p1-len*((i+1)/n);if((Math.cos((q+q2)/2)>0?'front':'back')!==side)continue;c.lineWidth=lw*(1-.86*i/n);c.beginPath();c.moveTo(...pt(q));c.lineTo(...pt(q2));c.stroke();}
  if((Math.cos(p1)>0?'front':'back')===side){const [hx,hy]=pt(p1+.06),dx=rx*Math.cos(p1),dy=-ry*Math.sin(p1),A=Math.atan2(dy,dx),h=lw*2.6;c.globalAlpha=a;c.lineWidth=lw;c.beginPath();c.moveTo(hx-h*Math.cos(A-.62),hy-h*Math.sin(A-.62));c.lineTo(hx,hy);c.lineTo(hx-h*Math.cos(A+.62),hy-h*Math.sin(A+.62));c.stroke();}c.restore();}

// ===== السطح من فوق: حافة القمع، ورق الفلتر، والبن =====
function topView(c,x,y,r,t,o={}){const {water=0,hole=0,flow=0,ang=0,sp=0}=o,rb=r*.72,rh=r*.17;
  glass(c,c=>c.arc(x,y,r,0,TAU),{box:[x-r,y-r,2*r,2*r],tint:OR(.62),hi:.4,lw:6,edge:1.3,shadow:.6});
  let g=c.createRadialGradient(x,y,rb*.9,x,y,r*.93);g.addColorStop(0,'#D9A873');g.addColorStop(.35,'#F3DDBB');g.addColorStop(1,'#FFFBF0');c.fillStyle=g;c.beginPath();c.arc(x,y,r*.93,0,TAU);c.fill();
  c.lineCap='round';for(let i=0;i<48;i++){const a=i/48*TAU+ang,q=i%12===0;c.strokeStyle=CR(q?.55:.2);c.lineWidth=q?r*.018:r*.008;c.beginPath();c.moveTo(x+rb*Math.cos(a),y+rb*Math.sin(a));c.lineTo(x+r*.92*Math.cos(a),y+r*.92*Math.sin(a));c.stroke();}
  for(let i=0;i<90;i++){const a=rnd(i*3.7)*TAU+ang,p=lerp(rb,r*.86,rnd(i*1.7)**2);c.fillStyle='rgba(74,20,0,.75)';c.beginPath();c.arc(x+p*Math.cos(a),y+p*Math.sin(a),r*.009*(1+rnd(i)),0,TAU);c.fill();}
  c.save();c.beginPath();c.arc(x,y,rb,0,TAU);c.clip();c.fillStyle='#2B0A00';c.fillRect(x-rb,y-rb,2*rb,2*rb);
  const st=r*.034;let n=0;for(let p=st*.5;p<rb+st;p+=st*1.35){const m=Math.max(4,Math.round(TAU*p/(st*1.7)));for(let j=0;j<m;j++){n++;const a=(j+.7*rnd(n))/m*TAU+ang,q=st*(.5+.5*rnd(n*1.7)),pp=p+st*(rnd(n*2.9)-.5);c.fillStyle=mixC('#4A1400','#C4641F',rnd(n*3.3)*.85);c.beginPath();c.ellipse(x+pp*Math.cos(a),y+pp*Math.sin(a),q,q*.78,a,0,TAU);c.fill();}}
  g=c.createRadialGradient(x,y,rb*.6,x,y,rb);g.addColorStop(0,'rgba(20,5,0,0)');g.addColorStop(1,'rgba(20,5,0,.5)');c.fillStyle=g;c.fillRect(x-rb,y-rb,2*rb,2*rb);
  if(hole>0){const R=rh*oB(hole),N=11,V=(i,k)=>{const a=i/N*TAU,q=R*k*(.86+.26*rnd((i%N)*5.7+2));return [x+q*Math.cos(a),y+q*Math.sin(a)];},bl=(c,k)=>{for(let i=0;i<=N;i++){const A=V(i,k),B=V(i+1,k),m=[(A[0]+B[0])/2,(A[1]+B[1])/2];i?c.quadraticCurveTo(...A,...m):c.moveTo(...m);}c.closePath();};
    c.lineJoin='round';glowFill(c,c=>bl(c,1.16),rgba(C.orange,.95),46);const h=c.createRadialGradient(x,y+R*.2,R*.1,x,y,R);h.addColorStop(0,'#050100');h.addColorStop(.75,'#1A0500');h.addColorStop(1,'#4A1200');c.fillStyle=h;c.beginPath();bl(c,1);c.fill();}
  if(flow>0)for(let i=0;i<30;i++){const k=(t*(.75+.3*rnd(i*2.2))+rnd(i*9.1))%1,a=i/30*TAU+.12*Math.sin(i*4),p=lerp(rb*.96,rh*.72,k*k),L=r*(.05+.1*k);c.strokeStyle='#FFDCAE';c.globalAlpha=flow*Math.sin(Math.PI*Math.min(1,k*1.02))*.95;c.lineWidth=r*.02;c.beginPath();c.moveTo(x+p*Math.cos(a),y+p*Math.sin(a));c.lineTo(x+(p+L)*Math.cos(a),y+(p+L)*Math.sin(a));c.stroke();}
  c.globalAlpha=1;
  if(water>0){c.fillStyle=`rgba(214,122,52,${.8*water})`;c.beginPath();c.arc(x,y,rb,0,TAU);c.fill();c.strokeStyle='#FFE2BC';c.lineWidth=r*.013;const lines=sp>0?5:4;for(let i=0;i<lines;i++){const k=(t*.5+i/lines)%1;c.globalAlpha=water*(sp>0?.75:.55*(1-k));c.beginPath();if(sp>0)for(let j=0;j<=16;j++){const q=j/16,a=i/lines*TAU+ang*1.2-q*1.7,p=rb*lerp(.94,.2,q);c[j?'lineTo':'moveTo'](x+p*Math.cos(a),y+p*Math.sin(a));}else c.arc(x,y,rb*k,0,TAU);c.stroke();}c.globalAlpha=1;}
  c.restore();}

// ===== بين الحبيبات: open=1 نفق مفتوح في المنتصف، spread=1 الموية متوزعة على البن كله =====
const grainPath=(c,x,y,r,id)=>{for(let k=0;k<8;k++){const a=k/8*TAU+rnd(id),q=r*(.84+.24*rnd(id*9+k));c[k?'lineTo':'moveTo'](x+q*Math.cos(a),y+q*Math.sin(a));}c.closePath();};
const tunnelX=y=>CX+16*Math.sin(y*.013);
function macro(c,t,o={}){const {open=1,spread=0,flow=1,x=140,y=640,w=800,h=740,dry=0}=o;
  glass(c,c=>c.roundRect(x-14,y-14,w+28,h+28,84),{box:[x,y,w,h],tint:OR(.34),hi:.34,lw:6,edge:1.3,shadow:.6});
  c.save();rr(c,x,y,w,h,70);c.clip();c.fillStyle='#4A2208';c.fillRect(x,y,w,h);
  const st=78,wet=d=>cl(Math.exp(-Math.pow(d/150,2))*open+spread*.8);
  if(open>.02){const g=c.createLinearGradient(CX-110,0,CX+110,0);g.addColorStop(0,'rgba(254,104,1,0)');g.addColorStop(.3,rgba('#F08A2A',.9*open));g.addColorStop(.5,rgba('#FFE3B8',open));g.addColorStop(.7,rgba('#F08A2A',.9*open));g.addColorStop(1,'rgba(254,104,1,0)');c.fillStyle=g;c.fillRect(CX-110,y,220,h);}
  let id=0;for(let row=0;row*st*.88<h+st;row++){const yy=y+10+row*st*.88,odd=row%2;for(let k=odd?0:1;k<=6;k++)for(const sd of (odd&&k===0?[1]:[-1,1])){id++;const bx=(odd?k*st:(k-.5)*st)*sd,plug=odd&&k===0;let gx=tunnelX(yy)*open+CX*(1-open)+bx+sd*open*(plug?0:(odd?30:46)*Math.exp(-Math.pow(bx/190,2))),gy=yy+9*(rnd(id)-.5)+2.2*Math.sin(t*3+id)*cl(wet(Math.abs(bx))),r=st*.5*(.88+.2*rnd(id*1.9)),a=1;
      if(plug){const e=cl(1-open*1.25);if(e<=0)continue;gy-=(1-ioC(e))*120;a=e;}
      const m=wet(Math.abs(bx)),pale=mixC('#D8A878','#C08A58',rnd(id*3.1)),dk=mixC('#5A1E04','#3A0E00',rnd(id*2.7));c.globalAlpha=a;c.fillStyle=mixC(pale,dk,m);c.beginPath();grainPath(c,gx,gy,r,id);c.fill();c.strokeStyle=WH(.16);c.lineWidth=3;c.stroke();c.fillStyle=WH(.1);c.beginPath();c.ellipse(gx-r*.3,gy-r*.34,r*.32,r*.18,-.6,0,TAU);c.fill();}}
  c.globalAlpha=1;c.lineCap='round';
  for(let i=0;i<64;i++){const v=lerp(1.15,.5,spread)*(.8+.4*rnd(i*3)),k=(t*(.8+.4*rnd(i*3))*.95+rnd(i*7.3))%1,yy=lerp(y-60,y+h+60,k),lane=x+30+(w-60)*((i*.618)%1),tx=tunnelX(yy)+(rnd(i*5)-.5)*74,e=ioS(cl(spread*1.6-.6*rnd(i*2.1))),px=lerp(tx,lane+8*Math.sin(yy*.04+i),e),L=lerp(64,30,e);c.globalAlpha=flow*Math.max(cl(open*1.6),cl(spread*2))*.95;c.strokeStyle=i%3?WET:'#FFFFFF';c.lineWidth=lerp(7,8,e);c.beginPath();c.moveTo(px,yy-L);c.lineTo(px,yy);c.stroke();}
  // برّا النفق: نقط قليلة وبطيئة
  if(open>.3)for(let i=0;i<8;i++){const sd=i%2?1:-1,k=(t*.16+rnd(i*3.3))%1;c.globalAlpha=.8*open*(1-spread)*Math.sin(Math.PI*k)*flow;c.fillStyle=WET;c.beginPath();dropPath(c,CX+sd*(225+150*rnd(i*8.1)),lerp(y+40,y+h-40,(rnd(i*4.7)+.25*k)%1),8);c.fill();}
  c.restore();}

// ١) الهوك: كيس واحد وكوبين، نفس البن وكل كوب لون
function hook(c,t,lt){const d=K[1],pw=ioS(P(t,W_(0,'بطعم',-.1),W_(0,'بطعم',.35))),fl=lerp(.18,.74,oC(P(t,-.1,1.5))),df=lerp(.45,1,ioS(P(t,.1,1.3)));backdrop(c,t);
  camera(c,{y:lerp(1000,1018,P(lt,0,d)),z:zoom(lt,d+.4,1,1.07)},c=>{snap(c);sack(c,CX,825,1.12,{txt:'بُن'});
    for(let i=0;i<10;i++){const sd=i%2?1:-1,k=(t*.8+Math.floor(i/2)/5)%1,x=CX+sd*lerp(56,248,k),y=lerp(668,1075,k)-190*Math.sin(Math.PI*Math.pow(k,.8)),e=cl(k*7)*cl((1-k)*8);if(e>0)bean(c,x,y,.17*e,{rot:sd*(k*5+i),roast:.62});}
    snap(c);[[-1,'#A2521A','#E59A4C'],[1,'#210600','#5E1C02']].forEach(([sd,col,hi])=>cup(c,CX+sd*250,1190+sd*0,.93+.05*pw,{fill:fl,t:t+sd,col:mixC('#4E1A04',col,df),hi:mixC('#A8430A',hi,df),steam:.9*P(t,.2,1)}));});}
// ٢) القمع: خيوط الموية كلها تلف على طريق واحد في المنتصف
function shortcut(c,t,lt){const d=K[2]-K[1],go=ioS(P(t,W_(1,'لقت',-.1),W_(1,'مختصر',.3)));backdrop(c,t);
  cam(c,lerp(975,1000,ioS(P(lt,0,d))),zoom(lt,d+.5,1,1.13),(c,py)=>{snap(c);dripper(c,CX,985,1.4,{level:.5+.04*Math.sin(t*2),bed:.56,t,grain:9});pour(c,CX,py,840,t,{on:1,w:17,ripple:80});
    at(c,CX,985,1.4,0,c=>{const yb=lerp(156,-170,.56),mid=yb+88,pt=(i,k)=>k<.45?[i*37*(1-ioS(k/.45)),lerp(yb+6,mid,k/.45)]:[5*Math.sin(k*11),lerp(mid,158,(k-.45)/.55)];
      c.save();c.beginPath();poly(c,[[-coneW(yb)+6,yb],[coneW(yb)-6,yb],[24,164],[-24,164]]);c.clip();c.lineCap='round';c.lineJoin='round';
      const line=(i,a,b,w,col,al)=>{if(b<=a)return;c.globalAlpha=al;c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(let j=0;j<=26;j++){const p=pt(i,lerp(a,b,j/26));c[j?'lineTo':'moveTo'](...p);}c.stroke();};
      for(let i=-3;i<=3;i++)line(i,0,Math.min(go,.45),6,WET,.6);if(go>.35){c.shadowColor=C.orange;c.shadowBlur=26*SC;line(0,.36,go,30,C.orange,1);c.shadowBlur=0;line(0,.36,go,12,'#FFE3B8',1);}
      for(let i=0;i<21;i++){const k=(t*.8+rnd(i*3.9))%1;if(k>go)continue;const p=pt(i%7-3,k);c.globalAlpha=1;c.fillStyle='#FFF4DF';c.beginPath();c.arc(p[0],p[1],6,0,TAU);c.fill();}c.restore();});
    drips(c,CX,1330,1470,t,{n:3,r:13,rate:1.8,a:P(go,.9,1)});});}
// ٣) جوا النفق: الموية تركض في المنتصف والباقي ناشف
function tunnel(c,t,lt){const d=K[3]-K[2],op=ioS(P(t,LINE(2).s-.1,W_(2,'نفق',.25))),dim=ioS(P(t,W_(2,'وباقي'),W_(2,'نصيبه',.1)));backdrop(c,t);
  camera(c,{y:lerp(985,1000,P(lt,0,d)),z:zoom(lt,d+.5,.94,1)},c=>{snap(c);macro(c,t,{open:lerp(.25,1,op),y:646});
    if(dim>0){c.save();rr(c,140,646,800,740,70);c.clip();[[-1,140],[1,940]].forEach(([sd,x0])=>{const g=c.createLinearGradient(x0,0,CX-(-sd)*150,0);g.addColorStop(0,rgba('#FFF1D8',.5*dim));g.addColorStop(1,rgba('#FFF1D8',0));c.fillStyle=g;c.fillRect(sd<0?140:CX+150,646,250,740);});c.restore();}});}
// ٤) أربع صفوف حبيبات: اللي جنب النفق تفضى، والبعيدة يبقى أغلبها
const BIG=[];for(let r=0;r<5;r++)[[-1,1],[1,1],[-1,2],[1,2]].forEach(([sd,k])=>{const y=(k===1?700:620)+r*166;BIG.push({x:CX+sd*(k===1?158:320),y,sd,k,id:BIG.length+1});});
function grains(c,t,lt){const d=K[4]-K[3],a=W_(3,'ينسحب',-.15),b=W_(3,'وجزء',.1),out=P(t,a,b+.3),far=P(t,W_(3,'ياخذ',-.1),LINE(3).e+.1);backdrop(c,t);
  camera(c,{y:lerp(985,1002,P(lt,0,d)),z:zoom(lt,d+.5,1,1.05)},c=>{snap(c);const X=140,Y=640,WW=800,HH=720;glass(c,c=>c.roundRect(X-14,Y-14,WW+28,HH+28,84),{box:[X,Y,WW,HH],tint:OR(.34),hi:.34,lw:6,edge:1.3,shadow:.6});
    c.save();rr(c,X,Y,WW,HH,70);c.clip();c.fillStyle='#FBE8CB';c.fillRect(X,Y,WW,HH);const g=c.createLinearGradient(CX-100,0,CX+100,0);g.addColorStop(0,'rgba(240,138,42,0)');g.addColorStop(.5,'rgba(240,138,42,.75)');g.addColorStop(1,'rgba(240,138,42,0)');c.fillStyle=g;c.fillRect(CX-100,Y,200,HH);
    c.lineCap='round';for(let i=0;i<26;i++){const k=(t*(.95+.4*rnd(i))+rnd(i*7.3))%1,yy=lerp(Y-60,Y+HH+60,k),x=tunnelX(yy)+(rnd(i*5)-.5)*78;c.globalAlpha=.9;c.strokeStyle=i%3?'#E8862E':'#FFFFFF';c.lineWidth=8;c.beginPath();c.moveTo(x,yy-60);c.lineTo(x,yy);c.stroke();}c.globalAlpha=1;
    BIG.forEach(G=>{const near=G.k===1,r=80,e=near?out:0,x=G.x+3*Math.sin(t*2+G.id),y=G.y+3*Math.cos(t*1.7+G.id*2);c.save();c.shadowColor=near&&out>0&&out<1?C.orange:'rgba(90,40,10,.35)';c.shadowBlur=(near?30:16)*SC;c.fillStyle=near?mixC('#8A4A1E','#1E0600',ioS(e)):mixC('#8A4A1E','#7A3E16',far);c.beginPath();grainPath(c,x,y,r,G.id);c.fill();c.restore();
      for(let p=0;p<7;p++){const A=p/6*TAU,px=x+(p<6?44*Math.cos(A):0),py=y+(p<6?44*Math.sin(A):0),q=near?P(t,lerp(a,b,.12*G.id%1*.35+p*.09),lerp(a,b,.12*G.id%1*.35+p*.09)+.75):(p===(G.sd<0?0:3)?P(t,W_(3,'ياخذ',.0),LINE(3).e+.7):0);
        c.fillStyle=near?mixC('#5E2608','#4A2A18',e):'#5E2608';c.beginPath();c.arc(px,py,17,0,TAU);c.fill();if(q<1){const m=ioS(P(q,0,.5)),dn=P(q,.45,1),gx=lerp(px,CX-G.sd*-14,m),gy=lerp(py,py+30,m)+dn*dn*420;c.globalAlpha=1-P(q,.85,1);c.fillStyle=NEAR;c.beginPath();c.arc(gx,gy,13,0,TAU);c.fill();c.globalAlpha=1;}}});c.restore();
    label(c,'زيادة',CX,1446,{a:oC(P(t,W_(3,'زيادة',-.1),W_(3,'زيادة',.25))),size:50,col:'orange'});[-1,1].forEach(sd=>label(c,'ناقص',CX+sd*300,1446,{a:oC(P(t,W_(3,'ياخذ',-.1),W_(3,'ياخذ',.25))),size:50}));});}
// ٥) النكهتين تنزل في كوب واحد
function sourBitter(c,t,lt){const d=K[5]-K[4],ha=P(t,W_(4,'حامض',-.35),W_(4,'حامض',.1)),mo=P(t,W_(4,'ومر',-.3),W_(4,'ومر',.1)),mx=ioS(P(t,W_(4,'مع',-.1),LINE(4).e+.3)),f=.08+.66*oQ(P(t,W_(4,'حامض',-.15),LINE(4).e+.5)*.62)/oQ(.62),s=1.62,cy=1140;backdrop(c,t);
  cam(c,lerp(1000,985,P(lt,0,d)),zoom(lt,d+.5,1.05,1),(c,py)=>{snap(c);const ys=cy+s*lerp(126,-104,f);pour(c,CX-92,py,ys,t,{on:ha,w:26,col:'#F0A440',ripple:50});pour(c,CX+92,py,ys,t+1,{on:mo,w:26,col:'#4A1400',ripple:50});
    cup(c,CX,cy,s,{fill:f,t,col:'#4A1804',hi:'#A8551A',steam:.8});
    at(c,CX,cy,s,0,c=>{c.save();c.beginPath();c.moveTo(-146,-116);c.lineTo(146,-116);c.bezierCurveTo(146,20,116,116,60,126);c.lineTo(-60,126);c.bezierCurveTo(-116,116,-146,20,-146,-116);c.clip();const yy=lerp(126,-104,f)+4;c.beginPath();c.rect(-160,yy,320,300);c.clip();
      const bx=v=>lerp(170,0,ioS(mo))+lerp(12,104,mx)*Math.sin(v*lerp(.03,.062,mx)-t*2.4)+8*Math.sin(v*.11+t*3),side=(col,hi,sd)=>{const g=c.createLinearGradient(0,yy,0,126);g.addColorStop(0,hi);g.addColorStop(1,col);c.fillStyle=g;c.beginPath();c.moveTo(sd*170,yy-10);for(let v=yy-10;v<=136;v+=5)c.lineTo(bx(v),v);c.lineTo(sd*170,136);c.closePath();c.fill();};
      side('#C46A1C','#F0A440',-1);side('#1E0600','#5A1C04',1);c.strokeStyle='rgba(255,226,184,.75)';c.lineWidth=4;c.beginPath();c.moveTo(-160,yy+1);c.lineTo(160,yy+1);c.stroke();c.strokeStyle=WH(.32);c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(-112,-60);c.quadraticCurveTo(-108,40,-66,94);c.stroke();c.restore();});
    label(c,'حامض',CX-262,730,{a:oC(ha),size:54,col:'orange'});label(c,'مُر',CX+262,730,{a:oC(mo),size:54});});}
// ٦) من فوق: الموية تنزل ويبان السطح، ثم الحفرة تنوّر
function surface(c,t,lt){const d=K[6]-K[5],w=1-ioS(P(t,W_(5,'التقطير',-.2),W_(5,'سطح',.1))),h=P(t,W_(6,'حفره',-.12),W_(6,'حفره',.35)),fw=ioS(P(t,W_(6,'المويه',-.1),W_(6,'هربت',.1)));backdrop(c,t);
  camera(c,{y:1010,z:lerp(zoom(lt,LINE(6).s-K[5],1.0,1.03),1.13,ioS(P(t,W_(6,'حفره',-.2),K[6]+.5)))},c=>{snap(c);topView(c,CX,1010,354,t,{water:w,hole:h,flow:fw,ang:.05*lt});});}
// ٧) اللفّة: القمع يدور مكانه فوق الدورق
function swirl(c,t,lt){const d=K[7]-K[6],a=W_(7,'تلف',-.1),k=ioS(P(t,a,K[7]+.7)),ang=k*TAU*1.15,sp=Math.sin(Math.PI*P(t,a,K[7]+.7)),fl=1-P(t,W_(7,'الصب',.0),W_(7,'الصب',.3));backdrop(c,t);
  cam(c,lerp(985,1000,P(lt,0,d)),zoom(lt,d+.5,1,1.07),(c,py)=>{snap(c);serverPot(c,CX,1345,.86,{fill:.24+.05*lt,t});drips(c,CX,1190,1390,t,{n:3,r:11,rate:1.5});const on=oC(P(t,a-.1,a+.35));
    orbit(c,CX,905,330,70,-1.1+ang,4.3*P(k,0,.45),'back',on,18);snap(c);spinDripper(c,CX,880,1.24,ang,{level:.62*oC(P(lt,-.2,.5)),bed:.42,t,sp});pour(c,CX,py,765,t,{on:fl,w:17,ripple:70});orbit(c,CX,905,330,70,-1.1+ang,4.3*P(k,0,.45),'front',on,18);});}
// ٨) جوا البن مع مؤقت ثانيتين حقيقيتين: النفق يتفكك والموية تتوزع
function spread(c,t,lt){const d=K[8]-K[7],k=P(t,ON(8),ON(8)+2),op=1-ioS(P(t,W_(8,'بس'),W_(8,'تتوزع',.2))),sp=ioS(P(t,W_(8,'بس',.15),W_(8,'تتوزع',.5))),ta=1-P(t,K[8]-.25,K[8]-.03);backdrop(c,t);
  camera(c,{y:lerp(1000,990,P(lt,0,d)),z:zoom(lt,d+.5,.98,1.03)},c=>{snap(c);macro(c,t,{open:op,spread:sp,y:720,h:680});snap(c);timer(c,CX,590,104,k,toAr(k<.5?1:2)+' ث',{fs:.5,a:ta});});}
// ٩) كل يوم: قمعين يلفون نفس اللفّة بالضبط
function same(c,t,lt){const d=K[9]-K[8],a=ON(9)-.05,k=P(t,a,a+2),ang=ioS(k)*TAU*1.1,sp=Math.sin(Math.PI*k);backdrop(c,t);
  camera(c,{y:lerp(1000,1008,P(lt,0,d)),z:zoom(lt,d+.4,1,1.04)},c=>{[-1,1].forEach(sd=>{const x=CX+sd*212,on=oC(P(lt,.1,.5));snap(c);orbit(c,x,820,176,38,-1.1+ang,4.1*P(k,0,.42),'back',on,12);spinDripper(c,x,810,.68,ang,{level:.5,bed:.42,t,sp,grain:11});orbit(c,x,820,176,38,-1.1+ang,4.1*P(k,0,.42),'front',on,12);
    timer(c,x,1190,128,k,'٢ ث',{fs:.46});});});}
// ١٠) من فوق: لفّة ثانيتين تخلص، ولفّة سبع ثواني لسا تدور (كل قطعة في الحلقة = ثانية)
const XS=CX+215,XL=CX-215; // القصيرة يمين، الطويلة يسار (ترتيب القراءة)
function longer(c,t,lt){const d=K[10]-K[9],a=W_(10,'تطولها',-.25),n=7*P(t,a,K[10]+.25),angL=n*1.15,angS=Math.min(n,2)*1.15,lab=oC(P(t,W_(10,'واحد',-.1),W_(10,'واحد',.3)));backdrop(c,t);
  camera(c,{y:lerp(985,1000,P(lt,0,d)),z:zoom(lt,d+.5,1,1.05)},c=>{snap(c);[[XL,7,angL],[XS,2,angS]].forEach(([x,m,ang])=>{const on=n<m;topView(c,x,925,158,t,{water:.8,sp:1,ang});
      c.save();c.lineCap='butt';for(let i=0;i<7;i++){const p0=-Math.PI/2+i/7*TAU+.05,p1=-Math.PI/2+(i+1)/7*TAU-.05,f=i<m?cl(n-i):0;c.strokeStyle=CR(.2);c.lineWidth=20;c.beginPath();c.arc(x,925,184,p0,p1);c.stroke();if(f>0){c.save();c.strokeStyle=C.orange;if(on){c.shadowColor=C.orange;c.shadowBlur=18*SC;}c.beginPath();c.arc(x,925,184,p0,lerp(p0,p1,f));c.stroke();c.restore();}}c.restore();});
    snap(c);label(c,'ثانيتين',XS,1195,{a:lab,size:54});label(c,'٧ ثواني',XL,1195,{a:lab,size:54,col:'orange'});});}
// ١١) مؤقتين للتقطيرة كلها: ٤:٢٨ و٥:١٨. الطويلة تقطّر أبطأ والناعم متجمع تحت على الورق. تنقطع والقطرات تنزل
const mmss=s=>{s=Math.round(s);return toAr(Math.floor(s/60))+':'+toAr(String(s%60).padStart(2,'0'));};
function slow(c,t,lt){const s0=ON(11)-.1,late=W_(11,'تأخر',-.05),done=LINE(11).e-.22,p=ioS(P(t,s0,late)),q=P(t,late,done),sec=lerp(0,268,p);backdrop(c,t);
  const spL=P(t,W_(11,'لفه',-.2),W_(11,'بدل')),spS=P(t,W_(11,'بدل'),W_(11,'ثانيتين',.35));
  camera(c,{y:lerp(960,985,P(lt,0,END+1-K[10])),z:zoom(lt,END+1-K[10],1,1.09)},c=>{[[XL,1],[XS,0]].forEach(([x,L])=>{snap(c);const gone=.55*p+.45*P(t,late,END+.5),lv=.62*(1-(L?gone:p)),ang=(L?spL*5.6:spS*2),fl=.2+.42*(L?gone:p),run=L?1:1-P(t,late-.2,late+.1);
      serverPot(c,x,1090,.62,{fill:fl,t});drips(c,x,957,1090+.62*lerp(170,-90,fl),t,{n:L?2:4,r:9,rate:L?1.15:2.2,a:run});spinDripper(c,x,800,.62,ang,{level:lv,bed:.44,t,sp:Math.sin(Math.PI*(L?spL:spS)),grain:11,fines:L?ioS(P(t,W_(11,'سبع'),late+.5)):0});
      const w=290,h=128,yy=1290,hot=L&&q>0;if(hot)glowFill(c,c=>c.roundRect(x-w/2-5,yy-h/2-5,w+10,h+10,46),C.orange,30);pane(c,x-w/2,yy-h/2,w,h,42,{tint:PILL,hi:.05,edge:.3,shadow:.5});bigNum(c,mmss(L?sec+50*q:sec),x,yy+4,84,1,hot?C.orange:C.cream);
      label(c,L?'٧ ثواني':'ثانيتين',x,590,{size:50,col:L?'orange':'cream'});});});}

const badge=(i,d=.45)=>({a:K[i]+d,b:Math.max(K[i]+d+2.05,Math.min(K[i+1]-.05,K[i]+d+2.6))});
window.SPONSOR=[badge(2),badge(5,.5),badge(8,.14)];
const F=(id,i,draw,trans)=>({id,a:K[i],b:i===10?END+1:K[i+1],draw,trans});
start({
  shots:[F('hook',0,hook),F('shortcut',1,shortcut,{type:'whip',dir:'left',dur:.45}),F('tunnel',2,tunnel,{type:'flood',dur:.55,x:CX,y:1010}),F('grains',3,grains,{type:'whip',dir:'up',dur:.45}),F('cup',4,sourBitter,{type:'flood',dur:.5,x:CX,y:1250}),F('surface',5,surface,{type:'whip',dir:'down',dur:.45}),
    F('swirl',6,swirl,{type:'wipe',dur:.55}),F('spread',7,spread,{type:'flood',dur:.5,x:CX,y:930}),F('same',8,same,{type:'whip',dir:'left',dur:.45}),F('longer',9,longer,{type:'wipe',dur:.5}),F('slow',10,slow,{type:'whip',dir:'up',dur:.45})],
  text:[{s:'نفس البن، طعم ثاني؟',a:0,b:K[1]-.15,size:SIZE.hook,hl:['ثاني']},{s:'طريق مختصر',a:W_(1,'لقت',-.1),b:K[2]-.2,hl:['مختصر']},{s:'اسمها «قناة»',a:W_(2,'نفق',-.1),b:K[3]-.2,hl:['قناة']},{s:'زيادة هنا، ناقص هناك',a:W_(3,'ينسحب',-.1),b:K[4]-.2,hl:['زيادة','ناقص']},{s:'حامض ومر سوا',a:W_(4,'يطلع',-.1),b:K[5]-.2,hl:['سوا']},
    {s:'ناظر سطح البن',a:W_(5,'بعد'),b:LINE(5).e-.1,hl:['سطح']},{s:'حفرة = ممكن قناة',a:W_(6,'حفره',-.05),b:K[6]-.2,hl:['حفرة']},{s:'لفّة خفيفة للقمع',a:W_(7,'تلف',-.15),b:K[7]-.2,hl:['خفيفة']},{s:'حوالي ثانيتين',a:ON(8)-.05,b:K[8]-.2,hl:['ثانيتين']},{s:'نفس اللفّة كل يوم',a:ON(9)-.1,b:K[9]-.2,hl:['نفس']},
    {s:'تجربة شخص على V60',a:W_(10,'فيه',-.05),b:K[10]-.2,hl:['V60']},{s:'تجربته: ٧ ثواني',a:ON(11),b:W_(11,'تأخر',-.4),hl:['٧']},{s:'تجربته: +٥٠ ثانية',a:W_(11,'تأخر',.02),b:END+1,hl:['+٥٠','٥٠']}],
  events:[{at:.12,sfx:'pour',len:1.4,db:-22},{at:.35,sfx:'tap',db:-22},{at:.85,sfx:'tap',pitch:1.2,db:-23},{at:W_(0,'بطعم'),sfx:'pop',db:-20},
    {at:K[1]+.22,sfx:'whip',db:-18},{at:K[1]+.4,sfx:'pour',len:K[2]-K[1]-.3,db:-23},{at:W_(1,'مختصر'),sfx:'glass',db:-22},
    {at:K[2]+.27,sfx:'whoosh',db:-18},{at:W_(2,'نفق'),sfx:'pour',len:1.9,db:-20,pitch:1.2},{at:W_(2,'وباقي'),sfx:'pop',pitch:.7,db:-21},
    {at:K[3]+.22,sfx:'whip',db:-18},...[0,1,2,3,4].map(k=>({at:W_(3,'ينسحب')+k*.2,sfx:'pop',pitch:.8+k*.1,db:-22})),{at:W_(3,'ياخذ'),sfx:'drip',pitch:.7,db:-20},
    {at:K[4]+.25,sfx:'whoosh',db:-19},{at:W_(4,'حامض',-.1),sfx:'pour',len:1.5,db:-21},{at:W_(4,'ومر'),sfx:'drip',pitch:.6,db:-19},{at:W_(4,'مع'),sfx:'bubble',len:.9,db:-22},
    {at:K[5]+.22,sfx:'whip',db:-18},{at:W_(5,'التقطير'),sfx:'bubble',len:1,db:-23},{at:W_(5,'سطح'),sfx:'pop',db:-21},{at:W_(6,'حفره'),sfx:'hit',db:-17},{at:W_(6,'المويه'),sfx:'pour',len:1.2,db:-21,pitch:.8},
    {at:K[6]+.27,sfx:'whoosh',db:-19},{at:K[6]+.2,sfx:'pour',len:.9,db:-22},{at:W_(7,'تلف',.45),sfx:'whoosh',pitch:.8,db:-20},{at:W_(7,'خفيفه'),sfx:'drip',db:-22},
    {at:K[7]+.25,sfx:'whoosh',db:-19},{at:ON(8)+1,sfx:'tick',db:-19},{at:ON(8)+2,sfx:'tick',pitch:1.2,db:-18},{at:W_(8,'تساعد'),sfx:'grind',len:.7,db:-25},{at:W_(8,'تتوزع'),sfx:'pour',len:1,db:-21},
    {at:K[8]+.22,sfx:'whip',db:-18},{at:ON(9)+.95,sfx:'tick',db:-19},{at:ON(9)+1.95,sfx:'tick',pitch:1.2,db:-19},
    {at:K[9]+.25,sfx:'whoosh',db:-19},...[1,2,3,4,5,6].map(k=>({at:lerp(W_(10,'تطولها',-.25),K[10]+.25,k/7),sfx:'tick',pitch:k<3?1:1.25,db:-21})),{at:W_(10,'واحد'),sfx:'pop',db:-21},
    {at:K[10]+.22,sfx:'whip',db:-18},{at:K[10]+.5,sfx:'pour',len:END-K[10],db:-24},{at:W_(11,'سبع'),sfx:'whoosh',pitch:.8,db:-21},{at:W_(11,'تأخر'),sfx:'tap',db:-19},...[0,.3,.6,.9,1.2].map(k=>({at:W_(11,'تأخر',.2)+k,sfx:'tick',db:-20}))]});
