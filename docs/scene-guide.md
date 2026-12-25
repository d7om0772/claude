# دليل المشهد (للمنتج)

كل مقطع = ملف واحد `pipeline/D/N/scene.js`. الباقي قوالب جاهزة في `studio/` ما تنعدل وقت الإنتاج.
شوف المثال الكامل `studio/examples/bloom/scene.js` ولقطاته `studio/examples/bloom/sheet.jpg`. **المستوى المطلوب مثله أو أعلى، بس لا تنسخ مشاهده.**

## الهيكل
```js
window.SPONSOR=[{a:9.2,b:11.8,slot:'left-low'},{a:22,b:24.6,slot:'right-top'}]; // شارة الرعاية: 2-3 ظهورات، 2-3 ث، كل وحدة في لقطة ومكان مختلف
window.OUTRO={a:END};                                                     // نهاية تقطيرة، طولها OUTRO_LEN
start({total:END+OUTRO_LEN, shots:[{id,a,b,draw(c,t,lt),trans:{type,dur,..}}], text:[...], events:[...]});
```
- `draw(c,t,lt)`: الرسم دالة في الوقت بس (نفس الوقت = نفس الصورة). ممنوع `Math.random` و`Date`. استخدم `rnd(i)`.
- الترتيب داخل اللقطة: `backdrop(c,t,dim)` ← `camera(c,{y,z},c=>{...})` ← داخلها `snap(c)` قبل كل مجموعة زجاج.
- **المنتصف (إلزامي):** كل عنصر مركزه `CX`، والمسرح `STAGE` من y=640 إلى 1380 (مركزه 1010). عنصرين؟ فوق بعض على نفس الخط، أو مقارنة متناظرة حول المنتصف (270 و810). الكاميرا زوم وفوق/تحت بس، وما فيه `rotate` ولا عنصر مايل. الفحص يقيس الانزياح ويرفض أكثر من 30 بكسل.
- **الخلفية سادة:** بدون كور ولا أشكال زينة.
- **المقاس:** العنصر الرئيسي عرضه 560 إلى 800 بكسل ويملا المسرح.
- الإطار 1080×1920. المهم بين y=230 و y=1540، ويمين x=940 فاضي بين y=780 و1600.

## المزامنة مع الصوت
`LINE(i).s` و`LINE(i).e` بداية ونهاية الجملة (من 0)، و`WORD(i,'كلمة',n)` لحظة الكلمة. اربط كل حدث (ظهور، صبة، رقم، انتقال) بكلمته. لا تكتب أوقات بالأرقام.

## الحركة
`P(t,a,b)` تقدم 0..1 · `oC oQ` خروج ناعم · `ioC ioS ioQ` دخول وخروج · `oB` استقرار بزيادة بسيطة · `inout(t,a,b)` ظهور واختفاء · `lerp mixC rgba toAr(n)`

## الانتقالات (3 أنواع، نوّع بينها)
`flood` دائرة تكبر من نقطة (x,y) = ندخل جوا الشي · `whip` دفعة كاميرا (dir: up/down/left/right) · `wipe` لوح زجاج يعبر. المدة 0.4–0.65. اللقطة الأخيرة خلي نهايتها `b:END+.7`.

## النص
`{s,a,b,hl:['كلمة']}`: كبسولة بنية بكتابة كريمي في المنتصف، والكلمات تدخل وحدة وحدة. 2–5 كلمات، المقاس والمكان ثابتين لحالهم (`SIZE.head` و`SIZE.y`)، والهوك بس `size:SIZE.hook`. اترك 0.35 ث بين نص والثاني في نفس المكان. نص الهوك `a:0`.
`label(c,'اسم',x,y,{a,size})` ملصق داخل اللقطة · `bigNum(c,'٩٣°',x,y,size,a)` رقم كبير.
النص يلخص الكلام وما يكرره حرفياً.

