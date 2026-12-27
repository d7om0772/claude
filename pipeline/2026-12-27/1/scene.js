// ليش تصب شوي وبعدها تنتظر؟ — 2026-12-27-1
// التوقيت كله من الصوت (LINE/WORD/END). الغاز يطلع فقاعات بس، وما يدفع الموية. و40 ث انتظار تقريبي: الفقاعات تهدأ وما تختفي.
const W_=(i,w,d=0,n=0)=>WORD(i,w,n)+d,S0=i=>LINE(i).s;
// بدايات اللقطات: 0 هوك، 1 داخل الحبيبة، 2 الموية توصلها، 3 السطح من فوق، 4 يتبلل كله، 5 يمسك وينزل، 6 الميزان، 7 الانتظار
const K=[0,S0(1)-.14,S0(2)-.12,S0(3)-.14,S0(4)-.12,S0(5)-.14,S0(6)-.12,W_(6,'وانتظر',-.14)];
const under=(y,z)=>y+(SIZE.y+30-H/2)/z; // مكان كبسولة النص بإحداثيات الكاميرا: الموية تنزل من تحتها
const sm=x=>{x=cl(x);return x*x*(3-2*x);};
// لون الحبيبة: باهت وهي ناشفة، غامق وهي مبلولة
const dryC=r=>mixC('#B57C48','#E3B47E',r),wetC=r=>mixC('#2E0B00','#74300F',r);

// ===== فقاعة وحدة، وفرقعتها =====
function bub(c,x,y,r,a=1,col='rgba(255,246,228,.62)'){if(r<=.5||a<=.01)return;c.save();c.globalAlpha*=a;c.fillStyle=col;c.strokeStyle='rgba(110,46,12,.78)';c.lineWidth=Math.max(2.5,r*.09);c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.stroke();
  c.strokeStyle=WH(.95);c.lineWidth=Math.max(2.5,r*.13);c.lineCap='round';c.beginPath();c.arc(x,y,r*.68,Math.PI*1.08,Math.PI*1.45);c.stroke();c.restore();}
function burst(c,x,y,r,k){if(k<=0||k>=1)return;c.save();c.globalAlpha*=1-k;c.strokeStyle='#FFF3DC';c.lineWidth=5*(1-k)+1.5;c.beginPath();c.arc(x,y,r*(1+.45*oC(k)),0,TAU);c.stroke();c.lineCap='round';for(let i=0;i<8;i++){const a=i/8*TAU+.2;c.beginPath();c.moveTo(x+Math.cos(a)*r*(1.1+.4*k),y+Math.sin(a)*r*(1.1+.4*k));c.lineTo(x+Math.cos(a)*r*(1.25+.7*k),y+Math.sin(a)*r*(1.25+.7*k));c.stroke();}c.restore();}

