// «قهوتك السعودية ما تطلع شقراء؟» — لون القهوة هو البطل: غامق ← شقرا ← يغمق مع الوقت، ثم لون الحبة نفسها.
const T0=LINE(0),T1=LINE(1),T2=LINE(2),T3=LINE(3),T4=LINE(4),T5=LINE(5);
const wBlonde=WORD(0,'شقراء'),wLight=WORD(1,'فاتح'),wTry=WORD(1,'فجرب'),wStart=WORD(1,'كبداية'),wBoil=WORD(1,'تغليها'),wQuarter=WORD(1,'ربع'),wFire=WORD(1,'نار');
const wLong=WORD(2,'طولت'),wFire2=WORD(2,'النار'),wDark=WORD(2,'يغمق');
const wLeave=WORD(3,'خليتها'),wHalf=WORD(3,'نص'),wMostly=WORD(3,'غالبا'),wDarker=WORD(3,'اغمق');
const wBegin=WORD(4,'يبدأ'),wRoast=WORD(4,'الحمسة'),wTake=WORD(4,'فخذه'),wLight2=WORD(4,'فاتح');
const wDiffer=WORD(5,'تفرق'),wTest=WORD(5,'تجربة'),wHeat=WORD(5,'الحرارة'),wSix=WORD(5,'ست'),wSixL=WORD(5,'فاتح'),wThen=WORD(5,'وبعد'),wTen=WORD(5,'عشر'),wTenD=WORD(5,'غامق');
const cut1=T1.s-.12,cut2=wTry-.2,cut3=T2.s-.32,cut4=T3.s-.16,cut5=T4.s-.2,cut6=T5.s-.2;

// لون القهوة: k=0 شقرا .. 1 غامقة. يرجع [العمق، السطح]
const brew=k=>[mixC('#D9983C','#2E0C02',cl(k)),mixC('#F9D48C','#8A3F12',cl(k))];

// ===== فنجال زجاج فيه موجة وحد لون يتبدل من فوق لتحت =====
function fj(c,x,y,s,{fill=.7,k=0,k2=null,front=0,t=0,sheen=0}){at(c,x,y,s,0,c=>{
  const p=c=>{c.moveTo(-104,-100);c.lineTo(104,-100);c.bezierCurveTo(92,-6,88,70,40,94);c.lineTo(-40,94);c.bezierCurveTo(-88,70,-92,-6,-104,-100);c.closePath();};
  pane(c,-47,90,94,17,7,{tint:CR(.34),shadow:.35});
  glass(c,p,{box:[-104,-100,208,194],tint:CR(.13),shadow:.45,lw:5,edge:1});
  c.save();c.beginPath();p(c);c.clip();const yy=lerp(92,-80,fill),surf=(c,dy)=>{c.beginPath();c.moveTo(-120,110);for(let i=-120;i<=120;i+=8)c.lineTo(i,yy+dy+1.6*Math.sin(i*.06+t*4)+1.2*Math.sin(i*.11-t*3));c.lineTo(120,110);c.closePath();};
  const paint=kk=>{const [d,h]=brew(kk),g=c.createLinearGradient(0,yy,0,96);g.addColorStop(0,h);g.addColorStop(.16,mixC(h,d,.55));g.addColorStop(1,d);c.fillStyle=g;surf(c,0);c.fill();};
  paint(k);
  if(k2!=null&&front>0){const fy=lerp(yy-6,104,front);c.save();c.beginPath();c.moveTo(-120,-100);c.lineTo(120,-100);for(let i=120;i>=-120;i-=8)c.lineTo(i,fy+5*Math.sin(i*.045+t*6));c.closePath();c.clip();paint(k2);c.restore();
    if(front<1){c.strokeStyle='rgba(255,236,190,.9)';c.lineWidth=2.6;c.beginPath();for(let i=-120;i<=120;i+=8)c[i>-120?'lineTo':'moveTo'](i,fy+5*Math.sin(i*.045+t*6));c.stroke();}}
  c.fillStyle='rgba(255,246,222,.75)';c.beginPath();for(let i=-120;i<=120;i+=8)c[i>-120?'lineTo':'moveTo'](i,yy+1.6*Math.sin(i*.06+t*4)+1.2*Math.sin(i*.11-t*3));for(let i=120;i>=-120;i-=8)c.lineTo(i,yy+3.4+1.6*Math.sin(i*.06+t*4)+1.2*Math.sin(i*.11-t*3));c.closePath();c.fill();
  if(sheen>0&&sheen<1){const sx=lerp(-170,170,sheen),g=c.createLinearGradient(sx-46,0,sx+46,0);g.addColorStop(0,WH(0));g.addColorStop(.5,WH(.5));g.addColorStop(1,WH(0));c.fillStyle=g;c.fillRect(-120,-104,240,204);}
  c.strokeStyle=WH(.5);c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(-86,-62);c.quadraticCurveTo(-80,14,-60,56);c.stroke();c.restore();
});}

