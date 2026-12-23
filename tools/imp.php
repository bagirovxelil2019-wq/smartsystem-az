<?php
// Birdəfəlik şəkil qəbulu: açar olmadan işləmir, yalnız siyahıdakı adları yazır, işdən sonra silinir
declare(strict_types=1);
$k = @file_get_contents('/home/smartpua/site_data/import.key'); $jobs = json_decode((string)@file_get_contents('/home/smartpua/site_data/import.json'), true) ?: [];
if (!$k || strlen($k) < 32 || !hash_equals($k, (string)($_POST['k'] ?? ''))) { http_response_code(403); exit; }
$n = (string)($_POST['n'] ?? ''); if (!in_array($n, $jobs, true)) { http_response_code(422); exit; }
$u = $_FILES['f'] ?? null; if (!$u || $u['error'] || $u['size'] > 9e6) { http_response_code(413); exit; }
$i = @getimagesize($u['tmp_name']); $mk = [2 => 'imagecreatefromjpeg', 3 => 'imagecreatefrompng', 18 => 'imagecreatefromwebp'][$i[2] ?? 0] ?? ''; if (!$mk || $i[0] * $i[1] > 4e7 || !($im = @$mk($u['tmp_name']))) { http_response_code(415); exit; }
$r = min(1, 1200 / max($i[0], $i[1])); $w = (int)($i[0] * $r); $h = (int)($i[1] * $r); $o = imagecreatetruecolor($w, $h); imagefill($o, 0, 0, imagecolorallocate($o, 255, 255, 255)); imagecopyresampled($o, $im, 0, 0, 0, 0, $w, $h, $i[0], $i[1]);
$f = __DIR__ . '/images/' . $n . '.webp'; @mkdir(dirname($f), 0755, true); echo imagewebp($o, $f, 82) ? 'ok' : 'no';
