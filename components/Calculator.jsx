'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Icon from './Icon';
import { ui } from '@/content/ui';
import { calcSystems, calcPropertyTypes, calcTiers } from '@/content/pricing';
import { t } from '@/lib/i18n';
import { paths } from '@/lib/routes';
import { site } from '@/content/site';

// Hesablama tamamilə brauzerdə aparılır — heç bir məlumat serverə getmir.
export default function Calculator({ locale }) {
  const [propertyType, setPropertyType] = useState(calcPropertyTypes[0].id);
  const [area, setArea] = useState(calcPropertyTypes[0].defaultArea);
  const [systems, setSystems] = useState(['cctv']);
  const [tier, setTier] = useState('base');

  const property = calcPropertyTypes.find((p) => p.id === propertyType);
  const tierObj = calcTiers.find((x) => x.id === tier);

  const onPropertyChange = (id) => {
    setPropertyType(id);
    const p = calcPropertyTypes.find((x) => x.id === id);
    if (p) setArea(p.defaultArea);
  };

  const toggleSystem = (id) =>
    setSystems((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]));

  const estimate = useMemo(() => {
    if (systems.length === 0) return null;
    const safeArea = Math.max(20, Math.min(Number(area) || 0, 20000));

    const raw = systems.reduce((sum, id) => {
      const s = calcSystems.find((x) => x.id === id);
      if (!s) return sum;
      return sum + s.base + s.perSqm * safeArea;
    }, 0);

    const total = raw * (property?.factor || 1) * (tierObj?.factor || 1);
    // ±25% aralıq — dəqiq rəqəm vermək dürüst olmazdı
    return { low: Math.round((total * 0.8) / 50) * 50, high: Math.round((total * 1.25) / 50) * 50 };
  }, [area, systems, property, tierObj]);

  const fmt = (n) => new Intl.NumberFormat('az-AZ').format(n);

  const waText = () => {
    const sysNames = systems
      .map((id) => t(calcSystems.find((s) => s.id === id)?.label, locale))
      .join(', ');
    return encodeURIComponent(
      [
        t({ az: 'Saytdakı kalkulyatordan hesablama:', ru: 'Расчёт из калькулятора на сайте:', en: 'Estimate from the website calculator:' }, locale),
        `${t(ui.calculator.propertyType, locale)}: ${t(property?.label, locale)}`,
        `${t(ui.calculator.area, locale)}: ${area}`,
        `${t(ui.calculator.systems, locale)}: ${sysNames}`,
        `${t(ui.calculator.tier, locale)}: ${t(tierObj?.label, locale)}`,
        estimate ? `${t(ui.calculator.estimate, locale)}: ${fmt(estimate.low)}–${fmt(estimate.high)} AZN` : '',
      ].join('\n')
    );
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Parametrlər */}
      <div className="space-y-7 lg:col-span-7">
        {/* Obyekt tipi */}
        <div>
          <label className="mb-3 block text-sm font-semibold text-ink-950">
            {t(ui.calculator.propertyType, locale)}
          </label>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {calcPropertyTypes.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onPropertyChange(p.id)}
                className={`rounded-xl border px-3 py-3 text-sm font-medium transition ${
                  propertyType === p.id
                    ? 'border-brand-600 bg-brand-50 text-brand-800'
                    : 'border-ink-200 text-ink-700 hover:border-ink-300'
                }`}
              >
                {t(p.label, locale)}
              </button>
            ))}
          </div>
        </div>

        {/* Sahə */}
        <div>
          <div className="mb-3 flex items-baseline justify-between">
            <label htmlFor="area" className="text-sm font-semibold text-ink-950">
              {t(ui.calculator.area, locale)}
            </label>
            <span className="text-lg font-bold text-brand-700">{fmt(area)} m²</span>
          </div>
          <input
            id="area"
            type="range"
            min={20}
            max={3000}
            step={10}
            value={area}
            onChange={(e) => setArea(Number(e.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-ink-200 accent-brand-600"
          />
          <div className="mt-2 flex justify-between text-xs text-ink-400">
            <span>20 m²</span>
            <span>3000 m²</span>
          </div>
        </div>

        {/* Sistemlər */}
        <div>
          <label className="mb-3 block text-sm font-semibold text-ink-950">
            {t(ui.calculator.systems, locale)}
          </label>
          <div className="space-y-2.5">
            {calcSystems.map((s) => {
              const active = systems.includes(s.id);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => toggleSystem(s.id)}
                  aria-pressed={active}
                  className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition ${
                    active
                      ? 'border-brand-600 bg-brand-50'
                      : 'border-ink-200 hover:border-ink-300'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                      active ? 'border-brand-600 bg-brand-600 text-white' : 'border-ink-300'
                    }`}
                  >
                    {active && <Icon name="check" className="h-3 w-3" strokeWidth={3.2} />}
                  </span>
                  <span className={`text-sm font-medium ${active ? 'text-brand-900' : 'text-ink-700'}`}>
                    {t(s.label, locale)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Səviyyə */}
        <div>
          <label className="mb-3 block text-sm font-semibold text-ink-950">
            {t(ui.calculator.tier, locale)}
          </label>
          <div className="grid gap-2.5 sm:grid-cols-3">
            {calcTiers.map((x) => (
              <button
                key={x.id}
                type="button"
                onClick={() => setTier(x.id)}
                className={`rounded-xl border p-4 text-left transition ${
                  tier === x.id
                    ? 'border-brand-600 bg-brand-50'
                    : 'border-ink-200 hover:border-ink-300'
                }`}
              >
                <span className={`block text-sm font-semibold ${tier === x.id ? 'text-brand-800' : 'text-ink-900'}`}>
                  {t(x.label, locale)}
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-ink-500">{t(x.note, locale)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Nəticə */}
      <div className="lg:col-span-5">
        <div className="sticky top-24 overflow-hidden rounded-3xl border border-ink-200 bg-ink-950 p-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-400">
            {t(ui.calculator.estimate, locale)}
          </p>

          {estimate ? (
            <>
              <p className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
                {fmt(estimate.low)}
                <span className="mx-1.5 text-ink-500">–</span>
                {fmt(estimate.high)}
                <span className="ml-2 text-lg font-semibold text-ink-400">AZN</span>
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm">
                <Row label={t(ui.calculator.propertyType, locale)} value={t(property?.label, locale)} />
                <Row label={t(ui.calculator.area, locale)} value={`${fmt(area)} m²`} />
                <Row label={t(ui.calculator.tier, locale)} value={t(tierObj?.label, locale)} />
                <Row
                  label={t(ui.calculator.systems, locale)}
                  value={String(systems.length)}
                />
              </ul>

              <div className="mt-6 space-y-2.5">
                <Link href={paths.contact(locale)} className="btn-primary w-full">
                  {t(ui.calculator.sendEstimate, locale)}
                </Link>
                <a
                  href={`https://wa.me/${site.whatsapp}?text=${waText()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <Icon name="whatsapp" className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </>
          ) : (
            <p className="mt-4 text-sm text-ink-400">{t(ui.calculator.pickSystem, locale)}</p>
          )}

          <p className="mt-6 flex items-start gap-2 border-t border-white/10 pt-5 text-xs leading-relaxed text-ink-500">
            <Icon name="warning" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            {t(ui.calculator.disclaimer, locale)}
          </p>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <li className="flex items-center justify-between gap-4">
      <span className="text-ink-400">{label}</span>
      <span className="font-medium text-white">{value}</span>
    </li>
  );
}
