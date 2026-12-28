// تكيل البُن بالملعقة؟ هنا الغلط — 2026-12-28-1
// كل التوقيت من الصوت (LINE/WORD/END). الأرقام من script.md: 6 لكل 100، نقص تقريبي 10 إلى 25%، 250 موية = 15 بن.
const W_=(i,w,d=0,n=0)=>WORD(i,w,n)+d,S0=i=>LINE(i).s;
const K=[0,S0(1)-.14,S0(2)-.12,S0(3)-.14,S0(4)-.12,S0(5)-.14,S0(6)-.12]; // بدايات اللقطات السبع
const under=(y,z)=>y+(SIZE.y+30-H/2)/z; // مكان كبسولة النص داخل الكاميرا (بداية الصبة)

// ===== حبيبات =====
const MID=i=>mixC('#3A0F00','#B85A1C',rnd(i*3.7)*.85),LIGHT=i=>mixC('#A8662F','#E2B078',rnd(i*3.7)),DARK=i=>mixC('#260800','#6A2A0C',rnd(i*3.7)*.9);
function gr(c,x,y,r,i,col){if(r<.6)return;c.fillStyle=col;c.beginPath();for(let k=0;k<7;k++){const a=k/7*TAU+rnd(i)*6,q=r*(.84+.32*rnd(i*9+k));c[k?'lineTo':'moveTo'](x+q*Math.cos(a),y+q*Math.sin(a));}c.closePath();c.fill();}
// حبيبات تنزل من y1 إلى y2 بين الوقتين a و b
function fall(c,t,a,b,n,y1,y2,sp,col=MID,r=8,seed=0){for(let i=0;i<n;i++){const d=.3+.12*rnd(i*1.9+seed),t0=lerp(a,b-d,(i+rnd(i*3.3+seed)*.8)/n),k=(t-t0)/d;if(k<=0||k>=1)continue;c.save();c.globalAlpha*=cl(k*6);gr(c,CX+(rnd(i*5.1+seed)-.5)*2*sp*lerp(.55,1,k),lerp(y1,typeof y2==='function'?y2():y2,k*k),r*(.75+.6*rnd(i*2.7)),i+seed,col(i+seed));c.restore();}}
// شبكة حبيبات داخل قص جاهز. wave(x) من 0 إلى 1 = كم تحولت هالمنطقة من فاتح متراص إلى غامق منتفخ
function packed(c,x0,y0,w,h,wave,t=0){const st1=12.5,st2=27;let i=0;
  for(let y=y0,r=0;y<y0+h;y+=st1*.86,r++)for(let x=x0+(r%2)*st1/2;x<x0+w;x+=st1){i++;const k=1-cl(wave(x)*1.6-.3*rnd(i));if(k>0)gr(c,x+(rnd(i*1.3)-.5)*3,y+(rnd(i*2.1)-.5)*3,8.2*k,i,LIGHT(i));}
  i=5000;for(let y=y0,r=0;y<y0+h;y+=st2*.88,r++)for(let x=x0+(r%2)*st2/2;x<x0+w;x+=st2){i++;const k=oB(cl(wave(x)*1.6-.35-.25*rnd(i)));if(k<=0)continue;const X=x+(rnd(i*1.3)-.5)*5,Y=y+(rnd(i*2.1)-.5)*5,R=14.2*k;gr(c,X,Y,R,i,DARK(i));c.fillStyle='#F0D3A4';[[-.28,-.16,.3],[.4,.32,.19]].forEach(([a,b,q],n)=>{if(rnd(i*7+n)<.15)return;c.beginPath();c.arc(X+a*R,Y+b*R,q*R*(.8+.5*rnd(i+n)),0,TAU);c.fill();});}}

// ===== ملعقة من الجنب: الصحن في المنتصف واليد أفقية. y مستوى الحافة =====
const BW=130,BD=92,heapP=(w,h,open)=>c=>{c.moveTo(-w*.95,2);c.bezierCurveTo(-w*.62,-h*.5,-w*.4,-h,0,-h);c.bezierCurveTo(w*.4,-h,w*.62,-h*.5,w*.95,2);if(!open)c.closePath();};
function scoop(c,x,y,s,o={}){const {h=104,len=130,fill,line=0,back='#2B0A00'}=o;at(c,x,y,s,0,c=>{
  pane(c,BW-16,-14,len+16,28,14,{tint:OR(.88),hi:.35,shadow:.4});
  const bowl=c=>{c.moveTo(BW,0);c.ellipse(0,0,BW,BD,0,0,Math.PI);c.closePath();};glass(c,bowl,{box:[-BW,0,2*BW,BD],tint:OR(.42),lw:6,edge:1.2,shadow:.5});
  c.save();c.beginPath();heapP(BW,h)(c);c.moveTo(BW-10,0);c.ellipse(0,0,BW-10,BD-11,0,0,Math.PI);c.closePath();c.clip();c.fillStyle=back;c.fillRect(-BW,-h-10,2*BW,h+BD+10);if(fill)fill(c);else grounds(c,-BW,-h-8,2*BW,h+BD+10,15,{density:1.25});c.restore();
  c.strokeStyle=OR(.92);c.lineWidth=7;c.lineCap='round';c.beginPath();c.ellipse(0,0,BW,BD,0,0,Math.PI);c.stroke();
  if(line>0){c.save();c.globalAlpha*=line;c.strokeStyle=C.brown;c.lineWidth=5;c.setLineDash([13,11]);c.beginPath();heapP(BW+5,h+9,true)(c);c.stroke();c.restore();}});}

