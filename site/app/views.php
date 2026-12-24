<?php
declare(strict_types=1);
const GRP = ['ev' => 'Ev və bina', 'giris' => 'Təhlükəsizlik və giriş', 'senaye' => 'Sənaye və infrastruktur', 'it' => 'Proqram və servis'];

/** Paneldən dəyişilən SEO: seo.json[path] = {t,d,n} */
function seo(string $p, string $t, string $d): array {
    $s = load('seo')[$p] ?? [];
    return [($s['t'] ?? '') ?: $t, ($s['d'] ?? '') ?: $d, !empty($s['n'])];
}
function sel(string $p): string { return strtok((string)$_SERVER['REQUEST_URI'], '?') === $p ? ' class="active"' : ''; }

function layout(string $path, string $title, string $desc, callable $body, array $o = []): void {
    [$title, $desc, $noindex] = seo($path, $title, $desc);
    $img = url($o['img'] ?? '/images/og.png');
    $ga = preg_match('/^G-[A-Z0-9]+$/', cfg('ga4')) ? cfg('ga4') : '';
    $gtm = preg_match('/^GTM-[A-Z0-9]+$/', cfg('gtm')) ? cfg('gtm') : '';
    $px = preg_match('/^\d{8,20}$/', cfg('pixel')) ? cfg('pixel') : '';
    $org = ['@context'=>'https://schema.org','@type'=>'LocalBusiness','@id'=>url('/#org'),'name'=>cfg('name'),'url'=>url('/'),'logo'=>url('/images/logo-smart.webp'),'image'=>url('/images/og.png'),'telephone'=>cfg('phone'),'email'=>cfg('email'),'address'=>['@type'=>'PostalAddress','streetAddress'=>cfg('address'),'addressLocality'=>'Bakı','addressCountry'=>'AZ'],'openingHours'=>'Mo-Fr 09:00-18:00','sameAs'=>array_values(array_filter([cfg('instagram'),cfg('facebook'),cfg('linkedin'),cfg('tiktok'),cfg('youtube')]))];
    $ld = array_merge([$org], $o['ld'] ?? []);
    $c = $o['crumb'] ?? [];
    if ($c) { $i = 1; $it = [['@type'=>'ListItem','position'=>1,'name'=>'Ana səhifə','item'=>url('/')]]; foreach ($c as [$n, $u]) $it[] = ['@type'=>'ListItem','position'=>++$i,'name'=>$n,'item'=>url($u ?: $path)]; $ld[] = ['@context'=>'https://schema.org','@type'=>'BreadcrumbList','itemListElement'=>$it]; }
    header('Content-Type: text/html; charset=utf-8'); header('Cache-Control: no-cache');
    /* köhnə statik saytı yaddaşında saxlayan brauzerlər yenisini görsün deyə bir dəfəlik (yanvarın ortasına kimi) */
    if (!isset($_COOKIE['ss_c']) && time() < 1800000000 && !headers_sent()) { header('Clear-Site-Data: "cache"'); setcookie('ss_c', '1', ['expires' => time() + 31536000, 'path' => '/', 'samesite' => 'Lax', 'secure' => true, 'httponly' => true]); }
    $v = '14';
    ?><!DOCTYPE html>
<html lang="az">
<head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title><?= e($title) ?></title>
<meta name="description" content="<?= e($desc) ?>">
<?php if ($noindex || !empty($o['noindex'])): ?><meta name="robots" content="noindex,follow">
<?php else: ?><link rel="canonical" href="<?= e(url($path)) ?>">
<?php endif; if (cfg('gsc') !== ''): ?><meta name="google-site-verification" content="<?= e(cfg('gsc')) ?>">
<?php endif; ?>
<meta property="og:title" content="<?= e($title) ?>"><meta property="og:description" content="<?= e($desc) ?>"><meta property="og:type" content="<?= e($o['type'] ?? 'website') ?>"><meta property="og:url" content="<?= e(url($path)) ?>"><meta property="og:image" content="<?= e($img) ?>"><meta property="og:locale" content="az_AZ"><meta property="og:site_name" content="<?= e(cfg('name')) ?>"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/images/logo.webp"><link rel="stylesheet" href="/css/site.css?v=<?= $v ?>">
<?php foreach ($ld as $x): ?><script type="application/ld+json"><?= json_encode($x, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG) ?></script>
<?php endforeach; if ($gtm): ?><script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f)})(window,document,'script','dataLayer','<?= $gtm ?>')</script>
<?php endif; if ($ga): ?><script async src="https://www.googletagmanager.com/gtag/js?id=<?= $ga ?>"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','<?= $ga ?>')</script>
<?php endif; if ($px): ?><script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','<?= $px ?>');fbq('track','PageView')</script>
<?php endif; ?>
</head>
<body>
<a class="skip" href="#esas">Məzmuna keç</a>
<div class="topbar"><div class="wrap"><span class="tb-dealer">Ağıllı ev qurğularının quraşdırılması, 3 il zəmanət və servis</span><a href="<?= tel() ?>"><?= ic('phone') . e(cfg('phone')) ?></a><a class="tb-mail" href="mailto:<?= e(cfg('email')) ?>"><?= ic('mail') . e(cfg('email')) ?></a></div></div>
<header class="nav"><div class="wrap">
  <a class="logo" href="/"><img src="/images/logo-smart.webp" alt="smart systems" width="94" height="40"><span>smartsystem.az</span></a>
  <nav class="main" id="mainnav" aria-label="Əsas menyu">
    <div class="dd mega"><button type="button" aria-expanded="false">Xidmətlər <?= ic('down') ?></button><div class="dd-menu">
      <?php foreach (GRP as $g => $gn): ?><div class="mg"><h6><?= e($gn) ?></h6><?php foreach (load('services') as $s) if ($s['grp'] === $g && ($s['on'] ?? 1)): ?><a href="/xidmet/<?= e($s['slug']) ?>.html"><?= e($s['name']) ?></a><?php endif; if ($g === 'ev'): ?><a href="/agilli-seher.html">Ağıllı şəhər</a><a href="/agilli-ferma.html">Ağıllı ferma</a><?php endif; ?></div><?php endforeach; ?>
    </div></div>
    <div class="dd"><button type="button" aria-expanded="false">Məhsullar <?= ic('down') ?></button><div class="dd-menu"><a href="/mehsullar.html"><b>Bütün məhsullar</b></a><?php foreach (load('categories') as $k): ?><a href="/mehsullar/<?= e($k['slug']) ?>.html"><?= e($k['name']) ?></a><?php endforeach; ?></div></div>
    <a href="/paketler.html"<?= sel('/paketler.html') ?>>Paketlər</a>
    <div class="dd"><button type="button" aria-expanded="false">Layihələr <?= ic('down') ?></button><div class="dd-menu"><a href="/gorulen-isler.html">Görülən işlər</a><a href="/layihe-numunesi.html">Layihə nümunəsi: Lüks Residence</a></div></div>
    <div class="dd"><button type="button" aria-expanded="false">Şirkət <?= ic('down') ?></button><div class="dd-menu"><a href="/haqqimizda.html">Haqqımızda</a><a href="/teqdimatlar.html">Təqdimatlar və kataloq</a><a href="/sertifikatlar.html">Sertifikatlar</a><a href="/bloq.html">Bloq</a></div></div>
    <a href="/elaqe.html"<?= sel('/elaqe.html') ?>>Əlaqə</a>
  </nav>
  <a class="cartb" href="/sebet.html" aria-label="Səbət"><?= ic('cart') ?><i data-cart hidden>0</i></a>
  <a class="btn btn-primary nav-cta" href="/elaqe.html">Qiymət al</a>
  <button class="burger" id="burger" aria-label="Menyu" aria-controls="mainnav" aria-expanded="false"><?= ic('menu') ?></button>