// ===== قمع بمقطع جانبي: كل حبيبة تتبلل لحالها. wet(X,v) من 0 إلى 1، v العمق =====
function sect(c,x,y,s,t,o={}){const {bed=.62,wet=()=>1,puff=0,pool=0,grain=10,gas=0,hold=0}=o,{top,bot}=CONE,yb=lerp(156,-170,bed),hw=coneW(yb);
  const S=X=>yb-puff*30*(1-Math.pow(Math.min(1,Math.abs(X)/hw),2.2))+puff*2.4*Math.sin(X*.07+t*4);
  dripper(c,x,y,s,{level:0,bed:0,t,ribs:false});
  at(c,x,y,s,0,c=>{c.save();c.beginPath();poly(c,[[-coneW(top)+5,top],[coneW(top)-5,top],[coneW(bot)-4,bot-7],[-coneW(bot)+4,bot-7]]);c.clip();c.fillStyle='#FBEBD0';c.fillRect(-300,top,600,500);
    if(pool>0){c.fillStyle=rgba(C.water,.85);c.beginPath();c.moveTo(-300,bot);for(let X=-260;X<=260;X+=10)c.lineTo(X,S(0)+4-pool*22+2.4*Math.sin(t*5+X*.04));c.lineTo(300,bot);c.closePath();c.fill();c.fillStyle=WH(.6);c.fillRect(-260,S(0)+2-pool*22,520,4);}
    if(yb<bot-16){c.fillStyle='#7A4A22';c.beginPath();c.moveTo(-300,bot);for(let X=-260;X<=260;X+=8)c.lineTo(X,S(X));c.lineTo(300,bot);c.closePath();c.fill();
      const G=[];let n=0;for(let y0=yb+5;y0<bot;y0+=grain*1.5){const w=coneW(y0)+8;for(let X=-Math.floor(w/(grain*1.7))*grain*1.7;X<=w;X+=grain*1.7){n++;const v=(y0-yb)/(bot-yb),sx=S(X);G.push([X+grain*.6*(rnd(n*1.7)-.5),sx+4+v*(bot-sx)+grain*.6*(rnd(n*2.3)-.5),grain*(.6+.45*rnd(n)),n,cl(wet(X,v)+.12*(rnd(n*8.1)-.5)*(wet(X,v)>.02&&wet(X,v)<.98?1:0))]);}}
      G.forEach(g=>{if(g[4]>.02){c.fillStyle=`rgba(30,8,0,${g[4]})`;c.beginPath();c.arc(g[0],g[1],grain*1.35,0,TAU);c.fill();}});
      G.forEach(([X,Y,r,i,w])=>{c.fillStyle=mixC(dryC(rnd(i*3.3)),wetC(rnd(i*3.3)),w);c.beginPath();c.ellipse(X,Y,r,r*.82,rnd(i)*3,0,TAU);c.fill();
        if(hold>0&&i%3===0){const q=cl(hold*1.6-rnd(i*4.7)*.6);c.globalAlpha=.9*q;c.fillStyle=mixC('#E8A468','#FFD9A8',.5+.5*Math.sin(t*3+i));c.beginPath();c.arc(X+grain*.8,Y+grain*.4+1.5*Math.sin(t*2.4+i),grain*.42*q,0,TAU);c.fill();c.globalAlpha=1;}});}
    c.restore();
    // فقاعات تطلع على السطح وتفرقع مكانها
    if(gas>0)for(let i=0;i<15;i++){const p=.85+.5*rnd(i*3.1),k=((t/p)+rnd(i*7.3))%1,X=(((i*.618+.21)%1)-.5)*1.62*hw,R=(9+11*rnd(i*2.9));if(i/15>gas)continue;const Y=S(X)-R*.15;if(k<.78)bub(c,X,Y-2,R*oC(k/.78));else burst(c,X,Y-2,R,(k-.78)/.22);}
    c.strokeStyle='rgba(255,253,247,.96)';c.lineWidth=9;c.lineJoin='round';c.beginPath();c.moveTo(-coneW(top)+3,top-8);c.lineTo(-CONE.wb,bot-4);c.lineTo(CONE.wb,bot-4);c.lineTo(coneW(top)-3,top-8);c.stroke();});
  return y+s*S(0);}
// الموية تنتشر من فوق المنتصف لتحت وللأطراف
const spread=f=>(X,v)=>sm((f-(v*.8+.42*Math.abs(X)/200))/.16);

// ===== القمع والكوب والميزان على خط واحد =====
const RIG={dy:860,ds:1.2,cy:1227,cs:1,sy:1430,ss:1.25};
function rig(c,t,o){const R=RIG;scale(c,CX,R.sy,R.ss,{val:o.val,unit:'جرام'});const sf=sect(c,CX,R.dy,R.ds,t,o);snap(c);cup(c,CX,R.cy,R.cs,{fill:o.fill||.001,t});return sf;}

// ١) الهوك: موية تنزل، توقف فجأة، والسطح ينتفخ والميزان واقف ينتظر
function hook(c,t,lt){const st=W_(0,'وبعدها',-.02),off=ioQ(P(t,st,st+.22)),pf=oC(P(t,st-.2,K[1]+.5)),z=lerp(1,1.04,ioS(P(t,0,K[1]+.4))),y=lerp(998,985,ioS(P(t,0,K[1]+.4)));backdrop(c,t);
  camera(c,{y,z},c=>{snap(c);const top=under(y,z),sf=RIG.dy+RIG.ds*(-46-30*pf);
    rig(c,t,{val:String(Math.round(lerp(9,45,P(t,0,st)))),bed:.62,wet:spread(lerp(.3,1.4,P(t,-.1,1.5))),puff:1.35*pf,pool:.75*P(t,-.2,.3)*(1-P(t,st,st+.7)),gas:cl((t-st+.1)/.7),fill:.02+.1*P(t,.5,K[1])});
    if(off<1)pour(c,CX,lerp(top,sf-14,off),sf-6,t,{w:24,ripple:70});
    const d=P(t,st+.34,st+.66);if(d>0&&d<1){c.fillStyle=C.water;c.beginPath();dropPath(c,CX,lerp(top+40,sf-10,d*d),15);c.fill();}
    burst(c,CX,sf-6,34,P(t,st+.66,st+.95));});}

