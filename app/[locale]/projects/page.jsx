import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { ui } from '@/content/ui';
import { projects } from '@/content/projects';
import { getService } from '@/content/services';
import { t, locales } from '@/lib/i18n';
import { paths } from '@/lib/routes';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const meta = {
  az: {
    title: 'Obyekt ssenariləri',
    description:
      'Mənzil, həyət evi, ofis, mağaza, anbar və klinikada smart və təhlükəsizlik sistemlərinin necə qurulduğu — iş həcmi, tipik çətinliklər və nəticə.',
  },
  ru: {
    title: 'Сценарии по объектам',
    description:
      'Как строятся умные системы и системы безопасности в квартире, доме, офисе, магазине, на складе и в клинике — объём работ, типичные сложности и результат.',
  },
  en: {
    title: 'Site scenarios',
    description:
      'How smart and security systems are built in an apartment, house, office, shop, warehouse and clinic — scope, typical difficulties and outcome.',
  },
};

export function generateMetadata({ params }) {
  const m = meta[params.locale] || meta.az;
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `/${params.locale}/projects`,
      languages: { az: '/az/projects', ru: '/ru/projects', en: '/en/projects' },
    },
  };
}

export default function ProjectsPage({ params }) {
  const locale = params.locale;
  const hasReal = projects.some((p) => p.real);

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={t(ui.nav.projects, locale)}
        title={t(ui.sections.projectsTitle, locale)}
        lead={t(ui.sections.projectsLead, locale)}
        crumbs={[{ label: t(ui.nav.projects, locale) }]}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="container-x">
          {!hasReal && (
            <Reveal>
              <div className="mb-10 flex items-start gap-3 rounded-2xl border border-ink-200 bg-ink-50 p-5">
                <Icon name="target" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                <p className="text-sm leading-relaxed text-ink-700">
                  {t(
                    {
                      az: 'Aşağıdakılar hazır layihə siyahısı deyil, obyekt tipinə görə iş ssenariləridir. Öz obyektinizə ən yaxın olanı açın — orada işin həcmi, tipik çətinliklər və nəticədə nə alacağınız yazılıb.',
                      ru: 'Ниже не список готовых проектов, а сценарии работ по типу объекта. Откройте ближайший к вашему — там указаны объём работ, типичные сложности и что вы получите в результате.',
                      en: 'Below is not a list of completed projects but working scenarios by property type. Open the one closest to yours — it sets out the scope, the typical difficulties and what you end up with.',
                    },
                    locale
                  )}
                </p>
              </div>
            </Reveal>
          )}

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 70}>
                <Link href={paths.project(locale, p.slug)} className="card-hover group flex h-full flex-col">
                  <div className="flex items-center justify-between gap-3">
                    <span className="eyebrow">{t(p.sector, locale)}</span>
                    <span className="text-xs text-ink-500">{t(p.size, locale)}</span>
                  </div>

                  <h2 className="mt-4 text-lg font-semibold leading-snug text-ink-950 group-hover:text-brand-700">
                    {t(p.title, locale)}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{t(p.scope, locale)}</p>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-ink-100 pt-4">
                    {p.services.map((slug) => {
                      const s = getService(slug);
                      if (!s) return null;
                      return (
                        <span
                          key={slug}
                          className="rounded-md bg-ink-100 px-2 py-1 text-[11px] font-medium text-ink-600"
                        >
                          {t(s.title, locale)}
                        </span>
                      );
                    })}
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand locale={locale} />
    </>
  );
}