</div></header>
<main id="esas">
<?php $body(); ?>
</main>
<?php if (empty($o['nocta'])) cta(); ?>
<footer><div class="wrap">
 <div class="fgrid">
  <div><a class="logo" href="/"><img src="/images/logo-smart.webp" alt="smart systems" width="94" height="40"><span>smartsystem.az</span></a><p>Ağıllı ev, bina idarəetmə və təhlükəsizlik sistemləri. Qurğuların satışı və quraşdırılması. 3 il zəmanət və servis.</p>
   <div class="soc"><?php foreach (['instagram'=>['ig','Instagram'],'facebook'=>['fb','Facebook'],'linkedin'=>['in','LinkedIn'],'tiktok'=>['tt','TikTok'],'youtube'=>['yt','YouTube']] as $k => [$i, $n]) if (cfg($k) !== ''): ?><a href="<?= e(cfg($k)) ?>" target="_blank" rel="noopener" aria-label="<?= $n ?>"><?= ic($i) ?></a><?php endif; ?></div></div>
  <div><h5>Xidmətlər</h5><ul><?php foreach (array_slice(array_values(array_filter(load('services'), fn($s) => in_array($s['slug'], ['agilli-ev-sistemi','bina-idareetme-sistemi','agilli-otel-sistemi','girise-nezaret-sistemi','plc-scada','su-idareetmesi']))), 0, 6) as $s): ?><li><a href="/xidmet/<?= e($s['slug']) ?>.html"><?= e($s['name']) ?></a></li><?php endforeach; ?><li><a href="/xidmetler.html">Bütün xidmətlər</a></li></ul></div>
  <div><h5>Məhsullar</h5><ul><?php foreach (load('categories') as $k): ?><li><a href="/mehsullar/<?= e($k['slug']) ?>.html"><?= e($k['name']) ?></a></li><?php endforeach; ?></ul></div>
  <div><h5>Əlaqə</h5><ul><li><?= e(cfg('address')) ?></li><li><a href="<?= tel() ?>"><?= e(cfg('phone')) ?></a></li><li><a href="mailto:<?= e(cfg('email')) ?>"><?= e(cfg('email')) ?></a></li><li><?= e(cfg('hours')) ?></li><li><a href="/haqqimizda.html">Haqqımızda</a></li><li><a href="/teqdimatlar.html">Təqdimatlar və kataloq</a></li><li><a href="/layihe-numunesi.html">Layihə nümunəsi</a></li><li><a href="/sertifikatlar.html">Sertifikatlar</a></li><li><a href="/bloq.html">Bloq</a></li></ul></div>
 </div>
 <div class="fbot"><span>© <?= date('Y') ?> smartsystem.az. Bütün hüquqlar qorunur.</span><span>Məhsul adları və əmtəə nişanları müvafiq sahiblərinə məxsusdur.</span></div>
</div></footer>
<a class="wa" href="<?= e(wa()) ?>" target="_blank" rel="noopener" aria-label="WhatsApp ilə yazın"><?= ic('wa') ?></a>
<script src="/js/site.js?v=<?= $v ?>" defer></script>
</body></html><?php
}
function cta(): void { ?>
<section class="cta-sec"><div class="wrap"><div class="cta"><div><h2>Obyektin planını göndərin, zonaları hesablayaq</h2><p>Ölçü götürmə və texniki təklif ödənişsizdir.</p></div><div class="row"><a class="btn btn-wa" href="<?= e(wa('Salam. Obyektimin planını göndərmək istəyirəm.')) ?>" target="_blank" rel="noopener"><?= ic('wa') ?>WhatsApp-a göndər</a><a class="btn btn-ghost" href="<?= tel() ?>"><?= ic('phone') . e(cfg('phone')) ?></a></div></div></div></section>
<?php }
function crumb(array $c): void { echo '<nav class="crumb" aria-label="Səhifə yolu"><a href="/">Ana səhifə</a>'; foreach ($c as [$n, $u]) echo ' / ' . ($u ? '<a href="' . e($u) . '">' . e($n) . '</a>' : '<span>' . e($n) . '</span>'); echo '</nav>'; }
function phero(string $h, string $p, array $c, string $extra = ''): void { ?>
<section class="phero"><div class="wrap"><?php crumb($c); ?><h1><?= e($h) ?></h1><p><?= e($p) ?></p><?= $extra ?></div></section>
<?php }
function svc_card(array $s): void { ?><a class="card svc" href="/xidmet/<?= e($s['slug']) ?>.html"><span class="ico"><?= ic($s['icon']) ?></span><span><h3><?= e($s['name']) ?></h3><p><?= e($s['short']) ?></p></span></a><?php }
function pimg(array $p): string { return ($p['img'] ?? '') !== '' ? '<img src="' . e($p['img']) . '" alt="' . e($p['name']) . '" loading="lazy">' : art($p['art'] ?? ''); }
function prod_card(array $p): void { ?><a class="pcard" href="/mehsul/<?= e($p['slug']) ?>.html"><span class="pic"><?= pimg($p) ?></span><span class="tx"><b><?= e($p['name']) ?></b><?php if ($p['model']): ?><i><?= e($p['model']) ?></i><?php endif; ?><span><?= e($p['short']) ?></span></span></a><?php }
function media(array $p, string $tag = 'div'): void { ?><<?= $tag ?> class="media" data-c="<?= e($p['cat']) ?>"><?php if (($p['img'] ?? '') !== ''): ?><img src="<?= e($p['img']) ?>" alt="<?= e($p['name']) ?>" loading="lazy"><?php else: ?><span class="ph"><?= ic('bld') ?></span><?php endif; ?><span class="cap"><b><?= e($p['name']) ?></b><span><?= e($p['cat']) ?></span></span></<?= $tag ?>><?php }
function post_card(array $p): void { ?><a class="post" href="/bloq/<?= e($p['slug']) ?>.html"><?php if (!empty($p['img'])): ?><img src="<?= e($p['img']) ?>" alt="" loading="lazy"><?php else: ?><span class="pcover"><?= art($p['art'] ?? '') ?></span><?php endif; ?><span class="tx"><time datetime="<?= e($p['date']) ?>"><?= e(az_date($p['date'])) ?></time><h3><?= e($p['title']) ?></h3><p><?= e(cut($p['desc'], 130)) ?></p></span></a><?php }
function lead_form(string $topic = ''): void { ?>
<form class="lead" data-lead novalidate>
 <div class="f"><label for="l-n">Adınız</label><input id="l-n" name="name" autocomplete="name" required maxlength="80"></div>
 <div class="f"><label for="l-p">Telefon</label><input id="l-p" name="phone" type="tel" autocomplete="tel" inputmode="tel" required maxlength="30" placeholder="050 000 00 00"></div>
<?php $rad = function (string $n, string $l, array $o) { echo '<fieldset><legend>' . e($l) . '</legend><div class="opts">'; foreach ($o as $x) echo '<label><input type="radio" name="' . $n . '" value="' . e($x) . '"><span>' . e($x) . '</span></label>'; echo '</div></fieldset>'; };
 $rad('type', 'Obyekt', ['Bina evi', 'Həyət evi', 'Ofis', 'Otel', 'Digər']); $rad('state', 'Vəziyyəti', ['Təmirli', 'Təmirsiz', 'Təmir gedir']); ?>
 <div class="f2"><div class="f"><label for="l-r">Otaq sayı</label><input id="l-r" name="rooms" inputmode="numeric" maxlength="6"></div><div class="f"><label for="l-s">Sahə, m²</label><input id="l-s" name="area" inputmode="numeric" maxlength="8"></div></div>
 <?php $rad('light', 'İşıq necə idarə olunsun?', ['Hər otaq ayrıca', 'Bütün ev birlikdə', 'Hələ bilmirəm']); ?>
 <fieldset><legend>Daha nəyi idarə etmək istəyirsiniz?</legend><div class="opts"><?php foreach (['Su', 'Qaz', 'Kondisioner', 'Kombi və radiator', 'İsti döşəmə', 'Pərdə', 'Kamera', 'Ümumi təhlükəsizlik'] as $x): ?><label><input type="checkbox" name="need[]" value="<?= e($x) ?>"><span><?= e($x) ?></span></label><?php endforeach; ?></div></fieldset>
 <div class="f"><label for="l-m">Əlavə qeyd</label><textarea id="l-m" name="msg" maxlength="1500"><?= e($topic) ?></textarea></div>
 <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
 <button class="btn btn-primary" type="submit">Sorğunu göndər</button>
 <p class="note" role="status">Məlumatınız yalnız sizinlə əlaqə üçün istifadə olunur.</p>
</form>
<?php }
function faq_ld(array $f): array { return ['@context'=>'https://schema.org','@type'=>'FAQPage','mainEntity'=>array_map(fn($x)=>['@type'=>'Question','name'=>$x[0],'acceptedAnswer'=>['@type'=>'Answer','text'=>$x[1]]], $f)]; }
function faq(array $f): void { echo '<div class="faq">'; foreach ($f as [$q, $a]) echo '<details><summary>' . e($q) . '</summary><p>' . e($a) . '</p></details>'; echo '</div>'; }

