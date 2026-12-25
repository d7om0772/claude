// قالب شارة الرعاية (واحد لكل المقاطع). الشكل ثابت، والمكان والتوقيت من SPONSOR في scene.js.
//   window.SPONSOR=[{a:9.2,b:11.8,slot:'left-low'},{a:22,b:24.6,x:60,y:560}]
// القيود يفحصها scripts/check_scene.mjs: 2-3 ظهورات، 2-3 ثواني، بعد الهوك، أماكن مختلفة، داخل المنطقة الآمنة، ما تتقاطع مع النص.
// الاسم والنص والشعار ولونه من config/settings.json → sponsor (عن طريق cfg.js)
const BADGE={w:470,h:148,...CFG.sponsor};
const SLOTS={'left-top':[56,462],'right-top':[554,462],'left-low':[56,1400],'right-low':[454,1400]}; // فوق المسرح أو تحته
const badgeXY=s=>s.slot?SLOTS[s.slot]:[s.x,s.y];
window.badgeRect=t=>{const s=(window.SPONSOR||[]).find(s=>t>=s.a&&t<=s.b);if(!s)return null;const [x,y]=badgeXY(s);return [x,y,BADGE.w,BADGE.h];};
window.drawSponsor=function(c,t){(window.SPONSOR||[]).forEach(s=>{
  const e=ioS(P(t,s.a,s.a+0.45))*(1-ioS(P(t,s.b-0.4,s.b)));if(e<=0.005)return;
  const [x0,y]=badgeXY(s),{w,h}=BADGE,left=x0+w/2<W/2,x=x0+(left?-1:1)*(1-e)*70;
  const sh=P(t,s.a+0.35,s.a+1.3);
  c.save();c.globalAlpha=e;snap(c);
  // لوح زجاجي كريمي فاتح: يبان على البيج بالحافة والظل
  pane(c,x,y,w,h,40,{tint:'rgba(255,253,247,.94)',hi:0.5,edge:.7,shadow:0.75,sb:34,sy:12,sheen:sh>0&&sh<1?{x:lerp(x+w+60,x-60,ioS(sh)),w:50,a:0.7}:null});
  // الشعار الأصلي كما هو: قص الفراغ الشفاف وقت الرسم بس، وبنفس النسبة
  const S=BADGE.crop,k=Math.min((h-34)/S[3],150/S[2]),lh=S[3]*k,lw=S[2]*k;c.imageSmoothingQuality='high';
  c.drawImage(IMG.sponsor,...S,x+w-lw-26,y+(h-lh)/2,lw,lh);
  c.direction='rtl';c.textAlign='right';c.textBaseline='middle';c.fillStyle=C.brown;const tx=x+w-lw-46;
  c.font=FONT(1,33);c.fillText(BADGE.l1,tx,y+h*0.33);
  c.font=FONT(0,45);c.fillStyle=BADGE.color;c.fillText(BADGE.l2,tx,y+h*0.69);
  c.restore();});};