// ===== حبيبة بن مطحونة من داخلها: مسام فيها غاز =====
const RIM=[...Array(13)].map((_,i)=>{const a=i/13*TAU-Math.PI/2,r=1+.13*(rnd(i*5.3+2)-.5)+(i%2?.045:-.045);return [Math.cos(a)*r,Math.sin(a)*r];});
const chunk=(rx,ry)=>c=>{const p=RIM.map(([x,y])=>[x*rx,y*ry]),m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];let s=m(p[12],p[0]);c.moveTo(...s);p.forEach((q,i)=>{const e=m(q,p[(i+1)%13]);c.quadraticCurveTo(q[0],q[1],e[0],e[1]);});c.closePath();};
const PORES=[];[[-216,3],[-108,4],[0,5],[108,4],[216,3]].forEach(([y,n],r)=>{for(let i=0;i<n;i++){const id=PORES.length;PORES.push({x:(i-(n-1)/2)*122+8*(rnd(id*3.3)-.5),y:y+12*(rnd(id*2.1)-.5),r:45+7*(rnd(id*6.7)-.5),id});}});
// roast لون التحميص، open ظهور المسام، gas(i) كمية الغاز بكل مسامة، soak(i) الموية اللي دخلت
function particle(c,x,y,s,t,o={}){const {roast=.62,open=1,gas=()=>1,soak=()=>0,wetY=null,glow=0}=o,body=chunk(352,332);at(c,x,y,s,0,c=>{
  if(glow>0)glowFill(c,body,rgba(C.orange,.75*glow),70);
  const base=roastCol(roast);glass(c,body,{box:[-352,-332,704,664],tint:base,noBlur:true,hi:.2,lw:7,edge:1,shadow:.7});
  c.save();c.beginPath();body(c);c.clip();
  // نسيج خشن للحبيبة
  for(let i=0;i<150;i++){const X=(rnd(i*1.9)-.5)*720,Y=(rnd(i*4.3)-.5)*680;c.fillStyle=i%2?'rgba(255,214,164,.13)':'rgba(50,14,0,.15)';c.beginPath();c.ellipse(X,Y,20+22*rnd(i),9+9*rnd(i*2),rnd(i*7)*3,0,TAU);c.fill();}
  if(wetY!=null){const h=(wetY-y)/s;c.fillStyle='rgba(44,12,0,.5)';c.beginPath();c.moveTo(-420,-400);c.lineTo(420,-400);for(let X=420;X>=-420;X-=20)c.lineTo(X,h+16*Math.sin(X*.018+t*3)+7*Math.sin(X*.05-t*4));c.closePath();c.fill();}
  PORES.forEach(p=>{const e=oB(cl(open*1.7-p.id/PORES.length*.7));if(e<=0)return;const q=soak(p.id);c.fillStyle=mixC('#4E1D05','#D98F52',q*.85);c.strokeStyle='rgba(255,220,176,.5)';c.lineWidth=5;c.beginPath();c.ellipse(p.x,p.y,p.r*e,p.r*.9*e,0,0,TAU);c.fill();c.stroke();});
  c.restore();
  PORES.forEach(p=>{const g=gas(p.id);if(g<=.02)return;const sp=3.4+2*rnd(p.id),bx=p.x+7*Math.sin(t*sp+p.id*2),by=p.y+6*Math.cos(t*sp*.83+p.id);
    c.save();c.shadowColor=C.orange;c.shadowBlur=glow*26*SC;bub(c,bx,by,27*oB(cl(g)),1,'rgba(255,226,184,.94)');c.restore();bub(c,p.x-24*Math.cos(t*1.7+p.id),p.y+22*Math.sin(t*1.9+p.id*1.4),8.5*g,1,'rgba(255,226,184,.9)');});});}

