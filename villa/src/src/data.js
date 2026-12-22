export const WA='994509999697';
const F=.15,U=3.98;
// Baxis yerleri: orbit (kenardan) ve ya otaq (icerden)
export const PL={
 heyet:{n:'Həyət 360°',orb:[0,1.8,.8],r:23,a:.42,e:.33,rm:[11,42],near:9},
 qonaq:{n:'Qonaq otağı',p:[-3.6,1.72,-5.2],l:[3.4,1.35,-9.6],z:[-4.6,4.1,-10.9,-4.9],y:F,fov:62},
 metbex:{n:'Mətbəx',p:[-6.5,1.72,5.3],l:[-9,1.3,-4],z:[-9.6,-6.2,-10.6,6],y:F,fov:62},
 yataq:{n:'Yataq otağı',p:[-.1,5.62,-5.3],l:[-3.4,4.8,-10.2],z:[-5.3,.1,-7.6,-4.9],y:U,fov:62},
 hamam:{n:'Hamam',p:[-7.5,5.62,-9.5],l:[-9.3,4.6,-5.0],z:[-10,-7.2,-10.1,-6.6],y:U,fov:62},
 kabinet:{n:'Kabinet',p:[3.9,5.62,-4.95],l:[2.7,4.9,-10.2],z:[1.9,5,-9,-4.8],y:U,fov:62},
 terras:{n:'Terras',p:[-6.6,5.7,4.8],l:[-8.4,4.7,-2],z:[-10.3,-6,-.6,5.8],y:4.02,fov:62},
 hovuz:{n:'Hovuz',p:[4.6,1.65,12],l:[-2.6,1.9,-2],z:[-4.9,4.9,-1.2,17.4],y:0,fov:60},
 qaraj:{n:'Qaraj',p:[6.75,1.8,6.35],l:[8.9,.9,-1.5],z:[6.6,6.9,3.2,6.3],y:.02,fov:64},
 kuce:{n:'Küçə',p:[4.0,1.7,27.0],l:[4.0,2.2,14],z:[-14,14,20.8,27],y:0,fov:60},
 plan1:{n:'1-ci mərtəbə',orb:[0,.6,-2.2],r:29,a:0,e:1.12,rm:[13,40],top:2.98,near:7},
 plan2:{n:'2-ci mərtəbə',orb:[0,4.2,-6.5],r:24,a:0,e:1.02,rm:[11,36],top:6.0,near:7}};