## الأدوات (studio/props.js) — `(c,x,y,s,opts)`، (x,y) المركز. كلها متناظرة والمقابض مطفية
| | |
|---|---|
| تقطير | `dripper{level,bed,t,bloom,grain}` · `pour(c,CX,SIZE.y,y2,t,{on,w})` الصبة تنزل من تحت كبسولة النص في المنتصف · `kettle{fill,hot}` واقف ما يميل · `drips(c,x,y1,y2,t,{n})` · `bubbles(c,x,y,w,h,t,n,a)` · `serverPot{fill,t}` · `chemex` · `aeropress{plunge}` · `frenchPress{plunge}` |
| إسبريسو وغيره | `portafilter{bed}` · `moka{fill,heat}` · `cup{fill,t,steam}` · `steam` · `dallah{gold}` · `finjan{fill}` |
| بن | `bean{roast 0..1,rot,glow}` · `grounds(c,x,y,w,h,size)` · `cherry{open,hl:'skin|mucilage|parchment|bean'}` · `sack{txt}` · `branch{ripe}` · `grinder{rot}` |
| قياس | `thermo{v,lo,hi,band}` · `timer(c,x,y,r,k,txt)` · `scale{val,unit}` · `slider(c,x,y,w,v,'خشن','ناعم',{band})` |
| شرح | `arrow` · `tick(c,x,y,r,k,ok)` · `split(c,t,left,right,k)` مقارنة نصين · `mountain` · `sun` |
| خرايط | `const f=geo(c,['YEM','SAU'],x,y,size,{hl:['YEM']})` ثم `geoXY(f,x,y,lon,lat)` و`pin`. الدول المتوفرة: مفاتيح `GEO` في `studio/geo.js` |

أداة ناقصة؟ ارسمها داخل scene.js بنفس الأسلوب: `glass(c,path,{box,tint,shadow})` و`liquid` و`glowFill`. لو تنفع لمقاطع ثانية، اذكرها في ملخصك.

## وش يخلي المقطع قوي
1. **شي يتحرك من أول فريم**، والهوك يوري المشكلة نفسها مو عنوان على خلفية.
2. لقطة كل 3–6 ثواني، وداخل كل لقطة حدثين أو أكثر على كلمات محددة. الكاميرا ما توقف أبداً (زوم خفيف).
3. لقطة وحدة على الأقل **من داخل الشي**: داخل القمع، داخل الحبة، بين الحبيبات.
4. نوّع الحجم: قريب جداً، متوسط، واسع، وكله من المنتصف.
5. البرتقالي للمهم بس.
6. **الشارة** جانبية فوق المسرح أو تحته: `left-top` · `right-top` (y=462 إلى 610) · `left-low` · `right-low` (y=1400 إلى 1548). وقت ظهورها خل العنصر داخل المسرح (640 إلى 1380). الفحص يقيس بالبكسل إذا غطت شي.

## المؤثرات (events)
`{at,sfx,db,pitch,len}`: `pop tick tap drip pour bubble grind whoosh whip hit steam glass riser`. بين -15 و-26 db، حدث كل 1–2 ثانية، وكلها مربوطة بحركة تنشاف. `pour bubble grind steam` لها `len`. **ممنوع أي لحن.**
النهاية دايماً: `{at:END+.27,sfx:'drip',db:-15},{at:END+.55,sfx:'hit',db:-19},{at:END+.75,sfx:'glass',pitch:.8,db:-22}`

## الأوامر
```bash
python3 scripts/voice.py ID                 # voice.txt ← صوت + توقيت + مطابقة
python3 scripts/build.py ID check           # فحص آلي سريع
python3 scripts/build.py ID stills          # ورقة لقطات work/ID/stills.jpg
python3 scripts/build.py ID stills 4.2 4.6  # أوقات محددة، بحجم أكبر في work/ID/stills/
python3 scripts/build.py ID video           # رندر كامل (حوالي ثانيتين لكل ثانية فيديو)
```
