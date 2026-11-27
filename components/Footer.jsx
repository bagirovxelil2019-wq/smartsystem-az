import Link from 'next/link';
import Logo from './Logo';
import Icon from './Icon';
import { ui } from '@/content/ui';
import { site, address, workHours } from '@/content/site';
import { services } from '@/content/services';
import { t } from '@/lib/i18n';
import { footerNav, paths } from '@/lib/routes';

const socialIcons = {
  instagram: 'spark',
  facebook: 'globe',
  linkedin: 'users',
  youtube: 'camera',
  tiktok: 'spark',
};

export default function Footer({ locale }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-200 bg-ink-950 text-ink-300">
      <div className="container-x py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-400">
              {t(ui.footer.tagline, locale)}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {Object.entries(site.social).map(([key, url]) => (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={key}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-ink-300 transition hover:border-brand-400 hover:text-white"
                >
                  <Icon name={socialIcons[key] || 'globe'} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t(ui.footer.servicesTitle, locale)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={paths.service(locale, s.slug)} className="transition hover:text-white">
                    {t(s.title, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t(ui.footer.navTitle, locale)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerNav.map((item) => (
                <li key={item.key}>
                  <Link href={item.path(locale)} className="transition hover:text-white">
                    {t(ui.nav[item.key], locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t(ui.footer.contactTitle, locale)}
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li>
                <a href={`tel:${site.phoneHref}`} className="flex items-start gap-2.5 transition hover:text-white">
                  <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                  <span>
                    {site.phone}
                    <br />
                    {site.mobile}
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-start gap-2.5 transition hover:text-white">
                  <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span>{t(address, locale)}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span>{t(workHours, locale)}</span>
              </li>
            </ul>

            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              <Icon name="whatsapp" className="h-4 w-4" />
              {t(ui.cta.whatsapp, locale)}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. {t(ui.footer.rights, locale)}
          </p>
          <p>{site.domain}</p>
        </div>
      </div>
    </footer>
  );
}