export const CAMS=[['Kamera 1 · Giriş',[1.9,3.3,-1.5],[3.6,.5,3.4]],['Kamera 2 · Darvaza',[-6.6,3.7,21.4],[1.2,.9,20.6]],['Kamera 3 · Qaraj yolu',[10.6,3.3,7.4],[7.4,.2,15]],['Kamera 4 · Hovuz',[-5,4.7,-1.6],[1,-.4,8]]];
export const TONES=[['warm','İsti','#ffb066'],['soft','Yumşaq','#ffdcae'],['cool','Ağ','#eef4ff'],['rose','Qırmızı','#ff6f7f'],['blue','Mavi','#6f8dff']];
export const TRACKS=['Axşam','Dəniz','Səhər'];
// cihazlar: k=novu, p=yer, lv=paket seviyyesi (1 Standart, 2 Premium, 3 Lux, 4 Tehlukesizlik)
export const DEV={
 living:{n:'Qonaq otağının işığı',s:'İşıq',k:'light',lv:1,kw:.18,g:'İşıq'},
 kitchen:{n:'Mətbəx və yemək zalı',s:'İşıq',k:'light',lv:1,kw:.16,g:'İşıq'},
 bed:{n:'Yataq otağının işığı',s:'İşıq',k:'light',lv:1,kw:.1,g:'İşıq'},
 study:{n:'Kabinet və pilləkən',s:'İşıq',k:'light',lv:1,kw:.09,g:'İşıq'},
 facade:{n:'Fasad işıqları',s:'Fasad işığı',k:'light',lv:1,kw:.22,g:'İşıq'},
 garden:{n:'Cığır və bağ işıqları',s:'Bağ işığı',k:'light',lv:1,kw:.14,g:'İşıq'},
 pool:{n:'Hovuz işığı',s:'Hovuz',k:'pool',lv:3,kw:.12,g:'Hovuz və bağ'},
 irr:{n:'Suvarma',s:'Suvarma',k:'sw',lv:3,kw:.35,g:'Hovuz və bağ',on:'Bağ suvarılır',off:'Suvarma dayandı'},
 fire:{n:'Buxarı və ocaq',s:'Buxarı',k:'sw',lv:3,kw:0,g:'İqlim',on:'Ocaq yandı',off:'Ocaq söndü'},
 temp:{n:'Temperatur',s:'İqlim',k:'temp',lv:2,kw:1.1,g:'İqlim'},
 curtL:{n:'Qonaq otağının pərdəsi',s:'Pərdə',k:'cover',lv:2,g:'Pərdə və şəbəkə'},
 curtK:{n:'Yemək zalının pərdəsi',s:'Pərdə',k:'cover',lv:2,g:'Pərdə və şəbəkə'},
 curtB:{n:'Yataq otağının pərdəsi',s:'Pərdə',k:'cover',lv:2,g:'Pərdə və şəbəkə'},
 sheb:{n:'Şəbəkə panellər',s:'Şəbəkə',k:'cover',lv:3,g:'Pərdə və şəbəkə'},
 tv:{n:'Ekran',s:'Ekran',k:'sw',lv:3,kw:.15,g:'Əyləncə və məişət',on:'Ekran yandı',off:'Ekran söndü'},
 music:{n:'Musiqi',s:'Musiqi',k:'music',lv:3,kw:.04,g:'Əyləncə və məişət'},
 door:{n:'Giriş qapısı',s:'Qapı',k:'open',lv:4,g:'Giriş və mühafizə'},
 ped:{n:'Həyət qapısı',s:'Həyət qapısı',k:'open',lv:4,g:'Giriş və mühafizə'},
 gate:{n:'Avtomobil darvazası',s:'Darvaza',k:'open',lv:4,g:'Giriş və mühafizə'},
 garage:{n:'Qaraj qapısı',s:'Qaraj',k:'open',lv:4,g:'Giriş və mühafizə'},
 bell:{n:'Domofon',s:'Domofon',k:'bell',lv:4,g:'Giriş və mühafizə'},
 vac:{n:'Robot tozsoran',s:'Tozsoran',k:'sw',lv:3,kw:.05,g:'Əyləncə və məişət',on:'Tozsoran işləyir',off:'Tozsoran dayandı'},
 ev:{n:'Elektromobil doldurma',s:'Doldurma',k:'sw',lv:3,kw:7.2,g:'Enerji',on:'Maşın dolur',off:'Doldurma dayandı'},
 arm:{n:'Mühafizə',s:'Mühafizə',k:'sw',lv:4,g:'Giriş və mühafizə',on:'Ev mühafizədədir',off:'Mühafizə söndürüldü'}};
