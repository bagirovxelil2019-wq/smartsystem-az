import { NextResponse } from 'next/server';
import { locales, defaultLocale } from './lib/i18n';

// Dil prefiksi olmayan bütün ünvanları dil prefiksinə yönəldir:
//   /            → /az
//   /services    → /az/services
// Brauzerin dil seçimi nəzərə alınır (Accept-Language), tapılmasa AZ.
export function middleware(request) {
  const { pathname } = request.nextUrl;

  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)
  );
  if (hasLocale) return NextResponse.next();

  const accept = request.headers.get('accept-language') || '';
  const preferred =
    locales.find((l) => accept.toLowerCase().startsWith(l)) || defaultLocale;

  const url = request.nextUrl.clone();
  url.pathname = `/${preferred}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Statik fayllar, şəkillər və xüsusi fayllar yönləndirmədən kənarda qalır
  matcher: [
    '/((?!_next|api|favicon.ico|robots.txt|sitemap.xml|logo.svg|images|projects|.*\\.[\\w]+$).*)',
  ],
};
