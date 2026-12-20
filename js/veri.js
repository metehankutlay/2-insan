/* Sitenin bütün içeriği. Ad kesinleşince yalnızca site.ad değişir.
   ÖRNEK İÇERİK: başlıklar plandan; süre, maliyet ve zorluk değerleri tasarımı göstermek için yazıldı. */
window.VERI = {
  site: {
    ad: "Platform adı",
    slogan: "Biz denedik, sen de yapabilirsin.",
    tanim: "İki beyaz yakalı arkadaşız. Mesaiden sonra ve hafta sonlarında bir şeyler deniyoruz: zeytinlik, koşu, padel, teleskop, köy kahvesi. Kaç lira, kaç hafta sonu tuttuğunu, olmayınca neden olmadığını yazıyoruz ki sen de ilk adımı atabilesin."
  },

  turler: {
    podcast: { ad: "Podcast", fiil: "Dinle" },
    video:   { ad: "Video",   fiil: "İzle" },
    blog:    { ad: "Yazı",    fiil: "Oku" }
  },

  konular: ["Toprak", "Hareket", "Doğa", "Merak", "Kültür", "Sohbet"],

  icerikler: [
    { id: "ilk-kayit", tur: "podcast", konu: "Sohbet", baslik: "İlk kez podcast kaydediyoruz",
      ozet: "Mikrofonu ilk kez açıyoruz: kimiz, neden mesaiden sonra, bu sitede ne bulacaksın. Aksaklıkları kesmeden bırakıyoruz.",
      sure: "38 dk", maliyet: "₺0", zorluk: 1, zaman: "1 akşam",
      ilkAdim: "Telefonunun ses kaydedicisini aç, beş dakika boyunca ertelediğin bir şeyi anlat. Dinlemeden kaydet.",
      kaynaklar: ["Ev kaydı için ses rehberi: oda yankısını azaltmak", "Bölüm notları ve transkript bu sayfada yayınlanacak"] },
    { id: "zeytinlik-karar", tur: "video", konu: "Toprak", deneyim: "zeytinlik-101", baslik: "Zeytinlik 1: Karar ve arayış",
      ozet: "Neden zeytin, neden şimdi, bütçe nereye kadar? İlan sitelerinden köy muhtarına kadar arayışın ilk ayı.",
      sure: "18 dk", maliyet: "₺1.800", zorluk: 3, zaman: "4 hafta sonu",
      ilkAdim: "İlgilendiğin bölgede üç ilan kaydet ve her birinin yola ne kadar sürdüğünü not et." },
    { id: "zeytinlik-butce", tur: "blog", konu: "Toprak", deneyim: "zeytinlik-101", baslik: "Zeytinlik için ilk bütçe listesi",
      ozet: "Arazinin dışında kalan kalemler: noter, yol, ekipman, işçilik. Hangisini atlarsak pişman olacağımızı yazdık.",
      sure: "7 dk okuma", maliyet: "₺0", zorluk: 2, zaman: "1 akşam",
      ilkAdim: "Kendi listeni çıkar: arazi bedelinin yanına en az altı kalem daha yaz." },
    { id: "yoruk-motifleri", tur: "podcast", konu: "Kültür", baslik: "Bir Yörük motifinin hikâyesi",
      ozet: "Bir kilimdeki tek bir sembolün peşine düşüyoruz: ne anlatıyor, kim dokudu, bugün kim hatırlıyor.",
      sure: "52 dk", maliyet: "₺0", zorluk: 1, zaman: "2 akşam",
      ilkAdim: "Evindeki en eski dokumaya bak, bir motifini çiz ve büyüklerinden birine sor." },
    { id: "ilk-sup", tur: "video", konu: "Hareket", baslik: "İlk SUP dersi",
      ozet: "Göle kiralık ekipmanla gidiyoruz: ders ücreti, kaç kez düştüğümüz, ertesi gün ağrıyan yerler.",
      sure: "14 dk", maliyet: "₺1.200", zorluk: 2, zaman: "1 hafta sonu",
      ilkAdim: "Sana en yakın kiralama noktasını bul ve hafta içi fiyatını sor; hafta sonundan ucuz olabilir." },
    { id: "kosu-mesai", tur: "blog", konu: "Hareket", deneyim: "kosu", baslik: "Mesaiyle haftada üç koşu",
      ozet: "Sabah mı akşam mı, öğle arası mümkün mü? Takvime sığdırma denemesinin ilk sekiz haftası.",
      sure: "6 dk okuma", maliyet: "₺3.500", zorluk: 2, zaman: "8 hafta",
      ilkAdim: "Bu hafta takviminde iki yarım saatlik boşluğu toplantı gibi işaretle." },
    { id: "padel-ilk-mac", tur: "video", konu: "Hareket", baslik: "Padel: sıfırdan ilk maç",
      ozet: "Kortu kiralamak, raket seçmek, kuralları maç içinde öğrenmek. Dört kişilik ilk maçın tamamı.",
      sure: "22 dk", maliyet: "₺900", zorluk: 2, zaman: "1 akşam",
      ilkAdim: "Kort ücretini dört kişiye bölünce kaç lira ettiğini hesapla, üç arkadaşına sor." },
    { id: "koy-kahvesi", tur: "podcast", konu: "Sohbet", baslik: "Köy kahvesinde bir akşam",
      ozet: "Bir köy kahvesinde çay eşliğinde: köyün eskisi, gençlerin gidişi, kahvenin değişmeyen kuralları.",
      sure: "47 dk", maliyet: "₺250", zorluk: 1, zaman: "1 akşam",
      ilkAdim: "Bir sonraki yol molanı şehir dışında, bir köy kahvesinde ver." },
    { id: "cadirda-ilk-gece", tur: "video", konu: "Doğa", baslik: "Doğa yürüyüşü ve çadırda ilk gece",
      ozet: "Gündüz 12 kilometrelik bir parkur, akşam ilk kez çadır kurmak. Soğuk, ses, uykusuzluk ve sabah.",
      sure: "26 dk", maliyet: "₺4.200", zorluk: 3, zaman: "1 hafta sonu",
      ilkAdim: "Çadır satın alma; önce kiralık bir set ile bahçede ya da balkonda bir gece dene." },
    { id: "teleskop-saturn", tur: "blog", konu: "Merak", deneyim: "teleskop", baslik: "Teleskopla Satürn'ü bulmak",
      ozet: "İkinci el bir teleskop, bir yıldız haritası uygulaması ve şehir ışıkları. Halkaları görene kadar geçen akşamlar.",
      sure: "9 dk okuma", maliyet: "₺6.500", zorluk: 3, zaman: "5 akşam",
      ilkAdim: "Bu gece çıplak gözle en parlak gezegeni bul; uygulama yeter." },
    { id: "siir-cagrisi", tur: "podcast", konu: "Kültür", cagri: "siir", baslik: "Mesai sonrası dizeler",
      ozet: "Şiir çağrısının ilk bölümü: neden şiir, gönderilen dizeleri nasıl okuyacağız, telif ve izin.",
      sure: "40 dk", maliyet: "₺0", zorluk: 1, zaman: "1 akşam",
      ilkAdim: "Eve dönüş yolunda gördüğün bir şeyi dört dizeye sığdır." },
    { id: "mikroskop-mutfak", tur: "blog", konu: "Merak", baslik: "Mikroskopla mutfaktaki dünya",
      ozet: "Tuz, şeker, bir damla göl suyu. Çocuk mikroskobu ile yetişkin merakı arasında bir akşam.",
      sure: "5 dk okuma", maliyet: "₺1.100", zorluk: 1, zaman: "1 akşam",
      ilkAdim: "Telefon kamerasına bir damla su koy: basit bir makro mercek gibi çalışır." }
  ],

  deneyimler: [
    { id: "zeytinlik-101", baslik: "Zeytinlik 101", konu: "Toprak", durum: "yasiyor", yer: "zeytinlik",
      ozet: "İki kişi, hiç tarım bilmeden küçük bir zeytinlik almaya çalışıyor. Vazgeçmediğimiz sürece bu deneyim yaşıyor; her yeni adım yeni bir seviye olarak eklenir.",
      kunye: { sure: "3. ay", haftasonu: 5, maliyet: "₺1.800", zorluk: 4 },
      kunyeNot: "şimdiye kadar",
      neden: "Ofiste geçen günlerin karşılığında elimizle tutabileceğimiz bir şey istedik. Zeytin yavaş büyür, acele kaldırmaz; bize iyi gelir diye düşündük.",
      bolumler: [
        { baslik: "Düşünce", sahne: "dusunce", tur: "podcast", ozet: "Bir akşam aklımıza düştü: neden zeytin, neden şimdi, bütçe nereye kadar?", durum: "tamam", icerik: "ilk-kayit" },
        { baslik: "İlan toplama", sahne: "ilan", tur: "video", ozet: "İlan sitelerinde akşamlar: kaydettiğimiz 40 ilan, elediğimiz 35'i.", durum: "tamam", icerik: "zeytinlik-karar" },
        { baslik: "Araştırma", sahne: "arastirma", tur: "blog", ozet: "Toprak, su, yol, imar. Bütçenin arazi dışındaki kalemleri.", durum: "suruyor", icerik: "zeytinlik-butce" },
        { baslik: "Gezme", sahne: "gezi", tur: "video", ozet: "Hafta sonları köy köy gezip arazileri yerinde görmek.", durum: "sirada" },
        { baslik: "Pazarlık", sahne: "pazarlik", tur: "podcast", ozet: "Muhtar, sahibi, komşu: fiyat nasıl konuşulur?", durum: "sirada" },
        { baslik: "Tapu", sahne: "tapu", tur: "blog", ozet: "Noter, harç, tapu günü.", durum: "sirada" },
        { baslik: "İlk budama", sahne: "budama", tur: "video", ozet: "Usta yanında makas ve testere.", durum: "sirada" },
        { baslik: "Hasat", sahne: "hasat", tur: "video", ozet: "İmece, file, kasa.", durum: "sirada" },
        { baslik: "Zeytinyağı", sahne: "fabrika", tur: "video", ozet: "Fabrikada sıkım ve ilk şişe.", durum: "sirada" }
      ],
      harcama: [
        { kalem: "Yol ve yakıt", tutar: 1200 },
        { kalem: "İlan ve ekspertiz", tutar: 400 },
        { kalem: "Kitap ve harita", tutar: 200 }
      ],
      ilkAdim: "Hafta sonu bir zeytin bölgesine git ve iki üreticiye bir dönümün yıllık bakımına kaç hafta sonu gittiklerini sor. Satın alma kararını bu sorunun cevabından sonra ver.",
      kaynaklar: ["Tarım ve Orman Bakanlığı zeytin yetiştiriciliği rehberi", "Bölge ziraat odası budama takvimi", "Tapu işlemleri için harç tarifesi"] },
    { id: "aticilik-101", baslik: "Atıcılık 101", konu: "Hareket", durum: "yasiyor", yer: "poligon",
      ozet: "Hiç atış yapmamış iki kişinin lisanslı bir poligonda, eğitmen eşliğinde temel atıcılık eğitimine başlaması.",
      kunye: { sure: "1. ay", haftasonu: 2, maliyet: "₺2.400", zorluk: 3 },
      kunyeNot: "şimdiye kadar",
      neden: "Odaklanmayı ve sakin kalmayı öğreten bir spor arıyorduk. Güvenlik kurallarını en baştan öğrenmek istedik.",
      bolumler: [
        { baslik: "Düşünce", sahne: "hedef", tur: "podcast", ozet: "Neden atıcılık, güvenlik nasıl sağlanır, kime danışılır?", durum: "tamam" },
        { baslik: "Kulüp araştırması", sahne: "arastirma", tur: "blog", ozet: "Lisanslı poligonlar, eğitmenler, ücretler.", durum: "tamam" },
        { baslik: "İlk ders", sahne: "poligon", tur: "video", ozet: "Güvenlik eğitimi ve eğitmen eşliğinde ilk atışlar.", durum: "suruyor" }
      ],
      harcama: [ { kalem: "Eğitim ücreti", tutar: 1800 }, { kalem: "Yol", tutar: 600 } ],
      ilkAdim: "Şehrindeki lisanslı bir poligonu ara ve deneme dersi olup olmadığını, güvenlik eğitiminin nasıl yapıldığını sor.",
      kaynaklar: ["Poligonun kendi güvenlik yönergesi", "İlgili federasyonun başlangıç eğitimi sayfası"] },
    { id: "kosu", baslik: "Mesaiyle koşu", konu: "Hareket", durum: "yasiyor", yer: "kosu",
      ozet: "Hiç koşmamış iki masa başı çalışanın sekiz haftada beş kilometreye çıkma denemesi.",
      kunye: { sure: "8 hafta", haftasonu: 8, maliyet: "₺3.500", zorluk: 2 },
      neden: "Spor salonu üyeliklerimiz hep üçüncü haftada bitti. Kapıdan çıkıp başlayabileceğimiz bir şey denedik.",
      bolumler: [
        { baslik: "Ayakkabı ve plan", tur: "blog", ozet: "Ayakkabı seçimi, koşu-yürüyüş planı.", durum: "tamam", icerik: "kosu-mesai" },
        { baslik: "Üçüncü hafta krizi", tur: "podcast", ozet: "Bırakmak istediğimiz hafta.", durum: "tamam" },
        { baslik: "İlk beş kilometre", tur: "video", ozet: "Mahalle parkurunda ilk kesintisiz koşu.", durum: "tamam" },
        { baslik: "On kilometreye doğru", tur: "blog", ozet: "Beşi geçtik, şimdi hedef on: haftalık plan ve dinlenme günleri.", durum: "suruyor" }
      ],
      harcama: [ { kalem: "Ayakkabı", tutar: 2800 }, { kalem: "Kıyafet", tutar: 700 } ],
      ilkAdim: "Bu akşam 20 dakika dışarı çık: bir dakika koş, iki dakika yürü, yedi kez tekrarla.",
      kaynaklar: ["Başlangıç koşu programları üzerine genel rehberler"] },
    { id: "teleskop", baslik: "Şehirden gökyüzü", konu: "Merak", durum: "vazgecildi", vazgecisNotu: "Şehir ışıkları ve ikinci el teleskobun sınırları yüzünden bir ay sonra bıraktık. Neden bıraktığımızı da yazdık.", yer: "teleskop",
      ozet: "İkinci el bir teleskopla şehir ışıklarının altında neler görülebilir? Bir ay boyunca her açık gece.",
      kunye: { sure: "1 ay", haftasonu: 2, maliyet: "₺6.500", zorluk: 3 },
      neden: "Çocukken gökyüzüne bakardık, sonra bakmayı unuttuk.",
      bolumler: [
        { baslik: "Teleskop seçimi", tur: "video", ozet: "Yeni mi ikinci el mi, ne kadar büyüklük yeter.", durum: "tamam" },
        { baslik: "Satürn", tur: "blog", ozet: "Halkaları görene kadar.", durum: "tamam", icerik: "teleskop-saturn" }
      ],
      harcama: [ { kalem: "İkinci el teleskop", tutar: 5500 }, { kalem: "Göz merceği", tutar: 1000 } ],
      ilkAdim: "Bir yıldız haritası uygulaması indir ve bu gece balkondan üç gök cismi bul.",
      kaynaklar: ["Amatör gökbilim dernekleri gözlem takvimleri"] }
  ],

  /* Fikirler: js/fikir-akisi.js dosyasından gelir (ortak panodaki "Dünyaya gönder"). */
  fikirler: [],

  /* Dünya haritasındaki yerler. Yeni bir şey denedikçe buraya bir satır eklenir. Hiçbir deneyim \"tamamlandı\" diye kapanmaz: ya yaşar ya vazgeçilir.
     cizim: dunya.js içindeki çizimin adı. hedef: tıklayınca açılan adres. */
  yerler: [
    { id: "zeytinlik", ad: "Zeytinlik", cizim: "zeytinlik", enlem: 18, boylam: -20, hedef: "zeytinlik-101" },
    { id: "poligon", ad: "Atış poligonu", cizim: "poligon", enlem: -8, boylam: 40, hedef: "aticilik-101" },
    { id: "kamp", ad: "Kamp alanı", cizim: "kamp", enlem: 40, boylam: 30, hedef: "cadirda-ilk-gece" },
    { id: "kosu", ad: "Koşu parkuru", cizim: "kosu", enlem: 5, boylam: 95, hedef: "kosu" },
    { id: "padel", ad: "Padel kortu", cizim: "padel", enlem: -30, boylam: 120, hedef: "padel-ilk-mac" },
    { id: "sup", ad: "SUP gölü", cizim: "sup", enlem: 30, boylam: 160, hedef: "ilk-sup" },
    { id: "kahve", ad: "Köy kahvesi", cizim: "kahve", enlem: -20, boylam: -150, hedef: "koy-kahvesi" },
    { id: "teleskop", ad: "Gözlem tepesi", cizim: "teleskop", enlem: 35, boylam: -100, hedef: "teleskop" },
    { id: "kultur", ad: "Yörük çadırı", cizim: "kultur", enlem: -35, boylam: -60, hedef: "yoruk-motifleri" }
  ],

  /* Radyo: izin alınmış bir yayının adresi buraya yazılır. Boşken radyo podcast bölümlerini sırayla çalar (önizleme). */
  radyo: { ad: "Mesai sonrası radyosu", akis: "" },

  cagrilar: [
    { id: "siir", baslik: "Mesai sonrası dizeler", durum: "acik",
      ozet: "İşten eve dönerken aklına gelen dizeleri gönder. Seçtiklerimizi podcastte senin adınla ya da adsız okuyacağız.",
      nasil: ["En fazla 12 dize", "Senin yazdığın, daha önce yayınlanmamış bir şiir", "Okunurken adının geçip geçmeyeceğini sen seçersin"] },
    { id: "ilk-deneme", baslik: "İlk denemeni anlat", durum: "acik",
      ozet: "Mesaiden sonra ilk kez bir şey denedin mi? Ne kadar tuttuğunu, kaç hafta sonu sürdüğünü yaz. Bir sonraki konumuz sen olabilirsin.",
      nasil: ["Ne denedin, kaç lira, kaç hafta sonu", "Olmayan kısımlar da değerli", "Fotoğraf eklersen içinde başkasının yüzü olmasın"] },
    { id: "koyunu-tanit", baslik: "Köyünü tanıt", durum: "yakinda",
      ozet: "Kimsenin bilmediği bir köy, bir kahve, bir yayla yolu. Bize önerirsen gidip kaydedelim.",
      nasil: ["Köyün adı ve ilçesi yeter", "Ev adresi ve kişisel bilgi yazma"] }
  ],

  /* Ziyaretçiye verilen sözler. İç kurallar (kırmızı çizgiler, onay ve veto, ritim) sitede yok; panoda duruyor. */
  sozler: [
    "Denediğimizi de, denemeyi düşündüğümüzü de konuşuruz; hangisinin hangisi olduğunu hep söyleriz.",
    "Olmayan denemeleri de anlatırız.",
    "Rakam veririz: denediğimiz şeyin maliyeti ve süresi künyede yazar.",
    "Uzman değiliz. Sağlık, hukuk ve yatırımda tavsiye vermeyiz, yaşadığımızı anlatırız.",
    "Ücretli iş birliği ve hediye ürün içeriğin başında yazar.",
    "Yanlış bir şey söylersek içeriği silmeyiz, tarihli bir düzeltme notu ekleriz."
  ],

  sss: [
    { s: "Uzman mısınız?", c: "Hayır. Her şeyi ilk kez deniyoruz ve bunu saklamıyoruz. Bir konuda uzman konuşursa adını ve unvanını yazarız." },
    { s: "Rakamlar gerçek mi?", c: "Künyede yazan maliyet ve süre, o deneyimde gerçekten harcadığımızdır. Fiyatlar zamanla değişir; yazının tarihine bak." },
    { s: "Sponsorunuz var mı?", c: "Şu an yok. Olursa içeriğin en başında yazar." },
    { s: "Ben de katılabilir miyim?", c: "Evet. Çağrılar sayfasından şiir, deneyim ya da köy önerisi gönderebilirsin." }
  ]
};