// ===== ميزان رقمي. y سطح الصحن. roll: أرقام تلف وما تثبت =====
function bal(c,x,y,s,o={}){const {txt='',roll=0,on=1,glow=0,t=0}=o;at(c,x,y,s,0,c=>{
  pane(c,-235,0,470,26,13,{tint:CR(.34),shadow:.3});pane(c,-255,36,510,108,30,{tint:CR(.2),shadow:.5});
  if(glow>0)glowStroke(c,7,c=>{rr(c,-255,36,510,108,30);c.globalAlpha*=glow;c.stroke();},C.orange);
  c.fillStyle=INK(.95);rr(c,-150,50,300,80,20);c.fill();c.save();rr(c,-150,50,300,80,20);c.clip();c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.font=FONT(0,roll>0?60:48);c.fillStyle=C.orange;c.globalAlpha*=on;
  if(roll>0)[-1,0,1].forEach((d,j)=>{const p=t*(3.4+1.3*j)*roll+j*3.1+7*rnd(j),f=ioC(P(p-Math.floor(p),.35,1));for(let n=-1;n<2;n++){c.globalAlpha=on*(1-.7*Math.min(1,Math.abs(n+f)));c.fillText(String((((Math.floor(p)-n)%10)+10)%10),d*62,92+(n+f)*74);}});
  else c.fillText(txt,0,85);c.restore();});}

// ===== ميزان بمؤشر (بدون جرامات). v من 0 إلى 1، ref القراءة القديمة، marks علامات على القوس =====
const DC={cy:236,R:158};
function dial(c,x,y,s,o={}){const {v=.5,ref=0,refA=0,marks=[],win=null,winA=1,gap=1}=o,A=k=>Math.PI*(1+k),{cy,R}=DC,pt=(k,r)=>[r*Math.cos(A(k)),cy+r*Math.sin(A(k))];at(c,x,y,s,0,c=>{
  pane(c,-235,0,470,26,13,{tint:CR(.34),shadow:.3});pane(c,-255,36,510,win!=null?lerp(236,316,winA):236,38,{tint:CR(.14),hi:.6,shadow:.5});
  const arc=(a,b,col,w=34)=>{if(b-a<.002)return;c.strokeStyle=col;c.lineWidth=w;c.lineCap='butt';c.beginPath();c.arc(0,cy,R,A(a),A(b));c.stroke();};
  arc(0,1,CR(.2));arc(0,v,C.orange);if(ref>v&&gap>0){arc(v,ref,rgba('#FFB36B',.75*gap));c.save();c.setLineDash([9,8]);c.strokeStyle=rgba(C.orange,gap);c.lineWidth=5;c.beginPath();c.arc(0,cy,R+17,A(v),A(ref));c.stroke();c.beginPath();c.arc(0,cy,R-17,A(v),A(ref));c.stroke();c.restore();}
  c.strokeStyle=INK(.5);c.lineWidth=4;for(let i=0;i<=20;i++){const a=pt(i/20,R-24),b=pt(i/20,R-(i%5?34:44));c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke();}
  if(refA>0){c.save();c.globalAlpha*=refA;c.fillStyle=C.brown;const a=pt(ref,R+20),b=pt(ref-.035,R+46),d=pt(ref+.035,R+46);c.beginPath();poly(c,[a,b,d]);c.fill();c.restore();}
  marks.forEach(([k,a])=>{if(a<=0)return;c.save();c.globalAlpha*=a;c.strokeStyle=C.brown;c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(...pt(k,R-20));c.lineTo(...pt(k,R+20+8*a));c.stroke();c.restore();});
  const n=pt(v,R-6),l=pt(v-.5,13),r=pt(v+.5,13);c.save();c.shadowColor='rgba(60,20,0,.35)';c.shadowBlur=10*SC;c.shadowOffsetY=5*SC;c.fillStyle=C.brown;c.beginPath();poly(c,[l,n,r]);c.fill();c.beginPath();c.arc(0,cy,21,0,TAU);c.fill();c.restore();c.fillStyle=C.cream;c.beginPath();c.arc(0,cy,8,0,TAU);c.fill();
  if(win!=null){c.save();c.globalAlpha*=P(winA,.5,1);c.fillStyle=INK(.95);rr(c,-225,264,450,72,18);c.fill();c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.font=FONT(0,40);c.fillStyle=C.orange;c.fillText(win,0,297);c.restore();}});}

