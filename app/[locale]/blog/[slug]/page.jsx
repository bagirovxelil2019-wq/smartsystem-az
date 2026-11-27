import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import ContactForm from '@/components/ContactForm';
import { ui } from '@/content/ui';
import { posts, getPost, relatedPosts, categories } from '@/content/posts';
import { t, locales } from '@/lib/i18n';
import { paths } from '@/lib/routes';
import { site } from '@/content/site';

export function generateStaticParams() {
  return locales.flatMap((locale) => posts.map((p) => ({ locale, slug: p.slug })));
}

export function generateMetadata({ params }) {
  const p = getPost(params.slug);
  if (!p) return {};
  return {
    title: t(p.title, params.locale),
    description: t(p.excerpt, params.locale).slice(0, 158),
    alternates: {
      canonical: `/${params.locale}/blog/${p.slug}`,
      languages: {
        az: `/az/blog/${p.slug}`,
        ru: `/ru/blog/${p.slug}`,
        en: `/en/blog/${p.slug}`,
      },
    },
    openGraph: {
      type: 'article',
      publishedTime: p.date,
      title: t(p.title, params.locale),
      description: t(p.excerpt, params.locale),
    },
  };
}

export default function PostPage({ params }) {
  const { locale, slug } = params;
  const post = getPost(slug);
  if (!post) notFound();

  const category = categories.find((c) => c.id === post.category);
  const related = relatedPosts(slug, post.category);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: t(post.title, locale),
    description: t(post.excerpt, locale),
    datePublished: post.date,
    author: { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/${locale}/blog/${slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        locale={locale}
        eyebrow={t(category?.title, locale)}
        title={t(post.title, locale)}
        crumbs={[
          { label: t(ui.nav.blog, locale), href: paths.blog(locale) },
          { label: t(category?.title, locale) },
        ]}
      />

      <section className="bg-white py-12 sm:py-16">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <article className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 border-b border-ink-200 pb-6 text-sm text-ink-500">
              <time dateTime={post.date}>{post.date}</time>
              <span>·</span>
              <span>
                {post.readingTime} {t(ui.common.readingTime, locale)}
              </span>
            </div>

            <div className="prose-az mt-8">
              {post.body.map((block, i) => {
                if (block.h2) {
                  return <h2 key={i}>{t(block.h2, locale)}</h2>;
                }
                if (block.p) {
                  return <p key={i}>{t(block.p, locale)}</p>;
                }
                if (block.quote) {
                  return (
                    <blockquote
                      key={i}
                      className="my-7 rounded-2xl border-l-4 border-brand-600 bg-brand-50 p-5 text-[15px] font-medium leading-relaxed text-ink-800"
                    >
                      {t(block.quote, locale)}
                    </blockquote>
                  );
                }
                if (block.ul) {
                  const items = block.ul[locale] || block.ul.az || [];
                  return (
                    <ul key={i}>
                      {items.map((item, li) => (
                        <li key={li} className="flex items-start gap-2.5">
                          <Icon
                            name="check"
                            className="mt-1 h-4 w-4 shrink-0 text-brand-600"
                            strokeWidth={2.6}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }
                return null;
              })}
            </div>

            {/* Oxşar yazılar */}
            {related.length > 0 && (
              <div className="mt-14 border-t border-ink-200 pt-9">
                <h2 className="text-lg font-bold text-ink-950">{t(ui.common.related, locale)}</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {related.map((r) => (
                    <Link
                      key={r.slug}
                      href={paths.post(locale, r.slug)}
                      className="group rounded-xl border border-ink-200 p-4 transition hover:border-brand-300 hover:bg-brand-50"
                    >
                      <p className="text-xs text-ink-500">{r.date}</p>
                      <p className="mt-1.5 text-sm font-semibold leading-snug text-ink-950 group-hover:text-brand-700">
                        {t(r.title, locale)}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </article>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-5">
              <div className="rounded-2xl bg-ink-950 p-6">
                <h3 className="text-base font-semibold text-white">
                  {t(ui.sections.ctaTitle, locale)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-400">
                  {t(ui.sections.ctaLead, locale)}
                </p>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="mt-4 block text-lg font-bold text-white transition hover:text-brand-300"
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

              <div className="rounded-2xl border border-ink-200 bg-white p-6 shadow-card">
                <h3 className="text-base font-semibold text-ink-950">{t(ui.cta.getQuote, locale)}</h3>
                <div className="mt-4">
                  <ContactForm locale={locale} compact />
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand locale={locale} />
    </>
  );
}