/** Hərəkətli banner: mətnlər paneldən (banners.json) dəyişilir */
function ext(string $u): string { return str_starts_with($u, 'https://') && !str_starts_with($u, cfg('url')) ? ' target="_blank" rel="noopener"' : ''; }
function slider(): void {
    $b = array_values(array_filter(load('banners'), fn($x) => !empty($x['on']) && ($x['title'] ?? '') !== '')); if (!$b) return; $n = count($b); ?>
<section class="hero sld" id="sld" aria-roledescription="karusel" aria-label="Əsas bannerlər"><div class="slides">
<?php foreach ($b as $i => $x): $v = $x['vis'] ?? ''; ?><div class="sl v-<?= e($v) ?><?= $i ? '' : ' on' ?><?= mb_strtoupper($x['title']) === $x['title'] ? ' caps' : '' ?><?= str_contains($x['text'] ?? '', "\n- ") ? ' has-ul' : '' ?>" role="group" aria-roledescription="slayd" aria-label="<?= $i + 1 ?> / <?= $n ?>"<?= $i ? ' inert' : '' ?>>
<?php if ($v === 'photo' && ($x['img'] ?? '') !== ''): ?><img class="sl-bg" src="<?= e($x['img']) ?>" alt="" style="--px:<?= (int)($x['pos'] ?? 50) ?>%" <?= $i ? 'fetchpriority="low"' : 'fetchpriority="high"' ?> decoding="async"><?php endif; ?>
<div class="wrap"><div class="sl-tx"><?= $i ? '<h2>' : '<h1>' ?><?= e($x['title']) ?><?= $i ? '</h2>' : '</h1>' ?>
  <?php if (($x['text'] ?? '') !== ''): ?><?php $ul = false; foreach (preg_split('/\R+/u', trim($x['text'])) as $ln): $li = str_starts_with($ln, '- '); if ($li !== $ul) { echo $li ? '<ul class="sl-ul">' : '</ul>'; $ul = $li; } if ($li): ?><li><?= ic('ok') . e(substr($ln, 2)) ?></li><?php else: ?><p class="lead"><?= e($ln) ?></p><?php endif; endforeach; if ($ul) echo '</ul>'; ?><?php endif; ?>
  <div class="hero-actions"><?php if (($x['btn'] ?? '') !== '' && ($x['url'] ?? '') !== ''): ?><a class="btn btn-primary" href="<?= e($x['url']) ?>"<?= ext($x['url']) ?>><?= e($x['btn']) ?></a><?php endif; if (($x['btn2'] ?? '') !== '' && ($x['url2'] ?? '') !== ''): ?><a class="btn btn-ghost" href="<?= e($x['url2']) ?>"<?= ext($x['url2']) ?>><?= e($x['btn2']) ?></a><?php endif; ?></div></div>
<?php if ($v === 'panel') sl_panel(); elseif ($v === 'products') sl_products(); elseif ($v === 'projects') sl_projects(); ?></div></div>
<?php endforeach; ?></div>
<?php if ($n > 1): ?><div class="wrap sl-nav"><div class="sl-tabs"><?php foreach ($b as $i => $x): ?><button type="button" data-i="<?= $i ?>"<?= $i ? '' : ' class="on" aria-current="true"' ?>><i><b></b></i><?= e(($x['tab'] ?? '') ?: 'Banner ' . ($i + 1)) ?></button><?php endforeach; ?></div>
 <div class="sl-ctl"><button type="button" data-go="-1" aria-label="Əvvəlki banner"><?= ic('arr') ?></button><button type="button" data-pause aria-label="Hərəkəti dayandır"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="pa" d="M7 5h4v14H7zM13 5h4v14h-4z"/><path class="pl" d="M8 5v14l11-7z"/></svg></button><button type="button" data-go="1" aria-label="Növbəti banner"><?= ic('arr') ?></button></div></div><?php endif; ?>
</section>
<?php }
function sl_panel(): void { ?>
 <div class="panel" id="hp" aria-label="Ağıllı ev paneli nümunəsi">
  <div class="ph-top"><b>Evin paneli</b><span id="hpS">2 zona aktivdir</span></div>
  <div class="panel-grid"><?php foreach ([['light','İşıq','Qonaq otağı',1],['temp','İstilik','22 °C',1],['blind','Pərdə','Bağlı',0],['lock','Giriş qapısı','Açıq',0],['cam','Kameralar','Sönük',0],['drop','Su və qaz','Bağlı',0]] as [$i,$n,$s,$on]): ?><button type="button" class="tile<?= $on ? ' on' : '' ?>" aria-pressed="<?= $on ? 'true' : 'false' ?>" data-n="<?= e($n) ?>"><?= ic($i) ?><b><?= e($n) ?></b><span><?= e($s) ?></span></button><?php endforeach; ?></div>
  <div class="scn"><button type="button" data-s="home">Evdəyəm</button><button type="button" data-s="night">Gecə</button><button type="button" data-s="out">Evdən çıxıram</button></div>
 </div>
<?php }
function sl_products(): void { $l = load('products'); ?><div class="fan"><?php foreach (['reqemsal-termostat', 'sensorlu-elektrik-acari-3-duyme', 'accesso-as8005b3-bg', 'merkezi-server-el1-s-44m'] as $s) if (($p = by_slug($l, $s)) && !empty($p['on'] ?? 1) && $p['img'] !== ''): ?><a href="/mehsul/<?= e($s) ?>.html"><img src="<?= e($p['img']) ?>" alt="" loading="lazy"><span><?= e($p['name']) ?></span></a><?php endif; ?></div><?php }
function sl_projects(): void { ?><div class="mos"><?php foreach (array_slice(load('projects'), 0, 5) as $p) if (($p['img'] ?? '') !== ''): ?><a href="/gorulen-isler.html"><img src="<?= e($p['img']) ?>" alt="" loading="lazy"><span><?= e($p['name']) ?></span></a><?php endif; ?></div><?php }

function page_home(): void {
    layout('/', 'Ağıllı ev və bina idarəetmə sistemləri Bakıda | SmartSystem', 'Ağıllı ev, bina idarəetmə, girişə nəzarət və PLC SCADA sistemləri. Qurğuların satışı, quraşdırılması və servisi. Ölçü götürmə ödənişsizdir.', function () {
        $svc = load('services'); $pr = load('projects'); ?>
<?php slider(); ?>

<section><div class="wrap"><div class="sec-head"><h2>Obyektinizə nə lazımdır?</h2><p>Mənzildən istehsalat xəttinə qədər hər obyekt üçün ayrıca layihə hazırlayırıq.</p></div>
 <div class="grid g3"><?php foreach (['agilli-ev-sistemi','bina-idareetme-sistemi','agilli-otel-sistemi','girise-nezaret-sistemi','plc-scada','su-idareetmesi','yangin-siqnalizasiya-sistemi','iot-cihazlar','proqram-teminati'] as $sl) if ($s = by_slug($svc, $sl)) svc_card($s); ?></div>
 <p class="more"><a href="/xidmetler.html">Bütün xidmətlər (<?= count($svc) + 2 ?>) <?= ic('arr') ?></a></p></div></section>

<section class="soft"><div class="wrap"><div class="sec-head split"><div><h2>Ağıllı ev qurğuları</h2><p>Ağıllı ev modulları, sensorlu açarlar, sensorlar və otel sistemləri. Satış, quraşdırma, 3 il zəmanət və servis.</p></div><a class="btn btn-line" href="/mehsullar.html">Kataloqa bax</a></div>
 <div class="cats"><?php $ps = products_live(); foreach (load('categories') as $k): $n = count(array_filter($ps, fn($p) => $p['cat'] === $k['slug'])); $f = null; foreach ($ps as $p) if ($p['cat'] === $k['slug'] && $p['img'] !== '') { $f = $p; break; } ?><a class="cat" href="/mehsullar/<?= e($k['slug']) ?>.html"><span class="pic"><?= $f ? pimg($f) : art($k['art']) ?></span><b><?= e($k['name']) ?></b><i><?= $n ?> məhsul</i></a><?php endforeach; ?></div></div></section>

<section><div class="wrap"><div class="sec-head split"><div><h2>Görülən işlər</h2><p>Dövlət obyektləri, yaşayış kompleksləri, restoran və showroomlar.</p></div><a class="btn btn-line" href="/gorulen-isler.html">Bütün layihələr</a></div>
 </div>
 <div class="strip" data-strip tabindex="0" role="region" aria-label="Görülən işlərin şəkilləri"><div><?php foreach ($pr as $p) media($p); ?></div></div></section>

<section class="soft"><div class="wrap two"><div><h2>İş necə gedir</h2><ol class="steps"><li><b>Obyektə baxış</b><span>Ölçü götürürük, mövcud kabel və avadanlığı yoxlayırıq. Ödənişsizdir.</span></li><li><b>Layihə və qiymət</b><span>Zonaların siyahısı, avadanlıq və yekun məbləğ yazılı şəkildə.</span></li><li><b>Quraşdırma</b><span>Montaj, proqramlaşdırma, sınaq və istifadəçi təlimi.</span></li><li><b>Servis</b><span>3 il zəmanət və servis xidməti.</span></li></ol></div>
 <div><h2>Tez-tez verilən suallar</h2><?php faq(home_faq()); ?></div></div></section>

<section><div class="wrap"><div class="sec-head"><h2>Layihə nümunəsi və təqdimatlar</h2><p>Layihələrimizdən bir nümunə, təqdimatlar və məhsul kataloqu.</p></div><?php doc_cards(true); ?></div></section>

<?php if ($bp = array_slice(posts_live(), 0, 3)): ?><section class="soft"><div class="wrap"><div class="sec-head split"><div><h2>Bloq</h2><p>Sifarişdən əvvəl bilməli olduğunuz məsələlər.</p></div><a class="btn btn-line" href="/bloq.html">Bütün yazılar</a></div><div class="grid g3"><?php foreach ($bp as $p) post_card($p); ?></div></div></section><?php endif;
    }, ['ld' => [faq_ld(home_faq()), ['@context'=>'https://schema.org','@type'=>'WebSite','name'=>cfg('name'),'url'=>url('/')]]]);
}
function home_faq(): array { return [
 ['Zəmanət nə qədərdir?','3 il. Layihəni hazırlayırıq, qurğuları quraşdırırıq və 3 il zəmanət, servis xidmətimizlə yanınızda oluruq.'],
 ['Ağıllı evin qiyməti nə qədərdir?','Qiymət idarə olunan zonaların sayından asılıdır: işıq xətti, pərdə, istilik zonası, sensor. Planı göndərin, zonaları sayıb yazılı təklif verək.'],
 ['Təmiri bitmiş mənzildə quraşdırmaq olar?','Bəli, simsiz Zigbee qurğuları ilə divarı sökmədən. Təmir gedirsə, kabelli sistemi əvvəlcədən planlaşdırmaq daha sərfəlidir.'],
 ['İnternet kəsiləndə sistem dayanır?','Divar açarları və lokal ssenarilər işləməyə davam edir. İnternet yalnız kənardan idarə üçün lazımdır.'],
 ['Bir otaqdan başlamaq olar?','Olar. Sistem modulludur: əvvəl işıq, sonra istilik və pərdə əlavə edilə bilər.'],
]; }
function demo_art(): string { return '<svg viewBox="0 0 520 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="ds" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10183f"/><stop offset=".7" stop-color="#7a3d72"/><stop offset="1" stop-color="#ff9a52"/></linearGradient></defs><rect width="520" height="260" fill="url(#ds)"/><path d="M0 170h40v-40h26v24h30v-52h24v70h330v-60h28v30h42v80H0z" fill="#141c3d"/><rect y="204" width="520" height="56" fill="#0b1420"/><rect x="150" y="72" width="230" height="9" fill="#dfe6f1"/><rect x="160" y="81" width="210" height="52" fill="#5e4030"/><rect x="170" y="88" width="90" height="45" fill="#ffd48a"/><rect x="268" y="88" width="40" height="45" fill="#2a3a5e"/><rect x="316" y="88" width="46" height="45" fill="#ffd48a"/><rect x="150" y="133" width="250" height="8" fill="#dfe6f1"/><rect x="180" y="141" width="200" height="63" fill="#3c4250"/><rect x="188" y="147" width="104" height="57" fill="#ffc66e"/><rect x="298" y="147" width="46" height="57" fill="#ffe0a6"/><rect x="352" y="153" width="20" height="51" fill="#4a3020"/><rect x="400" y="150" width="78" height="54" fill="#4a5162"/><path d="M408 160h62v44h-62zM408 170h62m-62 10h62m-62 10h62" fill="#5d6577" stroke="#3c4250"/><rect x="40" y="206" width="112" height="16" rx="3" fill="#35d0e8"/><path d="M182 62h28l-4-12h-22zM216 62h28l-4-12h-22zM250 62h28l-4-12h-22zM284 62h28l-4-12h-22z" transform="translate(0 10)" fill="#2450b8"/><path d="M150 81h230" stroke="#3ad0ff" stroke-width="2"/></svg>'; }