// ===== ثقل وزن صغير، وداخله سهم ينزل =====
function weight(c,x,y,s,o={}){const {down=0,t=0}=o;if(s<=.02)return;at(c,x,y,s,0,c=>{c.strokeStyle='#5A1500';c.lineWidth=17;c.beginPath();c.arc(0,-84,27,0,TAU);c.stroke();
  glass(c,c=>{c.moveTo(-54,-62);c.lineTo(54,-62);c.quadraticCurveTo(66,-62,69,-50);c.lineTo(94,62);c.quadraticCurveTo(97,78,80,78);c.lineTo(-80,78);c.quadraticCurveTo(-97,78,-94,62);c.lineTo(-69,-50);c.quadraticCurveTo(-66,-62,-54,-62);c.closePath();},{box:[-96,-62,192,140],tint:rgba('#5A1500',.93),hi:.22,lw:4,shadow:.5});
  if(down>0){const q=(t*1.5)%1,y0=-30+14*q;c.save();c.globalAlpha*=down;arrow(c,0,y0,0,y0+58,down,{w:13,col:C.orange});c.restore();}});}

// ===== كوب زجاج للموية. y قاعدته، fill من 0 إلى 1 =====
const TH=252,lvl=g=>g/250*.88; // 100 و200 و250 جرام على نفس الكوب
function glassCup(c,x,y,s,o={}){const {fill=0,t=0,rip=0}=o;at(c,x,y,s,0,c=>{const w=v=>lerp(118,150,v),path=c=>{c.moveTo(-150,-TH);c.lineTo(150,-TH);c.lineTo(120,-16);c.quadraticCurveTo(118,0,102,0);c.lineTo(-102,0);c.quadraticCurveTo(-118,0,-120,-16);c.closePath();};
  glass(c,path,{box:[-150,-TH,300,TH],tint:CR(.1),lw:6,edge:1.2,shadow:.45});
  if(fill>.004){const yy=-20-(TH-34)*fill,f=X=>yy+(3+4*rip)*Math.sin(t*5+X*.028)+(2+3*rip)*Math.sin(t*7.3-X*.05),g=c.createLinearGradient(0,yy,0,-18);g.addColorStop(0,'rgba(250,222,180,.9)');g.addColorStop(1,'rgba(229,168,104,.92)');
    c.save();c.beginPath();c.moveTo(-138,-TH);c.lineTo(138,-TH);c.lineTo(108,-24);c.quadraticCurveTo(106,-14,96,-14);c.lineTo(-96,-14);c.quadraticCurveTo(-106,-14,-108,-24);c.closePath();c.clip();c.fillStyle=g;c.beginPath();c.moveTo(-160,0);for(let X=-160;X<=160;X+=10)c.lineTo(X,f(X));c.lineTo(160,0);c.closePath();c.fill();
    c.strokeStyle=WH(.9);c.lineWidth=5;c.beginPath();for(let X=-160;X<=160;X+=10)c[X>-160?'lineTo':'moveTo'](X,f(X)+3);c.stroke();
    if(rip>0)for(let i=0;i<3;i++){const k=(t*1.3+i/3)%1;c.globalAlpha=.8*rip*(1-k);c.strokeStyle='#FFF';c.lineWidth=4;c.beginPath();c.ellipse(0,yy+7,14+112*k,(14+112*k)*.13,0,0,TAU);c.stroke();}c.restore();}
  [100,200,250].forEach(g=>{const v=lvl(g),Y=-20-(TH-34)*v,X=w((-Y)/TH)-4,on=fill>=v-.012;c.strokeStyle=on?C.orange:INK(.4);c.lineWidth=on?8:6;c.lineCap='round';[-1,1].forEach(d=>{c.beginPath();c.moveTo(d*X,Y);c.lineTo(d*(X-34),Y);c.stroke();});});
  c.fillStyle=WH(.5);c.beginPath();c.roundRect(-122,-TH+32,12,120,6);c.fill();});}

// كومة بن على صحن. مساحتها على قد الجرامات (رسم ثنائي الأبعاد)
function pile(c,x,y,g,t,col=MID){if(g<.05)return;const k=Math.sqrt(g/15),w=196*k,h=138*k;c.save();c.translate(x,y);c.save();c.beginPath();heapP(w,h)(c);c.clip();c.fillStyle='#2B0A00';c.fillRect(-w,-h,2*w,h+4);grounds(c,-210,-170,420,180,16,{density:1.25});c.restore();
  for(let i=0;i<46;i++){const u=-1+2*(i+.5)/46,X=u*w*.93,q=1-Math.pow(Math.abs(u),1.5),Y=-h*Math.pow(q,1.15);gr(c,X,Y-1,7+4*rnd(i),i,col(i));}c.restore();return h;}

