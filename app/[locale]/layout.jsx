import '../globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Analytics from '@/components/Analytics';
import { locales, htmlLang } from '@/lib/i18n';
import { site } from '@/content/site';

// ŞRİFT QEYDİ:
// Sayt sistem şriftlərindən istifadə edir — xarici sorğu getmir, səhifə daha
// sürətli açılır və Azərbaycan hərfləri (ə, ğ, ş, ç, ö, ü) hər cihazda düzgün
// görünür.
//
// Inter şriftini istəyirsənsə (Vercel-də problemsiz işləyir), bu faylın başına
// əlavə et:
//    import { Inter } from 'next/font/google';
//    const inter = Inter({ subsets: ['latin','latin-ext','cyrillic'], display:'swap', variable:'--font-sans' });
// və aşağıdakı <html> sətrinə className={inter.variable} yaz.

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const meta = {
  az: {
    title: 'Smart System — smart ev, təhlükəsizlik, IT infrastruktur və proqram təminatı | Bakı',
    description:
      'Bakıda smart ev avtomatlaşdırması, video nəzarət, giriş nəzarəti, yanğın siqnalizasiyası, şəbəkə infrastrukturu və proqram təminatı. Obyektə baxış və texniki təklif ödənişsizdir.',
  },
  ru: {
    title: 'Smart System — умный дом, безопасность, ИТ-инфраструктура и ПО | Баку',
    description:
      'Автоматизация умного дома, видеонаблюдение, СКУД, пожарная сигнализация, сетевая инфраструктура и разработка ПО в Баку. Осмотр объекта и техническое предложение бесплатно.',
  },
  en: {
    title: 'Smart System — smart home, security, IT infrastructure and software | Baku',
    description:
      'Smart home automation, video surveillance, access control, fire alarms, network infrastructure and software development in Baku. Site visit and technical proposal free of charge.',
  },
};

export async function generateMetadata({ params }) {
  const locale = locales.includes(params.locale) ? params.locale : 'az';
  const m = meta[locale];

  return {
    metadataBase: new URL(site.url),
    title: {
      default: m.title,
      template: `%s | ${site.name}`,
    },
    description: m.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        az: '/az',
        ru: '/ru',
        en: '/en',
        'x-default': '/az',
      },
    },
    openGraph: {
      type: 'website',
      siteName: site.name,
      title: m.title,
      description: m.description,
      locale: htmlLang[locale],
      url: `${site.url}/${locale}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: m.title,
      description: m.description,
    },
    robots: { index: true, follow: true },
    icons: { icon: '/favicon.svg' },
  };
}

export default function LocaleLayout({ children, params }) {
  const locale = locales.includes(params.locale) ? params.locale : 'az';

  return (
    <html lang={htmlLang[locale]}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <Header locale={locale} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} />
        <Analytics />
      </body>
    </html>
  );
}
