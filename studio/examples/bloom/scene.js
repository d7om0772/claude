// مثال مرجعي: «ليش البن ينتفخ؟» — يوري طريقة المزامنة والكاميرا والشارة والمؤثرات. مو قالب للنسخ: كل مقطع يخترع مشاهده.
const T0=LINE(0),T1=LINE(1),T2=LINE(2),T3=LINE(3);
const cut1=T1.s-.25,cut2=T2.s-.3,cut3=T3.s-.25,END=T3.e+.35;
const puff=t=>oC(P(t,WORD(0,'ينتفخ')-.1,WORD(0,'ينتفخ')+1.1)); // الانتفاخ على كلمة «ينتفخ» بالضبط
// ١) الهوك: لقطة قريبة على القمع، والبن يرتفع والغاز يطلع
function hook(c,t,lt){const z=lerp(1.25,1.5,ioS(P(t,0,cut1+.4)));backdrop(c,t,0,40*lt,20*lt);
  camera(c,{x:530,y:lerp(960,985,P(t,0,2)),z},c=>{snap(c);dripper(c,540,1040,1.35,{level:.62*oC(P(t,.1,.9)),bed:.5,t,bloom:2.4*puff(t),grain:9});
    pour(c,540,40,900-50*puff(t),t,{on:P(t,-.2,.15)*(1-P(t,1.0,1.3)),w:16,ripple:90});bubbles(c,540,890-60*puff(t),330,230,t,18,puff(t));});}
// ٢) داخل الحبة: الغاز محبوس بين جدران الخلايا (كاميرا تدخل)
const GAS=[[430,640],[660,610],[560,560],[340,790],[470,800],[690,770],[400,960],[610,930],[740,930],[330,1090],[500,1110],[660,1100],[590,1220]].map(([x,y],i)=>[x+18*(rnd(i+2)-.5),y+18*(rnd(i+9)-.5),36+15*rnd(i+4)]);
function inside(c,t,lt){const d=cut2-cut1,k=P(lt,0,d);backdrop(c,t,2,60*k,-40*k,.35);const out=ioC(P(t,WORD(1,'التحميص')-.1,WORD(1,'التحميص')+.8));
  camera(c,{x:540,y:890,z:lerp(.92,1.1,ioS(k)),roll:lerp(-.03,.02,k)},c=>{snap(c);
    const shell=c=>c.ellipse(540,880,330,430,0,0,TAU);glowFill(c,c=>c.ellipse(540,880,300,400,0,0,TAU),rgba(C.orange,.28+.3*out),60);
    glass(c,shell,{box:[210,450,660,860],tint:'rgba(120,48,12,.55)',lw:5,shadow:.5});
    c.save();c.beginPath();shell(c);c.clip();c.strokeStyle=CR(.16);c.lineWidth=5;for(let r=0;r<9;r++)for(let q=0;q<8;q++){const x=200+q*100+(r%2)*50,y=440+r*104;c.beginPath();for(let i=0;i<7;i++){const a=i/6*TAU+Math.PI/6;c[i?'lineTo':'moveTo'](x+58*Math.cos(a),y+58*Math.sin(a));}c.stroke();}
    c.strokeStyle='rgba(38,9,0,.75)';c.lineWidth=26;c.lineCap='round';c.beginPath();c.moveTo(570,470);c.bezierCurveTo(440,690,650,1010,520,1290);c.stroke();c.restore();
    snap(c);GAS.forEach(([x,y,r],i)=>{const e=oB(P(t,T1.s+.1+i*.05,T1.s+.55+i*.05));if(e<=0)return;const jx=x+9*Math.sin(t*5+i*2),jy=y+9*Math.cos(t*4.3+i);
      glass(c,c=>c.arc(jx,jy,r*e*(1+.18*out),0,TAU),{box:[jx-r,jy-r,2*r,2*r],tint:rgba(C.glow,.42+.2*out),shadow:.3,sb:14});if(i%3===0){c.save();c.globalAlpha=e;c.font=FONT(0,25);c.textAlign='center';c.textBaseline='middle';c.fillStyle=C.cream;c.fillText('CO₂',jx,jy+2);c.restore();}});});}
