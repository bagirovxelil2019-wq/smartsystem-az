import Link from 'next/link';
import Icon from './Icon';
import Reveal from './Reveal';
import { ui } from '@/content/ui';
import { site } from '@/content/site';
import { t } from '@/lib/i18n';
import { paths } from '@/lib/routes';

export default function CtaBand({ locale }) {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-16 sm:py-20">
      <div className="absolute inset-0 bg-grid-dark [background-size:48px_48px] opacity-60" aria-hidden="true" />
      <div
        className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-600/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-brand-700/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="h2 !text-white">{t(ui.sections.ctaTitle, locale)}</h2>
            <p className="lead mx-auto mt-4 max-w-2xl !text-ink-300">
              {t(ui.sections.ctaLead, locale)}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href={paths.contact(locale)} className="btn-primary btn-lg w-full sm:w-auto">
                {t(ui.cta.primary, locale)}
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lg inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 text-base font-semibold text-white transition hover:bg-white/10 sm:w-auto"
              >
                <Icon name="whatsapp" className="h-4 w-4" />
                WhatsApp
              </a>
            </div>

            <p className="mt-5 text-sm text-ink-400">
              <a href={`tel:${site.phoneHref}`} className="font-semibold text-white hover:text-brand-300">
                {site.phone}
              </a>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
