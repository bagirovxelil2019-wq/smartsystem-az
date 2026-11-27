import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import SectionHead from '@/components/SectionHead';
import { ui } from '@/content/ui';
import { aboutStory, advantages, process, team, certifications, promises } from '@/content/company';
import { t, locales } from '@/lib/i18n';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const meta = {
  az: {
    title: 'Haqqımızda',
    description:
      'Smart System — Bakıda smart ev avtomatlaşdırması, təhlükəsizlik sistemləri, IT infrastruktur və proqram təminatı üzrə mühəndislik şirkəti. İş prinsipimiz və öhdəliklərimiz.',
  },
  ru: {
    title: 'О нас',
    description:
      'Smart System — инженерная компания в Баку: автоматизация умного дома, системы безопасности, ИТ-инфраструктура и разработка ПО. Наши принципы работы и обязательства.',
  },
  en: {
    title: 'About us',
    description:
      'Smart System — an engineering company in Baku working across smart home automation, security systems, IT infrastructure and software. Our principles and commitments.',
  },
};

export function generateMetadata({ params }) {
  const m = meta[params.locale] || meta.az;
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `/${params.locale}/about`,
      languages: { az: '/az/about', ru: '/ru/about', en: '/en/about' },
    },
  };
}

export default function AboutPage({ params }) {
  const locale = params.locale;

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={t(ui.nav.about, locale)}
        title={t(aboutStory.title, locale)}
        crumbs={[{ label: t(ui.nav.about, locale) }]}
      />

      {/* Hekayə */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="prose-az">
                {aboutStory.paragraphs.map((p, i) => (
                  <Reveal key={i} delay={i * 60}>
                    <p>{t(p, locale)}</p>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={120}>
                <div className="rounded-2xl border border-ink-200 bg-ink-50 p-7">
                  <h2 className="text-base font-semibold uppercase tracking-wide text-ink-950">
                    {t(ui.common.promisesTitle, locale)}
                  </h2>
                  <ul className="mt-5 space-y-4">
                    {certifications.map((c, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-ink-700">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                          <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {t(c, locale)}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Dəyərlər */}
      <section className="bg-ink-50 py-16 sm:py-20">
        <div className="container-x">
          <div className="grid gap-5 md:grid-cols-3">
            {aboutStory.values.map((v, i) => (
              <Reveal key={i} delay={i * 70}>
                <div className="card h-full">
                  <h3 className="text-lg font-semibold text-ink-950">{t(v.title, locale)}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-600">{t(v.desc, locale)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Üstünlüklər */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-x">
          <SectionHead
            eyebrow={t(ui.sections.whyTitle, locale)}
            title={t(ui.sections.whyLead, locale)}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((a, i) => (
              <Reveal key={i} delay={(i % 3) * 70}>
                <div className="card-hover h-full">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon name={a.icon} />
                  </span>
                  <h3 className="mt-4 text-base font-semibold leading-snug text-ink-950">
                    {t(a.title, locale)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{t(a.desc, locale)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Proses */}
      <section className="bg-ink-950 py-16 sm:py-24">
        <div className="container-x">
          <SectionHead
            eyebrow={t(ui.common.process, locale)}
            title={t(ui.sections.processTitle, locale)}
            lead={t(ui.sections.processLead, locale)}
            light
          />
          <div className="mt-12 space-y-px overflow-hidden rounded-3xl border border-white/10 bg-white/10">
            {process.map((step, i) => (
              <Reveal key={step.step} delay={i * 50}>
                <div className="grid gap-4 bg-ink-950 p-7 sm:grid-cols-12 sm:items-start">
                  <div className="sm:col-span-2">
                    <span className="text-3xl font-bold text-brand-500">{step.step}</span>
                  </div>
                  <div className="sm:col-span-7">
                    <h3 className="text-base font-semibold text-white">{t(step.title, locale)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-400">{t(step.desc, locale)}</p>
                  </div>
                  <div className="sm:col-span-3 sm:text-right">
                    <span className="inline-block rounded-full border border-white/10 px-3 py-1 text-xs text-ink-400">
                      {t(step.duration, locale)}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Komanda — yalnız real üzvlər əlavə olunanda görünür */}
      {team.length > 0 && (
        <section className="bg-white py-16 sm:py-24">
          <div className="container-x">
            <SectionHead
              eyebrow={t({ az: 'Komanda', ru: 'Команда', en: 'Team' }, locale)}
              title={t(
                { az: 'İşi görən adamlar', ru: 'Люди, которые делают работу', en: 'The people doing the work' },
                locale
              )}
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((m, i) => (
                <Reveal key={i} delay={i * 60}>
                  <div className="card h-full text-center">
                    <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-600 text-lg font-bold text-white">
                      {m.initials}
                    </span>
                    <h3 className="mt-4 font-semibold text-ink-950">{m.name}</h3>
                    <p className="mt-1 text-sm font-medium text-brand-700">{t(m.role, locale)}</p>
                    <p className="mt-2 text-xs leading-relaxed text-ink-500">{t(m.focus, locale)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Söz verdiklərimiz */}
      <section className="bg-ink-50 py-16 sm:py-20">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((p, i) => (
            <Reveal key={i} delay={i * 60}>
              <div className="h-full rounded-2xl bg-white p-6 shadow-card">
                <Icon name={p.icon} className="h-6 w-6 text-brand-600" />
                <h3 className="mt-3 text-sm font-semibold text-ink-950">{t(p.title, locale)}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-600">{t(p.desc, locale)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand locale={locale} />
    </>
  );
}
