import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import ContactForm from '@/components/ContactForm';
import { ui } from '@/content/ui';
import { solutions, getSolution } from '@/content/solutions';
import { getService } from '@/content/services';
import { projects } from '@/content/projects';
import { t, locales } from '@/lib/i18n';
import { paths } from '@/lib/routes';

export function generateStaticParams() {
  return locales.flatMap((locale) => solutions.map((s) => ({ locale, slug: s.slug })));
}

export function generateMetadata({ params }) {
  const s = getSolution(params.slug);
  if (!s) return {};
  return {
    title: t(s.title, params.locale),
    description: t(s.short, params.locale).slice(0, 158),
    alternates: {
      canonical: `/${params.locale}/solutions/${s.slug}`,
      languages: {
        az: `/az/solutions/${s.slug}`,
        ru: `/ru/solutions/${s.slug}`,
        en: `/en/solutions/${s.slug}`,
      },
    },
  };
}

export default function SolutionDetailPage({ params }) {
  const { locale, slug } = params;
  const sol = getSolution(slug);
  if (!sol) notFound();

  const stack = sol.stack.map(getService).filter(Boolean);
  const others = solutions.filter((s) => s.slug !== slug);
  const relatedScenario = projects.find((p) => p.services.some((s) => sol.stack.includes(s)));

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={t(ui.nav.solutions, locale)}
        title={t(sol.title, locale)}
        lead={t(sol.short, locale)}
        crumbs={[
          { label: t(ui.nav.solutions, locale), href: paths.solutions(locale) },
          { label: t(sol.title, locale) },
        ]}
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="text-2xl font-bold tracking-tight text-ink-950">
                {t({ az: 'Bu sektorda ən çox rast gəlinən problemlər', ru: 'Самые частые проблемы в этом секторе', en: 'The most common problems in this sector' }, locale)}
              </h2>
              <ul className="mt-5 space-y-3">
                {sol.pains.map((p, i) => (
                  <li key={i} className="flex items-start gap-3 rounded-xl border border-ink-200 bg-ink-50 p-4">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-brand-600 shadow-card">
                      <Icon name="warning" className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm leading-relaxed text-ink-700">{t(p, locale)}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-10 rounded-2xl border border-brand-200 bg-brand-50 p-7">
                <h2 className="text-xl font-bold tracking-tight text-ink-950">
                  {t(ui.common.result, locale)}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-700">{t(sol.outcome, locale)}</p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <h2 className="mt-12 text-2xl font-bold tracking-tight text-ink-950">
                {t(ui.common.usedServices, locale)}
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {stack.map((s) => (
                  <Link
                    key={s.slug}
                    href={paths.service(locale, s.slug)}
                    className="group rounded-2xl border border-ink-200 p-5 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-card"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
                      <Icon name={s.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-3 text-sm font-semibold text-ink-950 group-hover:text-brand-700">
                      {t(s.title, locale)}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-600">{t(s.short, locale)}</p>
                  </Link>
                ))}
              </div>
            </Reveal>

            {relatedScenario && (
              <Reveal delay={120}>
                <Link
                  href={paths.project(locale, relatedScenario.slug)}
                  className="mt-10 flex items-center justify-between gap-4 rounded-2xl bg-ink-950 p-6 transition hover:bg-ink-900"
                >
                  <div>
                    <p className="text-xs uppercase tracking-wider text-brand-400">
                      {t(ui.nav.projects, locale)}
                    </p>
                    <p className="mt-1.5 text-base font-semibold text-white">
                      {t(relatedScenario.title, locale)}
                    </p>
                  </div>
                  <Icon name="arrowUpRight" className="h-5 w-5 shrink-0 text-brand-400" />
                </Link>
              </Reveal>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-5">
              <div className="rounded-2xl border border-ink-200 bg-white p-6 shadow-card">
                <h3 className="text-base font-semibold text-ink-950">{t(ui.cta.getQuote, locale)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {t(ui.sections.ctaLead, locale)}
                </p>
                <div className="mt-5">
                  <ContactForm locale={locale} defaultService={sol.stack[0]} compact />
                </div>
              </div>

              <div className="rounded-2xl border border-ink-200 p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                  {t(ui.nav.solutions, locale)}
                </p>
                <ul className="mt-3 space-y-2">
                  {others.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={paths.solution(locale, s.slug)}
                        className="flex items-start gap-2 text-sm text-ink-700 transition hover:text-brand-700"
                      >
                        <Icon name="arrowRight" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500" />
                        {t(s.title, locale)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand locale={locale} />
    </>
  );
}
