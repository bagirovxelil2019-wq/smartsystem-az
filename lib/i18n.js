export const locales = ['az', 'ru', 'en'];
export const defaultLocale = 'az';

export const localeNames = {
  az: 'AZ',
  ru: 'RU',
  en: 'EN',
};

export const localeFullNames = {
  az: 'Azərbaycan',
  ru: 'Русский',
  en: 'English',
};

export const htmlLang = {
  az: 'az-AZ',
  ru: 'ru-RU',
  en: 'en-US',
};

// t(obj, locale) — kontent obyektlərindən doğru dili çıxarır.
// Tərcümə yoxdursa AZ-ya qayıdır, səhifə heç vaxt boş qalmır.
export function t(value, locale) {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string') return value;
  return value[locale] ?? value[defaultLocale] ?? '';
}

export function isLocale(value) {
  return locales.includes(value);
}