// ٢) داخل الحبيبة: التحميص يغمّقها، والغاز يبقى محبوس في المسام
function inside(c,t,lt){const r0=W_(1,'بعد',-.1),rk=ioS(P(t,r0,W_(1,'التحميص',.5))),g0=W_(1,'داخله',-.1),lb=oC(P(t,W_(1,'ثاني',-.05),W_(1,'ثاني',.3))),k=P(t,K[1],K[2]+.4),z=lerp(.92,1.08,ioS(k)),y=lerp(1050,1068,k);backdrop(c,t,.3);
  camera(c,{y,z},c=>{snap(c);const pulse=inout(t,W_(1,'التحميص',-.1),W_(1,'يبقى'),.35,.7);
    particle(c,CX,1030,1,t,{roast:lerp(.12,.6,rk),open:P(t,K[1]+.25,g0),gas:i=>P(t,g0+i*.028,g0+.35+i*.028),glow:pulse+.55*P(t,W_(1,'غاز',-.05),W_(1,'غاز',.3))});
    if(lb>0){glowStroke(c,6,c=>{c.beginPath();c.moveTo(CX,1428);c.lineTo(CX,lerp(1428,1290,lb));c.stroke();},rgba(C.orange,.95));label(c,'ثاني أكسيد الكربون',CX,1462,{a:lb,size:48});}});}

// ٣) عدسة على نفس الحبيبة: الموية تنزل عليها من فوق وتدخل المسام، والغاز يطلع فقاعات للسطح
function meet(c,t,lt){const w0=K[2]+.25,w1=W_(2,'المويه',.35),g0=W_(2,'يطلع',-.28),CY=1070,R=386,PY=1130,PS=.74,sfY=800,f=lerp(sfY-20,1500,ioS(P(t,w0,w1))),z=lerp(1,1.045,P(t,K[2],K[3]+.4));backdrop(c,t);
  camera(c,{y:lerp(975,985,P(t,K[2],K[3])),z},c=>{snap(c);const lens=c=>c.arc(CX,CY,R,0,TAU);glass(c,lens,{box:[CX-R,CY-R,2*R,2*R],tint:CR(.1),shadow:.7,lw:4});
    c.save();c.beginPath();lens(c);c.clip();c.fillStyle='#FCEFD8';c.fillRect(0,600,W,1000);
    const wave=(X,q)=>16*Math.sin(X*.013+t*3.1+q)+8*Math.sin(X*.034-t*4.2+q),srf=X=>sfY+4*Math.sin(X*.02+t*3.4);
    if(f>sfY){const g=c.createLinearGradient(0,sfY,0,1460);g.addColorStop(0,'#F6CC98');g.addColorStop(1,'#E2A062');c.fillStyle=g;c.beginPath();c.moveTo(120,srf(120));for(let X=120;X<=960;X+=14)c.lineTo(X,srf(X));for(let X=960;X>=120;X-=14)c.lineTo(X,Math.max(srf(X),f+wave(X,0)));c.closePath();c.fill();
      c.strokeStyle=WH(.85);c.lineWidth=6;c.beginPath();for(let X=120;X<=960;X+=14)c[X===120?'moveTo':'lineTo'](X,srf(X));c.stroke();}
    const ord=p=>(p.y+230)/460*.62+.12*rnd(p.id*3.7),went=i=>P(t,g0+ord(PORES[i]),g0+ord(PORES[i])+.4);
    particle(c,CX,PY,PS,t,{wetY:Math.max(PY-400*PS,f),gas:i=>1-.72*went(i),soak:i=>went(i)});
    // الفقاعات: من المسامة للسطح، وتفرقع هناك
    PORES.forEach(p=>{const px=CX+PS*p.x,py=PY+PS*p.y;for(let j=0;j<5;j++){const t0=g0+ord(p)+j*(.62+.34*rnd(p.id*2.9+j)),dur=(py-sfY)/430+.3,k=(t-t0)/dur;if(k<=0)continue;const r=(j?10+9*rnd(p.id*5+j):19)*(.75+.35*Math.min(1,k)),x=px+(p.x*.16+16*Math.sin(t*4+p.id*1.7+j))*Math.min(1,k);if(k<1)bub(c,x,lerp(py,sfY-2,Math.pow(k,1.35)),r,cl(k*8),'rgba(255,248,234,.86)');else burst(c,x,sfY-2,r,(t-t0-dur)/.28);}});
    c.restore();
    c.strokeStyle=rgba(C.brown,.88);c.lineWidth=16;c.beginPath();lens(c);c.stroke();c.strokeStyle=WH(.7);c.lineWidth=4;c.beginPath();c.arc(CX,CY,R-11,0,TAU);c.stroke();});}

