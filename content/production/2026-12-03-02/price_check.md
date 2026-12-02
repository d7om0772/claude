# فحص الأسعار — 2026-12-03-02 (تجميعة مونتاج بـ 9,000 ريال)

> السكربت: `content/scripts/2026-12-03-02-budget-9000-video-editing.md`
> **الطريقة:** طلب GET عادي (curl) لصفحة المنتج العامة في Amazon.sa (`/-/en/dp/<ASIN>`) وصفحة "كل العروض" (`gp/product/ajax/aodAjaxMain/?asin=<ASIN>&pc=dp`)، بدون تسجيل دخول ولا تجاوز حماية (ما طلع CAPTCHA). موقع التوصيل الافتراضي (Riyadh).
> **التاريخ:** 2026-12-02، بين 20:11 و20:17 بتوقيت الرياض.
> **الشرط:** بائع يشحن من داخل السعودية (Amazon.sa أو Fulfilled by Amazon / Delivered by Amazon.sa)، بدون "Ships from outside the KSA" ولا Amazon الدولية (Germany/UK/US/UAE)، قطع حالية غير متوقفة، والمجموع يخلّي هامش لتغيّر الأسعار (الهدف ≤ 8,700 وضمن ±5٪ من 9,000 = 8,550–9,450).

## المختار — المجموع 8,653 (مجموع الأسعار المقرّبة اللي تظهر على الشاشة؛ بالكسور 8,652.49)
| القطعة | ASIN | السعر | المعروض | التوفر | البائع / الشحن | التوصيل |
|---|---|---|---|---|---|---|
| Intel Core Ultra 7 270K Plus (24 cores، 8P + 16E، "125W base power and 250W max turbo power"، "Compatible with Intel 800 Series Chipset") | B0GMLJCBBM | 1,559.00 | 1,559 | متوفر (الكمية 1–3) | **Build.Byte / Fulfilled by Amazon.sa** — عرض من قائمة "كل العروض" (صندوق الشراء = Amazon Germany بـ 1,328.73، توصيل 16 ديسمبر ← مرفوض لأنه دولي) | مجاني، Friday 4 December |
| Thermalright Burst Assassin 120 SE ARGB (6 Heat Pipes، "Intel: LGA1150/1151/1155/1156/1200/1700/1851"، الأبعاد 120×77×148mm) | B0D93X1TKG | 108.00 | 108 | In Stock | Tech Hive Store / Fulfilled by Amazon | مجاني، Sunday 6 December |
| ASUS Prime B860M-A WiFi (Model 90MB1JY0-M0EAY0، mATX) | B0DPMQ7F7R | 637.50 | 638 | **Only 4 left** | TechTroniX Sa / Fulfilled by Amazon | مجاني، Sunday 6 December |
| XPG ARMAX 32GB (2x16GB) DDR5 5600 CL46 | B0HNKHLXD4 | 2,199.00 | 2,199 | In Stock | TechTroniX Sa / Fulfilled by Amazon | مجاني، Sunday 6 December |
| Gigabyte GeForce RTX 5060 EAGLE MAX OC 8G GDDR7 (Model GV-N5060SHAHEEN-8GD) | B0FXLV1431 | 2,449.00 | 2,449 | In Stock | INFINIARC / Fulfilled by Amazon | مجاني، Friday 4 December |
| WD Blue SN5000 2TB NVMe PCIe Gen 4.0 (Model WDS200T4B0E) | B0D7MKYNLX | 1,159.00 + **شحن 12** | 1,171 (مع الشحن) | In Stock | DARAT EST / Delivered by Amazon.sa | SAR12، Monday 7 December |
| Corsair CX750 750W 80 Plus Bronze | B0CK8P3SRG | 279.99 | 280 | In Stock | Valorrex / Fulfilled by Amazon | مجاني، Sunday 6 December |
| GAMEON GO-EMPERORVX-A (4×120mm ARGB fans، ATX/Micro-ATX/ITX، "GPUs up to 400mm length and CPU air coolers up to 165mm height"، "PSU length up to 180mm") | B0GQYQH3KP | 249.00 | 249 | **Only 4 left** | Shipper / Seller Amazon.sa | مجاني، Tomorrow 3 December |

- الحساب: 1,559 + 108 + 638 + 2,199 + 2,449 + 1,171 + 280 + 249 = **8,653** ← الباقي **347** (أقل من الميزانية بـ 3.9٪، ضمن ±5٪).
- العداد: 9,000 → 7,441 → 7,333 → 6,695 → 4,496 → 2,047 → 876 → 596 → 347.
- نسبة الكرت: 2,449 ÷ 8,653 = **28.3٪** (أقل من الثلث). الرام 25.4٪ (2,199 ÷ 9,000 = 24.4٪ من الميزانية). المعالج + المبرد 1,667 = 19.3٪. التخزين 13.5٪. البوردة + الباور + الكيس 1,167 = 13.5٪.
- "All prices include VAT" ظاهرة في صفحات كل القطع ما عدا صفحة المعالج (صندوق الشراء فيها Amazon Germany).
- **التوافق:** المعالج LGA1851 والبوردة B860 (800 Series) ✓ · الرام DDR5 والبوردة "4 x DIMM slots, max. 256GB, DDR5" (صفحة ASUS) ✓ · المبرد يدعم LGA1851 وارتفاعه 148mm ≤ 165mm للكيس ✓ · البوردة mATX والكيس يدعم Micro-ATX ✓ · الكيس يدعم كرت لين 400mm ✓ · الـ SSD M.2 2280 والبوردة فيها منفذين M.2 (2242/2260/2280) ✓.
- **⚠️ BIOS:** ASUS تقول إن دعم Core Ultra 200S Plus في بورداتها B860 جا "With updated BIOS releases" (بيان 2026-03-23)، وصفحة البوردة ما فيها BIOS FlashBack (فيها EZ Flash وCrashFree BIOS 3). يعني لازم البوردة توصل بـ BIOS يدعم 270K Plus — عشان كذا على الشاشة chip "تأكد إن الـ BIOS يدعم المعالج" وسطر في كابشن المنشور. **البديل الأضمن** تحت: Gigabyte B860 Eagle WIFI6E (فيها Q-Flash Plus = تحديث BIOS بدون معالج).