// toxunma noqteleri: cihaz, yer, hansi yerlerde gorunur, normal (orbitde arxada qalmasin)
export const HS=[
 ['living',[1.6,2.35,-9.6],'qonaq'],['tv',[4.95,2.3,-9.6],'qonaq'],['fire',[4.9,.85,-9.6],'qonaq'],['curtL',[-2.6,1.9,-4.5],'qonaq'],['temp',[-5.2,1.6,-7.4],'qonaq'],['music',[2.35,.75,-8.95],'qonaq'],['door',[4.4,1.5,-4.1],'qonaq'],['vac',[0,0,0],'qonaq'],
 ['kitchen',[-8.25,2.1,2.45],'metbex'],['curtK',[-6.02,1.8,.6],'metbex'],['temp',[-10.6,1.7,4.1],'metbex'],['music',[-10.3,1.5,-6],'metbex'],
 ['bed',[-2.5,5.95,-8.2],'yataq'],['curtB',[-3.9,5.6,-4.5],'yataq'],['sheb',[-1,6.4,-3.9],'yataq'],['temp',[-5.95,5.5,-8.5],'yataq'],
 ['bed',[-8.4,6.3,-8],'hamam'],['temp',[-6.2,5.45,-6.7],'hamam'],['music',[-6.4,4.9,-7.9],'hamam'],
 ['ev',[10.6,1.5,3],'qaraj'],['garage',[8.2,2.2,6.8],'qaraj'],['facade',[8.2,3.4,1.2],'qaraj'],
 ['living',[1.6,2.3,-9.6],'plan1'],['kitchen',[-8.25,1.4,2.4],'plan1'],['tv',[4.95,2.3,-9.6],'plan1'],['door',[4.4,1.6,-4.1],'plan1'],['curtL',[-2.6,1.9,-4.5],'plan1'],['garage',[8.2,1.4,7],'plan1'],['pool',[0,0,6],'plan1'],['garden',[-9.5,.6,10.8],'plan1'],
 ['@qonaq',[-1.6,.6,-7.4],'plan1'],['@metbex',[-8.2,.6,-5.4],'plan1'],['@qaraj',[8.2,.5,2.4],'plan1'],
 ['bed',[-2.5,5.6,-8.2],'plan2'],['study',[3.4,5.6,-8.6],'plan2'],['sheb',[0,5.4,-3.9],'plan2'],['curtB',[-3.9,5.4,-4.5],'plan2'],
 ['@yataq',[-2.4,4.6,-6.2],'plan2'],['@hamam',[-8.6,4.6,-6.6],'plan2'],['@kabinet',[3.4,4.6,-6.9],'plan2'],['@terras',[-8.2,4.6,2.6],'plan2'],
 ['study',[3.4,5.85,-8.6],'kabinet'],['sheb',[2.2,5.6,-3.9],'kabinet'],['music',[1.6,5.2,-9.4],'kabinet'],
 ['facade',[-8.4,6.6,-3.9],'terras'],['pool',[0,0,6],'terras hovuz heyet',[0,1,0]],['garden',[-15.8,.7,4],'terras'],['bed',[-2.2,5.4,-4],'terras'],
 ['facade',[0,3,-3.1],'hovuz heyet',[0,.1,1]],['sheb',[-2.2,5.6,-3.8],'hovuz heyet',[0,.1,1]],['door',[4.4,1.6,-4],'hovuz heyet',[0,.1,1]],['fire',[3.75,.8,3.2],'hovuz'],['garden',[-12.1,.7,8.8],'heyet hovuz',[0,1,0]],['kitchen',[-5.5,1.7,2],'hovuz'],
 ['irr',[13.6,.4,3],'heyet',[0,1,0]],['kitchen',[-8.2,2,6.5],'heyet',[0,.1,1]],['garage',[8.2,1.4,7],'heyet hovuz',[0,.1,1]],['gate',[8.2,1.2,18.8],'heyet kuce',[0,.3,1]],
 ['bell',[1.98,1.42,19.2],'kuce',[0,0,1]],['ped',[0,1.3,18.8],'kuce heyet',[0,.3,1]],['garden',[-13,5.4,21.8],'kuce'],['garage',[8.2,1.4,7],'kuce']];
export const SC=[
 ['arrive','Evə gəliş','Darvaza, qaraj, işıq',18.7,'Maşın yaxınlaşır, darvaza açılır'],
 ['guests','Qonaq axşamı','Hər yer işıqlı, musiqi',20.1,'Bütün işıqlar yanır, musiqi başlayır'],
 ['cinema','Kino','Pərdə bağlı, işıq 20%',21,'Pərdə bağlanır, ekran yanır'],
 ['party','Hovuz gecəsi','Rəngli su, ritm',22,'Hovuz rəng dəyişir, musiqi başlayır'],
 ['night','Gecə','Hamısı bağlı, mühafizə',23.2,'Şəbəkələr örtülür, ev mühafizədədir'],
 ['dawn','Səhər','Pərdə açılır',7.1,'Pərdə açılır, işıq yumşaq artır'],
 ['away','Evdən çıxış','Hamısı sönür',8.6,'İşıqlar söndü, qapılar kilidləndi'],
 ['water','Suvarma','Bağ, 20 dəqiqə',6.7,'Bağ suvarılır'],
 ['leisure','Evdə istirahət','Hər yer açıq, sakit musiqi',12,'Pərdələr açıldı, musiqi sakitdir'],
 ['alarm','Həyəcan testi','Hərəkət, işıq, bildiriş',2.23,'Darvazada hərəkət var']];
