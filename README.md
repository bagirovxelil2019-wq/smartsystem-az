# Smart System — sayt (smartsystem.az)

Next.js 14 (App Router) + Tailwind CSS. Üç dil: **AZ / RU / EN**.
109 statik səhifə, bloq, kalkulyator, SEO (sitemap, hreflang, schema.org).

---

## 1. Vercel-ə necə qaldırmalı (10 dəqiqə)

**Variant A — GitHub üzərindən (tövsiyə olunur, sonra yeniləmək asan olur)**

1. [github.com/new](https://github.com/new) → repo adı: `smartsystem-az` → **Private** → Create
2. Bu qovluğun içində terminalda:
   ```bash
   git init
   git add .
   git commit -m "Smart System sayt"
   git branch -M main
   git remote add origin https://github.com/SENIN-ADIN/smartsystem-az.git
   git push -u origin main
   ```
3. [vercel.com/new](https://vercel.com/new) → GitHub hesabını bağla → repo-nu seç → **Deploy**
4. Vercel özü hər şeyi tanıyır (Framework: Next.js). Heç bir parametr dəyişmək lazım deyil.
5. 1-2 dəqiqəyə `smartsystem-az.vercel.app` ünvanı hazır olur.

Bundan sonra kodu dəyişib `git push` etsən, sayt avtomatik yenilənir.

**Variant B — birbaşa yükləmə (GitHub olmadan)**

```bash
npm i -g vercel
vercel          # ilk dəfə: suallara Enter, Enter, Enter
vercel --prod   # canlıya çıxarmaq
```

---

## 2. Domeni bağlamaq (smartsystem.az)

1. Vercel → layihə → **Settings → Domains** → `smartsystem.az` yaz → Add
2. Vercel sənə iki qeyd verəcək. Domenin idarə panelində (haradan alınıbsa) DNS bölməsinə əlavə et:
   - `A` qeydi: `@` → `76.76.21.21`
   - `CNAME` qeydi: `www` → `cname.vercel-dns.com`
3. 10 dəqiqə – 2 saat arası işə düşür. SSL (https) avtomatik qoşulur, ayrıca pul ödəmək lazım deyil.

> Qeyd: hazırda domen başqa hostinqə bağlıdır (kök səhifə 404 verir). DNS-i Vercel-ə yönəldəndə köhnə hostinq ünvandan ayrılacaq.

---

## 3. Yayımlamadan ƏVVƏL mütləq dəyişilməli olanlar

Hamısı `content/` qovluğundadır, kod bilmək lazım deyil — mətni dəyişib yadda saxlamaq kifayətdir.

| Fayl | Nə var | Nə etməli |
|---|---|---|
| `content/site.js` | telefon, e-poçt, ünvan, sosial linklər, Google Analytics | **Hamısı nümunə məlumatdır — real ilə əvəz et** |
| `content/site.js` → `url` | `https://smartsystem.az` | Domen fərqlidirsə dəyiş (SEO üçün vacibdir) |
| `content/pricing.js` → `showPrices` | `false` | Real qiymətlər hazır olanda `true` et və məbləğləri yaz |
| `content/pricing.js` → kalkulyator əmsalları | təxmini bazar rəqəmləri | Öz qiymətlərinə uyğunlaşdır |
| `content/services.js` | 8 xidmət, brend siyahısı | Satmadığın xidməti **sil**, brend siyahısını real işlədiklərinlə dəyiş |
| `content/company.js` → `team` | boş `[]` | Real komanda əlavə etmək istəsən formatı faylda yazılıb |
| `components/Logo.jsx` | SVG ilə çəkilmiş logo | Dizaynerdən orijinal fayl gələndə `public/logo.svg` qoy, faylın başındakı təlimata bax |

### Formadan gələn müraciətlər
Hazırda forma **WhatsApp-a** yönləndirir (server lazım deyil, dərhal işləyir).
E-poçta düşməsini istəyirsənsə: [formspree.io](https://formspree.io) və ya [web3forms.com](https://web3forms.com)-da pulsuz hesab aç, endpoint linkini `content/site.js` → `formEndpoint` sahəsinə yapışdır.

### Analitika
`content/site.js` → `analytics.gaId` (Google Analytics) və `metaPixelId` (Meta Pixel).
Boş qalsa heç nə yüklənmir — sayt daha sürətli olur.

---

## 4. Saytın strukturu

```
/az                      ana səhifə        (eyni ilə /ru, /en)
/az/services             8 xidmət
/az/services/smart-ev    xidmət detalı (FAQ, avadanlıq, proses)
/az/solutions            6 sektoral həll
/az/projects             6 obyekt ssenarisi
/az/pricing              3 paket
/az/calculator           büdcə kalkulyatoru (brauzerdə hesablayır)
/az/blog                 5 yazı
/az/faq                  13 sual (Google FAQ schema ilə)
/az/about                haqqımızda, proses, dəyərlər
/az/careers              3 vakansiya
/az/contact              forma, xəritə, əlaqə
```

Kök ünvana (`/`) girən brauzerin dilinə görə avtomatik yönləndirilir (`middleware.js`).

---

## 5. Kontent necə əlavə edilir

**Yeni bloq yazısı:** `content/posts.js` → massivin əvvəlinə yeni obyekt. Format faylın başında izah olunub. Sitemap özü yenilənir.

**Yeni xidmət:** `content/services.js` → yeni obyekt. Menyuda, footerdə, ana səhifədə və sitemap-da avtomatik görünür.

**Real layihə əlavə etmək:** `content/projects.js` → `real: true` yaz, şəkli `public/projects/` qovluğuna at.

Hər mətn üç dildədir: `{ az: '...', ru: '...', en: '...' }`. Bir dili boş qoysan AZ göstərilir, sayt sınmır.

---

## 6. Yerli işlətmək

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # yayımdan əvvəl yoxlama
```

---

## 7. Hazırda bilərəkdən BOŞ olan yerlər

Şirkət yeni olduğu üçün uydurma məlumat yazılmayıb:

- **Təcrübə rəqəmləri** (il, layihə sayı) — `content/site.js` → `stats: []`. Real rəqəm yarananda əlavə et, bölmə avtomatik görünəcək.
- **Keçmiş layihələr** — "Ssenarilər" bölməsi obyekt tipinə görə işin necə getdiyini izah edir, "biz bunu etmişik" demir.
- **Komanda** — boş.
- **Sertifikatlar** — yalnız verilən söz var (zəmanət, sənədləşmə), sertifikat iddiası yoxdur.

İlk 3-5 real obyekt təslim ediləndən sonra bunları doldurmaq saytın çevrilmə faizini ən çox artıracaq dəyişiklikdir.
