import { site } from '@/content/site';
import { locales } from '@/lib/i18n';
import { services } from '@/content/services';
import { solutions } from '@/content/solutions';
import { projects } from '@/content/projects';
import { posts } from '@/content/posts';

// Google üçün avtomatik sitemap — yeni xidmət/yazı əlavə edəndə özü yenilənir.
export default function sitemap() {
  const staticPaths = [
    { path: '', priority: 1.0, freq: 'weekly' },
    { path: '/services', priority: 0.9, freq: 'monthly' },
    { path: '/solutions', priority: 0.8, freq: 'monthly' },
    { path: '/projects', priority: 0.7, freq: 'monthly' },
    { path: '/pricing', priority: 0.8, freq: 'monthly' },
    { path: '/calculator', priority: 0.7, freq: 'monthly' },
    { path: '/blog', priority: 0.8, freq: 'weekly' },
    { path: '/about', priority: 0.6, freq: 'yearly' },
    { path: '/faq', priority: 0.6, freq: 'monthly' },
    { path: '/careers', priority: 0.4, freq: 'monthly' },
    { path: '/contact', priority: 0.9, freq: 'yearly' },
  ];

  const entries = [];
  const now = new Date();

  for (const locale of locales) {
    for (const p of staticPaths) {
      entries.push({
        url: `${site.url}/${locale}${p.path}`,
        lastModified: now,
        changeFrequency: p.freq,
        priority: p.priority,
      });
    }
    for (const s of services) {
      entries.push({
        url: `${site.url}/${locale}/services/${s.slug}`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.8,
      });
    }
    for (const s of solutions) {
      entries.push({
        url: `${site.url}/${locale}/solutions/${s.slug}`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }
    for (const p of projects) {
      entries.push({
        url: `${site.url}/${locale}/projects/${p.slug}`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.6,
      });
    }
    for (const p of posts) {
      entries.push({
        url: `${site.url}/${locale}/blog/${p.slug}`,
        lastModified: new Date(p.date),
        changeFrequency: 'yearly',
        priority: 0.6,
      });
    }
  }

  return entries;
}