// ١) الهوك: ملعقة مليانة تنزل على الميزان، والرقم يلف وما يثبت، وعلى «الغلط» علامة غلط فوقها
const HK={py:1150,s:1.5,sp:1.72};
const spoonY=(t,p)=>p-BD*HK.sp-lerp(262,0,ioC(P(t,-.12,W_(0,'بالملعقة',.12))))+(t<W_(0,'بالملعقة')?4*Math.sin(t*9):0);
function hookBody(c,t,lift=0){const land=W_(0,'بالملعقة',.1),d=t-land,dip=d>0?12*Math.exp(-d*5)*Math.cos(d*22):0,py=HK.py+dip,x0=W_(0,'الغلط',-.1);
  snap(c);bal(c,CX,py,HK.s,{t,roll:lift>0?0:1,txt:'',on:1-lift});
  snap(c);const Y=spoonY(t,py)-lift*1750;scoop(c,CX,Y,HK.sp,{h:104,len:92});
  // حبيبات تطيح من الحافة لما تنزل الملعقة
  if(d>0&&d<.7)for(let i=0;i<16;i++){const sd=i%2?1:-1,q=cl(d/(.3+.3*rnd(i))),X=CX+sd*lerp(150+40*rnd(i*3),215+90*rnd(i*2),q),y0=py-150;gr(c,X,lerp(y0,py-6,q*q),8+4*rnd(i),i,MID(i));}
  else if(d>=.7&&lift<=0)for(let i=0;i<16;i++){const sd=i%2?1:-1;gr(c,CX+sd*(215+90*rnd(i*2)),py-6,8+4*rnd(i),i,MID(i));}
  const k=oB(P(t,x0,x0+.26));if(k>0){snap(c);tick(c,CX,Y-30+3*Math.sin(t*6),96,k,false);}}
function hook(c,t,lt){backdrop(c,t);camera(c,{y:lerp(975,990,P(t,0,K[1])),z:lerp(1,1.05,ioS(P(t,0,K[1]+.3)))},c=>hookBody(c,t));}

// ٢) الملعقة تطلع، ويبقى الميزان: 6 جرام بن تحت، و100 جرام موية فوقها
const TI={up:842,lo:1204,s:1.2,lab:1470};
function tiers(c,t,o){const {g,ml,on=0,rip=0,top,drop=0,labs}=o;
  snap(c);bal(c,CX,TI.lo,TI.s,{txt:Math.round(g)+' جرام'});pile(c,CX,TI.lo+3,g,t);
  if(drop<1){const oy=-900*drop;snap(c);bal(c,CX,TI.up+oy,TI.s,{txt:Math.round(ml)+' جرام'});snap(c);const f=lvl(ml),sf=TI.up-20-(TH-34)*f;if(on>0)pour(c,CX,top,sf+6,t,{on,w:22,ripple:0});glassCup(c,CX,TI.up+oy,1,{fill:f,t,rip});}}
function swap(c,t,lt){const a=W_(1,'بدل',.05),b=W_(1,'استخدم',-.04),mz=W_(1,'ميزان'),m0=W_(1,'وابدا',.05),m1=m0+.6,g0=W_(1,'تقطيرك',.05),g1=W_(1,'بسته',.12),u0=W_(1,'جرام',.05),w0=W_(1,'لكل',-.02),w1=W_(1,'ميه',.1);
  backdrop(c,t);const lift=ioS(P(t,a,a+1.1)),z=t<m0?lerp(1.05,1.1,ioS(P(t,K[1],m0))):lerp(1.1,1.02,ioS(P(t,m0,m1+.3)))+.03*P(t,m1,K[2]),y=lerp(990,985,P(t,K[1],K[2]));
  camera(c,{y,z},c=>{if(t<b)return hookBody(c,t,Math.max(.0001,lift));
    const e=ioC(P(t,m0,m1)),pu=Math.exp(-Math.pow((t-mz-.12)/.2,2)),g=6*P(t,g0+.22,g1),ml=100*P(t,w0,w1);
    if(t<u0-.3){const rise=ioC(P(t,b,b+.6)),py=lerp(lerp(HK.py,1010,rise),TI.lo,e),s=lerp(HK.s*(1+.05*pu),TI.s,e);snap(c);bal(c,CX,py,s,{txt:Math.round(g)+' جرام',on:P(t,b+.05,b+.2),glow:inout(t,mz-.05,m0+.1,.15,.3)});pile(c,CX,py+3,g,t);fall(c,t,g0-.1,g1+.08,64,under(y,z)+60,()=>py-138*Math.sqrt(g/15),70,MID,9);return;}
    tiers(c,t,{g,ml,top:under(y,z),drop:1-oC(P(t,u0-.05,u0+.42)),on:P(t,w0-.12,w0+.04)*(1-P(t,w1,w1+.1)),rip:P(t,w0,w0+.15)*(1-P(t,w1,w1+.7))});fall(c,t,g0-.1,g1+.08,64,under(y,z)+60,()=>TI.lo-90,70,MID,9);
    label(c,'6 جرام بن لكل 100 جرام موية',CX,TI.lab,{a:oC(P(t,w1-.1,w1+.2)),size:50});});}

