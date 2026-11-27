import Link from 'next/link';
import Icon from './Icon';
import { paths } from '@/lib/routes';
import { ui } from '@/content/ui';
import { t } from '@/lib/i18n';

export default function PageHero({ locale, eyebrow, title, lead, crumbs = [] }) {
  return (
    <section className="relative overflow-hidden border-b border-ink-200 bg-ink-950">
      <div className="absolute inset-0 bg-grid-dark [background-size:48px_48px] opacity-40" aria-hidden="true" />
      <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-brand-600/20 blur-3xl" aria-hidden="true" />

      <div className="container-x relative py-12 sm:py-16">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-ink-400">
          <Link href={paths.home(locale)} className="transition hover:text-white">
            {t(ui.nav.home, locale)}
          </Link>
          {crumbs.map((c, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <span className="text-ink-600">/</span>
              {c.href ? (
                <Link href={c.href} className="transition hover:text-white">
                  {c.label}
                </Link>
              ) : (
                <span className="text-ink-300">{c.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="mt-6 max-w-3xl">
          {eyebrow && (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-300">
              {eyebrow}
            </span>
          )}
          <h1 className={`h1 !text-white ${eyebrow ? 'mt-4' : ''} !text-3xl sm:!text-4xl lg:!text-5xl`}>
            {title}
          </h1>
          {lead && <p className="lead mt-4 !text-ink-300">{lead}</p>}
        </div>
      </div>
    </section>
  );
}

export function BackLink({ href, label }) {
  return (
    <Link href={href} className="link-arrow mb-8 inline-flex flex-row-reverse">
      {label}
      <Icon name="arrowRight" className="h-4 w-4 rotate-180" />
    </Link>
  );
}
