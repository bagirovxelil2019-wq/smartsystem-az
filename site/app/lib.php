<?php
declare(strict_types=1);
// Bütün dəyişən məlumat webroot-dan KƏNARDA saxlanılır (…/site_data)
define('ROOT', dirname(__DIR__));
define('DATA', getenv('SITE_DATA') ?: dirname(ROOT) . '/site_data');
date_default_timezone_set('Asia/Baku');
mb_internal_encoding('UTF-8');

function e($s): string { return htmlspecialchars((string)$s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }

function data_dir(): string {
    if (!is_dir(DATA)) @mkdir(DATA, 0700, true);
    return DATA;
}
/** Paneldə dəyişilibsə — site_data-dan, yoxsa ilkin məzmundan oxuyur */
function load(string $name): array {
    static $c = [];
    if (isset($c[$name])) return $c[$name];
    foreach ([DATA . "/$name.json", __DIR__ . "/content/$name.json"] as $f) {
        if (is_file($f)) {
            $d = json_decode((string)file_get_contents($f), true);
            if (is_array($d)) return $c[$name] = $d;
        }
    }
    return $c[$name] = [];
}
function save(string $name, array $d): bool {
    $f = data_dir() . "/$name.json";
    $j = json_encode($d, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
    if ($j === false) return false;
    if (is_file($f)) @copy($f, "$f.bak");
    $t = $f . '.' . bin2hex(random_bytes(4)) . '.tmp';
    if (file_put_contents($t, $j, LOCK_EX) === false) return false;
    @chmod($t, 0600);
    return rename($t, $f);
}
/** Eyni anda gələn yazıları itirməmək üçün kilidlə oxu-dəyiş-yaz */
function mutate(string $name, callable $fn): void {
    $l = fopen(data_dir() . "/$name.lock", 'c');
    if (!$l) return;
    flock($l, LOCK_EX);
    $f = DATA . "/$name.json";
    $d = is_file($f) ? (json_decode((string)file_get_contents($f), true) ?: []) : [];
    save($name, $fn($d));
    flock($l, LOCK_UN);
    fclose($l);
}

function cfg(string $k, string $def = ''): string {
    static $s = null;
    if ($s === null) $s = array_merge([
        'name' => 'SmartSystem', 'url' => 'https://smartsystem.az',
        'phone' => '+994 50 999 96 97', 'whatsapp' => '994509999697', 'email' => 'info@smartsystem.az',
        'address' => 'Azure Biznes Mərkəzi, 8 Noyabr pr. 15, Bakı', 'hours' => 'B.e – Cümə, 09:00 – 18:00',
        'instagram' => 'https://www.instagram.com/smartsystem.az/',
        'facebook' => 'https://www.facebook.com/smartsystem.azerbaijan',
        'linkedin' => 'https://www.linkedin.com/company/smartsystem-developments-limited/',
        'tiktok' => 'https://www.tiktok.com/@smartsystem.az',
        'youtube' => '', 'notify_email' => '',
        'ga4' => '', 'gtm' => '', 'gsc' => '', 'pixel' => '',
    ], load('settings'));
    return (string)($s[$k] ?? $def);
}
function tel(): string { return 'tel:' . preg_replace('/[^+\d]/', '', cfg('phone')); }
function wa(string $t = ''): string {
    return 'https://wa.me/' . preg_replace('/\D/', '', cfg('whatsapp')) . ($t !== '' ? '?text=' . rawurlencode($t) : '');
}
function url(string $p): string { return rtrim(cfg('url'), '/') . $p; }

function slugify(string $s): string {
    $s = strtr($s, ['Ə'=>'e','ə'=>'e','I'=>'i','ı'=>'i','İ'=>'i','Ö'=>'o','ö'=>'o','Ü'=>'u','ü'=>'u','Ğ'=>'g','ğ'=>'g','Ş'=>'s','ş'=>'s','Ç'=>'c','ç'=>'c']);
    return trim((string)preg_replace('/[^a-z0-9]+/', '-', mb_strtolower($s)), '-');
}
const AYLAR = ['', 'yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'];
function az_date(string $d): string {
    $t = strtotime($d); return $t ? (int)date('j', $t) . ' ' . AYLAR[(int)date('n', $t)] . ' ' . date('Y', $t) : '';
}

/** Kiçik və təhlükəsiz Markdown: əvvəl hər şey escape olunur, sonra yalnız tanınan işarələr çevrilir */
function md_inline(string $s): string {
    $s = e($s);
    $s = preg_replace('/\*\*(.+?)\*\*/u', '<strong>$1</strong>', $s);
    return preg_replace_callback('/\[([^\]]+)\]\(((?:https?:\/\/|\/|tel:|mailto:)[^\s)]+)\)/u', function ($m) {
        $x = str_starts_with($m[2], 'http') ? ' target="_blank" rel="noopener"' : '';
        return '<a href="' . $m[2] . '"' . $x . '>' . $m[1] . '</a>';
    }, $s);
}
function md(string $t): string {
    $o = ''; $list = ''; $p = [];
    $flushP = function () use (&$o, &$p) { if ($p) { $o .= '<p>' . implode('<br>', $p) . "</p>\n"; $p = []; } };
    $flushL = function () use (&$o, &$list) { if ($list) { $o .= "</$list>\n"; $list = ''; } };
    foreach (preg_split('/\R/u', trim($t)) as $l) {
        $l = rtrim($l);
        if ($l === '') { $flushP(); $flushL(); continue; }
        if (preg_match('/^(#{2,3})\s+(.+)$/u', $l, $m)) { $flushP(); $flushL(); $n = strlen($m[1]); $o .= "<h$n>" . md_inline($m[2]) . "</h$n>\n"; continue; }
        if (preg_match('/^!\[([^\]]*)\]\((\/uploads\/[A-Za-z0-9._-]+)\)$/u', $l, $m)) { $flushP(); $flushL(); $o .= '<img src="' . e($m[2]) . '" alt="' . e($m[1]) . '" loading="lazy">' . "\n"; continue; }
        if (preg_match('/^(-|\d+\.)\s+(.+)$/u', $l, $m)) {
            $flushP(); $k = $m[1] === '-' ? 'ul' : 'ol';
            if ($list !== $k) { $flushL(); $o .= "<$k>"; $list = $k; }
            $o .= '<li>' . md_inline($m[2]) . '</li>'; continue;
        }
        $flushL(); $p[] = md_inline($l);
    }
    $flushP(); $flushL();
    return $o;
}
function cut(string $s, int $n): string {
    $s = trim((string)preg_replace('/\s+/u', ' ', $s));
    return mb_strlen($s) <= $n ? $s : rtrim(mb_substr($s, 0, $n - 1), " ,.;:-") . '…';
}
function posts_live(): array {
    $p = array_values(array_filter(load('posts'), fn($x) => !empty($x['on']) && ($x['date'] ?? '') <= date('Y-m-d')));
    usort($p, fn($a, $b) => strcmp($b['date'], $a['date']));
    return $p;
}
function by_slug(array $l, string $s): ?array { foreach ($l as $x) if (($x['slug'] ?? '') === $s) return $x; return null; }
function products_live(): array { return array_values(array_filter(load('products'), fn($x) => ($x['on'] ?? 1))); }
function client_key(): string { return substr(hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . '|' . date('Y-m-d')), 0, 16); }