// ٣) داخل الملعقة: الحبيبات تعبّي المكان لين الحافة، والخط البرتقالي يحدد المساحة. «مو وزنه» = ثقل عليه غلط
const IN={y:830,w:428,d:362,wall:30},SLOT=(()=>{const L=[];let i=0;for(let r=0;r<11;r++)for(let k=-13;k<=13;k++){i++;const X=k*42+(r%2)*21+(rnd(i)-.5)*9,Y=22+r*35+(rnd(i*2.3)-.5)*8;if(Math.pow(X/(IN.w-20),2)+Math.pow(Y/(IN.d-18),2)<1)L.push({X,Y,i,r:20+7*rnd(i*4.1),o:-Y+70*rnd(i*6.7)});}L.sort((a,b)=>a.o-b.o);return L;})();
function inside(c,t,lt){const f0=K[2]+.12,f1=W_(2,'الحجم',.12),l0=W_(2,'الحجم',.05),p0=W_(2,'المكان',-.02),n0=W_(2,'مو',-.02),x0=W_(2,'وزنه',.12);backdrop(c,t);
  camera(c,{y:lerp(1000,1010,P(t,K[2],K[3])),z:lerp(1,1.06,ioS(P(t,K[2],K[3]+.3)))},c=>{snap(c);const {y,w,d,wall}=IN;c.save();c.translate(CX,y);
    pane(c,w-10,-24,400,48,24,{tint:OR(.88),hi:.35,shadow:.4});
    const inn=c=>{c.moveTo(w,0);c.ellipse(0,0,w,d,0,0,Math.PI);c.closePath();};
    glass(c,c=>{c.moveTo(w+wall,0);c.ellipse(0,0,w+wall,d+wall,0,0,Math.PI);c.closePath();},{box:[-w-wall,0,2*(w+wall),d+wall],tint:OR(.5),lw:7,edge:1.2,shadow:.5});
    c.save();c.beginPath();inn(c);c.clip();c.fillStyle='rgba(253,242,222,.93)';c.fillRect(-w,0,2*w,d);c.restore();
    c.save();c.beginPath();c.rect(-W,-220,2*W,220);inn(c);c.clip();const N=SLOT.length,pos=SLOT.map((q,n)=>{const t0=lerp(f0,f1-.3,n/N),k=cl((t-t0)/.3),jig=k>=1?1.6*Math.sin(t*4+q.i):0;return k<=0?null:[q.X+jig,lerp(-165,q.Y,k*k)+(k>=1?1.2*Math.cos(t*3.3+q.i*2):0),q.r,q.i,cl(k*7),k>=1];});
    pos.forEach(p=>{if(p&&p[5]){c.fillStyle='#250800';c.beginPath();c.arc(p[0],p[1]+3,p[2]*1.32,0,TAU);c.fill();}});
    pos.forEach(p=>{if(!p)return;c.globalAlpha=p[4];gr(c,p[0],p[1],p[2],p[3],MID(p[3]));c.fillStyle=WH(.16);c.beginPath();c.ellipse(p[0]-p[2]*.28,p[1]-p[2]*.32,p[2]*.34,p[2]*.2,0,0,TAU);c.fill();c.globalAlpha=1;});
    const pu=P(t,p0,p0+.25);if(pu>0){c.save();c.beginPath();inn(c);c.clip();c.fillStyle=OR(pu*(.2+.08*Math.sin(t*5)));c.fillRect(-w,0,2*w,d);c.restore();}c.restore();
    const L=2*w+Math.PI/2*(3*(w+d)-Math.sqrt((3*w+d)*(w+3*d)))/1,lk=ioS(P(t,l0,l0+.62));if(lk>0){c.save();c.setLineDash([L*lk,L*2]);glowStroke(c,13,c=>{c.beginPath();c.moveTo(-w,0);c.lineTo(w,0);c.ellipse(0,0,w,d,0,0,Math.PI);c.stroke();},C.orange);c.restore();}
    // المساحة من الجدار للجدار
    const ak=oC(P(t,p0,p0+.4)),br=1+.05*Math.sin(t*5);if(ak>0){c.save();c.globalAlpha=1-P(t,n0-.05,n0+.25)*.0;[-1,1].forEach(sd=>arrow(c,sd*46,150,sd*300*br,150,ak,{w:17,col:C.cream}));arrow(c,0,176,0,306*br,ak,{w:17,col:C.cream});c.restore();}
    c.restore();
    const wk=oB(P(t,n0,n0+.3));if(wk>0){snap(c);weight(c,CX,1372,.98*wk);}const xk=oB(P(t,x0,x0+.25));if(xk>0){snap(c);tick(c,CX,1386,56,xk,false);}});}