function page_services(): void {
    layout('/xidmetler.html', 'Xidmətlər: ağıllı ev, BMS, giriş nəzarəti, SCADA | SmartSystem', 'SmartSystem xidmətləri: ağıllı ev və bina idarəetmə, domofon, giriş nəzarəti, yanğın siqnalizasiyası, PLC SCADA, su idarəetməsi, proqramlaşdırma.', function () {
        phero('Xidmətlər', 'Layihə, avadanlıq, quraşdırma və servis bir komandanın öhdəsindədir.', [['Xidmətlər', '']]);
        $i = 0; foreach (GRP as $g => $n): ?><section class="<?= $i++ % 2 ? 'soft' : '' ?> tight"><div class="wrap"><h2><?= e($n) ?></h2><div class="grid g3"><?php foreach (load('services') as $s) if ($s['grp'] === $g && ($s['on'] ?? 1)) svc_card($s); if ($g === 'ev') { ?><a class="card svc" href="/agilli-seher.html"><span class="ico"><?= ic('bld') ?></span><span><h3>Ağıllı şəhər</h3><p>İctimai işıqlandırma, enerji uçotu və mərkəzi monitorinq.</p></span></a><a class="card svc" href="/agilli-ferma.html"><span class="ico"><?= ic('leaf') ?></span><span><h3>Ağıllı ferma</h3><p>Suvarma, istixana iqlimi və torpaq sensorları.</p></span></a><?php } ?></div></div></section><?php endforeach;
    }, ['crumb' => [['Xidmətlər', '']]]);
}
function page_service(array $s): void {
    $p = '/xidmet/' . $s['slug'] . '.html'; $c = [['Xidmətlər', '/xidmetler.html'], [$s['name'], '']];
    layout($p, $s['title'] . ' | SmartSystem', cut($s['short'] . ' ' . strtok($s['intro'], "\n"), 158), function () use ($s, $c) {
        phero($s['h1'], $s['short'], $c, '<div class="hero-actions"><a class="btn btn-primary" href="#sorgu">Qiymət al</a><a class="btn btn-ghost" href="' . e(wa('Salam. ' . $s['name'] . ' haqqında məlumat almaq istəyirəm.')) . '" target="_blank" rel="noopener">' . ic('wa') . 'WhatsApp</a></div>'); ?>
<section class="tight"><div class="wrap narrow prose lead-t"><?= md($s['intro']) ?></div></section>
<section class="soft tight"><div class="wrap"><h2>Sistem nə edir</h2><div class="feats"><?php foreach ($s['feats'] as [$t, $d]): ?><div><h3><?= e($t) ?></h3><p><?= e($d) ?></p></div><?php endforeach; ?></div></div></section>
<section class="tight"><div class="wrap two"><div><h2>Harada istifadə olunur</h2><ul class="tags"><?php foreach ($s['where'] as $w): ?><li><?= e($w) ?></li><?php endforeach; ?></ul><?php if ($s['faq']): ?><h2 class="mt">Suallar</h2><?php faq($s['faq']); endif; ?></div><div class="fcard" id="sorgu"><h2>Qiymət təklifi alın</h2><?php lead_form($s['name'] . ': '); ?></div></div></section>
<?php $rp = array_filter(products_live(), fn($x) => in_array($x['cat'], $s['rel'] ?? [], true)); if ($rp): ?><section class="soft tight"><div class="wrap"><div class="sec-head split"><h2>Bu sistemdə istifadə olunan məhsullar</h2><a class="btn btn-line" href="/mehsullar.html">Kataloq</a></div><div class="pgrid"><?php foreach (array_slice(array_values($rp), 0, 4) as $x) prod_card($x); ?></div></div></section><?php endif;
    }, ['crumb' => $c, 'nocta' => 1, 'ld' => array_values(array_filter([['@context'=>'https://schema.org','@type'=>'Service','name'=>$s['name'],'description'=>$s['short'],'areaServed'=>'Azərbaycan','provider'=>['@id'=>url('/#org')],'url'=>url($p)], $s['faq'] ? faq_ld($s['faq']) : null]))]);
}
function feat_page(string $p, string $t, string $d, string $h, string $lead, array $f, string $nm): void {
    layout($p, $t, $d, function () use ($h, $lead, $f, $nm) { phero($h, $lead, [['Xidmətlər', '/xidmetler.html'], [$nm, '']]); ?>
<section class="soft tight"><div class="wrap"><div class="feats"><?php foreach ($f as [$a, $b]): ?><div><h3><?= e($a) ?></h3><p><?= e($b) ?></p></div><?php endforeach; ?></div></div></section>
<section class="tight"><div class="wrap two"><div><h2>İş necə gedir</h2><ol class="steps"><li><b>Audit</b><span>Obyektə baxış, planların təhlili, tələblərin siyahısı.</span></li><li><b>Layihə</b><span>Texniki sxem, avadanlıq siyahısı və büdcə.</span></li><li><b>Quraşdırma</b><span>Montaj, proqramlaşdırma, sınaq və təlim.</span></li><li><b>Dəstək</b><span>Zəmanət, profilaktika və texniki xidmət.</span></li></ol></div><div class="fcard" id="sorgu"><h2>Qiymət təklifi alın</h2><?php lead_form($nm . ': '); ?></div></div></section>
<?php }, ['crumb' => [['Xidmətlər', '/xidmetler.html'], [$nm, '']], 'nocta' => 1]);
}
function page_city(): void { feat_page('/agilli-seher.html', 'Ağıllı şəhər həlləri: işıqlandırma, nəqliyyat, enerji | SmartSystem', 'Ağıllı şəhər layihələri: küçə işıqlandırması, nəqliyyat, enerji monitorinqi, video nəzarət mərkəzi və məlumat analitikası.', 'Ağıllı şəhər', 'Binalar, küçələr və ictimai obyektlər üçün mərkəzləşdirilmiş idarəetmə və monitorinq.', [['Ağıllı nəqliyyat','Sensor və kameralarla yolun yüklənməsi ölçülür, işıqforlar və məlumat tabloları buna görə tənzimlənir.'],['İctimai işıqlandırma','Astronomik saat, hərəkət və işıq sensorları: boş küçədə işıq zəifləyir, nasaz lampa mərkəzdə görünür.'],['Enerji monitorinqi','İstehlak bina və bölmə üzrə ölçülür, itki yeri tapılır, hesabat hazırlanır.'],['Bina idarəetmə','İctimai binaların mühəndis sistemləri vahid mərkəzdən izlənir.'],['Video nəzarət mərkəzi','Çoxkanallı monitorinq, arxiv və uzaqdan baxış.'],['Giriş-çıxış nəzarəti','Turniket, şlaqbaum, kart və biometrik oxuyucular.'],['Ekoloji monitorinq','Hava, su və tullantı konteynerlərinin vəziyyəti sensorlarla ölçülür.'],['Məlumat analitikası','Toplanan göstəricilər qərar qəbul edənlər üçün anlaşılan panelə çevrilir.']], 'Ağıllı şəhər'); }
function page_farm(): void { feat_page('/agilli-ferma.html', 'Ağıllı ferma: suvarma, istixana, sensorlar | SmartSystem', 'Ağıllı ferma sistemi: torpaq nəmliyinə görə suvarma, istixana iqlimi, nasos idarəsi və telefondan monitorinq.', 'Ağıllı ferma', 'İstixana, bağ və təsərrüfat üçün suvarma, iqlim və monitorinqin avtomatlaşdırılması.', [['Avtomatik suvarma','Torpağın nəmliyi ölçülür, su yalnız lazım olanda və lazım olan qədər verilir.'],['İstixana iqlimi','Temperatur, rütubət və CO₂ nəzarəti, havalandırma və isitmənin avtomatik rejimi.'],['Uzaqdan monitorinq','Göstəricilər telefonda, hədd aşanda bildiriş.'],['Nasosların idarəsi','Quru işləmədən qoruma və növbəli iş.'],['Sahəyə nəzarət','Kameralar və hərəkət bildirişləri.'],['Məlumat tarixçəsi','Mövsüm üzrə göstəricilər saxlanılır, növbəti il üçün müqayisə qurulur.']], 'Ağıllı ferma'); }

