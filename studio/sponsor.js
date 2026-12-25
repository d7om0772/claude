// قالب شارة الرعاية (واحد لكل المقاطع). الشكل والمكان ثابتين: فوق على اليمين، تحت شريط النص مباشرة، وتدخل من جهة اليمين (قرار صاحب الحساب 2026-12-25).
//   window.SPONSOR=[{a:9.2,b:11.8},{a:22,b:24.6}]   ← التوقيت بس
// القيود يفحصها scripts/build.py: 2-3 ظهورات، 2-3 ثواني، بعد الهوك، في لقطات مختلفة، وما تغطي نص ولا عنصر.
// الاسم والنص والشعار ولونه من config/settings.json → sponsor (عن طريق cfg.js)
const BADGE={x:554,y:484,w:470,h:136,...CFG.sponsor};
window.badgeRect=t=>{const s=(window.SPONSOR||[]).find(s=>t>=s.a&&t<=s.b);return s?[BADGE.x,BADGE.y,BADGE.w,BADGE.h]:null;};
window.drawSponsor=function(c,t){(window.SPONSOR||[]).forEach(s=>{
  const e=ioS(P(t,s.a,s.a+0.45))*(1-ioS(P(t,s.b-0.4,s.b)));if(e<=0.005)return;
  const {y,w,h}=BADGE,x=BADGE.x+(1-e)*160;
  const sh=P(t,s.a+0.35,s.a+1.3);
  c.save();c.globalAlpha=e;snap(c);
  // لوح زجاجي كريمي فاتح: يبان على البيج بالحافة والظل
  pane(c,x,y,w,h,40,{tint:'rgba(255,253,247,.94)',hi:0.5,edge:.7,shadow:0.75,sb:34,sy:12,sheen:sh>0&&sh<1?{x:lerp(x+w+60,x-60,ioS(sh)),w:50,a:0.7}:null});
  // من الشعار الأصلي: الرمز بس بدون كلمة «كرزة» تحته (settings → sponsor.logo_rows)، بنفس لونه ونسبته
  const S=BADGE.crop,k=Math.min((h-40)/S[3],124/S[2]),lh=S[3]*k,lw=S[2]*k;c.imageSmoothingQuality='high';
  c.drawImage(IMG.sponsor,...S,x+w-lw-26,y+(h-lh)/2,lw,lh);
  c.direction='rtl';c.textAlign='right';c.textBaseline='middle';c.fillStyle=C.brown;const tx=x+w-lw-46;
  c.font=FONT(1,33);c.fillText(BADGE.l1,tx,y+h*0.33);
  c.font=FONT(0,45);c.fillStyle=BADGE.color;c.fillText(BADGE.l2,tx,y+h*0.69);
  c.restore();});};