// ===== سطح البن من فوق: قرص حبيبات داخل ورق الفلتر =====
const DISC=[];(()=>{let n=0;for(let Y=-1.02;Y<=1.02;Y+=.062)for(let X=-1.02;X<=1.02;X+=.066){n++;const x=X+.036*(rnd(n*1.3)-.5)+(Math.round(Y/.062)%2?.033:0),y=Y+.034*(rnd(n*2.7)-.5);if(Math.hypot(x,y)<.985)DISC.push([x,y,.036+.014*rnd(n*4.1),n]);}})();
function disc(c,x,y,R,t,wet){snap(c);glass(c,c=>c.arc(x,y,R+44,0,TAU),{box:[x-R-44,y-R-44,2*R+88,2*R+88],tint:OR(.42),hi:.4,shadow:.6,lw:5,edge:1.1});
  c.fillStyle='#FFFBF2';c.beginPath();for(let i=0;i<=120;i++){const a=i/120*TAU,q=R+15+(i%2?6:-3);c[i?'lineTo':'moveTo'](x+q*Math.cos(a),y+q*Math.sin(a));}c.closePath();c.fill();
  c.fillStyle='#7A4A22';c.beginPath();c.arc(x,y,R,0,TAU);c.fill();
  const w=DISC.map(d=>wet(d[0],d[1]));DISC.forEach((d,i)=>{if(w[i]>.03){c.fillStyle=`rgba(32,8,0,${w[i]})`;c.beginPath();c.arc(x+R*d[0],y+R*d[1],R*.056,0,TAU);c.fill();}});
  DISC.forEach((d,i)=>{const q=d[2]*R,h=w[i]*(1-w[i])*4;c.fillStyle=mixC(dryC(rnd(d[3]*3.3)),wetC(rnd(d[3]*3.3)),w[i]);c.beginPath();c.ellipse(x+R*d[0],y+R*d[1],q*(1+.12*h),q*.84*(1+.12*h),rnd(d[3])*3,0,TAU);c.fill();});}
// ٤) من قريب: تطلع الفقاعة، والحبيبات تحتها تتحول من باهت إلى غامق
function surface(c,t,lt){const cx=CX,cy=1050,R=372,L=K[3],dry=W_(3,'ناشف',-.04),wt=W_(3,'تبلل',-.24),pop=W_(3,'تبلل',.3);
  const B=[[-.6,-.42,.3,.2],[.62,.4,.3,.35],[.05,-.74,.24,.6],[-.05,.75,.24,.8],[.66,-.36,.27,1.05],[-.68,.34,.27,1.25],[-.38,.0,.2,1.6],[.36,.02,.2,1.85],[-.34,.66,.22,2.15],[.36,-.68,.22,2.3],[-.62,-.44,.1,2.0],[.62,.44,.1,2.6]];
  const pat=B.map(([x,y,r,d])=>[x,y,r*sm(P(t,L+d+.15,L+d+1)),r]).concat([[0,0,.5*sm(P(t,wt,pop+.15)),.5]]);
  const z=lerp(1.0,1.1,ioS(P(t,L,K[4]+.4)));backdrop(c,t);
  camera(c,{y:lerp(985,1000,P(t,L,K[4])),z},c=>{disc(c,cx,cy,R,t,(x,y)=>{let m=0;for(const [a,b,q] of pat)if(q>.01)m=Math.max(m,sm((q-Math.hypot(x-a,y-b))/.07+.5));return m;});
    B.forEach(([x,y,r,d],i)=>{const k=P(t,L+d,L+d+1.05),X=cx+R*x,Y=cy+R*y,q=R*r*.62*oC(k);if(k>0&&k<1)bub(c,X,Y+3*Math.sin(t*6+i),q,1,'rgba(255,246,228,.4)');burst(c,X,Y,R*r*.62,P(t,L+d+1.05,L+d+1.4));});
    const hl=inout(t,dry,wt+.1,.22,.3);if(hl>.01)glowStroke(c,9,c=>{c.globalAlpha*=hl;c.beginPath();c.arc(cx,cy,R*.42+6*Math.sin(t*7),0,TAU);c.stroke();},C.orange);
    const g=oC(P(t,L+.1,dry+.1)),q=R*lerp(.06,.35,g)*(1+.025*Math.sin(t*9));if(t<pop)bub(c,cx,cy,q,1,'rgba(255,248,234,.34)');burst(c,cx,cy,R*.36,P(t,pop,pop+.35));});}

