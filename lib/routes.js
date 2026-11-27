// Bütün linklər bu fayldan gəlir — URL dəyişsə bir yerdə dəyişir.
export const paths = {
  home: (l) => `/${l}`,
  about: (l) => `/${l}/about`,
  services: (l) => `/${l}/services`,
  service: (l, slug) => `/${l}/services/${slug}`,
  solutions: (l) => `/${l}/solutions`,
  solution: (l, slug) => `/${l}/solutions/${slug}`,
  projects: (l) => `/${l}/projects`,
  project: (l, slug) => `/${l}/projects/${slug}`,
  blog: (l) => `/${l}/blog`,
  post: (l, slug) => `/${l}/blog/${slug}`,
  pricing: (l) => `/${l}/pricing`,
  calculator: (l) => `/${l}/calculator`,
  faq: (l) => `/${l}/faq`,
  careers: (l) => `/${l}/careers`,
  contact: (l) => `/${l}/contact`,
};

// Üst menyu
export const mainNav = [
  { key: 'services', path: paths.services },
  { key: 'solutions', path: paths.solutions },
  { key: 'projects', path: paths.projects },
  { key: 'pricing', path: paths.pricing },
  { key: 'blog', path: paths.blog },
  { key: 'about', path: paths.about },
  { key: 'contact', path: paths.contact },
];

// Footer naviqasiyası
export const footerNav = [
  { key: 'about', path: paths.about },
  { key: 'services', path: paths.services },
  { key: 'solutions', path: paths.solutions },
  { key: 'projects', path: paths.projects },
  { key: 'pricing', path: paths.pricing },
  { key: 'calculator', path: paths.calculator },
  { key: 'blog', path: paths.blog },
  { key: 'faq', path: paths.faq },
  { key: 'careers', path: paths.careers },
  { key: 'contact', path: paths.contact },
];
