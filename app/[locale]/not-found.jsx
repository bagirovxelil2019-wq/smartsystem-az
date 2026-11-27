import Link from 'next/link';
import Icon from '@/components/Icon';
import { paths } from '@/lib/routes';

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center bg-white py-20">
      <div className="container-x text-center">
        <p className="text-7xl font-bold text-brand-600">404</p>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-ink-950 sm:text-3xl">
          Səhifə tapılmadı · Страница не найдена · Page not found
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-ink-600">
          Axtardığınız səhifə silinib və ya ünvan səhv yazılıb.
          <br />
          Запрошенная страница удалена или адрес указан неверно.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href={paths.home('az')} className="btn-primary">
            Ana səhifə
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
          <Link href={paths.services('az')} className="btn-outline">
            Xidmətlər
          </Link>
          <Link href={paths.contact('az')} className="btn-outline">
            Əlaqə
          </Link>
        </div>
      </div>
    </section>
  );
}