// ٥) القمع كامل: صبة وحدة تكفي عشان يغمق البن كله، وثلاث قطرات = ثلاثة أضعاف
function soakAll(c,t,lt){const p0=W_(4,'خل',-.1),p1=W_(4,'وزن',.1),n0=W_(4,'ثلاثه',-.06),off=ioQ(P(t,p1,p1+.24)),on=P(t,p0,p0+.22),z=lerp(1,1.05,ioS(P(t,K[4],K[5]+.4))),y=lerp(1000,1012,P(t,K[4],K[5])),lb=oC(P(t,W_(4,'اضعاف',-.12),W_(4,'اضعاف',.2)));backdrop(c,t);
  const f=lerp(.24,.4,oC(P(t,K[4],p0)))+.72*ioS(P(t,p0+.15,p1+.1)),wk=P(t,p0,p1);
  camera(c,{y,z},c=>{snap(c);const Y=925,s=1.36,sf=Y+s*(-79-20*wk);
    sect(c,CX,Y,s,t,{bed:.72,grain:10,wet:spread(f),puff:.3+.75*wk,pool:.7*on*(1-P(t,p1,p1+.5)),gas:.35+.65*wk});
    // «كله»: حد برتقالي حول البن كامل، الناشف والمبلول
    const al=inout(t,W_(4,'كله',-.22),W_(4,'اول',.35),.25,.4);if(al>.01)at(c,CX,Y,s,0,c=>{const yb=lerp(156,-170,.72)-4,q=coneW(yb)-6;c.globalAlpha*=al;glowStroke(c,7+1.5*Math.sin(t*8),c=>{c.beginPath();poly(c,[[-q,yb],[q,yb],[CONE.wb-2,CONE.bot-10],[-CONE.wb+2,CONE.bot-10]]);c.stroke();},C.orange);});
    if(on>0&&off<1)pour(c,CX,lerp(under(y,z),sf-14,off),sf-4,t,{on,w:26,ripple:90});
    [0,1,2].forEach(i=>{const e=oB(P(t,n0+i*.17,n0+.32+i*.17)),x=CX+(1-i)*132;if(e<=0)return;snap(c);const fl=5*Math.sin(t*3.4+i*1.3);c.save();c.translate(x,1348+fl);c.scale(e,e);drop(c,0,0,44,{tint:rgba('#F0A35C',.85),lw:5,edge:1.1,shadow:.45});c.restore();});
    label(c,'حوالي 3 أضعاف وزن البن',CX,1462,{a:lb,size:44});});}

// ٦) نفس القمع فوق الكوب: قطرتين تنمسك داخل البن، والباقي ينزل
function holdDrip(c,t,lt){const h0=W_(5,'يمسك',-.08),n0=W_(5,'ضعف',-.08),d0=W_(5,'وجزء',-.05),z=lerp(1,1.05,ioS(P(t,K[5],K[6]+.4))),y=lerp(1010,1020,P(t,K[5],K[6])),lb=oC(P(t,n0,n0+.32));backdrop(c,t);
  camera(c,{y,z},c=>{snap(c);const Y=962,s=1.18,fl=lerp(.04,.3,ioS(P(t,d0,K[6]+.5)));
    sect(c,CX,Y,s,t,{bed:.64,grain:10,puff:.8,gas:.5,hold:oC(P(t,h0,h0+.9))});
    [1,-1].forEach((d,i)=>{const e=oB(P(t,n0+i*.16,n0+.34+i*.16)),q=P(t,K[5],n0+i*.16);if(e<=0)return;snap(c);const by=Y+4+3*Math.sin(t*3+i*2);glowFill(c,c=>c.arc(CX+d*62,by,30*e,0,TAU),rgba(C.orange,.7),30);c.save();c.translate(CX+d*62,by);c.scale(e,e);drop(c,0,0,42,{tint:rgba('#F6B36C',.96),lw:5,edge:1.2,hi:.6,shadow:.4});c.restore();});
    snap(c);const cs=1.12,cy=Y+s*206+120*cs,sf=cy+cs*lerp(126,-104,fl),nz=Y+s*238;
    cup(c,CX,cy,cs,{fill:fl,t});drips(c,CX,nz,sf-8,t,{n:lerp(0,1,P(t,K[5],d0))<1?1:3,rate:t<d0?.8:1.5,r:t<d0?10:15,col:'#8A3A10'});
    if(t>d0)for(let i=0;i<2;i++){const k=(t*1.5+i/2)%1;c.save();c.globalAlpha=.7*(1-k);c.strokeStyle='#F0B07A';c.lineWidth=4;c.beginPath();c.ellipse(CX,sf+3,16+80*k,(16+80*k)*.16,0,0,TAU);c.stroke();c.restore();}
    label(c,'تقريباً ضعف وزنه',CX,Y-s*147,{a:lb,size:44});});}