const crease=y=>{const u=(y+158)/316,v=1-u;return 12*v*v*v-156*v*v*u+168*v*u*u-10*u*u*u;};
const VOID=(()=>{const L=[];for(let i=1;i<900&&L.length<30;i++){const r=6+9*Math.pow(rnd(i*7.7),1.6),y=(rnd(i*2.3)-.5)*300,x=(rnd(i*5.9)-.5)*216;if(Math.pow(x/(110-r),2)+Math.pow(y/(160-r),2)>1||Math.abs(x-crease(y))<18+r||L.some(q=>Math.hypot(q.x-x,q.y-y)<q.r+r+7))continue;L.push({x,y,r,o:rnd(i*3.1)});}return L;})();
// ٤) الحبة: تغمق، تنتفخ، تطلع داخلها فراغات، وتخف (الثقل يصغر وسهمه ينزل)
function roast(c,t,lt){const c0=W_(3,'الحبه',.05),c1=W_(3,'تنتفخ',.1),s0=W_(3,'تحمصت'),s1=W_(3,'وتخف',.1),l0=W_(3,'وتخف',-.02),ro=lerp(.22,.9,ioS(P(t,c0,c1))),sw=lerp(0,.25,ioS(P(t,s0,s0+.9)))+.75*ioC(P(t,c1-.2,s1)),up=ioS(P(t,l0,K[4]+.5)),wob=inout(t,W_(3,'يتغير',-.1),c0+.2,.2,.3);backdrop(c,t);
  camera(c,{y:lerp(985,975,P(t,K[3],K[4]+.3)),z:lerp(1,1.05,ioS(P(t,K[3],K[4]+.3)))},c=>{const s=lerp(1.42,1.9,sw)*(1+.008*Math.sin(t*4)),Y=lerp(905,850,up)+7*Math.sin(t*2.2);
    snap(c);const hot=inout(t,s0,l0+.1,.4,.5);if(hot>0)glowFill(c,c=>c.ellipse(CX,Y,118*s,168*s,0,0,TAU),rgba(C.orange,.55*hot),60);bean(c,CX,Y,s,{roast:ro});
    c.save();c.beginPath();c.ellipse(CX,Y,112*s,162*s,0,0,TAU);c.clip();VOID.forEach((q,i)=>{const t0=s0+.25+q.o*(s1-s0-.5),k=oB(P(t,t0,t0+.45));if(k<=0)return;const r=s*q.r*k*lerp(.7,1.1,sw),X=CX+s*q.x,y=Y+s*q.y;
      c.save();c.beginPath();c.ellipse(X,y,r*(1+.18*rnd(i)),r*(.86+.2*rnd(i*3)),0,0,TAU);c.fillStyle='#F3D9AE';c.fill();c.clip();c.strokeStyle='rgba(48,12,0,.62)';c.lineWidth=r*.62;c.beginPath();c.ellipse(X+r*.1,y+r*.28,r*1.36,r*1.3,0,0,TAU);c.stroke();c.restore();});c.restore();
    snap(c);const k=oB(P(t,K[3]+.2,K[3]+.5)),lk=ioS(P(t,l0,l0+.6));weight(c,CX,1400+16*wob*Math.sin((t-c0)*9),(1.16-.36*lk)*k,{down:oC(P(t,l0-.05,l0+.25)),t});});}

// ٥) نفس الملعقة ونفس الحجم: بن فاتح متراص يصير أغمق ومنتفخ، والمؤشر ينزل بين 10% و25%
const V0=.74,V10=V0*.9,V25=V0*.75;
function drop(c,t,lt){const l0=W_(4,'غيرت',-.02),g0=W_(4,'لتحميصه',-.1),g1=W_(4,'اغمق',.5),n0=W_(4,'ينقص',.02),a0=W_(4,'عشره'),a1=W_(4,'وعشرين',.12),lb=oC(P(t,W_(4,'حوالي'),W_(4,'حوالي',.3))),wv=P(t,g0,g1);backdrop(c,t);
  let v=lerp(V0,V10,ioS(P(t,n0,a0+.15)));v=lerp(v,V25,ioS(P(t,a0+.25,a1)));if(t>a1)v=lerp(V25,(V10+V25)/2,.5-.5*Math.cos((t-a1)*4));v+=.004*Math.sin(t*7)*(1-P(t,n0,n0+.2));
  camera(c,{y:lerp(990,1005,P(t,K[4],K[5])),z:lerp(1,1.06,ioS(P(t,K[4],K[5]+.3)))},c=>{const py=960,sp=1.5,ds=1.3,Y=py-BD*sp;
    snap(c);dial(c,CX,py,ds,{v,ref:V0,refA:P(t,n0-.1,n0+.15),gap:P(t,n0,n0+.3),marks:[[V10,oC(P(t,a0-.02,a0+.2))],[V25,oC(P(t,a1-.15,a1+.08))]]});
    snap(c);const xw=x=>cl((wv*1.35*(2*BW)-(x+BW))/(.35*2*BW));
    scoop(c,CX,Y,sp,{h:108,len:92,back:'#EBCB98',line:oC(P(t,l0,l0+.35)),fill:c=>{const e=lerp(-BW,BW+40,cl(wv*1.35-.1));c.fillStyle='#8A4E22';if(e<BW)c.fillRect(e,-120,2*BW,240);packed(c,-BW-4,-116,2*BW+8,216,xw,t);}});
    label(c,'ممكن ينقص 10 إلى 25% تقريبًا',CX,1440,{a:lb,size:52});});}

