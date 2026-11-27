'use client';

import { useState } from 'react';
import Icon from './Icon';
import { ui } from '@/content/ui';
import { site } from '@/content/site';
import { services } from '@/content/services';
import { t } from '@/lib/i18n';

export default function ContactForm({ locale, defaultService = '', compact = false }) {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: defaultService,
    message: '',
  });

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const buildText = () => {
    const serviceTitle = services.find((s) => s.slug === form.service);
    return [
      `Ad: ${form.name}`,
      `Telefon: ${form.phone}`,
      form.email ? `E-poçt: ${form.email}` : null,
      serviceTitle ? `Xidmət: ${t(serviceTitle.title, 'az')}` : null,
      form.message ? `Mesaj: ${form.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;

    // Endpoint varsa e-poçta göndərilir, yoxdursa WhatsApp açılır.
    if (site.formEndpoint) {
      setStatus('sending');
      try {
        const res = await fetch(site.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...form, page: typeof window !== 'undefined' ? window.location.href : '' }),
        });
        setStatus(res.ok ? 'sent' : 'error');
        if (res.ok) setForm({ name: '', phone: '', email: '', service: defaultService, message: '' });
      } catch {
        setStatus('error');
      }
      return;
    }

    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(buildText())}`;
    window.open(url, '_blank', 'noopener');
    setStatus('sent');
  };

  if (status === 'sent') {
    return (
      <div className="rounded-2xl border border-brand-200 bg-brand-50 p-8 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-white">
          <Icon name="check" className="h-6 w-6" />
        </span>
        <p className="mt-4 font-semibold text-ink-950">{t(ui.form.success, locale)}</p>
        <button type="button" onClick={() => setStatus('idle')} className="btn-ghost mt-4 text-sm">
          {t(ui.cta.back, locale)}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className={compact ? 'space-y-4' : 'grid gap-4 sm:grid-cols-2'}>
        <Field label={t(ui.form.name, locale)} required>
          <input
            type="text"
            required
            value={form.name}
            onChange={set('name')}
            className={inputClass}
            autoComplete="name"
          />
        </Field>
        <Field label={t(ui.form.phone, locale)} required>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={set('phone')}
            placeholder="+994 __ ___ __ __"
            className={inputClass}
            autoComplete="tel"
          />
        </Field>
      </div>

      {!compact && (
        <Field label={t(ui.form.email, locale)}>
          <input
            type="email"
            value={form.email}
            onChange={set('email')}
            className={inputClass}
            autoComplete="email"
          />
        </Field>
      )}

      <Field label={t(ui.form.serviceSelect, locale)}>
        <select value={form.service} onChange={set('service')} className={inputClass}>
          <option value="">—</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {t(s.title, locale)}
            </option>
          ))}
        </select>
      </Field>

      <Field label={t(ui.form.message, locale)}>
        <textarea
          rows={compact ? 3 : 4}
          value={form.message}
          onChange={set('message')}
          placeholder={t(ui.form.messagePlaceholder, locale)}
          className={`${inputClass} resize-none`}
        />
      </Field>

      <button type="submit" disabled={status === 'sending'} className="btn-primary btn-lg w-full">
        {status === 'sending' ? t(ui.form.sending, locale) : t(ui.cta.send, locale)}
        <Icon name="arrowRight" className="h-4 w-4" />
      </button>

      {status === 'error' && (
        <p className="flex items-start gap-2 text-sm text-brand-700">
          <Icon name="warning" className="mt-0.5 h-4 w-4 shrink-0" />
          {t(ui.form.error, locale)}
        </p>
      )}

      <p className="text-xs leading-relaxed text-ink-500">{t(ui.form.consent, locale)}</p>
    </form>
  );
}

const inputClass =
  'w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-900 outline-none transition placeholder:text-ink-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20';

function Field({ label, children, required }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-500">
        {label}
        {required && <span className="ml-0.5 text-brand-600">*</span>}
      </span>
      {children}
    </label>
  );
}