const off={living:0,kitchen:0,bed:0,study:0,facade:0,garden:0,pool:0,party:0,tv:0,fire:0,irr:0,alarm:0,curtL:0,curtB:0,curtK:0,sheb:0,gate:0,garage:0,door:0,ped:0,arm:0,music:0,vac:0,ev:0,tone:'warm',temp:22};
export const PRE={
 arrive:{...off,living:.8,kitchen:.8,study:.5,facade:1,garden:1,pool:1,fire:1,music:1},
 guests:{...off,living:1,kitchen:1,bed:.5,study:.6,facade:1,garden:1,pool:1,fire:1,ped:1,door:1,music:1},
 cinema:{...off,living:.2,kitchen:0,facade:.4,garden:.4,pool:.5,tv:1,fire:1,curtL:1,temp:21},
 party:{...off,living:1,kitchen:1,study:.4,bed:.3,facade:.7,garden:1,pool:1,party:1,fire:1,music:2,tone:'rose'},
 night:{...off,ev:1,bed:.12,facade:.22,garden:.45,curtL:1,curtB:1,curtK:1,sheb:1,arm:1,temp:20},
 dawn:{...off,bed:.25,kitchen:.8,living:.3,music:3,temp:22},
 away:{...off,vac:1,curtL:1,curtB:1,curtK:1,sheb:1,arm:1,temp:18},
 water:{...off,irr:1,garden:.3,sheb:1,curtB:1},
 leisure:{...off,music:3},
 alarm:{...off,facade:1,garden:1,living:.6,bed:.5,sheb:1,curtL:1,curtB:1,curtK:1,arm:1,alarm:1}};