// ٧) الميزان: 15 جرام بن، ثم 45 جرام موية
function weigh(c,t,lt){const c0=K[6]+.3,c1=W_(6,'خمسطعش',.12),w0=W_(6,'صب',-.02),w1=W_(6,'واربعين',.12),off=ioQ(P(t,w1,w1+.2)),z=lerp(1,1.06,ioS(P(t,K[6],K[7]+.4))),y=lerp(1040,1026,P(t,K[6],K[7])),bk=ioS(P(t,c0+.2,c1+.1)),wk=P(t,w0,w1);backdrop(c,t);
  camera(c,{y,z},c=>{snap(c);const top=under(y,z),bed=lerp(.03,.62,bk),yb=lerp(156,-170,bed),sf=RIG.dy+RIG.ds*(yb-30*wk);
    const v=t<w0?Math.round(15*P(t,c0+.2,c1)):Math.round(45*P(t,w0+.12,w1));
    rig(c,t,{val:String(v),bed,wet:spread(1.45*ioS(P(t,w0,w1+.35))-.05),puff:1.2*P(t,w0+.2,K[7]+.3),pool:.7*P(t,w0,w0+.2)*(1-P(t,w1,w1+.4)),gas:P(t,w0+.25,w1),fill:.001+.1*P(t,w1-.3,K[7]+.4)});
    if(t<c1+.35)for(let i=0;i<70;i++){const t0=c0-.25+rnd(i*3.7)*(c1-c0-.05),k=(t-t0)/.42;if(k<=0||k>=1)continue;const X=CX+(rnd(i*5.1)-.5)*lerp(60,120,k);c.fillStyle=dryC(rnd(i*2.3));c.beginPath();c.ellipse(X,lerp(top,RIG.dy+RIG.ds*yb,k*k),11+5*rnd(i),9+4*rnd(i*2),i+t*6,0,TAU);c.fill();}
    if(t>w0&&off<1)pour(c,CX,lerp(top,sf-14,off),sf-4,t,{on:P(t,w0,w0+.16),w:24,ripple:70});});}

// ٨) الانتظار: السطح من فوق والوقت يلف حوله لين 40، والفقاعات تهدأ وما تختفي. يقطع وهي تتحرك
function wait(c,t,lt){const a0=W_(6,'وانتظر'),k=P(t,a0,END-.12),lb=oC(P(t,W_(6,'اربعين',-.08,1),W_(6,'اربعين',.25,1))),z=lerp(1,1.07,ioS(P(t,K[7],END+1))),cx=CX,cy=1000,R=292;backdrop(c,t);
  camera(c,{y:lerp(975,985,P(t,K[7],END+1)),z},c=>{disc(c,cx,cy,R,t,()=>1);
    // لمعة موية خفيفة على السطح
    for(let i=0;i<3;i++){const q=(t*.35+i/3)%1;c.save();c.globalAlpha=.22*(1-q);c.strokeStyle='#F6CC98';c.lineWidth=5;c.beginPath();c.arc(cx,cy,R*(.25+.7*q),0,TAU);c.stroke();c.restore();}
    for(let i=0;i<30;i++){const an=i*2.39996,rd=R*lerp(.55,.88,Math.sqrt(rnd(i*3.9))),p=lerp(.8,1.7,rnd(i*6.1)),q=((t/p)+rnd(i*8.7))%1,born=t-q*p,calm=lerp(1,.22,ioS(P(born,a0,END)));if(i/30>calm)continue;const r=(17+20*rnd(i*2.2))*lerp(.62,1,calm),X=cx+rd*Math.cos(an),Y=cy+rd*Math.sin(an);if(q<.76)bub(c,X,Y,r*oC(q/.76),1,'rgba(255,240,214,.5)');else burst(c,X,Y,r,(q-.76)/.24);}
    c.strokeStyle=CR(.16);c.lineWidth=26;c.beginPath();c.arc(cx,cy,R+72,0,TAU);c.stroke();
    glowStroke(c,26,c=>{c.beginPath();c.arc(cx,cy,R+72,-Math.PI/2,-Math.PI/2+TAU*Math.max(.004,k));c.stroke();},C.orange);
    c.fillStyle='rgba(40,10,0,.62)';c.beginPath();c.arc(cx,cy,R*.46,0,TAU);c.fill();bigNum(c,String(Math.floor(40*k+.001)),cx,cy+8,168,oC(P(t,K[7]+.1,K[7]+.4)),C.cream);
    label(c,'حوالي 40 ث',cx,1466,{a:lb,size:56});});}

