// نهاية تقطيرة (واحدة لكل المقاطع): قطرة تنزل ← الكريمي يملأ الشاشة ← الشعار يستقر.
//   window.OUTRO={a:36.0}  ← وقت البداية. المدة 2.3 ث: 0.5 قطرة/فيضان + الشعار ظاهر 1.8 ث.
const OUTRO_LEN=2.3;
window.drawOutro=function(c,t){const O=window.OUTRO;if(!O||t<O.a)return;const l=t-O.a;
  const drop=P(l,0,0.28),fl=ioC(P(l,0.27,0.65)),cx=W/2,cy=H*0.46;
  if(l<0.3){const y=lerp(-120,cy,drop*drop);c.save();c.fillStyle=C.cream;c.shadowColor=C.cream;c.shadowBlur=30*SC;c.beginPath();dropPath(c,cx,y,46);c.fill();c.restore();}
  if(fl<=0)return;
  const R=Math.hypot(W,H)*0.62*fl;c.save();c.beginPath();c.arc(cx,cy,R,0,TAU);c.clip();c.fillStyle=C.cream;c.fillRect(0,0,W,H);
  const e=oC(P(l,0.45,0.95)),s=lerp(0.90,1,oB(P(l,0.45,1.1)))*(1+0.012*P(l,1.1,2.3));
  if(e>0){c.globalAlpha=e;const S=900*s;c.imageSmoothingQuality='high';c.drawImage(IMG.brand,cx-S/2,cy-S/2-40,S,S);
    const e2=oC(P(l,0.7,1.15));c.globalAlpha=e2;c.direction='rtl';c.textAlign='center';c.textBaseline='middle';
    c.font=FONT(0,132);c.fillStyle=C.brown;c.fillText('تقطيرة',cx,cy+430+(1-e2)*24);
    c.direction='ltr';c.font=FONT(0,50);c.fillStyle=C.orange;c.fillText('@taqteera',cx,cy+548+(1-e2)*24);}
  c.restore();
  if(fl<1)rim(c,g=>g.arc(cx,cy,R,0,TAU),0.8*(1-fl));};