export const VOICE=[['Bütün işıqları yandır',{living:1,kitchen:1,bed:1,study:1,facade:1,garden:1}],['Bütün işıqları söndür',{living:0,kitchen:0,bed:0,study:0,facade:0,garden:0}],['Pərdələri bağla',{curtL:1,curtB:1,curtK:1}],['Pərdələri aç',{curtL:0,curtB:0,curtK:0,sheb:0}],['Darvazanı aç',{gate:1}],['Temperatur 22 olsun',{temp:22}],['Bağı sula',{irr:1}],['Musiqini aç',{music:1}],['Hovuzu rəngli et',{pool:1,party:1}],['Tozsoranı işə sal',{vac:1}],['Evi mühafizəyə al',{arm:1,door:0,ped:0,gate:0,garage:0}]];
export const DAYS=['Bazar ertəsi','Çərşənbə axşamı','Çərşənbə','Cümə axşamı','Cümə','Şənbə','Bazar'],DS=['B.e','Ç.a','Çər','C.a','Cüm','Şən','Baz'];
export const plan0=d=>d<5?[[6.5,'water'],[7,'dawn'],[8.5,'away'],[d===4?18.5:19.25,'arrive'],[21,'cinema'],[23.25,'night']]:[[7,'water'],[8.5,'dawn'],[11,'leisure'],[d===5?18.5:18,'guests'],[d===5?23.5:22.5,'night']];
export const PACKS=[['Standart','Başlanğıc üçün',['Sensorlu işıq açarları','İşıq ssenariləri: gecə, qonaq, çıxış','Mobil tətbiqdən idarə','Hərəkət sensoru ilə koridor işığı','Quraşdırma və istifadəçi təlimi'],[1]],['Premium','Ən çox seçilən',['Standartdakı hər şey','Kondisioner və isitmə nəzarəti','Avtomatik pərdə və jalüz','Qapı-pəncərə sensorları','Su sızması bildirişi','Divar paneli ilə idarə'],[1,2]],['Lux','Villa üçün',['Premiumdakı hər şey','Multiroom audio','Fərdi ssenarilər və səslə idarə','Server əsaslı mərkəzi idarəetmə','Hovuz, suvarma, darvaza inteqrasiyası','Prioritet texniki dəstək'],[1,2,3]],['Təhlükəsizlik','Ayrıca və ya əlavə',['IP video nəzarət kameraları','Yaddaş qurğusu və arxiv','Siqnalizasiya və sirena','Video domofon','Kart və ya barmaq izi ilə giriş','Telefona canlı baxış və bildiriş'],[4]]];
export const WORKS=[['Heydər Əliyev Mərkəzi','İctimai obyekt'],['Şuşa İcra Hakimiyyəti','Dövlət obyekti'],['Baku Bay Restaurant','HoReCa'],['Ferrari Baku','Showroom'],['DOST Mərkəzi','İctimai obyekt'],['Rich MTK','Yaşayış kompleksi']];
export const SVC=[['Ağıllı ev','İşıq, iqlim, pərdə, audio və təhlükəsizliyin vahid idarəsi: telefondan, paneldən və ya səslə.'],['Bina idarəetmə (BMS)','Çoxmərtəbəli binalar və biznes mərkəzləri üçün mərkəzi monitorinq, enerji nəzarəti, avtomatlaşdırma.'],['Təhlükəsizlik sistemləri','Video nəzarət, siqnalizasiya, domofon, giriş-çıxış nəzarəti, 24/7 qeydiyyat.'],['Ağıllı ferma','Suvarma, istixana iqlimi, torpaq sensorları, uzaqdan idarəetmə.'],['Layihələndirmə','Texniki layihə, kabel sxemi, avadanlıq seçimi, büdcə.'],['Servis və dəstək','Zəmanət, proqram yeniləmələri, texniki dəstək.']];
export const FAQ=[['Qiymət nədən asılıdır?','Obyektin sahəsindən, otaq sayından və seçilən avadanlıqdan. Dəqiq büdcəni ölçüdən sonra 24 saat ərzində hazırlayırıq.'],['Sistemi telefondan idarə etmək olar?','Bəli. Bütün paketlərdə mobil tətbiq var. Premiumda divar paneli, Luxda səslə idarə əlavə olunur.'],['Təmiri bitmiş evə quraşdırmaq mümkündür?','Əksər hallarda bəli. Hansı həllin uyğun olduğunu obyektə baxışdan sonra deyirik.'],['Təhlükəsizliyi ayrıca sifariş etmək olar?','Bəli. Təhlükəsizlik paketi təkbaşına və ya digər paketlərə əlavə kimi quraşdırılır.'],['Quraşdırmadan sonra dəstək varmı?','Bəli: zəmanət, proqram yeniləmələri və 24/7 texniki dəstək.']];
export const FORM={type:['Villa','Mənzil','Ofis','Bina'],area:['100 m²-dək','100–250 m²','250–500 m²','500 m²-dən çox'],need:['İşıq','İqlim','Pərdə','Musiqi','Hovuz və bağ','Təhlükəsizlik']};
// film: her massiv bir kadr; kadrlar arasinda yumsaq kecid
export const FILM=[
 [[-.2,[0,1.75,17.4],[0,2.75,0],46],[.18,[0,1.75,16.9],[0,2.75,0],46],[.45,[.1,1.75,21.2],[1.6,2.0,12],50],[.72,[2.2,1.75,26],[6.5,1.7,19],54],[.9,[3.6,1.7,26.8],[7.6,1.5,18],54],[1.15,[4.4,1.75,26.6],[8.2,1.5,16],54],
  [1.38,[4.2,5.2,21.5],[3.4,2.2,4],54],[1.54,[3.0,3.2,10.6],[3.9,1.8,-5],56],[1.66,[4.25,1.78,2.4],[4.35,1.6,-6],58],[1.75,[4.45,1.7,-3.0],[3.8,1.5,-9.6],62],[1.83,[4.4,1.68,-5.5],[2.2,1.45,-10],62],[1.92,[3.2,1.68,-5.98],[-1.6,1.4,-9.8],62],[2.03,[-.6,1.68,-5.4],[3.4,1.45,-9.8],60],[2.14,[-2.5,1.68,-5.6],[4.8,1.5,-9.6],56],[2.5,[-2.9,1.68,-5.8],[4.8,1.5,-9.6],55]],
 [[2.5,[-2.2,1.7,9.6],[.9,3.6,-4],54],[2.86,[-2.7,1.65,10.6],[.6,3.7,-4],54],[3.5,[-3.0,1.6,11.4],[.6,3.7,-4],54]],
 [[3.5,[-6.7,3.75,21.7],[1.0,1.0,20.4],58],[4.0,[-6.5,3.65,21.5],[1.2,1.0,20.4],55],[4.46,[-6.4,3.6,21.5],[1.3,1.0,20.4],53]],
 [[4.46,[-.35,5.7,-9.3],[-4.6,5.0,-5.8],62],[4.98,[-.15,5.7,-9.9],[-4.6,5.05,-5.5],62],[5.48,[-.1,5.7,-10.3],[-4.4,5.1,-5.1],62]],
 [[5.48,[17.5,13.4,25.5],[0,1.2,1.5],42],[5.96,[20.2,15.8,23.2],[0,.8,1.5],38],[6.16,[20.6,15.6,22.6],[0,.8,1.5],39],[6.5,[13,7,20],[0,1.6,0],46],[6.84,[4.7,1.7,12.4],[-2.6,2.1,-2],58],[7.3,[4.5,1.7,11.6],[-2.8,2.1,-2],58]]];