// ===== دلة زجاج يبان اللي داخلها =====  الأبعاد نفس دلة القالب
const dalBody=c=>{c.moveTo(-74,-128);c.lineTo(74,-128);c.bezierCurveTo(64,-60,60,-40,96,20);c.bezierCurveTo(150,110,140,190,112,206);c.lineTo(-112,206);c.bezierCurveTo(-140,190,-150,110,-96,20);c.bezierCurveTo(-60,-40,-64,-60,-74,-128);c.closePath();};
// دوران الغليان: يطلع من النص وينزل من الجوانب
const flow=(i,t,sp)=>{const sd=i%2?1:-1,rx=12+rnd(i*3)*44,ry=18+rnd(i*5)*72,th=rnd(i*7)*TAU+t*sp*(.7+.6*rnd(i*11));return (lag=0)=>[sd*(62-rx*Math.cos(th-lag)),112-ry*Math.sin(th-lag)];};
function brewIn(c,{k,t,boil,n,gr,plume=0,lv=2}){const [d0,h0]=brew(k-.1),[d1]=brew(k+.12);c.save();c.beginPath();dalBody(c);c.clip();
  const sy=x=>lv+boil*(3.2*Math.sin(x*.085+t*7)+2.2*Math.sin(x*.052-t*5.2)),g=c.createLinearGradient(0,lv,0,206);g.addColorStop(0,h0);g.addColorStop(.12,mixC(h0,d0,.6));g.addColorStop(.5,d0);g.addColorStop(1,d1);
  c.fillStyle=g;c.beginPath();c.moveTo(-160,210);for(let x=-160;x<=160;x+=6)c.lineTo(x,sy(x));c.lineTo(160,210);c.closePath();c.fill();
  c.save();c.beginPath();c.moveTo(-160,210);for(let x=-160;x<=160;x+=6)c.lineTo(x,sy(x));c.lineTo(160,210);c.closePath();c.clip();
  // اللون يطلع من الحبيبات
  if(plume>0)for(let i=0;i<n;i++){const f=flow(i,t,1.5);for(let j=4;j>=0;j--){const [x,y]=f(.2*j),r=(9+8*j)*(.7+.5*rnd(i*13))*lerp(.6,1.25,plume),a=.3*plume*(1-j/5.5),q=c.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(96,34,6,${a})`);q.addColorStop(1,'rgba(96,34,6,0)');c.fillStyle=q;c.fillRect(x-r,y-r,2*r,2*r);}}
  for(let i=0;i<n;i++){const [x,y]=flow(i,t,1.5)(),r=gr*(.6+.75*rnd(i*17));c.fillStyle=mixC('#3A1002','#8E4414',rnd(i*3.7));c.beginPath();for(let q=0;q<6;q++){const a=q/6*TAU+rnd(i)*3+t*.8*(rnd(i*2)-.5),R=r*(.75+.4*rnd(i*9+q));c[q?'lineTo':'moveTo'](x+R*Math.cos(a),y+R*Math.sin(a)*.86);}c.closePath();c.fill();if(gr>4){c.strokeStyle='rgba(255,214,160,.35)';c.lineWidth=.8;c.stroke();}}
  // فقاعات الغليان
  const nb=Math.round(6+18*boil);for(let i=0;i<nb;i++){const u=(t*(.55+.5*rnd(i*2.3))+rnd(i*9))%1,x=(rnd(i*4.1)-.5)*170+6*Math.sin(t*4+i),y=lerp(204,lv+6,u),r=(2.4+4.6*rnd(i*6.7))*(.5+.6*u)*(gr>4?1.25:1)*boil;if(r<.4)continue;c.globalAlpha=.85*Math.min(1,u*6);c.fillStyle='rgba(255,238,205,.38)';c.strokeStyle='rgba(255,244,222,.85)';c.lineWidth=1.3;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.stroke();}
  c.globalAlpha=1;c.restore();
  // رغوة على السطح
  for(let i=0;i<17;i++){const x=-88+i*11,r=(3.2+3.6*rnd(i*8.1))*(.35+.65*boil)*(1+.16*Math.sin(t*6+i*2));c.fillStyle=mixC(h0,'#FFF3DC',.55);c.strokeStyle='rgba(140,70,20,.35)';c.lineWidth=1;c.beginPath();c.arc(x,sy(x)-r*.35,r,0,TAU);c.fill();c.stroke();}
  c.restore();}
function dal(c,x,y,s,o){const {lid=1,off=9}=o;at(c,x+off*s,y,s,0,c=>{
  glass(c,c=>{c.moveTo(86,-122);c.bezierCurveTo(230,-150,236,90,118,120);c.lineTo(112,86);c.bezierCurveTo(184,56,182,-104,82,-86);c.closePath();},{box:[80,-150,156,270],tint:'rgba(82,20,2,.86)',shadow:.3});
  glass(c,c=>{c.moveTo(-70,-108);c.bezierCurveTo(-150,-120,-196,-170,-262,-150);c.bezierCurveTo(-214,-120,-190,-60,-88,-30);c.closePath();},{box:[-262,-170,200,140],tint:CR(.26),shadow:.3});
  glass(c,dalBody,{box:[-140,-128,280,334],tint:CR(.12),shadow:.5,lw:5,edge:1});
  brewIn(c,o);
  c.save();c.beginPath();dalBody(c);c.clip();c.strokeStyle=WH(.42);c.lineWidth=11;c.lineCap='round';c.beginPath();c.moveTo(-78,24);c.bezierCurveTo(-122,96,-124,150,-108,184);c.stroke();c.strokeStyle=WH(.5);c.lineWidth=6;c.beginPath();c.moveTo(-58,-112);c.quadraticCurveTo(-46,-60,-58,-26);c.stroke();c.restore();
  if(lid){glass(c,c=>{c.moveTo(-84,-128);c.lineTo(84,-128);c.bezierCurveTo(60,-190,26,-210,14,-250);c.lineTo(-14,-250);c.bezierCurveTo(-26,-210,-60,-190,-84,-128);c.closePath();},{box:[-84,-250,168,122],tint:rgba('#C27A3A',.62),shadow:.3});glowFill(c,c=>c.arc(0,-264,13,0,TAU),C.orange,14);}
  pane(c,-86,-136,172,16,8,{tint:rgba('#C27A3A',.75),shadow:.15});
});}
// دلة من قدام: المصب جاي علينا والصبة تنزل من نص الشاشة
function dalFront(c,x,y,s,o){at(c,x,y,s,0,c=>{
  glass(c,dalBody,{box:[-140,-128,280,334],tint:rgba('#D98A3A',.5),shadow:.5,lw:5,edge:1});
  c.save();c.beginPath();dalBody(c);c.clip();c.strokeStyle=CR(.42);c.lineWidth=4;[24,44,150,166].forEach(yy=>{const w=yy<100?120:150;c.beginPath();c.moveTo(-w,yy-8);c.quadraticCurveTo(0,yy+14,w,yy-8);c.stroke();});
  for(let i=-4;i<=4;i++){c.fillStyle=CR(.32);c.beginPath();const px=i*27,py=98+10*(1-(i/4)**2);c.moveTo(px,py-20);c.lineTo(px+11,py);c.lineTo(px,py+20);c.lineTo(px-11,py);c.closePath();c.fill();}
  c.strokeStyle=WH(.45);c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(-80,24);c.bezierCurveTo(-122,96,-124,150,-108,184);c.stroke();c.restore();
  glass(c,c=>{c.moveTo(-84,-128);c.lineTo(84,-128);c.bezierCurveTo(60,-190,26,-210,14,-250);c.lineTo(-14,-250);c.bezierCurveTo(-26,-210,-60,-190,-84,-128);c.closePath();},{box:[-84,-250,168,122],tint:rgba('#C2702A',.72),shadow:.3});glowFill(c,c=>c.arc(0,-264,13,0,TAU),C.orange,14);
  const lip=c=>{c.moveTo(-70,-138);c.lineTo(70,-138);c.bezierCurveTo(66,-84,40,-60,25,-30);c.bezierCurveTo(18,-8,-18,-8,-25,-30);c.bezierCurveTo(-40,-60,-66,-84,-70,-138);c.closePath();};
  glass(c,lip,{box:[-70,-138,140,130],tint:rgba('#EBA552',.95),shadow:.7,sb:18,lw:4,edge:1});
  const g=c.createLinearGradient(0,-138,0,-14),[d,h]=brew(o.k);g.addColorStop(0,d);g.addColorStop(1,h);c.fillStyle=g;c.beginPath();c.moveTo(-50,-138);c.lineTo(50,-138);c.bezierCurveTo(46,-92,24,-66,13,-32);c.quadraticCurveTo(0,-12,-13,-32);c.bezierCurveTo(-24,-66,-46,-92,-50,-138);c.closePath();c.fill();
  pane(c,-88,-146,176,18,9,{tint:rgba('#B9651F',.9),shadow:.2});
});}

// ===== نار البوتاجاز =====  h ارتفاع اللهب
function fire(c,x,y,w,h,t,n=9){pane(c,x-w/2-22,y,w+44,24,12,{tint:'rgba(82,20,2,.88)',shadow:.35});
  const one=(i,hh,ww,col,b)=>{const fx=x+(i-(n-1)/2)*(w/n),k=hh*(.86+.12*Math.sin(t*11+i*2.1)+.08*Math.sin(t*17+i*4.3)),sway=3*Math.sin(t*8+i*1.7);glowFill(c,c=>{c.moveTo(fx,y+2);c.bezierCurveTo(fx-ww,y+2,fx-ww*.95,y-k*.42,fx+sway,y-k);c.bezierCurveTo(fx+ww*.95,y-k*.42,fx+ww,y+2,fx,y+2);c.closePath();},col,b);};
  for(let i=0;i<n;i++)one(i,h,w/n*.62,C.orange,18);for(let i=0;i<n;i++)one(i,h*.52,w/n*.34,'#FFD583',6);}
const unitOf=m=>{const n=Math.round(m);return n>=3&&n<=10?'دقايق':'دقيقة';};
// ===== عداد دقايق على شكل ساعة: ربع ساعة = ربع الدايرة، ونص ساعة = نصها =====
function clock(c,x,y,r,m,a){if(a<=.01)return;c.save();c.translate(x,y);const e=lerp(.8,1,a);c.scale(e,e);c.translate(-x,-y);c.globalAlpha*=a;
  glass(c,c=>c.arc(x,y,r,0,TAU),{box:[x-r,y-r,2*r,2*r],tint:PILL,hi:.05,edge:.3,shadow:.5});c.strokeStyle='rgba(253,248,235,.22)';c.lineWidth=r*.13;c.beginPath();c.arc(x,y,r*.82,0,TAU);c.stroke();
  c.strokeStyle='rgba(253,248,235,.75)';c.lineWidth=r*.035;for(let i=0;i<4;i++){const q=i*TAU/4;c.beginPath();c.moveTo(x+Math.cos(q)*r*.755,y+Math.sin(q)*r*.755);c.lineTo(x+Math.cos(q)*r*.885,y+Math.sin(q)*r*.885);c.stroke();}
  if(m>.05)glowStroke(c,r*.13,c=>{c.beginPath();c.arc(x,y,r*.82,-Math.PI/2,-Math.PI/2+TAU*m/60);c.stroke();});
  bigNum(c,toAr(Math.round(m)),x,y-r*.12,r*.74,1,C.cream);c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.font=FONT(1,r*.32);c.fillStyle='rgba(253,248,235,.85)';c.fillText(unitOf(m),x,y+r*.42);c.restore();}

// ١) الهوك: دلة تصب في الفنجال، واللون غامق، وعلى «شقراء» ينقلب ذهبي
function hook(c,t,lt){const f=ioS(P(t,wBlonde-.1,cut1+.04)),k=.93;backdrop(c,t);camera(c,{y:lerp(960,985,ioS(P(t,0,cut1+.4))),z:lerp(1,1.07,ioS(P(t,0,cut1+.4)))},c=>{snap(c);
  dalFront(c,CX,762,1.13,{k:lerp(k,.05,cl(f*3))});snap(c);
  fj(c,CX,1275,2.0,{fill:lerp(.42,.86,oQ(P(t,-.3,cut1+.3))),k,k2:.04,front:f,t});
  pour(c,CX,738,lerp(1275+2*(92-172*.42),1275+2*(92-172*.86),oQ(P(t,-.3,cut1+.3))),t,{w:21,col:mixC('#6A2A0A','#EDB458',cl(f*3)),ripple:120});});}
// ٢أ) الشقراء: نفس الفنجال قريب، لونه فاتح
function light(c,t,lt){const f=ioS(P(t,wLight-.12,wLight+.5));backdrop(c,t);camera(c,{y:lerp(990,968,oC(P(lt,0,1.9))),z:lerp(.94,1.05,oC(P(lt,0,1.9)))},c=>{snap(c);
  fj(c,CX,1090,2.95,{fill:.84,k:lerp(.2,0,f),t,sheen:P(t,wLight-.05,wLight+.75)});steam(c,CX,780,1.2,t,1.5);
  drips(c,CX,560,850,t,{n:1,r:15,rate:1.5,col:'#E9AE50',a:1-P(t,wLight-.2,wLight)});});}
// ٢ب) الدلة على النار، والعداد يوقف عند ١٥
const DY=1096,DS=1.12,CY=624,CR0=120;
function boil(c,t,lt){const b=ioS(P(t,wBoil-.35,wBoil+.5)),m=15*ioS(P(t,wBoil-.1,wQuarter+.12)),fl=ioS(P(t,wFire-.05,wFire+.45)),pop=oB(P(t,wQuarter+.02,wQuarter+.42)),done=t>wQuarter+.02&&t<wQuarter+.6?.07*Math.sin(Math.PI*P(t,wQuarter+.02,wQuarter+.42)):0;
  backdrop(c,t);camera(c,{y:lerp(975,960,ioS(P(lt,0,4))),z:lerp(1,1.045,ioS(P(lt,0,4)))},c=>{snap(c);
    fire(c,CX,1434,430,lerp(46,104,fl),t);snap(c);dal(c,CX,DY,DS,{k:.12,t,boil:lerp(.12,1,b),n:26,gr:3.6});steam(c,CX,776,.4,t,b*1.2);
    snap(c);clock(c,CX,CY,CR0*(1+done),m,oC(P(t,wStart-.1,wStart+.3)));
    label(c,'نار متوسطة',CX,1514,{a:oC(P(t,wFire-.05,wFire+.3)),size:46});});}
// ٣) داخل الدلة: الحبيبات تدور وتطلّع لونها، والقهوة تغمق
function inside(c,t,lt){const k=.1+.22*P(t,cut3,wDark)+.52*ioS(P(t,wDark-.12,T2.e+.1)),pl=lerp(.35,1,P(t,T2.s,wDark+.3)),fl=ioS(P(t,wFire2-.1,wFire2+.35));
  backdrop(c,t,.3);camera(c,{y:lerp(975,962,ioS(P(lt,0,3))),z:lerp(1,1.04,ioS(P(lt,0,3)))},c=>{snap(c);fire(c,CX,1536,600,lerp(58,96,fl),t,11);snap(c);
    dal(c,CX,968,2.24,{k,t,boil:lerp(.7,1.15,P(t,wLong-.1,wLong+.4)),n:46,gr:7,plume:pl,lid:0,off:7,lv:-6});});}
// ٤) نفس الدلة، والعداد يكمل من ١٥ إلى ٣٠ واللون يغمق
function half(c,t,lt){const m=lerp(15,30,ioS(P(t,wLeave-.1,wHalf+.3))),k=.14+.36*P(t,wLeave,wMostly)+.46*ioS(P(t,wMostly,T3.e-.1)),z=ioC(P(t,wMostly-.15,wDarker)),bump=.07*Math.sin(Math.PI*P(t,wHalf+.2,wHalf+.6));
  backdrop(c,t);camera(c,{y:lerp(lerp(972,960,P(lt,0,2.6)),1062,z),z:lerp(lerp(1,1.03,P(lt,0,2.6)),1.36,z)},c=>{snap(c);
    fire(c,CX,1434,430,104,t);snap(c);dal(c,CX,DY,DS,{k,t,boil:lerp(1,1.25,P(t,wLeave,wMostly)),n:30,gr:3.8,plume:.7});steam(c,CX,776,.4,t,1.3*(1-z));
    snap(c);clock(c,CX,CY,CR0*(1+bump),m,1-ioS(P(t,wMostly-.1,wMostly+.25)));});}
// ٥) داخل الحبة وهي تنحمس: الحرارة تدخل من برّا لجوا، والخلايا تنقلب من أخضر إلى ذهبي وتوقف
const BX=372,BY=272,BC=1036;
// نسيج الحبة: خلايا عشوائية (مو صفوف) محسوبة مرة وحدة
const CELLS=(()=>{const N=84;let q=[];for(let i=0;i<N;i++){const r=Math.sqrt((i+.5)/N)*.97,a=i*2.39996;q.push([r*BX*Math.cos(a)+(rnd(i*3)-.5)*44,r*BY*Math.sin(a)+(rnd(i*7)-.5)*44]);}
  const cell=(i,gap)=>{let v=[[-BX,-BY],[BX,-BY],[BX,BY],[-BX,BY]];const [px,py]=q[i];q.forEach(([x,y],j)=>{if(j===i||!v.length)return;const dx=x-px,dy=y-py,L=Math.hypot(dx,dy),nx=dx/L,ny=dy/L,m=L/2-gap,o=[],f=p=>(p[0]-px)*nx+(p[1]-py)*ny-m;v.forEach((A,k)=>{const B=v[(k+1)%v.length],a=f(A),b=f(B);if(a<=0)o.push(A);if(a*b<0){const u=a/(a-b);o.push([lerp(A[0],B[0],u),lerp(A[1],B[1],u)]);}});v=o;});return v;};
  for(let n=0;n<2;n++)q=q.map((p,i)=>{const v=cell(i,0),k=v.length||1;return v.length?[v.reduce((s,a)=>s+a[0],0)/k,v.reduce((s,a)=>s+a[1],0)/k]:p;});
  return q.map((p,i)=>({v:cell(i,3.2),x:p[0],y:p[1],p:Math.min(1,Math.hypot(p[0]/BX,p[1]/BY))})).filter(o=>o.v.length>2);})();
function beanIn(c,t,lt){const pr=ioS(P(t,wBegin-.1,wTake+.35)),heat=oC(P(t,wBegin-.2,wBegin+.4))*(1-ioS(P(t,wTake+.35,wLight2+.1))),st=P(t,wLight2-.05,wLight2+.9),bp=.03*Math.sin(Math.PI*P(t,wLight2-.05,wLight2+.4));
  const cc=p=>mixC('#93A255','#D69340',p);backdrop(c,t,.35);camera(c,{y:lerp(985,962,ioS(P(lt,0,4.6))),z:lerp(.97,1.05,ioS(P(lt,0,4.6)))+bp},c=>{snap(c);
    const sh=c=>c.ellipse(CX,BC,BX,BY,0,0,TAU);if(heat>0)glowFill(c,c=>c.ellipse(CX,BC,BX-8,BY-8,0,0,TAU),rgba(C.orange,.85*heat),60+14*Math.sin(t*7));
    glass(c,sh,{box:[CX-BX,BC-BY,2*BX,2*BY],tint:rgba(mixC('#78853F','#A9641F',cl(pr*1.5)),.97),lw:8,hi:.25,shadow:.7});
    c.save();c.beginPath();sh(c);c.clip();
    const qa=p=>pr*1.75-(1-p)*.85;
    CELLS.forEach((o,i)=>{const q=ioS(cl(qa(o.p))),edge=heat*Math.exp(-Math.pow((qa(o.p)-.35)*3.2,2)),wx=CX+o.x,wy=BC+o.y,sc=1+.018*heat*Math.sin(t*9+i*1.9);let col=mixC(cc(q),rnd(i*3)>.5?'#FFF0CC':'#7A4312',.04+.1*rnd(i*5));if(edge>.05)col=mixC(col,'#FF8A2A',.6*edge);const sw=st>0&&st<1?Math.exp(-Math.pow((wx-lerp(CX-BX-80,CX+BX+80,st))/70,2)):0;if(sw>.03)col=mixC(col,'#FFFFFF',.5*sw);
      const V=o.v.map(([x,y])=>[wx+(x-o.x)*sc,wy+(y-o.y)*sc]),n=V.length,mid=(A,B)=>[(A[0]+B[0])/2,(A[1]+B[1])/2];c.fillStyle=col;c.beginPath();const m0=mid(V[n-1],V[0]);c.moveTo(...m0);V.forEach((A,k)=>{const m=mid(A,V[(k+1)%n]);c.quadraticCurveTo(...A,...m);});c.closePath();c.fill();
      c.fillStyle=WH(.16);c.beginPath();c.ellipse(wx-6,wy-9,13,6,0,0,TAU);c.fill();});
    // قشرة الحبة من برّا
    c.strokeStyle=mixC('#6E7A38','#A85E1E',cl(pr*1.6));c.lineWidth=34;c.beginPath();sh(c);c.stroke();c.strokeStyle='rgba(255,240,205,.4)';c.lineWidth=3;c.beginPath();c.ellipse(CX,BC,BX-18,BY-18,0,0,TAU);c.stroke();
    c.strokeStyle=mixC('#3F4A1C','#5A2606',cl(pr*1.3));c.lineWidth=26;c.lineCap='round';c.beginPath();c.moveTo(CX-BX-10,BC);c.bezierCurveTo(CX-150,BC-74,CX+150,BC+74,CX+BX+10,BC);c.stroke();c.strokeStyle='rgba(255,240,205,.35)';c.lineWidth=5;c.beginPath();c.moveTo(CX-BX-10,BC-11);c.bezierCurveTo(CX-150,BC-85,CX+150,BC+63,CX+BX+10,BC-11);c.stroke();c.restore();
    // حرارة تدخل من كل الجهات
    if(heat>.02)for(let i=0;i<28;i++){const a=(i+.5)/28*TAU,u=(t*(.62+.2*rnd(i))+rnd(i*5))%1,p=lerp(1.13,.42,u);glowFill(c,c=>c.arc(CX+Math.cos(a)*p*BX,BC+Math.sin(a)*p*BY,(9-4*u),0,TAU),rgba('#FF7A14',heat*Math.sin(Math.PI*u)),12);}
    label(c,'فاتح',CX,1420,{a:oC(P(t,wLight2-.08,wLight2+.25)),size:58});});}
// ٦) التجربة: الحبة داخل العداد، عند ٦ فاتحة وعند ١٠ غامقة
const RC=[CX,985],RR=338;
function test(c,t,lt){const m=t<wThen?6*ioS(P(t,wDiffer-.3,wSix+.12)):lerp(6,10,ioS(P(t,wThen+.02,wTen+.1))),ro=t<wThen?.34*P(m,0,6):lerp(.34,.9,ioS(P(t,wThen+.05,END+.35))),in0=oC(P(lt,.1,.7)),mk=(v,k,col)=>{if(k<=0)return;const a=-Math.PI/2+TAU*v/12,x=RC[0]+Math.cos(a)*RR,y=RC[1]+Math.sin(a)*RR,e=oB(k)*31;glass(c,c=>c.arc(x,y,e,0,TAU),{box:[x-31,y-31,62,62],tint:col,lw:6,edge:0,shadow:.5,noBlur:1});c.strokeStyle=C.cream;c.lineWidth=6;c.beginPath();c.arc(x,y,e,0,TAU);c.stroke();};
  backdrop(c,t,.2);camera(c,{y:lerp(972,962,P(lt,0,7.6)),z:lerp(.98,1.07,P(t,cut6,END+1))},c=>{const [x,y]=RC;snap(c);
    glass(c,c=>c.arc(x,y,RR+34,0,TAU),{box:[x-RR-34,y-RR-34,2*RR+68,2*RR+68],tint:'rgba(255,252,243,.66)',lw:5,edge:.9,shadow:.55});
    c.strokeStyle=CR(.17);c.lineWidth=38;c.beginPath();c.arc(x,y,RR,0,TAU);c.stroke();
    for(let i=0;i<12;i++){if(i===6)continue;const k=oC(P(in0*1.6,i*.05,i*.05+.4)),a=-Math.PI/2+i*TAU/12;c.strokeStyle=CR(.55*k);c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(x+Math.cos(a)*(RR-34),y+Math.sin(a)*(RR-34));c.lineTo(x+Math.cos(a)*(RR-34-16*k),y+Math.sin(a)*(RR-34-16*k));c.stroke();}
    if(m>.03)glowStroke(c,38,c=>{c.beginPath();c.arc(x,y,RR,-Math.PI/2,-Math.PI/2+TAU*m/12);c.stroke();});
    mk(6,P(t,wSix+.08,wSix+.45),roastCol(.34));mk(10,P(t,wTen+.05,wTen+.4),roastCol(.9));
    const hot=oC(P(t,wHeat-.3,wHeat+.2));snap(c);fire(c,x,1070,250,lerp(20,50,hot),t,7);
    bean(c,x,866,1.36,{rot:Math.PI/2,roast:ro});steam(c,x,760,.5,t,1.2*P(t,wThen,wTen+.3));
    bigNum(c,toAr(Math.round(m)),x,1160,128,1,C.brown);c.save();c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.font=FONT(1,42);c.fillStyle=C.brown;c.fillText(unitOf(m),x,1236);c.restore();
    label(c,'تجربة وحدة على بُن خولاني',CX,1452,{a:oC(P(t,wTest-.15,wTest+.2)),size:48});});}

window.SPONSOR=[{a:T2.s+.2,b:T2.s+2.45},{a:wRoast+.05,b:wRoast+2.45}];
start({
  shots:[{id:'hook',a:0,b:cut1,draw:hook},
    {id:'light',a:cut1,b:cut2,draw:light,trans:{type:'flood',dur:.45,x:CX,y:1230}},
    {id:'boil',a:cut2,b:cut3,draw:boil,trans:{type:'whip',dir:'up',dur:.45}},
    {id:'inside',a:cut3,b:cut4,draw:inside,trans:{type:'flood',dur:.45,x:CX,y:1190}},
    {id:'half',a:cut4,b:cut5,draw:half,trans:{type:'whip',dir:'down',dur:.45}},
    {id:'bean',a:cut5,b:cut6,draw:beanIn,trans:{type:'flood',dur:.55,x:CX,y:1040}},
    {id:'test',a:cut6,b:END+1,draw:test,trans:{type:'wipe',dur:.55}}],
  hl:{0:['شقراء'],1:['ربع','ساعة'],2:['يغمق'],3:['نص','ساعة'],4:['الحمسة'],5:['غامق']},
  events:[{at:.05,sfx:'pour',len:1.7,db:-21},{at:wBlonde,sfx:'glass',db:-24},{at:cut1+.18,sfx:'whoosh',db:-20},{at:wLight,sfx:'drip',db:-22},{at:cut2+.18,sfx:'whip',db:-19},
    {at:wStart,sfx:'pop',db:-23},{at:wBoil-.1,sfx:'bubble',len:cut3-wBoil+.1,db:-23},...[0,.25,.5,.75].map((k,i)=>({at:lerp(wBoil+.05,wQuarter-.05,k),sfx:'tick',db:-24,pitch:1+.05*i})),{at:wQuarter+.1,sfx:'tap',db:-20},{at:wFire,sfx:'steam',len:.9,db:-23},
    {at:cut3+.25,sfx:'whoosh',db:-19},{at:T2.s+.1,sfx:'bubble',len:cut4-T2.s,db:-23},{at:wFire2,sfx:'steam',len:.8,db:-25},{at:wDark,sfx:'drip',pitch:.7,db:-26},
    {at:cut4+.18,sfx:'whip',db:-19},...[0,.33,.66,1].map((k,i)=>({at:lerp(wLeave-.05,wHalf+.15,k),sfx:'tick',db:-24,pitch:1+.05*i})),{at:wHalf+.28,sfx:'tap',db:-20},{at:T3.s+.3,sfx:'bubble',len:cut5-T3.s-.3,db:-22},{at:wMostly,sfx:'whoosh',db:-23},{at:wDarker,sfx:'drip',pitch:.6,db:-21},
    {at:cut5+.25,sfx:'whoosh',db:-19},{at:wBegin,sfx:'steam',len:2.4,db:-24},...[0,1,2,3].map(i=>({at:wRoast+.1+i*.42,sfx:'pop',pitch:.7+.1*i,db:-27})),{at:wLight2,sfx:'tap',db:-20},
    {at:cut6+.25,sfx:'whoosh',db:-22},{at:wTest,sfx:'pop',db:-23},{at:wHeat,sfx:'steam',len:1.2,db:-24},...[0,.25,.5,.75].map(k=>({at:lerp(wDiffer+.2,wSix-.1,k),sfx:'tick',db:-25})),{at:wSix+.1,sfx:'tap',db:-20},...[0,.5].map(k=>({at:lerp(wThen+.1,wTen,k),sfx:'tick',db:-24})),{at:wTen+.08,sfx:'pop',pitch:.7,db:-21},{at:wThen+.2,sfx:'steam',len:END-wThen+.6,db:-22}]});
