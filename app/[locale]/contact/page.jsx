import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import { ui } from '@/content/ui';
import { site, address, workHours, mapEmbed } from '@/content/site';
import { process } from '@/content/company';
import { t, locales } from '@/lib/i18n';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const meta = {
  az: {
    title: 'Əlaqə',
    description:
      'Smart System ilə əlaqə: telefon, WhatsApp, e-poçt və ünvan. Obyektə baxış və yazılı texniki təklif ödənişsizdir.',
  },
  ru: {
    title: 'Контакты',
    description:
      'Связаться со Smart System: телефон, WhatsApp, e-mail и адрес. Осмотр объекта и письменное техническое предложение бесплатны.',
  },
  en: {
    title: 'Contact',
    description:
      'Get in touch with Smart System: phone, WhatsApp, email and address. The site visit and written technical proposal are free of charge.',
  },
};

export function generateMetadata({ params }) {
  const m = meta[params.locale] || meta.az;
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `/${params.locale}/contact`,
      languages: { az: '/az/contact', ru: '/ru/contact', en: '/en/contact' },
    },
  };
}

export default function ContactPage({ params }) {
  const locale = params.locale;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: site.name,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    address: { '@type': 'PostalAddress', streetAddress: t(address, locale), addressLocality: 'Baku', addressCountry: 'AZ' },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        locale={locale}
        eyebrow={t(ui.nav.contact, locale)}
        title={t(ui.sections.ctaTitle, locale)}
        lead={t(ui.sections.ctaLead, locale)}
        crumbs={[{ label: t(ui.nav.contact, locale) }]}
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          {/* Forma */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="rounded-3xl border border-ink-200 bg-white p-7 shadow-card sm:p-9">
                <h2 className="text-xl font-bold tracking-tight text-ink-950">
                  {t(ui.cta.getQuote, locale)}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {t(
                    {
                      az: 'Formanı doldurun — 1 iş günü ərzində zəng edib obyektə baxış vaxtını razılaşdıraq.',
                      ru: 'Заполните форму — в течение 1 рабочего дня перезвоним и согласуем время осмотра объекта.',
                      en: 'Fill in the form — we will call within one business day and arrange a site visit.',
                    },
                    locale
                  )}
                </p>
                <div className="mt-7">
                  <ContactForm locale={locale} />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Əlaqə məlumatları */}
          <div className="lg:col-span-5">
            <Reveal delay={80}>
              <div className="space-y-4">
                <ContactCard
                  icon="phone"
                  label={t(ui.cta.call, locale)}
                  value={site.phone}
                  sub={site.mobile}
                  href={`tel:${site.phoneHref}`}
                />
                <ContactCard
                  icon="whatsapp"
                  label="WhatsApp"
                  value={site.mobile}
                  sub={t(
                    { az: 'Ən sürətli cavab', ru: 'Самый быстрый ответ', en: 'Fastest response' },
                    locale
                  )}
                  href={`https://wa.me/${site.whatsapp}`}
                  external
                />
                <ContactCard
                  icon="mail"
                  label="E-mail"
                  value={site.email}
                  sub={site.salesEmail}
                  href={`mailto:${site.email}`}
                />
                <ContactCard
                  icon="pin"
                  label={t({ az: 'Ünvan', ru: 'Адрес', en: 'Address' }, locale)}
                  value={t(address, locale)}
                />
                <ContactCard
                  icon="clock"
                  label={t(ui.footer.workHours, locale)}
                  value={t(workHours, locale)}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Xəritə */}
      <section className="bg-ink-50 py-14 sm:py-16">
        <div className="container-x">
          <div className="overflow-hidden rounded-3xl border border-ink-200">
            <iframe
              src={mapEmbed}
              title="Smart System"
              width="100%"
              height="420"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Növbəti addımlar */}
      <section className="bg-white py-14 sm:py-16">
        <div className="container-x">
          <h2 className="h2">
            {t(
              { az: 'Müraciətdən sonra nə olur', ru: 'Что происходит после обращения', en: 'What happens after you get in touch' },
              locale
            )}
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {process.slice(0, 3).map((step, i) => (
              <Reveal key={step.step} delay={i * 70}>
                <div className="card h-full">
                  <span className="text-2xl font-bold text-brand-600">{step.step}</span>
                  <h3 className="mt-3 text-base font-semibold text-ink-950">{t(step.title, locale)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{t(step.desc, locale)}</p>
                  <p className="mt-3 text-xs font-medium text-ink-500">{t(step.duration, locale)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ContactCard({ icon, label, value, sub, href, external }) {
  const inner = (
    <div className="flex items-start gap-4 rounded-2xl border border-ink-200 bg-white p-5 transition hover:border-brand-300 hover:shadow-card">
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
        <Icon name={icon} />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">{label}</p>
        <p className="mt-1 break-words text-sm font-semibold text-ink-950">{value}</p>
        {sub && <p className="mt-0.5 break-words text-xs text-ink-500">{sub}</p>}
      </div>
    </div>
  );

  if (!href) return inner;

  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="block"
    >
      {inner}
    </a>
  );
}