export const BEAT=['Telefonunuz yaxınlaşır, ev hazırlaşır','Qapı sizi tanıyır və açılır','Ev gecəyə hazırlaşır','Kamera 2 küçədə hərəkət gördü','Yad adam getdi, ev sakitdir','Siz çıxdınız, işıqlar söndü','Gündüz enerjisi dam panellərindən gəlir'];
export const HRS=[19.35,19.67,20.5,23.17,26.23,31.1,36.5,43.33];
export const FS=[
 {...off,living:1,kitchen:.9,bed:.8,study:.6,facade:1,garden:1,pool:1,fire:1,ped:1},
 {...off,living:.9,kitchen:.9,bed:.4,study:.5,facade:1,garden:1,pool:1,fire:1,gate:1,garage:1},
 {...off,living:.22,facade:.6,garden:.7,pool:.8,tv:1,fire:1,curtL:1},
 {...off,living:0,bed:.45,study:.15,facade:.3,garden:.55,pool:.45,sheb:1,curtL:1,curtK:1,arm:1},
 {...off,facade:1,garden:1,pool:.2,sheb:1,curtL:1,curtB:1,curtK:1,arm:1,alarm:.35},
 {...off,bed:.18,kitchen:.7},
 {...off,irr:1,arm:1},
 {...off,living:1,kitchen:.9,bed:.7,study:.6,facade:1,garden:1,pool:1,fire:1}];

