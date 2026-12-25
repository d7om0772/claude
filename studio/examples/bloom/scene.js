// مثال مرجعي: «ليش البن ينتفخ؟» — يوري طريقة المزامنة والكاميرا والشارة والمؤثرات. مو قالب للنسخ: كل مقطع يخترع مشاهده.
const T0=LINE(0),T1=LINE(1),T2=LINE(2),T3=LINE(3);
const cut1=T1.s-.25,cut2=T2.s-.3,cut3=T3.s-.25,END=T3.e+.35;
const puff=t=>oC(P(t,WORD(0,'ينتفخ')-.1,WORD(0,'ينتفخ')+1.1)); // الانتفاخ على كلمة «ينتفخ» بالضبط
// ١) الهوك: القمع في المنتصف، والبن يرتفع والغاز يطلع
function hook(c,t,lt){backdrop(c,t);camera(c,{y:lerp(960,990,ioS(P(t,0,cut1))),z:lerp(1,1.1,ioS(P(t,0,cut1+.4)))},c=>{snap(c);
  dripper(c,CX,985,1.5,{level:.62*oC(P(t,.1,.9)),bed:.5,t,bloom:2.2*puff(t),grain:9});pour(c,CX,SIZE.y,840-50*puff(t),t,{on:P(t,-.2,.1)*(1-P(t,1.0,1.3)),w:18,ripple:90});bubbles(c,CX,820-60*puff(t),360,220,t,18,puff(t));});}
// ٢) داخل الحبة: الغاز محبوس بين جدران الخلايا
const GAS=[[430,770],[650,770],[540,700],[360,900],[470,890],[610,890],[720,900],[400,1020],[680,1020],[360,1140],[470,1150],[610,1150],[720,1140],[430,1270],[650,1270],[540,1330]];
function inside(c,t,lt){const k=P(lt,0,cut2-cut1),out=ioC(P(t,WORD(1,'التحميص')-.1,WORD(1,'التحميص')+.8));backdrop(c,t,.4);
  camera(c,{y:lerp(975,960,k),z:lerp(.93,1.02,ioS(k))},c=>{snap(c);const shell=c=>c.ellipse(CX,1015,290,365,0,0,TAU);glowFill(c,c=>c.ellipse(CX,1015,280,350,0,0,TAU),rgba(C.orange,.35+.4*out),50);
    glass(c,shell,{box:[250,650,580,730],tint:'rgba(150,66,18,.82)',lw:7,hi:.3,shadow:.8});
    c.save();c.beginPath();shell(c);c.clip();c.strokeStyle='rgba(255,222,180,.24)';c.lineWidth=5;for(let r=0;r<9;r++)for(let q=0;q<8;q++){const x=190+q*100+(r%2)*50,y=600+r*104;c.beginPath();for(let i=0;i<7;i++){const a=i/6*TAU+Math.PI/6;c[i?'lineTo':'moveTo'](x+58*Math.cos(a),y+58*Math.sin(a));}c.stroke();}
    c.strokeStyle='rgba(58,14,0,.85)';c.lineWidth=24;c.lineCap='round';c.beginPath();c.moveTo(CX,640);c.bezierCurveTo(CX-70,860,CX+70,1170,CX,1390);c.stroke();c.restore();
    snap(c);GAS.forEach(([x,y],i)=>{const e=oB(P(t,T1.s+.1+i*.05,T1.s+.55+i*.05)),r=38;if(e<=0)return;const jx=x+6*Math.sin(t*5+i*2),jy=y+6*Math.cos(t*4.3+i);
      glass(c,c=>c.arc(jx,jy,r*e*(1+.16*out),0,TAU),{box:[jx-r,jy-r,2*r,2*r],tint:rgba('#FFD9A8',.85),shadow:.5,sb:14});c.save();c.globalAlpha=e;c.font=FONT(0,27);c.textAlign='center';c.textBaseline='middle';c.fillStyle=C.brown;c.fillText('CO₂',jx,jy+2);c.restore();});});}