function page_packs(): void {
    layout('/paketler.html', 'Ağıllı ev paketləri: Standart, Premium, Lux | SmartSystem', 'Standart, Premium, Lux və Təhlükəsizlik paketləri. Paket başlanğıc nöqtəsidir, yekun siyahı obyektin planına görə hazırlanır.', function () {
        phero('Paketlər', 'Paket başlanğıc nöqtəsidir. Yekun siyahı otaqların planına görə dəqiqləşir.', [['Paketlər', '']]);
        $P = [['standart','Standart','Mənzil və kiçik evlər üçün',['Sensorlu işıq açarları','İşıq ssenariləri: gecə, qonaq, çıxış','Telefondan idarə','Dəhlizdə hərəkət sensoru','Quraşdırma və təlim'],0],['premium','Premium','İşıq, iqlim və pərdə birlikdə',['Standart paketin hamısı','Kondisioner və isitmə nəzarəti','Avtomatik pərdə və jalüz','Qapı və pəncərə sensorları','Su sızması bildirişi','Divar paneli'],1],['lux','Lux','Villa və böyük mənzillər üçün',['Premium paketin hamısı','Otaq-otaq səs sistemi','Fərdi ssenarilər və səslə idarə','Mərkəzi server','Hovuz, suvarma və darvaza','Prioritet texniki dəstək'],0],['tehlukesizlik','Təhlükəsizlik','Ayrıca və ya digər paketə əlavə',['IP video nəzarət kameraları','Yaddaş qurğusu və arxiv','Siqnalizasiya və sirena','Video domofon','Kart və ya barmaq izi ilə giriş','Telefona canlı baxış'],0]]; ?>
<section><div class="wrap"><div class="packs"><?php foreach ($P as [$id,$n,$s,$f,$hot]): ?><div class="pack<?= $hot ? ' hot' : '' ?>" id="<?= $id ?>"><?php if ($hot): ?><span class="tag">Ən çox seçilən</span><?php endif; ?><h2><?= $n ?></h2><p class="sub"><?= $s ?></p><ul><?php foreach ($f as $x): ?><li><?= ic('ok') . e($x) ?></li><?php endforeach; ?></ul><a class="btn <?= $hot ? 'btn-primary' : 'btn-line' ?>" href="<?= e(wa("Salam. $n paketi üçün qiymət almaq istəyirəm.")) ?>" target="_blank" rel="noopener">Qiymət al</a></div><?php endforeach; ?></div><p class="note c">Yekun qiymət sahə, otaq sayı və seçilən avadanlığa görə dəyişir. Ölçü götürmə və texniki təklif ödənişsizdir.</p></div></section>
<?php }, ['crumb' => [['Paketlər', '']]]);
}
function page_about(): void {
    layout('/haqqimizda.html', 'Haqqımızda: ELSMART qurğularının satışı və quraşdırılması | SmartSystem', 'SmartSystem ELSMART qurğularının satışını, quraşdırılmasını və servisini həyata keçirir: ağıllı ev, bina idarəetmə, otel və sənaye avtomatlaşdırması.', function () {
        phero('Haqqımızda', 'Ağıllı ev, bina idarəetmə və təhlükəsizlik sistemlərinin layihəsi, quraşdırılması və servisi.', [['Haqqımızda', '']]); ?>
<section><div class="wrap two"><div class="prose"><h2>Biz kimik</h2><p>SmartSystem ağıllı ev və bina avtomatlaşdırması istiqamətində fəaliyyət göstərir. Məqsədimiz sizə rahat, təhlükəsiz, sığortalı, ekonomik və maraqlı həyat təqdim etməkdir.</p><p> Mənzillərdən başlamışıq, bu gün yaşayış kompleksləri, restoranlar, biznes mərkəzləri və dövlət obyektlərində işləyirik.</p><p>Hər layihə obyektə baxışla başlayır. Avadanlığı hazır şablona görə deyil, binanın planına və sahibinin istəyinə görə seçirik. Quraşdırmadan sonra 3 il zəmanət və servis xidmətimizlə yanınızdayıq.</p>
<div class="dealer"><h3>SmartSystem və ELSMART</h3><p>SmartSystem olaraq <strong>ELSMART qurğularının satışını həyata keçiririk</strong>. ELSMART 2013-cü ildən ağıllı ev, PLC / SCADA, IoT və bina avtomatlaşdırması cihazları istehsal edən Azərbaycan brendidir. 100-dən çox adda məhsulu var, elektron dövrələrin (PCB) dizaynını, mikroçiplərin və mobil tətbiqlərin (iOS, Android) proqramını öz mühəndisləri hazırlayır.</p><p>"Görülən işlər" bölməsindəki obyektlərdə ELSMART sistemləri quraşdırılıb.</p><p>Sizin üçün bunun mənası sadədir: cihazı, quraşdırmanı, proqramlaşdırmanı və servisi bir yerdən alırsınız.</p><div class="row"><a class="btn btn-primary" href="/mehsullar.html">ELSMART məhsulları</a><a class="btn btn-line" href="/teqdimatlar.html">Təqdimatlar və kataloq</a></div></div>
<h2>Ağıllı ev layihəsinə nələr daxildir</h2><ul class="check c2"><?php foreach (EV12 as $x): ?><li><?= ic('ok') . e($x) ?></li><?php endforeach; ?></ul></div>
<div><h2>Nə edirik</h2><ul class="check"><?php foreach (['Ağıllı ev sistemləri','Bina avtomatlaşdırması (BMS)','Təhlükəsizlik və giriş nəzarəti','Audio-video interkom sistemləri','Multimedia sistemlərinin satışı və quraşdırılması','PLC və SCADA ilə sənaye avtomatlaşdırması','Proqram təminatı və inteqrasiya'] as $x): ?><li><?= ic('ok') . e($x) ?></li><?php endforeach; ?></ul><h2 class="mt">Necə işləyirik</h2><div class="feats one"><div><h3>Əvvəl plan, sonra qiymət</h3><p>Zonaları birlikdə sayırıq. Lazım olmayan funksiyanı siyahıdan çıxarırıq.</p></div><div><h3>Qiymət barədə açıq danışırıq</h3><p>Hansı hissənin nəyə görə bu qədər olduğunu izah edirik, ucuz alternativ varsa deyirik.</p></div><div><h3>Bildiyimizi öyrədirik</h3><p>Təslim edəndə sistemi sizə və ailənizə göstəririk.</p></div></div></div></div></section>
<?php }, ['crumb' => [['Haqqımızda', '']]]);
}
function page_projects(): void {
    layout('/gorulen-isler.html', 'Görülən işlər: ağıllı ev və bina layihələri | SmartSystem', 'Heydər Əliyev Mərkəzi, Şuşa İcra Hakimiyyəti, DOST Mərkəzi, KOBİA, Sea Breeze və digər obyektlərdə görülən işlər.', function () {
        phero('Görülən işlər', 'Dövlət obyektləri, yaşayış kompleksləri, restoran, otel və istehsalat.', [['Görülən işlər', '']]);
        $pr = load('projects'); $cs = array_values(array_unique(array_column($pr, 'cat'))); ?>
<section class="tight"><div class="wrap"><div class="filt" role="group" aria-label="Layihə növü"><button type="button" class="on" data-f="">Hamısı</button><?php foreach ($cs as $c): ?><button type="button" data-f="<?= e($c) ?>"><?= e($c) ?></button><?php endforeach; ?></div><div class="grid g3" id="prj"><?php foreach ($pr as $p) media($p); ?></div></div></section>
<?php }, ['crumb' => [['Görülən işlər', '']]]);
}
const EV12 = ['Otaq işıqlarının idarə olunması','Evin ümumi işıqlarının idarə olunması','Tam funksional kombi idarəetməsi','Kondisioner idarəetməsi','Motorlu elektron klapan','Sensorlu otaq termostatı','Su detektoru','Qaz detektoru','Hərəkət detektoru','Maqnit detektoru','Pərdə motoru','Ağıllı qapı kilidi'];
const DOCS = [
 ['SmartSystem təqdimatı', 'Ağıllı ev və bina sistemləri: görülən işlər, məqsədimiz, ağıllı ev layihəsinin imkanları.', '/senedler/smartsystem-teqdimat.pdf', 'smart', 'PDF, 19 səhifə, 4,5 MB'],
 ['ELSMART təqdimatı', 'İstehsalat sahəsi, PLC / SCADA qurğuları, ağıllı otel, sayğac və su idarəetmə layihələri.', '/senedler/elsmart-teqdimat-2026.pdf', 'elsmart', 'PDF, 21 səhifə, 5,2 MB'],
 ['ELSMART kataloqu 2025', 'Sensorlu açarlar, termostatlar, aktuatorlar, sensorlar, qapı kilidləri və texniki göstəricilər.', '/senedler/elsmart-kataloq-2025.pdf', 'kataloq', 'PDF, 32 səhifə, 7,3 MB'],
];
function doc_cards(bool $luks = false): void { ?><div class="docs<?= $luks ? ' d4' : '' ?>"><?php if ($luks): ?><a href="/layihe-numunesi.html"><span class="dp"><img src="/images/sened/luks-plan-s.webp" alt="Lüks Residence: ağıllı ev qurğularının planı" loading="lazy"></span><b>Lüks Residence</b><span>Layihələrimizdən bir nümunə. Layihələrimizi bu formada təqdim edirik.</span><i>Plan və kabel cədvəli</i></a><?php endif; foreach (DOCS as [$n, $d, $u, $i, $m]): if ($luks) $n = ['elsmart' => 'İstehsalat təqdimatı', 'kataloq' => 'Məhsul kataloqu 2025'][$i] ?? $n; ?><a href="<?= $u ?>" target="_blank" rel="noopener"><span class="dp"><img src="/images/sened/<?= $i ?>.webp" alt="<?= e($n) ?>" loading="lazy"></span><b><?= e($n) ?></b><span><?= e($d) ?></span><i><?= e($m) ?></i></a><?php endforeach; ?></div><?php }
function page_docs(): void {
    layout('/teqdimatlar.html', 'Təqdimatlar və ELSMART kataloqu (PDF) | SmartSystem', 'SmartSystem təqdimatı, ELSMART təqdimatı və ELSMART kataloqu 2025: PDF sənədləri açın və ya yükləyin.', function () {
        phero('Təqdimatlar və kataloq', 'SmartSystem və ELSMART haqqında sənədlər. Açın, baxın və ya yükləyin.', [['Haqqımızda', '/haqqimizda.html'], ['Təqdimatlar və kataloq', '']]); ?>
<section class="tight"><div class="wrap"><?php doc_cards(); ?><p class="note c">Layihənin necə göründüyünü bilmək istəyirsinizsə, <a href="/layihe-numunesi.html">Lüks Residence layihə nümunəsinə</a> baxın.</p></div></section>
<?php }, ['crumb' => [['Haqqımızda', '/haqqimizda.html'], ['Təqdimatlar və kataloq', '']]]);
}
function page_sample(): void {
    layout('/layihe-numunesi.html', 'Ağıllı ev layihəsi nümunəsi: plan və kabel cədvəli | SmartSystem', 'Lüks Residence: ağıllı ev qurğuları quraşdırılmış elektrik və kommunikasiya xətlərinin sxemi. Qurğuların planı, kabel tipləri və hündürlüklər.', function () {
        phero('Lüks Residence', 'Layihələrimizdən bir nümunə. Layihələrimizi bu formada təqdim edirik.', [['Görülən işlər', '/gorulen-isler.html'], ['Lüks Residence', '']]);
        $leg = [['SRV','Server','#e8202a'],['MP','Pərdə motoru','#0aa650'],['KS','Kondisioner','#fff000'],['TR.2','Sensorlu otaq termostatı','#f9c892'],['DS','Su detektoru','#c353a0'],['DH','Hərəkət detektoru','#c353a0'],['DQ','Qaz detektoru','#c353a0']]; ?>
<section class="tight"><div class="wrap"><div class="sec-head"><h2>Ağıllı ev qurğuları quraşdırılmış elektrik və kommunikasiya xətlərinin sxemi</h2></div>
<div class="plan"><a href="/images/sened/luks-plan.webp" target="_blank" rel="noopener"><img src="/images/sened/luks-plan.webp" alt="Lüks Residence mənzilinin planı: server, termostat, pərdə motoru, kondisioner və detektorların yerləri" width="1674" height="1235"></a><div><h3>Plandakı işarələr</h3><ul><?php foreach ($leg as [$k, $n, $c]): ?><li><i style="background:<?= $c ?>"><?= $k ?></i><?= e($n) ?></li><?php endforeach; ?></ul><p class="note">Planı böyütmək üçün şəklin üstünə basın. Sizin obyekt üçün də eyni qaydada plan və kabel cədvəli hazırlayırıq.</p><a class="btn btn-primary" href="/elaqe.html">Ödənişsiz baxış sifariş et</a></div></div></div></section>
<section class="soft"><div class="wrap"><div class="sec-head"><h2>Kabel cədvəli</h2><p>Hər qurğu üçün kabelin haradan başladığı, tipi və harada bitdiyi göstərilir. Hündürlüklər döşəmədən hesablanır.</p></div>
<div class="ctab" tabindex="0" role="region" aria-label="Kabel cədvəli"><table><thead><tr><th>İşarə</th><th>Açıqlanma</th><th>Kabelin başlanğıc nöqtəsi</th><th>Kabel tipi</th><th>Kabelin bitmə nöqtəsi</th></tr></thead><tbody><?php foreach (load('kabel') as $r): ?><tr><?php foreach ($r as $i => $c): ?><<?= $i ? 'td' : 'th scope="row"' ?>><?= e($c) ?></<?= $i ? 'td' : 'th' ?>><?php endforeach; ?></tr><?php endforeach; ?></tbody></table></div><p class="note">Qeyd 1: 3 qrup işıq = 4 × 1.5 və ya 3 × 1.5 (L) + 1 × 2.5 (N).</p></div></section>
<?php }, ['crumb' => [['Görülən işlər', '/gorulen-isler.html'], ['Lüks Residence', '']], 'img' => '/images/sened/luks-plan-s.webp']);
}
function page_certs(): void {
    layout('/sertifikatlar.html', 'ELSMART sertifikatları: ISO 9001, KNX, uyğunluq | SmartSystem', 'ELSMART qurğularının istehsalçısı ALLSMART TECHNOLOGIES MMC-yə verilmiş ISO 9001, KNX və uyğunluq sertifikatları.', function () {
        phero('Sertifikatlar', 'Satdığımız ELSMART qurğularının istehsalçısı ALLSMART TECHNOLOGIES MMC-yə verilmiş sənədlər.', [['Haqqımızda', '/haqqimizda.html'], ['Sertifikatlar', '']]);
        $cs = load('certs'); ?><section class="tight"><div class="wrap"><?php if ($cs): ?><div class="certs"><?php foreach ($cs as $c): ?><a href="<?= e($c['img']) ?>" target="_blank"><img src="<?= e($c['img']) ?>" alt="<?= e($c['name']) ?>" loading="lazy"><b><?= e($c['name']) ?></b><span><?= e($c['desc']) ?></span></a><?php endforeach; ?></div><?php endif; ?><p class="note c">Sənədlərin etibarlılıq müddəti hər birinin altında yazılıb. Yenilənmiş surət lazımdırsa, <a href="<?= e(wa('Salam. Sertifikatın surətini almaq istəyirəm.')) ?>" target="_blank" rel="noopener">WhatsApp-a yazın</a>.</p></div></section><?php
    }, ['crumb' => [['Haqqımızda', '/haqqimizda.html'], ['Sertifikatlar', '']]]);
}
function page_products(): void {
    layout('/mehsullar.html', 'Ağıllı ev məhsulları: server, modul, sensor, açar | SmartSystem', 'Məhsul kataloqu: ağıllı ev modulları, sensorlu elektrik açarları, sensorlar, otel açarları və kilidləri, PLC SCADA avadanlığı.', function () {
        $ps = products_live();
        phero('Məhsullar', 'Ağıllı ev qurğuları və təhlükəsizlik avadanlığı. Qiymət sayına və konfiqurasiyaya görə verilir.', [['Məhsullar', '']], '<div class="search"><input type="search" id="q" placeholder="Ad və ya model: termostat, EL1-SA-12M" aria-label="Məhsul axtarışı"></div>'); ?>
<section class="tight"><div class="wrap"><p id="qn" class="note c" hidden>Heç nə tapılmadı. Modeli WhatsApp-a yazın, dəqiqləşdirək.</p><?php foreach (load('categories') as $k): $l = array_filter($ps, fn($p) => $p['cat'] === $k['slug']); if (!$l) continue; ?><div class="cblock"><div class="sec-head split"><div><h2><?= e($k['name']) ?></h2><p><?= e($k['desc']) ?></p></div><a href="/mehsullar/<?= e($k['slug']) ?>.html">Bölməyə keç <?= ic('arr') ?></a></div><div class="pgrid"><?php foreach ($l as $p) prod_card($p); ?></div></div><?php endforeach; ?></div></section>
<?php }, ['crumb' => [['Məhsullar', '']]]);
}
function page_category(array $k): void {
    $p = '/mehsullar/' . $k['slug'] . '.html'; $c = [['Məhsullar', '/mehsullar.html'], [$k['name'], '']];
    layout($p, $k['name'] . ': qiymət və quraşdırma, Bakı | SmartSystem', cut($k['desc'] . ' Satış, quraşdırma və zəmanət SmartSystem-dən.', 158), function () use ($k, $c) {
        phero($k['name'], $k['desc'], $c); ?><section class="tight"><div class="wrap"><div class="chips"><?php foreach (load('categories') as $x): ?><a href="/mehsullar/<?= e($x['slug']) ?>.html"<?= $x['slug'] === $k['slug'] ? ' class="on"' : '' ?>><?= e($x['name']) ?></a><?php endforeach; ?></div><div class="pgrid"><?php foreach (products_live() as $p) if ($p['cat'] === $k['slug']) prod_card($p); ?></div></div></section><?php
    }, ['crumb' => $c]);
}
function page_product(array $x): void {
    $k = by_slug(load('categories'), $x['cat']) ?? ['slug' => '', 'name' => 'Məhsullar']; $p = '/mehsul/' . $x['slug'] . '.html';
    $c = [['Məhsullar', '/mehsullar.html'], [$k['name'], '/mehsullar/' . $k['slug'] . '.html'], [$x['name'], '']];
    layout($p, cut($x['name'] . ($x['model'] ? ' (' . cut($x['model'], 24) . ')' : ''), 52) . ' | SmartSystem', cut($x['short'] . ' ' . strtok($x['desc'], "\n"), 158), function () use ($x, $c, $k) { ?>
<section class="phero slim"><div class="wrap"><?php crumb($c); ?></div></section>
<section class="tight"><div class="wrap prod"><div class="pfig"><?= pimg($x) ?><?php if (($x['img'] ?? '') === ''): ?><small>Sxematik təsvir</small><?php endif; foreach ($x['imgs'] ?? [] as $g): ?><img src="<?= e($g) ?>" alt="<?= e($x['name']) ?>" loading="lazy"><?php endforeach; ?></div>
<div class="prose"><h1><?= e($x['name']) ?></h1><?php if ($x['model']): ?><p class="model">Model: <?= e($x['model']) ?></p><?php endif; ?><?= md($x['desc']) ?><div class="hero-actions"><a class="btn btn-wa" href="<?= e(wa('Salam. ' . $x['name'] . ($x['model'] ? ' (' . $x['model'] . ')' : '') . ' qiymətini bilmək istəyirəm.')) ?>" target="_blank" rel="noopener"><?= ic('wa') ?>Qiymət soruş</a><button type="button" class="btn btn-line" data-add="<?= e($x['slug']) ?>" data-name="<?= e($x['name']) ?>" data-model="<?= e(cut($x['model'], 40)) ?>"><?= ic('cart') ?><span>Səbətə at</span></button></div>
<?php if ($x['spec']): ?><h2>Texniki göstəricilər</h2><table class="spec"><tbody><?php foreach ($x['spec'] as [$a, $b]): ?><tr><th scope="row"><?= e($a) ?></th><td><?= e($b) ?></td></tr><?php endforeach; ?></tbody></table><?php endif; ?><p class="note">Şəbəkə gərginliyi ilə işləyən qurğuları ixtisaslı elektrik quraşdırmalıdır.</p></div></div></section>
<?php $r = array_values(array_filter(products_live(), fn($y) => $y['cat'] === $x['cat'] && $y['slug'] !== $x['slug'])); if ($r): ?><section class="soft tight"><div class="wrap"><h2><?= e($k['name']) ?></h2><div class="pgrid"><?php foreach (array_slice($r, 0, 4) as $y) prod_card($y); ?></div></div></section><?php endif;
    }, ['crumb' => $c, 'img' => ($x['img'] ?? '') ?: '/images/og.png']);
}
function page_blog(): void {
    layout('/bloq.html', 'Bloq: ağıllı ev, BMS və avtomatlaşdırma | SmartSystem', 'Ağıllı ev, sensorlu açar, bina idarəetmə, PLC SCADA və otel sistemləri haqqında praktik yazılar.', function () { phero('Bloq', 'Sifarişdən əvvəl bilməli olduğunuz məsələlər, sadə dildə.', [['Bloq', '']]); ?><section class="tight"><div class="wrap"><div class="grid g3"><?php foreach (posts_live() as $p) post_card($p); ?></div></div></section><?php }, ['crumb' => [['Bloq', '']]]);
}
function page_post(array $x): void {
    $p = '/bloq/' . $x['slug'] . '.html'; $c = [['Bloq', '/bloq.html'], [$x['title'], '']];
    layout($p, ($x['seo_t'] ?? '') ?: cut($x['title'], 46) . ' | SmartSystem', ($x['seo_d'] ?? '') ?: cut($x['desc'], 158), function () use ($x, $c) { ?>
<article><section class="phero"><div class="wrap narrow"><?php crumb($c); ?><h1><?= e($x['title']) ?></h1><p><?= e($x['desc']) ?></p><p class="by"><time datetime="<?= e($x['date']) ?>"><?= e(az_date($x['date'])) ?></time></p></div></section>
<section class="tight"><div class="wrap narrow prose"><?php if (!empty($x['img'])): ?><img src="<?= e($x['img']) ?>" alt="<?= e($x['title']) ?>"><?php endif; ?><?= md($x['body']) ?></div></section></article>
<?php $r = array_values(array_filter(posts_live(), fn($y) => $y['slug'] !== $x['slug'])); if ($r): ?><section class="soft tight"><div class="wrap"><h2>Digər yazılar</h2><div class="grid g3"><?php foreach (array_slice($r, 0, 3) as $y) post_card($y); ?></div></div></section><?php endif;
    }, ['crumb' => $c, 'type' => 'article', 'img' => ($x['img'] ?? '') ?: '/images/og.png', 'ld' => [['@context'=>'https://schema.org','@type'=>'BlogPosting','headline'=>$x['title'],'description'=>$x['desc'],'datePublished'=>$x['date'],'dateModified'=>$x['mod'] ?? $x['date'],'inLanguage'=>'az','mainEntityOfPage'=>url($p),'image'=>url(($x['img'] ?? '') ?: '/images/og.png'),'author'=>['@id'=>url('/#org')],'publisher'=>['@id'=>url('/#org')]]]]);
}
function page_contact(): void {
    layout('/elaqe.html', 'Əlaqə: ' . cfg('phone') . ' | SmartSystem, Bakı', 'SmartSystem ilə əlaqə: ' . cfg('phone') . ', ' . cfg('address') . '. Ölçü götürmə və texniki təklif ödənişsizdir.', function () { phero('Əlaqə', 'Obyekti qısaca təsvir edin. Ölçü götürmə və texniki təklif ödənişsizdir.', [['Əlaqə', '']]); ?>
<section class="tight"><div class="wrap two"><div><?php foreach ([['phone','Telefon',cfg('phone'),tel()],['wa','WhatsApp','Mesaj yazın',wa()],['mail','E-poçt',cfg('email'),'mailto:'.cfg('email')],['pin','Ünvan',cfg('address'),'https://www.google.com/maps/search/?api=1&query='.rawurlencode(cfg('address'))],['clock','İş saatları',cfg('hours'),'']] as [$i,$n,$t,$u]): ?><div class="info"><span class="ic"><?= ic($i) ?></span><span><b><?= $n ?></b><?php if ($u): ?><a href="<?= e($u) ?>"<?= str_starts_with($u,'http')?' target="_blank" rel="noopener"':'' ?>><?= e($t) ?></a><?php else: ?><span><?= e($t) ?></span><?php endif; ?></span></div><?php endforeach; ?></div><div class="fcard"><h2>Sorğu göndərin</h2><?php lead_form(); ?></div></div></section>
<?php }, ['crumb' => [['Əlaqə', '']], 'nocta' => 1]);
}
function page_404(): void { http_response_code(404); layout('/404', 'Səhifə tapılmadı | SmartSystem', 'Axtardığınız səhifə tapılmadı.', function () { phero('Səhifə tapılmadı', 'Link köhnəlib və ya ünvan səhv yazılıb.', [['404', '']], '<div class="hero-actions"><a class="btn btn-primary" href="/">Ana səhifə</a><a class="btn btn-ghost" href="/mehsullar.html">Məhsullar</a></div>'); }, ['noindex' => 1, 'nocta' => 1]); }

