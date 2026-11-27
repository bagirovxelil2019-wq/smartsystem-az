'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import Icon from './Icon';
import { ui } from '@/content/ui';
import { site } from '@/content/site';
import { t, locales, localeNames } from '@/lib/i18n';
import { mainNav, paths } from '@/lib/routes';

export default function Header({ locale }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Səhifə dəyişəndə mobil menyu bağlanır
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Menyu açıqdırsa arxa fon sürüşməsin
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Dil dəyişdirəndə eyni səhifədə qalır: /az/services → /ru/services
  const swapLocale = (next) => {
    const rest = pathname.split('/').slice(2).join('/');
    return `/${next}${rest ? `/${rest}` : ''}`;
  };

  const isActive = (href) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {/* Üst zolaq — əlaqə */}
      <div className="hidden bg-ink-950 text-white lg:block">
        <div className="container-x flex h-10 items-center justify-between text-xs">
          <p className="flex items-center gap-2 text-ink-300">
            <Icon name="shield" className="h-3.5 w-3.5 text-brand-400" />
            {t(ui.footer.emergency, locale)}
          </p>
          <div className="flex items-center gap-5">
            <a href={`tel:${site.phoneHref}`} className="flex items-center gap-1.5 font-medium transition hover:text-brand-300">
              <Icon name="phone" className="h-3.5 w-3.5" />
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 text-ink-300 transition hover:text-white">
              <Icon name="mail" className="h-3.5 w-3.5" />
              {site.email}
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? 'border-ink-200/80 bg-white/90 shadow-card backdrop-blur-xl'
            : 'border-transparent bg-white'
        }`}
      >
        <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          <Link href={paths.home(locale)} aria-label="Smart System">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main">
            {mainNav.map((item) => {
              const href = item.path(locale);
              return (
                <Link
                  key={item.key}
                  href={href}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive(href)
                      ? 'bg-brand-50 text-brand-700'
                      : 'text-ink-700 hover:bg-ink-100 hover:text-ink-950'
                  }`}
                >
                  {t(ui.nav[item.key], locale)}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {/* Dil seçimi */}
            <div className="hidden items-center rounded-lg border border-ink-200 p-0.5 sm:flex">
              {locales.map((l) => (
                <Link
                  key={l}
                  href={swapLocale(l)}
                  hrefLang={l}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-bold transition ${
                    l === locale ? 'bg-brand-600 text-white' : 'text-ink-500 hover:text-ink-900'
                  }`}
                >
                  {localeNames[l]}
                </Link>
              ))}
            </div>

            <Link href={paths.contact(locale)} className="btn-primary hidden lg:inline-flex">
              {t(ui.cta.getQuote, locale)}
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ink-200 text-ink-800 xl:hidden"
              aria-expanded={open}
              aria-label="Menu"
            >
              <Icon name={open ? 'close' : 'menu'} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobil menyu */}
      {open && (
        <div className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-white xl:hidden">
          <div className="container-x py-6">
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {mainNav.map((item) => {
                const href = item.path(locale);
                return (
                  <Link
                    key={item.key}
                    href={href}
                    className={`rounded-xl px-4 py-3.5 text-base font-semibold transition ${
                      isActive(href) ? 'bg-brand-50 text-brand-700' : 'text-ink-800 hover:bg-ink-100'
                    }`}
                  >
                    {t(ui.nav[item.key], locale)}
                  </Link>
                );
              })}
              <Link href={paths.calculator(locale)} className="rounded-xl px-4 py-3.5 text-base font-semibold text-ink-800 hover:bg-ink-100">
                {t(ui.nav.calculator, locale)}
              </Link>
              <Link href={paths.faq(locale)} className="rounded-xl px-4 py-3.5 text-base font-semibold text-ink-800 hover:bg-ink-100">
                {t(ui.nav.faq, locale)}
              </Link>
              <Link href={paths.careers(locale)} className="rounded-xl px-4 py-3.5 text-base font-semibold text-ink-800 hover:bg-ink-100">
                {t(ui.nav.careers, locale)}
              </Link>
            </nav>

            <div className="mt-6 flex items-center gap-1 rounded-xl border border-ink-200 p-1">
              {locales.map((l) => (
                <Link
                  key={l}
                  href={swapLocale(l)}
                  className={`flex-1 rounded-lg py-2.5 text-center text-sm font-bold transition ${
                    l === locale ? 'bg-brand-600 text-white' : 'text-ink-600'
                  }`}
                >
                  {localeNames[l]}
                </Link>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <a href={`tel:${site.phoneHref}`} className="btn-primary btn-lg">
                <Icon name="phone" className="h-4 w-4" />
                {site.phone}
              </a>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline btn-lg"
              >
                <Icon name="whatsapp" className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
