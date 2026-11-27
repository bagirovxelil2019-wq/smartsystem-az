import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { ui } from '@/content/ui';
import { packages, pricingNotes, showPrices } from '@/content/pricing';
import { t, locales } from '@/lib/i18n';
import { paths } from '@/lib/routes';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const meta = {
  az: {
    title: 'Paketlər',
    description:
      'Mənzil, ofis və iri obyektlər üçün smart və təhlükəsizlik sistemi paketləri: hansı paketə nə daxildir, nə daxil deyil və qiymət nədən asılıdır.',
  },
  ru: {
    title: 'Пакеты',
    description:
      'Пакеты умных систем и систем безопасности для квартир, офисов и крупных объектов: что входит, что не входит и от чего зависит цена.',
  },
  en: {
    title: 'Packages',
    description:
      'Smart and security system packages for apartments, offices and large sites: what is included, what is not, and what drives the price.',
  },
};

export function generateMetadata({ params }) {
  const m = meta[params.locale] || meta.az;
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `/${params.locale}/pricing`,
      languages: { az: '/az/pricing', ru: '/ru/pricing', en: '/en/pricing' },
    },
  };
}

export default function PricingPage({ params }) {
  const locale = params.locale;

  const custom = t(
    { az: 'Fərdi hesablama', ru: 'Индивидуальный расчёт', en: 'Custom quote' },
    locale
  );
  const from = t({ az: 'başlayır', ru: 'от', en: 'from' }, locale);

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={t(ui.nav.pricing, locale)}
        title={t(
          {
            az: 'Nəyin nə qədər olduğunu əvvəlcədən bilin',
            ru: 'Знайте заранее, что сколько стоит',
            en: 'Know what costs what, up front',
          },
          locale
        )}
        lead={t(
          {
            az: 'Paketlər başlanğıc nöqtəsidir, qəti qiymət deyil. Dəqiq smeta obyektə baxışdan sonra verilir və hər təklifdə ən azı iki variant olur.',
            ru: 'Пакеты — это отправная точка, а не окончательная цена. Точная смета даётся после осмотра объекта, и в каждом предложении минимум два варианта.',
            en: 'Packages are a starting point, not a fixed price. The exact quote follows a site visit, and every proposal carries at least two options.',
          },
          locale
        )}
        crumbs={[{ label: t(ui.nav.pricing, locale) }]}
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-3">
            {packages.map((pkg, i) => (
              <Reveal key={pkg.id} delay={i * 80}>
                <div
                  className={`flex h-full flex-col rounded-3xl border p-7 transition ${
                    pkg.highlight
                      ? 'border-brand-600 bg-ink-950 shadow-glow'
                      : 'border-ink-200 bg-white shadow-card'
                  }`}
                >
                  {pkg.highlight && (
                    <span className="mb-4 inline-flex w-fit rounded-full bg-brand-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                      {t({ az: 'Ən çox seçilən', ru: 'Чаще всего выбирают', en: 'Most chosen' }, locale)}
                    </span>
                  )}

                  <h2 className={`text-xl font-bold ${pkg.highlight ? 'text-white' : 'text-ink-950'}`}>
                    {t(pkg.name, locale)}
                  </h2>
                  <p className={`mt-1.5 text-sm ${pkg.highlight ? 'text-ink-400' : 'text-ink-600'}`}>
                    {t(pkg.for, locale)}
                  </p>

                  <div className={`mt-6 border-y py-5 ${pkg.highlight ? 'border-white/10' : 'border-ink-100'}`}>
                    {showPrices && pkg.priceFrom ? (
                      <p className={`text-2xl font-bold ${pkg.highlight ? 'text-white' : 'text-ink-950'}`}>
                        <span className="text-sm font-medium text-ink-500">{from} </span>
                        {pkg.priceFrom} {pkg.currency}
                      </p>
                    ) : (
                      <p className={`text-lg font-semibold ${pkg.highlight ? 'text-brand-300' : 'text-brand-700'}`}>
                        {custom}
                      </p>
                    )}
                  </div>

                  <ul className="mt-5 flex-1 space-y-2.5">
                    {pkg.includes.map((item, ii) => (
                      <li
                        key={ii}
                        className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                          pkg.highlight ? 'text-ink-200' : 'text-ink-700'
                        }`}
                      >
                        <Icon
                          name="check"
                          className={`mt-0.5 h-4 w-4 shrink-0 ${pkg.highlight ? 'text-brand-400' : 'text-brand-600'}`}
                          strokeWidth={2.6}
                        />
                        {t(item, locale)}
                      </li>
                    ))}

                    {pkg.notIncluded.map((item, ii) => (
                      <li
                        key={`n${ii}`}
                        className={`flex items-start gap-2.5 text-sm leading-relaxed line-through ${
                          pkg.highlight ? 'text-ink-600' : 'text-ink-400'
                        }`}
                      >
                        <Icon name="close" className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.2} />
                        {t(item, locale)}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={paths.contact(locale)}
                    className={`mt-7 ${pkg.highlight ? 'btn-primary' : 'btn-outline'} w-full`}
                  >
                    {t(ui.cta.getQuote, locale)}
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Qeydlər */}
          <Reveal delay={100}>
            <div className="mt-12 grid gap-4 rounded-2xl border border-ink-200 bg-ink-50 p-7 sm:grid-cols-3">
              {pricingNotes.map((n, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <Icon name="target" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <p className="text-sm leading-relaxed text-ink-700">{t(n, locale)}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-ink-950 p-7 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-semibold text-white">{t(ui.calculator.title, locale)}</h2>
                <p className="mt-1.5 max-w-xl text-sm text-ink-400">
                  {t(
                    {
                      az: 'Obyektinizin parametrlərini daxil edin, təxmini aralığı dərhal görün.',
                      ru: 'Введите параметры объекта и сразу увидите примерный диапазон.',
                      en: 'Enter your site parameters and see an indicative range immediately.',
                    },
                    locale
                  )}
                </p>
              </div>
              <Link href={paths.calculator(locale)} className="btn-primary shrink-0">
                {t(ui.cta.calculate, locale)}
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand locale={locale} />
    </>
  );
}
