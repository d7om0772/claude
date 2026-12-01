# فحص الأسعار — 2026-12-02-01 (تجميعة دراسة وشغل بدون كرت شاشة)

> السكربت: `content/scripts/2026-12-02-01-budget-3000-study-work-igpu.md`
> **الطريقة:** طلب GET عادي (curl) لصفحة المنتج العامة في Amazon.sa (`/-/en/dp/<ASIN>`) وصفحة "كل العروض" (`aodAjaxMain`)، بدون تسجيل دخول ولا تجاوز حماية (ما طلع CAPTCHA). السعر = عرض صندوق الشراء. موقع التوصيل الافتراضي.
> **التاريخ:** 2026-12-01، 20:00–20:18 بتوقيت الرياض.
> **الشرط (من رفض 2026-11-19):** بائع يشحن من داخل السعودية (Amazon.sa أو Fulfilled by Amazon)، بدون "Ships from outside the KSA" ولا Amazon الدولية (UK/US/Germany)، ونسخة Boxed غير متوقفة لو قلنا "معه مبرد"، وهامش يتحمل تغيّر سعر قطعة.

## ليش الميزانية 3,000 مو 2,500
أرخص تجميعة بكرت مدمج من بائعين داخل السعودية اليوم = **2,810**، وأقل حد ممكن نظرياً ≈ 2,590 (8500G "Only 1 left" + أرخص بوردة + أرخص رام + أرخص تخزين/باور/كيس) — يعني 2,500 ما تنفع:
- **معالجات AM4/LGA1700 بكرت مدمج (DDR4):** كلها من برا السعودية أو Amazon الدولية: Ryzen 5 5600G B092L9GF5N و5600GT B0CQ4DTJYX و5500GT B0CQ4H1B5B (ما فيها عروض أبد) · Ryzen 7 5700G B091J3NYVF (998.88، كل العروض التسعة "Ships from outside the KSA"، توصيل 12 ديسمبر–5 يناير) · Core i5-12400 B09MDH6B1P (The Full-Cart، شحن 95.50، 16–19 ديسمبر) وTray B09QG2TJNN / B09QFW3WPF (The Full-Cart، outside) · i5-14400 B0CQ1M1YXM (Amazon Germany) · i3-14100 B0CQ2ZLXB4 (Amazon UK + 6 عروض outside) · i3-12100 B09NPHJLPT (Amazon Germany؛ GameBeatz 970).
- **المتوفر محلياً بكرت مدمج = AM5 بس** (Ryzen 5 8600G و8500G) ← يحتاج DDR5، وأرخص 16GB DDR5 من بائع محلي 1,049.
- la3eb.com (صفحة 5600G) ترجع 404، وnoon.com ما انفتح (HTTP/2 INTERNAL_ERROR ثم timeout).

## المختار (المجموع 2,810 بالتقريب، 2,809.89 بالكسور)
| القطعة | ASIN | السعر | التوفر | البائع / الشحن | التوصيل |
|---|---|---|---|---|---|
| AMD Ryzen 5 8600G (العنوان في Amazon يقول "24-Thread" غلط؛ AMD: 12) — "Wraith Stealth Cooler Included" | B0CQ4GYTTX | 689.00 | In Stock | Tech Bit Store / Fulfilled by Amazon | مجاني، Thursday 3 December |
| ASUS PRIME A620AM-K (Model 90MB1GX0-M0EAY0) | B0FPM6D8CY | 469.00 | **Only 1 left** | Shipper / Seller Amazon.sa | مجاني، Saturday 5 December |
| Acer UD200 16GB DDR5 4800 CL40 1R*8 UDIMM (Number of Packs 1) | B0FVLR6DT5 | 1,049.00 | Only 4 left | قصر الحاسبات PCPALACE / Fulfilled by Amazon | مجاني، Saturday 5 December |
| Lexar NM610PRO 500GB M.2 2280 PCIe Gen3x4 | B0BFRCV8K8 | 319.90 | In Stock (7 عروض) | Tikiz / Fulfilled by Amazon | مجاني، Thursday 3 December |
| Aerocool Lux RGB M 550W 80Plus Bronze | B07M9VTKQB | 145.00 | In Stock | IT Technology / Fulfilled by Amazon | مجاني، Saturday 5 December |
| darkFlash A290 Black + 3 fans (ATX/Micro-ATX/Mini-ITX) | B0HMS1PJ74 | 137.99 | In Stock | Tech Hive Store / Fulfilled by Amazon | مجاني، Saturday 5 December |

## البدائل لو قطعة خلصت (كلها من داخل السعودية)
| البند | ASIN | السعر | المجموع لو انبدلت |
|---|---|---|---|
| نفس البوردة A620AM-K — العرض الثاني | B0FPM6D8CY | 549.00 + شحن 12 (Tech Bit، Delivered by Amazon.sa، 7–8 December) | 2,902 |
| ASUS TUF GAMING A620M-PLUS (FBA، In Stock، 3 December) — **8600G مدعوم من BIOS 1807 بس** (أول BIOS 0404)، وفيها زر BIOS FlashBack؛ لو انستخدمت لازم تنشال جملة "من أول نسخة BIOS" | B0BRY29K6N | 499.00 | 2,840 |
| ADATA DDR5 16GB 5600 (FBA، PCPALACE، Only 3 left) | B0BK5336JG | 1,098.00 | 2,859 |
| أسوأ حالة (البوردة 561 + الرام 1,098) | — | — | 2,951 (≤ 3,000) |

## مرفوض وقت الفحص
- **بوردات AM5:** Gigabyte A620M H B0C9R3VLW4 (381.42، The Full-Cart، outside) · MSI PRO A620M-E B0BZW9RG3P (Amazon US) · Gigabyte A620M S2H B0C4CKFV65 (LANHAYA، outside) / B0C89FHRN2 (Amazon Germany) · ASUS PRIME A620M-K B0C6HWSX8C (trippodoshop، outside) · MSI PRO A620AM-G EVO WiFi B0GMH9JYN6 (Amazon Germany) · Gigabyte A620M GAMING X B0C1ZZ57ZW (Amazon UK) · ASUS Prime B650M-R B0CS71GLWC (Amazon Germany) · Gigabyte A620M DS3H B0CD2KY2G7 (539، FBA — أغلى من A620AM-K وما تأكدنا من أول BIOS).
- **رام DDR5 16GB:** Crucial CT16G48C40U5 B0HF832V3J (1,042.09، "shipped by Amazon international"، 16 December) · Crucial 5600 B0BLTH3KWV (1,159، Only 1 left) · أطقم 2×8GB كلها ≥ 1,150 (XPG LANCER BLADE B0DVZ4Z2CF 1,150؛ PNY B0H9554Z1K 1,253.72؛ KLEVV B0H6HSNLKJ 1,259).
- **المعالج:** Ryzen 5 8500G B0CQ4JV8D5 (649، **Only 1 left**).