// ٦) الميزان يبيّن الفرق: نزيد بن غامق لين يرجع المؤشر لعلامته، ثم «نقطة بداية» والمؤشر يتحرك حول العلامة
function show(c,t,lt){const d0=W_(5,'هالفرق',.12),d1=W_(5,'والسته',.22),s0=W_(5,'والسته',.06),m0=W_(5,'ميه',-.06),b0=W_(5,'بدايه',-.04),q0=W_(5,'قانون',-.35),lo=(V10+V25)/2;backdrop(c,t);
  const fk=ioS(P(t,d0+.1,d1+.06));let v=lerp(lo,V0,fk)+.004*Math.sin(t*8)*(1-fk);const wb=P(t,q0,q0+.3);v+=.05*wb*Math.sin((t-q0)*6.2);
  camera(c,{y:lerp(985,992,P(t,K[5],K[6])),z:lerp(1,1.05,ioS(P(t,K[5],K[6]+.3)))},c=>{const py=930,ds=1.26,h=lerp(84,112,fk),pul=.5+.5*Math.sin(t*9);
    snap(c);dial(c,CX,py,ds,{v,ref:V0,refA:1,gap:lerp(.55,1,inout(t,W_(5,'يبين'),d1,.2,.2)*pul),win:t<m0?'6 جرام':'6 جرام لكل 100 جرام',winA:oC(P(t,s0,s0+.18))});
    // صحن زجاج فيه البن الغامق
    snap(c);at(c,CX,py,1.36,0,c=>{const dish=c=>{c.moveTo(-172,-78);c.lineTo(172,-78);c.bezierCurveTo(166,-20,120,0,86,0);c.lineTo(-86,0);c.bezierCurveTo(-120,0,-166,-20,-172,-78);c.closePath();};
      glass(c,dish,{box:[-172,-78,344,78],tint:CR(.12),lw:6,edge:1.2,shadow:.45});c.save();c.beginPath();c.moveTo(-150,-60);c.bezierCurveTo(-92,-60-(h-30)*.6,-60,-h-30,0,-h-30);c.bezierCurveTo(60,-h-30,92,-60-(h-30)*.6,150,-60);c.bezierCurveTo(140,-22,108,-11,80,-11);c.lineTo(-80,-11);c.bezierCurveTo(-108,-11,-140,-22,-150,-60);c.closePath();c.clip();c.fillStyle='#EBCB98';c.fillRect(-180,-160,360,170);packed(c,-170,-150,340,160,()=>1,t);c.restore();});
    fall(c,t,d0-.18,d1,54,640,()=>py-1.36*(h+22),84,DARK,12,77);
    if(t>b0){const r=P(t,b0,b0+.5),p=Math.PI*(1+V0),X=CX+ds*(DC.R+34)*Math.cos(p),Y=py+ds*(DC.cy+(DC.R+34)*Math.sin(p));c.save();c.globalAlpha=1-r;c.strokeStyle=C.orange;c.lineWidth=8;c.beginPath();c.arc(X,Y,20+60*oC(r),0,TAU);c.stroke();c.restore();}
    label(c,'نقطة بداية',CX,1462,{a:oC(P(t,b0,b0+.28)),size:62});});}

// ٧) 250 جرام موية = 15 جرام بن: الموية 100 ← 200 ← 250، والبن 6 ← 12 ← 15. يقطع والموية والحبيبات لسا تتحرك
function calc(c,t,lt){const a=K[6]+.16,b=W_(6,'ميتين',.1),e=W_(6,'وخمسين',.22),g0=e+.12,g1=W_(6,'خمسطعش',.1),lb=oC(P(t,g1-.12,g1+.16));backdrop(c,t);
  const ml=100+100*P(t,a,b)+50*P(t,b,e),g=6+6*P(t,a,b)+3*P(t,g0+.2,g1),z=lerp(1.02,1.1,P(t,K[6],END+1)),y=lerp(985,995,P(t,K[6],END+1));
  camera(c,{y,z},c=>{tiers(c,t,{g,ml,top:under(y,z),on:P(t,a-.12,a+.03)*(1-P(t,e,e+.1)),rip:Math.max(.55,P(t,a,a+.1)*(1-P(t,e,e+.6)))});
    const top=()=>TI.lo-138*Math.sqrt(g/15);fall(c,t,a-.05,b+.05,40,1026,top,60,MID,9);fall(c,t,g0,g1+.05,74,1026,top,60,MID,9,40);fall(c,t,g1-.1,END+.6,34,1026,top,46,MID,8,90);
    // حبيبات تتدحرج على جوانب الكومة وتعدّي القطع
    if(t>g0+.3)for(let i=0;i<22;i++){const sd=i%2?1:-1,t0=lerp(g0+.3,END+.7,i/22),k=(t-t0)/.75;if(k<=0||k>=1)continue;const kk=Math.sqrt(g/15),u=lerp(.08,1.12,k*(.6+.4*k)),X=u*196*kk*.93,q=Math.max(0,1-Math.pow(Math.min(1,u),1.5));gr(c,CX+sd*X,TI.lo-138*kk*Math.pow(q,1.15)-7-10*Math.abs(Math.sin(k*9)),10+4*rnd(i),i+Math.floor(k*8),MID(i));}
    label(c,'250 جرام موية = 15 جرام بن',CX,TI.lab,{a:lb,size:52});});}

