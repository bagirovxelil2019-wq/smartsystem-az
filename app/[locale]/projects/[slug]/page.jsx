import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import ContactForm from '@/components/ContactForm';
import { ui } from '@/content/ui';
import { projects, getProject } from '@/content/projects';
import { getService } from '@/content/services';
import { t, locales } from '@/lib/i18n';
import { paths } from '@/lib/routes';

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export function generateMetadata({ params }) {
  const p = getProject(params.slug);
  if (!p) return {};
  return {
    title: t(p.title, params.locale),
    description: t(p.scope, params.locale).slice(0, 158),
    alternates: {
      canonical: `/${params.locale}/projects/${p.slug}`,
      languages: {
        az: `/az/projects/${p.slug}`,
        ru: `/ru/projects/${p.slug}`,
        en: `/en/projects/${p.slug}`,
      },
    },
  };
}

export default function ProjectDetailPage({ params }) {
  const { locale, slug } = params;
  const project = getProject(slug);
  if (!project) notFound();

  const others = projects.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={t(project.sector, locale)}
        title={t(project.title, locale)}
        crumbs={[
          { label: t(ui.nav.projects, locale), href: paths.projects(locale) },
          { label: t(project.sector, locale) },
        ]}
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal>
              <dl className="grid gap-4 border-b border-ink-200 pb-7 sm:grid-cols-3">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                    {t(ui.common.sector, locale)}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink-900">{t(project.sector, locale)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                    {t(ui.common.size, locale)}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink-900">{t(project.size, locale)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                    {t(ui.common.usedServices, locale)}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink-900">{project.services.length}</dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={60}>
              <h2 className="mt-9 text-2xl font-bold tracking-tight text-ink-950">
                {t(ui.common.scope, locale)}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-700">{t(project.scope, locale)}</p>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="mt-9 text-2xl font-bold tracking-tight text-ink-950">
                {t(ui.common.challenge, locale)}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-700">
                {t(project.challenge, locale)}
              </p>
            </Reveal>

            <Reveal delay={100}>
              <h2 className="mt-9 text-2xl font-bold tracking-tight text-ink-950">
                {t(ui.common.result, locale)}
              </h2>
              <ul className="mt-4 space-y-3">
                {project.results.map((r, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 rounded-xl border border-brand-200 bg-brand-50 p-4 text-sm leading-relaxed text-ink-800"
                  >
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" strokeWidth={2.6} />
                    {t(r, locale)}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={120}>
              <h2 className="mt-9 text-2xl font-bold tracking-tight text-ink-950">
                {t(ui.common.usedServices, locale)}
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {project.services.map((s) => {
                  const svc = getService(s);
                  if (!svc) return null;
                  return (
                    <Link
                      key={s}
                      href={paths.service(locale, s)}
                      className="group rounded-xl border border-ink-200 p-4 transition hover:border-brand-300 hover:bg-brand-50"
                    >
                      <Icon name={svc.icon} className="h-5 w-5 text-brand-600" />
                      <p className="mt-2.5 text-sm font-semibold text-ink-950 group-hover:text-brand-700">
                        {t(svc.title, locale)}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </Reveal>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-5">
              <div className="rounded-2xl border border-ink-200 bg-white p-6 shadow-card">
                <h3 className="text-base font-semibold text-ink-950">
                  {t(
                    { az: 'Obyektiniz buna bənzəyir?', ru: 'Ваш объект похож на этот?', en: 'Is your site similar?' },
                    locale
                  )}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {t(ui.sections.ctaLead, locale)}
                </p>
                <div className="mt-5">
                  <ContactForm locale={locale} defaultService={project.services[0]} compact />
                </div>
              </div>

              <div className="rounded-2xl border border-ink-200 p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                  {t(ui.nav.projects, locale)}
                </p>
                <ul className="mt-3 space-y-2">
                  {others.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={paths.project(locale, p.slug)}
                        className="flex items-start gap-2 text-sm text-ink-700 transition hover:text-brand-700"
                      >
                        <Icon name="arrowRight" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500" />
                        {t(p.sector, locale)}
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