function all_paths(): array {
    $o = [['/', 'Ana səhifə'], ['/xidmetler.html', 'Xidmətlər'], ['/agilli-seher.html', 'Ağıllı şəhər'], ['/agilli-ferma.html', 'Ağıllı ferma'], ['/paketler.html', 'Paketlər'], ['/mehsullar.html', 'Məhsullar'], ['/gorulen-isler.html', 'Görülən işlər'], ['/haqqimizda.html', 'Haqqımızda'], ['/layihe-numunesi.html', 'Layihə nümunəsi: Lüks Residence'], ['/teqdimatlar.html', 'Təqdimatlar və kataloq'], ['/sertifikatlar.html', 'Sertifikatlar'], ['/bloq.html', 'Bloq'], ['/elaqe.html', 'Əlaqə']];
    foreach (load('services') as $s) if ($s['on'] ?? 1) $o[] = ['/xidmet/' . $s['slug'] . '.html', 'Xidmət: ' . $s['name']];
    foreach (load('categories') as $s) $o[] = ['/mehsullar/' . $s['slug'] . '.html', 'Kateqoriya: ' . $s['name']];
    foreach (products_live() as $s) $o[] = ['/mehsul/' . $s['slug'] . '.html', 'Məhsul: ' . $s['name']];
    foreach (posts_live() as $s) $o[] = ['/bloq/' . $s['slug'] . '.html', 'Bloq: ' . $s['title'], $s['mod'] ?? $s['date']];
    return $o;
}
function sitemap(): void {
    header('Content-Type: application/xml; charset=utf-8'); $seo = load('seo');
    echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n" . '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
    foreach (all_paths() as $x) if (empty($seo[$x[0]]['n'])) echo '<url><loc>' . e(url($x[0])) . '</loc>' . (isset($x[2]) ? '<lastmod>' . e($x[2]) . '</lastmod>' : '') . "</url>\n";
    echo '</urlset>';
}
function jout(array $d, int $c = 200): void { http_response_code($c); header('Content-Type: application/json; charset=utf-8'); header('Cache-Control: no-store'); echo json_encode($d, JSON_UNESCAPED_UNICODE); }
function api_lead(): void {
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { jout(['ok' => false], 405); return; }
    $g = fn(string $k, int $n) => mb_substr(trim((string)preg_replace('/[\x00-\x08\x0B-\x1F]/u', ' ', (string)($_POST[$k] ?? ''))), 0, $n);
    if ($g('website', 10) !== '') { jout(['ok' => true]); return; }
    $l = ['id' => bin2hex(random_bytes(6)), 'at' => date('Y-m-d H:i'), 'name' => $g('name', 80), 'phone' => $g('phone', 30), 'type' => $g('type', 60), 'state' => $g('state', 30), 'rooms' => $g('rooms', 6), 'area' => $g('area', 8), 'need' => mb_substr(implode(', ', array_filter(array_merge([$g('light', 30) !== '' ? 'İşıq: ' . mb_strtolower($g('light', 30)) : ''], array_filter((array)($_POST['need'] ?? []), 'is_string')))), 0, 260), 'msg' => $g('msg', 1500), 'page' => $g('page', 160), 'src' => $g('src', 200), 'st' => 'yeni'];
    if ($l['name'] === '' || strlen(preg_replace('/\D/', '', $l['phone'])) < 7) { jout(['ok' => false, 'e' => 'Ad və telefon nömrəsini yazın.'], 422); return; }
    $key = client_key(); $ok = true;
    mutate('rate', function ($d) use ($key, &$ok) { $t = time(); foreach ($d as $k => $v) if (($v['t'] ?? 0) < $t - 3600) unset($d[$k]); $n = $d['L' . $key]['n'] ?? 0; if ($n >= 6) { $ok = false; return $d; } $d['L' . $key] = ['n' => $n + 1, 't' => $d['L' . $key]['t'] ?? $t]; return $d; });
    if (!$ok) { jout(['ok' => false, 'e' => 'Çox sorğu göndərildi. Zəng edin və ya WhatsApp-a yazın.'], 429); return; }
    mutate('leads', function ($d) use ($l) { array_unshift($d, $l); return array_slice($d, 0, 3000); });
    bump('form');
    $to = cfg('notify_email');
    if ($to !== '' && filter_var($to, FILTER_VALIDATE_EMAIL)) @mail($to, '=?UTF-8?B?' . base64_encode('Saytdan yeni sorğu: ' . str_replace(["\r", "\n"], ' ', $l['name'])) . '?=', "Ad: {$l['name']}\nTelefon: {$l['phone']}\nObyekt: {$l['type']}, {$l['state']}, {$l['rooms']} otaq, {$l['area']} m2\nLazımdır: {$l['need']}\nSəhifə: {$l['page']}\n\n{$l['msg']}\n", "From: SmartSystem <noreply@smartsystem.az>\r\nContent-Type: text/plain; charset=UTF-8");
    jout(['ok' => true]);
}
function bump(string $k): void { mutate('stats', function ($d) use ($k) { $t = date('Y-m-d'); $d[$t][$k] = ($d[$t][$k] ?? 0) + 1; ksort($d); return array_slice($d, -400, null, true); }); }
function api_event(): void {
    $k = (string)($_POST['k'] ?? '');
    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST' && in_array($k, ['pv', 'wa', 'tel', 'mail', 'demo'], true) && !preg_match('/bot|crawl|spider|preview|headless/i', $_SERVER['HTTP_USER_AGENT'] ?? 'bot')) bump($k);
    http_response_code(204);
}

