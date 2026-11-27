import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import Accordion from '@/components/Accordion';
import ContactForm from '@/components/ContactForm';
import { ui } from '@/content/ui';
import { services, getService } from '@/content/services';
import { solutions } from '@/content/solutions';
import { t, locales } from '@/lib/i18n';
import { paths } from '@/lib/routes';
import { site } from '@/content/site';

export function generateStaticParams() {
  return locales.flatMap((locale) => services.map((s) => ({ locale, slug: s.slug })));
}

export function generateMetadata({ params }) {
  const s = getService(params.slug);
  if (!s) return {};
  const locale = params.locale;
  return {
    title: t(s.title, locale),
    description: t(s.short, locale).slice(0, 158),
    alternates: {
      canonical: `/${locale}/services/${s.slug}`,
      languages: {
        az: `/az/services/${s.slug}`,
        ru: `/ru/services/${s.slug}`,
        en: `/en/services/${s.slug}`,
      },
    },
  };
}

export default function ServiceDetailPage({ params }) {
  const { locale, slug } = params;
  const service = getService(slug);
  if (!service) notFound();

  const otherServices = services.filter((s) => s.slug !== slug).slice(0, 4);
  const relatedSolutions = solutions.filter((sol) => sol.stack.includes(slug)).slice(0, 3);
  const faqItems = (service.faq || []).map((f) => ({ q: t(f.q, locale), a: t(f.a, locale) }));

  // Google üçün strukturlaşdırılmış məlumat — axtarışda zəngin nəticə verir
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: t(service.title, locale),
    description: t(service.short, locale),
    provider: { '@type': 'Organization', name: site.name, url: site.url },
    areaServed: { '@type': 'City', name: 'Baku' },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        locale={locale}
        eyebrow={t(ui.nav.services, locale)}
        title={t(service.title, locale)}
        lead={t(service.short, locale)}
        crumbs={[
          { label: t(ui.nav.services, locale), href: paths.services(locale) },
          { label: t(service.title, locale) },
        ]}
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          {/* Əsas məzmun */}
          <div className="lg:col-span-8">
            <Reveal>
              <p className="text-[17px] leading-[1.75] text-ink-700">{t(service.lead, locale)}</p>
            </Reveal>

            {/* Daxildir */}
            <Reveal delay={80}>
              <h2 className="mt-12 text-2xl font-bold tracking-tight text-ink-950">
                {t(ui.common.includes, locale)}
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {service.features.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 rounded-xl border border-ink-200 bg-ink-50 p-4 text-sm leading-relaxed text-ink-700"
                  >
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" strokeWidth={2.6} />
                    {t(f, locale)}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Harada istifadə olunur */}
            {service.useCases?.length > 0 && (
              <Reveal delay={100}>
                <h2 className="mt-12 text-2xl font-bold tracking-tight text-ink-950">
                  {t(ui.common.useCases, locale)}
                </h2>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {service.useCases.map((u, i) => (
                    <span
                      key={i}
                      className="rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-sm font-medium text-brand-800"
                    >
                      {t(u, locale)}
                    </span>
                  ))}
                </div>
              </Reveal>
            )}

            {/* Avadanlıq */}
            {service.equipment?.length > 0 && (
              <Reveal delay={120}>
                <h2 className="mt-12 text-2xl font-bold tracking-tight text-ink-950">
                  {t(ui.common.equipment, locale)}
                </h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {service.equipment.map((e) => (
                    <span
                      key={e}
                      className="rounded-lg border border-ink-200 bg-white px-3.5 py-2 text-sm font-medium text-ink-700"
                    >
                      {e}
                    </span>
                  ))}
                </div>
              </Reveal>
            )}

            {/* FAQ */}
            {faqItems.length > 0 && (
              <Reveal delay={140}>
                <h2 className="mt-12 text-2xl font-bold tracking-tight text-ink-950">
                  {t(ui.common.faqShort, locale)}
                </h2>
                <div className="mt-5">
                  <Accordion items={faqItems} defaultOpen={0} />
                </div>
              </Reveal>
            )}

            {/* Əlaqəli sektorlar */}
            {relatedSolutions.length > 0 && (
              <Reveal delay={160}>
                <h2 className="mt-12 text-2xl font-bold tracking-tight text-ink-950">
                  {t(ui.sections.solutionsTitle, locale)}
                </h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {relatedSolutions.map((sol) => (
                    <Link
                      key={sol.slug}
                      href={paths.solution(locale, sol.slug)}
                      className="group rounded-xl border border-ink-200 p-4 transition hover:border-brand-300 hover:bg-brand-50"
                    >
                      <Icon name={sol.icon} className="h-5 w-5 text-brand-600" />
                      <p className="mt-2.5 text-sm font-semibold text-ink-950 group-hover:text-brand-700">
                        {t(sol.title, locale)}
                      </p>
                    </Link>
                  ))}
                </div>
              </Reveal>
            )}
          </div>

          {/* Yan panel */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-5">
              <div className="rounded-2xl border border-ink-200 bg-white p-6 shadow-card">
                <h3 className="text-base font-semibold text-ink-950">
                  {t(ui.sections.ctaTitle, locale)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {t(ui.sections.ctaLead, locale)}
                </p>
                <div className="mt-5">
                  <ContactForm locale={locale} defaultService={slug} compact />
                </div>
              </div>

              <div className="rounded-2xl bg-ink-950 p-6">
                <p className="text-xs uppercase tracking-wider text-ink-400">
                  {t(ui.cta.call, locale)}
                </p>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="mt-2 block text-lg font-bold text-white transition hover:text-brand-300"
                >
                  {site.phone}
                </a>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
                >
                  <Icon name="whatsapp" className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>

              <div className="rounded-2xl border border-ink-200 p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                  {t(ui.cta.allServices, locale)}
                </p>
                <ul className="mt-3 space-y-2">
                  {otherServices.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={paths.service(locale, s.slug)}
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
