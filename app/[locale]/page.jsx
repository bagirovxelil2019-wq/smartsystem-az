import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import SectionHead from '@/components/SectionHead';
import CtaBand from '@/components/CtaBand';
import Accordion from '@/components/Accordion';
import { ui } from '@/content/ui';
import { site } from '@/content/site';
import { hero, promises, process, statLabels } from '@/content/company';
import { services } from '@/content/services';
import { solutions } from '@/content/solutions';
import { projects } from '@/content/projects';
import { sortedPosts } from '@/content/posts';
import { faq } from '@/content/faq';
import { t } from '@/lib/i18n';
import { paths } from '@/lib/routes';

export default function HomePage({ params }) {
  const locale = params.locale;
  const latestPosts = sortedPosts().slice(0, 3);
  const topFaq = faq.slice(0, 6).map((f) => ({ q: t(f.q, locale), a: t(f.a, locale) }));

  return (
    <>
      {/* ------------------------------------------------------------ HERO */}
      <section className="relative overflow-hidden bg-ink-950">
        <div className="absolute inset-0 bg-grid-dark [background-size:52px_52px] opacity-50" aria-hidden="true" />
        <div className="absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-brand-600/25 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-52 left-1/4 h-96 w-96 rounded-full bg-brand-800/25 blur-3xl" aria-hidden="true" />

        <div className="container-x relative py-16 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-300">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-brand-400" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-400" />
                  </span>
                  {t(hero.badge, locale)}
                </span>
              </Reveal>

              <Reveal delay={60}>
                <h1 className="h1 mt-6 !text-white">
                  {t(hero.title, locale)}{' '}
                  <span className="bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent">
                    {t(hero.titleAccent, locale)}
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={120}>
                <p className="lead mt-6 max-w-xl !text-ink-300">{t(hero.lead, locale)}</p>
              </Reveal>

              <Reveal delay={180}>
                <ul className="mt-7 space-y-2.5">
                  {hero.points.map((p, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-ink-200">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" strokeWidth={2.4} />
                      {t(p, locale)}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={240}>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link href={paths.contact(locale)} className="btn-primary btn-lg">
                    {t(ui.cta.primary, locale)}
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </Link>
                  <Link
                    href={paths.services(locale)}
                    className="btn-lg inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 text-base font-semibold text-white transition hover:bg-white/10"
                  >
                    {t(ui.cta.secondary, locale)}
                  </Link>
                </div>
              </Reveal>

              {site.stats.length > 0 && (
                <Reveal delay={300}>
                  <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
                    {site.stats.map((s) => (
                      <div key={s.key}>
                        <dt className="text-2xl font-bold text-white sm:text-3xl">{s.value}</dt>
                        <dd className="mt-1 text-xs text-ink-400">{t(statLabels[s.key], locale)}</dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              )}
            </div>

            {/* Sağ tərəf: sistemlərin vizual sxemi */}
            <Reveal delay={200}>
              <div className="relative mx-auto w-full max-w-md lg:max-w-none">
                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="text-xs font-semibold uppercase tracking-widest text-ink-400">
                      {t({ az: 'Bir sistem', ru: 'Одна система', en: 'One system' }, locale)}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs font-medium text-brand-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                      online
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {[
                      { icon: 'home', label: { az: 'İşıq və iqlim', ru: 'Свет и климат', en: 'Light & climate' }, value: '22°C' },
                      { icon: 'camera', label: { az: 'Kameralar', ru: 'Камеры', en: 'Cameras' }, value: '12 / 12' },
                      { icon: 'badge', label: { az: 'Giriş nəzarəti', ru: 'СКУД', en: 'Access' }, value: 'OK' },
                      { icon: 'alarm', label: { az: 'Alarm', ru: 'Тревога', en: 'Alarm' }, value: t({ az: 'Aktiv', ru: 'Активна', en: 'Armed' }, locale) },
                    ].map((card) => (
                      <div key={card.icon} className="rounded-2xl border border-white/10 bg-ink-950/60 p-4">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600/15 text-brand-300">
                          <Icon name={card.icon} className="h-5 w-5" />
                        </span>
                        <p className="mt-3 text-[11px] uppercase tracking-wide text-ink-400">
                          {t(card.label, locale)}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-white">{card.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 rounded-2xl border border-brand-500/30 bg-brand-600/10 p-4">
                    <div className="flex items-start gap-3">
                      <Icon name="shield" className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                      <p className="text-xs leading-relaxed text-ink-200">
                        {t(
                          {
                            az: 'Məntiq evin içindəki kontrollerdə işləyir — internet kəsiləndə sistem dayanmır.',
                            ru: 'Логика работает на локальном контроллере — при потере интернета система не останавливается.',
                            en: 'The logic runs on a local controller — the system keeps going when the internet drops.',
                          },
                          locale
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- PROMISES */}
      <section className="border-b border-ink-200 bg-white py-16 sm:py-20">
        <div className="container-x">
          <SectionHead
            eyebrow={t(ui.common.promisesTitle, locale)}
            title={t(ui.sections.whyTitle, locale)}
            lead={t(ui.sections.whyLead, locale)}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((p, i) => (
              <Reveal key={i} delay={i * 70}>
                <div className="card-hover h-full">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon name={p.icon} />
                  </span>
                  <h3 className="mt-4 text-base font-semibold leading-snug text-ink-950">
                    {t(p.title, locale)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{t(p.desc, locale)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- SERVICES */}
      <section className="bg-ink-50 py-16 sm:py-24">
        <div className="container-x">
          <SectionHead
            eyebrow={t(ui.nav.services, locale)}
            title={t(ui.sections.servicesTitle, locale)}
            lead={t(ui.sections.servicesLead, locale)}
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 70}>
                <Link href={paths.service(locale, s.slug)} className="card-hover group flex h-full flex-col">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white shadow-card">
                    <Icon name={s.icon} />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold leading-snug text-ink-950 group-hover:text-brand-700">
                    {t(s.title, locale)}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{t(s.short, locale)}</p>
                  <span className="link-arrow mt-5">
                    {t(ui.cta.more, locale)}
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- SOLUTIONS */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-x">
          <SectionHead
            eyebrow={t(ui.nav.solutions, locale)}
            title={t(ui.sections.solutionsTitle, locale)}
            lead={t(ui.sections.solutionsLead, locale)}
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 70}>
                <Link
                  href={paths.solution(locale, s.slug)}
                  className="group flex h-full flex-col rounded-2xl border border-ink-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-lift"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-ink-950 text-brand-400">
                      <Icon name={s.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="text-base font-semibold text-ink-950 group-hover:text-brand-700">
                      {t(s.title, locale)}
                    </h3>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-600">{t(s.short, locale)}</p>
                  <span className="link-arrow mt-4">
                    {t(ui.cta.more, locale)}
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- PROCESS */}
      <section className="bg-ink-950 py-16 sm:py-24">
        <div className="container-x">
          <SectionHead
            eyebrow={t(ui.common.process, locale)}
            title={t(ui.sections.processTitle, locale)}
            lead={t(ui.sections.processLead, locale)}
            light
          />

          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {process.map((step, i) => (
              <Reveal key={step.step} delay={(i % 3) * 60}>
                <div className="h-full bg-ink-950 p-7">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-brand-500">{step.step}</span>
                    <span className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] font-medium text-ink-400">
                      {t(step.duration, locale)}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-white">{t(step.title, locale)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-400">{t(step.desc, locale)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- SCENARIOS */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead
              eyebrow={t(ui.nav.projects, locale)}
              title={t(ui.sections.projectsTitle, locale)}
              lead={t(ui.sections.projectsLead, locale)}
            />
            <Link href={paths.projects(locale)} className="btn-outline hidden sm:inline-flex">
              {t(ui.cta.allProjects, locale)}
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {projects.slice(0, 3).map((p, i) => (
              <Reveal key={p.slug} delay={i * 70}>
                <Link href={paths.project(locale, p.slug)} className="card-hover group flex h-full flex-col">
                  <span className="eyebrow">{t(p.sector, locale)}</span>
                  <h3 className="mt-4 text-lg font-semibold leading-snug text-ink-950 group-hover:text-brand-700">
                    {t(p.title, locale)}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{t(p.scope, locale)}</p>
                  <span className="mt-5 flex items-center justify-between border-t border-ink-100 pt-4 text-xs text-ink-500">
                    {t(p.size, locale)}
                    <Icon name="arrowUpRight" className="h-4 w-4 text-brand-600" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ BLOG */}
      <section className="bg-ink-50 py-16 sm:py-24">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead
              eyebrow={t(ui.nav.blog, locale)}
              title={t(ui.sections.blogTitle, locale)}
              lead={t(ui.sections.blogLead, locale)}
            />
            <Link href={paths.blog(locale)} className="btn-outline hidden sm:inline-flex">
              {t(ui.cta.allPosts, locale)}
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {latestPosts.map((p, i) => (
              <Reveal key={p.slug} delay={i * 70}>
                <Link href={paths.post(locale, p.slug)} className="card-hover group flex h-full flex-col">
                  <div className="flex items-center gap-2 text-xs text-ink-500">
                    <time dateTime={p.date}>{p.date}</time>
                    <span>·</span>
                    <span>
                      {p.readingTime} {t(ui.common.readingTime, locale)}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold leading-snug text-ink-950 group-hover:text-brand-700">
                    {t(p.title, locale)}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{t(p.excerpt, locale)}</p>
                  <span className="link-arrow mt-5">
                    {t(ui.cta.more, locale)}
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- FAQ */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHead eyebrow="FAQ" title={t(ui.common.faqShort, locale)} />
              <Link href={paths.faq(locale)} className="link-arrow mt-5 inline-flex">
                {t(ui.cta.more, locale)}
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            </div>
            <div className="lg:col-span-8">
              <Accordion items={topFaq} defaultOpen={0} />
            </div>
          </div>
        </div>
      </section>

      <CtaBand locale={locale} />
    </>
  );
}