const B1=K[2]+.75,B2=W_(5,'يمسك',-.1);
window.SPONSOR=[{a:B1,b:B1+2.45},{a:B2,b:B2+2.5}];
start({
  shots:[{id:'hook',a:0,b:K[1],draw:hook},{id:'inside',a:K[1],b:K[2],draw:inside,trans:{type:'flood',dur:.5,x:CX,y:800}},{id:'meet',a:K[2],b:K[3],draw:meet,trans:{type:'whip',dir:'up',dur:.42}},{id:'surface',a:K[3],b:K[4],draw:surface,trans:{type:'flood',dur:.48,x:CX,y:800}},
    {id:'soak',a:K[4],b:K[5],draw:soakAll,trans:{type:'wipe',dur:.55}},{id:'hold',a:K[5],b:K[6],draw:holdDrip,trans:{type:'whip',dir:'up',dur:.42}},{id:'weigh',a:K[6],b:K[7],draw:weigh,trans:{type:'wipe',dur:.55}},{id:'wait',a:K[7],b:END+1,draw:wait,trans:{type:'flood',dur:.45,x:CX,y:780}}],
  hl:{0:['تنتظر'],1:['غاز'],2:['فقاعات'],3:['ناشف'],4:['ثلاثة'],5:['ضعف'],6:['أربعين']},
  events:[{at:.03,sfx:'pour',len:.85,db:-20},{at:W_(0,'وبعدها',.05),sfx:'tap',db:-20},{at:W_(0,'وبعدها',.2),sfx:'bubble',len:1,db:-22},{at:W_(0,'وبعدها',.64),sfx:'drip',db:-20},
    {at:K[1]+.2,sfx:'whoosh',db:-20},{at:W_(1,'التحميص'),sfx:'steam',len:.8,db:-24},...[0,4,8,12,16].map((i,k)=>({at:W_(1,'داخله',-.02)+i*.028,sfx:'pop',pitch:.8+k*.1,db:-23})),{at:W_(1,'ثاني'),sfx:'glass',db:-24},
    {at:K[2]+.18,sfx:'whip',db:-21},{at:K[2]+.4,sfx:'pour',len:1.2,db:-22},{at:W_(2,'يطلع',-.1),sfx:'bubble',len:K[3]-W_(2,'يطلع')-.1,db:-20},{at:W_(2,'فقاعات'),sfx:'pop',db:-21,pitch:1.2},
    {at:K[3]+.18,sfx:'whoosh',db:-21},{at:K[3]+1.25,sfx:'pop',db:-22,pitch:1.1},{at:K[3]+1.65,sfx:'pop',db:-23,pitch:1.3},{at:W_(3,'ناشف'),sfx:'tick',db:-21},{at:W_(3,'تبلل',.28),sfx:'pop',db:-18,pitch:.75},
    {at:K[4]+.22,sfx:'whoosh',db:-21},{at:W_(4,'كله',-.1),sfx:'tick',db:-21},{at:W_(4,'خل',-.05),sfx:'pour',len:W_(4,'وزن')-W_(4,'خل')+.2,db:-20},...[0,1,2].map(i=>({at:W_(4,'ثلاثه',.02)+i*.17,sfx:'drip',db:-18,pitch:.9+.12*i})),
    {at:K[5]+.18,sfx:'whip',db:-21},{at:W_(5,'يمسك'),sfx:'bubble',len:.7,db:-24},{at:W_(5,'ضعف',-.02),sfx:'pop',db:-19,pitch:.85},{at:W_(5,'ضعف',.14),sfx:'pop',db:-19,pitch:1},...[0,.45,.9,1.3].map((k,i)=>({at:W_(5,'وجزء')+.05+k,sfx:'drip',db:-20,pitch:1+.08*i})),
    {at:K[6]+.22,sfx:'whoosh',db:-21},{at:K[6]+.42,sfx:'grind',len:.8,db:-22},{at:W_(6,'خمسطعش',.12),sfx:'tick',db:-20},{at:W_(6,'صب'),sfx:'pour',len:W_(6,'واربعين')-W_(6,'صب')+.2,db:-19},{at:W_(6,'واربعين',.12),sfx:'tap',db:-20},
    {at:K[7]+.18,sfx:'whoosh',db:-21},{at:W_(6,'وانتظر',.2),sfx:'bubble',len:END-W_(6,'وانتظر')+.3,db:-23},...[.4,.9,1.9,2.4,2.9,3.4].map(k=>({at:W_(6,'وانتظر')+k,sfx:'tick',db:-24})),{at:W_(6,'اربعين',0,1),sfx:'pop',db:-19}]});
