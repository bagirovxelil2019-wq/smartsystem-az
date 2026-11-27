// ============================================================================
//  ⚠️  XƏLİL — BURANI BİRİNCİ DƏYİŞ
//  Bu fayl saytın bütün əlaqə məlumatlarını, rəqəmlərini və sosial linklərini
//  idarə edir. Aşağıda "DƏYİŞ" yazılan hər yeri real məlumatla əvəz et.
//  Bir yerdə dəyişirsən — saytın hər səhifəsində dəyişir.
// ============================================================================

export const site = {
  name: 'Smart System',
  domain: 'smartsystem.az',
  // Vercel-ə qaldırandan sonra bunu öz domenin ilə əvəz et (sitemap və SEO üçün lazımdır)
  url: 'https://smartsystem.az',

  // --- ƏLAQƏ (DƏYİŞ: hamısı nümunə məlumatdır) --------------------------------
  phone: '+994 12 000 00 00',
  phoneHref: '+994120000000',
  mobile: '+994 50 000 00 00',
  mobileHref: '+994500000000',
  whatsapp: '994500000000', // yalnız rəqəmlər, + olmadan
  email: 'info@smartsystem.az',
  salesEmail: 'sales@smartsystem.az',
  hrEmail: 'hr@smartsystem.az',

  // --- MÜRACİƏT FORMU --------------------------------------------------------
  // Boş qalsa forma müraciəti birbaşa WhatsApp-a yönləndirir (heç bir server
  // lazım deyil, dərhal işləyir).
  // E-poçta düşməsini istəyirsənsə: formspree.io və ya web3forms.com-da pulsuz
  // hesab aç, aldığın endpoint linkini bura yapışdır — forma avtomatik ora göndərir.
  formEndpoint: '', // nümunə: 'https://formspree.io/f/xxxxxxx'

  // --- SOSİAL ŞƏBƏKƏLƏR (DƏYİŞ) -----------------------------------------------
  social: {
    instagram: 'https://instagram.com/agillihome',
    facebook: 'https://facebook.com/',
    linkedin: 'https://linkedin.com/company/',
    youtube: 'https://youtube.com/',
    tiktok: 'https://tiktok.com/',
  },

  // --- ANALİTİKA (DƏYİŞ: boş qoysan heç nə yüklənmir, təhlükəsizdir) ----------
  analytics: {
    gaId: '', // nümunə: 'G-XXXXXXXXXX'
    metaPixelId: '', // nümunə: '123456789012345'
  },

  // --- ŞİRKƏT RƏQƏMLƏRİ ------------------------------------------------------
  // Qəsdən BOŞ saxlanılıb. Şirkət yenidir — "12 il təcrübə", "850 layihə" kimi
  // yoxlanıla bilməyən rəqəmlər ilk müştəri sualında etibarı öldürür.
  // Real rəqəm yarananda (məsələn 20 obyekt, 2 il) bura əlavə et, bölmə
  // avtomatik saytda görünəcək. Boş qaldıqca heç nə göstərilmir.
  //
  // Nümunə:
  // stats: [{ value: '24/7', key: 'support' }, { value: '2 il', key: 'warranty' }],
  stats: [],
};

// --- ÜNVAN (DƏYİŞ) ----------------------------------------------------------
export const address = {
  az: 'Bakı şəhəri, Nəsimi rayonu, nümunə küçəsi 1, Smart Plaza, 4-cü mərtəbə',
  ru: 'г. Баку, Насиминский район, ул. Примерная 1, Smart Plaza, 4-й этаж',
  en: '1 Example street, Nasimi district, Baku, Smart Plaza, 4th floor',
};

// Google Maps embed linki (DƏYİŞ: Google Maps → Share → Embed a map → src linkini bura at)
export const mapEmbed =
  'https://www.google.com/maps?q=Baku,Azerbaijan&output=embed';

export const workHours = {
  az: 'B.e – Cümə: 09:00–18:00 · Şənbə: 10:00–15:00',
  ru: 'Пн – Пт: 09:00–18:00 · Сб: 10:00–15:00',
  en: 'Mon – Fri: 09:00–18:00 · Sat: 10:00–15:00',
};