## البدائل لو قطعة خلصت أو تغيّر سعرها (كلها من داخل السعودية، نفس وقت الفحص)
| البند | ASIN | السعر | ملاحظة | المجموع لو انبدلت |
|---|---|---|---|---|
| البوردة: GIGABYTE B860 Eagle WIFI6E (ATX، "Dual Channel DDR5: 4 DIMMs"، **Q-Flash Plus**) | B0DQM7CD8S | 655.00 (INFINIARC، FBA، مجاني، 4 December) | Only 2 left · الكيس يدعم ATX ✓ · ما قدرت أفتح صفحة دعم المعالجات في موقع Gigabyte (403) | 8,670 |
| البوردة: GIGABYTE B860 Gaming X WIFI6E (ATX، "DDR5 Compatible: 4*DIMMs") | B0DQLLLHYY | 679.00 (INFINIARC، FBA، مجاني) | Only 4 left | 8,694 |
| الكرت: ZOTAC RTX 5060 AMP Core 8GB | B0HD5MWBFS | 2,338.99 (PRO Tech Solutions، FBA، مجاني) | Only 4 left | 8,543 |
| التخزين: fanxiang 2TB NVMe Gen4 (شحن مجاني) | B0DP26Y252 | 1,169.99 (LDCEMS، FBA) | In Stock | 8,652 |
| التخزين: WD Blue SN5100 2TB | B0FJ8QMW4H | 1,199.00 + شحن 12 (DARAT EST) | In Stock | 8,693 |
| التخزين: Crucial E100 2TB | B0DQSJZTZ5 | 999.00 + شحن 12 (DARAT EST) | In Stock | 8,493 |
| الباور: Corsair RM750e (2025) Gold Modular | B0DMTLSJC3 | 458.56 (Amazon.sa، مجاني) | In Stock | 8,832 |
| الكيس: darkFlash A290 + 3 fans | B0HMS1PJ74 | 137.99 (Tech Hive Store، FBA) | In Stock · **الكرت لين 260mm بس** (ما تأكدت من طول كرت Gigabyte) · المبرد لين 160mm ✓ | 8,542 |
| الرام: Crucial Pro 32GB (2x16) DDR5 6400 CL32 | B0FQMLKVLS | 2,499.00 (Less Time Store، بائع مباشر، مجاني، 7–8 December) | Only 1 left | 8,953 |
| المعالج: Core Ultra 7 265K Tray | B0DRPRP35G | 1,399.00 (TechTroniX Sa، FBA) | Only 1 left · **لو انستخدم لازم تتغير جملة Puget** (Puget تذكر 270K Plus بالاسم) | 8,493 |
| المعالج: Core Ultra 5 250K Plus | B0GMKXVVJQ | 1,030.00 (Hasobi-حاسوبي، FBA) | Only 1 left · نفس ملاحظة جملة Puget | 8,124 (تحت −5٪) |

## مرفوض وقت الفحص
- **المعالج:** 270K Plus صندوق الشراء Amazon Germany (1,328.73) + عروض OARA Distribution / MahzuzStores / HAPPY GIFTERS (Ships from outside) · Core Ultra 5 245K B0DFK2P311 (Amazon Germany) · (مو مرفوض، بس ما اخترته) Core Ultra 7 265K Boxed B0DJQ8NR2N (1,499 + شحن 12، Delivered by Amazon.sa، Only 2 left) — أرخص بـ 48 بس، وPuget تذكر 270K Plus بالاسم.
- **الرام 32GB:** Corsair Vengeance RS B0HC887B5X (2,677.78، Ships from outside the KSA، 21 December) · Patriot Viper Venom B0D4NLSP87 (EBRAR SA، Ships from outside) · Patriot B09XY6KX8P (Amazon UK) · TEAMGROUP B0DX6P486P (Amazon US).
- **البوردة:** GIGABYTE B860 DS3H B0DRYRDXS3 (Amazon UAE) · ASUS TUF Gaming B860-PLUS WiFi B0DPMT7BS3 (ما فيه عرض متاح وقت الفحص) · ASUS TUF Gaming B860M-PLUS WiFi B0DQ5ZS8NG (827.98، Only 1 left).
- **المبرد:** Peerless Assassin 120 SE B09SDG4DFF (Longge Export، Ships from outside) · Phantom Spirit 120 SE B0D38PKBJH (Amazon US) · Assassin X120 Refined SE B09LHLS4V4 (75، بس عنوانه وصفحته ما تذكر LGA1851).
- **التخزين:** Kingston NV3 2TB B0DBR6TRZQ (1,229 + شحن 12، Only 1 left).
- **الكرت:** كروت RTX 5060 Ti 16GB كلها ≈ 3,900 (B0F4DVKSZ4 3,898.77، B0FFTV8J6G 3,900.14) ← تكسر الميزانية.
