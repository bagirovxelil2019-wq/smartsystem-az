# Montaj Studio v3

Brauzerdə işləyən video montaj proqramı (CapCut tipli). Server tələb etmir — bütün emal
istifadəçinin cihazında, WebGL2 + WebCodecs ilə aparılır.

- 80 effekt, 81 keçid, 86 motion preseti, 29 mətn animasiyası
- Çoxlaylı timeline, keyframe animasiya (21 easing), maska, blend rejimləri
- AI Rejissor: mətndən ssenari + avtomatik montaj (oflayn və ya öz API açarınla)
- Avto montaj: səssizlik kəsimi, ritm (BPM) sinxronu, şablonlar
- MP4 (H.264, kadr-dəqiq), GIF və PNG ixracı

## İşə salmaq
Statik fayllardır, build lazım deyil. İstənilən statik hostinqə qoyulur.

```
npx serve .
```
