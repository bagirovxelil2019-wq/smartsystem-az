import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { ui } from '@/content/ui';
import { sortedPosts, categories } from '@/content/posts';
import { t, locales } from '@/lib/i18n';
import { paths } from '@/lib/routes';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const meta = {
  az: {
    title: 'Bilik bazası',
    description:
      'Smart ev, video nəzarət, şəbəkə infrastrukturu və biznes üçün texnologiya haqqında praktik yazılar — mühəndis təcrübəsi əsasında.',
  },
  ru: {
    title: 'База знаний',
    description:
      'Практические статьи об умном доме, видеонаблюдении, сетевой инфраструктуре и технологиях для бизнеса — на основе инженерного опыта.',
  },
  en: {
    title: 'Knowledge base',
    description:
      'Practical articles on smart homes, video surveillance, network infrastructure and technology for business — based on engineering experience.',
  },
};

export function generateMetadata({ params }) {
  const m = meta[params.locale] || meta.az;
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `/${params.locale}/blog`,
      languages: { az: '/az/blog', ru: '/ru/blog', en: '/en/blog' },
    },
  };
}

export default function BlogPage({ params }) {
  const locale = params.locale;
  const all = sortedPosts();
  const [featured, ...rest] = all;

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={t(ui.nav.blog, locale)}
        title={t(ui.sections.blogTitle, locale)}
        lead={t(ui.sections.blogLead, locale)}
        crumbs={[{ label: t(ui.nav.blog, locale) }]}
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="container-x">
          {/* Əsas yazı */}
          {featured && (
            <Reveal>
              <Link
                href={paths.post(locale, featured.slug)}
                className="group grid gap-8 rounded-3xl border border-ink-200 bg-ink-50 p-7 transition hover:border-brand-300 hover:shadow-lift sm:p-10 lg:grid-cols-12"
              >
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="rounded-full bg-brand-600 px-3 py-1 font-semibold text-white">
                      {t(categories.find((c) => c.id === featured.category)?.title, locale)}
                    </span>
                    <time dateTime={featured.date} className="text-ink-500">
                      {featured.date}
                    </time>
                    <span className="text-ink-400">·</span>
                    <span className="text-ink-500">
                      {featured.readingTime} {t(ui.common.readingTime, locale)}
                    </span>
                  </div>
                  <h2 className="h3 mt-4 group-hover:text-brand-700">{t(featured.title, locale)}</h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
                    {t(featured.excerpt, locale)}
                  </p>
                  <span className="link-arrow mt-6">
                    {t(ui.cta.more, locale)}
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </span>
                </div>
                <div className="hidden items-center justify-center lg:col-span-4 lg:flex">
                  <span className="flex h-28 w-28 items-center justify-center rounded-3xl bg-ink-950 text-brand-400">
                    <Icon name="doc" className="h-12 w-12" strokeWidth={1.3} />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}

          {/* Kateqoriyalar */}
          <div className="mt-10 flex flex-wrap gap-2">
            {categories.map((c) => (
              <span
                key={c.id}
                className="rounded-full border border-ink-200 px-3.5 py-1.5 text-xs font-medium text-ink-600"
              >
                {t(c.title, locale)}
              </span>
            ))}
          </div>

          {/* Digər yazılar */}
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 70}>
                <Link href={paths.post(locale, p.slug)} className="card-hover group flex h-full flex-col">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-ink-500">
                    <span className="font-semibold text-brand-700">
                      {t(categories.find((c) => c.id === p.category)?.title, locale)}
                    </span>
                    <span>·</span>
                    <time dateTime={p.date}>{p.date}</time>
                  </div>
                  <h2 className="mt-3 text-lg font-semibold leading-snug text-ink-950 group-hover:text-brand-700">
                    {t(p.title, locale)}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{t(p.excerpt, locale)}</p>
                  <span className="mt-5 flex items-center justify-between border-t border-ink-100 pt-4 text-xs text-ink-500">
                    {p.readingTime} {t(ui.common.readingTime, locale)}
                    <Icon name="arrowUpRight" className="h-4 w-4 text-brand-600" />
                  </span>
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