const B1=W_(2,'الحجم',.16),B2=W_(5,'والسته',.24);
window.SPONSOR=[{a:B1,b:B1+2.6},{a:B2,b:B2+2.5}];
start({
  shots:[{id:'hook',a:0,b:K[1],draw:hook},{id:'swap',a:K[1],b:K[2],draw:swap},{id:'inside',a:K[2],b:K[3],draw:inside,trans:{type:'wipe',dur:.5}},{id:'roast',a:K[3],b:K[4],draw:roast,trans:{type:'flood',dur:.5,x:CX,y:1000}},
    {id:'drop',a:K[4],b:K[5],draw:drop,trans:{type:'whip',dir:'up',dur:.42}},{id:'show',a:K[5],b:K[6],draw:show,trans:{type:'flood',dur:.48,x:CX,y:1230}},{id:'calc',a:K[6],b:END+1,draw:calc,trans:{type:'whip',dir:'up',dur:.4}}],
  hl:{0:['بالملعقة'],1:['بستة'],2:['الحجم'],3:['وتخف'],4:['ينقص'],5:['بداية'],6:['خمسطعش']},
  events:[{at:.05,sfx:'whoosh',db:-22},{at:W_(0,'بالملعقة',.1),sfx:'tap',db:-18},{at:W_(0,'بالملعقة',.3),sfx:'tick',db:-22},{at:W_(0,'هنا',.1),sfx:'tick',db:-23,pitch:1.2},{at:W_(0,'الغلط',-.06),sfx:'hit',db:-20},
    {at:W_(1,'بدل',.2),sfx:'whoosh',db:-20},{at:W_(1,'استخدم',.08),sfx:'tick',db:-20},{at:W_(1,'ميزان'),sfx:'pop',db:-19},{at:W_(1,'تقطيرك'),sfx:'grind',len:.75,db:-22},{at:W_(1,'بسته',.12),sfx:'tick',db:-19},{at:W_(1,'جرام',.05),sfx:'whoosh',db:-22},{at:W_(1,'لكل',-.1),sfx:'pour',len:.85,db:-19},{at:W_(1,'ميه',.1),sfx:'pop',db:-19,pitch:1.1},
    {at:K[2]+.18,sfx:'whoosh',db:-21},{at:K[2]+.4,sfx:'grind',len:1,db:-22},{at:W_(2,'الحجم',.05),sfx:'glass',db:-23},{at:W_(2,'المكان'),sfx:'pop',db:-21},{at:W_(2,'مو'),sfx:'tap',db:-20},{at:W_(2,'وزنه',.12),sfx:'hit',db:-23},
    {at:K[3]+.18,sfx:'whoosh',db:-21},{at:W_(3,'يتغير'),sfx:'tick',db:-22},{at:W_(3,'تحمصت'),sfx:'steam',len:.9,db:-23},...[0,1,2,3].map(i=>({at:W_(3,'اكثر',.1)+i*.17,sfx:'pop',db:-23,pitch:.8+.12*i})),{at:W_(3,'وتخف'),sfx:'whoosh',db:-21,pitch:1.2},
    {at:K[4]+.16,sfx:'whip',db:-21},{at:W_(4,'غيرت'),sfx:'pop',db:-22},{at:W_(4,'لتحميصه',-.05),sfx:'grind',len:1.05,db:-22},{at:W_(4,'ينقص'),sfx:'tick',db:-20},{at:W_(4,'حوالي'),sfx:'pop',db:-20},{at:W_(4,'عشره'),sfx:'tick',db:-20},{at:W_(4,'وعشرين',.1),sfx:'tick',db:-19,pitch:.85},
    {at:K[5]+.18,sfx:'whoosh',db:-21},{at:W_(5,'هالفرق'),sfx:'grind',len:.8,db:-21},{at:W_(5,'والسته',.2),sfx:'glass',db:-23},{at:W_(5,'بدايه'),sfx:'pop',db:-19},{at:W_(5,'قانون',-.3),sfx:'tick',db:-22},
    {at:K[6]+.14,sfx:'whip',db:-21},{at:K[6]+.2,sfx:'pour',len:1.15,db:-19},{at:W_(6,'وخمسين',.22),sfx:'tick',db:-20},{at:W_(6,'وخمسين',.4),sfx:'grind',len:1.6,db:-23},{at:W_(6,'خمسطعش',.08),sfx:'pop',db:-18},{at:W_(6,'خمسطعش',.2),sfx:'bubble',len:END-W_(6,'خمسطعش')+.3,db:-24}]});