// ٣) الوزن والوقت: صب ٣٠ جم وانتظر ٣٠ ثانية
function dose(c,t,lt){const w0=WORD(2,'ضعف')-.1,w1=WORD(2,'وانتظر')-.15;backdrop(c,t,1,30*lt,10*lt);const g=Math.round(15+30*ioS(P(t,w0,w0+1.3))),wait=P(t,w1,T2.e);
  camera(c,{x:540,y:lerp(960,930,P(lt,0,4)),z:lerp(1,1.06,P(lt,0,4))},c=>{snap(c);scale(c,430,1300,1.25,{val:toAr(g)});dripper(c,430,1010,1.05,{level:.2*P(t,w0,w0+.8)*(1-.6*wait),bed:.45,t,bloom:1.7*P(t,w0+.4,w1+.4),grain:8});
    pour(c,430,430,930,t,{on:P(t,w0-.1,w0+.15)*(1-P(t,w0+1.2,w0+1.45)),w:12});bubbles(c,430,900,250,150,t,12,wait);
    const e=oB(P(t,w1,w1+.5));if(e>0){snap(c);timer(c,800,lerp(780,740,e),150*e,wait,toAr(Math.round(30*wait)),{a:cl(e*1.4)});}});}
// ٤) كمّل الصبة: القهوة تنزل في الدورق
function finish(c,t,lt){backdrop(c,t,3,20*lt,0);const k=P(lt,0,3.2);camera(c,{x:540,y:lerp(900,960,ioS(P(lt,0,1.6))),z:lerp(1.12,1,ioS(P(lt,0,1.6)))},c=>{snap(c);const tl=lerp(-.05,-.32,ioS(P(lt,.1,.7)));kettle(c,800,500,.78,{tilt:tl,fill:.6});const [kx,ky]=kettleTip(800,500,.78,tl);snap(c);dripper(c,kx,870,1,{level:.7*oC(P(lt,.5,1.4)),t,bloom:.4});pour(c,kx,ky,800,t,{on:P(lt,.5,.8)});drips(c,kx,1080,1240,t,{a:P(lt,.8,1.1),n:3});snap(c);serverPot(c,kx,1290,.85,{fill:.1+.42*k,t});});}
window.SPONSOR=[{a:T1.s+.6,b:T1.s+2.8,slot:'left-low'},{a:T2.s+1.45,b:T2.s+3.5,x:56,y:520}];
window.KEEP=[{name:'الحبة',a:cut1,b:cut2,box:[250,480,580,790]},{name:'القمع والميزان',a:cut2,b:cut3,box:[190,810,480,560]}];
window.OUTRO={a:END};
start({total:END+OUTRO_LEN,
  shots:[{id:'hook',a:0,b:cut1,draw:hook},{id:'inside',a:cut1,b:cut2,draw:inside,trans:{type:'flood',dur:.6,x:540,y:900}},{id:'dose',a:cut2,b:cut3,draw:dose,trans:{type:'whip',dir:'up',dur:.45}},{id:'finish',a:cut3,b:END+.7,draw:finish,trans:{type:'wipe',dur:.6}}],
  text:[{s:'ليش البُن ينتفخ؟',a:0,b:T0.e-.45,y:380,size:118,hl:['ينتفخ']},{s:'غاز محبوس داخل الحبة',a:T1.s+.3,b:WORD(1,'داخل')-.25,y:340,size:88,hl:['غاز']},{s:'من يوم التحميص',a:WORD(1,'داخل')+.2,b:T1.e-.1,y:340,size:88,hl:['التحميص']},
    {s:'ضعف وزن البن',a:WORD(2,'ضعف')-.05,b:WORD(2,'وانتظر')-.45,y:340,size:92,hl:['ضعف']},{s:'انتظر ٣٠ ثانية',a:WORD(2,'وانتظر')-.05,b:T2.e-.2,y:340,size:92,hl:['٣٠']},{s:'وبعدها كمّل',a:T3.s+.1,b:T3.e,y:330,size:96,hl:['كمّل']}],
  events:[{at:.1,sfx:'pour',len:1.2,db:-21},{at:WORD(0,'ينتفخ'),sfx:'bubble',len:1.3,db:-22},{at:cut1+.3,sfx:'whoosh',db:-19},...[0,2,4,7,10].map((i,k)=>({at:T1.s+.12+i*.05,sfx:'pop',pitch:.8+k*.12,db:-23})),
    {at:WORD(1,'التحميص'),sfx:'hit',db:-18},{at:cut2+.22,sfx:'whip',db:-18},{at:WORD(2,'ضعف'),sfx:'pour',len:1.4,db:-20},{at:WORD(2,'وانتظر'),sfx:'glass',db:-24},...[0,.5,1,1.5].map(k=>({at:WORD(2,'وانتظر')+.3+k,sfx:'tick',db:-25})),
    {at:cut3+.3,sfx:'whoosh',db:-19},{at:cut3+.6,sfx:'pour',len:1.8,db:-22},{at:END+.27,sfx:'drip',db:-15},{at:END+.55,sfx:'hit',db:-19},{at:END+.75,sfx:'glass',pitch:.8,db:-22}]});
