import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { ui } from '@/content/ui';
import { careersIntro, vacancies } from '@/content/careers';
import { site } from '@/content/site';
import { t, locales } from '@/lib/i18n';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const meta = {
  az: {
    title: 'Karyera',
    description:
      'Smart System komandasında açıq vakansiyalar: təhlükəsizlik sistemləri mühəndisi, avtomatlaşdırma mühəndisi, veb developer.',
  },
  ru: {
    title: 'Карьера',
    description:
      'Открытые вакансии в команде Smart System: инженер систем безопасности, инженер автоматизации, веб-разработчик.',
  },
  en: {
    title: 'Careers',
    description:
      'Open positions at Smart System: security systems engineer, automation engineer, web developer.',
  },
};

export function generateMetadata({ params }) {
  const m = meta[params.locale] || meta.az;
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `/${params.locale}/careers`,
      languages: { az: '/az/careers', ru: '/ru/careers', en: '/en/careers' },
    },
  };
}

export default function CareersPage({ params }) {
  const locale = params.locale;

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={t(ui.nav.careers, locale)}
        title={t(careersIntro.title, locale)}
        lead={t(careersIntro.lead, locale)}
        crumbs={[{ label: t(ui.nav.careers, locale) }]}
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="container-x">
          {/* Nə təklif edirik */}
          <Reveal>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {careersIntro.perks.map((p, i) => (
                <div key={i} className="flex items-start gap-2.5 rounded-xl border border-ink-200 bg-ink-50 p-5">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" strokeWidth={2.6} />
                  <span className="text-sm leading-relaxed text-ink-700">{t(p, locale)}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Vakansiyalar */}
          <h2 className="mt-14 text-2xl font-bold tracking-tight text-ink-950">
            {t(ui.common.openPositions, locale)}
          </h2>

          {vacancies.length === 0 ? (
            <Reveal>
              <div className="mt-5 rounded-2xl border border-ink-200 bg-ink-50 p-8 text-center">
                <p className="text-sm leading-relaxed text-ink-600">
                  {t(
                    {
                      az: 'Hazırda açıq vakansiya yoxdur. CV-nizi göndərə bilərsiniz — uyğun vakansiya açılanda sizinlə əlaqə saxlayacağıq.',
                      ru: 'Сейчас открытых вакансий нет. Вы можете прислать резюме — мы свяжемся, когда появится подходящая позиция.',
                      en: 'There are no open positions right now. You can still send your CV — we will get in touch when a suitable role opens.',
                    },
                    locale
                  )}
                </p>
                <a href={`mailto:${site.hrEmail}`} className="btn-primary mt-5">
                  {site.hrEmail}
                </a>
              </div>
            </Reveal>
          ) : (
            <div className="mt-5 space-y-5">
              {vacancies.map((v, i) => (
                <Reveal key={v.id} delay={i * 70}>
                  <div className="grid gap-6 rounded-2xl border border-ink-200 bg-white p-7 transition hover:border-brand-200 hover:shadow-card lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <h3 className="text-lg font-semibold text-ink-950">{t(v.title, locale)}</h3>
                      <p className="mt-1.5 text-xs font-medium uppercase tracking-wide text-brand-700">
                        {t(v.type, locale)}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ink-600">{t(v.desc, locale)}</p>
                    </div>

                    <div className="lg:col-span-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                        {t(ui.common.requirements, locale)}
                      </p>
                      <ul className="mt-2.5 space-y-1.5">
                        {v.requirements.map((r, ri) => (
                          <li key={ri} className="flex items-start gap-2 text-xs leading-relaxed text-ink-700">
                            <Icon name="check" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" strokeWidth={2.6} />
                            {t(r, locale)}
                          </li>
                        ))}
                      </ul>
                      <a
                        href={`mailto:${site.hrEmail}?subject=${encodeURIComponent(t(v.title, locale))}`}
                        className="btn-outline mt-5 w-full"
                      >
                        {t(ui.cta.apply, locale)}
                        <Icon name="arrowRight" className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBand locale={locale} />
    </>
  );
}