// ٣) الوزن ثم الوقت: القمع فوق الميزان، والميزان نفسه يصير مؤقت
function dose(c,t,lt){const w0=WORD(2,'ضعف')-.1,w1=WORD(2,'وانتظر')-.15,g=Math.round(15+30*ioS(P(t,w0,w0+1.3))),wait=P(t,w1,T2.e),turn=t>w1;backdrop(c,t);
  camera(c,{y:lerp(970,960,P(lt,0,4)),z:lerp(1,1.05,P(lt,0,4))},c=>{snap(c);scale(c,CX,1225,1.45,turn?{val:toAr(Math.round(30*wait)),unit:'ث'}:{val:toAr(g)});dripper(c,CX,905,1.13,{level:.2*P(t,w0,w0+.8)*(1-.6*wait),bed:.45,t,bloom:1.7*P(t,w0+.4,w1+.4),grain:8});
    pour(c,CX,SIZE.y,820,t,{on:P(t,w0-.1,w0+.15)*(1-P(t,w0+1.2,w0+1.45)),w:15});bubbles(c,CX,790,270,150,t,12,wait);
    if(wait>0){c.fillStyle=CR(.2);rr(c,CX-330,1354,660,16,8);c.fill();glowFill(c,c=>c.roundRect(CX-330,1354,660*wait,16,8),C.orange,14);}});}
// ٤) كمّل الصبة: القهوة تنزل في الدورق، كله على خط واحد
function finish(c,t,lt){const k=P(lt,0,3.2);backdrop(c,t);camera(c,{y:lerp(930,965,ioS(P(lt,0,1.6))),z:lerp(1.1,1,ioS(P(lt,0,1.6)))},c=>{snap(c);dripper(c,CX,850,1,{level:.7*oC(P(lt,.3,1.2)),t,bloom:.4});pour(c,CX,SIZE.y,780,t,{on:P(lt,.3,.6),w:15});drips(c,CX,1080,1240,t,{a:P(lt,.7,1),n:3});snap(c);serverPot(c,CX,1250,.98,{fill:.1+.42*k,t});});}
window.SPONSOR=[{a:T1.s+.6,b:T1.s+2.8,slot:'left-low'},{a:T2.s+1.45,b:T2.s+3.5,slot:'right-top'}];
window.OUTRO={a:END};
start({total:END+OUTRO_LEN,
  shots:[{id:'hook',a:0,b:cut1,draw:hook},{id:'inside',a:cut1,b:cut2,draw:inside,trans:{type:'flood',dur:.6,x:CX,y:900}},{id:'dose',a:cut2,b:cut3,draw:dose,trans:{type:'whip',dir:'up',dur:.45}},{id:'finish',a:cut3,b:END+.7,draw:finish,trans:{type:'wipe',dur:.6}}],
  text:[{s:'ليش البُن ينتفخ؟',a:0,b:T0.e-.45,size:SIZE.hook,hl:['ينتفخ']},{s:'غاز محبوس داخل الحبة',a:T1.s+.3,b:WORD(1,'داخل')-.25,hl:['غاز']},{s:'من يوم التحميص',a:WORD(1,'داخل')+.2,b:T1.e-.1,hl:['التحميص']},
    {s:'ضعف وزن البن',a:WORD(2,'ضعف')-.05,b:WORD(2,'وانتظر')-.45,hl:['ضعف']},{s:'انتظر ٣٠ ثانية',a:WORD(2,'وانتظر')-.05,b:T2.e-.2,hl:['٣٠']},{s:'وبعدها كمّل',a:T3.s+.1,b:END+.3,hl:['كمّل']}],
  events:[{at:.1,sfx:'pour',len:1.2,db:-21},{at:WORD(0,'ينتفخ'),sfx:'bubble',len:1.3,db:-22},{at:cut1+.3,sfx:'whoosh',db:-19},...[0,2,4,7,10].map((i,k)=>({at:T1.s+.12+i*.05,sfx:'pop',pitch:.8+k*.12,db:-23})),
    {at:WORD(1,'التحميص'),sfx:'hit',db:-18},{at:cut2+.22,sfx:'whip',db:-18},{at:WORD(2,'ضعف'),sfx:'pour',len:1.4,db:-20},{at:WORD(2,'وانتظر'),sfx:'glass',db:-24},...[0,.5,1,1.5].map(k=>({at:WORD(2,'وانتظر')+.3+k,sfx:'tick',db:-25})),
    {at:cut3+.3,sfx:'whoosh',db:-19},{at:cut3+.6,sfx:'pour',len:1.8,db:-22},{at:END+.27,sfx:'drip',db:-15},{at:END+.55,sfx:'hit',db:-19},{at:END+.75,sfx:'glass',pitch:.8,db:-22}]});