// ---------------- hekayeler: canli 3D evde oynayir ----------------
const P0=PRE.arrive;
export const STORY={
 return:{t:'Evə gəliş',s:'Bazar ertəsi, 18:40',c:'st-return',f:[
  {d:8.5,h:18.67,a:[[6.4,1.75,27],[7.6,1.5,17],56],b:[[6.9,1.8,26.2],[7.9,1.4,15],54],set:{...P0,living:0,kitchen:0,music:0,fire:0,study:0,bed:0},go:'arrive',x:'Maşın yaxınlaşır. Sistem onu tanıyır, darvaza açılır.'},
  {d:4.5,h:18.7,a:[[3.6,2.6,14],[8.2,1.1,5],52],b:[[4.6,2.2,12.6],[8.2,1.1,4],52],x:'Qaraj qapısı qalxır, həyət yolu işıqlanır.'},
  {d:6,h:18.75,a:[[2.6,1.8,5.6],[4.3,1.5,-5],54],b:[[3.6,1.75,2.2],[4.4,1.5,-5],54],set:{door:1},man:[[4.35,0,3.4],[4.35,.15,-3.4]],x:'Giriş qapısı telefonu tanıyıb açılır.'},
  {d:6,h:18.8,a:[[4.3,1.7,-5.2],[-3.4,1.2,-9.8],62],b:[[2.8,1.7,-5.2],[-3.6,1.2,-9.6],62],set:{door:0,living:.9,temp:22},x:'Qonaq otağı isti işıqla və 22 dərəcə ilə qarşılayır.'},
  {d:6,h:18.95,a:[[-6.4,1.7,5.2],[-9,1.2,-5],62],b:[[-6.6,1.7,3.4],[-9,1.2,-6],62],set:{kitchen:1,music:1},x:'Mətbəxdə işıq yanır, musiqi başlayır.'},
  {d:8,h:20.6,a:[[-2.6,1.68,-5.6],[4.8,1.5,-9.6],58],b:[[-3.2,1.68,-5.9],[4.8,1.5,-9.6],55],set:{living:.2,kitchen:0,tv:1,fire:1,curtL:1,music:0},sit:1,x:'Axşam filmi: pərdə bağlanır, işıq 20 %-ə düşür.'}]},
 guest:{t:'Qonaq axşamı',s:'Şənbə, 19:50',c:'st-guest',f:[
  {d:7,h:19.83,cam:1,set:{...PRE.arrive,music:0},guest:[[5.5,0,20.2],[.55,0,19.75],2.9],x:'Qonaq zəngi basır. Kimin gəldiyini telefonda görürsünüz.'},
  {d:8,h:19.9,a:[[1.5,1.75,7.6],[0,1.5,18],52],b:[[1.7,1.75,5.6],[0,1.4,16],54],set:{ped:1,facade:1,garden:1},guest:[[0,0,20.2],[0,0,13.6]],x:'Bir toxunuş: həyət qapısı açılır, cığır işıqlanır.'},
  {d:7,h:20.1,a:[[-3.2,1.7,13.4],[1.4,2.2,-3],56],b:[[-2.8,1.8,11],[1.6,2.2,-3],56],set:{ped:0,living:1,kitchen:1,fire:1,pool:1},x:'Hovuz, ocaq və fasad birlikdə yanır.'},
  {d:6.5,h:20.3,a:[[-6.3,1.7,-1.6],[-9.2,1.1,3.4],60],b:[[-6.4,1.7,-.4],[-9.2,1.1,3.8],60],set:{music:1},x:'Yemək zalı isti işıqda, musiqi bütün otaqlarda.'},
  {d:7,h:22,a:[[4.6,1.7,13],[-2,2,-2],58],b:[[3.6,2.6,14.6],[-1,2,-2],56],set:{party:1,music:2,facade:.7},x:'Gecəyə doğru hovuz musiqi ilə rəng dəyişir.'},
  {d:7,h:23.6,a:[[13,9,21],[0,1.5,0],46],b:[[15.5,11,20],[0,1.5,0],44],set:{...PRE.night},x:'Qonaqlar gedir, ev özü bağlanır və mühafizəyə keçir.'}]},
 lights:{t:'Həyət işıqları',s:'Hər axşam',c:'st-lights',f:[
  {d:6,h:18.5,a:[[14,8,21],[0,1.6,0],46],b:[[11,6.5,20.5],[0,1.8,0],46],set:{...PRE.leisure,music:0},x:'Gün batır. Sensor işığın azaldığını hiss edir.'},
  {d:6,h:19.5,a:[[0,1.75,17],[0,2.7,0],50],b:[[0,1.75,14.6],[0,2.7,0],50],set:{facade:1,garden:1,pool:1,living:.6,kitchen:.6,study:.4,bed:.4},x:'Fasad, cığır və hovuz işıqları birlikdə yanır.'},
  {d:7,h:20.2,a:[[-4.6,1.5,17],[1,.6,12],56],b:[[-3.8,1.5,16.2],[1,.6,11],56],man:[[.4,0,17.4],[2.5,0,9]],x:'Kim keçirsə, cığır onun üçün gücləşir.'},
  {d:6,h:20.6,a:[[-6.4,5.7,5.3],[-9,4.9,-2],62],b:[[-6.5,5.7,4.2],[-9,5,-2],62],x:'Terrasda asma lampalar yanır.'},
  {d:7,h:23.3,a:[[9,12,24],[0,1,1],46],b:[[12,14,23],[0,1,1],44],set:{facade:.2,garden:.35,living:0,kitchen:0,study:0,bed:.2,pool:.3},x:'23:00-dan sonra yalnız zəif istiqamət işıqları qalır.'}]},
 security:{t:'İcazəsiz giriş',s:'Gecə, 02:14',c:'st-security',f:[
  {d:7,h:2.2,a:[[-7,1.75,26.4],[5,1.4,20],54],b:[[-5,1.75,26.4],[4,1.4,20],54],set:{...PRE.night,bed:0,facade:0,garden:.12},guest:[[11,0,20.2],[3.4,0,20]],x:'Küçədə yad adam görünür. Ev hələ sakitdir.'},
  {d:6.5,h:2.23,cam:1,guest:[[3.4,0,20],[.6,0,19.8],2.9],x:'Kamera hərəkəti tanıyır və yazmağa başlayır.'},
  {d:7,h:2.24,a:[[0,1.75,16.5],[0,2.6,0],54],b:[[0,1.75,14.6],[0,2.6,0],54],set:{alarm:1,facade:1,garden:1,living:.6},chime:1,x:'Bütün həyət işıqlanır, sirena səslənir.'},
  {d:6.5,h:2.25,a:[[-.3,5.65,-6.4],[-3.2,4.8,-9.8],60],b:[[-.5,5.65,-6.7],[-3.2,4.8,-9.8],58],set:{alarm:0,bed:.45},wake:1,x:'Telefonunuza bildiriş gəlir: şəkil, vaxt, kamera.'},
  {d:6.5,h:2.27,cam:1,set:{alarm:1},guest:[[.6,0,20.2],[13,0,20.4]],x:'Yad adam uzaqlaşır, kamera onu izləyir.'},
  {d:6.5,h:2.4,a:[[12,9,22],[0,1.2,0],46],b:[[14.5,11,21],[0,1.2,0],44],set:{...PRE.night,bed:0},x:'Həyət yoxlanıldı. Ev yenidən mühafizədədir.'}]}};
export const ROOMS={1:[['qonaq','Qonaq otağı',0,-7.6],['metbex','Mətbəx və yemək',-8.25,-3.6],['hovuz','Hovuz',0,5],['qaraj','Qaraj',8.2,1.8]],2:[['yataq','Yataq otağı',-2.5,-7.4],['hamam','Hamam',-8.4,-7.4],['kabinet','Kabinet',3.4,-7.4],['terras','Terras',-8.2,1.6]]};
export const RTX={qonaq:'Sensorlu açar, kino ssenarisi, avtomatik pərdə, robot tozsoran',metbex:'İşıq ssenariləri, su sızması bildirişi, multiroom audio',hovuz:'Rəngli hovuz işığı, suvarma, cığır sensorları',qaraj:'Avtomatik qapı, elektromobil doldurma, enerji batareyası',yataq:'Səhər ssenarisi, şəbəkə panellər, iqlim',hamam:'Döşəmə isitməsi, gecə işığı, sızma sensoru',kabinet:'Səssiz iqlim, multiroom audio, şəbəkə panellər',terras:'Asma lampalar, xarici audio, hərəkət sensoru'};
