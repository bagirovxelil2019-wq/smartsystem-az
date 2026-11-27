import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { ui } from '@/content/ui';
import { services, serviceGroups } from '@/content/services';
import { t, locales } from '@/lib/i18n';
import { paths } from '@/lib/routes';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const meta = {
  az: {
    title: 'Xidmətlər',
    description:
      'Smart ev avtomatlaşdırması, bina avtomatlaşdırması (BMS), video nəzarət, giriş nəzarəti, yanğın siqnalizasiyası, şəbəkə infrastrukturu, proqram təminatı və texniki dəstək.',
  },
  ru: {
    title: 'Услуги',
    description:
      'Автоматизация умного дома, BMS, видеонаблюдение, СКУД, пожарная сигнализация, сетевая инфраструктура, разработка ПО и техническая поддержка.',
  },
  en: {
    title: 'Services',
    description:
      'Smart home automation, building management (BMS), video surveillance, access control, fire alarms, network infrastructure, software development and technical support.',
  },
};

export function generateMetadata({ params }) {
  const m = meta[params.locale] || meta.az;
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `/${params.locale}/services`,
      languages: { az: '/az/services', ru: '/ru/services', en: '/en/services' },
    },
  };
}

export default function ServicesPage({ params }) {
  const locale = params.locale;

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={t(ui.nav.services, locale)}
        title={t(ui.sections.servicesTitle, locale)}
        lead={t(ui.sections.servicesLead, locale)}
        crumbs={[{ label: t(ui.nav.services, locale) }]}
      />

      {serviceGroups.map((group, gi) => {
        const items = services.filter((s) => s.group === group.id);
        if (items.length === 0) return null;

        return (
          <section key={group.id} className={gi % 2 === 0 ? 'bg-white py-14 sm:py-16' : 'bg-ink-50 py-14 sm:py-16'}>
            <div className="container-x">
              <Reveal>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-ink-200 pb-5">
                  <h2 className="text-2xl font-bold tracking-tight text-ink-950">{t(group.title, locale)}</h2>
                  <p className="text-sm text-ink-500">{t(group.desc, locale)}</p>
                </div>
              </Reveal>

              <div className="mt-8 grid gap-5 lg:grid-cols-2">
                {items.map((s, i) => (
                  <Reveal key={s.slug} delay={i * 70}>
                    <Link
                      href={paths.service(locale, s.slug)}
                      className="group flex h-full flex-col rounded-2xl border border-ink-200 bg-white p-7 transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-lift"
                    >
                      <div className="flex items-start gap-4">
                        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-card">
                          <Icon name={s.icon} className="h-6 w-6" />
                        </span>
                        <div>
                          <h3 className="text-lg font-semibold leading-snug text-ink-950 group-hover:text-brand-700">
                            {t(s.title, locale)}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-ink-600">{t(s.short, locale)}</p>
                        </div>
                      </div>

                      <ul className="mt-5 space-y-1.5 border-t border-ink-100 pt-5">
                        {s.features.slice(0, 3).map((f, fi) => (
                          <li key={fi} className="flex items-start gap-2 text-xs leading-relaxed text-ink-600">
                            <Icon name="check" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" strokeWidth={2.6} />
                            {t(f, locale)}
                          </li>
                        ))}
                      </ul>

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
        );
      })}

      <CtaBand locale={locale} />
    </>
  );
}
