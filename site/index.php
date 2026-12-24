<?php
declare(strict_types=1);
require __DIR__ . '/app/lib.php';
require __DIR__ . '/app/art.php';
require __DIR__ . '/app/views.php';

$path = rawurldecode((string)parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH));
$m = [];
if ($path === '/api/lead') { api_lead(); exit; }
if ($path === '/api/e') { api_event(); exit; }
if ($path === '/sitemap.xml') { sitemap(); exit; }
if ($path === '/robots.txt') { header('Content-Type: text/plain; charset=utf-8'); echo "User-agent: *\nAllow: /\nDisallow: /panel/\nDisallow: /api/\nSitemap: " . url('/sitemap.xml') . "\n"; exit; }
if ($path === '/') { page_home(); exit; }
// köhnə uzantısız linklər: /paketler -> /paketler.html
if (preg_match('~^/([a-z0-9-]+(?:/[a-z0-9-]+)?)/?$~', $path, $m) && !str_ends_with($path, '.html')) { header('Location: /' . $m[1] . '.html', true, 301); exit; }
if (!preg_match('~^/([a-z0-9-]+)(?:/([a-z0-9-]+))?\.html$~', $path, $m)) { page_404(); exit; }
[$a, $b] = [$m[1], $m[2] ?? ''];
$one = ['xidmetler'=>'page_services','agilli-seher'=>'page_city','agilli-ferma'=>'page_farm','paketler'=>'page_packs','haqqimizda'=>'page_about','gorulen-isler'=>'page_projects','sertifikatlar'=>'page_certs','teqdimatlar'=>'page_docs','layihe-numunesi'=>'page_sample','mehsullar'=>'page_products','bloq'=>'page_blog','elaqe'=>'page_contact','sebet'=>'page_cart'];
if ($b === '' && isset($one[$a])) { $one[$a](); exit; }
if ($b !== '') {
    if ($a === 'xidmet' && ($x = by_slug(load('services'), $b)) && ($x['on'] ?? 1)) { page_service($x); exit; }
    if ($a === 'mehsullar' && ($x = by_slug(load('categories'), $b))) { page_category($x); exit; }
    if ($a === 'mehsul' && ($x = by_slug(products_live(), $b))) { page_product($x); exit; }
    if ($a === 'bloq' && ($x = by_slug(posts_live(), $b))) { page_post($x); exit; }
}
page_404();
