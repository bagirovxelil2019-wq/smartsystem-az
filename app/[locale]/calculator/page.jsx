import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import Calculator from '@/components/Calculator';
import { ui } from '@/content/ui';
import { t, locales } from '@/lib/i18n';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const meta = {
  az: {
    title: 'Büdcə kalkulyatoru',
    description:
      'Obyektin tipini, sahəsini və sistemləri seçib smart ev, video nəzarət və təhlükəsizlik sistemləri üçün təxmini büdcə aralığını dərhal görün.',
  },
  ru: {
    title: 'Калькулятор бюджета',
    description:
      'Выберите тип объекта, площадь и системы — и сразу увидите примерный диапазон бюджета на умный дом, видеонаблюдение и безопасность.',
  },
  en: {
    title: 'Budget calculator',
    description:
      'Choose your property type, area and systems to see an indicative budget range for smart home, video surveillance and security systems.',
  },
};

export function generateMetadata({ params }) {
  const m = meta[params.locale] || meta.az;
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `/${params.locale}/calculator`,
      languages: { az: '/az/calculator', ru: '/ru/calculator', en: '/en/calculator' },
    },
  };
}

export default function CalculatorPage({ params }) {
  const locale = params.locale;

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={t(ui.nav.calculator, locale)}
        title={t(ui.calculator.title, locale)}
        lead={t(ui.calculator.lead, locale)}
        crumbs={[{ label: t(ui.nav.calculator, locale) }]}
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="container-x">
          <Calculator locale={locale} />
        </div>
      </section>

      <CtaBand locale={locale} />
    </>
  );
}