function page_cart(): void {
    layout('/sebet.html', 'Səbət | SmartSystem', 'Seçdiyiniz məhsulların siyahısı.', function () { phero('Səbət', 'Siyahını göndərin, qiymət və çatdırılma müddətini yazaq. Bu mərhələdə ödəniş yoxdur.', [['Məhsullar', '/mehsullar.html'], ['Səbət', '']]); ?>
<section class="tight"><div class="wrap two"><div><h2>Seçilmiş məhsullar</h2><div id="cart"></div><p id="cartE" class="note">Səbət boşdur. <a href="/mehsullar.html">Kataloqdan məhsul seçin</a>.</p><a class="btn btn-wa" id="cartW" hidden href="#" data-wa="<?= e(wa()) ?>" target="_blank" rel="noopener"><?= ic('wa') ?>Siyahını WhatsApp-a göndər</a></div>
<div class="fcard"><h2>Qiymət sorğusu</h2><form class="lead" data-lead data-cartform novalidate><div class="f"><label for="l-n">Adınız</label><input id="l-n" name="name" autocomplete="name" required maxlength="80"></div><div class="f"><label for="l-p">Telefon</label><input id="l-p" name="phone" type="tel" autocomplete="tel" inputmode="tel" required maxlength="30" placeholder="050 000 00 00"></div><div class="f"><label for="l-m">Qeyd</label><textarea id="l-m" name="msg" maxlength="700" placeholder="Məsələn: rəngi ağ, quraşdırma da lazımdır"></textarea></div><input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn btn-primary" type="submit">Sorğunu göndər</button><p class="note" role="status">Məlumatınız yalnız sizinlə əlaqə üçün istifadə olunur.</p></form></div></div></section>
<?php }, ['noindex' => 1, 'nocta' => 1, 'crumb' => [['Məhsullar', '/mehsullar.html'], ['Səbət', '']]]);
}
