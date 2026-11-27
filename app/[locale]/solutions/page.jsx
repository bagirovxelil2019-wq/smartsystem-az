import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { ui } from '@/content/ui';
import { solutions } from '@/content/solutions';
import { getService } from '@/content/services';
import { t, locales } from '@/lib/i18n';
import { paths } from '@/lib/routes';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const meta = {
  az: {
    title: 'Sektoral həllər',
    description:
      'Mənzil, həyət evi, ofis, mağaza, otel, anbar, klinika və təhsil müəssisələri üçün hazırlanmış smart texnologiya və təhlükəsizlik həlləri.',
  },
  ru: {
    title: 'Отраслевые решения',
    description:
      'Решения умных технологий и безопасности для квартир, частных домов, офисов, магазинов, отелей, складов, клиник и учебных заведений.',
  },
  en: {
    title: 'Solutions by sector',
    description:
      'Smart technology and security solutions designed for apartments, houses, offices, shops, hotels, warehouses, clinics and schools.',
  },
};

export function generateMetadata({ params }) {
  const m = meta[params.locale] || meta.az;
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `/${params.locale}/solutions`,
      languages: { az: '/az/solutions', ru: '/ru/solutions', en: '/en/solutions' },
    },
  };
}

export default function SolutionsPage({ params }) {
  const locale = params.locale;

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={t(ui.nav.solutions, locale)}
        title={t(ui.sections.solutionsTitle, locale)}
        lead={t(ui.sections.solutionsLead, locale)}
        crumbs={[{ label: t(ui.nav.solutions, locale) }]}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="container-x space-y-6">
          {solutions.map((sol, i) => (
            <Reveal key={sol.slug} delay={(i % 3) * 60}>
              <div className="grid gap-8 rounded-3xl border border-ink-200 bg-white p-7 transition hover:border-brand-200 hover:shadow-lift sm:p-9 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-ink-950 text-brand-400">
                    <Icon name={sol.icon} />
                  </span>
                  <h2 className="mt-4 text-xl font-bold tracking-tight text-ink-950 sm:text-2xl">
                    {t(sol.title, locale)}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-600">{t(sol.short, locale)}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {sol.stack.map((slug) => {
                      const s = getService(slug);
                      if (!s) return null;
                      return (
                        <Link
                          key={slug}
                          href={paths.service(locale, slug)}
                          className="rounded-lg border border-ink-200 px-3 py-1.5 text-xs font-medium text-ink-600 transition hover:border-brand-300 hover:text-brand-700"
                        >
                          {t(s.title, locale)}
                        </Link>
                      );
                    })}
                  </div>

                  <Link href={paths.solution(locale, sol.slug)} className="link-arrow mt-6">
                    {t(ui.cta.more, locale)}
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </Link>
                </div>

                <div className="lg:col-span-7">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                    {t({ az: 'Tipik problemlər', ru: 'Типичные проблемы', en: 'Typical problems' }, locale)}
                  </p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {sol.pains.map((p, pi) => (
                      <li
                        key={pi}
                        className="flex items-start gap-2 rounded-xl bg-ink-50 p-3.5 text-xs leading-relaxed text-ink-700"
                      >
                        <Icon name="warning" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" />
                        {t(p, locale)}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 rounded-xl border border-brand-200 bg-brand-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                      {t(ui.common.result, locale)}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-700">{t(sol.outcome, locale)}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand locale={locale} />
    </>
  );
}
