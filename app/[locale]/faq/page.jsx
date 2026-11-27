import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import Accordion from '@/components/Accordion';
import Reveal from '@/components/Reveal';
import { ui } from '@/content/ui';
import { faq, faqCategories } from '@/content/faq';
import { t, locales } from '@/lib/i18n';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const meta = {
  az: {
    title: 'Tez-tez verilən suallar',
    description:
      'Qiymət nədən asılıdır, zəmanət nə qədərdir, təmirdən sonra smart ev qurmaq olar, arxiv nə qədər saxlanılır — ən çox verilən suallara dürüst cavablar.',
  },
  ru: {
    title: 'Частые вопросы',
    description:
      'От чего зависит цена, какая гарантия, можно ли сделать умный дом после ремонта, сколько хранится архив — честные ответы на частые вопросы.',
  },
  en: {
    title: 'Frequently asked questions',
    description:
      'What drives the price, what the warranty covers, whether a smart home can be added after renovation, how long footage is kept — straight answers.',
  },
};

export function generateMetadata({ params }) {
  const m = meta[params.locale] || meta.az;
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `/${params.locale}/faq`,
      languages: { az: '/az/faq', ru: '/ru/faq', en: '/en/faq' },
    },
  };
}

export default function FaqPage({ params }) {
  const locale = params.locale;

  // Google-da FAQ zəngin nəticəsi üçün
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: t(f.q, locale),
      acceptedAnswer: { '@type': 'Answer', text: t(f.a, locale) },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        locale={locale}
        eyebrow="FAQ"
        title={t(ui.common.faqShort, locale)}
        lead={t(
          {
            az: 'Müştərilərin ən çox verdiyi suallar və onlara dürüst cavablar — satış mətni olmadan.',
            ru: 'Самые частые вопросы клиентов и честные ответы на них — без рекламного текста.',
            en: 'The questions clients ask most, answered straight — without the sales pitch.',
          },
          locale
        )}
        crumbs={[{ label: 'FAQ' }]}
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="container-x max-w-4xl space-y-12">
          {faqCategories.map((cat, ci) => {
            const items = faq
              .filter((f) => f.cat === cat.id)
              .map((f) => ({ q: t(f.q, locale), a: t(f.a, locale) }));
            if (items.length === 0) return null;

            return (
              <Reveal key={cat.id} delay={ci * 60}>
                <div>
                  <h2 className="mb-4 text-xl font-bold tracking-tight text-ink-950">
                    {t(cat.title, locale)}
                  </h2>
                  <Accordion items={items} defaultOpen={ci === 0 ? 0 : -1} />
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBand locale={locale} />
    </>
  );
}
